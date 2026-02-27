<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Admin Controllers
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\ColorController;
use App\Http\Controllers\Admin\SizeController;
use App\Http\Controllers\Admin\AuthorController;
use App\Http\Controllers\Admin\PublicationController;
use App\Http\Controllers\Admin\BrandController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Admin\ManualOrderController; // Added for Manual Orders
use App\Http\Controllers\Admin\ShippingMethodController;
use App\Http\Controllers\Admin\SliderController;
use App\Http\Controllers\Admin\UserController;

// Frontend Controllers
use App\Http\Controllers\Frontend\HomeController;
use App\Http\Controllers\Frontend\ProductController as FrontendProductController;
use App\Http\Controllers\Frontend\CategoryController as FrontendCategoryController;
use App\Http\Controllers\Frontend\CartController;
use App\Http\Controllers\Frontend\CheckoutController;
use App\Http\Controllers\Frontend\OrderController as FrontendOrderController;

// ==========================================
// Frontend Routes
// ==========================================
Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/shop', [FrontendProductController::class, 'index'])->name('shop');
Route::get('/product/{slug}', [FrontendProductController::class, 'show'])->name('product.show');

Route::get('/categories', [FrontendCategoryController::class, 'index'])->name('categories.index');

Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::post('/cart/add', [CartController::class, 'add'])->name('cart.add');
Route::patch('/cart/update', [CartController::class, 'update'])->name('cart.update');
Route::delete('/cart/remove', [CartController::class, 'remove'])->name('cart.remove');

Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout.index');
Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
Route::get('/checkout/success/{order_id}', [CheckoutController::class, 'success'])->name('checkout.success');
Route::get('/checkout/invoice/{order_id}', [CheckoutController::class, 'invoice'])->name('checkout.invoice');

// ==========================================
// User Dashboard & Order Routes
// ==========================================
Route::middleware(['auth', 'verified', 'role:user'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    Route::get('/my-orders', [FrontendOrderController::class, 'index'])->name('user.orders');
});

// ==========================================
// Admin & Staff Shared Routes
// ==========================================
Route::middleware(['auth', 'verified', 'admin_or_staff'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        
        Route::get('/dashboard', function () {
            $stats = [
                'totalOrders' => \App\Models\Order::count(),
                'pendingOrders' => \App\Models\Order::where('order_status', 'pending')->count(),
                'totalProducts' => \App\Models\Product::count(),
                'totalCustomers' => \App\Models\User::where('role', 'user')->count(),
            ];

            $recentOrders = \App\Models\Order::with('user')
                ->latest()
                ->take(5)
                ->get();

            return Inertia::render('Admin/AdminDashboard', [
                'stats' => $stats,
                'recentOrders' => $recentOrders,
            ]);
        })->name('dashboard');
        
        Route::resource('categories', CategoryController::class);
        Route::resource('colors', ColorController::class);
        Route::resource('sizes', SizeController::class);
        Route::resource('authors', AuthorController::class);
        Route::resource('publications', PublicationController::class);
        Route::resource('brands', BrandController::class);
        Route::resource('products', AdminProductController::class);
        Route::resource('shipping-methods', ShippingMethodController::class);
        Route::resource('sliders', SliderController::class);
        
        Route::get('/settings', [\App\Http\Controllers\Admin\SettingController::class, 'index'])->name('settings.index');
        Route::post('/settings', [\App\Http\Controllers\Admin\SettingController::class, 'update'])->name('settings.update');
        
        // Manual Order Creation Routes
        Route::get('orders/create', [ManualOrderController::class, 'create'])->name('orders.create');
        Route::post('orders', [ManualOrderController::class, 'store'])->name('orders.store');

        // Order Bulk and Status Actions
        Route::post('orders/bulk-delete', [AdminOrderController::class, 'bulkDelete'])->name('orders.bulk-delete');
        Route::post('orders/bulk-status', [AdminOrderController::class, 'bulkUpdateStatus'])->name('orders.bulk-status');
        Route::put('orders/{order}/status', [AdminOrderController::class, 'updateStatus'])->name('orders.update-status');

        // Courier Integrations
        Route::post('orders/steadfast/bulk', [AdminOrderController::class, 'bulkSendToSteadfast'])->name('orders.steadfast.bulk');
        Route::post('orders/{order}/steadfast', [AdminOrderController::class, 'sendToSteadfast'])->name('orders.steadfast.send');
        Route::get('orders/{order}/steadfast-status', [AdminOrderController::class, 'checkSteadfastStatus'])->name('orders.steadfast.status');
        Route::get('orders/bdcourier-check', [AdminOrderController::class, 'bdCourierCheck'])->name('orders.bdcourier.check');

        // Invoice Route
        Route::get('orders/{order}/invoice', [AdminOrderController::class, 'invoice'])->name('orders.invoice');

        // Updated Orders Resource to exclude 'create' and 'store' (handled by ManualOrderController)
        Route::resource('orders', AdminOrderController::class)->only(['index', 'show', 'update', 'destroy']);
    });

// ==========================================
// STRICTLY Admin Only Routes
// ==========================================
Route::middleware(['auth', 'verified', \App\Http\Middleware\AdminMiddleware::class])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        
        Route::resource('users', UserController::class);
        
    });

// ==========================================
// Profile & Auth Routes
// ==========================================
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';