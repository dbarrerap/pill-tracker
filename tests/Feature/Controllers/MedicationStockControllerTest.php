<?php

use App\Enums\MedicationMovementType;
use App\Models\Medication;

it('records a medication intake and redirects back with a flash message', function () {
    $medication = Medication::factory()->create([
        'minimum_stock' => 5,
        'current_stock' => 10,
    ]);

    $this->from(route('medications.show', $medication))
        ->post(route('medications.stock.intake', $medication), [
            'quantity' => 4,
            'occurred_at' => '2026-12-27 08:00:00',
            'notes' => 'Después del desayuno',
        ])
        ->assertRedirect(route('medications.show', $medication))
        ->assertSessionHas('success', 'Toma registrada.');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 6,
    ]);

    $movement = $medication->stockMovements()->sole();

    expect($movement->type)->toBe(MedicationMovementType::Intake)
        ->and($movement->delta)->toBe(-4)
        ->and($movement->occurred_at->toDateTimeString())->toBe('2026-12-27 08:00:00')
        ->and($movement->notes)->toBe('Después del desayuno');
});

it('records an intake from the home quick form and redirects back to the dashboard', function () {
    $medication = Medication::factory()->create([
        'default_intake_quantity' => 2,
        'minimum_stock' => 5,
        'current_stock' => 10,
    ]);

    $this->from(route('home'))
        ->post(route('medications.stock.intake', $medication), [
            'quantity' => 2,
            'occurred_at' => '2026-12-27 08:00:00',
            'notes' => 'Desde Inicio',
        ])
        ->assertRedirect(route('home'))
        ->assertSessionHas('success', 'Toma registrada.');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'default_intake_quantity' => 2,
        'current_stock' => 8,
    ]);

    $movement = $medication->stockMovements()->sole();

    expect($movement->type)->toBe(MedicationMovementType::Intake)
        ->and($movement->delta)->toBe(-2)
        ->and($movement->notes)->toBe('Desde Inicio');
});

it('rejects an intake larger than the available stock with a localized error', function () {
    $medication = Medication::factory()->create(['current_stock' => 4]);

    $this->from(route('medications.show', $medication))
        ->post(route('medications.stock.intake', $medication), ['quantity' => 5])
        ->assertRedirect(route('medications.show', $medication))
        ->assertSessionHasErrors([
            'quantity' => 'No hay suficientes unidades en inventario para registrar esa toma.',
        ]);

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 4,
    ]);
    $this->assertDatabaseCount('medication_stock_movements', 0);
});

it('rejects stock movements with a future date', function (string $routeName, array $payload) {
    $this->freezeTime();

    $medication = Medication::factory()->create(['current_stock' => 10]);

    $this->from(route('medications.show', $medication))
        ->post(route($routeName, $medication), [
            ...$payload,
            'occurred_at' => now()->addMinute()->toIso8601String(),
        ])
        ->assertRedirect(route('medications.show', $medication))
        ->assertSessionHasErrors([
            'occurred_at' => 'El campo fecha no puede estar en el futuro.',
        ]);

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 10,
    ]);
    $this->assertDatabaseCount('medication_stock_movements', 0);
})->with([
    'intake' => ['medications.stock.intake', ['quantity' => 2]],
    'restock' => ['medications.stock.restock', ['quantity' => 5]],
    'adjust' => ['medications.stock.adjust', ['new_stock' => 6]],
]);

it('restocks a medication and records the movement', function () {
    $medication = Medication::factory()->create(['current_stock' => 10]);

    $this->from(route('medications.show', $medication))
        ->post(route('medications.stock.restock', $medication), [
            'quantity' => 15,
            'occurred_at' => '2026-12-27 10:00:00',
            'notes' => 'Farmacia',
        ])
        ->assertRedirect(route('medications.show', $medication))
        ->assertSessionHas('success', 'Stock repuesto.');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 25,
    ]);

    $movement = $medication->stockMovements()->sole();

    expect($movement->type)->toBe(MedicationMovementType::Restock)
        ->and($movement->delta)->toBe(15)
        ->and($movement->notes)->toBe('Farmacia');
});

it('adjusts a medication stock and records the signed difference', function () {
    $medication = Medication::factory()->create(['current_stock' => 10]);

    $this->from(route('medications.show', $medication))
        ->post(route('medications.stock.adjust', $medication), [
            'new_stock' => 6,
            'occurred_at' => '2026-12-27 11:00:00',
            'notes' => 'Conteo físico',
        ])
        ->assertRedirect(route('medications.show', $medication))
        ->assertSessionHas('success', 'Stock ajustado.');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 6,
    ]);

    $movement = $medication->stockMovements()->sole();

    expect($movement->type)->toBe(MedicationMovementType::Adjustment)
        ->and($movement->delta)->toBe(-4)
        ->and($movement->notes)->toBe('Conteo físico');
});
