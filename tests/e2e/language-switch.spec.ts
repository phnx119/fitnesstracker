import { expect, test } from '@playwright/test';

test.describe('Language Switcher (DE / EN)', () => {
    test('switches between German and English in settings and persists across reload', async ({
        page,
    }) => {
        const pageErrors: Error[] = [];
        page.on('pageerror', (err) => pageErrors.push(err));

        // 1. Default language is German
        await page.goto('/settings');
        await expect(page.locator('html')).toHaveAttribute('lang', 'de');
        await expect(
            page.getByText('Einstellungen', { exact: true }),
        ).toBeVisible();
        await expect(page.getByText('Erscheinungsbild')).toBeVisible();
        await expect(page.getByText('Allgemein')).toBeVisible();

        // 2. Switch to English
        await page.getByRole('combobox', { name: 'Sprache' }).click();
        await page.getByRole('option', { name: 'English' }).click();

        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.getByText('Settings', { exact: true })).toBeVisible();
        await expect(page.getByText('Appearance')).toBeVisible();
        await expect(page.getByText('General')).toBeVisible();
        await expect(page.getByText('Small Screen Mode')).toBeVisible();
        await expect(
            page.getByRole('button', { name: 'Reset Settings' }),
        ).toBeVisible();

        // 3. Reload persists English
        await page.reload();
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.getByText('Settings', { exact: true })).toBeVisible();

        // 4. Verify English on Training Plans, All Exercises (presets & categories), and Home
        await page.goto('/training/plans');
        await expect(page.getByText('Workout Plans')).toBeVisible();
        await expect(
            page.getByRole('button', { name: 'Create Plan' }),
        ).toBeVisible();

        await page.goto('/training/machines');
        await expect(page.getByText('All Exercises')).toBeVisible();
        await expect(page.getByRole('button', { name: 'Chest' })).toBeVisible();
        await expect(
            page.getByText('Bench Press', { exact: true }),
        ).toBeVisible();
        await expect(
            page.getByRole('button', { name: 'Create Exercise' }),
        ).toBeVisible();

        await page.goto('/home');
        await expect(page.getByText('Last Used Plans')).toBeVisible();
        await expect(page.getByText('No favorite plans.')).toBeVisible();

        // 5. Switch back to German and verify persistence
        await page.goto('/settings');
        await page.getByRole('combobox', { name: 'Language' }).click();
        await page.getByRole('option', { name: 'Deutsch' }).click();

        await expect(page.locator('html')).toHaveAttribute('lang', 'de');
        await expect(
            page.getByText('Einstellungen', { exact: true }),
        ).toBeVisible();

        await page.reload();
        await expect(page.locator('html')).toHaveAttribute('lang', 'de');

        await page.goto('/training/machines');
        await expect(page.getByText('Alle Übungen')).toBeVisible();
        await expect(page.getByRole('button', { name: 'Brust' })).toBeVisible();
        await expect(
            page.getByText('Bankdrücken', { exact: true }),
        ).toBeVisible();

        expect(pageErrors).toEqual([]);
    });
});
