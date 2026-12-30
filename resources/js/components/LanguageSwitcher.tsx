import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { storeLocale } from '../lib/preferences';
import type { SharedProps } from '../types';

export function LanguageSwitcher() {
    const { locale, supportedLocales, translations } = usePage<SharedProps>().props;
    const [processing, setProcessing] = useState(false);

    const changeLocale = (nextLocale: string) => {
        if (nextLocale === locale || processing) {
            return;
        }

        storeLocale(nextLocale);
        setProcessing(true);
        router.post(
            `/locale/${nextLocale}`,
            {},
            {
                preserveScroll: true,
                onError: () => storeLocale(locale),
                onFinish: () => setProcessing(false),
            },
        );
    };

    return (
        <div
            role="group"
            aria-label={translations.language}
            className="grid w-full gap-2 sm:grid-cols-2"
        >
            {supportedLocales.map((code) => {
                const isActive = code === locale;
                const label = translations.languages[code] ?? code;

                return (
                    <button
                        key={code}
                        type="button"
                        lang={code}
                        aria-pressed={isActive}
                        disabled={processing}
                        onClick={() => changeLocale(code)}
                        className={`flex items-center justify-center rounded-xl border px-3 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-60 ${
                            isActive
                                ? 'border-accent bg-accent-soft text-accent-text'
                                : 'border-border-strong bg-field text-muted hover:bg-surface-muted hover:text-ink'
                        }`}
                    >
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
