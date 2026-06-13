<?php

use App\Http\Controllers\Admin\EquipmentCrudController;
use App\Http\Controllers\ContactUsIndexController;
use App\Http\Controllers\Equipment\EquipmentIndexController;
use App\Http\Controllers\Equipment\EquipmentShowController;
use App\Http\Controllers\HomePageIndexController;
use App\Http\Controllers\LiftingCalculatorController;
use App\Http\Controllers\Projects\ProjectsIndexController;
use App\Http\Controllers\Projects\ProjectsShowController;
use App\Http\Controllers\ServicesIndexController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomePageIndexController::class)->name('home');
Route::get('/services', ServicesIndexController::class)->name('services');
Route::get('/lifting-calculator', LiftingCalculatorController::class)->name('lifting-calculator');
Route::get('/contact-us', ContactUsIndexController::class)->name('contact-us');

Route::get('/equipment', EquipmentIndexController::class)->name('equipment.index');
Route::get('/equipment/{equipment:slug}', EquipmentShowController::class)->name('equipment.show');

Route::get('/projects', ProjectsIndexController::class)->name('projects.index');
Route::get('/projects/{project:slug}', ProjectsShowController::class)->name('projects.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::prefix('admin')->name('admin.')->group(function () {
        Route::resource('equipment', EquipmentCrudController::class);
    });
});

require __DIR__.'/settings.php';
