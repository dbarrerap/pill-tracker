import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormField } from '../../components/FormField';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { isoToLocalInput, localInputToIso } from '../../lib/format';
import { useTranslation } from '../../lib/i18n';
import { btnPrimary, btnSecondary, cardClass, inputClass } from '../../lib/styles';
import type { Appointment } from '../../types';

interface AppointmentFormProps {
    appointment: Appointment | null;
}

export default function AppointmentForm({ appointment }: AppointmentFormProps) {
    const { t } = useTranslation();
    const isEditing = appointment !== null;

    const form = useForm({
        doctor_name: appointment?.doctor_name ?? '',
        specialty: appointment?.specialty ?? '',
        scheduled_at: appointment ? isoToLocalInput(appointment.scheduled_at) : '',
        location: appointment?.location ?? '',
        notes: appointment?.notes ?? '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.transform((data) => ({
            doctor_name: data.doctor_name,
            specialty: data.specialty.trim() === '' ? null : data.specialty,
            scheduled_at: localInputToIso(data.scheduled_at) ?? data.scheduled_at,
            location: data.location.trim() === '' ? null : data.location,
            notes: data.notes.trim() === '' ? null : data.notes,
        }));

        if (appointment) {
            form.put(`/appointments/${appointment.id}`, { preserveScroll: true });
        } else {
            form.post('/appointments', { preserveScroll: true });
        }
    };

    return (
        <AppLayout>
            <Head title={isEditing ? t('appointments.edit_title') : t('appointments.create_title')} />

            <PageHeader
                title={isEditing ? t('appointments.edit_title') : t('appointments.create_title')}
                subtitle={t('appointments.form_subtitle')}
                backHref="/appointments"
                backLabel={t('appointments.title')}
            />

            <form onSubmit={submit} className={`${cardClass} mt-6 space-y-5`}>
                <FormField id="appointment-doctor-name" label={t('appointments.doctor_name')} error={form.errors.doctor_name}>
                    <input
                        id="appointment-doctor-name"
                        type="text"
                        required
                        maxLength={255}
                        placeholder={t('appointments.doctor_name_placeholder')}
                        value={form.data.doctor_name}
                        onChange={(event) => form.setData('doctor_name', event.target.value)}
                        className={inputClass}
                    />
                </FormField>

                <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                        id="appointment-specialty"
                        label={t('appointments.specialty')}
                        error={form.errors.specialty}
                        optional
                    >
                        <input
                            id="appointment-specialty"
                            type="text"
                            maxLength={255}
                            placeholder={t('appointments.specialty_placeholder')}
                            value={form.data.specialty}
                            onChange={(event) => form.setData('specialty', event.target.value)}
                            className={inputClass}
                        />
                    </FormField>

                    <FormField
                        id="appointment-scheduled-at"
                        label={t('appointments.scheduled_at')}
                        error={form.errors.scheduled_at}
                    >
                        <input
                            id="appointment-scheduled-at"
                            type="datetime-local"
                            required
                            value={form.data.scheduled_at}
                            onChange={(event) => form.setData('scheduled_at', event.target.value)}
                            className={inputClass}
                        />
                    </FormField>
                </div>

                <FormField
                    id="appointment-location"
                    label={t('appointments.location')}
                    error={form.errors.location}
                    optional
                >
                    <input
                        id="appointment-location"
                        type="text"
                        maxLength={255}
                        placeholder={t('appointments.location_placeholder')}
                        value={form.data.location}
                        onChange={(event) => form.setData('location', event.target.value)}
                        className={inputClass}
                    />
                </FormField>

                <FormField id="appointment-notes" label={t('common.notes')} error={form.errors.notes} optional>
                    <textarea
                        id="appointment-notes"
                        rows={3}
                        maxLength={2000}
                        placeholder={t('appointments.notes_placeholder')}
                        value={form.data.notes}
                        onChange={(event) => form.setData('notes', event.target.value)}
                        className={inputClass}
                    />
                </FormField>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button type="submit" disabled={form.processing} className={btnPrimary}>
                        {form.processing ? t('common.saving') : t('common.save')}
                    </button>
                    <Link href="/appointments" className={btnSecondary}>
                        {t('common.cancel')}
                    </Link>
                </div>
            </form>
        </AppLayout>
    );
}
