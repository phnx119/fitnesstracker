import { FormSettingsSkeleton } from '@/components/Skeletons';
import { Suspense } from 'react';
import TrainingContainer from '../../TrainingContainer';
import MachineSettingsClient from './MachineSettingsClient';

export default function MachineSettingsPage() {
    return (
        <Suspense
            fallback={
                <TrainingContainer title="">
                    <FormSettingsSkeleton />
                </TrainingContainer>
            }
        >
            <MachineSettingsClient />
        </Suspense>
    );
}
