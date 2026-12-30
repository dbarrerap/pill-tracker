import { Head, Link, router } from '@inertiajs/react';
import { EmptyState } from '../../components/EmptyState';
import { PlusIcon, ScaleIcon } from '../../components/Icons';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { formatDateTime, formatWeight } from '../../lib/format';
import { useTranslation } from '../../lib/i18n';
import { btnDanger, btnPrimary, btnSecondary, cardClass } from '../../lib/styles';
import type { WeightEntry } from '../../types';

interface WeightIndexProps {
    entries: WeightEntry[];
}

export default function WeightIndex({ entries }: WeightIndexProps) {
    const { t, locale } = useTranslation();

    const destroy = (entry: WeightEntry) => {
        if (!window.confirm(t('weight.delete_confirm'))) {
            return;
        }

        router.delete(`/weight/${entry.id}`, { preserveScroll: true });
    };

    return (
        <AppLayout>
            <Head title={t('weight.title')} />

            <PageHeader title={t('weight.title')} subtitle={t('weight.subtitle')}>
                <Link href="/weight/create" className={btnPrimary}>
                    <PlusIcon className="h-4 w-4" />
                    {t('weight.add')}
                </Link>
            </PageHeader>

            <section className="mt-6">
                {entries.length === 0 ? (
                    <EmptyState
                        icon={<ScaleIcon className="h-6 w-6" />}
                        title={t('weight.empty_title')}
                        description={t('weight.empty_description')}
                        action={
                            <Link href="/weight/create" className={btnPrimary}>
                                <PlusIcon className="h-4 w-4" />
                                {t('weight.add')}
                            </Link>
                        }
                    />
                ) : (
                    <ul className="space-y-3">
                        {entries.map((entry) => (
                            <li key={entry.id} className={cardClass}>
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="min-w-0 space-y-1">
                                        <p className="text-2xl font-extrabold text-ink">
                                            {formatWeight(entry.weight_kg, locale)}{' '}
                                            <span className="text-base font-semibold text-muted">
                                                {t('weight.unit')}
                                            </span>
                                        </p>
                                        <p className="text-sm text-muted">
                                            {t('weight.recorded_at')}{' '}
                                            <time dateTime={entry.measured_at} className="font-medium text-ink-soft">
                                                {formatDateTime(entry.measured_at, locale)}
                                            </time>
                                        </p>
                                        {entry.notes ? (
                                            <p className="text-sm leading-relaxed text-muted">
                                                {entry.notes}
                                            </p>
                                        ) : null}
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        <Link href={`/weight/${entry.id}/edit`} className={btnSecondary}>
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
