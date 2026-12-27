<?php

use App\Models\Medication;
use App\Models\MedicationStockMovement;

it('reports low stock when remaining stock is at or below the minimum', function (int $currentStock, int $minimumStock, bool $expected) {
    $medication = Medication::factory()->make([
        'current_stock' => $currentStock,
        'minimum_stock' => $minimumStock,
    ]);

    expect($medication->isLowStock())->toBe($expected);
})->with([
    'below minimum' => [4, 5, true],
    'at minimum' => [5, 5, true],
    'above minimum' => [6, 5, false],
    'zero minimum with zero stock' => [0, 0, true],
    'zero minimum with stock' => [1, 0, false],
]);

it('returns only low stock medications from the low stock scope', function () {
    $low = Medication::factory()->lowStock()->create(['name' => 'Low']);
    $out = Medication::factory()->outOfStock()->create(['name' => 'Out']);
    Medication::factory()->create([
        'name' => 'Stocked',
        'minimum_stock' => 5,
        'current_stock' => 10,
    ]);

    $results = Medication::query()->lowStock()->orderBy('id')->pluck('id')->all();

    expect($results)->toBe([$low->id, $out->id]);
});

it('removes stock movements when the medication is deleted', function () {
    $movement = MedicationStockMovement::factory()->create();
    $medication = $movement->medication;

    $medication->delete();

    $this->assertDatabaseMissing('medications', ['id' => $medication->id]);
    $this->assertDatabaseMissing('medication_stock_movements', ['id' => $movement->id]);
});
