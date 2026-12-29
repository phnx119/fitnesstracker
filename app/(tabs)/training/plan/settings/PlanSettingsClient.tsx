'use client';

import ImagePicker from '@/components/ImagePicker';
import { FormSettingsSkeleton } from '@/components/Skeletons';
import { dbInstance, Row } from '@/database/db';
import { setCachedFavPlanCount } from '@/lib/settingsCache';
import { useI18n } from '@/lib/useI18n';
import {
    debounce,
    FormControlLabel,
    Stack,
    Switch,
    TextField,
    Typography,
} from '@mui/material';
import { useSearchParams } from 'next/navigation';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import TrainingContainer from '../../TrainingContainer';

export default function PlanSettingsClient() {
    const { t } = useI18n();
    const searchParams = useSearchParams();
    const planId = Number(searchParams.get('id'));
    const hasValidId = Number.isFinite(planId) && planId > 0;

    const [plan, setPlan] = useState<Row<'WorkoutPlan'> | null | undefined>(
        hasValidId ? undefined : null,
    );

    useEffect(() => {
        if (!hasValidId) return;
        let cancelled = false;
        dbInstance.WorkoutPlan.get(planId).then((fetchedPlan) => {
            if (!cancelled) {
                setPlan(fetchedPlan ?? null);
            }
        });
        return () => {
            cancelled = true;
        };
    }, [planId, hasValidId]);

    const debouncedSave = useMemo(
        () =>
            debounce((value: string) => {
                if (hasValidId) {
                    dbInstance.WorkoutPlan.update(planId, { name: value });
                }
            }, 300),
        [planId, hasValidId],
    );

    useEffect(() => () => debouncedSave.clear(), [debouncedSave]);

    const handleFavoriteToggle = async (e: ChangeEvent<HTMLInputElement>) => {
        if (!hasValidId) return;
        const favorite = e.target.checked;
        setPlan((prev) => (prev ? { ...prev, favorite } : prev));
        await dbInstance.WorkoutPlan.update(planId, { favorite });
        const favCount = await dbInstance.WorkoutPlan.filter((p) =>
            Boolean(p.favorite),
        ).count();
        setCachedFavPlanCount(favCount);
    };

    return (
        <TrainingContainer title={t.plans.editPlan}>
            {plan === undefined ? (
                <FormSettingsSkeleton showSwitch />
            ) : plan === null ? (
                <Typography color="text.secondary" sx={{ p: 2 }}>
                    {t.plans.notFound}
                </Typography>
            ) : (
                <Stack sx={{ gap: 1, flex: 1 }}>
                    <ImagePicker tableName="WorkoutPlan" dbRowId={planId} />
                    <TextField
                        key={plan.id}
                        label={t.common.name}
                        defaultValue={plan.name}
                        onChange={(e) => debouncedSave(e.target.value)}
                    />
                    <FormControlLabel
                        control={
                            <Switch
                                checked={Boolean(plan.favorite)}
                                onChange={handleFavoriteToggle}
                            />
                        }
                        label={t.plans.showInLastUsed}
                    />
                </Stack>
            )}
        </TrainingContainer>
    );
}
