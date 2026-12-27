import { Head } from '@inertiajs/react';
import { CalendarIcon, HeartPulseIcon, PillIcon } from '../components/Icons';
import { AppLayout } from '../layouts/AppLayout';
import { useTranslation } from '../lib/i18n';

const modules = [
    { key: 'medications', Icon: PillIcon },
    { key: 'vitals', Icon: HeartPulseIcon },
    { key: 'appointments', Icon: CalendarIcon },
] as const;

export default function Home() {
    const { t } = useTranslation();

    return (
        <AppLayout>
            <Head title={t('home.tagline')} />

            <section className="flex flex-col items-center gap-4 text-center">
                <p className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold tracking-wider text-brand-700 uppercase ring-1 ring-brand-600/15 ring-inset dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-400/20">
                    {t('home.eyebrow')}
                </p>
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                    {t('home.title')}
                </h1>
                <p className="text-xl font-medium text-brand-700 dark:text-brand-300">{t('home.tagline')}</p>
                <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {t('home.intro')}
                </p>
            </section>

            <section className="mt-10 grid gap-3 sm:grid-cols-3">
                {modules.map(({ key, Icon }) => (
                    <article
                        key={key}
                        className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                        <span
                            aria-hidden="true"
                            className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
                        >
                            <Icon className="h-6 w-6" />
                        </span>
                        <div className="space-y-1">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                                {t(`home.modules.${key}.title`)}
                            </h2>
                            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                {t(`home.modules.${key}.description`)}
                            </p>
                        </div>
                    </article>
                ))}
            </section>
        </AppLayout>
    );
}
