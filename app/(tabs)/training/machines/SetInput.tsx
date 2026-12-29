'use client';

import NumberField from '@/components/NumberField';
import { dbInstance } from '@/database/db';
import { useI18n } from '@/lib/useI18n';
import { Stack } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useRef, useState } from 'react';

export default function SetInput({ setId }: { setId: number }) {
    const { t } = useI18n();
    const setData = useLiveQuery(
        () => dbInstance.SetRecord.get(setId),
        [setId],
    );
    const [localReps, setLocalReps] = useState<number | null>(null);
    const [localWeight, setLocalWeight] = useState<number | null>(null);

    const weightDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
    const repsDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
    const pendingWeightRef = useRef<number | null>(null);
    const pendingRepsRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            const updates: { weight?: number; reps?: number } = {};
            if (weightDebounce.current) {
                clearTimeout(weightDebounce.current);
                weightDebounce.current = null;
                if (pendingWeightRef.current !== null) {
                    updates.weight = pendingWeightRef.current;
                    pendingWeightRef.current = null;
                }
            }
            if (repsDebounce.current) {
                clearTimeout(repsDebounce.current);
                repsDebounce.current = null;
                if (pendingRepsRef.current !== null) {
                    updates.reps = pendingRepsRef.current;
                    pendingRepsRef.current = null;
                }
            }
            if (updates.weight !== undefined || updates.reps !== undefined) {
                dbInstance.SetRecord.update(setId, updates).catch(() => {});
            }
        };
    }, [setId]);

    const reps = localReps !== null ? localReps : (setData?.reps ?? 12);
    const weight = localWeight !== null ? localWeight : (setData?.weight ?? 0);

    function updateWeight(newValue: number | null) {
        if (newValue === null || newValue === undefined) {
            return;
        }
        setLocalWeight(newValue);
        pendingWeightRef.current = newValue;
        if (weightDebounce.current) clearTimeout(weightDebounce.current);
        weightDebounce.current = setTimeout(async () => {
            const valueToSave = pendingWeightRef.current;
            weightDebounce.current = null;
            pendingWeightRef.current = null;
            if (valueToSave !== null) {
                await dbInstance.SetRecord.update(setId, {
                    weight: valueToSave,
                });
            }
            setLocalWeight(null);
        }, 300);
    }

    function updateReps(newValue: number | null) {
        if (newValue === null || newValue === undefined) {
            return;
        }
        setLocalReps(newValue);
        pendingRepsRef.current = newValue;
        if (repsDebounce.current) clearTimeout(repsDebounce.current);
        repsDebounce.current = setTimeout(async () => {
            const valueToSave = pendingRepsRef.current;
            repsDebounce.current = null;
            pendingRepsRef.current = null;
            if (valueToSave !== null) {
                await dbInstance.SetRecord.update(setId, {
                    reps: valueToSave,
                });
            }
            setLocalReps(null);
        }, 300);
    }

    return (
        <Stack direction="row" sx={{ gap: 2 }}>
            <NumberField
                label={t.exercises.reps}
                value={reps}
                onValueChange={(e) => updateReps(e)}
                showButtons
            />
            <NumberField
                label={t.exercises.weight}
                value={weight}
                onValueChange={(e) => updateWeight(e)}
                showButtons
            />
        </Stack>
    );
}
