'use client';

import GlobalLoading from '@/app/loading';
import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LegacyMachineSettingsRedirect() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    useEffect(() => {
        if (id) {
            router.replace(
                `/training/machine/settings?id=${encodeURIComponent(id)}`,
            );
        } else {
            router.replace('/training/machines');
        }
    }, [id, router]);

    return <GlobalLoading />;
}
