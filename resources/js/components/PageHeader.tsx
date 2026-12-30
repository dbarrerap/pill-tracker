import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { ArrowLeftIcon } from './Icons';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    backHref?: string;
    backLabel?: string;
    children?: ReactNode;
}

export function PageHeader({ title, subtitle, backHref, backLabel, children }: PageHeaderProps) {
    return (
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-2">
                {backHref && backLabel ? (
                    <Link
                        href={backHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                        <ArrowLeftIcon className="h-4 w-4" />
                        {backLabel}
                    </Link>
                ) : null}
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                        {title}
                    </h1>
                    {subtitle ? (
                        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                            {subtitle}
                        </p>
                    ) : null}
                </div>
            </div>
            {children ? <div className="flex shrink-0 flex-wrap items-center gap-2">{children}</div> : null}
        </header>
    );
}
