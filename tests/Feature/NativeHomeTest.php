<?php

use Illuminate\Support\Facades\App;
use Native\Mobile\Testing\Native;

it('renders the Pill Tracker home in Spanish by default', function () {
    expect(App::getLocale())->toBe('es');

    $screen = Native::visit('/')
        ->assertSee('Pill Tracker')
        ->assertSee('Tu tratamiento, bajo control.')
        ->assertSee('Medicamentos')
        ->assertSee('Peso y ritmo cardiaco')
        ->assertSee('Citas médicas')
        ->assertSee('Tus datos se guardan solo en este dispositivo.')
        ->assertSee('Disponible en español e inglés.')
        ->assertDontSee('Your treatment, under control.')
        ->assertElement('scroll_view', fn (array $node): bool => ($node['ref'] ?? null) === 'home-screen'
            && ($node['style']['bg_color'] ?? null) === config('native-ui.theme.light.background'))
        ->assertElement('row', fn (array $node): bool => ($node['ref'] ?? null) === 'module-medications')
        ->assertElement('row', fn (array $node): bool => ($node['ref'] ?? null) === 'module-vitals')
        ->assertElement('row', fn (array $node): bool => ($node['ref'] ?? null) === 'module-appointments')
        ->assertElement('icon', fn (array $node): bool => ($node['props']['name'] ?? null) === 'inventory')
        ->assertElement('icon', fn (array $node): bool => ($node['props']['name'] ?? null) === 'heart')
        ->assertElement('icon', fn (array $node): bool => ($node['props']['name'] ?? null) === 'calendar');

    expect($screen->accessibilityViolations())->toBe([]);
});

it('renders the home in English when the app locale is English', function () {
    App::setLocale('en');

    Native::visit('/')
        ->assertSee('Your health, organized')
        ->assertSee('Your treatment, under control.')
        ->assertSee('Medications')
        ->assertSee('Weight & heart rate')
        ->assertSee('Medical appointments')
        ->assertSee('Your data stays on this device only.')
        ->assertSee('Available in Spanish and English.')
        ->assertDontSee('Tu tratamiento, bajo control.');
});
