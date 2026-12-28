'use client';

import GlobalLoading from '@/app/loading';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';

function LegacyMachineRedirectInner() {
    const { id } = useParams<{ id: string }>();
    const searchParams = useSearchParams();
    const router = useRouter();

    useEffect(() => {
        if (!id) {
            router.replace('/training/machines');
            return;
        }
        const fromPlan = searchParams.get('fromPlan');
        const params = new URLSearchParams({ id });
        if (fromPlan) {
            params.set('fromPlan', fromPlan);
        }
        router.replace(`/training/machine?${params.toString()}`);
    }, [id, searchParams, router]);

    return <GlobalLoading />;
}

export default function LegacyMachineRedirect() {
    return (
        <Suspense fallback={<GlobalLoading />}>
            <LegacyMachineRedirectInner />
        </Suspense>
    );
}
