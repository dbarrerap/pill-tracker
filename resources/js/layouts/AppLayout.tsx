import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, type PropsWithChildren } from 'react';
import { CheckCircleIcon, PillIcon } from '../components/Icons';
import { MainNav } from '../components/MainNav';
import { getStoredLocale } from '../lib/preferences';
import type { SharedProps } from '../types';

let localeBootSyncAttempted = false;

export function AppLayout({ children }: PropsWithChildren) {
    const { translations, flash, locale, supportedLocales } = usePage<SharedProps>().props;

    useEffect(() => {
        if (localeBootSyncAttempted) {
            return;
        }

        localeBootSyncAttempted = true;

        const storedLocale = getStoredLocale(supportedLocales);

        if (storedLocale === null || storedLocale === locale) {
            return;
        }

        router.post(
            `/locale/${storedLocale}`,
            {},
            {
                preserveScroll: true,
                preserveState: false,
            },
        );
    }, [locale, supportedLocales]);

    return (
        <div className="flex min-h-screen flex-col bg-page text-ink transition-colors">
            <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pt-5 pb-28 sm:px-8 sm:pt-8 sm:pb-14">
                <header className="flex items-center justify-between gap-3">
                    <Link
                        href="/"
                        className="flex min-w-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                        <span
                            aria-hidden="true"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-ink shadow-sm"
                        >
                            <PillIcon className="h-5 w-5" />
                        </span>
                        <span className="truncate text-base font-bold tracking-tight">{translations.home.title}</span>
                    </Link>
                </header>

                <MainNav />

                {flash?.success ? (
                    <div
                        role="status"
                        className="mt-4 flex items-start gap-2 rounded-xl border border-success-border bg-success-soft px-4 py-3 text-sm font-medium text-success"
                    >
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{flash.success}</span>
                    </div>
                ) : null}

                <main className="flex-1 py-8 sm:py-10">{children}</main>

                <footer className="flex flex-col items-center gap-1 text-center text-sm text-muted">
                    <p>{translations.home.privacy_note}</p>
                    <p className="text-xs opacity-80">{translations.home.localization_note}</p>
                </footer>
            </div>
        </div>
    );
}
