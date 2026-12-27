<?php

use App\Actions\Appointments\UpdateAppointment;
use App\Models\Appointment;

it('updates a scheduled appointment with its attending doctor', function () {
    $appointment = Appointment::factory()->create([
        'doctor_name' => 'Dr. Antiguo',
        'specialty' => 'Medicina general',
        'scheduled_at' => '2027-01-10 09:00:00',
        'location' => 'Consultorio 1',
        'notes' => 'Nota anterior',
    ]);

    $updated = app(UpdateAppointment::class)->handle($appointment, [
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2027-01-15 10:30:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ]);

    expect($updated->doctor_name)->toBe('Dra. Rivera')
        ->and($updated->specialty)->toBe('Cardiología')
        ->and($updated->scheduled_at->toDateTimeString())->toBe('2027-01-15 10:30:00')
        ->and($updated->location)->toBe('Clínica Central')
        ->and($updated->notes)->toBe('Llevar estudios');

    $this->assertDatabaseHas('appointments', [
        'id' => $appointment->id,
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2027-01-15 10:30:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ]);
});

it('rejects invalid appointment updates without changing the appointment', function (array $data, string $key) {
    $appointment = Appointment::factory()->create([
        'doctor_name' => 'Dr. Original',
        'specialty' => 'Medicina general',
        'scheduled_at' => '2027-01-10 09:00:00',
        'location' => 'Consultorio 1',
        'notes' => 'Original',
    ]);

    $errors = validationErrors(fn () => app(UpdateAppointment::class)->handle($appointment, $data));

    expect($errors)->toHaveKey($key);

    $this->assertDatabaseHas('appointments', [
        'id' => $appointment->id,
        'doctor_name' => 'Dr. Original',
        'specialty' => 'Medicina general',
        'scheduled_at' => '2027-01-10 09:00:00',
        'location' => 'Consultorio 1',
        'notes' => 'Original',
    ]);
})->with([
    'blank doctor' => [[
        'doctor_name' => '   ',
        'specialty' => 'Medicina general',
        'scheduled_at' => '2027-01-15 10:30:00',
    ], 'doctor_name'],
    'invalid date' => [[
        'doctor_name' => 'Dra. Rivera',
        'scheduled_at' => 'not-a-date',
    ], 'scheduled_at'],
]);
