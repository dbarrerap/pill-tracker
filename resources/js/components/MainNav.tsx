import { Link, usePage } from '@inertiajs/react';
import { useTranslation } from '../lib/i18n';

const items = [
    { href: '/', key: 'home' },
    { href: '/medications', key: 'medications' },
    { href: '/weight', key: 'weight' },
    { href: '/heart-rate', key: 'heart_rate' },
    { href: '/appointments', key: 'appointments' },
] as const;

export function MainNav() {
    const { t } = useTranslation();
    const { url } = usePage();
    const path = url.split('?')[0] || '/';

    return (
        <nav aria-label={t('nav.aria_label')} className="mt-5">
            <div className="flex gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-slate-100/70 p-1 dark:border-slate-800 dark:bg-slate-900/70">
                {items.map((item) => {
                    const isActive = item.href === '/' ? path === '/' : path === item.href || path.startsWith(`${item.href}/`);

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
    );
}
