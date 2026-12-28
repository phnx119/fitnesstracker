'use client';

import ImagePicker from '@/components/ImagePicker';
import { FormSettingsSkeleton } from '@/components/Skeletons';
import { dbInstance, Row } from '@/database/db';
import { debounce, Stack, TextField, Typography } from '@mui/material';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import TrainingContainer from '../../TrainingContainer';

export default function MachineSettingsClient() {
    const searchParams = useSearchParams();
    const machineId = Number(searchParams.get('id'));
    const hasValidId = Number.isFinite(machineId) && machineId > 0;

    const [machine, setMachine] = useState<Row<'Machine'> | null | undefined>(
        hasValidId ? undefined : null,
    );

    useEffect(() => {
        if (!hasValidId) return;
        let cancelled = false;
        dbInstance.Machine.get(machineId).then((fetchedMachine) => {
            if (!cancelled) {
                setMachine(fetchedMachine ?? null);
            }
        });
        return () => {
            cancelled = true;
        };
    }, [machineId, hasValidId]);

    const debouncedSave = useMemo(
        () =>
            debounce((value: string) => {
                if (hasValidId) {
                    dbInstance.Machine.update(machineId, {
                        name: value,
                    });
                }
            }, 300),
        [machineId, hasValidId],
    );

    useEffect(() => () => debouncedSave.clear(), [debouncedSave]);

    return (
        <TrainingContainer title="Edit Machine">
            {machine === undefined ? (
                <FormSettingsSkeleton />
            ) : machine === null ? (
                <Typography color="text.secondary" sx={{ p: 2 }}>
                    Übung nicht gefunden.
                </Typography>
            ) : (
                <Stack sx={{ gap: 1, flex: 1 }}>
                    <ImagePicker tableName="Machine" dbRowId={machineId} />
                    <TextField
                        key={machine.id}
                        label="Name"
                        defaultValue={machine.name}
                        onChange={(e) => debouncedSave(e.target.value)}
                    />
                </Stack>
            )}
        </TrainingContainer>
    );
}
