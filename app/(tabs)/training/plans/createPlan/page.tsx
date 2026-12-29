'use client';

import Header from '@/components/Header';
import { dbInstance } from '@/database/db';
import { useI18n } from '@/lib/useI18n';
import { Button, Stack, TextField } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CreateMachine() {
    const { t } = useI18n();
    const [planName, setPlanName] = useState('');
    const router = useRouter();

    return (
        <>
            <Header title={t.plans.createPlan}>
                <Button onClick={createPlan}>{t.common.save}</Button>
            </Header>

            <Stack sx={{ gap: 1, flex: 1, overflow: 'auto', p: 2 }}>
                <TextField
                    label={t.common.name}
                    value={planName}
                    onChange={(e) => setPlanName(e.target.value)}
                />
            </Stack>
        </>
    );

    async function createPlan() {
        await dbInstance.WorkoutPlan.add({
            name: planName,
            imageBlob: undefined,
            lastUsed: undefined,
            favorite: false,
        });

        router.back();
    }
}
