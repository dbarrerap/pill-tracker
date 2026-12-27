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
}

export interface SharedProps {
    [key: string]: unknown;
    locale: string;
    supportedLocales: string[];
    translations: TranslationDictionary;
}
