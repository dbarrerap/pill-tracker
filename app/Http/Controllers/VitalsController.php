<?php

namespace App\Http\Controllers;

use App\Models\HeartRateEntry;
use App\Models\WeightEntry;
use Inertia\Inertia;
use Inertia\Response;

class VitalsController extends Controller
{
    /**
     * Display the latest weight and heart rate measurements.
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

        return Inertia::render('Vitals/Index', [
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
        ]);
    }
}
