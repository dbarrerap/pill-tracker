<?php

namespace App\Http\Controllers;

use App\Actions\Vitals\RecordHeartRate;
use App\Actions\Vitals\UpdateHeartRate;
use App\Models\HeartRateEntry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HeartRateController extends Controller
{
    /**
     * Display the heart rate history.
     */
    public function index(): Response
    {
        return Inertia::render('HeartRate/Index', [
            'entries' => HeartRateEntry::query()
                ->orderByDesc('measured_at')
                ->orderByDesc('id')
                ->get()
                ->map(fn (HeartRateEntry $entry): array => $this->heartRatePayload($entry))
                ->all(),
        ]);
    }

    /**
     * Show the form for recording a heart rate measurement.
     */
    public function create(): Response
    {
        return Inertia::render('HeartRate/Form', [
            'entry' => null,
        ]);
    }

    /**
     * Store a new heart rate measurement.
     */
    public function store(Request $request, RecordHeartRate $recordHeartRate): RedirectResponse
    {
        $recordHeartRate->handle($request->only([
            'bpm',
            'measured_at',
            'notes',
        ]));

        return to_route('heart-rate.index')
            ->with('success', __('app.flash.heart_rate_recorded'));
    }

    /**
     * Show the form for editing a heart rate measurement.
     */
    public function edit(HeartRateEntry $heartRateEntry): Response
    {
        return Inertia::render('HeartRate/Form', [
            'entry' => $this->heartRatePayload($heartRateEntry),
        ]);
    }

    /**
     * Update a heart rate measurement.
     */
    public function update(Request $request, HeartRateEntry $heartRateEntry, UpdateHeartRate $updateHeartRate): RedirectResponse
    {
        $updateHeartRate->handle($heartRateEntry, $request->only([
            'bpm',
            'measured_at',
            'notes',
        ]));

        return to_route('heart-rate.index')
            ->with('success', __('app.flash.heart_rate_updated'));
    }

    /**
     * Remove a heart rate measurement.
     */
    public function destroy(HeartRateEntry $heartRateEntry): RedirectResponse
    {
        $heartRateEntry->delete();

        return to_route('heart-rate.index')
            ->with('success', __('app.flash.heart_rate_deleted'));
    }

    /**
     * Shape a heart rate entry for the React pages.
     *
     * @return array<string, mixed>
     */
    private function heartRatePayload(HeartRateEntry $entry): array
    {
        return [
            'id' => $entry->id,
            'bpm' => $entry->bpm,
            'measured_at' => $entry->measured_at->toIso8601String(),
            'notes' => $entry->notes,
        ];
    }
}
