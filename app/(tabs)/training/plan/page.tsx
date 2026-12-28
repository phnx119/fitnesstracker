import { MachineListSkeleton } from '@/components/Skeletons';
import { Suspense } from 'react';
import TrainingContainer from '../TrainingContainer';
import PlanDetailClient from './PlanDetailClient';

export default function PlanPage() {
    return (
        <Suspense
            fallback={
                <TrainingContainer title="">
                    <MachineListSkeleton />
                </TrainingContainer>
            }
        >
            <PlanDetailClient />
        </Suspense>
    );
}
