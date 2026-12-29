'use client';

import { dbInstance } from '@/database/db';
import { useI18n } from '@/lib/useI18n';
import { Box } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import { useCallback, useMemo } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import HomeWidgetCard from './HomeWidgetCard';

export interface GymCalendarProps {
    gymDates?: string[];
}

function formatDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export default function GymCalendar({ gymDates }: GymCalendarProps) {
    const { dateLocale, t } = useI18n();
    // 1. Subscribe to live updates from Dexie MachineSession using the existing date index
    const liveDateKeys = useLiveQuery(async () => {
        if (gymDates) return [];
        const keys = await dbInstance.MachineSession.orderBy('date').keys();
        return keys as number[];
    }, [gymDates]);

    // 2. Convert Date.now() millisecond timestamps to local YYYY-MM-DD keys
    const activeDateSet = useMemo(() => {
        if (gymDates) {
            return new Set(gymDates);
        }

        if (!liveDateKeys) {
            return new Set<string>();
        }

        const dateKeys = liveDateKeys
            .filter((timestamp) => Boolean(timestamp))
            .map((timestamp) => formatDateKey(new Date(timestamp)));

        return new Set(dateKeys);
    }, [gymDates, liveDateKeys]);

    // 3. Tile class assigner using Set.has() O(1) lookup
    const tileClassName = useCallback(
        ({ date, view }: { date: Date; view: string }) => {
            if (view === 'month' && activeDateSet.has(formatDateKey(date))) {
                return 'gym-day';
            }
            return '';
        },
        [activeDateSet],
    );

    return (
        <HomeWidgetCard>
            <Box
                sx={(theme) => ({
                    width: '100%',
                    minHeight: 310,
                    bgcolor: 'transparent',

                    // Global reset for all borders, outlines, and shadows inside react-calendar
                    '& .react-calendar, & .react-calendar *, & .react-calendar *::before, & .react-calendar *::after':
                        {
                            border: 'none !important',
                            outline: 'none !important',
                            boxShadow: 'none !important',
                        },

                    // 1. Transparent background container & navigation controls
                    '& .react-calendar': {
                        width: '100%',
                        background: 'transparent !important',
                        fontFamily: 'inherit',
                        color: 'inherit',
                    },
                    '& .react-calendar__navigation button': {
                        color: 'inherit',
                        background: 'transparent !important',
                        '&:enabled:hover, &:enabled:focus': {
                            backgroundColor: `${theme.palette.action.hover} !important`,
                        },
                    },

                    // 2. Disable clicking on the month/year header title
                    '& .react-calendar__navigation__label': {
                        pointerEvents: 'none',
                        cursor: 'default',
                    },

                    // 3. Weekdays header
                    '& .react-calendar__month-view__weekdays': {
                        color: theme.palette.text.secondary,
                    },
                    '& .react-calendar__month-view__weekdays__weekday abbr': {
                        textDecoration: 'none',
                    },

                    // 4. Disable click & interaction on standard day tiles
                    '& .react-calendar__tile': {
                        color: 'inherit',
                        background: 'transparent !important',
                        borderRadius: '8px',
                        pointerEvents: 'none',
                        cursor: 'default',
                    },

                    // 5. Highlight Gym Days
                    '& .react-calendar__tile.gym-day': {
                        backgroundColor: `${theme.palette.primary.main} !important`,
                        color: `${theme.palette.primary.contrastText} !important`,
                        fontWeight: 'bold',
                    },

                    // 6. Reset "Today" tile background and border completely
                    '& .react-calendar__tile--now': {
                        background: 'transparent !important',
                    },

                    // 7. Override click/active highlight styles
                    '& .react-calendar__tile--active': {
                        backgroundColor: 'transparent !important',
                        color: 'inherit !important',
                    },
                    '& .react-calendar__tile--active.gym-day': {
                        backgroundColor: `${theme.palette.primary.main} !important`,
                        color: `${theme.palette.primary.contrastText} !important`,
                    },
                })}
            >
                <Calendar
                    locale={dateLocale}
                    prevAriaLabel={t.home.calendarPrevMonth}
                    nextAriaLabel={t.home.calendarNextMonth}
                    prev2AriaLabel={t.home.calendarPrevYear}
                    next2AriaLabel={t.home.calendarNextYear}
                    tileClassName={tileClassName}
                    minDetail="month"
                    maxDetail="month"
                />
            </Box>
        </HomeWidgetCard>
    );
}
