'use client';

import ExerciseSearchBar from '@/components/ExerciseSearchBar';
import Header from '@/components/Header';
import { MachineListSkeleton } from '@/components/Skeletons';
import { dbInstance, Row } from '@/database/db';
import {
    getExercisePresetById,
    getMachineDisplayName,
    matchesMachineSearch,
    type ExerciseCategory,
} from '@/lib/exercisePresets';
import { useI18n } from '@/lib/useI18n';
import { ArrowForward, GridView, SwapVert } from '@mui/icons-material';
import { alpha, Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import { useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import PlanMachineCatalog from './PlanMachineCatalog';
import PlanOrderList from './PlanOrderList';

type MobileTab = 'catalog' | 'order';

interface PlanMachineTxRunner {
    transaction: (
        mode: 'r' | 'rw',
        table: string,
        scope: () => Promise<void>,
    ) => Promise<void>;
}

async function runPlanMachineTransaction(
    fn: () => Promise<void>,
): Promise<void> {
    await (dbInstance as unknown as PlanMachineTxRunner).transaction(
        'rw',
        'PlanMachine',
        fn,
    );
}
function runReorderTransition(update: () => void, itemCount: number) {
    if (
        typeof document === 'undefined' ||
        itemCount > 100 ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        typeof document.startViewTransition !== 'function'
    ) {
        update();
        return;
    }

    document.startViewTransition(() => {
        flushSync(update);
    });
}

export default function AddMachineClient() {
    const { language, t } = useI18n();
    const searchParams = useSearchParams();
    const planId = Number(searchParams.get('id'));
    const hasValidId = Number.isFinite(planId) && planId > 0;

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] =
        useState<ExerciseCategory | null>(null);
    const [mobileTab, setMobileTab] = useState<MobileTab>('catalog');
    const [optimisticOrderIds, setOptimisticOrderIds] = useState<
        number[] | null
    >(null);
    const [statusMessage, setStatusMessage] = useState('');
    const [pendingWrites, setPendingWrites] = useState(0);

    const orderScrollRef = useRef<HTMLDivElement | null>(null);
    const catalogTabRef = useRef<HTMLButtonElement | null>(null);
    const orderTabRef = useRef<HTMLButtonElement | null>(null);
    const writeQueueRef = useRef<Promise<void>>(Promise.resolve());

    const handleTabKeyDown = useCallback(
        (e: React.KeyboardEvent<HTMLButtonElement>) => {
            if (
                e.key === 'ArrowRight' ||
                e.key === 'ArrowLeft' ||
                e.key === 'Home' ||
                e.key === 'End'
            ) {
                e.preventDefault();
                const nextTab: MobileTab =
                    e.key === 'Home'
                        ? 'catalog'
                        : e.key === 'End'
                          ? 'order'
                          : mobileTab === 'catalog'
                            ? 'order'
                            : 'catalog';
                setMobileTab(nextTab);
                if (nextTab === 'catalog') {
                    catalogTabRef.current?.focus();
                } else {
                    orderTabRef.current?.focus();
                }
            }
        },
        [mobileTab],
    );

    const plan = useLiveQuery(
        async () =>
            hasValidId
                ? ((await dbInstance.WorkoutPlan.get(planId)) ?? null)
                : null,
        [planId, hasValidId],
    );

    const machines = useLiveQuery(() => dbInstance.Machine.toArray(), []);

    const selectedPlanMachines = useLiveQuery(
        async () =>
            hasValidId
                ? await dbInstance.PlanMachine.where('planId')
                      .equals(planId)
                      .toArray()
                : [],
        [planId, hasValidId],
    );

    const machineById = useMemo(
        () => new Map((machines ?? []).map((m) => [m.id, m])),
        [machines],
    );

    const sortedPlanMachines = useMemo(() => {
        if (!selectedPlanMachines) return undefined;
        return [...selectedPlanMachines].sort(
            (a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0) || a.id - b.id,
        );
    }, [selectedPlanMachines]);

    const dbOrderedIds = useMemo(() => {
        if (!sortedPlanMachines) return [];
        const seen = new Set<number>();
        const ids: number[] = [];
        for (const pm of sortedPlanMachines) {
            if (!seen.has(pm.machineId) && machineById.has(pm.machineId)) {
                seen.add(pm.machineId);
                ids.push(pm.machineId);
            }
        }
        return ids;
    }, [sortedPlanMachines, machineById]);

    const effectiveOrderedIds = useMemo(() => {
        if (
            optimisticOrderIds &&
            optimisticOrderIds.length === dbOrderedIds.length &&
            optimisticOrderIds.every((id) => dbOrderedIds.includes(id))
        ) {
            return optimisticOrderIds;
        }
        return dbOrderedIds;
    }, [optimisticOrderIds, dbOrderedIds]);

    const orderedSelectedMachines = useMemo(
        () =>
            effectiveOrderedIds
                .map((id) => machineById.get(id))
                .filter((m): m is Row<'Machine'> => m !== undefined),
        [effectiveOrderedIds, machineById],
    );

    const orderIndexByMachineId = useMemo(() => {
        const map = new Map<number, number>();
        effectiveOrderedIds.forEach((id, idx) => {
            map.set(id, idx + 1);
        });
        return map;
    }, [effectiveOrderedIds]);

    const filteredMachines = useMemo(() => {
        if (!machines) return undefined;
        return machines.filter((machine) => {
            if (selectedCategory) {
                const preset = getExercisePresetById(machine.presetId);
                if (!preset || preset.category !== selectedCategory) {
                    return false;
                }
            }
            return matchesMachineSearch(machine, searchQuery);
        });
    }, [machines, searchQuery, selectedCategory]);

    const enqueueWrite = useCallback((task: () => Promise<void>) => {
        setPendingWrites((count) => count + 1);
        const next = writeQueueRef.current.then(task, task);
        const tracked = next.finally(() => {
            setPendingWrites((count) => Math.max(0, count - 1));
        });
        writeQueueRef.current = tracked.catch(() => {});
        return tracked;
    }, []);

    const persistOrder = useCallback(
        (nextIds: number[]) => {
            if (!plan) return Promise.resolve();
            const targetPlanId = plan.id;
            const orderMap = new Map(nextIds.map((id, idx) => [id, idx + 1]));

            return enqueueWrite(() =>
                runPlanMachineTransaction(async () => {
                    const rows = await dbInstance.PlanMachine.where('planId')
                        .equals(targetPlanId)
                        .toArray();

                    await Promise.all(
                        rows.map((row) => {
                            const nextOrder = orderMap.get(row.machineId);
                            if (
                                nextOrder !== undefined &&
                                row.orderIndex !== nextOrder
                            ) {
                                return dbInstance.PlanMachine.update(row.id, {
                                    orderIndex: nextOrder,
                                });
                            }
                            return Promise.resolve();
                        }),
                    );
                }),
            );
        },
        [enqueueWrite, plan],
    );

    const handleToggleMachine = useCallback(
        async (machine: Row<'Machine'>) => {
            if (!plan) return;
            const targetPlanId = plan.id;
            setOptimisticOrderIds(null);

            let addedPosition: number | null = null;

            await enqueueWrite(() =>
                runPlanMachineTransaction(async () => {
                    const rows = (
                        await dbInstance.PlanMachine.where('planId')
                            .equals(targetPlanId)
                            .toArray()
                    ).sort(
                        (a, b) =>
                            (a.orderIndex ?? 0) - (b.orderIndex ?? 0) ||
                            a.id - b.id,
                    );

                    const existingRows = rows.filter(
                        (row) => row.machineId === machine.id,
                    );

                    if (existingRows.length > 0) {
                        await dbInstance.PlanMachine.bulkDelete(
                            existingRows.map((row) => row.id),
                        );
                        const remaining = rows.filter(
                            (row) => row.machineId !== machine.id,
                        );
                        await Promise.all(
                            remaining.map((row, idx) =>
                                dbInstance.PlanMachine.update(row.id, {
                                    orderIndex: idx + 1,
                                }),
                            ),
                        );
                    } else {
                        const nextOrder = rows.length + 1;
                        addedPosition = nextOrder;
                        await dbInstance.PlanMachine.add({
                            planId: targetPlanId,
                            machineId: machine.id,
                            orderIndex: nextOrder,
                        });
                    }
                }),
            );

            const displayName = getMachineDisplayName(machine, language);
            if (addedPosition !== null) {
                setStatusMessage(
                    t.planEditor.addedAtPosition(displayName, addedPosition),
                );
            } else {
                setStatusMessage(t.planEditor.removedFromPlan(displayName));
            }
        },
        [enqueueWrite, language, plan, t.planEditor],
    );

    const handleRemoveMachine = useCallback(
        async (machine: Row<'Machine'>) => {
            if (!plan) return;
            const targetPlanId = plan.id;
            setOptimisticOrderIds(null);

            await enqueueWrite(() =>
                runPlanMachineTransaction(async () => {
                    const rows = (
                        await dbInstance.PlanMachine.where('planId')
                            .equals(targetPlanId)
                            .toArray()
                    ).sort(
                        (a, b) =>
                            (a.orderIndex ?? 0) - (b.orderIndex ?? 0) ||
                            a.id - b.id,
                    );

                    const toDelete = rows.filter(
                        (row) => row.machineId === machine.id,
                    );
                    if (toDelete.length === 0) return;

                    await dbInstance.PlanMachine.bulkDelete(
                        toDelete.map((row) => row.id),
                    );
                    const remaining = rows.filter(
                        (row) => row.machineId !== machine.id,
                    );
                    await Promise.all(
                        remaining.map((row, idx) =>
                            dbInstance.PlanMachine.update(row.id, {
                                orderIndex: idx + 1,
                            }),
                        ),
                    );
                }),
            );

            const displayName = getMachineDisplayName(machine, language);
            setStatusMessage(t.planEditor.removedFromPlan(displayName));
        },
        [enqueueWrite, language, plan, t.planEditor],
    );

    const handleDragReorder = useCallback(
        (nextIds: number[], movedMachineName: string, newIndex: number) => {
            setOptimisticOrderIds(nextIds);
            setStatusMessage(
                t.planEditor.movedToPosition(
                    movedMachineName,
                    newIndex + 1,
                    nextIds.length,
                ),
            );
            void persistOrder(nextIds);
        },
        [persistOrder, t.planEditor],
    );

    const handleMoveItem = useCallback(
        (machineId: number, direction: 'up' | 'down') => {
            const currentIndex = effectiveOrderedIds.indexOf(machineId);
            if (currentIndex === -1) return;

            const targetIndex =
                direction === 'up' ? currentIndex - 1 : currentIndex + 1;
            if (targetIndex < 0 || targetIndex >= effectiveOrderedIds.length) {
                return;
            }

            const nextIds = [...effectiveOrderedIds];
            const [moved] = nextIds.splice(currentIndex, 1);
            nextIds.splice(targetIndex, 0, moved);

            const movedMachine = machineById.get(machineId);

            runReorderTransition(() => {
                setOptimisticOrderIds(nextIds);
            }, nextIds.length);

            if (movedMachine) {
                const displayName = getMachineDisplayName(
                    movedMachine,
                    language,
                );
                setStatusMessage(
                    t.planEditor.movedToPosition(
                        displayName,
                        targetIndex + 1,
                        nextIds.length,
                    ),
                );
            }

            void persistOrder(nextIds);
        },
        [
            effectiveOrderedIds,
            language,
            machineById,
            persistOrder,
            t.planEditor,
        ],
    );

    const handleResetFilter = useCallback(() => {
        setSearchQuery('');
        setSelectedCategory(null);
    }, []);

    const isLoading =
        plan === undefined ||
        filteredMachines === undefined ||
        sortedPlanMachines === undefined;

    const selectedCount = orderedSelectedMachines.length;
    const hasActiveFilter =
        searchQuery.trim().length > 0 || selectedCategory !== null;

    return (
        <>
            <Header
                title={
                    plan
                        ? t.planEditor.headerWithPlan(plan.name)
                        : t.planEditor.headerFallback
                }
            />

            {/* Visually hidden live status region announced once per action */}
            <Box
                component="p"
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="visually-hidden"
            >
                {statusMessage}
            </Box>

            {isLoading ? (
                <Stack sx={{ p: 1.5, flex: 1, minHeight: 0, overflow: 'auto' }}>
                    <MachineListSkeleton />
                </Stack>
            ) : plan === null ? (
                <Typography color="text.secondary" sx={{ p: 2 }}>
                    {t.plans.notFound}
                </Typography>
            ) : (
                <Stack sx={{ flex: 1, minHeight: 0 }}>
                    {/* Mobile segmented mode switcher */}
                    <Box
                        sx={{
                            display: { xs: 'block', md: 'none' },
                            px: 1.25,
                            pt: 1,
                            pb: 0.75,
                            bgcolor: 'background.paper',
                            borderBottom: '1px solid',
                            borderColor: 'divider',
                            flexShrink: 0,
                        }}
                    >
                        <Box
                            role="tablist"
                            aria-label={t.planEditor.switchViewAria}
                            sx={(theme) => ({
                                display: 'grid',
                                gridTemplateColumns: '1fr 1fr',
                                gap: 0.5,
                                p: 0.5,
                                borderRadius: 2.5,
                                bgcolor:
                                    theme.palette.mode === 'dark'
                                        ? alpha(
                                              theme.palette.common.white,
                                              0.06,
                                          )
                                        : alpha(
                                              theme.palette.common.black,
                                              0.05,
                                          ),
                            })}
                        >
                            <Box
                                component="button"
                                ref={catalogTabRef}
                                type="button"
                                role="tab"
                                id="plan-tab-catalog"
                                tabIndex={mobileTab === 'catalog' ? 0 : -1}
                                aria-selected={mobileTab === 'catalog'}
                                aria-controls="plan-panel-catalog"
                                onClick={() => setMobileTab('catalog')}
                                onKeyDown={handleTabKeyDown}
                                sx={(theme) => ({
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 0.75,
                                    minHeight: 38,
                                    px: 1.5,
                                    borderRadius: 2,
                                    border: 'none',
                                    font: 'inherit',
                                    fontSize: '0.875rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    bgcolor:
                                        mobileTab === 'catalog'
                                            ? theme.palette.primary.main
                                            : 'transparent',
                                    color:
                                        mobileTab === 'catalog'
                                            ? theme.palette.primary.contrastText
                                            : theme.palette.text.secondary,
                                    transition:
                                        'background-color 150ms ease, color 150ms ease',
                                    '&:focus-visible': {
                                        outline: `2px solid ${theme.palette.primary.main}`,
                                        outlineOffset: 2,
                                    },
                                })}
                            >
                                <GridView
                                    sx={{ fontSize: 18 }}
                                    aria-hidden="true"
                                />
                                <span>{t.planEditor.tabSelect}</span>
                            </Box>

                            <Box
                                component="button"
                                ref={orderTabRef}
                                type="button"
                                role="tab"
                                id="plan-tab-order"
                                tabIndex={mobileTab === 'order' ? 0 : -1}
                                aria-selected={mobileTab === 'order'}
                                aria-controls="plan-panel-order"
                                onClick={() => setMobileTab('order')}
                                onKeyDown={handleTabKeyDown}
                                sx={(theme) => ({
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 0.75,
                                    minHeight: 38,
                                    px: 1.5,
                                    borderRadius: 2,
                                    border: 'none',
                                    font: 'inherit',
                                    fontSize: '0.875rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    bgcolor:
                                        mobileTab === 'order'
                                            ? theme.palette.primary.main
                                            : 'transparent',
                                    color:
                                        mobileTab === 'order'
                                            ? theme.palette.primary.contrastText
                                            : theme.palette.text.secondary,
                                    transition:
                                        'background-color 150ms ease, color 150ms ease',
                                    '&:focus-visible': {
                                        outline: `2px solid ${theme.palette.primary.main}`,
                                        outlineOffset: 2,
                                    },
                                })}
                            >
                                <SwapVert
                                    sx={{ fontSize: 18 }}
                                    aria-hidden="true"
                                />
                                <span>{t.planEditor.tabOrder}</span>
                                <Box
                                    component="span"
                                    sx={(theme) => ({
                                        minWidth: 22,
                                        height: 20,
                                        px: 0.65,
                                        borderRadius: '999px',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                        fontVariantNumeric: 'tabular-nums',
                                        bgcolor:
                                            mobileTab === 'order'
                                                ? alpha(
                                                      theme.palette.primary
                                                          .contrastText,
                                                      0.22,
                                                  )
                                                : alpha(
                                                      theme.palette.primary
                                                          .main,
                                                      0.16,
                                                  ),
                                        color:
                                            mobileTab === 'order'
                                                ? theme.palette.primary
                                                      .contrastText
                                                : theme.palette.primary.main,
                                    })}
                                >
                                    {selectedCount}
                                </Box>
                            </Box>
                        </Box>
                    </Box>

                    {/* Main responsive split / tabbed body */}
                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        sx={{ flex: 1, minHeight: 0 }}
                    >
                        {/* Catalog pane */}
                        <Stack
                            id="plan-panel-catalog"
                            sx={{
                                display: {
                                    xs:
                                        mobileTab === 'catalog'
                                            ? 'flex'
                                            : 'none',
                                    md: 'flex',
                                },
                                flex: 1,
                                minWidth: 0,
                                minHeight: 0,
                            }}
                        >
                            <Stack
                                sx={{
                                    px: 1.5,
                                    pt: 1.25,
                                    pb: 1,
                                    gap: 1,
                                    flexShrink: 0,
                                }}
                            >
                                <Stack
                                    direction="row"
                                    sx={{
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: 1,
                                    }}
                                >
                                    <Typography
                                        variant="subtitle2"
                                        component="h2"
                                        sx={{
                                            fontWeight: 700,
                                            display: {
                                                xs: 'none',
                                                md: 'block',
                                            },
                                        }}
                                    >
                                        {t.planEditor.selectExercisesHeading}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        {hasActiveFilter
                                            ? t.planEditor.filteredCount(
                                                  filteredMachines.length,
                                                  machines?.length ?? 0,
                                              )
                                            : t.planEditor.totalTapToAdd(
                                                  filteredMachines.length,
                                              )}
                                    </Typography>
                                    {hasActiveFilter && (
                                        <Button
                                            size="small"
                                            variant="text"
                                            onClick={handleResetFilter}
                                            sx={{
                                                minHeight: 28,
                                                py: 0,
                                                px: 1,
                                                fontSize: '0.75rem',
                                            }}
                                        >
                                            {t.common.reset}
                                        </Button>
                                    )}
                                </Stack>

                                <ExerciseSearchBar
                                    query={searchQuery}
                                    onQueryChange={setSearchQuery}
                                    selectedCategory={selectedCategory}
                                    onCategoryChange={setSelectedCategory}
                                />
                            </Stack>

                            <Box
                                sx={{
                                    flex: 1,
                                    minHeight: 0,
                                    overflow: 'auto',
                                    px: 1.5,
                                    pb: 2,
                                }}
                            >
                                <PlanMachineCatalog
                                    machines={filteredMachines}
                                    orderIndexByMachineId={
                                        orderIndexByMachineId
                                    }
                                    onToggle={handleToggleMachine}
                                    hasActiveFilter={hasActiveFilter}
                                    onResetFilter={handleResetFilter}
                                />
                            </Box>

                            {/* Mobile bottom summary bar jumping straight to Reorder */}
                            {selectedCount > 0 && (
                                <Stack
                                    direction="row"
                                    sx={{
                                        display: { xs: 'flex', md: 'none' },
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: 1.5,
                                        px: 1.5,
                                        py: 1,
                                        pb: 'calc(8px + env(safe-area-inset-bottom, 0px))',
                                        bgcolor: 'background.paper',
                                        borderTop: '1px solid',
                                        borderColor: 'divider',
                                        flexShrink: 0,
                                    }}
                                >
                                    <Stack sx={{ minWidth: 0 }}>
                                        <Typography
                                            variant="body2"
                                            sx={{ fontWeight: 700 }}
                                        >
                                            {t.planEditor.exercisesInPlan(
                                                selectedCount,
                                            )}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            noWrap
                                        >
                                            {selectedCount > 1
                                                ? t.planEditor.reorderHintShort
                                                : t.planEditor
                                                      .selectMoreHintShort}
                                        </Typography>
                                    </Stack>
                                    <Button
                                        variant="contained"
                                        size="small"
                                        endIcon={<ArrowForward />}
                                        onClick={() => setMobileTab('order')}
                                        sx={{ flexShrink: 0 }}
                                    >
                                        {t.planEditor.tabOrder}
                                    </Button>
                                </Stack>
                            )}
                        </Stack>

                        <Divider
                            orientation="vertical"
                            flexItem
                            sx={{ display: { xs: 'none', md: 'block' } }}
                        />

                        {/* Selected & Reorder pane */}
                        <Stack
                            id="plan-panel-order"
                            data-syncing={pendingWrites > 0 ? 'true' : 'false'}
                            sx={{
                                display: {
                                    xs: mobileTab === 'order' ? 'flex' : 'none',
                                    md: 'flex',
                                },
                                width: { xs: '100%', md: 380, lg: 420 },
                                flex: { xs: 1, md: '0 0 auto' },
                                minHeight: 0,
                                bgcolor: {
                                    xs: 'transparent',
                                    md: 'background.default',
                                },
                            }}
                        >
                            {/* Desktop pane heading */}
                            <Stack
                                direction="row"
                                sx={{
                                    display: { xs: 'none', md: 'flex' },
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    px: 1.5,
                                    pt: 1.25,
                                    pb: 1,
                                    borderBottom: '1px solid',
                                    borderColor: 'divider',
                                    flexShrink: 0,
                                }}
                            >
                                <Stack
                                    direction="row"
                                    sx={{ alignItems: 'center', gap: 1 }}
                                >
                                    <SwapVert
                                        fontSize="small"
                                        color="primary"
                                        aria-hidden="true"
                                    />
                                    <Typography
                                        variant="subtitle2"
                                        component="h2"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        {t.planEditor.planOrderHeading}
                                    </Typography>
                                </Stack>
                                <Box
                                    sx={(theme) => ({
                                        px: 1,
                                        py: 0.25,
                                        borderRadius: '999px',
                                        bgcolor: alpha(
                                            theme.palette.primary.main,
                                            0.16,
                                        ),
                                        color: theme.palette.primary.main,
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                        fontVariantNumeric: 'tabular-nums',
                                    })}
                                >
                                    {t.planEditor.exerciseCountBadge(
                                        selectedCount,
                                    )}
                                </Box>
                            </Stack>

                            <Box
                                ref={orderScrollRef}
                                sx={{
                                    flex: 1,
                                    minHeight: 0,
                                    overflow: 'auto',
                                    p: 1.5,
                                    pb: 'calc(16px + env(safe-area-inset-bottom, 0px))',
                                }}
                            >
                                <PlanOrderList
                                    machines={orderedSelectedMachines}
                                    onReorder={handleDragReorder}
                                    onMoveItem={handleMoveItem}
                                    onRemove={handleRemoveMachine}
                                    onOpenCatalog={() =>
                                        setMobileTab('catalog')
                                    }
                                    scrollContainerRef={orderScrollRef}
                                />
                            </Box>
                        </Stack>
                    </Stack>
                </Stack>
            )}
        </>
    );
}
