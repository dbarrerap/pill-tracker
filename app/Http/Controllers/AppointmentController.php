<?php

namespace App\Http\Controllers;

use App\Actions\Appointments\ScheduleAppointment;
use App\Actions\Appointments\UpdateAppointment;
use App\Models\Appointment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AppointmentController extends Controller
{
    /**
     * Display upcoming and past medical appointments.
     */
    public function index(): Response
    {
        $upcoming = Appointment::query()
            ->where('scheduled_at', '>=', now())
            ->orderBy('scheduled_at')
            ->orderBy('id')
            ->get()
            ->map(fn (Appointment $appointment): array => $this->appointmentPayload($appointment))
            ->all();

        $past = Appointment::query()
            ->where('scheduled_at', '<', now())
            ->orderByDesc('scheduled_at')
            ->orderByDesc('id')
            ->get()
            ->map(fn (Appointment $appointment): array => $this->appointmentPayload($appointment))
            ->all();

        return Inertia::render('Appointments/Index', [
            'upcoming' => $upcoming,
            'past' => $past,
        ]);
    }

    /**
     * Show the form for scheduling an appointment.
     */
    public function create(): Response
    {
        return Inertia::render('Appointments/Form', [
            'appointment' => null,
        ]);
    }

    /**
     * Store a newly scheduled appointment.
     */
    public function store(Request $request, ScheduleAppointment $scheduleAppointment): RedirectResponse
    {
        $scheduleAppointment->handle($request->only([
            'doctor_name',
            'specialty',
            'scheduled_at',
            'location',
            'notes',
        ]));

        return to_route('appointments.index')
            ->with('success', __('app.flash.appointment_scheduled'));
    }

    /**
     * Show the form for editing an appointment.
     */
    public function edit(Appointment $appointment): Response
    {
        return Inertia::render('Appointments/Form', [
            'appointment' => $this->appointmentPayload($appointment),
        ]);
    }

    /**
     * Update a scheduled appointment.
     */
    public function update(Request $request, Appointment $appointment, UpdateAppointment $updateAppointment): RedirectResponse
    {
        $updateAppointment->handle($appointment, $request->only([
            'doctor_name',
            'specialty',
            'scheduled_at',
            'location',
            'notes',
        ]));

        return to_route('appointments.index')
            ->with('success', __('app.flash.appointment_updated'));
    }

    /**
     * Remove an appointment.
     */
    public function destroy(Appointment $appointment): RedirectResponse
    {
        $appointment->delete();

        return to_route('appointments.index')
            ->with('success', __('app.flash.appointment_deleted'));
    }

    /**
     * Shape an appointment for the React pages.
     *
     * @return array<string, mixed>
     */
    private function appointmentPayload(Appointment $appointment): array
    {
        return [
            'id' => $appointment->id,
            'doctor_name' => $appointment->doctor_name,
            'specialty' => $appointment->specialty,
            'scheduled_at' => $appointment->scheduled_at->toIso8601String(),
            'location' => $appointment->location,
            'notes' => $appointment->notes,
        ];
    }
}
