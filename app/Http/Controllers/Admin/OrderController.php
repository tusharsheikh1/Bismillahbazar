<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Services\SteadfastCourierService;
use App\Services\BDCourierService;
use App\Services\OrderService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{
    protected $steadfast;
    protected $bdCourier;
    protected $orderService;

    // How many hours before we re-fetch from BDCourier API
    const COURIER_HISTORY_TTL_HOURS = 24;

    public function __construct(
        SteadfastCourierService $steadfast, 
        BDCourierService $bdCourier, 
        OrderService $orderService
    ) {
        $this->steadfast = $steadfast;
        $this->bdCourier = $bdCourier;
        $this->orderService = $orderService;
    }

    /**
     * Display a listing of orders with filtering.
     */
    public function index(Request $request)
    {
        $query = Order::with('user')->latest();

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('order_number', 'like', "%{$search}%")
                  ->orWhere('customer_name', 'like', "%{$search}%")
                  ->orWhere('customer_phone', 'like', "%{$search}%")
                  ->orWhereHas('user', function ($sub) use ($search) {
                      $sub->where('name', 'like', "%{$search}%")
                          ->orWhere('email', 'like', "%{$search}%");
                  });
            });
        }

        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('order_status', $request->status);
        }

        // --- NEW: Filter by Order Source ---
        if ($request->filled('source') && $request->source !== 'all') {
            $query->where('order_source', $request->source);
        }

        if ($request->filled('courier_status') && $request->courier_status !== 'all') {
            if ($request->courier_status === 'synced') {
                $query->whereNotNull('consignment_id');
            } elseif ($request->courier_status === 'not_synced') {
                $query->whereNull('consignment_id');
            } else {
                $query->where('courier_status', $request->courier_status);
            }
        }

        $orders = $query->paginate(15)->withQueryString();

        return Inertia::render('Admin/Orders/Index', [
            'orders'  => $orders,
            'filters' => $request->only(['search', 'status', 'courier_status', 'source']), // Added 'source' here
        ]);
    }

    /**
     * Display the specific order details.
     * Serves courier history from DB cache; only calls API if stale or missing.
     * Includes customer history and trust summary based on phone, IP, or fingerprint.
     */
    public function show(Order $order)
    {
        $order->load(['items.product', 'user']);

        $initialCourierHistory = $this->getCourierHistory($order);

        // Fetch past orders from this customer (by phone, IP, or fingerprint)
        $customerHistory = Order::where('id', '!=', $order->id)
            ->where(function ($query) use ($order) {
                $query->where('customer_phone', $order->customer_phone);
                if ($order->ip_address) {
                    $query->orWhere('ip_address', $order->ip_address);
                }
                if ($order->device_fingerprint) {
                    $query->orWhere('device_fingerprint', $order->device_fingerprint);
                }
            })
            ->select('id', 'order_number', 'total_amount', 'order_status', 'created_at', 'customer_phone', 'ip_address')
            ->latest()
            ->take(10) // Limit to 10 recent related orders to prevent massive payloads
            ->get();

        // Calculate a simple trust summary
        $historySummary = [
            'total_orders' => $customerHistory->count(),
            'delivered'    => $customerHistory->where('order_status', 'delivered')->count(),
            'cancelled'    => $customerHistory->whereIn('order_status', ['cancelled', 'number_off', 'vule_order_korche'])->count(),
        ];

        // Fetch products to populate the "Add Product" dropdown (using final_price to avoid SQL discount_price column error)
        $availableProducts = Product::select('id', 'name', 'price', 'discount_type', 'discount_value')
            ->get()
            ->map(function ($product) {
                return [
                    'id'             => $product->id,
                    'name'           => $product->name,
                    'price'          => $product->price,
                    'discount_price' => $product->final_price,
                ];
            });

        return Inertia::render('Admin/Orders/Show', [
            'order'                 => $order,
            'initialCourierHistory' => $initialCourierHistory,
            'customerHistory'       => $customerHistory,
            'historySummary'        => $historySummary,
            'availableProducts'     => $availableProducts,
        ]);
    }

    /**
     * Display the specific order invoice view.
     */
    public function invoice(Order $order)
    {
        $order->load(['items.product', 'user']);

        return Inertia::render('Admin/Orders/Invoice', [
            'order' => $order,
            'orderItems' => $order->items
        ]);
    }

    /**
     * Update order details AND order items via the OrderService.
     */
    public function update(Request $request, Order $order)
    {
        $validated = $request->validate([
            'customer_name'    => 'required|string|max:255',
            'customer_phone'   => 'required|string|max:20',
            'shipping_area'    => 'required|string|max:255',
            'shipping_address' => 'required|string',
            'notes'            => 'nullable|string',
            'new_admin_note'   => 'nullable|string', // Validating new note only
            'items'            => 'required|array|min:1',
            'items.*.id'       => 'nullable|exists:order_items,id',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price'    => 'required|numeric|min:0',
            'items.*.color'    => 'nullable|string',
            'items.*.size'     => 'nullable|string',
        ]);

        // Process logic through the shared Service
        $this->orderService->updateOrder($order, $validated);

        return redirect()->back()->with('success', 'Order and Items updated successfully!');
    }

    /**
     * Update only system status.
     */
    public function updateStatus(Request $request, Order $order)
    {
        $request->validate([
            'order_status'   => 'required|string',
            'payment_status' => 'required|string',
        ]);

        $newStatus = $request->order_status;
        $paymentStatus = $request->payment_status;

        // Logic to treat specific statuses as 'cancelled'
        $cancelledStatuses = ['Number off', 'Vule order korche', 'Cancelled', 'cancelled'];

        if (in_array($newStatus, $cancelledStatuses)) {
            // Perform any cancellation logic here (e.g., restock products)
        }

        // Add to Edit History with User Name
        $history = $order->edit_history ?? [];
        $history[] = [
            'action' => "Changed status to: Order({$newStatus}), Payment({$paymentStatus})",
            'user'   => Auth::user() ? Auth::user()->name : 'System',
            'time'   => now()->toISOString(),
        ];

        $order->update([
            'order_status'   => $newStatus,
            'payment_status' => $paymentStatus,
            'edit_history'   => $history, // Save the edit history
        ]);

        return redirect()->back()->with('success', 'Order status updated successfully.');
    }

    /**
     * Remove the specified order.
     */
    public function destroy(Order $order)
    {
        $order->delete();
        return redirect()->route('admin.orders.index')->with('success', 'Order deleted successfully');
    }

    // -------------------------------------------------------------------------
    // BULK ACTIONS
    // -------------------------------------------------------------------------

    public function bulkDelete(Request $request)
    {
        $request->validate([
            'ids'   => 'required|array',
            'ids.*' => 'exists:orders,id',
        ]);

        Order::whereIn('id', $request->ids)->delete();

        return redirect()->back()->with('success', 'Selected orders deleted successfully.');
    }

    public function bulkUpdateStatus(Request $request)
    {
        $request->validate([
            'ids'            => 'required|array',
            'ids.*'          => 'exists:orders,id',
            'order_status'   => 'nullable|string',
            'payment_status' => 'nullable|string',
        ]);

        $updateData = [];
        if ($request->filled('order_status'))   $updateData['order_status']   = $request->order_status;
        if ($request->filled('payment_status')) $updateData['payment_status'] = $request->payment_status;

        if (!empty($updateData)) {
            // Update orders one by one to ensure history is appended properly to each
            $orders = Order::whereIn('id', $request->ids)->get();
            foreach($orders as $order) {
                $history = $order->edit_history ?? [];
                $history[] = [
                    'action' => "Bulk updated status",
                    'user'   => Auth::user() ? Auth::user()->name : 'System',
                    'time'   => now()->toISOString(),
                ];
                $order->update(array_merge($updateData, ['edit_history' => $history]));
            }
        }

        return redirect()->back()->with('success', 'Selected orders updated successfully.');
    }

    // -------------------------------------------------------------------------
    // STEADFAST COURIER
    // -------------------------------------------------------------------------

    public function sendToSteadfast(Order $order)
    {
        if ($order->consignment_id) {
            return redirect()->back()->with('error', 'This order has already been sent to Steadfast.');
        }

        $shippingData = $this->extractShippingDetails($order);
        $cleanPhone   = $this->cleanPhone($shippingData['phone']);

        // Updated COD logic: if payment_status is 'paid', cod_amount is 0. 
        // Otherwise, it checks if payment_method is 'cod'.
        $codAmount = ($order->payment_status === 'paid') ? 0 : ($order->payment_method === 'cod' ? (float) $order->total_amount : 0);

        $response = $this->steadfast->createOrder([
            'invoice'           => (string) $order->order_number,
            'recipient_name'    => (string) $shippingData['name'],
            'recipient_phone'   => $cleanPhone,
            'recipient_address' => (string) $shippingData['address'],
            'cod_amount'        => $codAmount,
            'note'              => (string) ($order->notes ?? ''),
        ]);

        if (isset($response['status']) && $response['status'] == 200) {
            // Add to Edit History with User Name
            $history = $order->edit_history ?? [];
            $history[] = [
                'action' => "Dispatched to Steadfast Courier",
                'user'   => Auth::user() ? Auth::user()->name : 'System',
                'time'   => now()->toISOString(),
            ];

            $order->update([
                'tracking_code'  => $response['consignment']['tracking_code'],
                'consignment_id' => $response['consignment']['consignment_id'],
                'order_status'   => 'shipped',
                'courier_status' => 'in_review',
                'edit_history'   => $history,
            ]);
            return redirect()->back()->with('success', 'Order sent to Steadfast and marked as shipped!');
        }

        $errorMsg = is_string($response['message'] ?? null) ? $response['message'] : json_encode($response);
        return redirect()->back()->with('error', 'Failed to send order to Steadfast: ' . $errorMsg);
    }

    public function bulkSendToSteadfast(Request $request)
    {
        $request->validate([
            'ids'   => 'required|array',
            'ids.*' => 'exists:orders,id',
        ]);

        $orders = Order::whereIn('id', $request->input('ids'))
            ->whereNull('consignment_id')
            ->get();

        if ($orders->isEmpty()) {
            return redirect()->back()->with('error', 'No valid orders selected, or they have already been sent.');
        }

        $successCount  = 0;
        $errorMessages = [];

        foreach ($orders as $order) {
            $shippingData = $this->extractShippingDetails($order);
            $cleanPhone   = $this->cleanPhone($shippingData['phone']);

            // Updated COD logic: if payment_status is 'paid', cod_amount is 0.
            $codAmount = ($order->payment_status === 'paid') ? 0 : ($order->payment_method === 'cod' ? (float) $order->total_amount : 0);

            $response = $this->steadfast->createOrder([
                'invoice'           => (string) $order->order_number,
                'recipient_name'    => (string) $shippingData['name'],
                'recipient_phone'   => $cleanPhone,
                'recipient_address' => (string) $shippingData['address'],
                'cod_amount'        => $codAmount,
                'note'              => (string) ($order->notes ?? 'Bulk Order'),
            ]);

            if (isset($response['status']) && $response['status'] == 200) {
                // Add to Edit History with User Name
                $history = $order->edit_history ?? [];
                $history[] = [
                    'action' => "Bulk Dispatched to Steadfast Courier",
                    'user'   => Auth::user() ? Auth::user()->name : 'System',
                    'time'   => now()->toISOString(),
                ];

                $order->update([
                    'tracking_code'  => $response['consignment']['tracking_code'],
                    'consignment_id' => $response['consignment']['consignment_id'],
                    'order_status'   => 'shipped',
                    'courier_status' => 'in_review',
                    'edit_history'   => $history,
                ]);
                $successCount++;
            } else {
                $msg             = is_string($response['message'] ?? null) ? $response['message'] : json_encode($response);
                $errorMessages[] = "#{$order->order_number}: {$msg}";
            }
        }

        return redirect()->back()->with('success', "{$successCount} orders processed.");
    }

    public function checkSteadfastStatus(Order $order)
    {
        if (!$order->consignment_id) {
            return response()->json(['success' => false, 'message' => 'No consignment ID found.']);
        }

        $response = $this->steadfast->checkStatusByConsignmentId($order->consignment_id);

        if (isset($response['status']) && $response['status'] == 200) {
            $order->update(['courier_status' => $response['delivery_status']]);
            return response()->json(['success' => true, 'delivery_status' => $response['delivery_status']]);
        }

        return response()->json(['success' => false, 'message' => 'Failed to fetch status.']);
    }

    // -------------------------------------------------------------------------
    // BDCOURIER HISTORY
    // -------------------------------------------------------------------------

    /**
     * AJAX endpoint — force-refresh courier history from API and save to DB.
     * Called when admin clicks the refresh button in CourierHistory component.
     */
    public function bdCourierCheck(Request $request)
    {
        $request->validate([
            'phone'    => 'required|string|min:10|max:15',
            'order_id' => 'nullable|exists:orders,id',
        ]);

        $phone = $this->cleanPhone($request->phone);
        $data  = $this->bdCourier->checkByPhone($phone);

        if (isset($data['error'])) {
            return response()->json(['success' => false, 'message' => $data['error']], 500);
        }

        // If an order_id was provided, persist the fresh data to DB
        if ($request->filled('order_id')) {
            Order::where('id', $request->order_id)->update([
                'courier_history'            => json_encode($data),
                'courier_history_fetched_at' => now(),
            ]);
        }

        return response()->json($data);
    }

    // -------------------------------------------------------------------------
    // PRIVATE HELPERS
    // -------------------------------------------------------------------------

    /**
     * Return courier history for an order.
     * Serves from DB if fresh (< TTL hours old), otherwise fetches from API and caches it.
     */
    private function getCourierHistory(Order $order): ?array
    {
        if (!$order->customer_phone) {
            return null;
        }

        $ttl     = self::COURIER_HISTORY_TTL_HOURS;
        $isStale = is_null($order->courier_history_fetched_at)
                   || $order->courier_history_fetched_at->lt(now()->subHours($ttl));

        // Return cached data if still fresh
        if (!$isStale && !is_null($order->courier_history)) {
            return is_array($order->courier_history)
                ? $order->courier_history
                : json_decode($order->courier_history, true);
        }

        // Fetch fresh data from API
        $phone  = $this->cleanPhone($order->customer_phone);
        $result = $this->bdCourier->checkByPhone($phone);

        if (isset($result['error'])) {
            // If API fails but we have old cached data, return that rather than nothing
            if (!is_null($order->courier_history)) {
                return is_array($order->courier_history)
                    ? $order->courier_history
                    : json_decode($order->courier_history, true);
            }
            return null;
        }

        // Save to DB
        $order->update([
            'courier_history'            => json_encode($result),
            'courier_history_fetched_at' => now(),
        ]);

        return $result;
    }

    /**
     * Normalise a BD phone number to 11 digits (01xxxxxxxxx).
     */
    private function cleanPhone(string $phone): string
    {
        $clean = preg_replace('/[^0-9]/', '', $phone);
        if (strlen($clean) > 11 && str_starts_with($clean, '88')) {
            $clean = substr($clean, 2);
        }
        return $clean;
    }

    /**
     * Helper to prepare name/phone/address for courier APIs.
     */
    private function extractShippingDetails(Order $order): array
    {
        return [
            'name'    => $order->customer_name ?? 'Guest',
            'phone'   => $order->customer_phone ?? '',
            'address' => trim(($order->shipping_area ? $order->shipping_area . ', ' : '') . $order->shipping_address),
        ];
    }
}