<?php

use App\Actions\Vitals\UpdateHeartRate;
use App\Models\HeartRateEntry;

it('updates a heart rate measurement', function () {
    $entry = HeartRateEntry::factory()->create([
        'bpm' => 70,
        'measured_at' => '2026-12-20 09:00:00',
        'notes' => 'Antes',
    ]);

    $updated = app(UpdateHeartRate::class)->handle($entry, [
        'bpm' => '86',
        'measured_at' => '2026-12-27 09:15:00',
        'notes' => 'Después de caminar',
    ]);

    expect($updated->bpm)->toBe(86)
        ->and($updated->measured_at->toDateTimeString())->toBe('2026-12-27 09:15:00')
        ->and($updated->notes)->toBe('Después de caminar');

    $this->assertDatabaseHas('heart_rate_entries', [
        'id' => $entry->id,
        'bpm' => 86,
        'measured_at' => '2026-12-27 09:15:00',
        'notes' => 'Después de caminar',
    ]);
});

it('rejects invalid heart rate updates without changing the measurement', function (array $data, string $key) {
    $entry = HeartRateEntry::factory()->create([
        'bpm' => 70,
        'measured_at' => '2026-12-20 09:00:00',
        'notes' => 'Original',
    ]);

    $errors = validationErrors(fn () => app(UpdateHeartRate::class)->handle($entry, $data));

    expect($errors)->toHaveKey($key);

    $this->assertDatabaseHas('heart_rate_entries', [
        'id' => $entry->id,
        'bpm' => 70,
        'measured_at' => '2026-12-20 09:00:00',
        'notes' => 'Original',
    ]);
})->with([
    'above range' => [['bpm' => 301, 'measured_at' => '2026-12-27 09:15:00'], 'bpm'],
    'decimal rate' => [['bpm' => 72.5, 'measured_at' => '2026-12-27 09:15:00'], 'bpm'],
    'missing date' => [['bpm' => 72, 'measured_at' => ''], 'measured_at'],
]);
