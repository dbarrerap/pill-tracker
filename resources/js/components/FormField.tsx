import type { PropsWithChildren } from 'react';
import { useTranslation } from '../lib/i18n';
import { errorClass, helpClass, inputClass, labelClass } from '../lib/styles';

interface FormFieldProps extends PropsWithChildren {
    id: string;
    label: string;
    error?: string;
    help?: string;
    optional?: boolean;
}

export function FormField({ id, label, error, help, optional, children }: FormFieldProps) {
    const { t } = useTranslation();

    return (
        <div className="space-y-1.5">
            <label htmlFor={id} className={labelClass}>
                {label}
                {optional ? (
                    <span className="ml-1.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                        ({t('common.optional')})
                    </span>
                ) : null}
            </label>
            {children}
            {help ? (
                <p id={`${id}-help`} className={helpClass}>
                    {help}
                </p>
            ) : null}
            {error ? (
                <p id={`${id}-error`} role="alert" className={errorClass}>
                    {error}
                </p>
            ) : null}
        </div>
    );
}

export { inputClass };
