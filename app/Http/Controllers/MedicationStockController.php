<?php

namespace App\Http\Controllers;

use App\Actions\Medications\AdjustMedicationStock;
use App\Actions\Medications\RegisterMedicationIntake;
use App\Actions\Medications\RestockMedication;
use App\Models\Medication;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class MedicationStockController extends Controller
{
    /**
     * Register a medication intake, subtracting it from the stock.
     */
    public function intake(Request $request, Medication $medication, RegisterMedicationIntake $registerIntake): RedirectResponse
    {
        $registerIntake->handle($medication, $request->only([
            'quantity',
            'occurred_at',
            'notes',
        ]));

        return back()->with('success', __('app.flash.intake_registered'));
    }

    /**
     * Add units to the medication stock.
     */
    public function restock(Request $request, Medication $medication, RestockMedication $restockMedication): RedirectResponse
    {
        $restockMedication->handle($medication, $request->only([
            'quantity',
            'occurred_at',
            'notes',
        ]));

        return back()->with('success', __('app.flash.stock_restocked'));
    }

    /**
     * Adjust the medication stock to a physically counted value.
     */
    public function adjust(Request $request, Medication $medication, AdjustMedicationStock $adjustMedicationStock): RedirectResponse
    {
        $adjustMedicationStock->handle($medication, $request->only([
            'new_stock',
            'occurred_at',
            'notes',
        ]));

        return back()->with('success', __('app.flash.stock_adjusted'));
    }
}
