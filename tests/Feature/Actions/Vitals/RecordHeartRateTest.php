<?php

use App\Actions\Vitals\RecordHeartRate;

it('records a heart rate measurement', function () {
    $entry = app(RecordHeartRate::class)->handle([
        'bpm' => '72',
        'measured_at' => '2026-12-27 09:00:00',
        'notes' => 'En reposo',
    ]);

    expect($entry->bpm)->toBe(72)
        ->and($entry->measured_at->toDateTimeString())->toBe('2026-12-27 09:00:00')
        ->and($entry->notes)->toBe('En reposo');

    $this->assertDatabaseHas('heart_rate_entries', [
        'id' => $entry->id,
        'bpm' => 72,
        'measured_at' => '2026-12-27 09:00:00',
        'notes' => 'En reposo',
    ]);
});

it('accepts heart rate values at both boundaries', function (int $bpm) {
    $entry = app(RecordHeartRate::class)->handle([
        'bpm' => $bpm,
        'measured_at' => now(),
    ]);

    expect($entry->bpm)->toBe($bpm)
        ->and($entry->notes)->toBeNull();
})->with([
    'lower bound' => [20],
    'upper bound' => [300],
]);

it('rejects invalid heart rate measurements without creating records', function (array $data, string $key) {
    $errors = validationErrors(fn () => app(RecordHeartRate::class)->handle($data));

    expect($errors)->toHaveKey($key);

    $this->assertDatabaseCount('heart_rate_entries', 0);
})->with([
    'missing bpm' => [['measured_at' => '2026-12-27 09:00:00'], 'bpm'],
    'below range' => [['bpm' => 19, 'measured_at' => '2026-12-27 09:00:00'], 'bpm'],
    'above range' => [['bpm' => 301, 'measured_at' => '2026-12-27 09:00:00'], 'bpm'],
    'decimal bpm' => [['bpm' => 72.5, 'measured_at' => '2026-12-27 09:00:00'], 'bpm'],
    'missing date' => [['bpm' => 72], 'measured_at'],
    'invalid date' => [['bpm' => 72, 'measured_at' => 'not-a-date'], 'measured_at'],
]);
