import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormField } from '../../components/FormField';
import {
    medicationPresentations,
    PresentationIcon,
    presentationLabelKey,
} from '../../components/MedicationPresentation';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { useTranslation } from '../../lib/i18n';
import { btnPrimary, btnSecondary, cardClass, errorClass, helpClass, inputClass, labelClass } from '../../lib/styles';
import type { Medication } from '../../types';

interface MedicationFormProps {
    medication: Medication | null;
}

export default function MedicationForm({ medication }: MedicationFormProps) {
    const { t } = useTranslation();
    const isEditing = medication !== null;
    const backHref = isEditing ? `/medications/${medication.id}` : '/medications';

    const form = useForm({
        name: medication?.name ?? '',
        dosage: medication?.dosage ?? '',
        presentation: medication?.presentation ?? 'pill',
        minimum_stock: medication ? String(medication.minimum_stock) : '0',
        initial_stock: '0',
        notes: medication?.notes ?? '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            name: data.name,
            dosage: data.dosage.trim() === '' ? null : data.dosage,
            presentation: data.presentation,
            minimum_stock: data.minimum_stock.trim() === '' ? 0 : Number(data.minimum_stock),
            ...(isEditing ? {} : { initial_stock: data.initial_stock.trim() === '' ? 0 : Number(data.initial_stock) }),
            notes: data.notes.trim() === '' ? null : data.notes,
        }));

        if (medication) {
            form.put(`/medications/${medication.id}`, { preserveScroll: true });
        } else {
            form.post('/medications', { preserveScroll: true });
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? t('medications.edit_title') : t('medications.create_title')} />

            <PageHeader
                title={isEditing ? t('medications.edit_title') : t('medications.create_title')}
                subtitle={t('medications.form_subtitle')}
                backHref={backHref}
                backLabel={t('medications.back_to_list')}
            />

            <form onSubmit={submit} className={`${cardClass} mt-6 space-y-5`}>
                <FormField id="medication-name" label={t('medications.name')} error={form.errors.name}>
                    <input
                        id="medication-name"
                        type="text"
                        required
                        maxLength={255}
                        placeholder={t('medications.name_placeholder')}
                        value={form.data.name}
                        onChange={(event) => form.setData('name', event.target.value)}
                        className={inputClass}
                    />
                </FormField>

                <FormField id="medication-dosage" label={t('medications.dosage')} error={form.errors.dosage} optional>
                    <input
                        id="medication-dosage"
                        type="text"
                        maxLength={255}
                        placeholder={t('medications.dosage_placeholder')}
                        value={form.data.dosage}
                        onChange={(event) => form.setData('dosage', event.target.value)}
                        className={inputClass}
                    />
                </FormField>

                <fieldset
                    aria-describedby={
                        form.errors.presentation
                            ? 'medication-presentation-error'
                            : 'medication-presentation-help'
                    }
                >
                    <legend className={labelClass}>{t('medications.presentation')}</legend>
                    <p id="medication-presentation-help" className={`mt-1 ${helpClass}`}>
                        {t('medications.presentation_help')}
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {medicationPresentations.map((presentation) => {
                            const isSelected = form.data.presentation === presentation;
                            const label = t(presentationLabelKey(presentation));

                            return (
                                <label key={presentation} className="block cursor-pointer">
                                    <input
                                        type="radio"
                                        name="presentation"
                                        value={presentation}
                                        checked={isSelected}
                                        onChange={() => form.setData('presentation', presentation)}
                                        className="peer sr-only"
                                    />
                                    <span
                                        className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-600 ${
                                            isSelected
                                                ? 'border-brand-600 bg-brand-50 text-brand-800 dark:border-brand-400 dark:bg-brand-500/15 dark:text-brand-200'
                                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                                        }`}
                                    >
                                        <PresentationIcon presentation={presentation} className="h-5 w-5 shrink-0" />
                                        <span>{label}</span>
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                    {form.errors.presentation ? (
                        <p id="medication-presentation-error" role="alert" className={`mt-1.5 ${errorClass}`}>
                            {form.errors.presentation}
                        </p>
                    ) : null}
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                        id="medication-minimum-stock"
                        label={t('medications.minimum_stock')}
                        help={t('medications.minimum_stock_help')}
                        error={form.errors.minimum_stock}
                    >
                        <input
                            id="medication-minimum-stock"
                            type="number"
                            required
                            min={0}
                            step={1}
                            inputMode="numeric"
                            value={form.data.minimum_stock}
                            onChange={(event) => form.setData('minimum_stock', event.target.value)}
                            className={inputClass}
                        />
                    </FormField>

                    {isEditing ? null : (
                        <FormField
                            id="medication-initial-stock"
                            label={t('medications.initial_stock')}
                            help={t('medications.initial_stock_help')}
                            error={form.errors.initial_stock}
                        >
                            <input
                                id="medication-initial-stock"
                                type="number"
                                required
                                min={0}
                                step={1}
                                inputMode="numeric"
                                value={form.data.initial_stock}
                                onChange={(event) => form.setData('initial_stock', event.target.value)}
                                className={inputClass}
                            />
                        </FormField>
                    )}
                </div>

                <FormField id="medication-notes" label={t('common.notes')} error={form.errors.notes} optional>
                    <textarea
                        id="medication-notes"
                        rows={3}
                        maxLength={2000}
                        placeholder={t('common.notes_placeholder')}
                        value={form.data.notes}
                        onChange={(event) => form.setData('notes', event.target.value)}
                        className={inputClass}
                    />
                </FormField>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button type="submit" disabled={form.processing} className={btnPrimary}>
                        {form.processing ? t('common.saving') : t('common.save')}
                    </button>
                    <Link href={backHref} className={btnSecondary}>
                        {t('common.cancel')}
                    </Link>
                </div>
            </form>
        </AppLayout>
    );
}
