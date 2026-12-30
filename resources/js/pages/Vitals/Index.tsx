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
    'inline-flex items-center text-sm font-semibold text-accent-text underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const iconWrapClass =
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text';

const fabClass =
    'absolute right-4 bottom-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-ink shadow-lg shadow-accent/20 transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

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
                                <h2 className="text-base font-bold text-ink">
                                    {t('weight.title')}
                                </h2>
                            </div>
                            <Link href="/weight" className={actionLinkClass}>
                                {t('vitals.view_history')}
                            </Link>
                        </div>

                        {latestWeight ? (
                            <div className="mt-4">
                                <p className="text-3xl font-extrabold text-ink">
                                    {formatWeight(latestWeight.weight_kg, locale)}{' '}
                                    <span className="text-base font-semibold text-muted">
                                        {t('weight.unit')}
                                    </span>
                                </p>
                                <p className="mt-1 text-sm text-muted">
                                    {t('weight.recorded_at')}{' '}
                                    <time
                                        dateTime={latestWeight.measured_at}
                                        className="font-medium text-ink-soft"
                                    >
                                        {formatDateTime(latestWeight.measured_at, locale)}
                                    </time>
                                </p>
                                {latestWeight.notes ? (
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {latestWeight.notes}
                                    </p>
                                ) : null}
                            </div>
                        ) : (
                            <div className="mt-4 space-y-1">
                                <p className="text-sm font-semibold text-ink">
                                    {t('weight.empty_title')}
                                </p>
                                <p className="text-sm leading-relaxed text-muted">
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
                                <h2 className="text-base font-bold text-ink">
                                    {t('heart_rate.title')}
                                </h2>
                            </div>
                            <Link href="/heart-rate" className={actionLinkClass}>
                                {t('vitals.view_history')}
                            </Link>
                        </div>

                        {latestHeartRate ? (
                            <div className="mt-4">
                                <p className="text-3xl font-extrabold text-ink">
                                    {latestHeartRate.bpm}{' '}
                                    <span className="text-base font-semibold text-muted">
                                        {t('heart_rate.unit')}
                                    </span>
                                </p>
                                <p className="mt-1 text-sm text-muted">
                                    {t('heart_rate.recorded_at')}{' '}
                                    <time
                                        dateTime={latestHeartRate.measured_at}
                                        className="font-medium text-ink-soft"
                                    >
                                        {formatDateTime(latestHeartRate.measured_at, locale)}
                                    </time>
                                </p>
                                {latestHeartRate.notes ? (
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {latestHeartRate.notes}
                                    </p>
                                ) : null}
                            </div>
                        ) : (
                            <div className="mt-4 space-y-1">
                                <p className="text-sm font-semibold text-ink">
                                    {t('heart_rate.empty_title')}
                                </p>
                                <p className="text-sm leading-relaxed text-muted">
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
