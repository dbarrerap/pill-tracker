import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormField } from '../../components/FormField';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { isoToLocalInput, localInputToIso, nowLocalInput } from '../../lib/format';
import { useTranslation } from '../../lib/i18n';
import { btnPrimary, btnSecondary, cardClass, inputClass } from '../../lib/styles';
import type { WeightEntry } from '../../types';

interface WeightFormProps {
    entry: WeightEntry | null;
}

export default function WeightForm({ entry }: WeightFormProps) {
    const { t } = useTranslation();
    const isEditing = entry !== null;

    const form = useForm({
        weight_kg: entry ? String(entry.weight_kg) : '',
        measured_at: entry ? isoToLocalInput(entry.measured_at) : nowLocalInput(),
        notes: entry?.notes ?? '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            weight_kg: data.weight_kg,
            measured_at: localInputToIso(data.measured_at) ?? data.measured_at,
            notes: data.notes.trim() === '' ? null : data.notes,
        }));

        if (entry) {
            form.put(`/weight/${entry.id}`, { preserveScroll: true });
        } else {
            form.post('/weight', { preserveScroll: true });
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? t('weight.edit_title') : t('weight.create_title')} />

            <PageHeader
                title={isEditing ? t('weight.edit_title') : t('weight.create_title')}
                subtitle={t('weight.form_subtitle')}
                backHref="/weight"
                backLabel={t('weight.title')}
            />

            <form onSubmit={submit} className={`${cardClass} mt-6 space-y-5`}>
                <div className="grid gap-5 sm:grid-cols-2">
                    <FormField id="weight-kg" label={t('weight.weight_kg')} error={form.errors.weight_kg}>
                        <input
                            id="weight-kg"
                            type="number"
                            required
                            min={0.1}
                            max={500}
                            step={0.01}
                            inputMode="decimal"
                            placeholder={t('weight.weight_placeholder')}
                            value={form.data.weight_kg}
                            onChange={(event) => form.setData('weight_kg', event.target.value)}
                            className={inputClass}
                        />
                    </FormField>

                    <FormField id="weight-measured-at" label={t('weight.measured_at')} error={form.errors.measured_at}>
                        <input
                            id="weight-measured-at"
                            type="datetime-local"
                            required
                            value={form.data.measured_at}
                            onChange={(event) => form.setData('measured_at', event.target.value)}
                            className={inputClass}
                        />
                    </FormField>
                </div>

                <FormField id="weight-notes" label={t('common.notes')} error={form.errors.notes} optional>
                    <textarea
                        id="weight-notes"
                        rows={3}
                        maxLength={2000}
                        placeholder={t('weight.notes_placeholder')}
                        value={form.data.notes}
                        onChange={(event) => form.setData('notes', event.target.value)}
                        className={inputClass}
                    />
                </FormField>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button type="submit" disabled={form.processing} className={btnPrimary}>
                        {form.processing ? t('common.saving') : t('common.save')}
                    </button>
                    <Link href="/weight" className={btnSecondary}>
                        {t('common.cancel')}
                    </Link>
                </div>
            </form>
        </AppLayout>
    );
}
