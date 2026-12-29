import { Head, Link } from '@inertiajs/react';
import { HeartPulseIcon, PlusIcon, ScaleIcon } from '../../components/Icons';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { formatDateTime, formatWeight } from '../../lib/format';
import { useTranslation } from '../../lib/i18n';
import { cardClass } from '../../lib/styles';
import type { HeartRateEntry, WeightEntry } from '../../types';

interface VitalsIndexProps {
    latestWeight: WeightEntry | null;
    latestHeartRate: HeartRateEntry | null;
}

const actionLinkClass =
    'inline-flex items-center text-sm font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:text-brand-300';

const iconWrapClass =
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300';

const fabClass =
    'absolute right-4 bottom-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-900/20 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600';

export default function VitalsIndex({ latestWeight, latestHeartRate }: VitalsIndexProps) {
    const { t, locale } = useTranslation();

    return (
        <AppLayout>
            <Head title={t('vitals.title')} />

            <PageHeader title={t('vitals.title')} subtitle={t('vitals.subtitle')} />

            <section aria-label={t('vitals.title')} className="mt-6 grid gap-4 sm:grid-cols-2">
                <article className={`${cardClass} relative flex flex-col`}>
                    <div className="flex flex-1 flex-col pb-12">
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <span aria-hidden="true" className={iconWrapClass}>
                                    <ScaleIcon className="h-5 w-5" />
                                </span>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                    {t('weight.title')}
                                </h2>
                            </div>
                            <Link href="/weight" className={actionLinkClass}>
                                {t('vitals.view_history')}
                            </Link>
                        </div>

                        {latestWeight ? (
                            <div className="mt-4">
                                <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                                    {formatWeight(latestWeight.weight_kg, locale)}{' '}
                                    <span className="text-base font-semibold text-slate-500 dark:text-slate-400">
                                        {t('weight.unit')}
                                    </span>
                                </p>
                                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                    {t('weight.recorded_at')}{' '}
                                    <time
                                        dateTime={latestWeight.measured_at}
                                        className="font-medium text-slate-800 dark:text-slate-200"
                                    >
                                        {formatDateTime(latestWeight.measured_at, locale)}
                                    </time>
                                </p>
                                {latestWeight.notes ? (
                                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                        {latestWeight.notes}
                                    </p>
                                ) : null}
                            </div>
                        ) : (
                            <div className="mt-4 space-y-1">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                    {t('weight.empty_title')}
                                </p>
                                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                    {t('weight.empty_description')}
                                </p>
                            </div>
                        )}
                    </div>

                    <Link href="/weight/create" aria-label={t('weight.add')} className={fabClass}>
                        <PlusIcon className="h-6 w-6" />
                    </Link>
                </article>

                <article className={`${cardClass} relative flex flex-col`}>
                    <div className="flex flex-1 flex-col pb-12">
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <span aria-hidden="true" className={iconWrapClass}>
                                    <HeartPulseIcon className="h-5 w-5" />
                                </span>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                    {t('heart_rate.title')}
                                </h2>
                            </div>
                            <Link href="/heart-rate" className={actionLinkClass}>
                                {t('vitals.view_history')}
                            </Link>
                        </div>

                        {latestHeartRate ? (
                            <div className="mt-4">
                                <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                                    {latestHeartRate.bpm}{' '}
                                    <span className="text-base font-semibold text-slate-500 dark:text-slate-400">
                                        {t('heart_rate.unit')}
                                    </span>
                                </p>
                                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                    {t('heart_rate.recorded_at')}{' '}
                                    <time
                                        dateTime={latestHeartRate.measured_at}
                                        className="font-medium text-slate-800 dark:text-slate-200"
                                    >
                                        {formatDateTime(latestHeartRate.measured_at, locale)}
                                    </time>
                                </p>
                                {latestHeartRate.notes ? (
                                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                        {latestHeartRate.notes}
                                    </p>
                                ) : null}
                            </div>
                        ) : (
                            <div className="mt-4 space-y-1">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                    {t('heart_rate.empty_title')}
                                </p>
                                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                    {t('heart_rate.empty_description')}
                                </p>
                            </div>
                        )}
                    </div>

                    <Link href="/heart-rate/create" aria-label={t('heart_rate.add')} className={fabClass}>
                        <PlusIcon className="h-6 w-6" />
                    </Link>
                </article>
            </section>
        </AppLayout>
    );
}
