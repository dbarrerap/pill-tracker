import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const baseProps = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    viewBox: '0 0 24 24',
    'aria-hidden': true,
} as const;

export function HomeIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <path d="m3 10.5 9-7 9 7" />
            <path d="M5 9.5V21h14V9.5" />
            <path d="M9.5 21v-6h5v6" />
        </svg>
    );
}

export function PillIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <path d="M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7Z" />
            <path d="m8.5 8.5 7 7" />
        </svg>
    );
}

export function TabletIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <circle cx="12" cy="12" r="8" />
            <path d="M4 12h16" />
        </svg>
    );
}

export function CapsuleIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <rect x="2.5" y="7.5" width="19" height="9" rx="4.5" />
            <path d="M12 7.5v9" />
        </svg>
    );
}

export function CapletIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <rect x="6" y="2.5" width="12" height="19" rx="6" />
            <path d="M6 12h12" />
        </svg>
    );
}

export function DrageeIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="4.5" />
        </svg>
    );
}

export function SoftgelIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <ellipse cx="12" cy="12" rx="6" ry="9" />
            <path d="M9.5 8.5a4 4 0 0 1 3-2.5" />
        </svg>
    );
}

export function ChewableIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <circle cx="12" cy="12" r="8" />
            <path d="M9 9h.01M15 9h.01M10 15h.01M14 15h.01" />
        </svg>
    );
}

export function HeartPulseIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
        </svg>
    );
}

export function CalendarIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
    );
}

export function ScaleIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M8 9a4 4 0 0 1 8 0M12 9v4" />
        </svg>
    );
}

export function PlusIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <path d="M12 5v14M5 12h14" />
        </svg>
    );
}

export function ArrowLeftIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <path d="m12 19-7-7 7-7M19 12H5" />
        </svg>
    );
}

export function CheckCircleIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <path d="m9 11 3 3L22 4" />
        </svg>
    );
}

export function AlertTriangleIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
            <path d="M12 9v4M12 17h.01" />
        </svg>
    );
}

export function SettingsIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.65 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.56 1.03Z" />
        </svg>
    );
}

export function GlobeIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
    );
}

export function SunIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
        </svg>
    );
}

export function MoonIcon(props: IconProps) {
    return (
        <svg {...baseProps} {...props}>
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
    );
}
