'use client';

import {
    CS_NAV_ITEM,
    FIXED_NAV_ITEMS,
    type NavItemConfig,
} from '@/app/_helpers/SideNav';
import Header from '@/components/Header';
import TabContentStack from '@/components/TabContentStack';
import { dbInstance } from '@/database/db';
import {
    DEFAULT_LANGUAGE,
    normalizeLanguage,
    SUPPORTED_LANGUAGES,
} from '@/lib/i18n';
import { useAppSettings, writeSettingsCache } from '@/lib/settingsCache';
import { useI18n } from '@/lib/useI18n';
import { THEMES, ThemeKey } from '@/theme';
import {
    Box,
    Button,
    FormControl,
    FormControlLabel,
    InputLabel,
    MenuItem,
    Select,
    SelectChangeEvent,
    Stack,
    Switch,
} from '@mui/material';
import SettingsGroup from './SettingsGroup';

export default function Settings() {
    const { settings } = useAppSettings();
    const { t, language } = useI18n();
    const showDbViewer = settings.showDbViewer;
    const showCsTab = settings.showCsTab;
    const bigScreenMode = settings.bigScreenMode;
    const landingPage = settings.landingPage;
    const currentTheme = (settings.theme as ThemeKey) || 'defaultMui';

    const progressMetricOptions = [
        t.settings.metricWeight,
        t.settings.metricE1rm,
    ];
    const progressMetric = settings.progressMetric;

    const landingPages: NavItemConfig[] = [
        FIXED_NAV_ITEMS[0],
        ...(showCsTab || landingPage === CS_NAV_ITEM.path ? [CS_NAV_ITEM] : []),
        ...FIXED_NAV_ITEMS.slice(1),
        { labelKey: 'home', path: '/home', icon: null },
    ];

    async function handleLanguageChange(e: SelectChangeEvent) {
        const nextLanguage = normalizeLanguage(e.target.value);
        writeSettingsCache({ language: nextLanguage });
        const updated = await dbInstance.Settings.update(1, {
            language: nextLanguage,
        });
        if (updated === 0) {
            await dbInstance.Settings.put({
                id: 1,
                ...settings,
                language: nextLanguage,
            });
        }
    }

    async function handleThemeChange(e: SelectChangeEvent) {
        const theme = e.target.value;
        writeSettingsCache({ theme });
        await dbInstance.Settings.update(1, { theme });
    }

    async function handleProgressMetricChange(value: number) {
        writeSettingsCache({ progressMetric: value });
        await dbInstance.Settings.update(1, { progressMetric: value });
    }

    async function handleLandingPageSelect(e: SelectChangeEvent) {
        const landingPageValue = e.target.value;
        writeSettingsCache({ landingPage: landingPageValue });
        await dbInstance.Settings.update(1, {
            landingPage: landingPageValue,
        });
    }

    async function toggleDbViewer(event: React.ChangeEvent<HTMLInputElement>) {
        const newValue = event.target.checked;
        writeSettingsCache({ showDbViewer: newValue });
        await dbInstance.Settings.update(1, { showDbViewer: newValue });
    }

    async function toggleCsTab(event: React.ChangeEvent<HTMLInputElement>) {
        const newValue = event.target.checked;
        writeSettingsCache({ showCsTab: newValue });
        await dbInstance.Settings.update(1, { showCsTab: newValue });
    }

    async function toggleBigScreen(event: React.ChangeEvent<HTMLInputElement>) {
        const newValue = !event.target.checked;
        writeSettingsCache({ bigScreenMode: newValue });
        await dbInstance.Settings.update(1, { bigScreenMode: newValue });
    }

    async function setupSettings() {
        const defaults = {
            id: 1,
            showDbViewer: true,
            showCsTab: false,
            bigScreenMode: true,
            landingPage: '/home',
            progressMetric: 0,
            theme: 'defaultMui',
            language: DEFAULT_LANGUAGE,
        };
        writeSettingsCache(defaults);
        await dbInstance.Settings.put(defaults);
    }

    return (
        <Stack sx={{ overflow: 'auto' }}>
            <Header title={t.settings.title} showHome />

            <TabContentStack>
                <Stack sx={{ overflow: 'auto', gap: 1 }}>
                    <SettingsGroup header={t.settings.appearance}>
                        <FormControl fullWidth>
                            <InputLabel id="themeLabel">
                                {t.settings.theme}
                            </InputLabel>
                            <Select
                                labelId="themeLabel"
                                label={t.settings.theme}
                                value={currentTheme}
                                onChange={handleThemeChange}
                            >
                                {Object.entries(THEMES).map(([key, config]) => (
                                    <MenuItem key={key} value={key}>
                                        <Stack
                                            sx={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                gap: 1.5,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    width: 20,
                                                    height: 20,
                                                    borderRadius: '50%',
                                                    overflow: 'hidden',
                                                    border: '1px solid rgba(128,128,128,0.3)',
                                                    flexShrink: 0,
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        flex: 1,
                                                        bgcolor:
                                                            config.palette
                                                                .background
                                                                .default,
                                                    }}
                                                />
                                                <Box
                                                    sx={{
                                                        flex: 1,
                                                        bgcolor:
                                                            config.palette
                                                                .primary.main,
                                                    }}
                                                />
                                            </Box>
                                            <span>
                                                {t.themes[key] ?? config.name}
                                            </span>
                                        </Stack>
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </SettingsGroup>

                    <SettingsGroup header={t.settings.general}>
                        <FormControl fullWidth>
                            <InputLabel id="languageLabel">
                                {t.settings.language}
                            </InputLabel>
                            <Select
                                labelId="languageLabel"
                                label={t.settings.language}
                                value={language}
                                onChange={handleLanguageChange}
                            >
                                {SUPPORTED_LANGUAGES.map((lang) => (
                                    <MenuItem key={lang.code} value={lang.code}>
                                        {lang.nativeLabel}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <FormControlLabel
                            control={
                                <Switch
                                    checked={!bigScreenMode}
                                    onChange={toggleBigScreen}
                                />
                            }
                            label={t.settings.smallScreenMode}
                        />
                    </SettingsGroup>

                    <SettingsGroup header={t.settings.navigation}>
                        <FormControl>
                            <InputLabel id="landingPageLabel">
                                {t.settings.landingPage}
                            </InputLabel>
                            <Select
                                label={t.settings.landingPage}
                                labelId="landingPageLabel"
                                value={landingPage}
                                onChange={handleLandingPageSelect}
                            >
                                {landingPages.map((item) => (
                                    <MenuItem key={item.path} value={item.path}>
                                        {t.nav[item.labelKey]}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <FormControlLabel
                            control={
                                <Switch
                                    checked={showDbViewer}
                                    onChange={toggleDbViewer}
                                />
                            }
                            label={t.settings.showDbViewer}
                        />

                        <FormControlLabel
                            control={
                                <Switch
                                    checked={showCsTab}
                                    onChange={toggleCsTab}
                                />
                            }
                            label={t.settings.showCsTab}
                        />
                    </SettingsGroup>

                    <SettingsGroup header={t.settings.tabTraining}>
                        <FormControl>
                            <InputLabel id="progressMetricLabel">
                                {t.settings.progressMetric}
                            </InputLabel>
                            <Select
                                value={progressMetric}
                                label={t.settings.progressMetric}
                                labelId="progressMetricLabel"
                                onChange={(e) =>
                                    handleProgressMetricChange(
                                        Number(e.target.value),
                                    )
                                }
                            >
                                {progressMetricOptions.map((item, index) => (
                                    <MenuItem key={index} value={index}>
                                        {item}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </SettingsGroup>

                    <SettingsGroup header={t.settings.tabSettings}>
                        <Button onClick={setupSettings}>
                            {t.settings.resetSettings}
                        </Button>
                    </SettingsGroup>
                </Stack>
            </TabContentStack>
        </Stack>
    );
}
