<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    /**
     * Display the application settings page.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Settings/Index');
    }
}
