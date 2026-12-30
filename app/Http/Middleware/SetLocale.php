<?php

namespace App\Http\Middleware;

use App\Support\LocaleResolver;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    public function __construct(protected LocaleResolver $locales) {}

    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $locale = $request->session()->get('locale');

        if (! is_string($locale) || ! $this->locales->isSupported($locale)) {
            $locale = $request->cookie('locale');
        }

        if (is_string($locale) && $this->locales->isSupported($locale)) {
            App::setLocale($locale);
        }

        return $next($request);
    }
}
