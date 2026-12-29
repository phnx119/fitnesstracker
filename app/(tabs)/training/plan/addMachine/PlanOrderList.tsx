'use client';

import { BlobImage } from '@/components/BlobImage';
import { Row } from '@/database/db';
import {
    getCategoryLabel,
    getExercisePresetById,
    getMachineDisplayName,
} from '@/lib/exercisePresets';
import { useI18n } from '@/lib/useI18n';
import {
    Add,
    Close,
    DragIndicator,
    FitnessCenter,
    KeyboardArrowDown,
    KeyboardArrowUp,
} from '@mui/icons-material';
import {
    alpha,
    Box,
    Button,
    IconButton,
    Stack,
    Typography,
} from '@mui/material';
import React, {
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from 'react';

export interface PlanOrderListProps {
    machines: Row<'Machine'>[];
    onReorder: (
        nextIds: number[],
        movedMachineName: string,
        newIndex: number,
    ) => void;
    onMoveItem: (machineId: number, direction: 'up' | 'down') => void;
    onRemove: (machine: Row<'Machine'>) => void;
    onOpenCatalog?: () => void;
    scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

interface DragState {
    draggingId: number;
    pointerId: number;
    grabOffsetInEl: number;
    pointerClientY: number;
    currentOffsetY: number;
    initialIds: number[];
    activeOrderIds: number[];
    draggedName: string;
}

export default function PlanOrderList({
    machines,
    onReorder,
    onMoveItem,
    onRemove,
    onOpenCatalog,
    scrollContainerRef,
}: PlanOrderListProps) {
    const { language, t } = useI18n();
    const [draggingId, setDraggingId] = useState<number | null>(null);
    const [dragOrderIds, setDragOrderIds] = useState<number[] | null>(null);
    const [dragOffsetY, setDragOffsetY] = useState(0);

    const dragRef = useRef<DragState | null>(null);
    const itemRefs = useRef<Map<number, HTMLLIElement>>(new Map());
    const upButtonRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
    const downButtonRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
    const rafRef = useRef<number | null>(null);

    const machineById = useMemo(
        () => new Map(machines.map((m) => [m.id, m])),
        [machines],
    );

    const displayMachines = useMemo(() => {
        if (!dragOrderIds) return machines;
        return dragOrderIds
            .map((id) => machineById.get(id))
            .filter((m): m is Row<'Machine'> => m !== undefined);
    }, [dragOrderIds, machineById, machines]);

    const stopAutoScroll = useCallback(() => {
        if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        }
    }, []);

    useEffect(() => stopAutoScroll, [stopAutoScroll]);

    const syncDraggedOffset = useCallback(() => {
        const drag = dragRef.current;
        if (!drag) return;
        const liEl = itemRefs.current.get(drag.draggingId);
        if (!liEl) return;

        const rect = liEl.getBoundingClientRect();
        const elRestTop = rect.top - drag.currentOffsetY;
        const nextOffsetY =
            drag.pointerClientY - (elRestTop + drag.grabOffsetInEl);

        if (Math.abs(nextOffsetY - drag.currentOffsetY) > 0.25) {
            drag.currentOffsetY = nextOffsetY;
            setDragOffsetY(nextOffsetY);
        }
    }, []);

    const checkAndSwapNeighbors = useCallback(() => {
        const drag = dragRef.current;
        if (!drag) return;

        const order = drag.activeOrderIds;
        const currentIndex = order.indexOf(drag.draggingId);
        if (currentIndex === -1) return;

        const pointerY = drag.pointerClientY;
        let targetIndex = currentIndex;

        if (currentIndex > 0) {
            const prevEl = itemRefs.current.get(order[currentIndex - 1]);
            if (prevEl) {
                const prevRect = prevEl.getBoundingClientRect();
                if (pointerY < prevRect.top + prevRect.height / 2) {
                    targetIndex = currentIndex - 1;
                }
            }
        }

        if (targetIndex === currentIndex && currentIndex < order.length - 1) {
            const nextEl = itemRefs.current.get(order[currentIndex + 1]);
            if (nextEl) {
                const nextRect = nextEl.getBoundingClientRect();
                if (pointerY > nextRect.top + nextRect.height / 2) {
                    targetIndex = currentIndex + 1;
                }
            }
        }

        if (targetIndex !== currentIndex) {
            const nextOrder = [...order];
            const [moved] = nextOrder.splice(currentIndex, 1);
            nextOrder.splice(targetIndex, 0, moved);
            drag.activeOrderIds = nextOrder;
            setDragOrderIds(nextOrder);

            try {
                navigator.vibrate?.(10);
            } catch {
                // Ignore unsupported vibration APIs
            }
        }
    }, []);

    useLayoutEffect(() => {
        if (draggingId !== null) {
            syncDraggedOffset();
        }
    }, [dragOrderIds, draggingId, syncDraggedOffset]);

    const startAutoScrollLoop = useCallback(() => {
        if (rafRef.current !== null) return;

        const tick = () => {
            const drag = dragRef.current;
            const container = scrollContainerRef?.current;
            if (!drag || !container) {
                rafRef.current = null;
                return;
            }

            const rect = container.getBoundingClientRect();
            const edgeThreshold = 56;
            const maxStep = 10;
            let delta = 0;

            if (drag.pointerClientY < rect.top + edgeThreshold) {
                const ratio =
                    (rect.top + edgeThreshold - drag.pointerClientY) /
                    edgeThreshold;
                delta = -Math.ceil(Math.min(1, ratio) * maxStep);
            } else if (drag.pointerClientY > rect.bottom - edgeThreshold) {
                const ratio =
                    (drag.pointerClientY - (rect.bottom - edgeThreshold)) /
                    edgeThreshold;
                delta = Math.ceil(Math.min(1, ratio) * maxStep);
            }

            if (delta !== 0) {
                const prevScroll = container.scrollTop;
                container.scrollTop += delta;
                if (container.scrollTop !== prevScroll) {
                    syncDraggedOffset();
                    checkAndSwapNeighbors();
                }
            }

            rafRef.current = requestAnimationFrame(tick);
        };

        rafRef.current = requestAnimationFrame(tick);
    }, [checkAndSwapNeighbors, scrollContainerRef, syncDraggedOffset]);

    const finishDrag = useCallback(
        (commit: boolean) => {
            stopAutoScroll();
            const drag = dragRef.current;
            if (!drag) return;
            dragRef.current = null;

            const finalOrder = drag.activeOrderIds;
            const changed =
                commit &&
                finalOrder.length === drag.initialIds.length &&
                finalOrder.some((id, idx) => id !== drag.initialIds[idx]);

            setDraggingId(null);
            setDragOrderIds(null);
            setDragOffsetY(0);

            if (changed) {
                const newIndex = finalOrder.indexOf(drag.draggingId);
                onReorder(finalOrder, drag.draggedName, newIndex);
            }
        },
        [onReorder, stopAutoScroll],
    );

    const handleDragStart = useCallback(
        (e: React.PointerEvent<HTMLDivElement>, machine: Row<'Machine'>) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (machines.length < 2) return;

            const liEl = itemRefs.current.get(machine.id);
            if (!liEl) return;

            e.preventDefault();
            try {
                e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
                // Ignore if pointer capture is unavailable
            }

            const rect = liEl.getBoundingClientRect();
            const currentIds = machines.map((m) => m.id);

            dragRef.current = {
                draggingId: machine.id,
                pointerId: e.pointerId,
                grabOffsetInEl: e.clientY - rect.top,
                pointerClientY: e.clientY,
                currentOffsetY: 0,
                initialIds: currentIds,
                activeOrderIds: currentIds,
                draggedName: getMachineDisplayName(machine, language),
            };

            setDraggingId(machine.id);
            setDragOrderIds(currentIds);
            setDragOffsetY(0);
            startAutoScrollLoop();
        },
        [language, machines, startAutoScrollLoop],
    );

    const handleDragMove = useCallback(
        (e: React.PointerEvent<HTMLDivElement>) => {
            const drag = dragRef.current;
            if (!drag || e.pointerId !== drag.pointerId) return;

            drag.pointerClientY = e.clientY;
            syncDraggedOffset();
            checkAndSwapNeighbors();
        },
        [checkAndSwapNeighbors, syncDraggedOffset],
    );

    const handleDragEnd = useCallback(
        (e: React.PointerEvent<HTMLDivElement>) => {
            const drag = dragRef.current;
            if (!drag || e.pointerId !== drag.pointerId) return;

            try {
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                }
            } catch {
                // Ignore release errors
            }
            finishDrag(true);
        },
        [finishDrag],
    );

    const handleDragCancel = useCallback(
        (e: React.PointerEvent<HTMLDivElement>) => {
            const drag = dragRef.current;
            if (!drag || e.pointerId !== drag.pointerId) return;
            finishDrag(false);
        },
        [finishDrag],
    );

    const handleMoveButtonClick = useCallback(
        (machineId: number, index: number, direction: 'up' | 'down') => {
            onMoveItem(machineId, direction);

            // If moving to the first or last position disables the clicked button,
            // keep keyboard focus on the opposite direction button for this row.
            if (direction === 'up' && index === 1) {
                requestAnimationFrame(() => {
                    downButtonRefs.current.get(machineId)?.focus();
                });
            } else if (
                direction === 'down' &&
                index === displayMachines.length - 2
            ) {
                requestAnimationFrame(() => {
                    upButtonRefs.current.get(machineId)?.focus();
                });
            }
        },
        [displayMachines.length, onMoveItem],
    );

    if (displayMachines.length === 0) {
        return (
            <Stack
                sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    py: 5,
                    px: 2.5,
                    gap: 1.25,
                    borderRadius: 3,
                    border: '1px dashed',
                    borderColor: 'divider',
                    bgcolor: (theme) =>
                        alpha(theme.palette.background.paper, 0.5),
                }}
            >
                <Box
                    sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: (theme) =>
                            alpha(theme.palette.primary.main, 0.12),
                        color: 'primary.main',
                    }}
                >
                    <FitnessCenter />
                </Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {t.planEditor.emptyOrderTitle}
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ maxWidth: 280 }}
                >
                    {t.planEditor.emptyOrderDescription}
                </Typography>
                {onOpenCatalog && (
                    <Button
                        variant="contained"
                        size="small"
                        startIcon={<Add />}
                        onClick={onOpenCatalog}
                        sx={{
                            mt: 0.5,
                            display: { xs: 'inline-flex', md: 'none' },
                        }}
                    >
                        {t.planEditor.selectExercisesHeading}
                    </Button>
                )}
            </Stack>
        );
    }

    return (
        <Stack sx={{ gap: 1 }}>
            <Typography
                variant="caption"
                color="text.secondary"
                sx={{ px: 0.5 }}
            >
                {displayMachines.length > 1
                    ? t.planEditor.orderDragHint
                    : t.planEditor.orderSingleHint}
            </Typography>

            <Box
                component="ol"
                role="list"
                aria-label={t.planEditor.selectedExercisesAria}
                sx={{
                    listStyle: 'none',
                    m: 0,
                    p: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                }}
            >
                {displayMachines.map((machine, index) => {
                    const isDragging = draggingId === machine.id;
                    const isAnyDragging = draggingId !== null;
                    const preset = getExercisePresetById(machine.presetId);
                    const displayName = getMachineDisplayName(
                        machine,
                        language,
                    );
                    const categoryLabel = preset?.category
                        ? getCategoryLabel(preset.category, language)
                        : null;
                    const isFirst = index === 0;
                    const isLast = index === displayMachines.length - 1;
                    const canDrag = displayMachines.length > 1;

                    return (
                        <Box
                            component="li"
                            key={machine.id}
                            ref={(el: HTMLLIElement | null) => {
                                if (el) {
                                    itemRefs.current.set(machine.id, el);
                                } else {
                                    itemRefs.current.delete(machine.id);
                                }
                            }}
                            sx={(theme) => ({
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                p: 0.75,
                                pr: 0.5,
                                borderRadius: 2.5,
                                bgcolor: isDragging
                                    ? alpha(theme.palette.primary.main, 0.12)
                                    : theme.palette.background.paper,
                                border: '1px solid',
                                borderColor: isDragging
                                    ? theme.palette.primary.main
                                    : theme.palette.divider,
                                boxShadow: isDragging
                                    ? theme.palette.mode === 'dark'
                                        ? '0 10px 28px rgba(0, 0, 0, 0.65)'
                                        : '0 8px 24px rgba(0, 0, 0, 0.16)'
                                    : 'none',
                                position: 'relative',
                                zIndex: isDragging ? 20 : 1,
                                transform: isDragging
                                    ? `translate3d(0, ${dragOffsetY}px, 0) scale(1.015)`
                                    : 'translate3d(0, 0, 0)',
                                transition: isDragging
                                    ? 'none'
                                    : 'border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease',
                                viewTransitionName: isAnyDragging
                                    ? 'none'
                                    : `plan-order-${machine.id}`,
                                '@media (prefers-reduced-motion: reduce)': {
                                    transition: 'none',
                                    transform: isDragging
                                        ? `translate3d(0, ${dragOffsetY}px, 0)`
                                        : 'none',
                                },
                            })}
                        >
                            {/* Drag handle: touch-action: none is scoped strictly here */}
                            <Box
                                aria-hidden="true"
                                data-drag-handle="true"
                                onPointerDown={(e) =>
                                    handleDragStart(e, machine)
                                }
                                onPointerMove={handleDragMove}
                                onPointerUp={handleDragEnd}
                                onPointerCancel={handleDragCancel}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    minWidth: 28,
                                    minHeight: 44,
                                    ml: -0.25,
                                    borderRadius: 1.5,
                                    color: canDrag
                                        ? isDragging
                                            ? 'primary.main'
                                            : 'text.secondary'
                                        : 'action.disabled',
                                    cursor: canDrag
                                        ? isDragging
                                            ? 'grabbing'
                                            : 'grab'
                                        : 'default',
                                    touchAction: canDrag ? 'none' : 'auto',
                                    flexShrink: 0,
                                    '@media (pointer: coarse)': {
                                        minWidth: 34,
                                    },
                                }}
                            >
                                <DragIndicator fontSize="small" />
                            </Box>

                            {/* 1-based position badge */}
                            <Box
                                aria-hidden="true"
                                sx={(theme) => ({
                                    minWidth: 26,
                                    height: 26,
                                    px: 0.5,
                                    borderRadius: 1.5,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    bgcolor: isDragging
                                        ? theme.palette.primary.main
                                        : alpha(
                                              theme.palette.primary.main,
                                              0.14,
                                          ),
                                    color: isDragging
                                        ? theme.palette.primary.contrastText
                                        : theme.palette.primary.main,
                                    fontSize: '0.8rem',
                                    fontWeight: 700,
                                    fontVariantNumeric: 'tabular-nums',
                                    flexShrink: 0,
                                })}
                            >
                                {index + 1}
                            </Box>

                            {/* Thumbnail */}
                            <Box
                                sx={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: 1.5,
                                    overflow: 'hidden',
                                    flexShrink: 0,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                }}
                            >
                                <BlobImage
                                    blob={machine.imageBlob}
                                    src={machine.imageUrl}
                                    alt=""
                                    cacheKey={`machine-${machine.id}`}
                                    sx={{ borderRadius: 0 }}
                                />
                            </Box>

                            {/* Exercise title & category */}
                            <Stack sx={{ flex: 1, minWidth: 0 }}>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 600,
                                        lineHeight: 1.25,
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                    }}
                                >
                                    {displayName}
                                </Typography>
                                {categoryLabel && (
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        noWrap
                                        sx={{ lineHeight: 1.2, mt: 0.25 }}
                                    >
                                        {categoryLabel}
                                    </Typography>
                                )}
                            </Stack>

                            {/* Reorder & remove controls */}
                            <Stack
                                direction="row"
                                sx={{
                                    alignItems: 'center',
                                    gap: 0.25,
                                    flexShrink: 0,
                                }}
                            >
                                <IconButton
                                    type="button"
                                    size="small"
                                    ref={(el) => {
                                        if (el) {
                                            upButtonRefs.current.set(
                                                machine.id,
                                                el,
                                            );
                                        } else {
                                            upButtonRefs.current.delete(
                                                machine.id,
                                            );
                                        }
                                    }}
                                    disabled={isFirst}
                                    aria-label={t.planEditor.moveUpAria(
                                        displayName,
                                    )}
                                    onClick={() =>
                                        handleMoveButtonClick(
                                            machine.id,
                                            index,
                                            'up',
                                        )
                                    }
                                    sx={{
                                        minWidth: 32,
                                        minHeight: 32,
                                        p: 0.5,
                                    }}
                                >
                                    <KeyboardArrowUp fontSize="small" />
                                </IconButton>
                                <IconButton
                                    type="button"
                                    size="small"
                                    ref={(el) => {
                                        if (el) {
                                            downButtonRefs.current.set(
                                                machine.id,
                                                el,
                                            );
                                        } else {
                                            downButtonRefs.current.delete(
                                                machine.id,
                                            );
                                        }
                                    }}
                                    disabled={isLast}
                                    aria-label={t.planEditor.moveDownAria(
                                        displayName,
                                    )}
                                    onClick={() =>
                                        handleMoveButtonClick(
                                            machine.id,
                                            index,
                                            'down',
                                        )
                                    }
                                    sx={{
                                        minWidth: 32,
                                        minHeight: 32,
                                        p: 0.5,
                                    }}
                                >
                                    <KeyboardArrowDown fontSize="small" />
                                </IconButton>
                                <IconButton
                                    type="button"
                                    size="small"
                                    aria-label={t.planEditor.removeFromPlanAria(
                                        displayName,
                                    )}
                                    onClick={() => onRemove(machine)}
                                    sx={{
                                        minWidth: 32,
                                        minHeight: 32,
                                        p: 0.5,
                                        color: 'text.secondary',
                                        '&:hover': {
                                            color: 'error.main',
                                        },
                                    }}
                                >
                                    <Close fontSize="small" />
                                </IconButton>
                            </Stack>
                        </Box>
                    );
                })}
            </Box>

            {onOpenCatalog && (
                <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Add />}
                    onClick={onOpenCatalog}
                    sx={{
                        alignSelf: 'center',
                        mt: 1,
                        display: { xs: 'inline-flex', md: 'none' },
                    }}
                >
                    {t.planEditor.addMoreExercises}
                </Button>
            )}
        </Stack>
    );
}
