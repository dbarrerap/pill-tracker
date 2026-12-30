import { readPreference, themeStorageKey, writePreference } from './preferences';

export type Theme = 'light' | 'dark';

export const defaultTheme: Theme = 'dark';

const themeColors: Record<Theme, string> = {
    dark: '#072330',
    light: '#dad3c6',
};

export function isTheme(value: unknown): value is Theme {
    return value === 'light' || value === 'dark';
}

export function getStoredTheme(): Theme | null {
    const storedTheme = readPreference(themeStorageKey);

    return isTheme(storedTheme) ? storedTheme : null;
}

export function getCurrentTheme(): Theme {
    const currentTheme = document.documentElement.dataset.theme;

    return isTheme(currentTheme) ? currentTheme : (getStoredTheme() ?? defaultTheme);
}

export function applyTheme(theme: Theme): void {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme]);
}

export function storeTheme(theme: Theme): void {
    writePreference(themeStorageKey, theme);
}

export function selectTheme(theme: Theme): void {
    storeTheme(theme);
    applyTheme(theme);
}
