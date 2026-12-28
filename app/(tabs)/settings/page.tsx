'use client';

import { CS_NAV_ITEM, FIXED_NAV_ITEMS } from '@/app/_helpers/SideNav';
import Header from '@/components/Header';
import TabContentStack from '@/components/TabContentStack';
import { dbInstance } from '@/database/db';
import { useAppSettings, writeSettingsCache } from '@/lib/settingsCache';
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
    const showDbViewer = settings.showDbViewer;
    const showCsTab = settings.showCsTab;
    const bigScreenMode = settings.bigScreenMode;
    const landingPage = settings.landingPage;
    const currentTheme = (settings.theme as ThemeKey) || 'defaultMui';

    const progressMetricOptions = ['Weight', 'E1RM'];
    const progressMetric = settings.progressMetric;

    const landingPages = [
        FIXED_NAV_ITEMS[0],
        ...(showCsTab || landingPage === CS_NAV_ITEM.path ? [CS_NAV_ITEM] : []),
        ...FIXED_NAV_ITEMS.slice(1),
        { label: 'Home', path: '/home', icon: null },
    ];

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
        };
        writeSettingsCache(defaults);
        await dbInstance.Settings.put(defaults);
    }

    return (
        <Stack sx={{ overflow: 'auto' }}>
            <Header title="Hier wird gezwirbelt" showHome />

            <TabContentStack>
                <Stack sx={{ overflow: 'auto', gap: 1 }}>
                    <SettingsGroup header="Appearance">
                        <FormControl fullWidth>
                            <InputLabel id="themeLabel">Theme</InputLabel>
                            <Select
                                labelId="themeLabel"
                                label="Theme"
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
                                            <span>{config.name}</span>
                                        </Stack>
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </SettingsGroup>

                    <SettingsGroup header="General">
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={!bigScreenMode}
                                    onChange={toggleBigScreen}
                                />
                            }
                            label="Small Screen Mode"
                        />
                    </SettingsGroup>

                    <SettingsGroup header="Navigation">
                        <FormControl>
                            <InputLabel id="landingPageLabel">
                                Landing Page
                            </InputLabel>
                            <Select
                                label="Landing Page"
                                labelId="landingPageLabel"
                                value={landingPage}
                                onChange={handleLandingPageSelect}
                            >
                                {landingPages.map((item) => (
                                    <MenuItem key={item.path} value={item.path}>
                                        {item.label}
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
                            label="Show Database Viewer"
                        />

                        <FormControlLabel
                            control={
                                <Switch
                                    checked={showCsTab}
                                    onChange={toggleCsTab}
                                />
                            }
                            label="Show CS Tab"
                        />
                    </SettingsGroup>

                    <SettingsGroup header="Tab - Training">
                        <FormControl>
                            <InputLabel id="progressMetricLabel">
                                Progress Metric
                            </InputLabel>
                            <Select
                                value={progressMetric}
                                label="Progress Metric"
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

                    <SettingsGroup header="Tab - Settings">
                        <Button onClick={setupSettings}>Revert Settings</Button>
                    </SettingsGroup>
                </Stack>
            </TabContentStack>
        </Stack>
    );
}
