import { Link, usePage } from '@inertiajs/react';
import { CalendarIcon, HeartPulseIcon, HomeIcon, PillIcon, SettingsIcon } from './Icons';
import { useTranslation } from '../lib/i18n';

const navItems = [
    { href: '/', key: 'home', sections: ['/'], Icon: HomeIcon },
    { href: '/medications', key: 'medications', sections: ['/medications'], Icon: PillIcon },
    { href: '/vitals', key: 'vitals', sections: ['/vitals', '/weight', '/heart-rate'], Icon: HeartPulseIcon },
    { href: '/appointments', key: 'appointments', sections: ['/appointments'], Icon: CalendarIcon },
    { href: '/settings', key: 'settings', sections: ['/settings'], Icon: SettingsIcon },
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
                <div className="flex gap-1 overflow-x-auto rounded-2xl border border-border bg-surface-muted/70 p-1">
                    {navItems.map((item) => {
                        const isActive = item.sections.some((section) => matchesSection(path, section));

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? 'page' : undefined}
                                className={`shrink-0 rounded-xl px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                                    isActive
                                        ? 'bg-accent text-accent-ink shadow-sm'
                                        : 'text-muted hover:bg-surface hover:text-ink'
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
                className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.18)] backdrop-blur sm:hidden"
            >
                <div className="mx-auto grid max-w-4xl grid-cols-5 gap-0.5 px-2 py-1.5">
                    {navItems.map((item) => {
                        const isActive = item.sections.some((section) => matchesSection(path, section));
                        const Icon = item.Icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? 'page' : undefined}
                                className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-center text-[11px] leading-tight font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                                    isActive
                                        ? 'bg-accent-soft text-accent-text'
                                        : 'text-muted hover:bg-surface-muted hover:text-ink'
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
