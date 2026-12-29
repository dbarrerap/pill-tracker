<?php

namespace App\Actions\Medications;

use App\Enums\MedicationMovementType;
use App\Models\Medication;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;

class RegisterMedicationIntake
{
    /**
     * Subtract taken units from the medication's stock and record the intake.
     *
     * @param  array{quantity: int, occurred_at?: \DateTimeInterface|string|null, notes?: string|null}  $data
     */
    public function handle(Medication $medication, array $data): Medication
    {
        $validated = Validator::make($data, [
            'quantity' => ['required', 'integer', 'min:1'],
            'occurred_at' => ['nullable', 'date', 'before_or_equal:now'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ])->validate();

        return DB::transaction(function () use ($medication, $validated): Medication {
            $locked = Medication::query()->lockForUpdate()->findOrFail($medication->getKey());
            $quantity = (int) $validated['quantity'];

            if ($quantity > $locked->current_stock) {
                throw ValidationException::withMessages([
                    'quantity' => __('app.medications.errors.insufficient_stock'),
                ]);
            }

            $locked->current_stock -= $quantity;
            $locked->save();

            $locked->stockMovements()->create([
                'type' => MedicationMovementType::Intake,
                'delta' => -$quantity,
                'occurred_at' => $validated['occurred_at'] ?? now(),
                'notes' => $validated['notes'] ?? null,
            ]);

            return $locked->refresh();
        });
    }
}
