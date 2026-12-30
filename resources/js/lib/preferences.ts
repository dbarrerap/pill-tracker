export const themeStorageKey = 'pill-tracker:theme';
export const localeStorageKey = 'pill-tracker:locale';

export function readPreference(key: string): string | null {
    try {
        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

export function writePreference(key: string, value: string): void {
    try {
        window.localStorage.setItem(key, value);
    } catch {
        // Storage can be unavailable in restricted web views; the app still works for the session.
    }
}

export function getStoredLocale(supportedLocales: readonly string[]): string | null {
    const storedLocale = readPreference(localeStorageKey);

    return storedLocale !== null && supportedLocales.includes(storedLocale) ? storedLocale : null;
}

export function storeLocale(locale: string): void {
    writePreference(localeStorageKey, locale);
}
