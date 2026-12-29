<?php

use App\Actions\Medications\RestockMedication;
use App\Enums\MedicationMovementType;
use App\Models\Medication;

it('adds stock and records a restock movement', function () {
    $this->freezeTime();
    $now = now();

    $medication = Medication::factory()->create(['current_stock' => 10]);

    $updated = app(RestockMedication::class)->handle($medication, [
        'quantity' => 15,
        'notes' => 'Farmacia',
    ]);

    expect($updated->current_stock)->toBe(25);

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 25,
    ]);

    $movement = $updated->stockMovements()->sole();

    expect($movement->type)->toBe(MedicationMovementType::Restock)
        ->and($movement->delta)->toBe(15)
        ->and($movement->occurred_at->toDateTimeString())->toBe($now->toDateTimeString())
        ->and($movement->notes)->toBe('Farmacia');

    $this->assertDatabaseHas('medication_stock_movements', [
        'id' => $movement->id,
        'medication_id' => $medication->id,
        'type' => MedicationMovementType::Restock->value,
        'delta' => 15,
        'occurred_at' => $now->toDateTimeString(),
        'notes' => 'Farmacia',
    ]);
});

it('stores an explicit restock date when provided', function () {
    $medication = Medication::factory()->create(['current_stock' => 10]);

    app(RestockMedication::class)->handle($medication, [
        'quantity' => 5,
        'occurred_at' => '2026-12-20 09:30:00',
    ]);

    $movement = $medication->stockMovements()->sole();

    expect($movement->occurred_at->toDateTimeString())->toBe('2026-12-20 09:30:00');
});

it('rejects a future restock time without changing records', function () {
    $this->freezeTime();

    $medication = Medication::factory()->create(['current_stock' => 10]);

    $errors = validationErrors(fn () => app(RestockMedication::class)->handle($medication, [
        'quantity' => 5,
        'occurred_at' => now()->addMinute()->toIso8601String(),
    ]));

    expect($errors)->toHaveKey('occurred_at')
        ->and($errors['occurred_at'][0])->toBe('El campo fecha no puede estar en el futuro.');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 10,
    ]);
    $this->assertDatabaseCount('medication_stock_movements', 0);
});

it('rejects invalid restocks without changing stock', function (array $data, string $key) {
    $medication = Medication::factory()->create(['current_stock' => 10]);

    $errors = validationErrors(fn () => app(RestockMedication::class)->handle($medication, $data));

    expect($errors)->toHaveKey($key);

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 10,
    ]);
    $this->assertDatabaseCount('medication_stock_movements', 0);
})->with([
    'zero quantity' => [['quantity' => 0], 'quantity'],
    'negative quantity' => [['quantity' => -3], 'quantity'],
    'invalid date' => [['quantity' => 5, 'occurred_at' => 'not-a-date'], 'occurred_at'],
]);
