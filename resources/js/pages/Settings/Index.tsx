import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { GlobeIcon, MoonIcon, SunIcon } from '../../components/Icons';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import { PageHeader } from '../../components/PageHeader';
import { AppLayout } from '../../layouts/AppLayout';
import { useTranslation } from '../../lib/i18n';
import { cardClass } from '../../lib/styles';
import { applyTheme, getCurrentTheme, storeTheme, type Theme } from '../../lib/theme';

const iconWrapClass =
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text';

const themeOptions = [
    { value: 'light', labelKey: 'settings.theme_light', Icon: SunIcon },
    { value: 'dark', labelKey: 'settings.theme_dark', Icon: MoonIcon },
] as const;

export default function SettingsIndex() {
    const { t } = useTranslation();
    const [theme, setTheme] = useState<Theme>(() => getCurrentTheme());

    const selectTheme = (nextTheme: Theme) => {
        if (nextTheme === theme) {
            return;
        }

        storeTheme(nextTheme);
        applyTheme(nextTheme);
        setTheme(nextTheme);
    };

    return (
        <AppLayout>
            <Head title={t('settings.title')} />

            <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />

            <div className="mt-6 grid gap-4">
                <section className={cardClass}>
                    <div className="flex items-start gap-3">
                        <span aria-hidden="true" className={iconWrapClass}>
                            <GlobeIcon className="h-5 w-5" />
                        </span>
                        <div>
                            <h2 className="text-base font-bold text-ink">{t('settings.language_title')}</h2>
                            <p className="mt-0.5 text-sm text-muted">{t('settings.language_help')}</p>
                        </div>
                    </div>

                    <div className="mt-4">
                        <LanguageSwitcher />
                    </div>
                </section>

                <section className={cardClass}>
                    <div className="flex items-start gap-3">
                        <span aria-hidden="true" className={iconWrapClass}>
                            <SunIcon className="h-5 w-5" />
                        </span>
                        <div>
                            <h2 className="text-base font-bold text-ink">{t('settings.theme_title')}</h2>
                            <p className="mt-0.5 text-sm text-muted">{t('settings.theme_help')}</p>
                        </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                        {themeOptions.map(({ value, labelKey, Icon }) => {
                            const isActive = theme === value;

                            return (
                                <button
                                    key={value}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => selectTheme(value)}
                                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                                        isActive
                                            ? 'border-accent bg-accent-soft text-accent-text'
                                            : 'border-border-strong bg-field text-muted hover:bg-surface-muted hover:text-ink'
                                    }`}
                                >
                                    <Icon className="h-4 w-4" />
                                    <span>{t(labelKey)}</span>
                                </button>
                            );
                        })}
                    </div>
                </section>
            </div>
        </AppLayout>
    );
}
