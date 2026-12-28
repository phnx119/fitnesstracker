import { FormSettingsSkeleton } from '@/components/Skeletons';
import { Suspense } from 'react';
import TrainingContainer from '../../TrainingContainer';
import PlanSettingsClient from './PlanSettingsClient';

export default function PlanSettingsPage() {
    return (
        <Suspense
            fallback={
                <TrainingContainer title="Edit Plan">
                    <FormSettingsSkeleton showSwitch />
                </TrainingContainer>
            }
        >
            <PlanSettingsClient />
        </Suspense>
    );
}
