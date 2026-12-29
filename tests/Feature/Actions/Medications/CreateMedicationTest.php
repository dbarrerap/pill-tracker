<?php

use App\Actions\Medications\CreateMedication;
use App\Enums\MedicationMovementType;
use App\Enums\MedicationPresentation;

it('creates a medication with initial stock and records the initial movement', function () {
    $this->freezeTime();
    $now = now();

    $medication = app(CreateMedication::class)->handle([
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => 'capsule',
        'default_intake_quantity' => 2,
        'minimum_stock' => 5,
        'initial_stock' => 12,
        'notes' => 'Tomar con alimentos.',
    ]);

    expect($medication->exists)->toBeTrue()
        ->and($medication->name)->toBe('Ibuprofeno')
        ->and($medication->dosage)->toBe('400 mg')
        ->and($medication->presentation)->toBe(MedicationPresentation::Capsule)
        ->and($medication->default_intake_quantity)->toBe(2)
        ->and($medication->minimum_stock)->toBe(5)
        ->and($medication->current_stock)->toBe(12)
        ->and($medication->notes)->toBe('Tomar con alimentos.');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => 'capsule',
        'default_intake_quantity' => 2,
        'minimum_stock' => 5,
        'current_stock' => 12,
        'notes' => 'Tomar con alimentos.',
    ]);

    $movement = $medication->stockMovements()->sole();

    expect($movement->type)->toBe(MedicationMovementType::Initial)
        ->and($movement->delta)->toBe(12)
        ->and($movement->occurred_at->toDateTimeString())->toBe($now->toDateTimeString())
        ->and($movement->notes)->toBeNull();

    $this->assertDatabaseHas('medication_stock_movements', [
        'id' => $movement->id,
        'medication_id' => $medication->id,
        'type' => MedicationMovementType::Initial->value,
        'delta' => 12,
        'occurred_at' => $now->toDateTimeString(),
    ]);
});

it('creates a medication without stock or movements when initial stock is zero', function () {
    $medication = app(CreateMedication::class)->handle(['name' => 'Paracetamol']);

    expect($medication->minimum_stock)->toBe(0)
        ->and($medication->current_stock)->toBe(0)
        ->and($medication->dosage)->toBeNull()
        ->and($medication->presentation)->toBe(MedicationPresentation::Pill)
        ->and($medication->default_intake_quantity)->toBe(1)
        ->and($medication->notes)->toBeNull();

    $this->assertDatabaseCount('medications', 1);
    $this->assertDatabaseCount('medication_stock_movements', 0);
});

it('rejects invalid medication data without creating records', function (array $data, string $key) {
    $errors = validationErrors(fn () => app(CreateMedication::class)->handle($data));

    expect($errors)->toHaveKey($key);

    $this->assertDatabaseCount('medications', 0);
    $this->assertDatabaseCount('medication_stock_movements', 0);
})->with([
    'blank name' => [['name' => '   '], 'name'],
    'negative minimum stock' => [['name' => 'Ibuprofeno', 'minimum_stock' => -1], 'minimum_stock'],
    'negative initial stock' => [['name' => 'Ibuprofeno', 'initial_stock' => -1], 'initial_stock'],
    'unsupported presentation' => [['name' => 'Ibuprofeno', 'presentation' => 'liquid'], 'presentation'],
    'zero intake quantity' => [['name' => 'Ibuprofeno', 'default_intake_quantity' => 0], 'default_intake_quantity'],
    'negative intake quantity' => [['name' => 'Ibuprofeno', 'default_intake_quantity' => -1], 'default_intake_quantity'],
]);
