<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <meta name="theme-color" content="#072330">
        <script>
            (function () {
                var themeKey = 'pill-tracker:theme';
                var colors = { dark: '#072330', light: '#dad3c6' };
                var theme = 'dark';

                try {
                    var storedTheme = window.localStorage.getItem(themeKey);

                    if (storedTheme === 'light' || storedTheme === 'dark') {
                        theme = storedTheme;
                    }
                } catch (error) {}

                document.documentElement.dataset.theme = theme;
                document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colors[theme]);
            })();
        </script>
        <title inertia>{{ config('app.name', 'Pill Tracker') }}</title>
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body class="nativephp-safe-area min-h-screen bg-page text-ink antialiased">
        @inertia
    </body>
</html>
