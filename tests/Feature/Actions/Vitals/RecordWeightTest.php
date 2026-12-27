<?php

use App\Actions\Vitals\RecordWeight;

it('records a weight measurement rounded to two decimals', function () {
    $entry = app(RecordWeight::class)->handle([
        'weight_kg' => 72.567,
        'measured_at' => '2026-12-27 08:15:00',
        'notes' => 'En ayunas',
    ]);

    expect($entry->weight_kg)->toBe('72.57')
        ->and($entry->measured_at->toDateTimeString())->toBe('2026-12-27 08:15:00')
        ->and($entry->notes)->toBe('En ayunas');

    $this->assertDatabaseHas('weight_entries', [
        'id' => $entry->id,
        'weight_kg' => 72.57,
        'measured_at' => '2026-12-27 08:15:00',
        'notes' => 'En ayunas',
    ]);
});

it('records a weight measurement without optional notes', function () {
    $entry = app(RecordWeight::class)->handle([
        'weight_kg' => 80,
        'measured_at' => now(),
    ]);

    expect($entry->notes)->toBeNull();
    $this->assertDatabaseHas('weight_entries', [
        'id' => $entry->id,
        'weight_kg' => 80,
        'notes' => null,
    ]);
});

it('rejects invalid weight measurements without creating records', function (array $data, string $key) {
    $errors = validationErrors(fn () => app(RecordWeight::class)->handle($data));

    expect($errors)->toHaveKey($key);

    $this->assertDatabaseCount('weight_entries', 0);
})->with([
    'missing weight' => [['measured_at' => '2026-12-27 08:15:00'], 'weight_kg'],
    'zero weight' => [['weight_kg' => 0, 'measured_at' => '2026-12-27 08:15:00'], 'weight_kg'],
    'weight above range' => [['weight_kg' => 500.01, 'measured_at' => '2026-12-27 08:15:00'], 'weight_kg'],
    'non-numeric weight' => [['weight_kg' => 'abc', 'measured_at' => '2026-12-27 08:15:00'], 'weight_kg'],
    'missing date' => [['weight_kg' => 70], 'measured_at'],
    'invalid date' => [['weight_kg' => 70, 'measured_at' => 'not-a-date'], 'measured_at'],
]);

it('reports validation messages in the active locale', function () {
    $data = ['weight_kg' => 0, 'measured_at' => '2026-12-27 08:15:00'];

    app()->setLocale('es');
    $spanishErrors = validationErrors(fn () => app(RecordWeight::class)->handle($data));
    expect($spanishErrors['weight_kg'][0])->toBe('El campo peso (kg) debe ser al menos 0.1.');

    app()->setLocale('en');
    $englishErrors = validationErrors(fn () => app(RecordWeight::class)->handle($data));
    expect($englishErrors['weight_kg'][0])->toBe('The weight (kg) field must be at least 0.1.');
});
