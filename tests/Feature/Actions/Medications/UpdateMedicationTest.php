<?php

use App\Actions\Medications\UpdateMedication;
use App\Enums\MedicationPresentation;
use App\Models\Medication;

it('updates details and the minimum stock without changing current stock', function () {
    $medication = Medication::factory()->create([
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'minimum_stock' => 5,
        'current_stock' => 20,
        'notes' => null,
    ]);

    $updated = app(UpdateMedication::class)->handle($medication, [
        'name' => 'Ibuprofeno forte',
        'dosage' => '600 mg',
        'presentation' => 'chewable',
        'default_intake_quantity' => 3,
        'minimum_stock' => 8,
        'notes' => 'Solo con receta.',
    ]);

    expect($updated->name)->toBe('Ibuprofeno forte')
        ->and($updated->dosage)->toBe('600 mg')
        ->and($updated->presentation)->toBe(MedicationPresentation::Chewable)
        ->and($updated->default_intake_quantity)->toBe(3)
        ->and($updated->minimum_stock)->toBe(8)
        ->and($updated->current_stock)->toBe(20)
        ->and($updated->notes)->toBe('Solo con receta.');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'name' => 'Ibuprofeno forte',
        'dosage' => '600 mg',
        'presentation' => 'chewable',
        'default_intake_quantity' => 3,
        'minimum_stock' => 8,
        'current_stock' => 20,
        'notes' => 'Solo con receta.',
    ]);
});

it('changes only the provided fields', function () {
    $medication = Medication::factory()->create([
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => MedicationPresentation::Capsule,
        'default_intake_quantity' => 2,
        'minimum_stock' => 5,
        'current_stock' => 20,
        'notes' => 'Tomar con alimentos.',
    ]);

    $updated = app(UpdateMedication::class)->handle($medication, ['minimum_stock' => 10]);

    expect($updated->name)->toBe('Ibuprofeno')
        ->and($updated->dosage)->toBe('400 mg')
        ->and($updated->presentation)->toBe(MedicationPresentation::Capsule)
        ->and($updated->default_intake_quantity)->toBe(2)
        ->and($updated->minimum_stock)->toBe(10)
        ->and($updated->current_stock)->toBe(20)
        ->and($updated->notes)->toBe('Tomar con alimentos.');
});

it('rejects invalid updates without changing the medication', function (array $data, string $key) {
    $medication = Medication::factory()->create([
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => MedicationPresentation::Capsule,
        'default_intake_quantity' => 2,
        'minimum_stock' => 5,
        'current_stock' => 20,
    ]);

    $errors = validationErrors(fn () => app(UpdateMedication::class)->handle($medication, $data));

    expect($errors)->toHaveKey($key);

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => 'capsule',
        'default_intake_quantity' => 2,
        'minimum_stock' => 5,
        'current_stock' => 20,
    ]);
})->with([
    'blank name' => [['name' => ''], 'name'],
    'negative minimum stock' => [['minimum_stock' => -1], 'minimum_stock'],
    'unsupported presentation' => [['presentation' => 'syrup'], 'presentation'],
    'zero intake quantity' => [['default_intake_quantity' => 0], 'default_intake_quantity'],
    'negative intake quantity' => [['default_intake_quantity' => -1], 'default_intake_quantity'],
]);
