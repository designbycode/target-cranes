<?php

namespace Database\Factories;

use App\Models\Equipment;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Equipment>
 */
class EquipmentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = $this->faker->words(3, true).' Crane';

        return [
            'id' => $this->faker->unique()->slug(2),
            'name' => $name,
            'slug' => $this->faker->unique()->slug(3),
            'capacity' => $this->faker->numberBetween(10, 500).'-Ton capacity',
            'capacityNum' => $this->faker->numberBetween(10, 500),
            'type' => $this->faker->randomElement(['truck-crane', 'all-terrain-crane', 'crawler-crane']),
            'typeName' => $this->faker->randomElement(['Truck Mounted Crane', 'All Terrain Crane', 'Crawler Crane']),
            'maxBoomLength' => $this->faker->numberBetween(20, 100).'.0m main boom',
            'maxHookHeight' => $this->faker->numberBetween(20, 110).'.0m max height',
            'description' => $this->faker->paragraph(),
            'bestFor' => [
                $this->faker->sentence(),
                $this->faker->sentence(),
            ],
            'specs' => [
                'Max. Lifting Capacity' => $this->faker->numberBetween(10, 500).' Tons',
                'Main Boom Length' => $this->faker->numberBetween(10, 30).'m - '.$this->faker->numberBetween(40, 80).'m',
            ],
        ];
    }
}
