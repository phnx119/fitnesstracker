import { CircularProgress, Stack, Typography } from '@mui/material';

export default function GlobalLoading() {
    return (
        <Stack
            role="status"
            aria-live="polite"
            sx={{
                flex: 1,
                minHeight: 0,
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
                bgcolor: 'background.default',
            }}
        >
            <CircularProgress size={32} />
            <Typography variant="caption" color="text.secondary">
                Loading...
            </Typography>
        </Stack>
    );
}
