import type { ReactNode } from 'react';

interface EmptyStateProps {
    icon: ReactNode;
    title: string;
    description: string;
    action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
            <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
            >
                {icon}
            </span>
            <div className="space-y-1">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h2>
                <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {description}
                </p>
            </div>
            {action ? <div className="mt-2">{action}</div> : null}
        </div>
    );
}
