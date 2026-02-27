<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use Illuminate\Support\Facades\Cache;
use App\Models\Setting;
use App\Models\Category;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        // 1. Fetch dynamic settings safely. Default to empty object.
        $globalSettings = (object) [];
        
        try {
            $settings = Cache::rememberForever('app_settings', function () {
                return Setting::pluck('value', 'key')->toArray();
            });
            
            if (!empty($settings)) {
                $globalSettings = $settings;
            }
        } catch (\Exception $e) {
            // Ignore during setup or if DB is offline
        }

        // 2. Fetch featured categories globally for the Navbar
        // FIX: Removed the 1-hour cache so deleted/updated categories reflect immediately
        $featuredCategories = [];
        try {
            $featuredCategories = Category::where('is_featured', true)
                ->orderBy('featured_order', 'asc')
                ->get();
        } catch (\Exception $e) {
            // Ignore during setup or if DB is offline
        }

        // 3. Return the merged array keeping all your original logic intact
        return array_merge(parent::share($request), [

            /*
            |--------------------------------------------------------------------------
            | Authentication
            |--------------------------------------------------------------------------
            */
            'auth' => [
                'user' => fn () => $request->user(),
            ],

            /*
            |--------------------------------------------------------------------------
            | Global SEO Settings
            |--------------------------------------------------------------------------
            */
            'seo' => [
                'default_title'       => config('seo.default_title'),
                'title_separator'     => config('seo.title_separator'),
                'default_description' => config('seo.default_description'),
                'default_keywords'    => config('seo.default_keywords'),
                'author'              => config('seo.author'),
                'default_image'       => asset(config('seo.default_image')),
                'current_url'         => url()->current(),
            ],

            /*
            |--------------------------------------------------------------------------
            | Cart Count & Cart Data (Global)
            |--------------------------------------------------------------------------
            */
            // Updated: Calculate total quantity of all items in cart
            'cartCount' => fn () =>
                session()->has('cart')
                    ? array_sum(array_column(session('cart'), 'quantity'))
                    : 0,
                    
            // Added: Pass the cart globally so FloatingSidebarCart can access it on any page
            'cart' => fn () => session()->get('cart', []),

            /*
            |--------------------------------------------------------------------------
            | Flash Messages
            |--------------------------------------------------------------------------
            */
            'flash' => [
                'message' => fn () => $request->session()->get('message'),
                'success' => fn () => $request->session()->get('success'),
                'error'   => fn () => $request->session()->get('error'),
            ],

            /*
            |--------------------------------------------------------------------------
            | Dynamic Database Settings
            |--------------------------------------------------------------------------
            */
            'global_settings' => $globalSettings,

            /*
            |--------------------------------------------------------------------------
            | Global Categories for Navbar
            |--------------------------------------------------------------------------
            */
            'featuredCategories' => $featuredCategories,

        ]);
    }
}