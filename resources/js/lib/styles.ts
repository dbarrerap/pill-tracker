export const cardClass =
    'rounded-2xl border border-border/80 bg-surface p-5 shadow-sm';

export const inputClass =
    'w-full rounded-xl border border-border-strong bg-field px-3.5 py-2.5 text-base text-ink shadow-sm transition placeholder:text-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30';

export const labelClass = 'block text-sm font-semibold text-ink-soft';

export const helpClass = 'text-xs leading-relaxed text-muted';

export const errorClass = 'text-sm font-medium text-danger';

export const btnPrimary =
    'inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink shadow-sm transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60';

export const btnSecondary =
    'inline-flex items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink-soft shadow-sm transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60';

export const btnDanger =
    'inline-flex items-center justify-center gap-2 rounded-xl border border-danger-border bg-surface px-4 py-2.5 text-sm font-semibold text-danger shadow-sm transition hover:bg-danger-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger disabled:cursor-not-allowed disabled:opacity-60';

const badgeBase =
    'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset';

export const badgeLow = `${badgeBase} bg-warning-soft text-warning ring-warning-border`;

export const badgeOut = `${badgeBase} bg-danger-soft text-danger ring-danger-border`;

export const badgeOk = `${badgeBase} bg-success-soft text-success ring-success-border`;

export const badgeNeutral = `${badgeBase} bg-surface-muted text-ink-soft ring-border-strong`;
