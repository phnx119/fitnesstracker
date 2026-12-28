import Header from '@/components/Header';
import { MachineListSkeleton } from '@/components/Skeletons';
import { Stack } from '@mui/material';
import { Suspense } from 'react';
import AddMachineClient from './AddMachineClient';

export default function AddMachinePage() {
    return (
        <Suspense
            fallback={
                <>
                    <Header title="Select Machines" />
                    <Stack
                        sx={{ p: 1, flex: 1, minHeight: 0, overflow: 'auto' }}
                    >
                        <MachineListSkeleton />
                    </Stack>
                </>
            }
        >
            <AddMachineClient />
        </Suspense>
    );
}
