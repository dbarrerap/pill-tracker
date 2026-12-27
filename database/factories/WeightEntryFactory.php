<?php

namespace Database\Factories;

use App\Models\WeightEntry;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<WeightEntry>
 */
class WeightEntryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'weight_kg' => fake()->randomFloat(2, 45, 120),
            'measured_at' => now(),
            'notes' => null,
        ];
    }
}
