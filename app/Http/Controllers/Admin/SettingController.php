<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SettingController extends Controller
{
    public function index()
    {
        // Pluck all settings into a key-value pair for easy access in React
        $settings = Setting::pluck('value', 'key')->toArray();

        return Inertia::render('Admin/Settings/Index', [
            'settings' => $settings
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->except(['_token', '_method']);

        foreach ($data as $key => $value) {
            // Handle file uploads (e.g., logo, favicon)
            if ($request->hasFile($key)) {
                $file = $request->file($key);
                $path = $file->store('settings', 'public');
                
                // Delete old file if exists
                $oldSetting = Setting::where('key', $key)->first();
                if ($oldSetting && $oldSetting->value) {
                    Storage::disk('public')->delete($oldSetting->value);
                }

                Setting::updateOrCreate(
                    ['key' => $key],
                    ['value' => $path, 'group' => $this->getGroup($key)]
                );
            } else {
                // Ignore nulls for files if they weren't updated
                if ($value !== null || !in_array($key, ['site_logo', 'site_favicon'])) {
                    Setting::updateOrCreate(
                        ['key' => $key],
                        ['value' => $value, 'group' => $this->getGroup($key)]
                    );
                }
            }
        }

        // Clear the cached settings so the app reloads them
        Cache::forget('app_settings');

        return redirect()->back()->with('success', 'Settings updated successfully.');
    }

    private function getGroup($key)
    {
        if (str_starts_with($key, 'mail_')) return 'mail';
        if (str_starts_with($key, 'seo_')) return 'seo';
        if (str_starts_with($key, 'social_')) return 'social';
        if (str_starts_with($key, 'floating_')) return 'contact';
        if (str_starts_with($key, 'script_')) return 'scripts';
        
        // New groupings for Navbar & Footer
        if (in_array($key, ['top_banner_text', 'top_banner_link_text', 'search_placeholder'])) return 'navbar';
        if (in_array($key, ['newsletter_title', 'newsletter_subtitle', 'site_description', 'copyright_text'])) return 'footer';
        
        return 'general';
    }
}