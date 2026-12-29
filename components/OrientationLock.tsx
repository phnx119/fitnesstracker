'use client';

import { useI18n } from '@/lib/useI18n';
import ScreenRotationIcon from '@mui/icons-material/ScreenRotation';
import { Box, Typography } from '@mui/material';
import { useEffect, useState } from 'react';

type LockableScreenOrientation = ScreenOrientation & {
    lock?: (orientation: 'portrait' | 'portrait-primary') => Promise<void>;
};

function isMobilePhone(): boolean {
    if (typeof window === 'undefined') return false;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const shortestSide = Math.min(window.screen.width, window.screen.height);
    return isCoarsePointer && shortestSide < 600;
}

function isLandscapeDevice(): boolean {
    if (typeof window === 'undefined') return false;

    const orientationType = window.screen.orientation?.type;
    if (orientationType) {
        return orientationType.startsWith('landscape');
    }

    const legacyOrientation = (window as Window & { orientation?: number })
        .orientation;
    if (typeof legacyOrientation === 'number') {
        return Math.abs(legacyOrientation) === 90;
    }

    return window.matchMedia('(orientation: landscape)').matches;
}

export default function OrientationLock() {
    const { t } = useI18n();
    const [showRotateOverlay, setShowRotateOverlay] = useState(false);

    useEffect(() => {
        const tryLockPortrait = () => {
            if (!isMobilePhone()) return;
            const orientation = window.screen.orientation as
                LockableScreenOrientation | undefined;
            if (typeof orientation?.lock === 'function') {
                orientation.lock('portrait').catch(() => {
                    // Not supported (e.g. iOS Safari) or blocked outside standalone/fullscreen
                });
            }
        };

        const updateOverlay = () => {
            setShowRotateOverlay(isMobilePhone() && isLandscapeDevice());
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                tryLockPortrait();
                updateOverlay();
            }
        };

        tryLockPortrait();
        updateOverlay();

        const orientation = window.screen.orientation;
        orientation?.addEventListener?.('change', updateOverlay);
        window.addEventListener('orientationchange', updateOverlay);
        window.addEventListener('resize', updateOverlay);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            orientation?.removeEventListener?.('change', updateOverlay);
            window.removeEventListener('orientationchange', updateOverlay);
            window.removeEventListener('resize', updateOverlay);
            document.removeEventListener(
                'visibilitychange',
                handleVisibilityChange,
            );
        };
    }, []);

    if (!showRotateOverlay) return null;

    return (
        <Box
            role="alert"
            aria-live="assertive"
            sx={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                p: 3,
                textAlign: 'center',
                bgcolor: 'background.default',
                color: 'text.primary',
            }}
        >
            <ScreenRotationIcon sx={{ fontSize: 48, color: 'primary.main' }} />
            <Typography variant="h6" component="p">
                {t.orientation.rotateToPortrait}
            </Typography>
        </Box>
    );
}
