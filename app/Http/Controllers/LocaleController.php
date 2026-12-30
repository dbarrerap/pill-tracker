<?php

namespace App\Http\Controllers;

use App\Support\LocaleResolver;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class LocaleController extends Controller
{
    public function __construct(protected LocaleResolver $locales) {}

    /**
     * Persist the user's language preference for the session and future visits.
     */
    public function __invoke(Request $request, string $locale): RedirectResponse
    {
        abort_unless($this->locales->isSupported($locale), 404);

        $request->session()->put('locale', $locale);

        return back()->withCookie(cookie('locale', $locale, 60 * 24 * 365 * 5));
    }
}
