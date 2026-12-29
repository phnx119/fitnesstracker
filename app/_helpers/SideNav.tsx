'use client';

import type { TranslationDictionary } from '@/lib/i18n';
import { useAppSettings } from '@/lib/settingsCache';
import { useI18n } from '@/lib/useI18n';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import FlareIcon from '@mui/icons-material/Flare';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import StorageIcon from '@mui/icons-material/Storage';
import { BottomNavigationAction, Divider, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useMemo, type ReactNode } from 'react';

export type NavLabelKey = keyof TranslationDictionary['nav'];

export interface NavItemConfig {
    labelKey: NavLabelKey;
    path: string;
    icon: ReactNode;
}

export const CS_NAV_ITEM: NavItemConfig = {
    labelKey: 'cs',
    path: '/cs/mirage/t',
    icon: <FlareIcon />,
};

export const FIXED_NAV_ITEMS: NavItemConfig[] = [
    {
        labelKey: 'training',
        path: '/training/plans',
        icon: <FitnessCenterIcon />,
    },
    {
        labelKey: 'personal',
        path: '/personal',
        icon: <PersonIcon />,
    },
    {
        labelKey: 'settings',
        path: '/settings',
        icon: <SettingsIcon />,
    },
];

export default function SideNav() {
    const router = useRouter();
    const { settings } = useAppSettings();
    const { t } = useI18n();
    const showDbViewer = settings.showDbViewer;
    const showCsTab = settings.showCsTab;

    const NAV_ITEMS = useMemo<NavItemConfig[]>(
        () => [
            FIXED_NAV_ITEMS[0],
            ...(showCsTab ? [CS_NAV_ITEM] : []),
            ...FIXED_NAV_ITEMS.slice(1),
            ...(showDbViewer
                ? [
                      {
                          labelKey: 'db' as const,
                          path: '/dbviewer',
                          icon: <StorageIcon />,
                      },
                  ]
                : []),
        ],
        [showCsTab, showDbViewer],
    );

    const handlePrefetch = (path: string) => {
        if (typeof navigator !== 'undefined' && navigator.onLine) {
            router.prefetch(path);
        }
    };

    return (
        <Stack
            sx={{
                backgroundColor: 'background.paper',
            }}
            direction="row"
        >
            <Divider orientation="vertical" />

            <Stack>
                {NAV_ITEMS.map((item) => (
                    <BottomNavigationAction
                        key={item.path}
                        label={t.nav[item.labelKey]}
                        icon={item.icon}
                        onTouchStart={() => handlePrefetch(item.path)}
                        onMouseEnter={() => handlePrefetch(item.path)}
                        onClick={() => router.push(item.path)}
                    />
                ))}
            </Stack>
        </Stack>
    );
}
