<?php

use App\Models\Equipment;
use Database\Seeders\EquipmentSeeder;
use Inertia\Testing\AssertableInertia as Assert;

test('it renders the equipment index page', function () {
    $this->seed(EquipmentSeeder::class);
    $equipment = Equipment::factory()->create();

    $response = $this->get(route('equipment.index'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('equipment/index')
        ->has('equipment', 6) // Five seeded, one from factory
    );
});

test('it renders the equipment show page for a specific equipment', function () {
    $equipment = Equipment::factory()->create([
        'id' => 'test-crane-id',
        'slug' => 'test-crane-slug',
    ]);

    $response = $this->get(route('equipment.show', $equipment));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('equipment/show')
        ->has('equipment')
        ->where('equipment.id', 'test-crane-id')
        ->where('equipment.name', $equipment->name)
        ->where('equipment.slug', 'test-crane-slug')
        ->where('equipment.capacityNum', $equipment->capacityNum)
        ->where('equipment.bestFor', $equipment->bestFor)
    );
});
