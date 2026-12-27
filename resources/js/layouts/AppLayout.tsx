import { usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { PillIcon } from '../components/Icons';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import type { SharedProps } from '../types';

export function AppLayout({ children }: PropsWithChildren) {
    const { translations } = usePage<SharedProps>().props;

    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 pb-8 pt-6 sm:px-8 sm:pb-12 sm:pt-10">
                <header className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <span
                            aria-hidden="true"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm"
                        >
                            <PillIcon className="h-5 w-5" />
                        </span>
                        <span className="truncate text-base font-bold tracking-tight">{translations.home.title}</span>
                    </div>
                    <LanguageSwitcher />
                </header>

                <main className="flex flex-1 flex-col justify-center py-10 sm:py-14">{children}</main>

                <footer className="flex flex-col items-center gap-1 text-center text-sm text-slate-500 dark:text-slate-400">
                    <p>{translations.home.privacy_note}</p>
                    <p className="text-xs opacity-80">{translations.home.localization_note}</p>
                </footer>
            </div>
        </div>
    );
}
