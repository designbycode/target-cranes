<?php

namespace App\Http\Controllers;

use App\Models\Equipment;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LiftingCalculatorController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request): Response
    {
        $equipment = Equipment::orderBy('capacityNum', 'asc')->get();

        return Inertia::render('lifting-calculator', [
            'equipment' => $equipment,
            'selectedCraneId' => $request->query('crane'),
        ]);
    }
}
