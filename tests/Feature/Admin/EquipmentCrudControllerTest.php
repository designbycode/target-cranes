<?php

use App\Models\Equipment;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    Storage::fake('public');
});

test('guest users cannot access admin equipment routes', function () {
    $this->get(route('admin.equipment.index'))->assertRedirect(route('login'));
    $this->get(route('admin.equipment.create'))->assertRedirect(route('login'));
    $this->post(route('admin.equipment.store'))->assertRedirect(route('login'));
});

test('authenticated users can render the admin equipment index page', function () {
    $user = User::factory()->create();
    $equipment = Equipment::factory()->create();

    $response = $this->actingAs($user)
        ->get(route('admin.equipment.index'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('admin/equipment/index')
        ->has('equipment')
    );
});

test('authenticated users can view the create form', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)
        ->get(route('admin.equipment.create'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('admin/equipment/create')
    );
});

test('authenticated users can store new equipment with an image', function () {
    $user = User::factory()->create();
    $file = UploadedFile::fake()->image('test-crane.jpg');

    $data = [
        'id' => 'test-new-crane',
        'name' => 'Test New Crane',
        'slug' => 'test-new-crane-slug',
        'capacity' => '50-Ton Class',
        'capacityNum' => 50,
        'type' => 'rough-terrain',
        'typeName' => 'Rough Terrain',
        'maxBoomLength' => '40m',
        'maxHookHeight' => '39m',
        'description' => 'A test crane description.',
        'bestFor' => ['Rough Lifting', 'Heavy Lift Ops'],
        'specs' => [
            ['key' => 'Engine', 'value' => 'Cummins'],
            ['key' => 'Year', 'value' => '2024'],
        ],
        'image' => $file,
    ];

    $response = $this->actingAs($user)
        ->post(route('admin.equipment.store'), $data);

    $response->assertRedirect(route('admin.equipment.index'));
    $response->assertSessionHas('inertia.flash_data.toast.message', 'Test New Crane created successfully.');

    $this->assertDatabaseHas('equipment', [
        'id' => 'test-new-crane',
        'name' => 'Test New Crane',
        'slug' => 'test-new-crane-slug',
        'capacityNum' => 50,
        'type' => 'rough-terrain',
    ]);

    $equipment = Equipment::find('test-new-crane');
    expect($equipment->bestFor)->toBe(['Rough Lifting', 'Heavy Lift Ops']);
    expect($equipment->specs)->toBe(['Engine' => 'Cummins', 'Year' => '2024']);
    expect($equipment->getFirstMedia('images'))->not->toBeNull();
});

test('authenticated users can render the edit page', function () {
    $user = User::factory()->create();
    $equipment = Equipment::factory()->create([
        'id' => 'test-edit-crane',
        'specs' => ['Engine' => 'Hino'],
    ]);

    $response = $this->actingAs($user)
        ->get(route('admin.equipment.edit', $equipment));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('admin/equipment/edit')
        ->has('equipment')
        ->where('equipment.id', 'test-edit-crane')
        ->where('equipment.specs', [['id' => 'spec-'.md5('Engine'), 'key' => 'Engine', 'value' => 'Hino']])
    );
});

test('authenticated users can update equipment details and replace image', function () {
    $user = User::factory()->create();
    $equipment = Equipment::factory()->create([
        'id' => 'test-update-crane',
        'name' => 'Old Name',
    ]);

    // Attach original image
    $equipment->addMedia(UploadedFile::fake()->image('old-crane.jpg'))->toMediaCollection('images');
    expect($equipment->getFirstMedia('images')->file_name)->toBe('old-crane.jpg');

    $newFile = UploadedFile::fake()->image('new-crane.jpg');

    $data = [
        '_method' => 'PUT',
        'name' => 'Updated Crane Name',
        'slug' => 'updated-crane-slug',
        'capacity' => '30-Ton Class',
        'capacityNum' => 30,
        'type' => 'all-terrain',
        'typeName' => 'All Terrain',
        'maxBoomLength' => '35m',
        'maxHookHeight' => '34m',
        'description' => 'Updated description.',
        'bestFor' => ['Precision Lift'],
        'specs' => [
            ['key' => 'Speed', 'value' => '70 km/h'],
        ],
        'image' => $newFile,
    ];

    // Note: Use POST request with method spoofing in request parameters (required for file upload support in PUT)
    $response = $this->actingAs($user)
        ->post(route('admin.equipment.update', $equipment), $data);

    $response->assertRedirect(route('admin.equipment.index'));
    $response->assertSessionHas('inertia.flash_data.toast.message', 'Updated Crane Name updated successfully.');

    $this->assertDatabaseHas('equipment', [
        'id' => 'test-update-crane',
        'name' => 'Updated Crane Name',
        'slug' => 'updated-crane-slug',
        'capacityNum' => 30,
        'type' => 'all-terrain',
    ]);

    $equipment->refresh();
    expect($equipment->bestFor)->toBe(['Precision Lift']);
    expect($equipment->specs)->toBe(['Speed' => '70 km/h']);
    expect($equipment->getFirstMedia('images')->file_name)->toBe('new-crane.jpg');
});

test('authenticated users can delete equipment', function () {
    $user = User::factory()->create();
    $equipment = Equipment::factory()->create([
        'id' => 'test-delete-crane',
        'name' => 'Delete Me',
    ]);

    $equipment->addMedia(UploadedFile::fake()->image('delete-crane.jpg'))->toMediaCollection('images');

    $response = $this->actingAs($user)
        ->delete(route('admin.equipment.destroy', $equipment));

    $response->assertRedirect(route('admin.equipment.index'));
    $response->assertSessionHas('inertia.flash_data.toast.message', 'Delete Me deleted successfully.');

    $this->assertDatabaseMissing('equipment', [
        'id' => 'test-delete-crane',
    ]);
});
