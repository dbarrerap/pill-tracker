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
            className="flex shrink-0 items-center gap-0.5 rounded-full border border-slate-200 bg-white p-0.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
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
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-wait disabled:opacity-60 ${
                            isActive
                                ? 'bg-brand-600 text-white shadow-sm'
                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                        }`}
                    >
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
