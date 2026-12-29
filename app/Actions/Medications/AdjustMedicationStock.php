<?php

namespace App\Actions\Medications;

use App\Enums\MedicationMovementType;
use App\Models\Medication;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class AdjustMedicationStock
{
    /**
     * Set the medication's stock to a counted value and record the difference.
     *
     * @param  array{new_stock: int, occurred_at?: \DateTimeInterface|string|null, notes?: string|null}  $data
     */
    public function handle(Medication $medication, array $data): Medication
    {
        $validated = Validator::make($data, [
            'new_stock' => ['required', 'integer', 'min:0'],
            'occurred_at' => ['nullable', 'date', 'before_or_equal:now'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ])->validate();

        return DB::transaction(function () use ($medication, $validated): Medication {
            $locked = Medication::query()->lockForUpdate()->findOrFail($medication->getKey());
            $newStock = (int) $validated['new_stock'];
            $delta = $newStock - $locked->current_stock;

            if ($delta === 0) {
                return $locked;
            }

            $locked->current_stock = $newStock;
            $locked->save();

            $locked->stockMovements()->create([
                'type' => MedicationMovementType::Adjustment,
                'delta' => $delta,
                'occurred_at' => $validated['occurred_at'] ?? now(),
                'notes' => $validated['notes'] ?? null,
            ]);

            return $locked->refresh();
        });
    }
}
