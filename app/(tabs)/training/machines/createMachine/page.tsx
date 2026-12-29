'use client';

import ExercisePresetPicker from '@/components/ExercisePresetPicker';
import Header from '@/components/Header';
import { dbInstance } from '@/database/db';
import {
    getCategoryLabel,
    getPresetName,
    type ExercisePreset,
} from '@/lib/exercisePresets';
import { useI18n } from '@/lib/useI18n';
import { FitnessCenter } from '@mui/icons-material';
import { Box, Button, Card, Stack, TextField, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CreateMachine() {
    const { language, t } = useI18n();
    const [machineName, setMachineName] = useState('');
    const [selectedPreset, setSelectedPreset] = useState<ExercisePreset | null>(
        null,
    );
    const [presetPickerOpen, setPresetPickerOpen] = useState(false);
    const router = useRouter();

    function handleSelectPreset(preset: ExercisePreset) {
        setSelectedPreset(preset);
        setMachineName(getPresetName(preset, language));
    }

    const selectedPresetName = selectedPreset
        ? getPresetName(selectedPreset, language)
        : null;
    const selectedPresetCategory = selectedPreset
        ? getCategoryLabel(selectedPreset.category, language)
        : null;

    async function createMachine() {
        const trimmedName = machineName.trim();
        if (!trimmedName) return;

        await dbInstance.Machine.add({
            name: trimmedName,
            imageBlob: undefined,
            imageUrl: selectedPreset?.image,
            presetId: selectedPreset?.id,
        });

        router.back();
    }

    return (
        <>
            <Header title={t.exercises.createExercise}>
                <Button onClick={createMachine} disabled={!machineName.trim()}>
                    {t.common.save}
                </Button>
            </Header>

            <Stack sx={{ gap: 1.5, flex: 1, overflow: 'auto', p: 2 }}>
                {selectedPreset &&
                    selectedPresetName &&
                    selectedPresetCategory && (
                        <Card
                            variant="outlined"
                            sx={{ maxWidth: 280, overflow: 'hidden', p: 1 }}
                        >
                            <Box
                                component="img"
                                src={selectedPreset.image}
                                alt={selectedPresetName}
                                sx={{
                                    width: '100%',
                                    aspectRatio: '1 / 1',
                                    objectFit: 'cover',
                                    borderRadius: 1,
                                    display: 'block',
                                }}
                            />
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: 'block', mt: 0.75 }}
                            >
                                {t.exercises.presetLabel(
                                    selectedPresetName,
                                    selectedPresetCategory,
                                )}
                            </Typography>
                        </Card>
                    )}

                <TextField
                    label={t.common.name}
                    value={machineName}
                    onChange={(e) => setMachineName(e.target.value)}
                />

                <Button
                    type="button"
                    variant="outlined"
                    startIcon={<FitnessCenter />}
                    onClick={() => setPresetPickerOpen(true)}
                >
                    {selectedPresetName
                        ? t.exercises.changePreset(selectedPresetName)
                        : t.exercises.chooseFromPreset}
                </Button>

                <ExercisePresetPicker
                    open={presetPickerOpen}
                    onClose={() => setPresetPickerOpen(false)}
                    onSelect={handleSelectPreset}
                    selectedPresetId={selectedPreset?.id}
                />
            </Stack>
        </>
    );
}
