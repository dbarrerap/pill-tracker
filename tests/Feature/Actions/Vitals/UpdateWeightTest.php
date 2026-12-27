<?php

use App\Actions\Vitals\UpdateWeight;
use App\Models\WeightEntry;

it('updates a weight measurement rounded to two decimals', function () {
    $entry = WeightEntry::factory()->create([
        'weight_kg' => 70.00,
        'measured_at' => '2026-12-20 08:00:00',
        'notes' => 'Antes',
    ]);

    $updated = app(UpdateWeight::class)->handle($entry, [
        'weight_kg' => 71.239,
        'measured_at' => '2026-12-27 07:45:00',
        'notes' => 'En ayunas',
    ]);

    expect($updated->weight_kg)->toBe('71.24')
        ->and($updated->measured_at->toDateTimeString())->toBe('2026-12-27 07:45:00')
        ->and($updated->notes)->toBe('En ayunas');

    $this->assertDatabaseHas('weight_entries', [
        'id' => $entry->id,
        'weight_kg' => 71.24,
        'measured_at' => '2026-12-27 07:45:00',
        'notes' => 'En ayunas',
    ]);
});

it('rejects invalid weight updates without changing the measurement', function (array $data, string $key) {
    $entry = WeightEntry::factory()->create([
        'weight_kg' => 70.5,
        'measured_at' => '2026-12-20 08:00:00',
        'notes' => 'Original',
    ]);

    $errors = validationErrors(fn () => app(UpdateWeight::class)->handle($entry, $data));

    expect($errors)->toHaveKey($key);

    $this->assertDatabaseHas('weight_entries', [
        'id' => $entry->id,
        'weight_kg' => 70.5,
        'measured_at' => '2026-12-20 08:00:00',
        'notes' => 'Original',
    ]);
})->with([
    'zero weight' => [['weight_kg' => 0, 'measured_at' => '2026-12-27 07:45:00'], 'weight_kg'],
    'missing date' => [['weight_kg' => 70, 'measured_at' => ''], 'measured_at'],
    'invalid date' => [['weight_kg' => 70, 'measured_at' => 'not-a-date'], 'measured_at'],
]);
