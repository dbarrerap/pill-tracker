<?php

namespace App\Actions\Appointments;

use App\Models\Appointment;
use Illuminate\Support\Facades\Validator;

class UpdateAppointment
{
    /**
     * Update a scheduled medical appointment, keeping the attending doctor required.
     *
     * @param  array{doctor_name: string, specialty?: string|null, scheduled_at: \DateTimeInterface|string, location?: string|null, notes?: string|null}  $data
     */
    public function handle(Appointment $appointment, array $data): Appointment
    {
        $validated = Validator::make($data, [
            'doctor_name' => ['required', 'string', 'max:255'],
            'specialty' => ['nullable', 'string', 'max:255'],
            'scheduled_at' => ['required', 'date'],
            'location' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ])->validate();

        $appointment->update([
            'doctor_name' => $validated['doctor_name'],
            'specialty' => $validated['specialty'] ?? null,
            'scheduled_at' => $validated['scheduled_at'],
            'location' => $validated['location'] ?? null,
            'notes' => $validated['notes'] ?? null,
        ]);

        return $appointment->refresh();
    }
}
