<?php

namespace App\NativeComponents;

use Illuminate\View\View;
use Native\Mobile\Edge\NativeComponent;

class Home extends NativeComponent
{
    /**
     * Icons mapped to both SF Symbols and Material Icons by NativePHP.
     *
     * @var array<string, string>
     */
    protected const MODULE_ICONS = [
        'medications' => 'inventory',
        'vitals' => 'heart',
        'appointments' => 'calendar',
    ];

    public function render(): View
    {
        $modules = collect(__('app.home.modules'))
            ->map(fn (array $module, string $key): array => [
                'key' => $key,
                'icon' => self::MODULE_ICONS[$key] ?? 'info',
                'title' => $module['title'],
                'description' => $module['description'],
            ])
            ->values()
            ->all();

        return view('native.home', [
            'modules' => $modules,
        ]);
    }
}
