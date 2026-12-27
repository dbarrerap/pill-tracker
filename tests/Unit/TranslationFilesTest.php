<?php

use Illuminate\Support\Arr;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

uses(TestCase::class);

it('keeps translation files and keys in sync across locales', function () {
    $spanishFiles = collect(File::files(lang_path('es')))
        ->map(fn (SplFileInfo $file): string => $file->getFilename())
        ->sort()
        ->values()
        ->all();

    $englishFiles = collect(File::files(lang_path('en')))
        ->map(fn (SplFileInfo $file): string => $file->getFilename())
        ->sort()
        ->values()
        ->all();

    expect($spanishFiles)->toBe($englishFiles)
        ->and($spanishFiles)->not->toBeEmpty();

    foreach ($spanishFiles as $file) {
        $spanish = Arr::dot(require lang_path("es/{$file}"));
        $english = Arr::dot(require lang_path("en/{$file}"));

        expect(array_keys($spanish))->toEqualCanonicalizing(array_keys($english));

        foreach ([$spanish, $english] as $lines) {
            foreach ($lines as $key => $line) {
                expect($line)->toBeString("{$file} [{$key}] must be a string")
                    ->and(trim($line))->not->toBeEmpty("{$file} [{$key}] must not be empty");
            }
        }
    }
});
