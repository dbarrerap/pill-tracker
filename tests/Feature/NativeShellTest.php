<?php

use Native\Mobile\Testing\Native;

it('starts on the native webview shell route', function () {
    expect(config('nativephp.start_url'))->toBe('/app');
});

it('loads the web application inside a fullscreen php-mode webview', function () {
    $screen = Native::visit('/app')
        ->assertElement('webview', fn (array $node): bool => ($node['props']['php'] ?? null) === true
            && ($node['props']['fullscreen'] ?? null) === true
            && ($node['props']['src'] ?? null) === '/');

    expect($screen->accessibilityViolations())->toBe([]);
});
