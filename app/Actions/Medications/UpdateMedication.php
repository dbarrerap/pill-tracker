<?php

namespace App\Actions\Medications;

use App\Models\Medication;
use Illuminate\Support\Facades\Validator;

class UpdateMedication
{
    /**
     * Update a medication's details and low-stock threshold without changing stock.
     *
     * @param  array{name?: string, dosage?: string|null, minimum_stock?: int, notes?: string|null}  $data
     */
    public function handle(Medication $medication, array $data): Medication
    {
        $validated = Validator::make($data, [
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'dosage' => ['nullable', 'string', 'max:255'],
            'minimum_stock' => ['sometimes', 'integer', 'min:0'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ])->validate();

        $medication->fill($validated)->save();

        return $medication->refresh();
    }
}
