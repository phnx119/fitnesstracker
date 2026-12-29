'use client';

import { dbInstance } from '@/database/db';
import { DEFAULT_LANGUAGE, normalizeLanguage, type Language } from '@/lib/i18n';
import { THEMES, type ThemeKey } from '@/theme';
import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useMemo, useSyncExternalStore } from 'react';

export interface AppSettings {
    showDbViewer: boolean;
    showCsTab: boolean;
    bigScreenMode: boolean;
    landingPage: string;
    progressMetric: number;
    theme: string;
    language: Language;
}

export const DEFAULT_SETTINGS: AppSettings = {
    showDbViewer: false,
    showCsTab: false,
    bigScreenMode: true,
    landingPage: '/training/plans',
    progressMetric: 0,
    theme: 'defaultMui',
    language: DEFAULT_LANGUAGE,
};

const SETTINGS_CACHE_KEY = 'ft-settings-cache';
const THEME_PAINT_KEY = 'ft-theme-paint';
const FAV_PLAN_COUNT_KEY = 'ft-fav-plan-count';

const SERVER_SNAPSHOT: AppSettings = DEFAULT_SETTINGS;

let clientSnapshot: AppSettings | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

function notify() {
    for (const listener of listeners) {
        listener();
    }
}

function applyThemePaint(themeKey: string) {
    if (typeof window === 'undefined') return;
    const selected = THEMES[themeKey as ThemeKey] || THEMES.defaultMui;
    const paint = {
        bg: selected.palette.background.default,
        paper: selected.palette.background.paper,
        text: selected.palette.text.primary,
        primary: selected.palette.primary.main,
        mode: selected.palette.mode,
    };

    try {
        window.localStorage.setItem(THEME_PAINT_KEY, JSON.stringify(paint));
    } catch {
        // ignore storage quota errors
    }

    const root = document.documentElement;
    root.style.colorScheme = paint.mode;
    root.style.backgroundColor = paint.bg;
    root.style.color = paint.text;
    root.style.setProperty('--app-bg', paint.bg);
    root.style.setProperty('--app-paper', paint.paper);
    root.style.setProperty('--app-text', paint.text);
    root.style.setProperty('--app-primary', paint.primary);

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', paint.bg);
    }
}

function applyLanguage(language: Language) {
    if (typeof document === 'undefined') return;
    if (document.documentElement.lang !== language) {
        document.documentElement.lang = language;
    }
}

export function getCachedSettings(): Partial<AppSettings> {
    if (typeof window === 'undefined') return {};
    try {
        const raw = window.localStorage.getItem(SETTINGS_CACHE_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw) as Partial<AppSettings>;
        return typeof parsed === 'object' && parsed !== null ? parsed : {};
    } catch {
        return {};
    }
}

function getClientSnapshot(): AppSettings {
    if (clientSnapshot !== null) {
        return clientSnapshot;
    }
    const cached = getCachedSettings();
    clientSnapshot = {
        showDbViewer:
            typeof cached.showDbViewer === 'boolean'
                ? cached.showDbViewer
                : DEFAULT_SETTINGS.showDbViewer,
        showCsTab:
            typeof cached.showCsTab === 'boolean'
                ? cached.showCsTab
                : DEFAULT_SETTINGS.showCsTab,
        bigScreenMode:
            typeof cached.bigScreenMode === 'boolean'
                ? cached.bigScreenMode
                : DEFAULT_SETTINGS.bigScreenMode,
        landingPage:
            typeof cached.landingPage === 'string' && cached.landingPage
                ? cached.landingPage
                : DEFAULT_SETTINGS.landingPage,
        progressMetric:
            typeof cached.progressMetric === 'number'
                ? cached.progressMetric
                : DEFAULT_SETTINGS.progressMetric,
        theme:
            typeof cached.theme === 'string' && cached.theme
                ? cached.theme
                : DEFAULT_SETTINGS.theme,
        language:
            cached.language !== undefined
                ? normalizeLanguage(cached.language)
                : DEFAULT_SETTINGS.language,
    };
    return clientSnapshot;
}

function areSettingsEqual(a: AppSettings, b: AppSettings): boolean {
    return (
        a.showDbViewer === b.showDbViewer &&
        a.showCsTab === b.showCsTab &&
        a.bigScreenMode === b.bigScreenMode &&
        a.landingPage === b.landingPage &&
        a.progressMetric === b.progressMetric &&
        a.theme === b.theme &&
        a.language === b.language
    );
}

export function writeSettingsCache(partial: Partial<AppSettings>): void {
    if (typeof window === 'undefined') return;
    const current = getClientSnapshot();
    const next: AppSettings = {
        showDbViewer:
            typeof partial.showDbViewer === 'boolean'
                ? partial.showDbViewer
                : current.showDbViewer,
        showCsTab:
            typeof partial.showCsTab === 'boolean'
                ? partial.showCsTab
                : current.showCsTab,
        bigScreenMode:
            typeof partial.bigScreenMode === 'boolean'
                ? partial.bigScreenMode
                : current.bigScreenMode,
        landingPage:
            typeof partial.landingPage === 'string' && partial.landingPage
                ? partial.landingPage
                : current.landingPage,
        progressMetric:
            typeof partial.progressMetric === 'number'
                ? partial.progressMetric
                : current.progressMetric,
        theme:
            typeof partial.theme === 'string' && partial.theme
                ? partial.theme
                : current.theme,
        language:
            partial.language !== undefined
                ? normalizeLanguage(partial.language)
                : current.language,
    };

    try {
        window.localStorage.setItem(SETTINGS_CACHE_KEY, JSON.stringify(next));
    } catch {
        // ignore storage quota errors
    }

    if (partial.theme !== undefined) {
        applyThemePaint(next.theme);
    }

    if (partial.language !== undefined) {
        applyLanguage(next.language);
    }

    if (!areSettingsEqual(current, next)) {
        clientSnapshot = next;
        notify();
    }
}

export function getCachedFavPlanCount(): number {
    if (typeof window === 'undefined') return 2;
    try {
        const raw = window.localStorage.getItem(FAV_PLAN_COUNT_KEY);
        const parsed = raw ? Number(raw) : NaN;
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 10) {
            return Math.floor(parsed);
        }
    } catch {
        // ignore
    }
    return 2;
}

export function setCachedFavPlanCount(count: number): void {
    if (typeof window === 'undefined') return;
    try {
        window.localStorage.setItem(
            FAV_PLAN_COUNT_KEY,
            String(Math.max(0, Math.min(10, Math.floor(count)))),
        );
    } catch {
        // ignore
    }
}

export function useAppSettings(): {
    settings: AppSettings;
    isReady: boolean;
} {
    const cached = useSyncExternalStore(
        subscribe,
        getClientSnapshot,
        () => SERVER_SNAPSHOT,
    );

    const liveSettings = useLiveQuery(
        async () => (await dbInstance.Settings.get(1)) ?? null,
        [],
    );

    useEffect(() => {
        if (!liveSettings) return;
        const normalized: AppSettings = {
            showDbViewer:
                typeof liveSettings.showDbViewer === 'boolean'
                    ? liveSettings.showDbViewer
                    : DEFAULT_SETTINGS.showDbViewer,
            showCsTab:
                typeof liveSettings.showCsTab === 'boolean'
                    ? liveSettings.showCsTab
                    : DEFAULT_SETTINGS.showCsTab,
            bigScreenMode:
                typeof liveSettings.bigScreenMode === 'boolean'
                    ? liveSettings.bigScreenMode
                    : DEFAULT_SETTINGS.bigScreenMode,
            landingPage:
                liveSettings.landingPage || DEFAULT_SETTINGS.landingPage,
            progressMetric:
                typeof liveSettings.progressMetric === 'number'
                    ? liveSettings.progressMetric
                    : DEFAULT_SETTINGS.progressMetric,
            theme: liveSettings.theme || DEFAULT_SETTINGS.theme,
            language:
                liveSettings.language !== undefined
                    ? normalizeLanguage(liveSettings.language)
                    : DEFAULT_SETTINGS.language,
        };
        if (!areSettingsEqual(getClientSnapshot(), normalized)) {
            writeSettingsCache(normalized);
        } else {
            if (normalized.theme) {
                applyThemePaint(normalized.theme);
            }
            applyLanguage(normalized.language);
        }
    }, [liveSettings]);

    const settings = useMemo<AppSettings>(() => {
        if (!liveSettings) return cached;
        return {
            showDbViewer:
                typeof liveSettings.showDbViewer === 'boolean'
                    ? liveSettings.showDbViewer
                    : cached.showDbViewer,
            showCsTab:
                typeof liveSettings.showCsTab === 'boolean'
                    ? liveSettings.showCsTab
                    : cached.showCsTab,
            bigScreenMode:
                typeof liveSettings.bigScreenMode === 'boolean'
                    ? liveSettings.bigScreenMode
                    : cached.bigScreenMode,
            landingPage: liveSettings.landingPage || cached.landingPage,
            progressMetric:
                typeof liveSettings.progressMetric === 'number'
                    ? liveSettings.progressMetric
                    : cached.progressMetric,
            theme: liveSettings.theme || cached.theme,
            language:
                liveSettings.language !== undefined
                    ? normalizeLanguage(liveSettings.language)
                    : cached.language,
        };
    }, [liveSettings, cached]);

    return {
        settings,
        isReady: liveSettings !== undefined,
    };
}
