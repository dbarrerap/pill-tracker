<?php

use Inertia\Testing\AssertableInertia as Assert;

it('renders the settings page', function () {
    $this->get(route('settings.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Settings/Index')
            ->where('locale', 'es')
            ->where('supportedLocales', ['es', 'en'])
        );
});
