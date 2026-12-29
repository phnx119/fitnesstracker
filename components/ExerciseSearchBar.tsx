'use client';

import {
    EXERCISE_CATEGORIES,
    getCategoryLabel,
    type ExerciseCategory,
} from '@/lib/exercisePresets';
import { useI18n } from '@/lib/useI18n';
import { Close, Search } from '@mui/icons-material';
import {
    Box,
    Chip,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
} from '@mui/material';

export interface ExerciseSearchBarProps {
    query: string;
    onQueryChange: (value: string) => void;
    placeholder?: string;
    selectedCategory?: ExerciseCategory | null;
    onCategoryChange?: (category: ExerciseCategory | null) => void;
    showCategories?: boolean;
}

export default function ExerciseSearchBar({
    query,
    onQueryChange,
    placeholder,
    selectedCategory = null,
    onCategoryChange,
    showCategories = true,
}: ExerciseSearchBarProps) {
    const { language, t } = useI18n();
    const resolvedPlaceholder = placeholder ?? t.exercises.searchPlaceholder;

    return (
        <Box
            component="search"
            role="search"
            aria-label={t.exercises.searchAria}
            sx={{ flexShrink: 0 }}
        >
            <Stack sx={{ gap: 1 }}>
                <TextField
                    type="search"
                    size="small"
                    fullWidth
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder={resolvedPlaceholder}
                    slotProps={{
                        htmlInput: {
                            'aria-label': resolvedPlaceholder,
                            enterKeyHint: 'search',
                            autoCorrect: 'off',
                            autoCapitalize: 'none',
                            spellCheck: false,
                        },
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search fontSize="small" color="action" />
                                </InputAdornment>
                            ),
                            endAdornment: query ? (
                                <InputAdornment position="end">
                                    <IconButton
                                        type="button"
                                        size="small"
                                        aria-label={t.exercises.clearSearchAria}
                                        onClick={() => onQueryChange('')}
                                        edge="end"
                                    >
                                        <Close fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ) : null,
                        },
                    }}
                    sx={{
                        '& input[type="search"]::-webkit-search-cancel-button':
                            {
                                display: 'none',
                            },
                    }}
                />

                {showCategories && onCategoryChange && (
                    <Stack
                        direction="row"
                        sx={{
                            gap: 0.75,
                            overflowX: 'auto',
                            pb: 0.25,
                            scrollbarWidth: 'none',
                            '&::-webkit-scrollbar': { display: 'none' },
                        }}
                    >
                        <Chip
                            label={t.common.all}
                            size="small"
                            color={
                                selectedCategory === null
                                    ? 'primary'
                                    : 'default'
                            }
                            variant={
                                selectedCategory === null
                                    ? 'filled'
                                    : 'outlined'
                            }
                            onClick={() => onCategoryChange(null)}
                            sx={{ flexShrink: 0 }}
                        />
                        {EXERCISE_CATEGORIES.map((category) => (
                            <Chip
                                key={category}
                                label={getCategoryLabel(category, language)}
                                size="small"
                                color={
                                    selectedCategory === category
                                        ? 'primary'
                                        : 'default'
                                }
                                variant={
                                    selectedCategory === category
                                        ? 'filled'
                                        : 'outlined'
                                }
                                onClick={() =>
                                    onCategoryChange(
                                        selectedCategory === category
                                            ? null
                                            : category,
                                    )
                                }
                                sx={{ flexShrink: 0 }}
                            />
                        ))}
                    </Stack>
                )}
            </Stack>
        </Box>
    );
}
