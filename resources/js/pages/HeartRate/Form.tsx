import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormField } from '../../components/FormField';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { isoToLocalInput, localInputToIso, nowLocalInput } from '../../lib/format';
import { useTranslation } from '../../lib/i18n';
import { btnPrimary, btnSecondary, cardClass, inputClass } from '../../lib/styles';
import type { HeartRateEntry } from '../../types';

interface HeartRateFormProps {
    entry: HeartRateEntry | null;
}

export default function HeartRateForm({ entry }: HeartRateFormProps) {
    const { t } = useTranslation();
    const isEditing = entry !== null;

    const form = useForm({
        bpm: entry ? String(entry.bpm) : '',
        measured_at: entry ? isoToLocalInput(entry.measured_at) : nowLocalInput(),
        notes: entry?.notes ?? '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            bpm: data.bpm,
            measured_at: localInputToIso(data.measured_at) ?? data.measured_at,
            notes: data.notes.trim() === '' ? null : data.notes,
        }));

        if (entry) {
            form.put(`/heart-rate/${entry.id}`, { preserveScroll: true });
        } else {
            form.post('/heart-rate', { preserveScroll: true });
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? t('heart_rate.edit_title') : t('heart_rate.create_title')} />

            <PageHeader
                title={isEditing ? t('heart_rate.edit_title') : t('heart_rate.create_title')}
                subtitle={t('heart_rate.form_subtitle')}
                backHref="/heart-rate"
                backLabel={t('heart_rate.title')}
            />

            <form onSubmit={submit} className={`${cardClass} mt-6 space-y-5`}>
                <div className="grid gap-5 sm:grid-cols-2">
                    <FormField id="heart-rate-bpm" label={t('heart_rate.bpm')} error={form.errors.bpm}>
                        <input
                            id="heart-rate-bpm"
                            type="number"
                            required
                            min={20}
                            max={300}
                            step={1}
                            inputMode="numeric"
                            placeholder={t('heart_rate.bpm_placeholder')}
                            value={form.data.bpm}
                            onChange={(event) => form.setData('bpm', event.target.value)}
                            className={inputClass}
                        />
                    </FormField>

                    <FormField id="heart-rate-measured-at" label={t('heart_rate.measured_at')} error={form.errors.measured_at}>
                        <input
                            id="heart-rate-measured-at"
                            type="datetime-local"
                            required
                            value={form.data.measured_at}
                            onChange={(event) => form.setData('measured_at', event.target.value)}
                            className={inputClass}
                        />
                    </FormField>
                </div>

                <FormField id="heart-rate-notes" label={t('common.notes')} error={form.errors.notes} optional>
                    <textarea
                        id="heart-rate-notes"
                        rows={3}
                        maxLength={2000}
                        placeholder={t('heart_rate.notes_placeholder')}
                        value={form.data.notes}
                        onChange={(event) => form.setData('notes', event.target.value)}
                        className={inputClass}
                    />
                </FormField>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button type="submit" disabled={form.processing} className={btnPrimary}>
                        {form.processing ? t('common.saving') : t('common.save')}
                    </button>
                    <Link href="/heart-rate" className={btnSecondary}>
                        {t('common.cancel')}
                    </Link>
                </div>
            </form>
        </AppLayout>
    );
}
