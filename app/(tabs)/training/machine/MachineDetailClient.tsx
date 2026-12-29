'use client';

import { MachineDetailSkeleton } from '@/components/Skeletons';
import { dbInstance, Row } from '@/database/db';
import { getMachineDisplayName } from '@/lib/exercisePresets';
import { useAppSettings } from '@/lib/settingsCache';
import { useI18n } from '@/lib/useI18n';
import { Settings } from '@mui/icons-material';
import { Divider, IconButton, Stack, Typography } from '@mui/material';
import {
    IconGraph,
    IconGraphOff,
    IconTableMinus,
    IconTablePlus,
} from '@tabler/icons-react';
import { useLiveQuery } from 'dexie-react-hooks';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCallback, useState } from 'react';
import MachineChart from '../machines/MachineChart';
import SetInput from '../machines/SetInput';
import TrainingContainer from '../TrainingContainer';

function touchPlanLastUsed(planId: number) {
    return dbInstance.WorkoutPlan.update(planId, {
        lastUsed: Date.now(),
    });
}

function createSessionForMachine(machineId: number) {
    return dbInstance.MachineSession.add({
        machineId,
        date: Date.now(),
    });
}

export default function MachineDetailClient() {
    const searchParams = useSearchParams();
    const { settings } = useAppSettings();
    const { language, t } = useI18n();

    const machineId = Number(searchParams.get('id'));
    const hasValidId = Number.isFinite(machineId) && machineId > 0;
    const fromPlanId = Number(searchParams.get('fromPlan'));

    const machine = useLiveQuery(
        async () =>
            hasValidId
                ? ((await dbInstance.Machine.get(machineId)) ?? null)
                : null,
        [machineId, hasValidId],
    );

    const getMachineData = useCallback(async () => {
        if (!hasValidId) return [];

        const sessionMap = new Map<
            number,
            Row<'MachineSession'> & { setRecords: Row<'SetRecord'>[] }
        >();
        const sessionIds: number[] = [];

        await dbInstance.MachineSession.where('machineId')
            .equals(machineId)
            .each((session) => {
                sessionIds.push(session.id);
                sessionMap.set(session.id, { ...session, setRecords: [] });
            });

        if (sessionIds.length === 0) return [];

        let cachedId: number | null = null;
        let cachedSession:
            | (Row<'MachineSession'> & { setRecords: Row<'SetRecord'>[] })
            | undefined;

        await dbInstance.SetRecord.where('sessionId')
            .anyOf(sessionIds)
            .each((record) => {
                if (record.sessionId !== cachedId) {
                    cachedId = record.sessionId;
                    cachedSession = sessionMap.get(record.sessionId);
                }
                if (cachedSession) {
                    cachedSession.setRecords.push(record);
                }
            });

        const result = Array.from(sessionMap.values());
        for (let i = 0; i < result.length; i++) {
            result[i].setRecords.sort((a, b) => a.setNumber - b.setNumber);
        }

        return result;
    }, [machineId, hasValidId]);

    const machineData = useLiveQuery(getMachineData, [getMachineData]);

    const [activeSessionId, setActiveSessionId] = useState<number | null>(null);

    const effectiveActiveSessionId =
        activeSessionId !== null &&
        machineData?.some((item) => item.id === activeSessionId)
            ? activeSessionId
            : machineData && machineData.length > 0
              ? machineData[machineData.length - 1].id
              : null;

    const session = machineData?.find(
        (item) => item.id === effectiveActiveSessionId,
    );

    function addSession() {
        if (!machine?.id) {
            return;
        }

        createSessionForMachine(machine.id).then((id) =>
            setActiveSessionId(id),
        );
    }

    function removeSession() {
        if (!machine?.id || !effectiveActiveSessionId) {
            return;
        }

        dbInstance.MachineSession.delete(effectiveActiveSessionId).then(() =>
            setActiveSessionId(null),
        );
    }

    function addSet() {
        if (
            !machine?.id ||
            !effectiveActiveSessionId ||
            !session ||
            !machineData
        ) {
            return;
        }

        const currentSessionIndex = machineData.findIndex(
            (s) => s.id === effectiveActiveSessionId,
        );

        const previousSession =
            currentSessionIndex > 0
                ? machineData[currentSessionIndex - 1]
                : null;

        const currentSetIndex = session.setRecords.length;
        const previousSetRecord =
            previousSession?.setRecords[currentSetIndex] ??
            previousSession?.setRecords[previousSession.setRecords.length - 1];

        dbInstance.SetRecord.add({
            machineId: machine.id,
            sessionId: effectiveActiveSessionId,
            reps: previousSetRecord?.reps ?? 12,
            setNumber: currentSetIndex,
            weight: previousSetRecord?.weight ?? 50,
        });

        if (fromPlanId) {
            touchPlanLastUsed(fromPlanId);
        }
    }

    function removeSet() {
        if (
            !machine?.id ||
            !effectiveActiveSessionId ||
            !session ||
            session.setRecords.length === 0
        ) {
            return;
        }

        const targetId = session.setRecords[session.setRecords.length - 1].id;
        dbInstance.SetRecord.delete(targetId);
    }

    return (
        <TrainingContainer
            title={machine ? getMachineDisplayName(machine, language) : ''}
            headerButtons={
                hasValidId ? (
                    <Link href={`/training/machine/settings?id=${machineId}`}>
                        <IconButton aria-label={t.exercises.settingsAria}>
                            <Settings />
                        </IconButton>
                    </Link>
                ) : null
            }
        >
            {machine === undefined || machineData === undefined ? (
                <MachineDetailSkeleton bigScreenMode={settings.bigScreenMode} />
            ) : machine === null ? (
                <Typography color="text.secondary" sx={{ p: 2 }}>
                    {t.exercises.notFound}
                </Typography>
            ) : (
                <>
                    <Stack
                        sx={{
                            gap: 1,
                            pt: 1,
                            mt: -1,
                            overflow: 'auto',
                            flex: settings.bigScreenMode ? 1 : 3,
                        }}
                    >
                        {session?.setRecords.map((item) => (
                            <SetInput key={item.id} setId={item.id} />
                        ))}
                    </Stack>

                    <Stack
                        direction="row"
                        // HEIGHT HAS TO BE HARDCODED. ICONBUTTON MESSES UP THE CHART OTHERWISE
                        sx={{
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: 40,
                            m: 1,
                            gap: 1,
                        }}
                    >
                        <IconButton
                            aria-label={t.exercises.deleteSessionAria}
                            onClick={removeSession}
                        >
                            <IconTableMinus size="32" />
                        </IconButton>

                        <IconButton
                            aria-label={t.exercises.addSessionAria}
                            onClick={addSession}
                        >
                            <IconTablePlus size="32" />
                        </IconButton>

                        <Divider orientation="vertical" sx={{ mx: 1 }} />

                        <IconButton
                            aria-label={t.exercises.removeSetAria}
                            onClick={removeSet}
                        >
                            <IconGraphOff size="35" />
                        </IconButton>

                        <IconButton
                            aria-label={t.exercises.addSetAria}
                            onClick={addSet}
                        >
                            <IconGraph size="35" />
                        </IconButton>
                    </Stack>

                    <Stack
                        sx={{
                            flex: settings.bigScreenMode ? 2 : 5,
                            overflow: 'auto',
                        }}
                    >
                        <MachineChart
                            data={machineData}
                            activeSessionId={effectiveActiveSessionId}
                            setActiveSessionId={setActiveSessionId}
                        />
                    </Stack>
                </>
            )}
        </TrainingContainer>
    );
}
