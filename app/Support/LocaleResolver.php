<?php

namespace App\Support;

class LocaleResolver
{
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

        $supported = array_values(array_filter(
            array_unique([
                config('app.locale'),
                ...(array) config('nativephp.supported_locales', []),
            ]),
            fn (mixed $locale): bool => is_string($locale) && trim($locale) !== '',
        ));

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
