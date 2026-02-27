<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ShippingMethod;
use App\Services\OrderService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ManualOrderController extends Controller
{
    protected $orderService;

    public function __construct(OrderService $orderService)
    {
        $this->orderService = $orderService;
    }

    public function create()
    {
        $products = Product::select('id', 'name', 'price', 'discount_type', 'discount_value')->get()
            ->map(fn($p) => [
                'id'    => $p->id,
                'name'  => $p->name,
                'price' => $p->final_price,
            ]);

        $shippingMethods = ShippingMethod::all();

        return Inertia::render('Admin/Orders/Create', [
            'products' => $products,
            'shippingMethods' => $shippingMethods,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name'    => 'required|string|max:255',
            'customer_phone'   => 'required|string|max:20',
            'shipping_area'    => 'required|string',
            'shipping_address' => 'required|string',
            'order_source'     => 'required|in:Phone,Message,Website',
            'payment_method'   => 'required|string',
            'payment_status'   => 'required|string',
            'notes'            => 'nullable|string',
            'items'            => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price'    => 'required|numeric',
        ]);

        $this->orderService->createOrder($validated);

        return redirect()->route('admin.orders.index')->with('success', 'Manual order created successfully.');
    }
}