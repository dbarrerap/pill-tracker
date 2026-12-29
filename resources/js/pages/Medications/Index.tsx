import { Head, Link, router } from '@inertiajs/react';
import { AlertTriangleIcon, PillIcon, PlusIcon } from '../../components/Icons';
import { EmptyState } from '../../components/EmptyState';
import { PresentationIcon, presentationLabelKey } from '../../components/MedicationPresentation';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { useTranslation } from '../../lib/i18n';
import { badgeLow, badgeOk, badgeOut, btnDanger, btnPrimary, btnSecondary, cardClass } from '../../lib/styles';
import type { Medication } from '../../types';

interface MedicationsIndexProps {
    medications: Medication[];
}

export default function MedicationsIndex({ medications }: MedicationsIndexProps) {
    const { t } = useTranslation();
    const lowStockMedications = medications.filter((medication) => medication.is_low_stock);

    const destroy = (medication: Medication) => {
        if (!window.confirm(t('medications.delete_confirm'))) {
            return;
        }

        router.delete(`/medications/${medication.id}`, { preserveScroll: true });
    };

    return (
        <AppLayout>
            <Head title={t('medications.title')} />

            <PageHeader title={t('medications.title')} subtitle={t('medications.subtitle')}>
                <Link href="/medications/create" className={btnPrimary}>
                    <PlusIcon className="h-4 w-4" />
                    {t('medications.add')}
                </Link>
            </PageHeader>

            {lowStockMedications.length > 0 ? (
                <section
                    aria-labelledby="medications-low-stock-heading"
                    className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-100"
                >
                    <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" />
                    <div>
                        <h2 id="medications-low-stock-heading" className="text-sm font-bold">
                            {t('medications.low_stock_title')}
                        </h2>
                        <p className="mt-0.5 text-sm leading-relaxed opacity-90">
                            {t('medications.low_stock_description')}
                        </p>
                    </div>
                </section>
            ) : null}

            <section className="mt-6">
                {medications.length === 0 ? (
                    <EmptyState
                        icon={<PillIcon className="h-6 w-6" />}
                        title={t('medications.empty_title')}
                        description={t('medications.empty_description')}
                        action={
                            <Link href="/medications/create" className={btnPrimary}>
                                <PlusIcon className="h-4 w-4" />
                                {t('medications.add')}
                            </Link>
                        }
                    />
                ) : (
                    <ul className="space-y-3">
                        {medications.map((medication) => {
                            const badge =
                                medication.current_stock === 0
                                    ? { label: t('medications.out_of_stock_badge'), className: badgeOut }
                                    : medication.is_low_stock
                                      ? { label: t('medications.low_stock_badge'), className: badgeLow }
                                      : { label: t('medications.ok_badge'), className: badgeOk };

                            return (
                                <li key={medication.id} className={cardClass}>
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                        <div className="flex min-w-0 items-start gap-3">
                                            <span
                                                aria-hidden="true"
                                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
                                            >
                                                <PresentationIcon
                                                    presentation={medication.presentation}
                                                    className="h-6 w-6"
                                                />
                                            </span>
                                            <div className="min-w-0 space-y-2">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                                        {medication.name}
                                                    </h2>
                                                    <span className={badge.className}>{badge.label}</span>
                                                </div>
                                                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                                    {medication.dosage ? `${medication.dosage} · ` : ''}
                                                    {t(presentationLabelKey(medication.presentation))}
                                                </p>
                                                {medication.notes ? (
                                                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                                        {medication.notes}
                                                    </p>
                                                ) : null}
                                                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                                    <span className="font-bold text-slate-900 dark:text-white">
                                                        {medication.current_stock}
                                                    </span>{' '}
                                                    {t('medications.units')}
                                                    <span className="mx-1.5 text-slate-400">·</span>
                                                    {t('medications.minimum_short', { count: medication.minimum_stock })}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            <Link href={`/medications/${medication.id}`} className={btnPrimary}>
                                                {t('medications.view_detail')}
                                            </Link>
                                            <Link href={`/medications/${medication.id}/edit`} className={btnSecondary}>
                                                {t('common.edit')}
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => destroy(medication)}
                                                className={btnDanger}
                                            >
                                                {t('common.delete')}
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </section>
        </AppLayout>
    );
}
