import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { SharedProps } from '../types';

export function LanguageSwitcher() {
    const { locale, supportedLocales, translations } = usePage<SharedProps>().props;
    const [processing, setProcessing] = useState(false);

    const changeLocale = (nextLocale: string) => {
        if (nextLocale === locale || processing) {
            return;
        }

        setProcessing(true);
        router.post(
            `/locale/${nextLocale}`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setProcessing(false),
            },
        );
    };

    return (
        <div
            role="group"
            aria-label={translations.language}
            className="flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-surface p-0.5 shadow-sm"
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
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-60 ${
                            isActive
                                ? 'bg-accent text-accent-ink shadow-sm'
                                : 'text-muted hover:bg-surface-muted hover:text-ink'
                        }`}
                    >
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
