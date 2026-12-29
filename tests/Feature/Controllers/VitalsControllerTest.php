<?php

use App\Models\HeartRateEntry;
use App\Models\WeightEntry;
use Inertia\Testing\AssertableInertia as Assert;

it('renders the vitals page without measurements', function () {
    $this->get('/vitals')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Vitals/Index')
            ->where('latestWeight', null)
            ->where('latestHeartRate', null)
        );
});

it('renders the latest weight and heart rate measurements', function () {
    WeightEntry::factory()->create([
        'weight_kg' => 72.5,
        'measured_at' => '2026-12-26 08:00:00',
        'notes' => 'Anterior',
    ]);
    $latestWeight = WeightEntry::factory()->create([
        'weight_kg' => 71.8,
        'measured_at' => '2026-12-27 08:00:00',
        'notes' => 'En ayunas',
    ]);

    HeartRateEntry::factory()->create([
        'bpm' => 70,
        'measured_at' => '2026-12-26 09:00:00',
    ]);
    $latestHeartRate = HeartRateEntry::factory()->create([
        'bpm' => 66,
        'measured_at' => '2026-12-27 10:00:00',
    ]);

    $this->get(route('vitals.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Vitals/Index')
            ->where('latestWeight.id', $latestWeight->id)
            ->where('latestWeight.weight_kg', 71.8)
            ->where('latestWeight.measured_at', '2026-12-27T08:00:00+00:00')
            ->where('latestWeight.notes', 'En ayunas')
            ->where('latestHeartRate.id', $latestHeartRate->id)
            ->where('latestHeartRate.bpm', 66)
            ->where('latestHeartRate.measured_at', '2026-12-27T10:00:00+00:00')
            ->where('latestHeartRate.notes', null)
        );
});
