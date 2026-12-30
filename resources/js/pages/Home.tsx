import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { FormField } from '../components/FormField';
import { AlertTriangleIcon, CalendarIcon, HeartPulseIcon, PillIcon, ScaleIcon } from '../components/Icons';
import { MedicationIntakeForm } from '../components/MedicationIntakeForm';
import { PresentationIcon, presentationLabelKey } from '../components/MedicationPresentation';
import { AppLayout } from '../layouts/AppLayout';
import { formatDateTime, formatWeight } from '../lib/format';
import { useTranslation } from '../lib/i18n';
import { cardClass, inputClass } from '../lib/styles';
import type { Appointment, DashboardStats, HeartRateEntry, Medication, WeightEntry } from '../types';

interface HomeProps {
    medications: Medication[];
    lowStockMedications: Medication[];
    stats: DashboardStats;
    latestWeight: WeightEntry | null;
    latestHeartRate: HeartRateEntry | null;
    nextAppointment: Appointment | null;
}

const actionLinkClass =
    'inline-flex items-center text-sm font-semibold text-accent-text underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const iconWrapClass =
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text';

export default function Home({
    medications,
    lowStockMedications,
    stats,
    latestWeight,
    latestHeartRate,
    nextAppointment,
}: HomeProps) {
    const { t, locale } = useTranslation();
    const lowStockCount = lowStockMedications.length;
    const [quickIntakeMedicationId, setQuickIntakeMedicationId] = useState('');
    const quickIntakeMedication =
        medications.find((medication) => String(medication.id) === quickIntakeMedicationId) ?? null;

    return (
        <AppLayout>
            <Head title={t('home.tagline')} />

            <div className="space-y-8">
                <section aria-labelledby="quick-intake-heading" className={cardClass}>
                    <div className="flex items-start gap-3">
                        <span aria-hidden="true" className={iconWrapClass}>
                            <PillIcon className="h-5 w-5" />
                        </span>
                        <div>
                            <h2 id="quick-intake-heading" className="text-base font-bold text-ink">
                                {t('dashboard.quick_intake_title')}
                            </h2>
                            <p className="mt-0.5 text-sm text-muted">
                                {t('dashboard.quick_intake_help')}
                            </p>
                        </div>
                    </div>

                    {medications.length === 0 ? (
                        <div className="mt-4 rounded-xl border border-dashed border-border-strong px-4 py-4">
                            <p className="text-sm text-muted">
                                {t('dashboard.quick_intake_empty')}
                            </p>
                            <Link href="/medications/create" className={`mt-2 ${actionLinkClass}`}>
                                {t('dashboard.add_medication')}
                            </Link>
                        </div>
                    ) : (
                        <div className="mt-4 space-y-4">
                            <FormField id="quick-intake-medication" label={t('dashboard.quick_intake_medication')}>
                                <select
                                    id="quick-intake-medication"
                                    required
                                    value={quickIntakeMedicationId}
                                    onChange={(event) => setQuickIntakeMedicationId(event.target.value)}
                                    className={inputClass}
                                >
                                    <option value="" disabled>
                                        {t('dashboard.quick_intake_medication_placeholder')}
                                    </option>
                                    {medications.map((medication) => (
                                        <option key={medication.id} value={medication.id}>
                                            {[
                                                medication.name,
                                                medication.dosage,
                                                t(presentationLabelKey(medication.presentation)),
                                            ]
                                                .filter(Boolean)
                                                .join(' · ')}
                                        </option>
                                    ))}
                                </select>
                            </FormField>

                            {quickIntakeMedication ? (
                                <>
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                                        <span
                                            aria-hidden="true"
                                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-text"
                                        >
                                            <PresentationIcon
                                                presentation={quickIntakeMedication.presentation}
                                                className="h-4 w-4"
                                            />
                                        </span>
                                        <span className="font-semibold text-ink">
                                            {t(presentationLabelKey(quickIntakeMedication.presentation))}
                                        </span>
                                        <span aria-hidden="true">·</span>
                                        <span>
                                            {t('medications.current_stock')}: {quickIntakeMedication.current_stock}{' '}
                                            {t('medications.units')}
                                        </span>
                                        <span aria-hidden="true">·</span>
                                        <span>
                                            {t('medications.default_intake_quantity')}:{' '}
                                            {quickIntakeMedication.default_intake_quantity} {t('medications.units')}
                                        </span>
                                    </div>

                                    <MedicationIntakeForm
                                        key={quickIntakeMedication.id}
                                        medicationId={quickIntakeMedication.id}
                                        defaultQuantity={quickIntakeMedication.default_intake_quantity}
                                        collapseOptionalFields
                                    />
                                </>
                            ) : null}
                        </div>
                    )}
                </section>

                {lowStockCount > 0 ? (
                    <section aria-labelledby="low-stock-heading" className={cardClass}>
                        <div className="flex items-start gap-3">
                            <span
                                aria-hidden="true"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warning-soft text-warning"
                            >
                                <AlertTriangleIcon className="h-5 w-5" />
                            </span>
                            <div>
                                <h2 id="low-stock-heading" className="text-base font-bold text-ink">
                                    {t('dashboard.low_stock_title')}
                                </h2>
                                <p className="mt-0.5 text-sm text-muted">
                                    {t('dashboard.low_stock_hint')}
                                </p>
                            </div>
                        </div>

                        <ul className="mt-4 divide-y divide-border">
                            {lowStockMedications.map((medication) => (
                                <li key={medication.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <span
                                            aria-hidden="true"
                                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-warning-soft text-warning"
                                        >
                                            <PresentationIcon
                                                presentation={medication.presentation}
                                                className="h-5 w-5"
                                            />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-ink">
                                                {medication.name}
                                                {medication.dosage ? (
                                                    <span className="font-normal text-muted">
                                                        {' '}
                                                        · {medication.dosage}
                                                    </span>
                                                ) : null}
                                            </p>
                                            <p className="text-xs text-muted">
                                                {t('dashboard.low_stock_item', {
                                                    current: medication.current_stock,
                                                    minimum: medication.minimum_stock,
                                                })}{' '}
                                                {t('medications.units')}
                                            </p>
                                        </div>
                                    </div>
                                    <Link href={`/medications/${medication.id}`} className={`shrink-0 ${actionLinkClass}`}>
                                        {t('dashboard.view')}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ) : null}

                <section className="grid gap-3 sm:grid-cols-2">
                    <article className={`${cardClass} flex flex-col`}>
                        <div className="flex items-start justify-between gap-3">
                            <span aria-hidden="true" className={iconWrapClass}>
                                <PillIcon className="h-5 w-5" />
                            </span>
                            <Link href="/medications" className={actionLinkClass}>
                                {t('dashboard.view')}
                            </Link>
                        </div>
                        <h2 className="mt-3 text-sm font-semibold tracking-wide text-muted uppercase">
                            {t('medications.title')}
                        </h2>
                        <p className="mt-1 text-lg font-bold text-ink">
                            {t('dashboard.medications_count', { count: stats.medications })}
                        </p>
                        {lowStockCount > 0 ? (
                            <p className="mt-0.5 text-sm text-muted">
                                {t('dashboard.low_stock_count', { count: lowStockCount })}
                            </p>
                        ) : null}
                        <Link href="/medications/create" className={`mt-4 ${actionLinkClass}`}>
                            {t('dashboard.add_medication')}
                        </Link>
                    </article>

                    <article className={`${cardClass} flex flex-col`}>
                        <div className="flex items-start justify-between gap-3">
                            <span aria-hidden="true" className={iconWrapClass}>
                                <HeartPulseIcon className="h-5 w-5" />
                            </span>
                            <Link href="/heart-rate" className={actionLinkClass}>
                                {t('dashboard.view')}
                            </Link>
                        </div>
                        <h2 className="mt-3 text-sm font-semibold tracking-wide text-muted uppercase">
                            {t('dashboard.latest_heart_rate')}
                        </h2>
                        {latestHeartRate ? (
                            <>
                                <p className="mt-1 text-2xl font-extrabold text-ink">
                                    {latestHeartRate.bpm}{' '}
                                    <span className="text-base font-semibold text-muted">
                                        {t('heart_rate.unit')}
                                    </span>
                                </p>
                                <p className="mt-0.5 text-sm text-muted">
                                    {formatDateTime(latestHeartRate.measured_at, locale)}
                                </p>
                            </>
                        ) : (
                            <p className="mt-1 text-sm text-muted">
                                {t('dashboard.no_records')}
                            </p>
                        )}
                        <p className="mt-0.5 text-xs text-muted">
                            {t('dashboard.records_count', { count: stats.heart_rate_entries })}
                        </p>
                        <Link href="/heart-rate/create" className={`mt-4 ${actionLinkClass}`}>
                            {t('dashboard.add_heart_rate')}
                        </Link>
                    </article>

                    <article className={`${cardClass} flex flex-col`}>
                        <div className="flex items-start justify-between gap-3">
                            <span aria-hidden="true" className={iconWrapClass}>
                                <ScaleIcon className="h-5 w-5" />
                            </span>
                            <Link href="/weight" className={actionLinkClass}>
                                {t('dashboard.view')}
                            </Link>
                        </div>
                        <h2 className="mt-3 text-sm font-semibold tracking-wide text-muted uppercase">
                            {t('dashboard.latest_weight')}
                        </h2>
                        {latestWeight ? (
                            <>
                                <p className="mt-1 text-2xl font-extrabold text-ink">
                                    {formatWeight(latestWeight.weight_kg, locale)}{' '}
                                    <span className="text-base font-semibold text-muted">
                                        {t('weight.unit')}
                                    </span>
                                </p>
                                <p className="mt-0.5 text-sm text-muted">
                                    {formatDateTime(latestWeight.measured_at, locale)}
                                </p>
                            </>
                        ) : (
                            <p className="mt-1 text-sm text-muted">
                                {t('dashboard.no_records')}
                            </p>
                        )}
                        <p className="mt-0.5 text-xs text-muted">
                            {t('dashboard.records_count', { count: stats.weight_entries })}
                        </p>
                        <Link href="/weight/create" className={`mt-4 ${actionLinkClass}`}>
                            {t('dashboard.add_weight')}
                        </Link>
                    </article>

                    <article className={`${cardClass} flex flex-col`}>
                        <div className="flex items-start justify-between gap-3">
                            <span aria-hidden="true" className={iconWrapClass}>
                                <CalendarIcon className="h-5 w-5" />
                            </span>
                            <Link href="/appointments" className={actionLinkClass}>
                                {t('dashboard.view')}
                            </Link>
                        </div>
                        <h2 className="mt-3 text-sm font-semibold tracking-wide text-muted uppercase">
                            {t('dashboard.next_appointment')}
                        </h2>
                        {nextAppointment ? (
                            <>
                                <p className="mt-1 text-lg font-bold text-ink">
                                    {nextAppointment.doctor_name}
                                </p>
                                {nextAppointment.specialty ? (
                                    <p className="text-sm text-muted">
                                        {nextAppointment.specialty}
                                    </p>
                                ) : null}
                                <p className="mt-0.5 text-sm font-medium text-accent-text">
                                    {formatDateTime(nextAppointment.scheduled_at, locale)}
                                </p>
                            </>
                        ) : (
                            <p className="mt-1 text-sm text-muted">
                                {t('dashboard.no_upcoming_appointment')}
                            </p>
                        )}
                        <p className="mt-0.5 text-xs text-muted">
                            {t('dashboard.appointments_count', { count: stats.appointments })}
                        </p>
                        <Link href="/appointments/create" className={`mt-4 ${actionLinkClass}`}>
                            {t('dashboard.add_appointment')}
                        </Link>
                    </article>
                </section>
            </div>
        </AppLayout>
    );
}
