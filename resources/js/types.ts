export interface ModuleCopy {
    title: string;
    description: string;
}

export interface HomeCopy {
    eyebrow: string;
    title: string;
    tagline: string;
    intro: string;
    modules: {
        medications: ModuleCopy;
        vitals: ModuleCopy;
        appointments: ModuleCopy;
    };
    privacy_note: string;
    localization_note: string;
}

export interface TranslationDictionary {
    home: HomeCopy;
    language: string;
    languages: Record<string, string>;
    [key: string]: unknown;
}

export interface FlashProps {
    success: string | null;
}

export interface SharedProps {
    [key: string]: unknown;
    locale: string;
    supportedLocales: string[];
    translations: TranslationDictionary;
    flash?: FlashProps;
}

export type MedicationPresentation = 'pill' | 'capsule' | 'caplet' | 'dragee' | 'softgel' | 'chewable';

export interface Medication {
    id: number;
    name: string;
    dosage: string | null;
    presentation: MedicationPresentation;
    default_intake_quantity: number;
    minimum_stock: number;
    current_stock: number;
    notes: string | null;
    is_low_stock: boolean;
}

export interface StockMovement {
    id: number;
    type: 'initial' | 'intake' | 'restock' | 'adjustment' | string;
    delta: number;
    occurred_at: string;
    notes: string | null;
}

export interface WeightEntry {
    id: number;
    weight_kg: number;
    measured_at: string;
    notes: string | null;
}

export interface HeartRateEntry {
    id: number;
    bpm: number;
    measured_at: string;
    notes: string | null;
}

export interface Appointment {
    id: number;
    doctor_name: string;
    specialty: string | null;
    scheduled_at: string;
    location: string | null;
    notes: string | null;
}

export interface DashboardStats {
    medications: number;
    weight_entries: number;
    heart_rate_entries: number;
    appointments: number;
}
