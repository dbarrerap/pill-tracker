import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { FormField } from '../../components/FormField';
import { PresentationIcon, presentationLabelKey } from '../../components/MedicationPresentation';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { formatDateTime, localInputToIso, nullableNumber, signedDelta } from '../../lib/format';
import { useTranslation } from '../../lib/i18n';
import {
    badgeLow,
    badgeOk,
    badgeOut,
    btnDanger,
    btnPrimary,
    btnSecondary,
    cardClass,
    inputClass,
} from '../../lib/styles';
import type { Medication, StockMovement } from '../../types';

interface MedicationShowProps {
    medication: Medication;
    movements: StockMovement[];
}

type StockTab = 'intake' | 'restock' | 'adjust';

const tabKeys: StockTab[] = ['intake', 'restock', 'adjust'];

function movementLabelKey(type: string): string {
    switch (type) {
        case 'initial':
            return 'medications.movement_initial';
        case 'intake':
            return 'medications.movement_intake';
        case 'restock':
            return 'medications.movement_restock';
        case 'adjustment':
            return 'medications.movement_adjustment';
        default:
            return type;
    }
}

function QuantityStockForm({
    medicationId,
    mode,
    defaultQuantity = 1,
}: {
    medicationId: number;
    mode: 'intake' | 'restock';
    defaultQuantity?: number;
}) {
    const { t } = useTranslation();
    const copy =
        mode === 'intake'
            ? {
                  heading: 'medications.intake_heading',
                  help: 'medications.intake_help',
                  quantityLabel: 'medications.intake_quantity',
                  submit: 'medications.intake_submit',
              }
            : {
                  heading: 'medications.restock_heading',
                  help: 'medications.restock_help',
                  quantityLabel: 'medications.restock_quantity',
                  submit: 'medications.restock_submit',
              };

    const form = useForm({ quantity: String(defaultQuantity), occurred_at: '', notes: '' });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            quantity: nullableNumber(data.quantity),
            occurred_at: localInputToIso(data.occurred_at),
            notes: data.notes.trim() === '' ? null : data.notes,
        }));
        form.post(`/medications/${medicationId}/${mode}`, {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{t(copy.heading)}</h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{t(copy.help)}</p>
            </div>

            <FormField
                id={`${mode}-quantity`}
                label={t(copy.quantityLabel)}
                help={mode === 'intake' ? t('medications.intake_quantity_help') : undefined}
                error={form.errors.quantity}
            >
                <input
                    id={`${mode}-quantity`}
                    type="number"
                    required
                    min={1}
                    step={1}
                    inputMode="numeric"
                    value={form.data.quantity}
                    onChange={(event) => form.setData('quantity', event.target.value)}
                    className={inputClass}
                />
            </FormField>

            <FormField
                id={`${mode}-occurred-at`}
                label={t('medications.occurred_at')}
                help={t('medications.occurred_at_help')}
                error={form.errors.occurred_at}
                optional
            >
                <input
                    id={`${mode}-occurred-at`}
                    type="datetime-local"
                    value={form.data.occurred_at}
                    onChange={(event) => form.setData('occurred_at', event.target.value)}
                    className={inputClass}
                />
            </FormField>

            <FormField id={`${mode}-notes`} label={t('common.notes')} error={form.errors.notes} optional>
                <textarea
                    id={`${mode}-notes`}
                    rows={2}
                    maxLength={2000}
                    placeholder={t('common.notes_placeholder')}
                    value={form.data.notes}
                    onChange={(event) => form.setData('notes', event.target.value)}
                    className={inputClass}
                />
            </FormField>

            <button type="submit" disabled={form.processing} className={btnPrimary}>
                {form.processing ? t('common.saving') : t(copy.submit)}
            </button>
        </form>
    );
}

function AdjustStockForm({ medicationId, currentStock }: { medicationId: number; currentStock: number }) {
    const { t } = useTranslation();
    const form = useForm({ new_stock: String(currentStock), occurred_at: '', notes: '' });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            new_stock: nullableNumber(data.new_stock),
            occurred_at: localInputToIso(data.occurred_at),
            notes: data.notes.trim() === '' ? null : data.notes,
        }));
        form.post(`/medications/${medicationId}/adjust`, {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('medications.adjust_heading')}</h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{t('medications.adjust_help')}</p>
            </div>

            <FormField id="adjust-new-stock" label={t('medications.adjust_new_stock')} error={form.errors.new_stock}>
                <input
                    id="adjust-new-stock"
                    type="number"
                    required
                    min={0}
                    step={1}
                    inputMode="numeric"
                    value={form.data.new_stock}
                    onChange={(event) => form.setData('new_stock', event.target.value)}
                    className={inputClass}
                />
            </FormField>

            <FormField
                id="adjust-occurred-at"
                label={t('medications.occurred_at')}
                help={t('medications.occurred_at_help')}
                error={form.errors.occurred_at}
                optional
            >
                <input
                    id="adjust-occurred-at"
                    type="datetime-local"
                    value={form.data.occurred_at}
                    onChange={(event) => form.setData('occurred_at', event.target.value)}
                    className={inputClass}
                />
            </FormField>

            <FormField id="adjust-notes" label={t('common.notes')} error={form.errors.notes} optional>
                <textarea
                    id="adjust-notes"
                    rows={2}
                    maxLength={2000}
                    placeholder={t('common.notes_placeholder')}
                    value={form.data.notes}
                    onChange={(event) => form.setData('notes', event.target.value)}
                    className={inputClass}
                />
            </FormField>

            <button type="submit" disabled={form.processing} className={btnPrimary}>
                {form.processing ? t('common.saving') : t('medications.adjust_submit')}
            </button>
        </form>
    );
}

export default function MedicationShow({ medication, movements }: MedicationShowProps) {
    const { t, locale } = useTranslation();
    const [activeTab, setActiveTab] = useState<StockTab>('intake');

    const badge =
        medication.current_stock === 0
            ? { label: t('medications.out_of_stock_badge'), className: badgeOut }
            : medication.is_low_stock
              ? { label: t('medications.low_stock_badge'), className: badgeLow }
              : { label: t('medications.ok_badge'), className: badgeOk };

    const destroy = () => {
        if (!window.confirm(t('medications.delete_confirm'))) {
            return;
        }

        router.delete(`/medications/${medication.id}`);
    };

    return (
        <AppLayout>
            <Head title={medication.name} />

            <PageHeader
                title={medication.name}
                subtitle={medication.dosage ?? undefined}
                backHref="/medications"
                backLabel={t('medications.back_to_list')}
            >
                <Link href={`/medications/${medication.id}/edit`} className={btnSecondary}>
                    {t('common.edit')}
                </Link>
                <button type="button" onClick={destroy} className={btnDanger}>
                    {t('common.delete')}
                </button>
            </PageHeader>

            <section className={`${cardClass} mt-6`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <span
                            aria-hidden="true"
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
                        >
                            <PresentationIcon presentation={medication.presentation} className="h-7 w-7" />
                        </span>
                        <div>
                            <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">
                                {t(presentationLabelKey(medication.presentation))}
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-slate-500 dark:text-slate-400">
                                {t('medications.current_stock')}
                            </p>
                            <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                                {medication.current_stock}{' '}
                                <span className="text-base font-semibold text-slate-500 dark:text-slate-400">
                                    {t('medications.units')}
                                </span>
                            </p>
                            <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                                {t('medications.minimum_short', { count: medication.minimum_stock })}
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                                {t('medications.default_intake_quantity')}:{' '}
                                <span className="font-semibold text-slate-900 dark:text-white">
                                    {medication.default_intake_quantity} {t('medications.units')}
                                </span>
                            </p>
                        </div>
                    </div>
                    <span className={badge.className}>{badge.label}</span>
                </div>
                {medication.notes ? (
                    <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
                        {medication.notes}
                    </p>
                ) : null}
            </section>

            <div className="mt-6 grid gap-5 lg:grid-cols-2 lg:items-start">
                <section className={cardClass} aria-labelledby="stock-actions-heading">
                    <h2 id="stock-actions-heading" className="text-lg font-bold text-slate-900 dark:text-white">
                        {t('medications.stock_title')}
                    </h2>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{t('medications.stock_help')}</p>

                    <div
                        role="group"
                        aria-label={t('medications.stock_actions')}
                        className="mt-4 flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/70"
                    >
                        {tabKeys.map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                aria-pressed={activeTab === tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                                    activeTab === tab
                                        ? 'bg-white text-brand-700 shadow-sm dark:bg-slate-950 dark:text-brand-300'
                                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                                }`}
                            >
                                {t(`medications.${tab}_tab`)}
                            </button>
                        ))}
                    </div>

                    <div className="mt-5">
                        {activeTab === 'intake' ? (
                            <QuantityStockForm
                                medicationId={medication.id}
                                mode="intake"
                                defaultQuantity={medication.default_intake_quantity}
                            />
                        ) : null}
                        {activeTab === 'restock' ? <QuantityStockForm medicationId={medication.id} mode="restock" /> : null}
                        {activeTab === 'adjust' ? (
                            <AdjustStockForm medicationId={medication.id} currentStock={medication.current_stock} />
                        ) : null}
                    </div>
                </section>

                <section className={cardClass} aria-labelledby="stock-history-heading">
                    <h2 id="stock-history-heading" className="text-lg font-bold text-slate-900 dark:text-white">
                        {t('medications.history_title')}
                    </h2>

                    {movements.length === 0 ? (
                        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{t('medications.history_empty')}</p>
                    ) : (
                        <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                            {movements.map((movement) => (
                                <li key={movement.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                            {t(movementLabelKey(movement.type))}{' '}
                                            <span
                                                className={`font-bold ${
                                                    movement.delta > 0
                                                        ? 'text-emerald-700 dark:text-emerald-300'
                                                        : 'text-rose-700 dark:text-rose-300'
                                                }`}
                                            >
                                                {signedDelta(movement.delta)} {t('medications.units')}
                                            </span>
                                        </p>
                                        {movement.notes ? (
                                            <p className="mt-0.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                                {movement.notes}
                                            </p>
                                        ) : null}
                                    </div>
                                    <time
                                        dateTime={movement.occurred_at}
                                        className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400"
                                    >
                                        {formatDateTime(movement.occurred_at, locale)}
                                    </time>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </AppLayout>
    );
}
