<?php

namespace Database\Factories;

use App\Models\Appointment;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Appointment>
 */
class AppointmentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'doctor_name' => fake()->name(),
            'specialty' => fake()->randomElement(['Medicina general', 'Cardiología', 'Endocrinología']),
            'scheduled_at' => now()->addWeek(),
            'location' => null,
            'notes' => null,
        ];
    }
}
