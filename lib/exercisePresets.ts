import type { Language } from '@/lib/i18n';

export type ExerciseCategory =
    'Brust' | 'Rücken' | 'Schultern' | 'Beine' | 'Bizeps' | 'Trizeps' | 'Bauch';

export interface ExercisePreset {
    id: string;
    name: string;
    nameEn: string;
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

export const EXERCISE_CATEGORY_LABELS: Record<
    ExerciseCategory,
    Record<Language, string>
> = {
    Brust: { de: 'Brust', en: 'Chest' },
    Rücken: { de: 'Rücken', en: 'Back' },
    Schultern: { de: 'Schultern', en: 'Shoulders' },
    Beine: { de: 'Beine', en: 'Legs' },
    Bizeps: { de: 'Bizeps', en: 'Biceps' },
    Trizeps: { de: 'Trizeps', en: 'Triceps' },
    Bauch: { de: 'Bauch', en: 'Abs' },
};

export function getCategoryLabel(
    category: ExerciseCategory,
    language: Language,
): string {
    return EXERCISE_CATEGORY_LABELS[category]?.[language] ?? category;
}

export function getPresetName(
    preset: ExercisePreset,
    language: Language,
): string {
    return language === 'en' ? preset.nameEn : preset.name;
}

export const EXERCISE_PRESETS: readonly ExercisePreset[] = [
    // Brust
    {
        id: 'bankdruecken',
        name: 'Bankdrücken',
        nameEn: 'Bench Press',
        category: 'Brust',
        image: '/exercisePresets/bankdruecken.svg',
        aliases: ['bench press', 'flachbank', 'langhantel', 'chest', 'brust'],
    },
    {
        id: 'schraegbankdruecken',
        name: 'Schrägbankdrücken',
        nameEn: 'Incline Bench Press',
        category: 'Brust',
        image: '/exercisePresets/schraegbankdruecken.svg',
        aliases: ['incline bench press', 'obere brust', 'incline', 'brust'],
    },
    {
        id: 'kurzhantel-bankdruecken',
        name: 'Kurzhantel-Bankdrücken',
        nameEn: 'Dumbbell Bench Press',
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
        id: 'kurzhantel-schraegbankdruecken',
        name: 'Kurzhantel-Schrägbankdrücken',
        nameEn: 'Incline Dumbbell Press',
        category: 'Brust',
        image: '/exercisePresets/kurzhantel-schraegbankdruecken.svg',
        aliases: [
            'incline dumbbell press',
            'kh schrägbankdrücken',
            'kh schrägbank',
            'obere brust',
            'kurzhantel',
            'brust',
        ],
    },
    {
        id: 'brustpresse',
        name: 'Brustpresse',
        nameEn: 'Chest Press',
        category: 'Brust',
        image: '/exercisePresets/brustpresse.svg',
        aliases: ['chest press', 'maschine', 'brust'],
    },
    {
        id: 'schraegbank-brustpresse',
        name: 'Schrägbank-Brustpresse',
        nameEn: 'Incline Chest Press',
        category: 'Brust',
        image: '/exercisePresets/schraegbank-brustpresse.svg',
        aliases: [
            'incline chest press',
            'incline press machine',
            'obere brust',
            'brustpresse',
            'maschine',
            'brust',
        ],
    },
    {
        id: 'butterfly',
        name: 'Butterfly',
        nameEn: 'Pec Deck',
        category: 'Brust',
        image: '/exercisePresets/butterfly.svg',
        aliases: ['pec deck', 'fliegende', 'chest fly', 'brust'],
    },
    {
        id: 'kabelzug-fliegende',
        name: 'Kabelzug Fliegende',
        nameEn: 'Cable Crossover',
        category: 'Brust',
        image: '/exercisePresets/kabelzug-fliegende.svg',
        aliases: ['cable crossover', 'cable fly', 'kabel', 'brust'],
    },
    {
        id: 'dips',
        name: 'Dips',
        nameEn: 'Dips',
        category: 'Brust',
        image: '/exercisePresets/dips.svg',
        aliases: ['barren', 'brustdips', 'trizeps', 'brust'],
    },
    {
        id: 'liegestuetze',
        name: 'Liegestütze',
        nameEn: 'Push-Ups',
        category: 'Brust',
        image: '/exercisePresets/liegestuetze.svg',
        aliases: ['push ups', 'pushups', 'eigengewicht', 'bodyweight', 'brust'],
    },

    // Rücken
    {
        id: 'latzug',
        name: 'Latzug',
        nameEn: 'Lat Pulldown',
        category: 'Rücken',
        image: '/exercisePresets/latzug.svg',
        aliases: ['lat pulldown', 'latissimus', 'kabelzug', 'rücken'],
    },
    {
        id: 'enger-latzug',
        name: 'Enger Latzug',
        nameEn: 'Close-Grip Lat Pulldown',
        category: 'Rücken',
        image: '/exercisePresets/enger-latzug.svg',
        aliases: [
            'close grip lat pulldown',
            'v-griff',
            'latzug eng',
            'latissimus',
            'kabelzug',
            'rücken',
        ],
    },
    {
        id: 'klimmzuege',
        name: 'Klimmzüge',
        nameEn: 'Pull-Ups',
        category: 'Rücken',
        image: '/exercisePresets/klimmzuege.svg',
        aliases: ['pull ups', 'pullups', 'chin ups', 'lat', 'rücken'],
    },
    {
        id: 'rudern-kabelzug',
        name: 'Rudern am Kabelzug',
        nameEn: 'Seated Cable Row',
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
        nameEn: 'Seated Row Machine',
        category: 'Rücken',
        image: '/exercisePresets/rudermaschine.svg',
        aliases: ['chest supported row', 'machine row', 't-bar', 'rücken'],
    },
    {
        id: 't-bar-rudern',
        name: 'T-Bar Rudern',
        nameEn: 'T-Bar Row',
        category: 'Rücken',
        image: '/exercisePresets/t-bar-rudern.svg',
        aliases: [
            't-bar row',
            'landmine row',
            'rudern',
            'mittlerer rücken',
            'rücken',
        ],
    },
    {
        id: 'langhantelrudern',
        name: 'Langhantelrudern',
        nameEn: 'Barbell Row',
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
        nameEn: 'Dumbbell Row',
        category: 'Rücken',
        image: '/exercisePresets/kurzhantelrudern.svg',
        aliases: ['dumbbell row', 'einarmiges rudern', 'kh rudern', 'rücken'],
    },
    {
        id: 'ueberzuege-kabelzug',
        name: 'Überzüge am Kabelzug',
        nameEn: 'Straight-Arm Pulldown',
        category: 'Rücken',
        image: '/exercisePresets/ueberzuege-kabelzug.svg',
        aliases: [
            'straight arm pulldown',
            'lat pullover',
            'pullover',
            'kabelzug',
            'lat',
            'rücken',
        ],
    },
    {
        id: 'kreuzheben',
        name: 'Kreuzheben',
        nameEn: 'Deadlift',
        category: 'Rücken',
        image: '/exercisePresets/kreuzheben.svg',
        aliases: ['deadlift', 'unterer rücken', 'langhantel', 'rücken'],
    },
    {
        id: 'rueckenstrecker',
        name: 'Rückenstrecker',
        nameEn: 'Back Extension',
        category: 'Rücken',
        image: '/exercisePresets/rueckenstrecker.svg',
        aliases: ['hyperextensions', 'back extension', 'unterer rücken'],
    },

    // Schultern
    {
        id: 'schulterdruecken',
        name: 'Schulterdrücken',
        nameEn: 'Overhead Press',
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
        nameEn: 'Dumbbell Shoulder Press',
        category: 'Schultern',
        image: '/exercisePresets/kurzhantel-schulterdruecken.svg',
        aliases: ['dumbbell shoulder press', 'kh schulterdrücken', 'schulter'],
    },
    {
        id: 'schulterpresse',
        name: 'Schulterpresse',
        nameEn: 'Shoulder Press Machine',
        category: 'Schultern',
        image: '/exercisePresets/schulterpresse.svg',
        aliases: [
            'shoulder press machine',
            'schultermaschine',
            'overhead press machine',
            'maschine',
            'schulter',
        ],
    },
    {
        id: 'seitheben',
        name: 'Seitheben',
        nameEn: 'Lateral Raise',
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
        id: 'seitheben-maschine',
        name: 'Seitheben-Maschine',
        nameEn: 'Lateral Raise Machine',
        category: 'Schultern',
        image: '/exercisePresets/seitheben-maschine.svg',
        aliases: [
            'lateral raise machine',
            'seithebemaschine',
            'seitliche schulter',
            'maschine',
            'schulter',
        ],
    },
    {
        id: 'seitheben-kabelzug',
        name: 'Seitheben am Kabelzug',
        nameEn: 'Cable Lateral Raise',
        category: 'Schultern',
        image: '/exercisePresets/seitheben-kabelzug.svg',
        aliases: [
            'cable lateral raise',
            'einarmig',
            'kabelzug',
            'seitliche schulter',
            'schulter',
        ],
    },
    {
        id: 'reverse-butterfly',
        name: 'Reverse Butterfly',
        nameEn: 'Rear Delt Fly',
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
        nameEn: 'Face Pulls',
        category: 'Schultern',
        image: '/exercisePresets/face-pulls.svg',
        aliases: ['hintere schulter', 'kabelzug', 'rotatoren', 'schulter'],
    },
    {
        id: 'frontheben',
        name: 'Frontheben',
        nameEn: 'Front Raise',
        category: 'Schultern',
        image: '/exercisePresets/frontheben.svg',
        aliases: ['front raise', 'vordere schulter', 'schulter'],
    },
    {
        id: 'shrugs',
        name: 'Shrugs',
        nameEn: 'Shrugs',
        category: 'Schultern',
        image: '/exercisePresets/shrugs.svg',
        aliases: ['nackenziehen', 'trapezius', 'nacken', 'schulter'],
    },

    // Beine & Po
    {
        id: 'kniebeugen',
        name: 'Kniebeugen',
        nameEn: 'Squats',
        category: 'Beine',
        image: '/exercisePresets/kniebeugen.svg',
        aliases: ['squats', 'back squat', 'langhantel', 'quadrizeps', 'beine'],
    },
    {
        id: 'multipresse-kniebeugen',
        name: 'Multipresse Kniebeugen',
        nameEn: 'Smith Machine Squat',
        category: 'Beine',
        image: '/exercisePresets/multipresse-kniebeugen.svg',
        aliases: [
            'smith machine squat',
            'smith squat',
            'multipresse',
            'quadrizeps',
            'beine',
        ],
    },
    {
        id: 'beinpresse',
        name: 'Beinpresse',
        nameEn: 'Leg Press',
        category: 'Beine',
        image: '/exercisePresets/beinpresse.svg',
        aliases: ['leg press', '45 grad', 'quadrizeps', 'beine'],
    },
    {
        id: 'hackenschmidt',
        name: 'Hackenschmidt',
        nameEn: 'Hack Squat',
        category: 'Beine',
        image: '/exercisePresets/hackenschmidt.svg',
        aliases: ['hack squat', 'kniebeugenmaschine', 'quadrizeps', 'beine'],
    },
    {
        id: 'beinstrecker',
        name: 'Beinstrecker',
        nameEn: 'Leg Extension',
        category: 'Beine',
        image: '/exercisePresets/beinstrecker.svg',
        aliases: ['leg extension', 'quadrizeps', 'oberschenkel', 'beine'],
    },
    {
        id: 'beinbeuger',
        name: 'Beinbeuger',
        nameEn: 'Leg Curl',
        category: 'Beine',
        image: '/exercisePresets/beinbeuger.svg',
        aliases: ['leg curl', 'hamstrings', 'beinbizeps', 'beine'],
    },
    {
        id: 'beinbeuger-sitzend',
        name: 'Beinbeuger sitzend',
        nameEn: 'Seated Leg Curl',
        category: 'Beine',
        image: '/exercisePresets/beinbeuger-sitzend.svg',
        aliases: [
            'seated leg curl',
            'leg curl',
            'hamstrings',
            'beinbizeps',
            'maschine',
            'beine',
        ],
    },
    {
        id: 'rumaenisches-kreuzheben',
        name: 'Rumänisches Kreuzheben',
        nameEn: 'Romanian Deadlift',
        category: 'Beine',
        image: '/exercisePresets/rumaenisches-kreuzheben.svg',
        aliases: ['rdl', 'romanian deadlift', 'hamstrings', 'po', 'beine'],
    },
    {
        id: 'ausfallschritte',
        name: 'Ausfallschritte',
        nameEn: 'Lunges',
        category: 'Beine',
        image: '/exercisePresets/ausfallschritte.svg',
        aliases: ['lunges', 'walking lunges', 'po', 'beine'],
    },
    {
        id: 'bulgarian-split-squats',
        name: 'Bulgarian Split Squats',
        nameEn: 'Bulgarian Split Squats',
        category: 'Beine',
        image: '/exercisePresets/bulgarian-split-squats.svg',
        aliases: ['split squat', 'einbeinige kniebeugen', 'po', 'beine'],
    },
    {
        id: 'hip-thrust',
        name: 'Hip Thrust',
        nameEn: 'Hip Thrust',
        category: 'Beine',
        image: '/exercisePresets/hip-thrust.svg',
        aliases: ['glute bridge', 'hüftheben', 'po', 'gesäß', 'beine'],
    },
    {
        id: 'glute-kickbacks',
        name: 'Glute Kickbacks',
        nameEn: 'Glute Kickbacks',
        category: 'Beine',
        image: '/exercisePresets/glute-kickbacks.svg',
        aliases: [
            'cable kickbacks',
            'po kickbacks',
            'gesäß',
            'po',
            'kabelzug',
            'beine',
        ],
    },
    {
        id: 'abduktoren',
        name: 'Abduktoren',
        nameEn: 'Hip Abduction',
        category: 'Beine',
        image: '/exercisePresets/abduktoren.svg',
        aliases: ['hip abduction', 'äußere oberschenkel', 'po', 'beine'],
    },
    {
        id: 'adduktoren',
        name: 'Adduktoren',
        nameEn: 'Hip Adduction',
        category: 'Beine',
        image: '/exercisePresets/adduktoren.svg',
        aliases: ['hip adduction', 'innere oberschenkel', 'beine'],
    },
    {
        id: 'wadenheben',
        name: 'Wadenheben',
        nameEn: 'Calf Raise',
        category: 'Beine',
        image: '/exercisePresets/wadenheben.svg',
        aliases: ['calf raise', 'waden', 'beine'],
    },
    {
        id: 'wadenheben-sitzend',
        name: 'Wadenheben sitzend',
        nameEn: 'Seated Calf Raise',
        category: 'Beine',
        image: '/exercisePresets/wadenheben-sitzend.svg',
        aliases: [
            'seated calf raise',
            'wadenmaschine',
            'waden',
            'maschine',
            'beine',
        ],
    },

    // Bizeps
    {
        id: 'bizepscurls',
        name: 'Bizepscurls',
        nameEn: 'Bicep Curls',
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
        nameEn: 'Hammer Curls',
        category: 'Bizeps',
        image: '/exercisePresets/hammercurls.svg',
        aliases: ['hammer curls', 'unterarm', 'arme', 'bizeps'],
    },
    {
        id: 'preacher-curls',
        name: 'Preacher Curls',
        nameEn: 'Preacher Curls',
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
        id: 'bizeps-maschine',
        name: 'Bizeps-Maschine',
        nameEn: 'Bicep Curl Machine',
        category: 'Bizeps',
        image: '/exercisePresets/bizeps-maschine.svg',
        aliases: [
            'bicep curl machine',
            'arm curl machine',
            'preacher curl machine',
            'curl maschine',
            'maschine',
            'arme',
            'bizeps',
        ],
    },
    {
        id: 'kabelcurls',
        name: 'Kabelcurls',
        nameEn: 'Cable Curls',
        category: 'Bizeps',
        image: '/exercisePresets/kabelcurls.svg',
        aliases: ['cable curls', 'kabelzug', 'arme', 'bizeps'],
    },
    {
        id: 'schraegbank-curls',
        name: 'Schrägbank-Curls',
        nameEn: 'Incline Dumbbell Curls',
        category: 'Bizeps',
        image: '/exercisePresets/schraegbank-curls.svg',
        aliases: [
            'incline dumbbell curls',
            'incline curls',
            'kurzhantel',
            'arme',
            'bizeps',
        ],
    },
    {
        id: 'konzentrationscurls',
        name: 'Konzentrationscurls',
        nameEn: 'Concentration Curls',
        category: 'Bizeps',
        image: '/exercisePresets/konzentrationscurls.svg',
        aliases: [
            'concentration curls',
            'einarmig',
            'kurzhantel',
            'arme',
            'bizeps',
        ],
    },

    // Trizeps
    {
        id: 'trizepsdruecken-kabelzug',
        name: 'Trizepsdrücken am Kabelzug',
        nameEn: 'Triceps Pushdown',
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
        id: 'trizeps-maschine',
        name: 'Trizeps-Maschine',
        nameEn: 'Triceps Extension Machine',
        category: 'Trizeps',
        image: '/exercisePresets/trizeps-maschine.svg',
        aliases: [
            'triceps extension machine',
            'arm extension',
            'trizepsstrecker',
            'trizepsstrecker maschine',
            'preacher trizeps',
            'sitzendes trizepsstrecken',
            'maschine',
            'arme',
            'trizeps',
        ],
    },
    {
        id: 'dip-maschine',
        name: 'Dip-Maschine',
        nameEn: 'Seated Dip Machine',
        category: 'Trizeps',
        image: '/exercisePresets/dip-maschine.svg',
        aliases: [
            'seated dip machine',
            'trizeps dips maschine',
            'trizepspresse',
            'dips maschine',
            'maschine',
            'arme',
            'trizeps',
        ],
    },
    {
        id: 'french-press',
        name: 'French Press',
        nameEn: 'French Press',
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
        nameEn: 'Overhead Triceps Extension',
        category: 'Trizeps',
        image: '/exercisePresets/trizeps-ueberkopf.svg',
        aliases: ['overhead triceps extension', 'kabelzug', 'arme', 'trizeps'],
    },
    {
        id: 'trizeps-kickbacks',
        name: 'Trizeps-Kickbacks',
        nameEn: 'Triceps Kickbacks',
        category: 'Trizeps',
        image: '/exercisePresets/trizeps-kickbacks.svg',
        aliases: [
            'triceps kickbacks',
            'kickbacks',
            'kurzhantel',
            'kabelzug',
            'arme',
            'trizeps',
        ],
    },
    {
        id: 'enges-bankdruecken',
        name: 'Enges Bankdrücken',
        nameEn: 'Close-Grip Bench Press',
        category: 'Trizeps',
        image: '/exercisePresets/enges-bankdruecken.svg',
        aliases: [
            'close grip bench press',
            'engbankdrücken',
            'langhantel',
            'arme',
            'trizeps',
        ],
    },

    // Bauch
    {
        id: 'bauchpresse',
        name: 'Bauchpresse',
        nameEn: 'Ab Crunch Machine',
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
        id: 'kabel-crunches',
        name: 'Kabel-Crunches',
        nameEn: 'Cable Crunches',
        category: 'Bauch',
        image: '/exercisePresets/kabel-crunches.svg',
        aliases: [
            'cable crunches',
            'kneeling cable crunch',
            'seil crunches',
            'kabelzug',
            'abs',
            'core',
            'bauch',
        ],
    },
    {
        id: 'beinheben',
        name: 'Beinheben',
        nameEn: 'Leg Raise',
        category: 'Bauch',
        image: '/exercisePresets/beinheben.svg',
        aliases: ['leg raise', 'hanging leg raise', 'abs', 'core', 'bauch'],
    },
    {
        id: 'torso-rotation',
        name: 'Torso-Rotation',
        nameEn: 'Rotary Torso',
        category: 'Bauch',
        image: '/exercisePresets/torso-rotation.svg',
        aliases: [
            'rotary torso',
            'russian twist',
            'schräge bauchmuskeln',
            'obliques',
            'maschine',
            'abs',
            'core',
            'bauch',
        ],
    },
    {
        id: 'plank',
        name: 'Plank',
        nameEn: 'Plank',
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

export function getMachineDisplayName(
    machine: { name: string; presetId?: string },
    language: Language,
): string {
    const preset = getExercisePresetById(machine.presetId);
    if (
        preset &&
        (machine.name === preset.name || machine.name === preset.nameEn)
    ) {
        return getPresetName(preset, language);
    }
    return machine.name;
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

    const categoryLabels = EXERCISE_CATEGORY_LABELS[preset.category];
    const haystack = normalizeSearchText(
        `${preset.name} ${preset.nameEn} ${categoryLabels.de} ${categoryLabels.en} ${preset.aliases.join(' ')}`,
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
    const categoryLabels = preset
        ? EXERCISE_CATEGORY_LABELS[preset.category]
        : null;
    const haystack = normalizeSearchText(
        preset
            ? `${machine.name} ${preset.name} ${preset.nameEn} ${categoryLabels?.de ?? ''} ${categoryLabels?.en ?? ''} ${preset.aliases.join(' ')}`
            : machine.name,
    );
    return tokens.every((token) => haystack.includes(token));
}
