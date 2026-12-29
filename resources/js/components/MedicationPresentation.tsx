import {
    CapletIcon,
    CapsuleIcon,
    ChewableIcon,
    DrageeIcon,
    SoftgelIcon,
    TabletIcon,
} from './Icons';
import type { MedicationPresentation } from '../types';

export const medicationPresentations: MedicationPresentation[] = [
    'pill',
    'capsule',
    'caplet',
    'dragee',
    'softgel',
    'chewable',
];

const presentationIcons = {
    pill: TabletIcon,
    capsule: CapsuleIcon,
    caplet: CapletIcon,
    dragee: DrageeIcon,
    softgel: SoftgelIcon,
    chewable: ChewableIcon,
} satisfies Record<MedicationPresentation, typeof TabletIcon>;

export function presentationLabelKey(presentation: MedicationPresentation): string {
    return `medications.presentations.${presentation}`;
}

interface PresentationIconProps {
    presentation: MedicationPresentation;
    className?: string;
}

export function PresentationIcon({ presentation, className }: PresentationIconProps) {
    const Icon = presentationIcons[presentation] ?? TabletIcon;

    return <Icon className={className} />;
}
