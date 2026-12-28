export type ExerciseCategory =
    'Brust' | 'Rücken' | 'Schultern' | 'Beine' | 'Bizeps' | 'Trizeps' | 'Bauch';

export interface ExercisePreset {
    id: string;
    name: string;
    category: ExerciseCategory;
    image: string;
    aliases: string[];
}

export const EXERCISE_CATEGORIES: readonly ExerciseCategory[] = [
    'Brust',
    'Rücken',
    'Schultern',
    'Beine',
    'Bizeps',
    'Trizeps',
    'Bauch',
] as const;

export const EXERCISE_PRESETS: readonly ExercisePreset[] = [
    // Brust
    {
        id: 'bankdruecken',
        name: 'Bankdrücken',
        category: 'Brust',
        image: '/exercisePresets/bankdruecken.svg',
        aliases: ['bench press', 'flachbank', 'langhantel', 'chest', 'brust'],
    },
    {
        id: 'schraegbankdruecken',
        name: 'Schrägbankdrücken',
        category: 'Brust',
        image: '/exercisePresets/schraegbankdruecken.svg',
        aliases: ['incline bench press', 'obere brust', 'incline', 'brust'],
    },
    {
        id: 'kurzhantel-bankdruecken',
        name: 'Kurzhantel-Bankdrücken',
        category: 'Brust',
        image: '/exercisePresets/kurzhantel-bankdruecken.svg',
        aliases: [
            'dumbbell bench press',
            'kh bankdrücken',
            'kurzhantel',
            'brust',
        ],
    },
    {
        id: 'brustpresse',
        name: 'Brustpresse',
        category: 'Brust',
        image: '/exercisePresets/brustpresse.svg',
        aliases: ['chest press', 'maschine', 'brust'],
    },
    {
        id: 'butterfly',
        name: 'Butterfly',
        category: 'Brust',
        image: '/exercisePresets/butterfly.svg',
        aliases: ['pec deck', 'fliegende', 'chest fly', 'brust'],
    },
    {
        id: 'kabelzug-fliegende',
        name: 'Kabelzug Fliegende',
        category: 'Brust',
        image: '/exercisePresets/kabelzug-fliegende.svg',
        aliases: ['cable crossover', 'cable fly', 'kabel', 'brust'],
    },
    {
        id: 'dips',
        name: 'Dips',
        category: 'Brust',
        image: '/exercisePresets/dips.svg',
        aliases: ['barren', 'brustdips', 'trizeps', 'brust'],
    },

    // Rücken
    {
        id: 'latzug',
        name: 'Latzug',
        category: 'Rücken',
        image: '/exercisePresets/latzug.svg',
        aliases: ['lat pulldown', 'latissimus', 'kabelzug', 'rücken'],
    },
    {
        id: 'klimmzuege',
        name: 'Klimmzüge',
        category: 'Rücken',
        image: '/exercisePresets/klimmzuege.svg',
        aliases: ['pull ups', 'pullups', 'chin ups', 'lat', 'rücken'],
    },
    {
        id: 'rudern-kabelzug',
        name: 'Rudern am Kabelzug',
        category: 'Rücken',
        image: '/exercisePresets/rudern-kabelzug.svg',
        aliases: [
            'seated cable row',
            'sitzendes rudern',
            'kabelrudern',
            'rücken',
        ],
    },
    {
        id: 'rudermaschine',
        name: 'Rudermaschine',
        category: 'Rücken',
        image: '/exercisePresets/rudermaschine.svg',
        aliases: ['chest supported row', 'machine row', 't-bar', 'rücken'],
    },
    {
        id: 'langhantelrudern',
        name: 'Langhantelrudern',
        category: 'Rücken',
        image: '/exercisePresets/langhantelrudern.svg',
        aliases: [
            'barbell row',
            'bent over row',
            'vorgebeugtes rudern',
            'rücken',
        ],
    },
    {
        id: 'kurzhantelrudern',
        name: 'Kurzhantelrudern',
        category: 'Rücken',
        image: '/exercisePresets/kurzhantelrudern.svg',
        aliases: ['dumbbell row', 'einarmiges rudern', 'kh rudern', 'rücken'],
    },
    {
        id: 'kreuzheben',
        name: 'Kreuzheben',
        category: 'Rücken',
        image: '/exercisePresets/kreuzheben.svg',
        aliases: ['deadlift', 'unterer rücken', 'langhantel', 'rücken'],
    },
    {
        id: 'rueckenstrecker',
        name: 'Rückenstrecker',
        category: 'Rücken',
        image: '/exercisePresets/rueckenstrecker.svg',
        aliases: ['hyperextensions', 'back extension', 'unterer rücken'],
    },

    // Schultern
    {
        id: 'schulterdruecken',
        name: 'Schulterdrücken',
        category: 'Schultern',
        image: '/exercisePresets/schulterdruecken.svg',
        aliases: [
            'overhead press',
            'shoulder press',
            'military press',
            'ohp',
            'schulter',
        ],
    },
    {
        id: 'kurzhantel-schulterdruecken',
        name: 'Kurzhantel-Schulterdrücken',
        category: 'Schultern',
        image: '/exercisePresets/kurzhantel-schulterdruecken.svg',
        aliases: ['dumbbell shoulder press', 'kh schulterdrücken', 'schulter'],
    },
    {
        id: 'seitheben',
        name: 'Seitheben',
        category: 'Schultern',
        image: '/exercisePresets/seitheben.svg',
        aliases: [
            'lateral raise',
            'side raise',
            'seitliche schulter',
            'schulter',
        ],
    },
    {
        id: 'reverse-butterfly',
        name: 'Reverse Butterfly',
        category: 'Schultern',
        image: '/exercisePresets/reverse-butterfly.svg',
        aliases: [
            'rear delt fly',
            'hintere schulter',
            'reverse fly',
            'schulter',
        ],
    },
    {
        id: 'face-pulls',
        name: 'Face Pulls',
        category: 'Schultern',
        image: '/exercisePresets/face-pulls.svg',
        aliases: ['hintere schulter', 'kabelzug', 'rotatoren', 'schulter'],
    },
    {
        id: 'frontheben',
        name: 'Frontheben',
        category: 'Schultern',
        image: '/exercisePresets/frontheben.svg',
        aliases: ['front raise', 'vordere schulter', 'schulter'],
    },
    {
        id: 'shrugs',
        name: 'Shrugs',
        category: 'Schultern',
        image: '/exercisePresets/shrugs.svg',
        aliases: ['nackenziehen', 'trapezius', 'nacken', 'schulter'],
    },

    // Beine & Po
    {
        id: 'kniebeugen',
        name: 'Kniebeugen',
        category: 'Beine',
        image: '/exercisePresets/kniebeugen.svg',
        aliases: ['squats', 'back squat', 'langhantel', 'quadrizeps', 'beine'],
    },
    {
        id: 'beinpresse',
        name: 'Beinpresse',
        category: 'Beine',
        image: '/exercisePresets/beinpresse.svg',
        aliases: ['leg press', '45 grad', 'quadrizeps', 'beine'],
    },
    {
        id: 'hackenschmidt',
        name: 'Hackenschmidt',
        category: 'Beine',
        image: '/exercisePresets/hackenschmidt.svg',
        aliases: ['hack squat', 'kniebeugenmaschine', 'quadrizeps', 'beine'],
    },
    {
        id: 'beinstrecker',
        name: 'Beinstrecker',
        category: 'Beine',
        image: '/exercisePresets/beinstrecker.svg',
        aliases: ['leg extension', 'quadrizeps', 'oberschenkel', 'beine'],
    },
    {
        id: 'beinbeuger',
        name: 'Beinbeuger',
        category: 'Beine',
        image: '/exercisePresets/beinbeuger.svg',
        aliases: ['leg curl', 'hamstrings', 'beinbizeps', 'beine'],
    },
    {
        id: 'rumaenisches-kreuzheben',
        name: 'Rumänisches Kreuzheben',
        category: 'Beine',
        image: '/exercisePresets/rumaenisches-kreuzheben.svg',
        aliases: ['rdl', 'romanian deadlift', 'hamstrings', 'po', 'beine'],
    },
    {
        id: 'ausfallschritte',
        name: 'Ausfallschritte',
        category: 'Beine',
        image: '/exercisePresets/ausfallschritte.svg',
        aliases: ['lunges', 'walking lunges', 'po', 'beine'],
    },
    {
        id: 'bulgarian-split-squats',
        name: 'Bulgarian Split Squats',
        category: 'Beine',
        image: '/exercisePresets/bulgarian-split-squats.svg',
        aliases: ['split squat', 'einbeinige kniebeugen', 'po', 'beine'],
    },
    {
        id: 'hip-thrust',
        name: 'Hip Thrust',
        category: 'Beine',
        image: '/exercisePresets/hip-thrust.svg',
        aliases: ['glute bridge', 'hüftheben', 'po', 'gesäß', 'beine'],
    },
    {
        id: 'abduktoren',
        name: 'Abduktoren',
        category: 'Beine',
        image: '/exercisePresets/abduktoren.svg',
        aliases: ['hip abduction', 'äußere oberschenkel', 'po', 'beine'],
    },
    {
        id: 'adduktoren',
        name: 'Adduktoren',
        category: 'Beine',
        image: '/exercisePresets/adduktoren.svg',
        aliases: ['hip adduction', 'innere oberschenkel', 'beine'],
    },
    {
        id: 'wadenheben',
        name: 'Wadenheben',
        category: 'Beine',
        image: '/exercisePresets/wadenheben.svg',
        aliases: ['calf raise', 'waden', 'beine'],
    },

    // Bizeps
    {
        id: 'bizepscurls',
        name: 'Bizepscurls',
        category: 'Bizeps',
        image: '/exercisePresets/bizepscurls.svg',
        aliases: [
            'bicep curls',
            'kurzhantelcurls',
            'langhantelcurls',
            'arme',
            'bizeps',
        ],
    },
    {
        id: 'hammercurls',
        name: 'Hammercurls',
        category: 'Bizeps',
        image: '/exercisePresets/hammercurls.svg',
        aliases: ['hammer curls', 'unterarm', 'arme', 'bizeps'],
    },
    {
        id: 'preacher-curls',
        name: 'Preacher Curls',
        category: 'Bizeps',
        image: '/exercisePresets/preacher-curls.svg',
        aliases: [
            'scott curls',
            'scott bank',
            'bizepsmaschine',
            'arme',
            'bizeps',
        ],
    },
    {
        id: 'kabelcurls',
        name: 'Kabelcurls',
        category: 'Bizeps',
        image: '/exercisePresets/kabelcurls.svg',
        aliases: ['cable curls', 'kabelzug', 'arme', 'bizeps'],
    },

    // Trizeps
    {
        id: 'trizepsdruecken-kabelzug',
        name: 'Trizepsdrücken am Kabelzug',
        category: 'Trizeps',
        image: '/exercisePresets/trizepsdruecken-kabelzug.svg',
        aliases: [
            'triceps pushdown',
            'pushdown',
            'kabelzug',
            'arme',
            'trizeps',
        ],
    },
    {
        id: 'french-press',
        name: 'French Press',
        category: 'Trizeps',
        image: '/exercisePresets/french-press.svg',
        aliases: [
            'skull crushers',
            'stirndrücken',
            'sz-stange',
            'arme',
            'trizeps',
        ],
    },
    {
        id: 'trizeps-ueberkopf',
        name: 'Trizeps Überkopfdrücken',
        category: 'Trizeps',
        image: '/exercisePresets/trizeps-ueberkopf.svg',
        aliases: ['overhead triceps extension', 'kabelzug', 'arme', 'trizeps'],
    },

    // Bauch
    {
        id: 'bauchpresse',
        name: 'Bauchpresse',
        category: 'Bauch',
        image: '/exercisePresets/bauchpresse.svg',
        aliases: [
            'crunches',
            'ab crunch',
            'bauchmaschine',
            'abs',
            'core',
            'bauch',
        ],
    },
    {
        id: 'beinheben',
        name: 'Beinheben',
        category: 'Bauch',
        image: '/exercisePresets/beinheben.svg',
        aliases: ['leg raise', 'hanging leg raise', 'abs', 'core', 'bauch'],
    },
    {
        id: 'plank',
        name: 'Plank',
        category: 'Bauch',
        image: '/exercisePresets/plank.svg',
        aliases: ['unterarmstütz', 'abs', 'core', 'bauch'],
    },
] as const;

const PRESET_MAP = new Map<string, ExercisePreset>(
    EXERCISE_PRESETS.map((preset) => [preset.id, preset]),
);

export function getExercisePresetById(
    presetId?: string | null,
): ExercisePreset | undefined {
    if (!presetId) return undefined;
    return PRESET_MAP.get(presetId);
}

export function normalizeSearchText(input: string): string {
    return input
        .toLowerCase()
        .trim()
        .replace(/ä/g, 'ae')
        .replace(/ö/g, 'oe')
        .replace(/ü/g, 'ue')
        .replace(/ß/g, 'ss')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function tokenizeQuery(query: string): string[] {
    return normalizeSearchText(query).split(/\s+/).filter(Boolean);
}

export function matchesPresetSearch(
    preset: ExercisePreset,
    query: string,
): boolean {
    const tokens = tokenizeQuery(query);
    if (tokens.length === 0) return true;

    const haystack = normalizeSearchText(
        `${preset.name} ${preset.category} ${preset.aliases.join(' ')}`,
    );
    return tokens.every((token) => haystack.includes(token));
}

export function matchesMachineSearch(
    machine: { name: string; presetId?: string },
    query: string,
): boolean {
    const tokens = tokenizeQuery(query);
    if (tokens.length === 0) return true;

    const preset = getExercisePresetById(machine.presetId);
    const haystack = normalizeSearchText(
        preset
            ? `${machine.name} ${preset.name} ${preset.category} ${preset.aliases.join(' ')}`
            : machine.name,
    );
    return tokens.every((token) => haystack.includes(token));
}
