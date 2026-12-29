<?php

namespace App\Http\Controllers;

use App\Actions\Medications\CreateMedication;
use App\Actions\Medications\UpdateMedication;
use App\Models\Medication;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MedicationController extends Controller
{
    /**
     * Display the medication inventory.
     */
    public function index(): Response
    {
        return Inertia::render('Medications/Index', [
            'medications' => Medication::query()
                ->orderBy('name')
                ->orderBy('id')
                ->get()
                ->map(fn (Medication $medication): array => $this->medicationPayload($medication))
                ->all(),
        ]);
    }

    /**
     * Show the form for creating a medication.
     */
    public function create(): Response
    {
        return Inertia::render('Medications/Form', [
            'medication' => null,
        ]);
    }

    /**
     * Store a newly created medication.
     */
    public function store(Request $request, CreateMedication $createMedication): RedirectResponse
    {
        $medication = $createMedication->handle($request->only([
            'name',
            'dosage',
            'presentation',
            'default_intake_quantity',
            'minimum_stock',
            'initial_stock',
            'notes',
        ]));

        return to_route('medications.show', $medication)
            ->with('success', __('app.flash.medication_created'));
    }

    /**
     * Display a medication with its stock history.
     */
    public function show(Medication $medication): Response
    {
        $medication->load([
            'stockMovements' => fn ($query) => $query
                ->orderByDesc('occurred_at')
                ->orderByDesc('id'),
        ]);

        return Inertia::render('Medications/Show', [
            'medication' => $this->medicationPayload($medication),
            'movements' => $medication->stockMovements
                ->map(fn ($movement): array => [
                    'id' => $movement->id,
                    'type' => $movement->type->value,
                    'delta' => $movement->delta,
                    'occurred_at' => $movement->occurred_at->toIso8601String(),
                    'notes' => $movement->notes,
                ])
                ->all(),
        ]);
    }

    /**
     * Show the form for editing a medication.
     */
    public function edit(Medication $medication): Response
    {
        return Inertia::render('Medications/Form', [
            'medication' => $this->medicationPayload($medication),
        ]);
    }

    /**
     * Update the medication details and low-stock threshold.
     */
    public function update(Request $request, Medication $medication, UpdateMedication $updateMedication): RedirectResponse
    {
        $updateMedication->handle($medication, $request->only([
            'name',
            'dosage',
            'presentation',
            'default_intake_quantity',
            'minimum_stock',
            'notes',
        ]));

        return to_route('medications.show', $medication)
            ->with('success', __('app.flash.medication_updated'));
    }

    /**
     * Remove a medication and its stock history.
     */
    public function destroy(Medication $medication): RedirectResponse
    {
        $medication->delete();

        return to_route('medications.index')
            ->with('success', __('app.flash.medication_deleted'));
    }

    /**
     * Shape a medication for the React pages.
     *
     * @return array<string, mixed>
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
