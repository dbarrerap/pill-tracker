<?php

use App\Actions\Medications\RegisterMedicationIntake;
use App\Enums\MedicationMovementType;
use App\Models\Medication;

it('subtracts stock and records a negative intake movement', function () {
    $medication = Medication::factory()->create([
        'default_intake_quantity' => 2,
        'minimum_stock' => 5,
        'current_stock' => 10,
    ]);

    $updated = app(RegisterMedicationIntake::class)->handle($medication, [
        'quantity' => 3,
        'occurred_at' => '2026-12-27 08:00:00',
        'notes' => 'Después del desayuno',
    ]);

    expect($updated->current_stock)->toBe(7)
        ->and($updated->default_intake_quantity)->toBe(2);

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'default_intake_quantity' => 2,
        'current_stock' => 7,
    ]);

    $movement = $updated->stockMovements()->sole();

    expect($movement->type)->toBe(MedicationMovementType::Intake)
        ->and($movement->delta)->toBe(-3)
        ->and($movement->occurred_at->toDateTimeString())->toBe('2026-12-27 08:00:00')
        ->and($movement->notes)->toBe('Después del desayuno');

    $this->assertDatabaseHas('medication_stock_movements', [
        'id' => $movement->id,
        'medication_id' => $medication->id,
        'type' => MedicationMovementType::Intake->value,
        'delta' => -3,
    ]);
});

it('allows taking the remaining stock down to zero', function () {
    $medication = Medication::factory()->create([
        'minimum_stock' => 5,
        'current_stock' => 10,
    ]);

    $updated = app(RegisterMedicationIntake::class)->handle($medication, ['quantity' => 10]);

    expect($updated->current_stock)->toBe(0)
        ->and($updated->isLowStock())->toBeTrue()
        ->and($updated->stockMovements()->sole()->delta)->toBe(-10);
});

it('rejects an intake larger than the available stock without changing records', function () {
    $medication = Medication::factory()->create(['current_stock' => 4]);

    $errors = validationErrors(fn () => app(RegisterMedicationIntake::class)->handle($medication, [
        'quantity' => 5,
    ]));

    expect($errors)->toHaveKey('quantity')
        ->and($errors['quantity'][0])->toBe(__('app.medications.errors.insufficient_stock'));

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 4,
    ]);
    $this->assertDatabaseCount('medication_stock_movements', 0);
});

it('accepts an intake time equal to now', function () {
    $this->freezeTime();
    $now = now();

    $medication = Medication::factory()->create(['current_stock' => 10]);

    $updated = app(RegisterMedicationIntake::class)->handle($medication, [
        'quantity' => 2,
        'occurred_at' => $now->toIso8601String(),
    ]);

    $movement = $updated->stockMovements()->sole();

    expect($updated->current_stock)->toBe(8)
        ->and($movement->occurred_at->toDateTimeString())->toBe($now->toDateTimeString());
});

it('rejects a future intake time without changing records', function () {
    $this->freezeTime();

    $medication = Medication::factory()->create(['current_stock' => 10]);

    $errors = validationErrors(fn () => app(RegisterMedicationIntake::class)->handle($medication, [
        'quantity' => 2,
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

it('rejects non-positive intake quantities', function (int $quantity) {
    $medication = Medication::factory()->create(['current_stock' => 10]);

    $errors = validationErrors(fn () => app(RegisterMedicationIntake::class)->handle($medication, [
        'quantity' => $quantity,
    ]));

    expect($errors)->toHaveKey('quantity');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 10,
    ]);
    $this->assertDatabaseCount('medication_stock_movements', 0);
})->with([
    'zero' => [0],
    'negative' => [-2],
]);
