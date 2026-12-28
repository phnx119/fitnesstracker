'use client';

import { MachineListSkeleton } from '@/components/Skeletons';
import { dbInstance, Row } from '@/database/db';
import { DashboardCustomize, Settings } from '@mui/icons-material';
import { IconButton, Typography } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import MachineList from '../machines/MachineList';
import TrainingContainer from '../TrainingContainer';

async function getPlanMachines(planId: number): Promise<Row<'Machine'>[]> {
    const planMachines = await dbInstance.PlanMachine.where('planId')
        .equals(planId)
        .toArray();

    if (planMachines.length === 0) {
        return [];
    }

    const machineIds = planMachines.map((pm) => pm.machineId);
    const machines = await dbInstance.Machine.where('id')
        .anyOf(machineIds)
        .toArray();

    const machineMap = new Map(machines.map((m) => [m.id, m]));
    return planMachines
        .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0))
        .map((pm) => machineMap.get(pm.machineId))
        .filter((m): m is Row<'Machine'> => m !== undefined);
}

export default function PlanDetailClient() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const planId = Number(searchParams.get('id'));
    const hasValidId = Number.isFinite(planId) && planId > 0;

    const plan = useLiveQuery(
        async () =>
            hasValidId
                ? ((await dbInstance.WorkoutPlan.get(planId)) ?? null)
                : null,
        [planId, hasValidId],
    );

    const machines = useLiveQuery(
        async () => (hasValidId ? await getPlanMachines(planId) : []),
        [planId, hasValidId],
    );

    function handleMachineClick(machine: Row<'Machine'>) {
        if (!hasValidId) return;
        router.push(`/training/machine?id=${machine.id}&fromPlan=${planId}`);
    }

    return (
        <TrainingContainer
            title={plan?.name ?? ''}
            headerButtons={
                hasValidId ? (
                    <>
                        <Link href={`/training/plan/addMachine?id=${planId}`}>
                            <IconButton>
                                <DashboardCustomize />
                            </IconButton>
                        </Link>

                        <Link href={`/training/plan/settings?id=${planId}`}>
                            <IconButton>
                                <Settings />
                            </IconButton>
                        </Link>
                    </>
                ) : null
            }
        >
            {plan === undefined || machines === undefined ? (
                <MachineListSkeleton />
            ) : plan === null ? (
                <Typography color="text.secondary" sx={{ p: 2 }}>
                    Plan nicht gefunden.
                </Typography>
            ) : machines.length === 0 ? (
                <Typography color="text.secondary" sx={{ p: 2 }}>
                    Noch keine Übungen in diesem Plan.
                </Typography>
            ) : (
                <MachineList machines={machines} onClick={handleMachineClick} />
            )}
        </TrainingContainer>
    );
}
