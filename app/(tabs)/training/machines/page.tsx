'use client';

import ExerciseSearchBar from '@/components/ExerciseSearchBar';
import { MachineListSkeleton } from '@/components/Skeletons';
import { dbInstance, Row } from '@/database/db';
import {
    getExercisePresetById,
    matchesMachineSearch,
    type ExerciseCategory,
} from '@/lib/exercisePresets';
import { useI18n } from '@/lib/useI18n';
import { Button, Stack, Typography } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import { useRouter } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import TrainingContainer from '../TrainingContainer';
import MachineList from './MachineList';

export default function AllMachinesPage() {
    const { t } = useI18n();
    const router = useRouter();
    const allMachines = useLiveQuery(() => dbInstance.Machine.toArray(), []);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] =
        useState<ExerciseCategory | null>(null);

    const filteredMachines = useMemo(() => {
        if (!allMachines) return undefined;
        return allMachines.filter((machine) => {
            if (selectedCategory) {
                const preset = getExercisePresetById(machine.presetId);
                if (!preset || preset.category !== selectedCategory) {
                    return false;
                }
            }
            return matchesMachineSearch(machine, searchQuery);
        });
    }, [allMachines, searchQuery, selectedCategory]);

    const handleMachineClick = useCallback(
        (machine: Row<'Machine'>) => {
            router.push(`/training/machine?id=${machine.id}`);
        },
        [router],
    );

    return (
        <TrainingContainer title={t.exercises.allTitle} headerButtons={null}>
            <Stack sx={{ flexShrink: 0, mb: 1 }}>
                <ExerciseSearchBar
                    query={searchQuery}
                    onQueryChange={setSearchQuery}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                />
            </Stack>

            <Stack sx={{ flex: 1, minHeight: 0, overflow: 'auto', gap: 1 }}>
                {filteredMachines === undefined ? (
                    <MachineListSkeleton />
                ) : allMachines?.length === 0 ? (
                    <Typography color="text.secondary" sx={{ p: 2 }}>
                        {t.exercises.empty}
                    </Typography>
                ) : filteredMachines.length === 0 ? (
                    <Typography color="text.secondary" sx={{ p: 2 }}>
                        {t.exercises.noneFound}
                    </Typography>
                ) : (
                    <MachineList
                        machines={filteredMachines}
                        onClick={handleMachineClick}
                    />
                )}
            </Stack>
            <Button
                sx={{ flexShrink: 0, mt: 1 }}
                onClick={() => router.push('/training/machines/createMachine')}
            >
                {t.exercises.createExercise}
            </Button>
        </TrainingContainer>
    );
}
