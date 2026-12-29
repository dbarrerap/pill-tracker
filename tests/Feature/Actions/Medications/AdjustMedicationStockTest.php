<?php

use App\Actions\Medications\AdjustMedicationStock;
use App\Enums\MedicationMovementType;
use App\Models\Medication;

it('sets the counted stock and records the signed difference', function (int $currentStock, int $newStock, int $expectedDelta) {
    $this->freezeTime();
    $now = now();

    $medication = Medication::factory()->create(['current_stock' => $currentStock]);

    $updated = app(AdjustMedicationStock::class)->handle($medication, [
        'new_stock' => $newStock,
        'notes' => 'Conteo físico',
    ]);

    expect($updated->current_stock)->toBe($newStock);

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => $newStock,
    ]);

    $movement = $updated->stockMovements()->sole();

    expect($movement->type)->toBe(MedicationMovementType::Adjustment)
        ->and($movement->delta)->toBe($expectedDelta)
        ->and($movement->occurred_at->toDateTimeString())->toBe($now->toDateTimeString())
        ->and($movement->notes)->toBe('Conteo físico');
})->with([
    'increase' => [10, 14, 4],
    'decrease' => [10, 6, -4],
    'to zero' => [10, 0, -10],
]);

it('records no movement when the counted stock matches the current stock', function () {
    $medication = Medication::factory()->create(['current_stock' => 10]);

    $updated = app(AdjustMedicationStock::class)->handle($medication, ['new_stock' => 10]);

    expect($updated->current_stock)->toBe(10);

    $this->assertDatabaseCount('medication_stock_movements', 0);
});

it('rejects a future adjustment time without changing records', function () {
    $this->freezeTime();

    $medication = Medication::factory()->create(['current_stock' => 10]);

    $errors = validationErrors(fn () => app(AdjustMedicationStock::class)->handle($medication, [
        'new_stock' => 6,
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

it('rejects a negative stock count without changing records', function () {
    $medication = Medication::factory()->create(['current_stock' => 10]);

    $errors = validationErrors(fn () => app(AdjustMedicationStock::class)->handle($medication, [
        'new_stock' => -1,
    ]));

    expect($errors)->toHaveKey('new_stock');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'current_stock' => 10,
    ]);
    $this->assertDatabaseCount('medication_stock_movements', 0);
});
