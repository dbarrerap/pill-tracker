import { Head, Link, router } from '@inertiajs/react';
import { EmptyState } from '../../components/EmptyState';
import { HeartPulseIcon, PlusIcon } from '../../components/Icons';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { formatDateTime } from '../../lib/format';
import { useTranslation } from '../../lib/i18n';
import { btnDanger, btnPrimary, btnSecondary, cardClass } from '../../lib/styles';
import type { HeartRateEntry } from '../../types';

interface HeartRateIndexProps {
    entries: HeartRateEntry[];
}

export default function HeartRateIndex({ entries }: HeartRateIndexProps) {
    const { t, locale } = useTranslation();

    const destroy = (entry: HeartRateEntry) => {
        if (!window.confirm(t('heart_rate.delete_confirm'))) {
            return;
        }

        router.delete(`/heart-rate/${entry.id}`, { preserveScroll: true });
    };

    return (
        <AppLayout>
            <Head title={t('heart_rate.title')} />

            <PageHeader title={t('heart_rate.title')} subtitle={t('heart_rate.subtitle')}>
                <Link href="/heart-rate/create" className={btnPrimary}>
                    <PlusIcon className="h-4 w-4" />
                    {t('heart_rate.add')}
                </Link>
            </PageHeader>

            <section className="mt-6">
                {entries.length === 0 ? (
                    <EmptyState
                        icon={<HeartPulseIcon className="h-6 w-6" />}
                        title={t('heart_rate.empty_title')}
                        description={t('heart_rate.empty_description')}
                        action={
                            <Link href="/heart-rate/create" className={btnPrimary}>
                                <PlusIcon className="h-4 w-4" />
                                {t('heart_rate.add')}
                            </Link>
                        }
                    />
                ) : (
                    <ul className="space-y-3">
                        {entries.map((entry) => (
                            <li key={entry.id} className={cardClass}>
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="min-w-0 space-y-1">
                                        <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                            {entry.bpm}{' '}
                                            <span className="text-base font-semibold text-slate-500 dark:text-slate-400">
                                                {t('heart_rate.unit')}
                                            </span>
                                        </p>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            {t('heart_rate.recorded_at')}{' '}
                                            <time dateTime={entry.measured_at} className="font-medium text-slate-800 dark:text-slate-200">
                                                {formatDateTime(entry.measured_at, locale)}
                                            </time>
                                        </p>
                                        {entry.notes ? (
                                            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                                {entry.notes}
                                            </p>
                                        ) : null}
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        <Link href={`/heart-rate/${entry.id}/edit`} className={btnSecondary}>
                                            {t('common.edit')}
                                        </Link>
                                        <button type="button" onClick={() => destroy(entry)} className={btnDanger}>
                                            {t('common.delete')}
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </AppLayout>
    );
}
