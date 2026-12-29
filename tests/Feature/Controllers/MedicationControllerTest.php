<?php

use App\Enums\MedicationMovementType;
use App\Enums\MedicationPresentation;
use App\Models\Medication;
use App\Models\MedicationStockMovement;
use Inertia\Testing\AssertableInertia as Assert;

it('renders the medication inventory ordered by name', function () {
    Medication::factory()->create([
        'name' => 'Zinc',
        'dosage' => '50 mg',
        'minimum_stock' => 5,
        'current_stock' => 2,
        'notes' => 'Con el almuerzo',
    ]);
    Medication::factory()->create([
        'name' => 'Aspirina',
        'dosage' => '100 mg',
        'presentation' => MedicationPresentation::Caplet,
        'default_intake_quantity' => 2,
        'minimum_stock' => 3,
        'current_stock' => 10,
        'notes' => null,
    ]);

    $this->get('/medications')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Medications/Index')
            ->has('medications', 2)
            ->where('medications.0.name', 'Aspirina')
            ->where('medications.0.dosage', '100 mg')
            ->where('medications.0.presentation', 'caplet')
            ->where('medications.0.default_intake_quantity', 2)
            ->where('medications.0.minimum_stock', 3)
            ->where('medications.0.current_stock', 10)
            ->where('medications.0.is_low_stock', false)
            ->where('medications.1.name', 'Zinc')
            ->where('medications.1.presentation', 'pill')
            ->where('medications.1.default_intake_quantity', 1)
            ->where('medications.1.notes', 'Con el almuerzo')
            ->where('medications.1.is_low_stock', true)
        );
});

it('renders the create medication form without a medication', function () {
    $this->get('/medications/create')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Medications/Form')
            ->where('medication', null)
        );
});

it('stores a medication with initial stock and redirects to its detail page', function () {
    $this->freezeTime();
    $now = now();

    $response = $this->post('/medications', [
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => 'dragee',
        'default_intake_quantity' => 3,
        'minimum_stock' => 5,
        'initial_stock' => 12,
        'notes' => 'Tomar con alimentos',
    ]);

    $medication = Medication::query()->sole();

    $response->assertRedirect(route('medications.show', $medication))
        ->assertSessionHas('success', 'Medicamento agregado.');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => 'dragee',
        'default_intake_quantity' => 3,
        'minimum_stock' => 5,
        'current_stock' => 12,
        'notes' => 'Tomar con alimentos',
    ]);

    $movement = $medication->stockMovements()->sole();

    expect($movement->type)->toBe(MedicationMovementType::Initial)
        ->and($movement->delta)->toBe(12)
        ->and($movement->occurred_at->toDateTimeString())->toBe($now->toDateTimeString());
});

it('rejects invalid medication data with Spanish validation messages', function () {
    $this->from('/medications/create')
        ->post('/medications', [
            'name' => '   ',
            'presentation' => 'liquid',
            'default_intake_quantity' => 0,
            'minimum_stock' => -1,
        ])
        ->assertRedirect('/medications/create')
        ->assertSessionHasErrors([
            'name' => 'El campo nombre es obligatorio.',
            'presentation' => 'El campo presentación seleccionado no es válido.',
            'default_intake_quantity' => 'El campo dosis por toma debe ser al menos 1.',
            'minimum_stock' => 'El campo stock mínimo debe ser al menos 0.',
        ]);

    $this->assertDatabaseCount('medications', 0);
    $this->assertDatabaseCount('medication_stock_movements', 0);
});

it('uses the session locale for validation and flash messages', function () {
    $this->withSession(['locale' => 'en'])
        ->from('/medications/create')
        ->post('/medications', ['name' => ''])
        ->assertRedirect('/medications/create')
        ->assertSessionHasErrors(['name' => 'The name field is required.']);

    $response = $this->withSession(['locale' => 'en'])->post('/medications', ['name' => 'Ibuprofen']);

    $medication = Medication::query()->sole();

    $response->assertRedirect(route('medications.show', $medication))
        ->assertSessionHas('success', 'Medication added.');

    expect($medication->presentation)->toBe(MedicationPresentation::Pill)
        ->and($medication->default_intake_quantity)->toBe(1);
});

it('shows a medication with its stock movements newest first', function () {
    $medication = Medication::factory()->create([
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => MedicationPresentation::Softgel,
        'default_intake_quantity' => 2,
        'minimum_stock' => 5,
        'current_stock' => 7,
        'notes' => 'Tomar con alimentos',
    ]);

    $initial = MedicationStockMovement::factory()->for($medication)->create([
        'type' => MedicationMovementType::Initial,
        'delta' => 10,
        'occurred_at' => '2026-12-20 08:00:00',
        'notes' => null,
    ]);
    $intake = MedicationStockMovement::factory()->for($medication)->create([
        'type' => MedicationMovementType::Intake,
        'delta' => -3,
        'occurred_at' => '2026-12-21 09:00:00',
        'notes' => 'Desayuno',
    ]);

    $this->get(route('medications.show', $medication))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Medications/Show')
            ->where('medication.id', $medication->id)
            ->where('medication.name', 'Ibuprofeno')
            ->where('medication.presentation', 'softgel')
            ->where('medication.default_intake_quantity', 2)
            ->where('medication.current_stock', 7)
            ->where('medication.minimum_stock', 5)
            ->where('medication.is_low_stock', false)
            ->has('movements', 2)
            ->where('movements.0.id', $intake->id)
            ->where('movements.0.type', 'intake')
            ->where('movements.0.delta', -3)
            ->where('movements.0.occurred_at', '2026-12-21T09:00:00+00:00')
            ->where('movements.0.notes', 'Desayuno')
            ->where('movements.1.id', $initial->id)
            ->where('movements.1.type', 'initial')
            ->where('movements.1.delta', 10)
        );
});

it('renders the edit medication form with the medication data', function () {
    $medication = Medication::factory()->create([
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => MedicationPresentation::Capsule,
        'default_intake_quantity' => 3,
        'minimum_stock' => 5,
        'current_stock' => 20,
        'notes' => 'Tomar con alimentos',
    ]);

    $this->get(route('medications.edit', $medication))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Medications/Form')
            ->where('medication.id', $medication->id)
            ->where('medication.name', 'Ibuprofeno')
            ->where('medication.presentation', 'capsule')
            ->where('medication.default_intake_quantity', 3)
            ->where('medication.minimum_stock', 5)
            ->where('medication.current_stock', 20)
        );
});

it('updates medication details without changing its stock', function () {
    $medication = Medication::factory()->create([
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => MedicationPresentation::Pill,
        'default_intake_quantity' => 1,
        'minimum_stock' => 5,
        'current_stock' => 20,
        'notes' => null,
    ]);

    $this->put(route('medications.update', $medication), [
        'name' => 'Ibuprofeno forte',
        'dosage' => '600 mg',
        'presentation' => 'chewable',
        'default_intake_quantity' => 4,
        'minimum_stock' => 8,
        'notes' => 'Solo con receta',
    ])
        ->assertRedirect(route('medications.show', $medication))
        ->assertSessionHas('success', 'Medicamento actualizado.');

    $this->assertDatabaseHas('medications', [
        'id' => $medication->id,
        'name' => 'Ibuprofeno forte',
        'dosage' => '600 mg',
        'presentation' => 'chewable',
        'default_intake_quantity' => 4,
        'minimum_stock' => 8,
        'current_stock' => 20,
        'notes' => 'Solo con receta',
    ]);
});

it('deletes a medication and its stock history', function () {
    $movement = MedicationStockMovement::factory()->create();
    $medication = $movement->medication;

    $this->delete(route('medications.destroy', $medication))
        ->assertRedirect(route('medications.index'))
        ->assertSessionHas('success', 'Medicamento eliminado.');

    $this->assertDatabaseMissing('medications', ['id' => $medication->id]);
    $this->assertDatabaseMissing('medication_stock_movements', ['id' => $movement->id]);
});
