import type { ReactNode } from 'react';

interface EmptyStateProps {
    icon: ReactNode;
    title: string;
    description: string;
    action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border-strong bg-surface/70 px-6 py-10 text-center">
            <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent-text"
            >
                {icon}
            </span>
            <div className="space-y-1">
                <h2 className="text-base font-semibold text-ink">{title}</h2>
                <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">
                    {description}
                </p>
            </div>
            {action ? <div className="mt-2">{action}</div> : null}
        </div>
    );
}
