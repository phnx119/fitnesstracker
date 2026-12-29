'use client';

import { BlobImage } from '@/components/BlobImage';
import { Row } from '@/database/db';
import { useI18n } from '@/lib/useI18n';
import { Box, Card, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import React from 'react';

const PlanCard = React.memo(function PlanCard({
    plan,
    priority = false,
}: {
    plan: Row<'WorkoutPlan'>;
    priority?: boolean;
}) {
    const { formatDate } = useI18n();

    return (
        <Link href={`/training/plan?id=${plan.id}`}>
            <Card>
                <Stack
                    direction="row"
                    sx={{
                        alignItems: 'center',
                        p: 1,
                        gap: 2,
                        flex: 1,
                    }}
                >
                    <Stack sx={{ aspectRatio: 1, height: 80, minWidth: 80 }}>
                        <BlobImage
                            blob={plan.imageBlob}
                            cacheKey={`plan-${plan.id}`}
                            priority={priority}
                        />
                    </Stack>
                    <Typography sx={{ fontWeight: 500 }}>
                        {plan.name}
                    </Typography>

                    <Box sx={{ flex: 1 }} />

                    {plan.lastUsed ? (
                        <Typography>{formatDate(plan.lastUsed)}</Typography>
                    ) : null}
                </Stack>
            </Card>
        </Link>
    );
});

export default PlanCard;
