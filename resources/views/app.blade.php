<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'Laravel') }}</title>

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&display=swap" rel="stylesheet">

        @php
            $settings = \Illuminate\Support\Facades\Cache::rememberForever('app_settings', function () {
                return \App\Models\Setting::pluck('value', 'key')->toArray();
            });
        @endphp

        {!! $settings['script_gtm_head'] ?? '' !!}
        {!! $settings['script_google_analytics'] ?? '' !!}
        {!! $settings['script_meta_pixel'] ?? '' !!}
        {!! $settings['script_tiktok_pixel'] ?? '' !!}
        {!! $settings['script_custom_head'] ?? '' !!}

        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        {!! $settings['script_gtm_body'] ?? '' !!}
        {!! $settings['script_custom_body'] ?? '' !!}

        @inertia
    </body>
</html>