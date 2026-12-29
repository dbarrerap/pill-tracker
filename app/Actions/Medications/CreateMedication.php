<?php

namespace App\Actions\Medications;

use App\Enums\MedicationMovementType;
use App\Enums\MedicationPresentation;
use App\Models\Medication;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class CreateMedication
{
    /**
     * Create a medication and record its initial stock when provided.
     *
     * @param  array{name: string, dosage?: string|null, presentation?: string, default_intake_quantity?: int, minimum_stock?: int, initial_stock?: int, notes?: string|null}  $data
     */
    public function handle(array $data): Medication
    {
        $validated = Validator::make($data, [
            'name' => ['required', 'string', 'max:255'],
            'dosage' => ['nullable', 'string', 'max:255'],
            'presentation' => ['sometimes', Rule::enum(MedicationPresentation::class)],
            'default_intake_quantity' => ['sometimes', 'integer', 'min:1'],
            'minimum_stock' => ['sometimes', 'integer', 'min:0'],
            'initial_stock' => ['sometimes', 'integer', 'min:0'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ])->validate();

        return DB::transaction(function () use ($validated): Medication {
            $initialStock = (int) ($validated['initial_stock'] ?? 0);

            $medication = Medication::create([
                'name' => $validated['name'],
                'dosage' => $validated['dosage'] ?? null,
                'presentation' => $validated['presentation'] ?? MedicationPresentation::Pill->value,
                'default_intake_quantity' => (int) ($validated['default_intake_quantity'] ?? 1),
                'minimum_stock' => (int) ($validated['minimum_stock'] ?? 0),
                'current_stock' => $initialStock,
                'notes' => $validated['notes'] ?? null,
            ]);

            if ($initialStock > 0) {
                $medication->stockMovements()->create([
                    'type' => MedicationMovementType::Initial,
                    'delta' => $initialStock,
                    'occurred_at' => now(),
                ]);
            }

            return $medication;
        });
    }
}
