import { Link, usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { CheckCircleIcon, PillIcon } from '../components/Icons';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { MainNav } from '../components/MainNav';
import type { SharedProps } from '../types';

export function AppLayout({ children }: PropsWithChildren) {
    const { translations, flash } = usePage<SharedProps>().props;

    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pb-10 pt-5 sm:px-8 sm:pb-14 sm:pt-8">
                <header className="flex items-center justify-between gap-3">
                    <Link
                        href="/"
                        className="flex min-w-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
                    >
                        <span
                            aria-hidden="true"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm"
                        >
                            <PillIcon className="h-5 w-5" />
                        </span>
                        <span className="truncate text-base font-bold tracking-tight">{translations.home.title}</span>
                    </Link>
                    <LanguageSwitcher />
                </header>

                <MainNav />

                {flash?.success ? (
                    <div
                        role="status"
                        className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-200"
                    >
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{flash.success}</span>
                    </div>
                ) : null}

                <main className="flex-1 py-8 sm:py-10">{children}</main>

                <footer className="flex flex-col items-center gap-1 text-center text-sm text-slate-500 dark:text-slate-400">
                    <p>{translations.home.privacy_note}</p>
                    <p className="text-xs opacity-80">{translations.home.localization_note}</p>
                </footer>
            </div>
        </div>
    );
}
