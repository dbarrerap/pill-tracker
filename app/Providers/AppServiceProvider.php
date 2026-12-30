<?php

namespace App\Providers;

use App\Support\LocaleResolver;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Native\Mobile\Facades\Device;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configureLocale();
    }

    /**
     * Match the app locale to the device language when it is supported.
     */
    protected function configureLocale(): void
    {
        $locale = app(LocaleResolver::class)->resolve($this->deviceLanguage());

        if ($locale !== null) {
            App::setLocale($locale);
        }
    }

    /**
     * Read the BCP 47 language tag reported by the device, if available.
     */
    protected function deviceLanguage(): ?string
    {
        $info = Device::getInfo();

        if (! is_string($info) || $info === '') {
            return null;
        }

        $decoded = json_decode($info, true);

        return is_array($decoded) && is_string($decoded['language'] ?? null)
            ? $decoded['language']
            : null;
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Model::preventLazyLoading(! $this->app->isProduction());

        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
