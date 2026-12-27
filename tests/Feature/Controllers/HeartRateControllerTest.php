<?php

use App\Models\HeartRateEntry;
use Inertia\Testing\AssertableInertia as Assert;

it('renders the heart rate history ordered newest first', function () {
    HeartRateEntry::factory()->create([
        'bpm' => 76,
        'measured_at' => '2026-12-20 09:00:00',
        'notes' => 'Anterior',
    ]);
    HeartRateEntry::factory()->create([
        'bpm' => 68,
        'measured_at' => '2026-12-27 09:00:00',
        'notes' => 'Reposo',
    ]);

    $this->get('/heart-rate')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('HeartRate/Index')
            ->has('entries', 2)
            ->where('entries.0.bpm', 68)
            ->where('entries.0.measured_at', '2026-12-27T09:00:00+00:00')
            ->where('entries.0.notes', 'Reposo')
            ->where('entries.1.bpm', 76)
            ->where('entries.1.notes', 'Anterior')
        );
});

it('renders the create heart rate form without an entry', function () {
    $this->get('/heart-rate/create')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('HeartRate/Form')
            ->where('entry', null)
        );
});

it('stores a heart rate measurement and redirects to the history', function () {
    $this->post('/heart-rate', [
        'bpm' => 72,
        'measured_at' => '2026-12-27 09:00:00',
        'notes' => 'En reposo',
    ])
        ->assertRedirect(route('heart-rate.index'))
        ->assertSessionHas('success', 'Ritmo cardiaco registrado.');

    $this->assertDatabaseHas('heart_rate_entries', [
        'bpm' => 72,
        'measured_at' => '2026-12-27 09:00:00',
        'notes' => 'En reposo',
    ]);
});

it('rejects invalid heart rate measurements with localized errors', function () {
    $this->from('/heart-rate/create')
        ->post('/heart-rate', [
            'bpm' => 301,
            'measured_at' => '',
        ])
        ->assertRedirect('/heart-rate/create')
        ->assertSessionHasErrors([
            'bpm' => 'El campo frecuencia cardiaca (lpm) no debe ser mayor que 300.',
            'measured_at' => 'El campo fecha de medición es obligatorio.',
        ]);

    $this->assertDatabaseCount('heart_rate_entries', 0);
});

it('renders the edit heart rate form with the entry', function () {
    $entry = HeartRateEntry::factory()->create([
        'bpm' => 68,
        'measured_at' => '2026-12-27 09:00:00',
        'notes' => 'Reposo',
    ]);

    $this->get(route('heart-rate.edit', $entry))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('HeartRate/Form')
            ->where('entry.id', $entry->id)
            ->where('entry.bpm', 68)
            ->where('entry.measured_at', '2026-12-27T09:00:00+00:00')
            ->where('entry.notes', 'Reposo')
        );
});

it('updates a heart rate measurement and redirects to the history', function () {
    $entry = HeartRateEntry::factory()->create([
        'bpm' => 70,
        'measured_at' => '2026-12-20 09:00:00',
        'notes' => 'Antes',
    ]);

    $this->put(route('heart-rate.update', $entry), [
        'bpm' => 86,
        'measured_at' => '2026-12-27 09:15:00',
        'notes' => 'Después de caminar',
    ])
        ->assertRedirect(route('heart-rate.index'))
        ->assertSessionHas('success', 'Medición de ritmo cardiaco actualizada.');

    $this->assertDatabaseHas('heart_rate_entries', [
        'id' => $entry->id,
        'bpm' => 86,
        'measured_at' => '2026-12-27 09:15:00',
        'notes' => 'Después de caminar',
    ]);
});

it('deletes a heart rate measurement and redirects to the history', function () {
    $entry = HeartRateEntry::factory()->create();

    $this->delete(route('heart-rate.destroy', $entry))
        ->assertRedirect(route('heart-rate.index'))
        ->assertSessionHas('success', 'Medición de ritmo cardiaco eliminada.');

    $this->assertDatabaseMissing('heart_rate_entries', ['id' => $entry->id]);
});
