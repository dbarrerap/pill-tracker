<?php

namespace Database\Factories;

use App\Models\HeartRateEntry;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<HeartRateEntry>
 */
class HeartRateEntryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'bpm' => fake()->numberBetween(55, 100),
            'measured_at' => now(),
            'notes' => null,
        ];
    }
}
