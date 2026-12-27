import { usePage } from '@inertiajs/react';
import type { SharedProps } from '../types';

type Replacements = Record<string, string | number>;

function interpolate(line: string, replacements?: Replacements): string {
    if (!replacements) {
        return line;
    }

    return Object.entries(replacements).reduce(
        (result, [key, value]) => result.replaceAll(`:${key}`, String(value)),
        line,
    );
}

export function useTranslation() {
    const { locale, translations } = usePage<SharedProps>().props;

    const t = (key: string, replacements?: Replacements): string => {
        const value = key.split('.').reduce<unknown>((current, segment) => {
            if (current !== null && typeof current === 'object' && segment in current) {
                return (current as Record<string, unknown>)[segment];
            }

            return undefined;
        }, translations);

        return typeof value === 'string' ? interpolate(value, replacements) : key;
    };

    return { t, translations, locale };
}
