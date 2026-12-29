'use client';

import { useI18n } from '@/lib/useI18n';
import { Close, Home } from '@mui/icons-material';
import { Box, Divider, IconButton, Stack, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { PropsWithChildren } from 'react';

export default function Header({
    title,
    showHome = false,
    children,
}: PropsWithChildren<{
    title?: string;
    showHome?: boolean;
}>) {
    const router = useRouter();
    const { t } = useI18n();

    return (
        <Stack
            sx={{
                backgroundColor: 'background.paper',
            }}
        >
            <Stack
                direction="row"
                sx={{
                    gap: 1,
                    p: 1,
                    pl: 2,
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '56px',
                }}
            >
                {title && <Typography variant="h6">{title}</Typography>}

                <Box sx={{ flex: 1 }} />

                {children}

                {showHome ? (
                    <IconButton
                        aria-label={t.common.home}
                        onClick={() => router.push('/home')}
                    >
                        <Home />
                    </IconButton>
                ) : (
                    <IconButton
                        aria-label={t.common.back}
                        onClick={() => router.back()}
                    >
                        <Close />
                    </IconButton>
                )}
            </Stack>

            <Divider />
        </Stack>
    );
}

//mausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmaus
// - has mui divider at the bottom (!may have the same color as background!)
// - showHome displays a button at the far right for the Home routing, otherwise browser back
// - other buttons can be passed as children and will be shown on the right, gap included
// - do not put it into a stack with padding
//mausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmausmaus
