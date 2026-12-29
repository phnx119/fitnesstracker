'use client';

import { BlobImage } from '@/components/BlobImage';
import { Row } from '@/database/db';
import {
    getCategoryLabel,
    getExercisePresetById,
    getMachineDisplayName,
} from '@/lib/exercisePresets';
import { useI18n } from '@/lib/useI18n';
import { Add } from '@mui/icons-material';
import { alpha, Box, Button, Stack, Typography } from '@mui/material';
import React, { useCallback } from 'react';

export interface PlanMachineCatalogProps {
    machines: Row<'Machine'>[];
    orderIndexByMachineId: Map<number, number>;
    onToggle: (machine: Row<'Machine'>) => void;
    hasActiveFilter: boolean;
    onResetFilter?: () => void;
}

const CatalogCard = React.memo(function CatalogCard({
    machine,
    index,
    orderNumber,
    onToggle,
}: {
    machine: Row<'Machine'>;
    index: number;
    orderNumber: number | undefined;
    onToggle: (machine: Row<'Machine'>) => void;
}) {
    const { language, t } = useI18n();
    const isSelected = orderNumber !== undefined;
    const preset = getExercisePresetById(machine.presetId);
    const displayName = getMachineDisplayName(machine, language);
    const categoryLabel = preset?.category
        ? getCategoryLabel(preset.category, language)
        : null;
    const isAboveFold = index < 6;

    const handleClick = useCallback(() => {
        onToggle(machine);
    }, [machine, onToggle]);

    return (
        <Box
            component="li"
            sx={{
                listStyle: 'none',
                ...(!isAboveFold && {
                    contentVisibility: 'auto',
                    containIntrinsicSize: 'auto 200px',
                }),
            }}
        >
            <Box
                component="button"
                type="button"
                onClick={handleClick}
                aria-pressed={isSelected}
                aria-label={
                    isSelected
                        ? t.planEditor.catalogCardSelectedAria(
                              displayName,
                              orderNumber,
                          )
                        : t.planEditor.catalogCardUnselectedAria(displayName)
                }
                sx={(theme) => ({
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    height: '100%',
                    p: 0,
                    m: 0,
                    textAlign: 'left',
                    font: 'inherit',
                    color: 'inherit',
                    cursor: 'pointer',
                    borderRadius: 3,
                    overflow: 'hidden',
                    position: 'relative',
                    bgcolor: isSelected
                        ? alpha(theme.palette.primary.main, 0.1)
                        : theme.palette.background.paper,
                    border: '2px solid',
                    borderColor: isSelected
                        ? theme.palette.primary.main
                        : theme.palette.divider,
                    transition:
                        'border-color 140ms ease, background-color 140ms ease, transform 120ms ease',
                    '&:hover': {
                        borderColor: isSelected
                            ? theme.palette.primary.main
                            : alpha(theme.palette.primary.main, 0.55),
                    },
                    '&:active': {
                        transform: 'scale(0.985)',
                    },
                    '&:focus-visible': {
                        outline: `2px solid ${theme.palette.primary.main}`,
                        outlineOffset: 2,
                    },
                    '@media (prefers-reduced-motion: reduce)': {
                        transition: 'none',
                        '&:active': {
                            transform: 'none',
                        },
                    },
                })}
            >
                {/* Image container */}
                <Box
                    sx={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '1 / 1',
                        overflow: 'hidden',
                        bgcolor: 'action.hover',
                    }}
                >
                    <BlobImage
                        blob={machine.imageBlob}
                        src={machine.imageUrl}
                        alt=""
                        cacheKey={`machine-${machine.id}`}
                        priority={index < 2}
                        sx={{ borderRadius: 0 }}
                    />

                    {/* Subtle top-right selection badge: order number when selected, + when unselected */}
                    <Box
                        aria-hidden="true"
                        sx={(theme) => ({
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            minWidth: 28,
                            height: 28,
                            px: 0.75,
                            borderRadius: '999px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.82rem',
                            fontWeight: 800,
                            fontVariantNumeric: 'tabular-nums',
                            bgcolor: isSelected
                                ? theme.palette.primary.main
                                : alpha(theme.palette.background.paper, 0.86),
                            color: isSelected
                                ? theme.palette.primary.contrastText
                                : theme.palette.text.primary,
                            border: '1.5px solid',
                            borderColor: isSelected
                                ? theme.palette.primary.main
                                : theme.palette.divider,
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.35)',
                            backdropFilter: 'blur(4px)',
                        })}
                    >
                        {isSelected ? (
                            orderNumber
                        ) : (
                            <Add sx={{ fontSize: 18 }} />
                        )}
                    </Box>
                </Box>

                {/* Label bar below image so image stays unobstructed */}
                <Stack
                    sx={{
                        px: 1.25,
                        py: 1,
                        gap: 0.25,
                        width: '100%',
                        flex: 1,
                        justifyContent: 'center',
                    }}
                >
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
                            sx={{ lineHeight: 1.2 }}
                        >
                            {categoryLabel}
                        </Typography>
                    )}
                </Stack>
            </Box>
        </Box>
    );
});

export default function PlanMachineCatalog({
    machines,
    orderIndexByMachineId,
    onToggle,
    hasActiveFilter,
    onResetFilter,
}: PlanMachineCatalogProps) {
    const { t } = useI18n();

    if (machines.length === 0) {
        return (
            <Stack
                sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    py: 5,
                    px: 2,
                    gap: 1.25,
                }}
            >
                <Typography color="text.secondary">
                    {t.planEditor.noExercisesFound}
                </Typography>
                {hasActiveFilter && onResetFilter && (
                    <Button
                        variant="outlined"
                        size="small"
                        onClick={onResetFilter}
                    >
                        {t.planEditor.resetFilter}
                    </Button>
                )}
            </Stack>
        );
    }

    return (
        <Box
            component="ul"
            role="list"
            aria-label={t.planEditor.availableExercisesAria}
            sx={{
                listStyle: 'none',
                m: 0,
                p: 0,
                display: 'grid',
                gridTemplateColumns: {
                    xs: 'repeat(2, minmax(0, 1fr))',
                    sm: 'repeat(3, minmax(0, 1fr))',
                    md: 'repeat(2, minmax(0, 1fr))',
                    lg: 'repeat(3, minmax(0, 1fr))',
                },
                gap: 1.25,
            }}
        >
            {machines.map((machine, index) => (
                <CatalogCard
                    key={machine.id}
                    machine={machine}
                    index={index}
                    orderNumber={orderIndexByMachineId.get(machine.id)}
                    onToggle={onToggle}
                />
            ))}
        </Box>
    );
}
