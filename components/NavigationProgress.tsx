'use client';

import { useI18n } from '@/lib/useI18n';
import { Box } from '@mui/material';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function NavigationProgress() {
    const { t } = useI18n();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const routeKey = `${pathname}?${searchParams.toString()}`;

    const [visible, setVisible] = useState(false);
    const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const prevRouteRef = useRef(routeKey);

    useEffect(() => {
        if (prevRouteRef.current !== routeKey) {
            prevRouteRef.current = routeKey;
            if (showTimerRef.current) {
                clearTimeout(showTimerRef.current);
                showTimerRef.current = null;
            }
            if (safetyTimerRef.current) {
                clearTimeout(safetyTimerRef.current);
                safetyTimerRef.current = null;
            }
            // Hide on next animation frame to avoid synchronous setState inside effect
            const rafId = requestAnimationFrame(() => setVisible(false));
            return () => cancelAnimationFrame(rafId);
        }
    }, [routeKey]);

    useEffect(() => {
        function handleClick(event: MouseEvent) {
            if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const target = event.target as Element | null;
            const anchor = target?.closest('a');
            if (
                !anchor ||
                anchor.target === '_blank' ||
                anchor.hasAttribute('download')
            ) {
                return;
            }

            const href = anchor.getAttribute('href');
            if (
                !href ||
                href.startsWith('#') ||
                href.startsWith('mailto:') ||
                href.startsWith('tel:')
            ) {
                return;
            }

            let targetUrl: URL;
            try {
                targetUrl = new URL(anchor.href, window.location.href);
            } catch {
                return;
            }

            if (targetUrl.origin !== window.location.origin) return;

            const currentUrl = new URL(window.location.href);
            if (
                targetUrl.pathname === currentUrl.pathname &&
                targetUrl.search === currentUrl.search
            ) {
                return;
            }

            if (showTimerRef.current) clearTimeout(showTimerRef.current);
            if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);

            showTimerRef.current = setTimeout(() => {
                setVisible(true);
            }, 80);

            safetyTimerRef.current = setTimeout(() => {
                setVisible(false);
            }, 6000);
        }

        document.addEventListener('click', handleClick, true);
        return () => {
            document.removeEventListener('click', handleClick, true);
            if (showTimerRef.current) clearTimeout(showTimerRef.current);
            if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
        };
    }, []);

    if (!visible) return null;

    return (
        <Box
            role="progressbar"
            aria-label={t.common.loadingPage}
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                zIndex: 2000,
                pointerEvents: 'none',
                overflow: 'hidden',
                bgcolor: 'transparent',
            }}
        >
            <Box
                className="ft-nav-progress-bar"
                sx={{
                    height: '100%',
                    width: '40%',
                    bgcolor: 'primary.main',
                    borderRadius: 2,
                }}
            />
        </Box>
    );
}
