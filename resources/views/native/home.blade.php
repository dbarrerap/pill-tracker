<native:scroll-view ref="home-screen" fill class="bg-theme-background">
    <native:column fill class="safe-area w-full items-center justify-center gap-6 p-6">
        <native:column ref="home-header" class="w-full items-center gap-2">
            <native:text class="text-sm font-semibold text-theme-primary">{{ __('app.home.eyebrow') }}</native:text>
            <native:text class="text-3xl font-bold text-center text-theme-on-background">{{ __('app.home.title') }}</native:text>
            <native:text class="text-lg font-medium text-center text-theme-on-surface">{{ __('app.home.tagline') }}</native:text>
            <native:text class="text-base text-center text-theme-on-surface-variant">{{ __('app.home.intro') }}</native:text>
        </native:column>

        <native:column ref="home-modules" class="w-full gap-3">
            @foreach ($modules as $module)
                <native:row ref="module-{{ $module['key'] }}" class="w-full items-center gap-4 rounded-2xl bg-theme-surface p-4 shadow-md">
                    <native:column class="items-center justify-center rounded-xl bg-theme-surface-variant p-3">
                        <native:icon :name="$module['icon']" :size="24" class="text-theme-primary" />
                    </native:column>
                    <native:column class="flex-1 gap-1">
                        <native:text class="text-base font-semibold text-theme-on-surface">{{ $module['title'] }}</native:text>
                        <native:text class="text-sm text-theme-on-surface-variant">{{ $module['description'] }}</native:text>
                    </native:column>
                </native:row>
            @endforeach
        </native:column>

        <native:column ref="home-footer" class="w-full items-center gap-1">
            <native:text class="text-sm text-center text-theme-on-surface-variant">{{ __('app.home.privacy_note') }}</native:text>
            <native:text class="text-xs text-center text-theme-on-surface-variant opacity-80">{{ __('app.home.localization_note') }}</native:text>
        </native:column>
    </native:column>
</native:scroll-view>
