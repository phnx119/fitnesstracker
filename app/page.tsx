'use client';

import GlobalLoading from '@/app/loading';
import { dbInstance } from '@/database/db';
import { getCachedSettings } from '@/lib/settingsCache';
import { useLiveQuery } from 'dexie-react-hooks';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const ALL_APP_ROUTES = [
    '/home',
    '/training/plans',
    '/training/plan',
    '/training/plan/addMachine',
    '/training/plan/settings',
    '/training/plans/createPlan',
    '/training/machines',
    '/training/machine',
    '/training/machine/settings',
    '/training/machines/createMachine',
    '/settings',
];

function normalizeLandingPage(raw?: string): string {
    if (!raw || raw === '/training') return '/training/plans';
    return raw;
}

export default function Home() {
    const router = useRouter();
    const hasRedirected = useRef(false);

    useEffect(() => {
        const prefetchRoutes = () => {
            if (!navigator.onLine) return;
            for (const route of ALL_APP_ROUTES) {
                router.prefetch(route);
            }
        };

        if (typeof window.requestIdleCallback === 'function') {
            const id = window.requestIdleCallback(prefetchRoutes, {
                timeout: 3000,
            });
            return () => window.cancelIdleCallback(id);
        } else {
            const timer = setTimeout(prefetchRoutes, 1000);
            return () => clearTimeout(timer);
        }
    }, [router]);

    useEffect(() => {
        const cachedLanding = getCachedSettings().landingPage;
        if (cachedLanding && !hasRedirected.current) {
            hasRedirected.current = true;
            router.replace(normalizeLandingPage(cachedLanding));
        }
    }, [router]);

    const settings = useLiveQuery(
        async () => (await dbInstance.Settings.get(1)) ?? null,
        [],
    );

    useEffect(() => {
        if (settings !== undefined && !hasRedirected.current) {
            hasRedirected.current = true;
            router.replace(normalizeLandingPage(settings?.landingPage));
        }
    }, [settings, router]);

    return <GlobalLoading />;
}
