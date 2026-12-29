'use client';

import { LastUsedPlansSkeleton } from '@/components/Skeletons';
import { dbInstance } from '@/database/db';
import {
    getCachedFavPlanCount,
    setCachedFavPlanCount,
} from '@/lib/settingsCache';
import { useI18n } from '@/lib/useI18n';
import { Box, Card, Stack, Typography } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import HomeWidgetCard from './HomeWidgetCard';

export default function LastUsedPlans() {
    const { t, formatDate } = useI18n();
    const [skeletonCount] = useState(() => getCachedFavPlanCount());

    const lastPlans = useLiveQuery(async () => {
        const plans = await dbInstance.WorkoutPlan.filter((plan) =>
            Boolean(plan.favorite),
        ).toArray();
        return plans
            .sort((a, b) => (a.lastUsed ?? 0) - (b.lastUsed ?? 0))
            .map((plan) => ({
                id: plan.id,
                name: plan.name,
                lastUsed: plan.lastUsed,
            }));
    }, []);

    useEffect(() => {
        if (lastPlans !== undefined) {
            setCachedFavPlanCount(lastPlans.length);
        }
    }, [lastPlans]);

    return (
        <HomeWidgetCard title={t.home.lastUsedPlans}>
            {lastPlans === undefined ? (
                <LastUsedPlansSkeleton count={skeletonCount} />
            ) : lastPlans.length === 0 ? (
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ px: 2, pb: 1 }}
                >
                    {t.home.noFavoritePlans}
                </Typography>
            ) : (
                lastPlans.map((plan) => (
                    <Link href={`/training/plan?id=${plan.id}`} key={plan.id}>
                        <Stack>
                            <Card sx={{ p: 1, px: 2 }}>
                                <Stack direction="row">
                                    <Typography>{plan.name}</Typography>
                                    <Box sx={{ flex: 1 }} />
                                    {plan.lastUsed ? (
                                        <Typography>
                                            {formatDate(plan.lastUsed)}
                                        </Typography>
                                    ) : null}
                                </Stack>
                            </Card>
                        </Stack>
                    </Link>
                ))
            )}
        </HomeWidgetCard>
    );
}
