function localeTag(locale: string): string {
    return locale === 'en' ? 'en-US' : 'es-ES';
}

export function formatDateTime(value: string, locale: string): string {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return new Intl.DateTimeFormat(localeTag(locale), {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(date);
}

export function formatWeight(value: number, locale: string): string {
    return new Intl.NumberFormat(localeTag(locale), {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(value);
}

function pad(value: number): string {
    return String(value).padStart(2, '0');
}

export function isoToLocalInput(value: string | null | undefined): string {
    if (!value) {
        return '';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return '';
    }

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function localInputToIso(value: string | null | undefined): string | null {
    if (!value) {
        return null;
    }

    const date = new Date(value);

    return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function nowLocalInput(): string {
    return isoToLocalInput(new Date().toISOString());
}

export function nullableNumber(value: string): number | null {
    return value.trim() === '' ? null : Number(value);
}

export function signedDelta(delta: number): string {
    return delta > 0 ? `+${delta}` : String(delta);
}
