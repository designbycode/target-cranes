<?php

namespace App\Http\Controllers\Equipment;

use App\Http\Controllers\Controller;
use App\Models\Equipment;
use Inertia\Inertia;

class EquipmentIndexController extends Controller
{
    public function __invoke()
    {
        return Inertia::render('equipment/index', [
            'equipment' => Equipment::all(),
        ]);
    }
}
