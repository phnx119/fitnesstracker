'use client';

import { useAppSettings } from '@/lib/settingsCache';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import FlareIcon from '@mui/icons-material/Flare';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import StorageIcon from '@mui/icons-material/Storage';
import { BottomNavigationAction, Divider, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';

export const FIXED_NAV_ITEMS = [
    {
        label: 'Training',
        path: '/training/plans',
        icon: <FitnessCenterIcon />,
    },
    {
        label: 'CS',
        path: '/cs/mirage/t',
        icon: <FlareIcon />,
    },
    {
        label: 'Personal',
        path: '/personal',
        icon: <PersonIcon />,
    },
    {
        label: 'Settings',
        path: '/settings',
        icon: <SettingsIcon />,
    },
];

export default function SideNav() {
    const router = useRouter();
    const { settings } = useAppSettings();
    const showDbViewer = settings.showDbViewer;

    const NAV_ITEMS = useMemo(
        () => [
            ...FIXED_NAV_ITEMS,
            ...(showDbViewer
                ? [{ label: 'DB', path: '/dbviewer', icon: <StorageIcon /> }]
                : []),
        ],
        [showDbViewer],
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
                        label={item.label}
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
