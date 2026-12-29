'use client';

import { useAppSettings } from '@/lib/settingsCache';
import { useI18n } from '@/lib/useI18n';
import StorageIcon from '@mui/icons-material/Storage';
import {
    BottomNavigation,
    BottomNavigationAction,
    Divider,
    Stack,
} from '@mui/material';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { CS_NAV_ITEM, FIXED_NAV_ITEMS, type NavItemConfig } from './SideNav';

export default function BottomNav() {
    const router = useRouter();
    const pathname = usePathname();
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

    const activeIndex = useMemo(() => {
        const index = NAV_ITEMS.findIndex((item) =>
            pathname.startsWith(item.path),
        );
        return index !== -1 ? index : 1;
    }, [pathname, NAV_ITEMS]);

    function handleNavigation(_event: React.SyntheticEvent, newValue: number) {
        const targetPath = NAV_ITEMS[newValue]?.path;
        if (targetPath && targetPath !== pathname) {
            router.push(targetPath);
        }
    }

    function handlePrefetch(path: string) {
        if (typeof navigator !== 'undefined' && navigator.onLine) {
            router.prefetch(path);
        }
    }

    return (
        <Stack
            sx={{
                paddingBottom: 'env(safe-area-inset-bottom, 0px)',
                backgroundColor: 'background.paper',
            }}
        >
            <Divider />
            <BottomNavigation
                value={activeIndex}
                onChange={handleNavigation}
                showLabels
                sx={{ backgroundColor: 'background.paper' }}
            >
                {NAV_ITEMS.map((item) => (
                    <BottomNavigationAction
                        key={item.path}
                        label={t.nav[item.labelKey]}
                        icon={item.icon}
                        onTouchStart={() => handlePrefetch(item.path)}
                        onMouseEnter={() => handlePrefetch(item.path)}
                    />
                ))}
            </BottomNavigation>
        </Stack>
    );
}
