<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the Pill Tracker home page.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Home');
    }
}
