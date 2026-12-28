import { MachineDetailSkeleton } from '@/components/Skeletons';
import { Suspense } from 'react';
import TrainingContainer from '../TrainingContainer';
import MachineDetailClient from './MachineDetailClient';

export default function MachinePage() {
    return (
        <Suspense
            fallback={
                <TrainingContainer title="">
                    <MachineDetailSkeleton />
                </TrainingContainer>
            }
        >
            <MachineDetailClient />
        </Suspense>
    );
}
