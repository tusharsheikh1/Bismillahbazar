<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Color;
use App\Models\Size;
use App\Models\ShippingMethod;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    public function index()
    {
        $cart = session()->get('cart', []);
        
        if (empty($cart)) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty. Please add items to proceed.');
        }

        $shippingMethods = ShippingMethod::where('status', true)->get();

        if ($shippingMethods->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Checkout is currently unavailable as no shipping methods are configured.');
        }

        $cartDetails = $this->calculateCartDetails($cart);

        return Inertia::render('Frontend/Checkout', [
            'cart' => array_values($cart), 
            'auth' => ['user' => Auth::user()],
            'shippingMethods' => $shippingMethods,
            'cartDetails' => $cartDetails
        ]);
    }

    public function store(Request $request)
    {
        $cart = session()->get('cart', []);
        
        if (empty($cart)) {
            return redirect()->route('cart.index')->with('error', 'Checkout failed: Your cart is empty.');
        }

        $validated = $request->validate([
            'full_name'          => 'required|string|max:255',
            'phone'              => 'required|string|max:20|regex:/^([0-9\s\-\+\(\)]*)$/',
            'shipping_method_id' => 'required|exists:shipping_methods,id',
            'address'            => 'required|string|max:500',
            'payment_method'     => 'required|in:cod,online',
            'device_fingerprint' => 'nullable|string|max:255',
        ], [
            'shipping_method_id.required' => 'Please select a valid shipping area.',
            'address.required'       => 'Delivery address is required to ship your order.',
        ]);

        $shippingMethod = ShippingMethod::findOrFail($validated['shipping_method_id']);
        $cartDetails = $this->calculateCartDetails($cart);

        $subtotal = $cartDetails['subtotal'];
        $totalWeight = $cartDetails['totalWeight'];
        $hasFreeShipping = $cartDetails['hasFreeShipping'];

        // --- DYNAMIC SHIPPING CALCULATION ---
        $shippingCharge = 0;

        // If NO product in the cart has free shipping, calculate normal charge
        if (!$hasFreeShipping) {
            // Check if cart amount exceeds free delivery threshold (if threshold is set > 0)
            if ($shippingMethod->free_delivery_threshold && $subtotal >= $shippingMethod->free_delivery_threshold) {
                $shippingCharge = 0;
            } else {
                // Calculate base charge + extra kg charges
                $shippingCharge = (float) $shippingMethod->base_charge;
                
                if ($totalWeight > $shippingMethod->base_weight) {
                    $extraWeight = ceil($totalWeight - $shippingMethod->base_weight);
                    $shippingCharge += $extraWeight * $shippingMethod->additional_charge_per_kg;
                }
            }
        }

        $totalAmount = $subtotal + $shippingCharge;

        try {
            DB::beginTransaction();

            // --- STRICT SEQUENTIAL ORDER NUMBER GENERATION ---
            $year = date('Y');
            
            $lastOrder = Order::whereYear('created_at', $year)
                ->lockForUpdate()
                ->orderBy('id', 'desc')
                ->first();

            if ($lastOrder && preg_match('/-(\d+)$/', $lastOrder->order_number, $matches)) {
                $sequence = (int) $matches[1] + 1;
            } else {
                $sequence = 1;
            }

            $orderNumber = 'ORD-' . $year . '-' . str_pad($sequence, 6, '0', STR_PAD_LEFT);
            // --------------------------------------------------

            // 1. Create the Order
            $order = Order::create([
                'user_id'            => Auth::id(), 
                'order_number'       => $orderNumber, 
                'total_amount'       => $totalAmount,
                'payment_method'     => $validated['payment_method'],
                'payment_status'     => 'pending',
                'order_status'       => 'pending',
                'customer_name'      => $validated['full_name'],
                'customer_phone'     => $validated['phone'],
                'shipping_area'      => $shippingMethod->name, 
                'shipping_address'   => $validated['address'],
                'notes'              => 'Shipping Charge: ৳' . $shippingCharge,
                'ip_address'         => $request->ip(),
                'user_agent'         => $request->userAgent(),
                'device_fingerprint' => $request->device_fingerprint,
            ]);

            // 2. Prepare Order Items & Manage Inventory
            $orderItems = [];

            foreach ($cart as $item) {
                $colorNameOrId = $item['options']['color'] ?? null;
                $sizeNameOrId  = $item['options']['size'] ?? null;
                $quantity      = $item['quantity'];

                $orderItems[] = [
                    'order_id'   => $order->id,
                    'product_id' => $item['id'],
                    'quantity'   => $quantity,
                    'price'      => $item['price'],
                    'color'      => $colorNameOrId,
                    'size'       => $sizeNameOrId,
                    'created_at' => now(),
                    'updated_at' => now(),
                ];

                // --- INVENTORY MANAGEMENT LOGIC ---
                $product = Product::lockForUpdate()->find($item['id']);
                if ($product && $product->stock_quantity >= $quantity) {
                    $product->decrement('stock_quantity', $quantity);
                }

                if ($colorNameOrId || $sizeNameOrId) {
                    $variantQuery = ProductVariant::lockForUpdate()->where('product_id', $item['id']);
                    
                    if ($colorNameOrId) {
                        if (is_numeric($colorNameOrId)) {
                            $variantQuery->where('color_id', $colorNameOrId);
                        } else {
                            $colorModel = Color::where('name', $colorNameOrId)->first();
                            if ($colorModel) {
                                $variantQuery->where('color_id', $colorModel->id);
                            }
                        }
                    }
                    
                    if ($sizeNameOrId) {
                        if (is_numeric($sizeNameOrId)) {
                            $variantQuery->where('size_id', $sizeNameOrId);
                        } else {
                            $sizeModel = Size::where('name', $sizeNameOrId)->first();
                            if ($sizeModel) {
                                $variantQuery->where('size_id', $sizeModel->id);
                            }
                        }
                    }

                    $variant = $variantQuery->first();
                    if ($variant && $variant->stock_quantity >= $quantity) {
                        $variant->decrement('stock_quantity', $quantity);
                    }
                }
            }

            OrderItem::insert($orderItems);

            DB::commit();
            
            // 3. Clear Cart & Redirect
            session()->forget('cart');
            return redirect()->route('checkout.success', $order->id);

        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Something went wrong while placing your order. Please try again.');
        }
    }

    /**
     * Display the successful order page.
     */
    public function success($order_id)
    {
        // Find the order or return a 404 if not found
        $order = Order::findOrFail($order_id);

        // Security check: If a user is logged in, ensure they own the order.
        // Uncomment the lines below if you want strictly logged-in users to only see their own success page.
        // if (Auth::check() && $order->user_id !== Auth::id()) {
        //     abort(403, 'Unauthorized access to this order.');
        // }

        return Inertia::render('Frontend/CheckoutSuccess', [
            'order' => $order
        ]);
    }

public function invoice($order_id)
    {
        $order = Order::findOrFail($order_id);
        
        // অর্ডারের আইটেমগুলো নিয়ে আসা হচ্ছে
        $orderItems = OrderItem::where('order_id', $order->id)->get();

        return Inertia::render('Frontend/Invoice', [
            'order' => $order,
            'orderItems' => $orderItems
        ]);
    }
    
    /**
     * Helper to calculate weights and shipping eligibility from DB values.
     */
    private function calculateCartDetails($cart)
    {
        $subtotal = 0;
        $totalWeight = 0;
        $hasFreeShipping = false; // Changed from true to false

        if (empty($cart)) {
            return [
                'subtotal' => 0,
                'totalWeight' => 0,
                'hasFreeShipping' => false
            ];
        }

        $productIds = collect($cart)->pluck('id')->unique();
        $products = Product::whereIn('id', $productIds)->get()->keyBy('id');

        foreach ($cart as $item) {
            $product = $products->get($item['id']);
            $qty = $item['quantity'];
            $subtotal += $item['price'] * $qty;

            if ($product) {
                // If ANY product has free shipping, flag the whole order as free shipping
                if ($product->is_free_shipping) {
                    $hasFreeShipping = true;
                } else {
                    $weight = (float) ($product->weight ?? 0);
                    $totalWeight += $weight * $qty;
                }
            }
        }

        return [
            'subtotal' => (float) $subtotal,
            'totalWeight' => (float) $totalWeight,
            'hasFreeShipping' => $hasFreeShipping,
        ];
    }
}