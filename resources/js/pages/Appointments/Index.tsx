import { Head, Link, router } from '@inertiajs/react';
import { EmptyState } from '../../components/EmptyState';
import { CalendarIcon, PlusIcon } from '../../components/Icons';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { formatDateTime } from '../../lib/format';
import { useTranslation } from '../../lib/i18n';
import { btnDanger, btnPrimary, btnSecondary, cardClass } from '../../lib/styles';
import type { Appointment } from '../../types';

interface AppointmentsIndexProps {
    upcoming: Appointment[];
    past: Appointment[];
}

function AppointmentCard({ appointment, onDelete }: { appointment: Appointment; onDelete: (appointment: Appointment) => void }) {
    const { t, locale } = useTranslation();

    return (
        <li className={cardClass}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{appointment.doctor_name}</h3>
                        {appointment.specialty ? (
                            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                {appointment.specialty}
                            </span>
                        ) : null}
                    </div>
                    <p className="text-sm font-medium text-brand-700 dark:text-brand-300">
                        <time dateTime={appointment.scheduled_at}>
                            {formatDateTime(appointment.scheduled_at, locale)}
                        </time>
                    </p>
                    {appointment.location ? (
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            {t('appointments.location')}: {appointment.location}
                        </p>
                    ) : null}
                    {appointment.notes ? (
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {appointment.notes}
                        </p>
                    ) : null}
                </div>

                <div className="flex flex-wrap gap-2">
                    <Link href={`/appointments/${appointment.id}/edit`} className={btnSecondary}>
                        {t('common.edit')}
                    </Link>
                    <button type="button" onClick={() => onDelete(appointment)} className={btnDanger}>
                        {t('common.delete')}
                    </button>
                </div>
            </div>
        </li>
    );
}

export default function AppointmentsIndex({ upcoming, past }: AppointmentsIndexProps) {
    const { t } = useTranslation();

    const destroy = (appointment: Appointment) => {
        if (!window.confirm(t('appointments.delete_confirm'))) {
            return;
        }

        router.delete(`/appointments/${appointment.id}`, { preserveScroll: true });
    };

    return (
        <AppLayout>
            <Head title={t('appointments.title')} />

            <PageHeader title={t('appointments.title')} subtitle={t('appointments.subtitle')}>
                <Link href="/appointments/create" className={btnPrimary}>
                    <PlusIcon className="h-4 w-4" />
                    {t('appointments.add')}
                </Link>
            </PageHeader>

            <section className="mt-6" aria-labelledby="upcoming-appointments-heading">
                <h2 id="upcoming-appointments-heading" className="text-lg font-bold text-slate-900 dark:text-white">
                    {t('appointments.upcoming_title')}
                </h2>

                {upcoming.length === 0 ? (
                    <div className="mt-3">
                        <EmptyState
                            icon={<CalendarIcon className="h-6 w-6" />}
                            title={t('appointments.upcoming_title')}
                            description={t('appointments.upcoming_empty')}
                            action={
                                <Link href="/appointments/create" className={btnPrimary}>
                                    <PlusIcon className="h-4 w-4" />
                                    {t('appointments.add')}
                                </Link>
                            }
                        />
                    </div>
                ) : (
                    <ul className="mt-3 space-y-3">
                        {upcoming.map((appointment) => (
                            <AppointmentCard key={appointment.id} appointment={appointment} onDelete={destroy} />
                        ))}
                    </ul>
                )}
            </section>

            <section className="mt-8" aria-labelledby="past-appointments-heading">
                <h2 id="past-appointments-heading" className="text-lg font-bold text-slate-900 dark:text-white">
                    {t('appointments.past_title')}
                </h2>

                {past.length === 0 ? (
                    <p className="mt-3 rounded-2xl border border-dashed border-slate-300 px-4 py-5 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">
                        {t('appointments.past_empty')}
                    </p>
                ) : (
                    <ul className="mt-3 space-y-3">
                        {past.map((appointment) => (
                            <AppointmentCard key={appointment.id} appointment={appointment} onDelete={destroy} />
                        ))}
                    </ul>
                )}
            </section>
        </AppLayout>
    );
}
