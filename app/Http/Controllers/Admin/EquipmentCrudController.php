<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Equipment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EquipmentCrudController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $equipment = Equipment::orderBy('name')->get();

        return Inertia::render('admin/equipment/index', [
            'equipment' => $equipment,
            'status' => session('status'),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('admin/equipment/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'id' => 'required|string|max:50|unique:equipment,id|regex:/^[a-z0-9\-]+$/i',
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:equipment,slug|regex:/^[a-z0-9\-]+$/i',
            'capacity' => 'required|string|max:255',
            'capacityNum' => 'required|integer|min:0',
            'type' => 'required|string|in:truck-crane,rough-terrain,all-terrain,heavy-lift',
            'typeName' => 'required|string|max:255',
            'maxBoomLength' => 'required|string|max:255',
            'maxHookHeight' => 'required|string|max:255',
            'description' => 'nullable|string',
            'bestFor' => 'nullable|array',
            'bestFor.*' => 'required|string|max:255',
            'specs' => 'nullable|array',
            'specs.*.key' => 'required|string|max:255',
            'specs.*.value' => 'required|string|max:255',
            'image' => 'nullable|image|max:10240', // Max 10MB
        ], [
            'id.regex' => 'The ID can only contain letters, numbers, and hyphens.',
            'slug.regex' => 'The Slug can only contain letters, numbers, and hyphens.',
        ]);

        // Format specs array into key-value map for DB storage
        $specsMap = [];
        if (! empty($validated['specs'])) {
            foreach ($validated['specs'] as $spec) {
                $specsMap[$spec['key']] = $spec['value'];
            }
        }

        $equipment = new Equipment;
        $equipment->id = $validated['id'];
        $equipment->name = $validated['name'];
        $equipment->slug = $validated['slug'];
        $equipment->capacity = $validated['capacity'];
        $equipment->capacityNum = $validated['capacityNum'];
        $equipment->type = $validated['type'];
        $equipment->typeName = $validated['typeName'];
        $equipment->maxBoomLength = $validated['maxBoomLength'];
        $equipment->maxHookHeight = $validated['maxHookHeight'];
        $equipment->description = $validated['description'] ?? null;
        $equipment->bestFor = $validated['bestFor'] ?? [];
        $equipment->specs = $specsMap;
        $equipment->save();

        if ($request->hasFile('image')) {
            $equipment->addMediaFromRequest('image')->toMediaCollection('images');
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => __(':name created successfully.', ['name' => $equipment->name]),
        ]);

        return to_route('admin.equipment.index');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Equipment $equipment): Response
    {
        // Convert specs map back to key-value array format for React form state
        $specsArray = [];
        if (is_array($equipment->specs)) {
            foreach ($equipment->specs as $key => $value) {
                $specsArray[] = ['id' => 'spec-'.md5($key), 'key' => $key, 'value' => $value];
            }
        }

        return Inertia::render('admin/equipment/edit', [
            'equipment' => [
                'id' => $equipment->id,
                'name' => $equipment->name,
                'slug' => $equipment->slug,
                'capacity' => $equipment->capacity,
                'capacityNum' => $equipment->capacityNum,
                'type' => $equipment->type,
                'typeName' => $equipment->typeName,
                'maxBoomLength' => $equipment->maxBoomLength,
                'maxHookHeight' => $equipment->maxHookHeight,
                'description' => $equipment->description,
                'bestFor' => $equipment->bestFor ?? [],
                'specs' => $specsArray,
                'imageUrl' => $equipment->imageUrl,
            ],
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Equipment $equipment): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|regex:/^[a-z0-9\-]+$/i|unique:equipment,slug,'.$equipment->id,
            'capacity' => 'required|string|max:255',
            'capacityNum' => 'required|integer|min:0',
            'type' => 'required|string|in:truck-crane,rough-terrain,all-terrain,heavy-lift',
            'typeName' => 'required|string|max:255',
            'maxBoomLength' => 'required|string|max:255',
            'maxHookHeight' => 'required|string|max:255',
            'description' => 'nullable|string',
            'bestFor' => 'nullable|array',
            'bestFor.*' => 'required|string|max:255',
            'specs' => 'nullable|array',
            'specs.*.key' => 'required|string|max:255',
            'specs.*.value' => 'required|string|max:255',
            'image' => 'nullable|image|max:10240', // Max 10MB
        ], [
            'slug.regex' => 'The Slug can only contain letters, numbers, and hyphens.',
        ]);

        $specsMap = [];
        if (! empty($validated['specs'])) {
            foreach ($validated['specs'] as $spec) {
                $specsMap[$spec['key']] = $spec['value'];
            }
        }

        $equipment->name = $validated['name'];
        $equipment->slug = $validated['slug'];
        $equipment->capacity = $validated['capacity'];
        $equipment->capacityNum = $validated['capacityNum'];
        $equipment->type = $validated['type'];
        $equipment->typeName = $validated['typeName'];
        $equipment->maxBoomLength = $validated['maxBoomLength'];
        $equipment->maxHookHeight = $validated['maxHookHeight'];
        $equipment->description = $validated['description'] ?? null;
        $equipment->bestFor = $validated['bestFor'] ?? [];
        $equipment->specs = $specsMap;
        $equipment->save();

        if ($request->hasFile('image')) {
            $equipment->clearMediaCollection('images');
            $equipment->addMediaFromRequest('image')->toMediaCollection('images');
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => __(':name updated successfully.', ['name' => $equipment->name]),
        ]);

        return to_route('admin.equipment.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Equipment $equipment): RedirectResponse
    {
        $name = $equipment->name;
        $equipment->clearMediaCollection('images');
        $equipment->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => __(':name deleted successfully.', ['name' => $name]),
        ]);

        return to_route('admin.equipment.index');
    }
}
