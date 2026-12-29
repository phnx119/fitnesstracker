'use client';

import { useI18n } from '@/lib/useI18n';
import { Card, ImageList, ImageListItem, Skeleton, Stack } from '@mui/material';

export function PlanListSkeleton({ count = 4 }: { count?: number }) {
    const { t } = useI18n();
    return (
        <Stack
            aria-busy="true"
            role="status"
            aria-label={t.skeletons.loadingPlans}
            sx={{ gap: 1 }}
        >
            {Array.from({ length: count }).map((_, index) => (
                <Card key={index}>
                    <Stack
                        direction="row"
                        sx={{
                            alignItems: 'center',
                            p: 1,
                            gap: 2,
                            flex: 1,
                        }}
                    >
                        <Skeleton
                            variant="rounded"
                            animation="wave"
                            sx={{
                                width: 80,
                                height: 80,
                                minWidth: 80,
                                borderRadius: 1,
                            }}
                        />
                        <Skeleton
                            variant="text"
                            animation="wave"
                            width="45%"
                            height={24}
                        />
                        <Stack sx={{ flex: 1 }} />
                        <Skeleton
                            variant="text"
                            animation="wave"
                            width={64}
                            height={20}
                        />
                    </Stack>
                </Card>
            ))}
        </Stack>
    );
}

export function MachineListSkeleton({ count = 6 }: { count?: number }) {
    const { t } = useI18n();
    return (
        <ImageList
            cols={2}
            gap={8}
            aria-busy="true"
            role="status"
            aria-label={t.skeletons.loadingExercises}
            sx={{ overflow: 'visible', m: 0 }}
        >
            {Array.from({ length: count }).map((_, index) => (
                <ImageListItem
                    key={index}
                    sx={{
                        borderRadius: 4,
                        overflow: 'hidden',
                        aspectRatio: 1,
                    }}
                >
                    <Skeleton
                        variant="rectangular"
                        animation="wave"
                        sx={{ width: '100%', height: '100%' }}
                    />
                </ImageListItem>
            ))}
        </ImageList>
    );
}

export function MachineDetailSkeleton({
    bigScreenMode = true,
}: {
    bigScreenMode?: boolean;
}) {
    const { t } = useI18n();
    return (
        <Stack
            aria-busy="true"
            role="status"
            aria-label={t.skeletons.loadingExerciseData}
            sx={{ flex: 1, minHeight: 0 }}
        >
            <Stack
                sx={{
                    gap: 1,
                    pt: 1,
                    mt: -1,
                    overflow: 'hidden',
                    flex: bigScreenMode ? 1 : 3,
                }}
            >
                {Array.from({ length: 3 }).map((_, index) => (
                    <Stack key={index} direction="row" sx={{ gap: 2 }}>
                        <Skeleton
                            variant="rounded"
                            animation="wave"
                            height={56}
                            sx={{ flex: 1, borderRadius: 1 }}
                        />
                        <Skeleton
                            variant="rounded"
                            animation="wave"
                            height={56}
                            sx={{ flex: 1, borderRadius: 1 }}
                        />
                    </Stack>
                ))}
            </Stack>

            <Stack
                direction="row"
                sx={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 40,
                    m: 1,
                    gap: 2,
                }}
            >
                <Skeleton variant="circular" width={32} height={32} />
                <Skeleton variant="circular" width={32} height={32} />
                <Skeleton variant="circular" width={32} height={32} />
                <Skeleton variant="circular" width={32} height={32} />
            </Stack>

            <Stack sx={{ flex: bigScreenMode ? 2 : 5, minHeight: 0 }}>
                <Card sx={{ flex: 1, p: 1, overflow: 'hidden' }}>
                    <Skeleton
                        variant="rounded"
                        animation="wave"
                        sx={{ width: '100%', height: '100%', minHeight: 160 }}
                    />
                </Card>
            </Stack>
        </Stack>
    );
}

export function LastUsedPlansSkeleton({ count = 2 }: { count?: number }) {
    const { t } = useI18n();
    if (count <= 0) return null;
    return (
        <Stack
            aria-busy="true"
            role="status"
            aria-label={t.skeletons.loadingRecentPlans}
            sx={{ gap: 1 }}
        >
            {Array.from({ length: count }).map((_, index) => (
                <Card key={index} sx={{ p: 1, px: 2 }}>
                    <Stack direction="row" sx={{ alignItems: 'center' }}>
                        <Skeleton
                            variant="text"
                            animation="wave"
                            width="45%"
                            height={24}
                        />
                        <Stack sx={{ flex: 1 }} />
                        <Skeleton
                            variant="text"
                            animation="wave"
                            width={64}
                            height={20}
                        />
                    </Stack>
                </Card>
            ))}
        </Stack>
    );
}

export function FormSettingsSkeleton({
    showSwitch = false,
}: {
    showSwitch?: boolean;
}) {
    const { t } = useI18n();
    return (
        <Stack
            aria-busy="true"
            role="status"
            aria-label={t.skeletons.loadingSettings}
            sx={{ gap: 1, flex: 1 }}
        >
            <Card sx={{ maxWidth: 800, p: 1 }} variant="outlined">
                <Skeleton
                    variant="rounded"
                    animation="wave"
                    sx={{ width: '100%', aspectRatio: '1 / 1' }}
                />
            </Card>
            <Skeleton
                variant="rounded"
                animation="wave"
                height={56}
                sx={{ width: '100%', borderRadius: 1 }}
            />
            {showSwitch ? (
                <Skeleton
                    variant="rounded"
                    animation="wave"
                    height={42}
                    width={200}
                    sx={{ borderRadius: 1 }}
                />
            ) : null}
        </Stack>
    );
}
