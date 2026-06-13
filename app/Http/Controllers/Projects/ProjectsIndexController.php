<?php

namespace App\Http\Controllers\Projects;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class ProjectsIndexController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke()
    {
        return Inertia::render('projects/index');
    }
}
