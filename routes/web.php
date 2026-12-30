<?php

use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\HeartRateController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\LocaleController;
use App\Http\Controllers\MedicationController;
use App\Http\Controllers\MedicationStockController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\VitalsController;
use App\Http\Controllers\WeightController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::post('/locale/{locale}', LocaleController::class)->name('locale.update');

Route::resource('medications', MedicationController::class);
Route::post('/medications/{medication}/intake', [MedicationStockController::class, 'intake'])
    ->name('medications.stock.intake');
Route::post('/medications/{medication}/restock', [MedicationStockController::class, 'restock'])
    ->name('medications.stock.restock');
Route::post('/medications/{medication}/adjust', [MedicationStockController::class, 'adjust'])
    ->name('medications.stock.adjust');

Route::resource('weight', WeightController::class)
    ->parameters(['weight' => 'weightEntry'])
    ->except(['show']);
Route::resource('heart-rate', HeartRateController::class)
    ->parameters(['heart-rate' => 'heartRateEntry'])
    ->except(['show']);
Route::get('/vitals', VitalsController::class)->name('vitals.index');
Route::resource('appointments', AppointmentController::class)
    ->except(['show']);
Route::get('/settings', SettingsController::class)->name('settings.index');
