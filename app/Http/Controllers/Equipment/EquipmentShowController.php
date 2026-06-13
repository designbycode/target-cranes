<?php

namespace App\Http\Controllers\Equipment;

use App\Http\Controllers\Controller;
use App\Models\Equipment;
use Inertia\Inertia;

class EquipmentShowController extends Controller
{
    public function __invoke(Equipment $equipment)
    {
        return Inertia::render('equipment/show', [
            'equipment' => $equipment,
        ]);
    }
}
