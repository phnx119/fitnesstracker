'use client';

import ExercisePresetPicker from '@/components/ExercisePresetPicker';
import Header from '@/components/Header';
import { dbInstance } from '@/database/db';
import type { ExercisePreset } from '@/lib/exercisePresets';
import { FitnessCenter } from '@mui/icons-material';
import { Box, Button, Card, Stack, TextField, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CreateMachine() {
    const [machineName, setMachineName] = useState('');
    const [selectedPreset, setSelectedPreset] = useState<ExercisePreset | null>(
        null,
    );
    const [presetPickerOpen, setPresetPickerOpen] = useState(false);
    const router = useRouter();

    function handleSelectPreset(preset: ExercisePreset) {
        setSelectedPreset(preset);
        setMachineName(preset.name);
    }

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
            <Header title="Create Machine">
                <Button
                    onClick={createMachine}
                    disabled={!machineName.trim()}
                >
                    Save
                </Button>
            </Header>

            <Stack sx={{ gap: 1.5, flex: 1, overflow: 'auto', p: 2 }}>
                {selectedPreset && (
                    <Card
                        variant="outlined"
                        sx={{ maxWidth: 280, overflow: 'hidden', p: 1 }}
                    >
                        <Box
                            component="img"
                            src={selectedPreset.image}
                            alt={selectedPreset.name}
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
                            Preset: {selectedPreset.name} (
                            {selectedPreset.category})
                        </Typography>
                    </Card>
                )}

                <TextField
                    label="Name"
                    value={machineName}
                    onChange={(e) => setMachineName(e.target.value)}
                />

                <Button
                    type="button"
                    variant="outlined"
                    startIcon={<FitnessCenter />}
                    onClick={() => setPresetPickerOpen(true)}
                >
                    {selectedPreset
                        ? `Preset wechseln (${selectedPreset.name})`
                        : 'Aus Preset wählen'}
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
