'use client';

import { useI18n } from '@/lib/useI18n';
import { NumberField as BaseNumberField } from '@base-ui/react/number-field';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import * as React from 'react';

export default function NumberField({
    id: idProp,
    label,
    error,
    size = 'medium',
    showButtons = false,
    value,
    onValueChange,
    fullWidth = false,
    ...other
}: BaseNumberField.Root.Props & {
    label?: React.ReactNode;
    size?: 'small' | 'medium';
    error?: boolean;
    showButtons?: boolean;
    fullWidth?: boolean;
    value?: number | null;
    onValueChange?: (value: number | null, event: Event) => void;
}) {
    let id = React.useId();
    if (idProp) {
        id = idProp;
    }

    const { language, t } = useI18n();
    const isGerman = language === 'de';
    const decimalSeparator = isGerman ? ',' : '.';
    const altSeparator = isGerman ? '.' : ',';

    return (
        <BaseNumberField.Root
            value={value}
            onValueChange={onValueChange}
            style={{ width: fullWidth ? '100%' : undefined }}
            locale={isGerman ? 'de-DE' : 'en-US'}
            {...other}
            render={(props, state) => (
                <FormControl
                    size={size}
                    ref={props.ref}
                    disabled={state.disabled}
                    required={state.required}
                    error={error}
                    variant="outlined"
                    fullWidth={fullWidth}
                    sx={{
                        width: fullWidth ? '100%' : undefined,
                        '& .MuiButton-root': {
                            borderColor: 'divider',
                            minWidth: 0,
                            bgcolor: 'action.hover',
                            '&:not(.Mui-disabled)': {
                                color: 'text.primary',
                            },
                        },
                    }}
                >
                    {label && (
                        <InputLabel
                            htmlFor={id}
                            sx={
                                showButtons
                                    ? {
                                          left: '50%',
                                          transformOrigin: 'top center',
                                          transform:
                                              'translate(-50%, 16px) scale(1)',
                                          '&.MuiInputLabel-shrink': {
                                              transform:
                                                  'translate(-50%, -9px) scale(0.75)',
                                          },
                                          ...(size === 'small' && {
                                              transform:
                                                  'translate(-50%, 9px) scale(1)',
                                              '&.MuiInputLabel-shrink': {
                                                  transform:
                                                      'translate(-50%, -9px) scale(0.75)',
                                              },
                                          }),
                                      }
                                    : undefined
                            }
                        >
                            {label}
                        </InputLabel>
                    )}

                    <Box
                        sx={{
                            display: 'flex',
                            width: fullWidth ? '100%' : 'auto',
                        }}
                    >
                        {showButtons && (
                            <BaseNumberField.Decrement
                                render={
                                    <Button
                                        variant="outlined"
                                        aria-label={t.common.decrease}
                                        size={size}
                                        sx={{
                                            borderTopRightRadius: 0,
                                            borderBottomRightRadius: 0,
                                            borderRight: '0px',
                                            '&.Mui-disabled': {
                                                borderRight: '0px',
                                            },
                                        }}
                                    />
                                }
                            >
                                <RemoveIcon fontSize={size} />
                            </BaseNumberField.Decrement>
                        )}

                        <BaseNumberField.Input
                            id={id}
                            style={{ flex: 1, minWidth: 0 }}
                            render={(inputProps, state) => (
                                <OutlinedInput
                                    inputRef={inputProps.ref}
                                    type="search"
                                    value={state.inputValue.replace(
                                        altSeparator,
                                        decimalSeparator,
                                    )}
                                    onBlur={inputProps.onBlur}
                                    onFocus={inputProps.onFocus}
                                    onKeyUp={inputProps.onKeyUp}
                                    onKeyDown={inputProps.onKeyDown}
                                    onChange={(e) => {
                                        const originalValue = e.target.value;
                                        e.target.value = originalValue.replace(
                                            altSeparator,
                                            decimalSeparator,
                                        );
                                        inputProps.onChange?.(e);
                                    }}
                                    label={label}
                                    slotProps={{
                                        input: {
                                            ...inputProps,
                                            // Override Base UI's type="text" to suppress Chrome Android password/autofill bar
                                            type: 'search',
                                            inputMode:
                                                inputProps.inputMode ??
                                                'decimal',
                                            autoComplete: 'off',
                                            autoCorrect: 'off',
                                            autoCapitalize: 'none',
                                            spellCheck: false,
                                            enterKeyHint: 'done',
                                            ...({
                                                'data-1p-ignore': true,
                                                'data-lpignore': 'true',
                                                'data-bwignore': 'true',
                                                'data-form-type': 'other',
                                            } as Record<string, unknown>),
                                            sx: {
                                                textAlign: 'center',
                                                '&::-webkit-search-cancel-button':
                                                    {
                                                        WebkitAppearance:
                                                            'none',
                                                        appearance: 'none',
                                                        display: 'none',
                                                    },
                                            },
                                        },
                                    }}
                                    sx={{
                                        pr: 0,
                                        borderRadius: showButtons ? 0 : 1,
                                        flex: 1,
                                        width: '100%',
                                        ...(showButtons && {
                                            '& fieldset legend': {
                                                margin: '0 auto',
                                            },
                                        }),
                                    }}
                                />
                            )}
                        />

                        {showButtons && (
                            <BaseNumberField.Increment
                                render={
                                    <Button
                                        variant="outlined"
                                        aria-label={t.common.increase}
                                        size={size}
                                        sx={{
                                            borderTopLeftRadius: 0,
                                            borderBottomLeftRadius: 0,
                                            borderLeft: '0px',
                                            '&.Mui-disabled': {
                                                borderLeft: '0px',
                                            },
                                        }}
                                    />
                                }
                            >
                                <AddIcon fontSize={size} />
                            </BaseNumberField.Increment>
                        )}
                    </Box>
                </FormControl>
            )}
        />
    );
}
