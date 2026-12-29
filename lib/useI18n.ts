'use client';

import {
    formatShortDate,
    getDateLocale,
    getTranslations,
    type Language,
    type TranslationDictionary,
} from '@/lib/i18n';
import { useAppSettings } from '@/lib/settingsCache';
import { useMemo } from 'react';

export function useI18n(): {
    language: Language;
    t: TranslationDictionary;
    dateLocale: string;
    formatDate: (timestamp: number) => string;
} {
    const { settings } = useAppSettings();
    const language = settings.language;

    return useMemo(
        () => ({
            language,
            t: getTranslations(language),
            dateLocale: getDateLocale(language),
            formatDate: (timestamp: number) =>
                formatShortDate(timestamp, language),
        }),
        [language],
    );
}
