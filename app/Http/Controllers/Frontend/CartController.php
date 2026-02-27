<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Color;
use App\Models\Size;
use App\Models\ProductVariant;
use App\Models\ShippingMethod;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    /**
     * Display the cart page.
     */
    public function index()
    {
        // Fetch 5 random products for the "Suggested Products" section in the cart
        $suggestedProducts = Product::inRandomOrder()->take(5)->get();

        return Inertia::render('Frontend/Cart', [
            'cart' => session()->get('cart', []),
            // Fetch active shipping methods to provide threshold data for the progress bar
            'shippingMethods' => ShippingMethod::where('status', true)->get(),
            'suggestedProducts' => $suggestedProducts,
        ]);
    }

    /**
     * Add an item to the cart.
     */
    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity'   => 'required|integer|min:1',
            'color_id'   => 'nullable|exists:colors,id',
            'size_id'    => 'nullable|exists:sizes,id',
        ]);

        $product = Product::findOrFail($request->product_id);
        
        // Fetch variation names securely from database
        $color = $request->color_id ? Color::find($request->color_id) : null;
        $size = $request->size_id ? Size::find($request->size_id) : null;

        // Fetch the specific variant to get the extra price adjustment
        $variantQuery = ProductVariant::where('product_id', $product->id);
        if ($request->color_id) {
            $variantQuery->where('color_id', $request->color_id);
        }
        if ($request->size_id) {
            $variantQuery->where('size_id', $request->size_id);
        }
        $variant = $variantQuery->first();

        $cart = session()->get('cart', []);

        // Generate a unique key based on product ID and variants
        $cartKey = $product->id;
        if ($color) $cartKey .= '-c' . $color->id;
        if ($size)  $cartKey .= '-s' . $size->id;

        if (isset($cart[$cartKey])) {
            // Update quantity if item already exists
            $cart[$cartKey]['quantity'] += $request->quantity;
        } else {
            // Calculate final price taking discount into consideration
            $basePrice = (float) $product->price;
            $discountedPrice = $basePrice;
            
            if ($product->discount_value > 0) {
                $discountedPrice = $product->discount_type === 'percent' 
                    ? $basePrice - ($basePrice * ($product->discount_value / 100))
                    : $basePrice - $product->discount_value;
            }

            // Apply the variant's extra price adjustment
            $priceAdjustment = $variant ? (float) $variant->price_adjustment : 0;
            $finalBasePrice = $basePrice + $priceAdjustment;
            $finalPrice = $discountedPrice + $priceAdjustment;

            // Add new item to cart array
            $cart[$cartKey] = [
                'id'         => $product->id,
                'name'       => $product->name,
                'base_price' => $finalBasePrice,       
                'price'      => $finalPrice, 
                'quantity'   => (int) $request->quantity,
                'thumbnail'  => $product->thumbnail,
                'slug'       => $product->slug,
                'options'    => [
                    'color_id' => $color ? $color->id : null,
                    'color'    => $color ? $color->name : null,
                    'size_id'  => $size ? $size->id : null,
                    'size'     => $size ? $size->name : null,
                ]
            ];
        }

        session()->put('cart', $cart);

        return back()->with('success', 'Product added to cart!');
    }

    /**
     * Update the quantity of a specific cart item.
     */
    public function update(Request $request)
    {
        $request->validate([
            'cart_key' => 'required|string',
            'quantity' => 'required|integer|min:1',
        ]);

        $cart = session()->get('cart', []);

        if (isset($cart[$request->cart_key])) {
            $cart[$request->cart_key]['quantity'] = (int) $request->quantity;
            session()->put('cart', $cart);
        }

        return back();
    }

    /**
     * Remove an item from the cart.
     */
    public function remove(Request $request)
    {
        $request->validate([
            'cart_key' => 'required|string',
        ]);

        $cart = session()->get('cart', []);

        if (isset($cart[$request->cart_key])) {
            unset($cart[$request->cart_key]);
            session()->put('cart', $cart);
        }

        return back();
    }

    /**
     * Clear the entire cart.
     */
    public function clear()
    {
        session()->forget('cart');
        return back()->with('success', 'Cart cleared.');
    }
}