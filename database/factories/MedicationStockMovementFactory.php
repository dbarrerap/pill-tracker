<?php

namespace Database\Factories;

use App\Enums\MedicationMovementType;
use App\Models\Medication;
use App\Models\MedicationStockMovement;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MedicationStockMovement>
 */
class MedicationStockMovementFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'medication_id' => Medication::factory(),
            'type' => MedicationMovementType::Intake,
            'delta' => -1,
            'occurred_at' => now(),
            'notes' => null,
        ];
    }
}
