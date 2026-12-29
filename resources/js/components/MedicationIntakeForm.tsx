import { useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { localInputToIso, nullableNumber } from '../lib/format';
import { useTranslation } from '../lib/i18n';
import { btnPrimary, inputClass } from '../lib/styles';
import { FormField } from './FormField';

interface MedicationIntakeFormProps {
    medicationId: number;
    defaultQuantity: number;
    collapseOptionalFields?: boolean;
}

const optionalToggleClass =
    'inline-flex items-center text-sm font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:text-brand-300';

export function MedicationIntakeForm({
    medicationId,
    defaultQuantity,
    collapseOptionalFields = false,
}: MedicationIntakeFormProps) {
    const { t } = useTranslation();
    const form = useForm({ quantity: String(defaultQuantity), occurred_at: '', notes: '' });
    const [optionalFieldsOpen, setOptionalFieldsOpen] = useState(!collapseOptionalFields);

    useEffect(() => {
        if (form.errors.occurred_at || form.errors.notes) {
            setOptionalFieldsOpen(true);
        }
    }, [form.errors.occurred_at, form.errors.notes]);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            quantity: nullableNumber(data.quantity),
            occurred_at: localInputToIso(data.occurred_at),
            notes: data.notes.trim() === '' ? null : data.notes,
        }));
        form.post(`/medications/${medicationId}/intake`, {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                setOptionalFieldsOpen(!collapseOptionalFields);
            },
        });
    };

    const optionalFields = (
        <>
            <FormField
                id="intake-occurred-at"
                label={t('medications.occurred_at')}
                help={t('medications.occurred_at_help')}
                error={form.errors.occurred_at}
                optional
            >
                <input
                    id="intake-occurred-at"
                    type="datetime-local"
                    value={form.data.occurred_at}
                    onChange={(event) => form.setData('occurred_at', event.target.value)}
                    className={inputClass}
                />
            </FormField>

            <FormField id="intake-notes" label={t('common.notes')} error={form.errors.notes} optional>
                <textarea
                    id="intake-notes"
                    rows={2}
                    maxLength={2000}
                    placeholder={t('common.notes_placeholder')}
                    value={form.data.notes}
                    onChange={(event) => form.setData('notes', event.target.value)}
                    className={inputClass}
                />
            </FormField>
        </>
    );

    return (
        <form onSubmit={submit} className="space-y-4">
            <FormField
                id="intake-quantity"
                label={t('medications.intake_quantity')}
                help={t('medications.intake_quantity_help')}
                error={form.errors.quantity}
            >
                <input
                    id="intake-quantity"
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

            {collapseOptionalFields ? (
                <div className="space-y-4">
                    <button
                        type="button"
                        aria-expanded={optionalFieldsOpen}
                        aria-controls="intake-optional-fields"
                        onClick={() => setOptionalFieldsOpen((open) => !open)}
                        className={optionalToggleClass}
                    >
                        {optionalFieldsOpen
                            ? t('dashboard.quick_intake_optional_hide')
                            : t('dashboard.quick_intake_optional_show')}
                    </button>
                    {optionalFieldsOpen ? (
                        <div id="intake-optional-fields" className="space-y-4">
                            {optionalFields}
                        </div>
                    ) : null}
                </div>
            ) : (
                optionalFields
            )}

            <button type="submit" disabled={form.processing} className={btnPrimary}>
                {form.processing ? t('common.saving') : t('medications.intake_submit')}
            </button>
        </form>
    );
}
