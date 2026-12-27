<?php

use App\Support\LocaleResolver;
use Tests\TestCase;

uses(TestCase::class);

beforeEach(function () {
    config([
        'app.locale' => 'es',
        'nativephp.supported_locales' => ['es', 'en'],
    ]);
});

it('resolves a supported device language to an app locale', function (string $deviceLanguage, ?string $expectedLocale) {
    expect(app(LocaleResolver::class)->resolve($deviceLanguage))->toBe($expectedLocale);
})->with([
    'spanish' => ['es', 'es'],
    'spanish regional' => ['es-MX', 'es'],
    'spanish with underscore region' => ['es_ES', 'es'],
    'spanish mixed case' => ['ES-mx', 'es'],
    'english' => ['en', 'en'],
    'english regional' => ['en-US', 'en'],
    'unsupported language' => ['fr-FR', null],
    'unknown language' => ['xx', null],
    'empty' => ['', null],
]);

it('returns null when no device language is available', function (?string $deviceLanguage) {
    expect(app(LocaleResolver::class)->resolve($deviceLanguage))->toBeNull();
})->with([
    'null' => [null],
    'blank' => ['   '],
]);

it('always supports the base app locale', function () {
    config([
        'app.locale' => 'es',
        'nativephp.supported_locales' => ['en'],
    ]);

    expect(app(LocaleResolver::class)->resolve('es-AR'))->toBe('es');
});
