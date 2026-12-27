import { usePage } from '@inertiajs/react';
import type { SharedProps } from '../types';

export function useTranslation() {
    const { translations } = usePage<SharedProps>().props;

    const t = (key: string): string => {
        const value = key.split('.').reduce<unknown>((current, segment) => {
            if (current !== null && typeof current === 'object' && segment in current) {
                return (current as Record<string, unknown>)[segment];
            }

            return undefined;
        }, translations);

        return typeof value === 'string' ? value : key;
    };

    return { t, translations };
}
