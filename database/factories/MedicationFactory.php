<?php

namespace Database\Factories;

use App\Enums\MedicationPresentation;
use App\Models\Medication;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Medication>
 */
class MedicationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->randomElement(['Ibuprofeno', 'Paracetamol', 'Omeprazol', 'Loratadina']),
            'dosage' => fake()->randomElement(['20 mg', '200 mg', '400 mg', '500 mg']),
            'minimum_stock' => 5,
            'current_stock' => 20,
            'presentation' => MedicationPresentation::Pill,
            'default_intake_quantity' => 1,
            'notes' => null,
        ];
    }

    /**
     * Indicate that the medication is at its minimum stock level.
     */
    public function lowStock(): static
    {
        return $this->state(fn (array $attributes) => [
            'minimum_stock' => 5,
            'current_stock' => 5,
        ]);
    }

    /**
     * Indicate that the medication is out of stock.
     */
    public function outOfStock(): static
    {
        return $this->state(fn (array $attributes) => [
            'minimum_stock' => 5,
            'current_stock' => 0,
        ]);
    }
}
