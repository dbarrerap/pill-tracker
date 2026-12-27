<?php

namespace App\Http\Controllers;

use App\Actions\Vitals\RecordWeight;
use App\Actions\Vitals\UpdateWeight;
use App\Models\WeightEntry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class WeightController extends Controller
{
    /**
     * Display the weight history.
     */
    public function index(): Response
    {
        return Inertia::render('Weight/Index', [
            'entries' => WeightEntry::query()
                ->orderByDesc('measured_at')
                ->orderByDesc('id')
                ->get()
                ->map(fn (WeightEntry $entry): array => $this->weightPayload($entry))
                ->all(),
        ]);
    }

    /**
     * Show the form for recording a weight measurement.
     */
    public function create(): Response
    {
        return Inertia::render('Weight/Form', [
            'entry' => null,
        ]);
    }

    /**
     * Store a new weight measurement.
     */
    public function store(Request $request, RecordWeight $recordWeight): RedirectResponse
    {
        $recordWeight->handle($request->only([
            'weight_kg',
            'measured_at',
            'notes',
        ]));

        return to_route('weight.index')
            ->with('success', __('app.flash.weight_recorded'));
    }

    /**
     * Show the form for editing a weight measurement.
     */
    public function edit(WeightEntry $weightEntry): Response
    {
        return Inertia::render('Weight/Form', [
            'entry' => $this->weightPayload($weightEntry),
        ]);
    }

    /**
     * Update a weight measurement.
     */
    public function update(Request $request, WeightEntry $weightEntry, UpdateWeight $updateWeight): RedirectResponse
    {
        $updateWeight->handle($weightEntry, $request->only([
            'weight_kg',
            'measured_at',
            'notes',
        ]));

        return to_route('weight.index')
            ->with('success', __('app.flash.weight_updated'));
    }

    /**
     * Remove a weight measurement.
     */
    public function destroy(WeightEntry $weightEntry): RedirectResponse
    {
        $weightEntry->delete();

        return to_route('weight.index')
            ->with('success', __('app.flash.weight_deleted'));
    }

    /**
     * Shape a weight entry for the React pages.
     *
     * @return array<string, mixed>
     */
    private function weightPayload(WeightEntry $entry): array
    {
        return [
            'id' => $entry->id,
            'weight_kg' => (float) $entry->weight_kg,
            'measured_at' => $entry->measured_at->toIso8601String(),
            'notes' => $entry->notes,
        ];
    }
}
