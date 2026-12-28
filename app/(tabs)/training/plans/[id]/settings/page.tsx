'use client';

import GlobalLoading from '@/app/loading';
import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LegacyPlanSettingsRedirect() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    useEffect(() => {
        if (id) {
            router.replace(
                `/training/plan/settings?id=${encodeURIComponent(id)}`,
            );
        } else {
            router.replace('/training/plans');
        }
    }, [id, router]);

    return <GlobalLoading />;
}
