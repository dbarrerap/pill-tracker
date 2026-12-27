<?php

use App\Models\WeightEntry;
use Inertia\Testing\AssertableInertia as Assert;

it('renders the weight history ordered newest first', function () {
    WeightEntry::factory()->create([
        'weight_kg' => 72.5,
        'measured_at' => '2026-12-20 08:00:00',
        'notes' => 'Anterior',
    ]);
    WeightEntry::factory()->create([
        'weight_kg' => 71.25,
        'measured_at' => '2026-12-27 08:00:00',
        'notes' => 'Reciente',
    ]);

    $this->get('/weight')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Weight/Index')
            ->has('entries', 2)
            ->where('entries.0.weight_kg', 71.25)
            ->where('entries.0.measured_at', '2026-12-27T08:00:00+00:00')
            ->where('entries.0.notes', 'Reciente')
            ->where('entries.1.weight_kg', 72.5)
            ->where('entries.1.notes', 'Anterior')
        );
});

it('renders the create weight form without an entry', function () {
    $this->get('/weight/create')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Weight/Form')
            ->where('entry', null)
        );
});

it('stores a weight measurement and redirects to the history', function () {
    $this->post('/weight', [
        'weight_kg' => 72.567,
        'measured_at' => '2026-12-27 08:15:00',
        'notes' => 'En ayunas',
    ])
        ->assertRedirect(route('weight.index'))
        ->assertSessionHas('success', 'Peso registrado.');

    $this->assertDatabaseHas('weight_entries', [
        'weight_kg' => 72.57,
        'measured_at' => '2026-12-27 08:15:00',
        'notes' => 'En ayunas',
    ]);
});

it('rejects invalid weight measurements with localized errors', function () {
    $this->from('/weight/create')
        ->post('/weight', [
            'weight_kg' => 0,
            'measured_at' => '',
        ])
        ->assertRedirect('/weight/create')
        ->assertSessionHasErrors([
            'weight_kg' => 'El campo peso (kg) debe ser al menos 0.1.',
            'measured_at' => 'El campo fecha de medición es obligatorio.',
        ]);

    $this->assertDatabaseCount('weight_entries', 0);
});

it('renders the edit weight form with the entry', function () {
    $entry = WeightEntry::factory()->create([
        'weight_kg' => 72.5,
        'measured_at' => '2026-12-27 08:15:00',
        'notes' => 'En ayunas',
    ]);

    $this->get(route('weight.edit', $entry))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Weight/Form')
            ->where('entry.id', $entry->id)
            ->where('entry.weight_kg', 72.5)
            ->where('entry.measured_at', '2026-12-27T08:15:00+00:00')
            ->where('entry.notes', 'En ayunas')
        );
});

it('updates a weight measurement and redirects to the history', function () {
    $entry = WeightEntry::factory()->create([
        'weight_kg' => 72.5,
        'measured_at' => '2026-12-20 08:00:00',
        'notes' => 'Antes',
    ]);

    $this->put(route('weight.update', $entry), [
        'weight_kg' => 71.239,
        'measured_at' => '2026-12-27 07:45:00',
        'notes' => 'En ayunas',
    ])
        ->assertRedirect(route('weight.index'))
        ->assertSessionHas('success', 'Medición de peso actualizada.');

    $this->assertDatabaseHas('weight_entries', [
        'id' => $entry->id,
        'weight_kg' => 71.24,
        'measured_at' => '2026-12-27 07:45:00',
        'notes' => 'En ayunas',
    ]);
});

it('deletes a weight measurement and redirects to the history', function () {
    $entry = WeightEntry::factory()->create();

    $this->delete(route('weight.destroy', $entry))
        ->assertRedirect(route('weight.index'))
        ->assertSessionHas('success', 'Medición de peso eliminada.');

    $this->assertDatabaseMissing('weight_entries', ['id' => $entry->id]);
});
