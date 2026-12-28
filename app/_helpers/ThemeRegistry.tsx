'use client';

import NavigationProgress from '@/components/NavigationProgress';
import OrientationLock from '@/components/OrientationLock';
import { useAppSettings } from '@/lib/settingsCache';
import { createAppTheme } from '@/theme';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { PropsWithChildren, Suspense, useEffect, useMemo } from 'react';

export default function ThemeRegistry({ children }: PropsWithChildren) {
    useEffect(() => {
        if (
            process.env.NODE_ENV === 'development' &&
            typeof window !== 'undefined' &&
            'serviceWorker' in navigator
        ) {
            navigator.serviceWorker.getRegistrations().then((registrations) => {
                for (const registration of registrations) {
                    registration.unregister();
                }
            });
        }
    }, []);

    const { settings } = useAppSettings();
    const activeThemeKey = settings.theme || 'defaultMui';

    const theme = useMemo(
        () => createAppTheme(activeThemeKey),
        [activeThemeKey],
    );

    return (
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <OrientationLock />
                <Suspense fallback={null}>
                    <NavigationProgress />
                </Suspense>
                {children}
            </ThemeProvider>
        </AppRouterCacheProvider>
    );
}
