<?php

use App\Support\LocaleResolver;
use Tests\TestCase;

uses(TestCase::class);

beforeEach(function () {
    config([
        'app.locale' => 'es',
        'app.base_locale' => 'es',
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
        'app.base_locale' => 'es',
        'nativephp.supported_locales' => ['en'],
    ]);

    expect(app(LocaleResolver::class)->resolve('es-AR'))->toBe('es');
});

it('lists each configured locale once', function () {
    config(['nativephp.supported_locales' => ['en', 'es', 'es', '']]);

    expect(app(LocaleResolver::class)->supported())->toBe(['es', 'en']);
});

it('keeps the supported locale order stable when the active locale changes', function () {
    app()->setLocale('en');

    expect(config('app.locale'))->toBe('en')
        ->and(app(LocaleResolver::class)->supported())->toBe(['es', 'en']);
});

it('checks whether a locale can be selected for the app', function (string $locale, bool $expected) {
    expect(app(LocaleResolver::class)->isSupported($locale))->toBe($expected);
})->with([
    'spanish' => ['es', true],
    'english' => ['en', true],
    'case insensitive' => ['EN', true],
    'regional tag' => ['es-MX', false],
    'unsupported' => ['fr', false],
    'empty' => ['', false],
]);
