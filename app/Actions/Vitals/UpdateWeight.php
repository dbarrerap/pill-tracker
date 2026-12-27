<?php

namespace App\Actions\Vitals;

use App\Models\WeightEntry;
use Illuminate\Support\Facades\Validator;

class UpdateWeight
{
    /**
     * Update a recorded weight measurement in kilograms.
     *
     * @param  array{weight_kg: float|int|string, measured_at: \DateTimeInterface|string, notes?: string|null}  $data
     */
    public function handle(WeightEntry $entry, array $data): WeightEntry
    {
        $validated = Validator::make($data, [
            'weight_kg' => ['required', 'numeric', 'min:0.1', 'max:500'],
            'measured_at' => ['required', 'date'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ])->validate();

        $entry->update([
            'weight_kg' => round((float) $validated['weight_kg'], 2),
            'measured_at' => $validated['measured_at'],
            'notes' => $validated['notes'] ?? null,
        ]);

        return $entry->refresh();
    }
}
