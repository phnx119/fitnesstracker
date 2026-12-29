export type Language = 'de' | 'en';

export const DEFAULT_LANGUAGE: Language = 'de';

export const SUPPORTED_LANGUAGES: readonly {
    code: Language;
    nativeLabel: string;
}[] = [
    { code: 'de', nativeLabel: 'Deutsch' },
    { code: 'en', nativeLabel: 'English' },
] as const;

export function normalizeLanguage(value: unknown): Language {
    return value === 'en' ? 'en' : 'de';
}

export function getDateLocale(language: Language): string {
    return language === 'en' ? 'en-US' : 'de-DE';
}

export function formatShortDate(timestamp: number, language: Language): string {
    return new Date(timestamp).toLocaleDateString(getDateLocale(language), {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
    });
}

export interface TranslationDictionary {
    common: {
        loading: string;
        loadingPage: string;
        save: string;
        name: string;
        home: string;
        back: string;
        close: string;
        closeDialog: string;
        reset: string;
        all: string;
        decrease: string;
        increase: string;
    };
    nav: {
        training: string;
        cs: string;
        personal: string;
        settings: string;
        db: string;
        home: string;
    };
    orientation: {
        rotateToPortrait: string;
    };
    skeletons: {
        loadingPlans: string;
        loadingExercises: string;
        loadingExerciseData: string;
        loadingRecentPlans: string;
        loadingSettings: string;
    };
    home: {
        lastUsedPlans: string;
        noFavoritePlans: string;
        calendarPrevMonth: string;
        calendarNextMonth: string;
        calendarPrevYear: string;
        calendarNextYear: string;
    };
    settings: {
        title: string;
        appearance: string;
        theme: string;
        general: string;
        language: string;
        smallScreenMode: string;
        navigation: string;
        landingPage: string;
        showDbViewer: string;
        showCsTab: string;
        tabTraining: string;
        progressMetric: string;
        metricWeight: string;
        metricE1rm: string;
        tabSettings: string;
        resetSettings: string;
    };
    themes: Record<string, string>;
    personal: {
        title: string;
        overview: string;
        showBiometricData: string;
        bodyWeight: string;
        bodyHeight: string;
        bodyFat: string;
        targetWeight: string;
        calorieGraphPlaceholder: string;
        calorieSubpagePlaceholder: string;
    };
    plans: {
        title: string;
        allExercisesAria: string;
        empty: string;
        createPlan: string;
        editPlan: string;
        notFound: string;
        noExercisesInPlan: string;
        addExercises: string;
        editExercisesAndOrderAria: string;
        planSettingsAria: string;
        showInLastUsed: string;
    };
    planEditor: {
        headerFallback: string;
        headerWithPlan: (planName: string) => string;
        switchViewAria: string;
        tabSelect: string;
        tabOrder: string;
        selectExercisesHeading: string;
        filteredCount: (filtered: number, total: number) => string;
        totalTapToAdd: (count: number) => string;
        exercisesInPlan: (count: number) => string;
        reorderHintShort: string;
        selectMoreHintShort: string;
        planOrderHeading: string;
        exerciseCountBadge: (count: number) => string;
        addedAtPosition: (name: string, position: number) => string;
        removedFromPlan: (name: string) => string;
        movedToPosition: (
            name: string,
            position: number,
            total: number,
        ) => string;
        availableExercisesAria: string;
        selectedExercisesAria: string;
        catalogCardSelectedAria: (name: string, position: number) => string;
        catalogCardUnselectedAria: (name: string) => string;
        noExercisesFound: string;
        resetFilter: string;
        emptyOrderTitle: string;
        emptyOrderDescription: string;
        orderDragHint: string;
        orderSingleHint: string;
        moveUpAria: (name: string) => string;
        moveDownAria: (name: string) => string;
        removeFromPlanAria: (name: string) => string;
        addMoreExercises: string;
    };
    exercises: {
        allTitle: string;
        empty: string;
        noneFound: string;
        createExercise: string;
        editExercise: string;
        notFound: string;
        settingsAria: string;
        searchPlaceholder: string;
        searchAria: string;
        clearSearchAria: string;
        reps: string;
        weight: string;
        deleteSessionAria: string;
        addSessionAria: string;
        removeSetAria: string;
        addSetAria: string;
        presetLabel: (name: string, category: string) => string;
        changePreset: (name: string) => string;
        chooseFromPreset: string;
        selectPreset: string;
        presetPreserveCaption: string;
        presetPreserveNotice: string;
        searchPresetPlaceholder: string;
        noPresetsFound: (query: string) => string;
    };
    imagePicker: {
        selectImage: string;
        selectAnImage: string;
        chooseFileAria: string;
        saveImageAria: string;
        deleteImageAria: string;
    };
    dbViewer: {
        entries: string;
        clearTable: string;
        tableEmpty: (tableName: string) => string;
        deleteEntryTooltip: string;
        confirmDeleteRow: (id: number, tableName: string) => string;
        confirmClearTable: (tableName: string) => string;
    };
    cs: {
        map: string;
        sideSwitchAria: string;
        lineupImageAlt: string;
        inputIconAlt: string;
        ancientCtHeader: string;
        ancientTInstaRed: string;
        start: string;
        end: string;
        posCorner: string;
        posStoneCenter: string;
    };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
    de: {
        common: {
            loading: 'Laden...',
            loadingPage: 'Seite wird geladen',
            save: 'Speichern',
            name: 'Name',
            home: 'Startseite',
            back: 'Zurück',
            close: 'Schließen',
            closeDialog: 'Dialog schließen',
            reset: 'Zurücksetzen',
            all: 'Alle',
            decrease: 'Verringern',
            increase: 'Erhöhen',
        },
        nav: {
            training: 'Training',
            cs: 'CS',
            personal: 'Persönlich',
            settings: 'Einstellungen',
            db: 'DB',
            home: 'Startseite',
        },
        orientation: {
            rotateToPortrait: 'Bitte drehe dein Handy ins Hochformat',
        },
        skeletons: {
            loadingPlans: 'Lade Trainingspläne',
            loadingExercises: 'Lade Übungen',
            loadingExerciseData: 'Lade Übungsdaten',
            loadingRecentPlans: 'Lade zuletzt genutzte Pläne',
            loadingSettings: 'Lade Einstellungen',
        },
        home: {
            lastUsedPlans: 'Zuletzt genutzte Pläne',
            noFavoritePlans: 'Keine favorisierten Pläne.',
            calendarPrevMonth: 'Vorheriger Monat',
            calendarNextMonth: 'Nächster Monat',
            calendarPrevYear: 'Vorheriges Jahr',
            calendarNextYear: 'Nächstes Jahr',
        },
        settings: {
            title: 'Einstellungen',
            appearance: 'Erscheinungsbild',
            theme: 'Design',
            general: 'Allgemein',
            language: 'Sprache',
            smallScreenMode: 'Kompaktmodus',
            navigation: 'Navigation',
            landingPage: 'Startseite',
            showDbViewer: 'Datenbank-Ansicht anzeigen',
            showCsTab: 'CS-Tab anzeigen',
            tabTraining: 'Tab – Training',
            progressMetric: 'Fortschrittsmetrik',
            metricWeight: 'Gewicht',
            metricE1rm: 'E1RM',
            tabSettings: 'Tab – Einstellungen',
            resetSettings: 'Einstellungen zurücksetzen',
        },
        themes: {
            defaultMui: 'Standard',
            monochrome: 'Monochrome',
            monochromeHardcore: 'Monochrome Pro Max',
            emeraldForest: 'Der Grüne',
            midnightSapphire: 'Nass',
        },
        personal: {
            title: 'Persönlich',
            overview: 'Übersicht',
            showBiometricData: 'Biometrische Daten anzeigen',
            bodyWeight: 'Körpergewicht',
            bodyHeight: 'Körpergröße',
            bodyFat: 'Körperfett',
            targetWeight: 'Zielgewicht',
            calorieGraphPlaceholder: 'Kaloriendiagramm-Platzhalter',
            calorieSubpagePlaceholder: 'Kalorien-Unterseite / Weiterleitung',
        },
        plans: {
            title: 'Trainingspläne',
            allExercisesAria: 'Alle Übungen',
            empty: 'Noch keine Pläne erstellt.',
            createPlan: 'Plan erstellen',
            editPlan: 'Plan bearbeiten',
            notFound: 'Plan nicht gefunden.',
            noExercisesInPlan: 'Noch keine Übungen in diesem Plan.',
            addExercises: 'Übungen hinzufügen',
            editExercisesAndOrderAria: 'Übungen und Reihenfolge bearbeiten',
            planSettingsAria: 'Planeinstellungen',
            showInLastUsed: 'In „Zuletzt genutzt“ anzeigen',
        },
        planEditor: {
            headerFallback: 'Übungen',
            headerWithPlan: (planName) => `Übungen · ${planName}`,
            switchViewAria: 'Ansicht wechseln',
            tabSelect: 'Auswählen',
            tabOrder: 'Reihenfolge',
            selectExercisesHeading: 'Übungen auswählen',
            filteredCount: (filtered, total) =>
                `${filtered} von ${total} Übungen`,
            totalTapToAdd: (count) =>
                `${count} Übungen · Tippen zum Hinzufügen`,
            exercisesInPlan: (count) =>
                count === 1 ? '1 Übung im Plan' : `${count} Übungen im Plan`,
            reorderHintShort: 'Reihenfolge per Drag & Drop anpassbar',
            selectMoreHintShort: 'Weitere auswählen oder prüfen',
            planOrderHeading: 'Reihenfolge im Plan',
            exerciseCountBadge: (count) =>
                count === 1 ? '1 Übung' : `${count} Übungen`,
            addedAtPosition: (name, position) =>
                `${name} an Position ${position} hinzugefügt.`,
            removedFromPlan: (name) => `${name} aus dem Plan entfernt.`,
            movedToPosition: (name, position, total) =>
                `${name} an Position ${position} von ${total} verschoben.`,
            availableExercisesAria: 'Verfügbare Übungen',
            selectedExercisesAria:
                'Ausgewählte Übungen in Trainingsreihenfolge',
            catalogCardSelectedAria: (name, position) =>
                `${name}, Position ${position} im Plan, zum Entfernen tippen`,
            catalogCardUnselectedAria: (name) => `${name} zum Plan hinzufügen`,
            noExercisesFound: 'Keine Übungen gefunden.',
            resetFilter: 'Filter zurücksetzen',
            emptyOrderTitle: 'Noch keine Übungen im Plan',
            emptyOrderDescription:
                'Wähle Übungen aus dem Katalog aus, um deinen Trainingsplan zusammenzustellen und zu sortieren.',
            orderDragHint:
                'Am Griff ziehen oder Pfeile nutzen, um die Reihenfolge festzulegen.',
            orderSingleHint:
                'Füge weitere Übungen hinzu, um eine Reihenfolge festzulegen.',
            moveUpAria: (name) => `${name} nach oben verschieben`,
            moveDownAria: (name) => `${name} nach unten verschieben`,
            removeFromPlanAria: (name) => `${name} aus Plan entfernen`,
            addMoreExercises: 'Weitere Übungen hinzufügen',
        },
        exercises: {
            allTitle: 'Alle Übungen',
            empty: 'Noch keine Übungen erstellt.',
            noneFound: 'Keine Übungen gefunden.',
            createExercise: 'Übung erstellen',
            editExercise: 'Übung bearbeiten',
            notFound: 'Übung nicht gefunden.',
            settingsAria: 'Übungseinstellungen',
            searchPlaceholder: 'Übung suchen...',
            searchAria: 'Übungen durchsuchen',
            clearSearchAria: 'Suche leeren',
            reps: 'Wdh.',
            weight: 'Gewicht',
            deleteSessionAria: 'Session löschen',
            addSessionAria: 'Neue Session',
            removeSetAria: 'Satz entfernen',
            addSetAria: 'Satz hinzufügen',
            presetLabel: (name, category) => `Preset: ${name} (${category})`,
            changePreset: (name) => `Preset ändern (${name})`,
            chooseFromPreset: 'Aus Preset wählen',
            selectPreset: 'Preset auswählen',
            presetPreserveCaption:
                'Übernimmt Name und Bild aus einem Preset – bisherige Trainingsdaten bleiben unverändert.',
            presetPreserveNotice:
                'Ändert nur Name und Bild – alle bisherigen Trainingsdaten bleiben erhalten.',
            searchPresetPlaceholder: 'Preset suchen...',
            noPresetsFound: (query) => `Keine Presets für „${query}“ gefunden.`,
        },
        imagePicker: {
            selectImage: 'Bild auswählen',
            selectAnImage: 'Bild auswählen',
            chooseFileAria: 'Bilddatei auswählen',
            saveImageAria: 'Bild speichern',
            deleteImageAria: 'Bild löschen',
        },
        dbViewer: {
            entries: 'Einträge:',
            clearTable: 'Tabelle leeren',
            tableEmpty: (tableName) => `Tabelle \`${tableName}\` ist leer.`,
            deleteEntryTooltip: 'Eintrag löschen',
            confirmDeleteRow: (id, tableName) =>
                `Eintrag #${id} aus '${tableName}' löschen?`,
            confirmClearTable: (tableName) =>
                `ALLE Einträge aus '${tableName}' unwiderruflich löschen?`,
        },
        cs: {
            map: 'Karte',
            sideSwitchAria: 'Teamseite wechseln',
            lineupImageAlt: 'Lineup-Bild',
            inputIconAlt: 'Eingabe-Symbol',
            ancientCtHeader: 'Insta Elbow (links nach rechts; SHIFT WALK S-E)',
            ancientTInstaRed: 'Insta Red (links nach rechts)',
            start: 'Start',
            end: 'Ende',
            posCorner: 'Pos: Ecke',
            posStoneCenter: 'Pos: Stein Mitte',
        },
    },
    en: {
        common: {
            loading: 'Loading...',
            loadingPage: 'Loading page',
            save: 'Save',
            name: 'Name',
            home: 'Home',
            back: 'Back',
            close: 'Close',
            closeDialog: 'Close dialog',
            reset: 'Reset',
            all: 'All',
            decrease: 'Decrease',
            increase: 'Increase',
        },
        nav: {
            training: 'Training',
            cs: 'CS',
            personal: 'Personal',
            settings: 'Settings',
            db: 'DB',
            home: 'Home',
        },
        orientation: {
            rotateToPortrait: 'Please rotate your phone to portrait mode',
        },
        skeletons: {
            loadingPlans: 'Loading workout plans',
            loadingExercises: 'Loading exercises',
            loadingExerciseData: 'Loading exercise data',
            loadingRecentPlans: 'Loading recently used plans',
            loadingSettings: 'Loading settings',
        },
        home: {
            lastUsedPlans: 'Last Used Plans',
            noFavoritePlans: 'No favorite plans.',
            calendarPrevMonth: 'Previous month',
            calendarNextMonth: 'Next month',
            calendarPrevYear: 'Previous year',
            calendarNextYear: 'Next year',
        },
        settings: {
            title: 'Settings',
            appearance: 'Appearance',
            theme: 'Theme',
            general: 'General',
            language: 'Language',
            smallScreenMode: 'Small Screen Mode',
            navigation: 'Navigation',
            landingPage: 'Landing Page',
            showDbViewer: 'Show Database Viewer',
            showCsTab: 'Show CS Tab',
            tabTraining: 'Tab - Training',
            progressMetric: 'Progress Metric',
            metricWeight: 'Weight',
            metricE1rm: 'E1RM',
            tabSettings: 'Tab - Settings',
            resetSettings: 'Reset Settings',
        },
        themes: {
            defaultMui: 'Default',
            monochrome: 'Monochrome',
            monochromeHardcore: 'Monochrome Pro Max',
            emeraldForest: 'Emerald Forest',
            midnightSapphire: 'Midnight Sapphire',
        },
        personal: {
            title: 'Personal',
            overview: 'Overview',
            showBiometricData: 'Show Biometric Data',
            bodyWeight: 'Body Weight',
            bodyHeight: 'Body Height',
            bodyFat: 'Body Fat',
            targetWeight: 'Target Weight',
            calorieGraphPlaceholder: 'Calorie graph placeholder',
            calorieSubpagePlaceholder: 'Calorie subpage access / rerouting',
        },
        plans: {
            title: 'Workout Plans',
            allExercisesAria: 'All exercises',
            empty: 'No plans created yet.',
            createPlan: 'Create Plan',
            editPlan: 'Edit Plan',
            notFound: 'Plan not found.',
            noExercisesInPlan: 'No exercises in this plan yet.',
            addExercises: 'Add exercises',
            editExercisesAndOrderAria: 'Edit exercises and order',
            planSettingsAria: 'Plan settings',
            showInLastUsed: 'Show in last used',
        },
        planEditor: {
            headerFallback: 'Exercises',
            headerWithPlan: (planName) => `Exercises · ${planName}`,
            switchViewAria: 'Switch view',
            tabSelect: 'Select',
            tabOrder: 'Order',
            selectExercisesHeading: 'Select exercises',
            filteredCount: (filtered, total) =>
                `${filtered} of ${total} exercises`,
            totalTapToAdd: (count) => `${count} exercises · Tap to add`,
            exercisesInPlan: (count) =>
                count === 1
                    ? '1 exercise in plan'
                    : `${count} exercises in plan`,
            reorderHintShort: 'Reorder via drag & drop',
            selectMoreHintShort: 'Select more or review',
            planOrderHeading: 'Plan order',
            exerciseCountBadge: (count) =>
                count === 1 ? '1 exercise' : `${count} exercises`,
            addedAtPosition: (name, position) =>
                `${name} added at position ${position}.`,
            removedFromPlan: (name) => `${name} removed from plan.`,
            movedToPosition: (name, position, total) =>
                `${name} moved to position ${position} of ${total}.`,
            availableExercisesAria: 'Available exercises',
            selectedExercisesAria: 'Selected exercises in workout order',
            catalogCardSelectedAria: (name, position) =>
                `${name}, position ${position} in plan, tap to remove`,
            catalogCardUnselectedAria: (name) => `Add ${name} to plan`,
            noExercisesFound: 'No exercises found.',
            resetFilter: 'Reset filter',
            emptyOrderTitle: 'No exercises in plan yet',
            emptyOrderDescription:
                'Select exercises from the catalog to build and order your workout plan.',
            orderDragHint: 'Drag the handle or use arrows to set the order.',
            orderSingleHint: 'Add more exercises to set an order.',
            moveUpAria: (name) => `Move ${name} up`,
            moveDownAria: (name) => `Move ${name} down`,
            removeFromPlanAria: (name) => `Remove ${name} from plan`,
            addMoreExercises: 'Add more exercises',
        },
        exercises: {
            allTitle: 'All Exercises',
            empty: 'No exercises created yet.',
            noneFound: 'No exercises found.',
            createExercise: 'Create Exercise',
            editExercise: 'Edit Exercise',
            notFound: 'Exercise not found.',
            settingsAria: 'Exercise settings',
            searchPlaceholder: 'Search exercise...',
            searchAria: 'Search exercises',
            clearSearchAria: 'Clear search',
            reps: 'Reps',
            weight: 'Weight',
            deleteSessionAria: 'Delete session',
            addSessionAria: 'New session',
            removeSetAria: 'Remove set',
            addSetAria: 'Add set',
            presetLabel: (name, category) => `Preset: ${name} (${category})`,
            changePreset: (name) => `Change preset (${name})`,
            chooseFromPreset: 'Choose from preset',
            selectPreset: 'Select preset',
            presetPreserveCaption:
                'Applies name and image from a preset – existing workout data remains unchanged.',
            presetPreserveNotice:
                'Only changes name and image – all existing workout data is preserved.',
            searchPresetPlaceholder: 'Search presets...',
            noPresetsFound: (query) => `No presets found for "${query}".`,
        },
        imagePicker: {
            selectImage: 'Select Image',
            selectAnImage: 'Select an image',
            chooseFileAria: 'Choose image file',
            saveImageAria: 'Save image',
            deleteImageAria: 'Delete image',
        },
        dbViewer: {
            entries: 'Entries:',
            clearTable: 'Clear Table',
            tableEmpty: (tableName) => `Table \`${tableName}\` is empty.`,
            deleteEntryTooltip: 'Delete entry',
            confirmDeleteRow: (id, tableName) =>
                `Delete entry #${id} from '${tableName}'?`,
            confirmClearTable: (tableName) =>
                `Permanently delete ALL entries from '${tableName}'?`,
        },
        cs: {
            map: 'Map',
            sideSwitchAria: 'Switch team side',
            lineupImageAlt: 'Lineup image',
            inputIconAlt: 'Input icon',
            ancientCtHeader: 'Insta Elbow (left to right; SHIFT WALK S-E)',
            ancientTInstaRed: 'Insta Red (left to right)',
            start: 'Start',
            end: 'End',
            posCorner: 'Pos: Corner',
            posStoneCenter: 'Pos: Stone center',
        },
    },
};

export function getTranslations(language: Language): TranslationDictionary {
    return TRANSLATIONS[language] ?? TRANSLATIONS[DEFAULT_LANGUAGE];
}
