'use client';

import { invalidateBlobUrl } from '@/components/BlobImage';
import ExercisePresetPicker from '@/components/ExercisePresetPicker';
import ImagePicker from '@/components/ImagePicker';
import { FormSettingsSkeleton } from '@/components/Skeletons';
import { dbInstance, Row } from '@/database/db';
import {
    getExercisePresetById,
    type ExercisePreset,
} from '@/lib/exercisePresets';
import { FitnessCenter } from '@mui/icons-material';
import { Button, debounce, Stack, TextField, Typography } from '@mui/material';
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
    const [name, setName] = useState('');
    const [presetPickerOpen, setPresetPickerOpen] = useState(false);
    const [presetRevision, setPresetRevision] = useState(0);

    useEffect(() => {
        if (!hasValidId) return;
        let cancelled = false;
        dbInstance.Machine.get(machineId).then((fetchedMachine) => {
            if (!cancelled) {
                setMachine(fetchedMachine ?? null);
                setName(fetchedMachine?.name ?? '');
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

    function handleNameChange(value: string) {
        setName(value);
        debouncedSave(value);
    }

    async function handleSelectPreset(preset: ExercisePreset) {
        if (!hasValidId) return;

        debouncedSave.clear();
        invalidateBlobUrl(`machine-${machineId}`);

        await dbInstance.Machine.update(machineId, {
            name: preset.name,
            imageUrl: preset.image,
            presetId: preset.id,
            imageBlob: undefined,
        });

        setName(preset.name);
        setPresetRevision((rev) => rev + 1);
        setMachine((prev) =>
            prev
                ? {
                      ...prev,
                      name: preset.name,
                      imageUrl: preset.image,
                      presetId: preset.id,
                      imageBlob: undefined,
                  }
                : prev,
        );
    }

    const activePreset = getExercisePresetById(machine?.presetId);

    return (
        <TrainingContainer title="Edit Machine">
            {machine === undefined ? (
                <FormSettingsSkeleton />
            ) : machine === null ? (
                <Typography color="text.secondary" sx={{ p: 2 }}>
                    Übung nicht gefunden.
                </Typography>
            ) : (
                <Stack sx={{ gap: 1.5, flex: 1 }}>
                    <ImagePicker
                        key={`${machineId}-${presetRevision}`}
                        tableName="Machine"
                        dbRowId={machineId}
                    />

                    <TextField
                        label="Name"
                        value={name}
                        onChange={(e) => handleNameChange(e.target.value)}
                    />

                    <Stack sx={{ gap: 0.5 }}>
                        <Button
                            type="button"
                            variant="outlined"
                            startIcon={<FitnessCenter />}
                            onClick={() => setPresetPickerOpen(true)}
                        >
                            {activePreset
                                ? `Preset ändern (${activePreset.name})`
                                : 'Preset auswählen'}
                        </Button>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ px: 0.5 }}
                        >
                            Übernimmt Name und Bild aus einem Preset – bisherige
                            Trainingsdaten bleiben unverändert.
                        </Typography>
                    </Stack>

                    <ExercisePresetPicker
                        open={presetPickerOpen}
                        onClose={() => setPresetPickerOpen(false)}
                        onSelect={handleSelectPreset}
                        selectedPresetId={machine.presetId}
                        showPreserveNotice
                    />
                </Stack>
            )}
        </TrainingContainer>
    );
}
