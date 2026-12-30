<?php

namespace App\Support;

class LocaleResolver
{
    /**
     * Get the configured application locales.
     *
     * @return list<string>
     */
    public function supported(): array
    {
        $locales = [];

        $baseLocale = config('app.base_locale', config('app.locale'));

        foreach ([$baseLocale, ...(array) config('nativephp.supported_locales', [])] as $locale) {
            if (is_string($locale) && trim($locale) !== '' && ! in_array($locale, $locales, true)) {
                $locales[] = $locale;
            }
        }

        return $locales;
    }

    /**
     * Determine whether the locale is configured for the application.
     */
    public function isSupported(?string $locale): bool
    {
        if ($locale === null || trim($locale) === '') {
            return false;
        }

        $tag = $this->normalize($locale);

        foreach ($this->supported() as $supported) {
            if ($this->normalize($supported) === $tag) {
                return true;
            }
        }

        return false;
    }

    /**
     * Resolve a supported application locale from a device language tag.
     *
     * Device tags are BCP 47 values such as "es-MX" or "en-US". When the full
     * tag is not configured, the primary language subtag is matched against
     * the app locale and the declared NativePHP supported locales.
     */
    public function resolve(?string $deviceLanguage): ?string
    {
        if ($deviceLanguage === null || trim($deviceLanguage) === '') {
            return null;
        }

        $supported = $this->supported();
        $tag = $this->normalize($deviceLanguage);

        foreach ($supported as $locale) {
            if ($this->normalize($locale) === $tag) {
                return $locale;
            }
        }

        $primaryLanguage = explode('-', $tag)[0];

        foreach ($supported as $locale) {
            if (explode('-', $this->normalize($locale))[0] === $primaryLanguage) {
                return $locale;
            }
        }

        return null;
    }

    /**
     * Normalize a locale identifier to a lowercase, hyphen-separated tag.
     */
    protected function normalize(string $locale): string
    {
        return str_replace('_', '-', strtolower(trim($locale)));
    }
}
