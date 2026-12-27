<?php

use App\Actions\Appointments\ScheduleAppointment;

it('schedules a medical appointment with an attending doctor', function () {
    $appointment = app(ScheduleAppointment::class)->handle([
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2027-01-15 10:30:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ]);

    expect($appointment->doctor_name)->toBe('Dra. Rivera')
        ->and($appointment->specialty)->toBe('Cardiología')
        ->and($appointment->scheduled_at->toDateTimeString())->toBe('2027-01-15 10:30:00')
        ->and($appointment->location)->toBe('Clínica Central')
        ->and($appointment->notes)->toBe('Llevar estudios');

    $this->assertDatabaseHas('appointments', [
        'id' => $appointment->id,
        'doctor_name' => 'Dra. Rivera',
        'specialty' => 'Cardiología',
        'scheduled_at' => '2027-01-15 10:30:00',
        'location' => 'Clínica Central',
        'notes' => 'Llevar estudios',
    ]);
});

it('schedules an appointment with only the required fields', function () {
    $appointment = app(ScheduleAppointment::class)->handle([
        'doctor_name' => 'Dr. Molina',
        'scheduled_at' => now()->addWeek(),
    ]);

    expect($appointment->specialty)->toBeNull()
        ->and($appointment->location)->toBeNull()
        ->and($appointment->notes)->toBeNull();
});

it('rejects appointments without a valid attending doctor or date', function (array $data, string $key) {
    $errors = validationErrors(fn () => app(ScheduleAppointment::class)->handle($data));

    expect($errors)->toHaveKey($key);

    $this->assertDatabaseCount('appointments', 0);
})->with([
    'missing doctor' => [['scheduled_at' => '2027-01-15 10:30:00'], 'doctor_name'],
    'blank doctor' => [['doctor_name' => '   ', 'scheduled_at' => '2027-01-15 10:30:00'], 'doctor_name'],
    'missing date' => [['doctor_name' => 'Dra. Rivera'], 'scheduled_at'],
    'invalid date' => [['doctor_name' => 'Dra. Rivera', 'scheduled_at' => 'not-a-date'], 'scheduled_at'],
]);
