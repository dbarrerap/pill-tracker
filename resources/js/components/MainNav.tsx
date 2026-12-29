import { Link, usePage } from '@inertiajs/react';
import { CalendarIcon, HeartPulseIcon, HomeIcon, PillIcon } from './Icons';
import { useTranslation } from '../lib/i18n';

const desktopItems = [
    { href: '/', key: 'home' },
    { href: '/medications', key: 'medications' },
    { href: '/weight', key: 'weight' },
    { href: '/heart-rate', key: 'heart_rate' },
    { href: '/appointments', key: 'appointments' },
] as const;

const mobileItems = [
    { href: '/', key: 'home', sections: ['/'], Icon: HomeIcon },
    { href: '/medications', key: 'medications', sections: ['/medications'], Icon: PillIcon },
    { href: '/vitals', key: 'vitals', sections: ['/vitals', '/weight', '/heart-rate'], Icon: HeartPulseIcon },
    { href: '/appointments', key: 'appointments', sections: ['/appointments'], Icon: CalendarIcon },
] as const;

function matchesSection(path: string, section: string): boolean {
    return path === section || path.startsWith(`${section}/`);
}

export function MainNav() {
    const { t } = useTranslation();
    const { url } = usePage();
    const path = url.split('?')[0] || '/';

    return (
        <>
            <nav aria-label={t('nav.aria_label')} className="mt-5 hidden sm:block">
                <div className="flex gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-slate-100/70 p-1 dark:border-slate-800 dark:bg-slate-900/70">
                    {desktopItems.map((item) => {
                        const isActive = matchesSection(path, item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? 'page' : undefined}
                                className={`shrink-0 rounded-xl px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                                    isActive
                                        ? 'bg-brand-600 text-white shadow-sm'
                                        : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                                }`}
                            >
                                {t(`nav.${item.key}`)}
                            </Link>
                        );
                    })}
                </div>
            </nav>

            <nav
                aria-label={t('nav.aria_label')}
                className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur sm:hidden dark:border-slate-800 dark:bg-slate-900/95"
            >
                <div className="mx-auto grid max-w-4xl grid-cols-4 gap-1 px-2 py-1.5">
                    {mobileItems.map((item) => {
                        const isActive = item.sections.some((section) => matchesSection(path, section));
                        const Icon = item.Icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? 'page' : undefined}
                                className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-center text-[11px] leading-tight font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                                    isActive
                                        ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                                        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                                }`}
                            >
                                <Icon className="h-5 w-5 shrink-0" />
                                <span>{t(`nav.${item.key}`)}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
