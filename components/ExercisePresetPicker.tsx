'use client';

import {
    EXERCISE_PRESETS,
    matchesPresetSearch,
    type ExerciseCategory,
    type ExercisePreset,
} from '@/lib/exercisePresets';
import { CheckCircle, Close } from '@mui/icons-material';
import {
    Box,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    ImageList,
    ImageListItem,
    ImageListItemBar,
    Stack,
    Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';
import ExerciseSearchBar from './ExerciseSearchBar';

export interface ExercisePresetPickerProps {
    open: boolean;
    onClose: () => void;
    onSelect: (preset: ExercisePreset) => void;
    selectedPresetId?: string;
    showPreserveNotice?: boolean;
}

export default function ExercisePresetPicker({
    open,
    onClose,
    onSelect,
    selectedPresetId,
    showPreserveNotice = false,
}: ExercisePresetPickerProps) {
    const [query, setQuery] = useState('');
    const [selectedCategory, setSelectedCategory] =
        useState<ExerciseCategory | null>(null);

    const filteredPresets = useMemo(
        () =>
            EXERCISE_PRESETS.filter((preset) => {
                if (selectedCategory && preset.category !== selectedCategory) {
                    return false;
                }
                return matchesPresetSearch(preset, query);
            }),
        [query, selectedCategory],
    );

    function handleSelect(preset: ExercisePreset) {
        onSelect(preset);
        onClose();
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            scroll="paper"
            aria-labelledby="exercise-preset-dialog-title"
        >
            <DialogTitle
                id="exercise-preset-dialog-title"
                sx={{ pb: 1, pr: 1.5 }}
            >
                <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
                    <Typography variant="h6" component="span">
                        Preset auswählen
                    </Typography>
                    <Box sx={{ flex: 1 }} />
                    <IconButton
                        type="button"
                        aria-label="Dialog schließen"
                        onClick={onClose}
                    >
                        <Close />
                    </IconButton>
                </Stack>
                {showPreserveNotice && (
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mt: 0.5 }}
                    >
                        Ändert nur Name und Bild – alle bisherigen
                        Trainingsdaten bleiben erhalten.
                    </Typography>
                )}
            </DialogTitle>

            <Box sx={{ px: 2, pb: 1.5 }}>
                <ExerciseSearchBar
                    query={query}
                    onQueryChange={setQuery}
                    placeholder="Preset suchen..."
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                />
            </Box>

            <DialogContent dividers sx={{ p: 1.5 }}>
                {filteredPresets.length === 0 ? (
                    <Typography
                        color="text.secondary"
                        sx={{ py: 4, textAlign: 'center' }}
                    >
                        Keine Presets für „{query.trim()}“ gefunden.
                    </Typography>
                ) : (
                    <ImageList
                        cols={2}
                        gap={8}
                        sx={{ overflow: 'visible', m: 0 }}
                    >
                        {filteredPresets.map((preset) => {
                            const isSelected = preset.id === selectedPresetId;
                            return (
                                <Stack
                                    key={preset.id}
                                    sx={{ aspectRatio: 1 }}
                                >
                                    <ImageListItem
                                        component="button"
                                        type="button"
                                        onClick={() => handleSelect(preset)}
                                        aria-pressed={isSelected}
                                        sx={{
                                            p: 0,
                                            border: isSelected
                                                ? '2px solid'
                                                : '1px solid',
                                            borderColor: isSelected
                                                ? 'primary.main'
                                                : 'divider',
                                            background: 'none',
                                            cursor: 'pointer',
                                            borderRadius: 3,
                                            overflow: 'hidden',
                                            position: 'relative',
                                            width: '100%',
                                            height: '100%',
                                            textAlign: 'left',
                                            '&:focus-visible': {
                                                outline: '2px solid',
                                                outlineColor: 'primary.main',
                                                outlineOffset: 2,
                                            },
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src={preset.image}
                                            alt={preset.name}
                                            loading="lazy"
                                            decoding="async"
                                            sx={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                display: 'block',
                                            }}
                                        />

                                        {isSelected && (
                                            <Box
                                                sx={{
                                                    position: 'absolute',
                                                    top: 8,
                                                    right: 8,
                                                    bgcolor:
                                                        'background.paper',
                                                    borderRadius: '50%',
                                                    display: 'flex',
                                                    p: 0.25,
                                                }}
                                            >
                                                <CheckCircle
                                                    color="primary"
                                                    fontSize="small"
                                                />
                                            </Box>
                                        )}

                                        <ImageListItemBar
                                            title={preset.name}
                                            subtitle={preset.category}
                                        />
                                    </ImageListItem>
                                </Stack>
                            );
                        })}
                    </ImageList>
                )}
            </DialogContent>
        </Dialog>
    );
}
