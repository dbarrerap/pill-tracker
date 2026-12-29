<?php

use App\Enums\MedicationPresentation;
use App\Models\Appointment;
use App\Models\HeartRateEntry;
use App\Models\Medication;
use App\Models\WeightEntry;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;

it('renders an empty dashboard when there are no records', function () {
    $this->travelTo(Carbon::parse('2026-12-27 12:00:00'));

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->has('medications', 0)
            ->has('lowStockMedications', 0)
            ->where('stats', [
                'medications' => 0,
                'weight_entries' => 0,
                'heart_rate_entries' => 0,
                'appointments' => 0,
            ])
            ->where('latestWeight', null)
            ->where('latestHeartRate', null)
            ->where('nextAppointment', null)
        );
});

it('summarizes low stock medications, latest vitals and the next appointment', function () {
    $this->travelTo(Carbon::parse('2026-12-27 12:00:00'));

    Medication::factory()->create([
        'name' => 'Aspirina',
        'dosage' => '100 mg',
        'minimum_stock' => 5,
        'current_stock' => 10,
    ]);
    Medication::factory()->create([
        'name' => 'Ibuprofeno',
        'dosage' => '400 mg',
        'presentation' => MedicationPresentation::Capsule,
        'default_intake_quantity' => 2,
        'minimum_stock' => 5,
        'current_stock' => 5,
    ]);
    Medication::factory()->create([
        'name' => 'Zinc',
        'dosage' => null,
        'minimum_stock' => 2,
        'current_stock' => 0,
        'notes' => 'Con el almuerzo',
    ]);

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

    Appointment::factory()->create([
        'doctor_name' => 'Dr. Pasado',
        'scheduled_at' => '2026-12-27 11:00:00',
    ]);
    $nextAppointment = Appointment::factory()->create([
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2026-12-27 18:00:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ]);
    Appointment::factory()->create([
        'doctor_name' => 'Dr. Lejano',
        'scheduled_at' => '2027-01-20 10:00:00',
    ]);

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->has('medications', 3)
            ->where('medications.0.name', 'Aspirina')
            ->where('medications.0.dosage', '100 mg')
            ->where('medications.0.presentation', 'pill')
            ->where('medications.0.default_intake_quantity', 1)
            ->where('medications.0.current_stock', 10)
            ->where('medications.1.name', 'Ibuprofeno')
            ->where('medications.1.dosage', '400 mg')
            ->where('medications.1.presentation', 'capsule')
            ->where('medications.1.default_intake_quantity', 2)
            ->where('medications.1.current_stock', 5)
            ->where('medications.2.name', 'Zinc')
            ->where('medications.2.dosage', null)
            ->where('medications.2.presentation', 'pill')
            ->where('medications.2.default_intake_quantity', 1)
            ->where('medications.2.current_stock', 0)
            ->has('lowStockMedications', 2)
            ->where('lowStockMedications.0.name', 'Ibuprofeno')
            ->where('lowStockMedications.0.dosage', '400 mg')
            ->where('lowStockMedications.0.presentation', 'capsule')
            ->where('lowStockMedications.0.default_intake_quantity', 2)
            ->where('lowStockMedications.0.minimum_stock', 5)
            ->where('lowStockMedications.0.current_stock', 5)
            ->where('lowStockMedications.0.is_low_stock', true)
            ->where('lowStockMedications.1.name', 'Zinc')
            ->where('lowStockMedications.1.dosage', null)
            ->where('lowStockMedications.1.presentation', 'pill')
            ->where('lowStockMedications.1.default_intake_quantity', 1)
            ->where('lowStockMedications.1.current_stock', 0)
            ->where('lowStockMedications.1.notes', 'Con el almuerzo')
            ->where('lowStockMedications.1.is_low_stock', true)
            ->where('stats', [
                'medications' => 3,
                'weight_entries' => 2,
                'heart_rate_entries' => 2,
                'appointments' => 3,
            ])
            ->where('latestWeight.id', $latestWeight->id)
            ->where('latestWeight.weight_kg', 71.8)
            ->where('latestWeight.measured_at', '2026-12-27T08:00:00+00:00')
            ->where('latestWeight.notes', 'En ayunas')
            ->where('latestHeartRate.id', $latestHeartRate->id)
            ->where('latestHeartRate.bpm', 66)
            ->where('latestHeartRate.measured_at', '2026-12-27T10:00:00+00:00')
            ->where('nextAppointment.id', $nextAppointment->id)
            ->where('nextAppointment.doctor_name', 'Dra. Rivera')
            ->where('nextAppointment.specialty', 'Cardiología')
            ->where('nextAppointment.scheduled_at', '2026-12-27T18:00:00+00:00')
            ->where('nextAppointment.notes', 'Llevar estudios')
        );
});

it('shares flash success messages with inertia pages', function () {
    $entry = WeightEntry::factory()->create();

    $this->delete(route('weight.destroy', $entry))
        ->assertRedirect(route('weight.index'));

    $this->get(route('weight.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('flash.success', 'Medición de peso eliminada.')
        );
});
