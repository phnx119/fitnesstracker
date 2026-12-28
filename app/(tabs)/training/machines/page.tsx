'use client';

import { MachineListSkeleton } from '@/components/Skeletons';
import { dbInstance, Row } from '@/database/db';
import { Button, Stack, Typography } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import TrainingContainer from '../TrainingContainer';
import MachineList from './MachineList';

export default function AllMachinesPage() {
    const router = useRouter();
    const allMachines = useLiveQuery(() => dbInstance.Machine.toArray(), []);

    const handleMachineClick = useCallback(
        (machine: Row<'Machine'>) => {
            router.push(`/training/machine?id=${machine.id}`);
        },
        [router],
    );

    return (
        <TrainingContainer title="All" headerButtons={null}>
            <Stack sx={{ flex: 1, minHeight: 0, overflow: 'auto', gap: 1 }}>
                {allMachines === undefined ? (
                    <MachineListSkeleton />
                ) : allMachines.length === 0 ? (
                    <Typography color="text.secondary" sx={{ p: 2 }}>
                        Noch keine Übungen erstellt.
                    </Typography>
                ) : (
                    <MachineList
                        machines={allMachines}
                        onClick={handleMachineClick}
                    />
                )}
            </Stack>
            <Button
                sx={{ flexShrink: 0, mt: 1 }}
                onClick={() => router.push('/training/machines/createMachine')}
            >
                Create Machine
            </Button>
        </TrainingContainer>
    );
}
