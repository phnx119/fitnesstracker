'use client';

import { BlobImage } from '@/components/BlobImage';
import { Row } from '@/database/db';
import { getMachineDisplayName } from '@/lib/exercisePresets';
import { useI18n } from '@/lib/useI18n';
import { CheckBox } from '@mui/icons-material';
import {
    ImageList,
    ImageListItem,
    ImageListItemBar,
    Stack,
} from '@mui/material';
import React, { useCallback, useMemo } from 'react';

const MachineItem = React.memo(function MachineItem({
    item,
    index,
    isSelected,
    onClick,
}: {
    item: Row<'Machine'>;
    index: number;
    isSelected: boolean;
    onClick: (machine: Row<'Machine'>) => void;
}) {
    const { language } = useI18n();
    const displayName = getMachineDisplayName(item, language);

    const handleClick = useCallback(() => {
        onClick(item);
    }, [onClick, item]);

    const isAboveFold = index < 6;

    return (
        <Stack sx={{ aspectRatio: 1 }}>
            <ImageListItem
                onClick={handleClick}
                sx={{
                    ...(!isAboveFold && {
                        contentVisibility: 'auto',
                        containIntrinsicSize: 'auto 180px',
                    }),
                    cursor: 'pointer',
                    borderRadius: 4,
                    overflow: 'hidden',
                    position: 'relative',
                }}
            >
                <BlobImage
                    blob={item.imageBlob}
                    src={item.imageUrl}
                    alt={displayName}
                    cacheKey={`machine-${item.id}`}
                    priority={index < 2}
                />

                {isSelected && (
                    <Stack
                        sx={{
                            position: 'absolute',
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: '100%',
                            width: '100%',
                            bgcolor: '#000000A0',
                            zIndex: 2,
                        }}
                    >
                        <CheckBox sx={{ fontSize: 40 }} />
                    </Stack>
                )}

                <ImageListItemBar title={displayName} />
            </ImageListItem>
        </Stack>
    );
});

export default function MachineList({
    machines,
    onClick,
    selectedIds = [],
}: {
    machines: Row<'Machine'>[];
    onClick(machine: Row<'Machine'>): void;
    selectedIds?: number[];
}) {
    const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

    return (
        <ImageList cols={2} gap={8} sx={{ overflow: 'visible', m: 0 }}>
            {machines.map((item, index) => (
                <MachineItem
                    key={item.id}
                    item={item}
                    index={index}
                    isSelected={selectedSet.has(item.id)}
                    onClick={onClick}
                />
            ))}
        </ImageList>
    );
}
