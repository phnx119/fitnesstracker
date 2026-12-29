'use client';

import { PlanListSkeleton } from '@/components/Skeletons';
import { dbInstance } from '@/database/db';
import { useI18n } from '@/lib/useI18n';
import { Apps } from '@mui/icons-material';
import { Button, IconButton, Stack, Typography } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import TrainingContainer from '../TrainingContainer';
import PlanCard from './PlanCard';

export default function PlanListPage() {
    const { t } = useI18n();
    const plans = useLiveQuery(() => dbInstance.WorkoutPlan.toArray(), []);
    const router = useRouter();

    return (
        <TrainingContainer
            title={t.plans.title}
            headerButtons={
                <Link href="/training/machines">
                    <IconButton aria-label={t.plans.allExercisesAria}>
                        <Apps />
                    </IconButton>
                </Link>
            }
            showHome
        >
            <Stack sx={{ flex: 1, minHeight: 0, overflow: 'auto', gap: 1 }}>
                {plans === undefined ? (
                    <PlanListSkeleton />
                ) : plans.length === 0 ? (
                    <Typography color="text.secondary" sx={{ p: 2 }}>
                        {t.plans.empty}
                    </Typography>
                ) : (
                    plans.map((item, index) => (
                        <PlanCard
                            key={item.id}
                            plan={item}
                            priority={index < 4}
                        />
                    ))
                )}
            </Stack>
            <Button
                sx={{ flexShrink: 0, mt: 1 }}
                onClick={() => router.push('/training/plans/createPlan')}
            >
                {t.plans.createPlan}
            </Button>
        </TrainingContainer>
    );
}
