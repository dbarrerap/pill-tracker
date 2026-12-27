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
