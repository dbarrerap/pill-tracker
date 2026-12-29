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
    'inline-flex items-center text-sm font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:text-brand-300';

const iconWrapClass =
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300';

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
                <section className="flex flex-col items-center gap-4 text-center">
                    <p className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold tracking-wider text-brand-700 uppercase ring-1 ring-brand-600/15 ring-inset dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-400/20">
                        {t('home.eyebrow')}
                    </p>
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                        {t('home.title')}
                    </h1>
                    <p className="text-xl font-medium text-brand-700 dark:text-brand-300">{t('home.tagline')}</p>
                    <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                        {t('home.intro')}
                    </p>
                </section>

                <section aria-labelledby="quick-intake-heading" className={cardClass}>
                    <div className="flex items-start gap-3">
                        <span aria-hidden="true" className={iconWrapClass}>
                            <PillIcon className="h-5 w-5" />
                        </span>
                        <div>
                            <h2 id="quick-intake-heading" className="text-base font-bold text-slate-900 dark:text-white">
                                {t('dashboard.quick_intake_title')}
                            </h2>
                            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                                {t('dashboard.quick_intake_help')}
                            </p>
                        </div>
                    </div>

                    {medications.length === 0 ? (
                        <div className="mt-4 rounded-xl border border-dashed border-slate-300 px-4 py-4 dark:border-slate-700">
                            <p className="text-sm text-slate-600 dark:text-slate-400">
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
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                                        <span
                                            aria-hidden="true"
                                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
                                        >
                                            <PresentationIcon
                                                presentation={quickIntakeMedication.presentation}
                                                className="h-4 w-4"
                                            />
                                        </span>
                                        <span className="font-semibold text-slate-900 dark:text-white">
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
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                            >
                                <AlertTriangleIcon className="h-5 w-5" />
                            </span>
                            <div>
                                <h2 id="low-stock-heading" className="text-base font-bold text-slate-900 dark:text-white">
                                    {t('dashboard.low_stock_title')}
                                </h2>
                                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                                    {t('dashboard.low_stock_hint')}
                                </p>
                            </div>
                        </div>

                        <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                            {lowStockMedications.map((medication) => (
                                <li key={medication.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <span
                                            aria-hidden="true"
                                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                                        >
                                            <PresentationIcon
                                                presentation={medication.presentation}
                                                className="h-5 w-5"
                                            />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                                                {medication.name}
                                                {medication.dosage ? (
                                                    <span className="font-normal text-slate-500 dark:text-slate-400">
                                                        {' '}
                                                        · {medication.dosage}
                                                    </span>
                                                ) : null}
                                            </p>
                                            <p className="text-xs text-slate-600 dark:text-slate-400">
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
                        <h2 className="mt-3 text-sm font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                            {t('nav.medications')}
                        </h2>
                        <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                            {t('dashboard.medications_count', { count: stats.medications })}
                        </p>
                        {lowStockCount > 0 ? (
                            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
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
                        <h2 className="mt-3 text-sm font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                            {t('dashboard.latest_heart_rate')}
                        </h2>
                        {latestHeartRate ? (
                            <>
                                <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                                    {latestHeartRate.bpm}{' '}
                                    <span className="text-base font-semibold text-slate-500 dark:text-slate-400">
                                        {t('heart_rate.unit')}
                                    </span>
                                </p>
                                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                                    {formatDateTime(latestHeartRate.measured_at, locale)}
                                </p>
                            </>
                        ) : (
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                {t('dashboard.no_records')}
                            </p>
                        )}
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-500">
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
                        <h2 className="mt-3 text-sm font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                            {t('dashboard.latest_weight')}
                        </h2>
                        {latestWeight ? (
                            <>
                                <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                                    {formatWeight(latestWeight.weight_kg, locale)}{' '}
                                    <span className="text-base font-semibold text-slate-500 dark:text-slate-400">
                                        {t('weight.unit')}
                                    </span>
                                </p>
                                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                                    {formatDateTime(latestWeight.measured_at, locale)}
                                </p>
                            </>
                        ) : (
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                {t('dashboard.no_records')}
                            </p>
                        )}
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-500">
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
                        <h2 className="mt-3 text-sm font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                            {t('dashboard.next_appointment')}
                        </h2>
                        {nextAppointment ? (
                            <>
                                <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                                    {nextAppointment.doctor_name}
                                </p>
                                {nextAppointment.specialty ? (
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        {nextAppointment.specialty}
                                    </p>
                                ) : null}
                                <p className="mt-0.5 text-sm font-medium text-brand-700 dark:text-brand-300">
                                    {formatDateTime(nextAppointment.scheduled_at, locale)}
                                </p>
                            </>
                        ) : (
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                {t('dashboard.no_upcoming_appointment')}
                            </p>
                        )}
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-500">
                            {t('dashboard.appointments_count', { count: stats.appointments })}
                        </p>
                        <Link href="/appointments/create" className={`mt-4 ${actionLinkClass}`}>
                            {t('dashboard.add_appointment')}
                        </Link>
                    </article>
                </section>

                <section className="grid gap-3 sm:grid-cols-3">
                    <Link href="/medications" className={`${cardClass} block transition hover:border-brand-300 dark:hover:border-brand-700`}>
                        <span aria-hidden="true" className={iconWrapClass}>
                            <PillIcon className="h-5 w-5" />
                        </span>
                        <h2 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                            {t('home.modules.medications.title')}
                        </h2>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {t('home.modules.medications.description')}
                        </p>
                    </Link>

                    <article className={cardClass}>
                        <span aria-hidden="true" className={iconWrapClass}>
                            <HeartPulseIcon className="h-5 w-5" />
                        </span>
                        <h2 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                            {t('home.modules.vitals.title')}
                        </h2>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {t('home.modules.vitals.description')}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                            <Link href="/weight" className={actionLinkClass}>
                                {t('nav.weight')}
                            </Link>
                            <Link href="/heart-rate" className={actionLinkClass}>
                                {t('nav.heart_rate')}
                            </Link>
                        </div>
                    </article>

                    <Link href="/appointments" className={`${cardClass} block transition hover:border-brand-300 dark:hover:border-brand-700`}>
                        <span aria-hidden="true" className={iconWrapClass}>
                            <CalendarIcon className="h-5 w-5" />
                        </span>
                        <h2 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                            {t('home.modules.appointments.title')}
                        </h2>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {t('home.modules.appointments.description')}
                        </p>
                    </Link>
                </section>
            </div>
        </AppLayout>
    );
}
