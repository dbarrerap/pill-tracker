<?php

use App\Models\Appointment;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;

it('renders upcoming and past appointments around the current time', function () {
    $this->travelTo(Carbon::parse('2026-12-27 12:00:00'));

    $pastOld = Appointment::factory()->create([
        'doctor_name' => 'Dr. Pasado',
        'specialty' => 'Medicina general',
        'scheduled_at' => '2026-12-20 09:00:00',
        'location' => 'Consultorio 1',
        'notes' => 'Revisión anual',
    ]);
    $pastToday = Appointment::factory()->create([
        'doctor_name' => 'Dra. Mañana',
        'specialty' => null,
        'scheduled_at' => '2026-12-27 11:00:00',
        'location' => null,
        'notes' => null,
    ]);
    $nextToday = Appointment::factory()->create([
        'doctor_name' => 'Dra. Hoy',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2026-12-27 18:00:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ]);
    $upcomingLater = Appointment::factory()->create([
        'doctor_name' => 'Dr. Lejano',
        'specialty' => 'Endocrinología',
        'scheduled_at' => '2027-01-20 10:00:00',
        'location' => null,
        'notes' => null,
    ]);

    $this->get('/appointments')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Appointments/Index')
            ->has('upcoming', 2)
            ->where('upcoming.0.id', $nextToday->id)
            ->where('upcoming.0.doctor_name', 'Dra. Hoy')
            ->where('upcoming.0.specialty', 'Cardiología')
            ->where('upcoming.0.scheduled_at', '2026-12-27T18:00:00+00:00')
            ->where('upcoming.0.location', 'Clínica Central')
            ->where('upcoming.0.notes', 'Llevar estudios')
            ->where('upcoming.1.id', $upcomingLater->id)
            ->where('upcoming.1.doctor_name', 'Dr. Lejano')
            ->has('past', 2)
            ->where('past.0.id', $pastToday->id)
            ->where('past.0.specialty', null)
            ->where('past.0.scheduled_at', '2026-12-27T11:00:00+00:00')
            ->where('past.1.id', $pastOld->id)
            ->where('past.1.notes', 'Revisión anual')
        );
});

it('renders the create appointment form without an appointment', function () {
    $this->get('/appointments/create')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Appointments/Form')
            ->where('appointment', null)
        );
});

it('schedules an appointment and redirects to the appointments list', function () {
    $this->post('/appointments', [
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2027-01-15 10:30:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ])
        ->assertRedirect(route('appointments.index'))
        ->assertSessionHas('success', 'Cita agendada.');

    $this->assertDatabaseHas('appointments', [
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2027-01-15 10:30:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ]);
});

it('rejects invalid appointment data with localized errors', function () {
    $this->from('/appointments/create')
        ->post('/appointments', [
            'doctor_name' => '   ',
            'scheduled_at' => '',
        ])
        ->assertRedirect('/appointments/create')
        ->assertSessionHasErrors([
            'doctor_name' => 'El campo médico tratante es obligatorio.',
            'scheduled_at' => 'El campo fecha de la cita es obligatorio.',
        ]);

    $this->assertDatabaseCount('appointments', 0);
});

it('renders the edit appointment form with the appointment data', function () {
    $appointment = Appointment::factory()->create([
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2027-01-15 10:30:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ]);

    $this->get(route('appointments.edit', $appointment))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Appointments/Form')
            ->where('appointment.id', $appointment->id)
            ->where('appointment.doctor_name', 'Dra. Rivera')
            ->where('appointment.specialty', 'Cardiología')
            ->where('appointment.scheduled_at', '2027-01-15T10:30:00+00:00')
            ->where('appointment.location', 'Clínica Central')
            ->where('appointment.notes', 'Llevar estudios')
        );
});

it('updates an appointment and redirects to the appointments list', function () {
    $appointment = Appointment::factory()->create([
        'doctor_name' => 'Dr. Antiguo',
        'specialty' => 'Medicina general',
        'scheduled_at' => '2027-01-10 09:00:00',
        'location' => 'Consultorio 1',
        'notes' => 'Nota anterior',
    ]);

    $this->put(route('appointments.update', $appointment), [
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2027-01-15 10:30:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ])
        ->assertRedirect(route('appointments.index'))
        ->assertSessionHas('success', 'Cita actualizada.');

    $this->assertDatabaseHas('appointments', [
        'id' => $appointment->id,
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2027-01-15 10:30:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ]);
});

it('deletes an appointment and redirects to the appointments list', function () {
    $appointment = Appointment::factory()->create();

    $this->delete(route('appointments.destroy', $appointment))
        ->assertRedirect(route('appointments.index'))
        ->assertSessionHas('success', 'Cita eliminada.');

    $this->assertDatabaseMissing('appointments', ['id' => $appointment->id]);
});
