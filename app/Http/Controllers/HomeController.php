<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\HeartRateEntry;
use App\Models\Medication;
use App\Models\WeightEntry;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the Pill Tracker dashboard.
     */
    public function __invoke(): Response
    {
        $latestWeight = WeightEntry::query()
            ->orderByDesc('measured_at')
            ->orderByDesc('id')
            ->first();

        $latestHeartRate = HeartRateEntry::query()
            ->orderByDesc('measured_at')
            ->orderByDesc('id')
            ->first();

        $nextAppointment = Appointment::query()
            ->where('scheduled_at', '>=', now())
            ->orderBy('scheduled_at')
            ->orderBy('id')
            ->first();

        return Inertia::render('Home', [
            'medications' => Medication::query()
                ->orderBy('name')
                ->orderBy('id')
                ->get()
                ->map(fn (Medication $medication): array => $this->medicationPayload($medication))
                ->all(),
            'lowStockMedications' => Medication::query()
                ->lowStock()
                ->orderBy('name')
                ->orderBy('id')
                ->get()
                ->map(fn (Medication $medication): array => $this->medicationPayload($medication))
                ->all(),
            'stats' => [
                'medications' => Medication::query()->count(),
                'weight_entries' => WeightEntry::query()->count(),
                'heart_rate_entries' => HeartRateEntry::query()->count(),
                'appointments' => Appointment::query()->count(),
            ],
            'latestWeight' => $latestWeight === null ? null : [
                'id' => $latestWeight->id,
                'weight_kg' => (float) $latestWeight->weight_kg,
                'measured_at' => $latestWeight->measured_at->toIso8601String(),
                'notes' => $latestWeight->notes,
            ],
            'latestHeartRate' => $latestHeartRate === null ? null : [
                'id' => $latestHeartRate->id,
                'bpm' => $latestHeartRate->bpm,
                'measured_at' => $latestHeartRate->measured_at->toIso8601String(),
                'notes' => $latestHeartRate->notes,
            ],
            'nextAppointment' => $nextAppointment === null ? null : [
                'id' => $nextAppointment->id,
                'doctor_name' => $nextAppointment->doctor_name,
                'specialty' => $nextAppointment->specialty,
                'scheduled_at' => $nextAppointment->scheduled_at->toIso8601String(),
                'location' => $nextAppointment->location,
                'notes' => $nextAppointment->notes,
            ],
        ]);
    }

    /**
     * @return array{id: int, name: string, dosage: string|null, presentation: string, default_intake_quantity: int, minimum_stock: int, current_stock: int, notes: string|null, is_low_stock: bool}
     */
    private function medicationPayload(Medication $medication): array
    {
        return [
            'id' => $medication->id,
            'name' => $medication->name,
            'dosage' => $medication->dosage,
            'presentation' => $medication->presentation->value,
            'default_intake_quantity' => $medication->default_intake_quantity,
            'minimum_stock' => $medication->minimum_stock,
            'current_stock' => $medication->current_stock,
            'notes' => $medication->notes,
            'is_low_stock' => $medication->isLowStock(),
        ];
    }
}
