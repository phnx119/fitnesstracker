'use client';

import Header from '@/components/Header';
import { MachineListSkeleton } from '@/components/Skeletons';
import { dbInstance, Row } from '@/database/db';
import { Stack, Typography } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import { useSearchParams } from 'next/navigation';
import MachineList from '../../machines/MachineList';

export default function AddMachineClient() {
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

    const machines = useLiveQuery(() => dbInstance.Machine.toArray(), []);
    const selectedPlanMachines = useLiveQuery(
        async () =>
            hasValidId
                ? await dbInstance.PlanMachine.where('planId')
                      .equals(planId)
                      .toArray()
                : [],
        [planId, hasValidId],
    );

    const selectedMachineIds =
        selectedPlanMachines?.map((item) => item.machineId) ?? [];

    async function handleSelect(machine: Row<'Machine'>) {
        if (!plan) {
            return;
        }

        const existing = await dbInstance.PlanMachine.where('planId')
            .equals(plan.id)
            .and((pm) => pm.machineId === machine.id)
            .first();

        if (existing) {
            await dbInstance.PlanMachine.delete(existing.id);
        } else {
            await dbInstance.PlanMachine.add({
                planId: plan.id,
                machineId: machine.id,
                orderIndex: selectedMachineIds.length + 1,
            });
        }
    }

    return (
        <>
            <Header
                title={
                    plan
                        ? `Select Machines for ${plan.name}`
                        : 'Select Machines'
                }
            />
            <Stack sx={{ p: 1, flex: 1, minHeight: 0, overflow: 'auto' }}>
                {plan === undefined ||
                machines === undefined ||
                selectedPlanMachines === undefined ? (
                    <MachineListSkeleton />
                ) : plan === null ? (
                    <Typography color="text.secondary" sx={{ p: 2 }}>
                        Plan nicht gefunden.
                    </Typography>
                ) : (
                    <MachineList
                        machines={machines}
                        onClick={handleSelect}
                        selectedIds={selectedMachineIds}
                    />
                )}
            </Stack>
        </>
    );
}
