import { expect, test, type Page } from '@playwright/test';

async function createPlanAndOpenMachineSelect(page: Page, planName: string) {
    await page.goto('/training/plans');
    await page.getByRole('button', { name: 'Plan erstellen' }).click();

    await expect(page).toHaveURL(/\/training\/plans\/createPlan/);
    await page.getByLabel('Name').fill(planName);
    await page.getByRole('button', { name: 'Speichern' }).click();

    await expect(page).toHaveURL(/\/training\/plans$/);
    await page.getByText(planName, { exact: true }).click();

    await expect(page).toHaveURL(/\/training\/plan\?id=\d+/);
    await expect(
        page.getByText('Noch keine Übungen in diesem Plan.'),
    ).toBeVisible();
    await page.getByRole('link', { name: 'Übungen hinzufügen' }).click();

    await expect(page).toHaveURL(/\/training\/plan\/addMachine\?id=\d+/);
    await expect(
        page.getByRole('list', { name: 'Verfügbare Übungen' }),
    ).toBeVisible();
}

function getCatalogButton(page: Page, name: string) {
    return page
        .getByRole('list', { name: 'Verfügbare Übungen' })
        .getByRole('button', { name: new RegExp(`^${name}(,|\\s)`) });
}

async function getOrderedExerciseNames(page: Page): Promise<string[]> {
    const items = page
        .getByRole('list', {
            name: 'Ausgewählte Übungen in Trainingsreihenfolge',
        })
        .locator(':scope > li');
    const count = await items.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
        const removeBtn = items
            .nth(i)
            .getByRole('button', { name: /aus Plan entfernen$/ });
        const label = (await removeBtn.getAttribute('aria-label')) ?? '';
        names.push(label.replace(/\s+aus Plan entfernen$/, ''));
    }
    return names;
}

test.describe('Trainingsplan Machine Select & Reihenfolge', () => {
    test('Übungen auswählen, filtern, per Buttons sortieren, entfernen und im Plan persistieren', async ({
        page,
        isMobile,
    }) => {
        const pageErrors: Error[] = [];
        page.on('pageerror', (err) => pageErrors.push(err));

        await createPlanAndOpenMachineSelect(page, 'Push Test');

        // 3 Übungen auswählen
        await getCatalogButton(page, 'Bankdrücken').click();
        await getCatalogButton(page, 'Schrägbankdrücken').click();
        await getCatalogButton(page, 'Butterfly').click();

        await expect(getCatalogButton(page, 'Bankdrücken')).toHaveAttribute(
            'aria-label',
            /Position 1 im Plan/,
        );
        await expect(
            getCatalogButton(page, 'Schrägbankdrücken'),
        ).toHaveAttribute('aria-label', /Position 2 im Plan/);
        await expect(getCatalogButton(page, 'Butterfly')).toHaveAttribute(
            'aria-label',
            /Position 3 im Plan/,
        );

        // Kategorie-Filter & Zurücksetzen prüfen
        await page.getByRole('button', { name: 'Rücken', exact: true }).click();
        await expect(getCatalogButton(page, 'Latzug')).toBeVisible();
        await expect(getCatalogButton(page, 'Bankdrücken')).toHaveCount(0);

        await page.getByRole('button', { name: 'Zurücksetzen' }).click();
        await expect(getCatalogButton(page, 'Bankdrücken')).toBeVisible();

        // Auf Mobil über die Fußleiste in die Reihenfolge-Ansicht wechseln
        if (isMobile) {
            await expect(page.getByText('3 Übungen im Plan')).toBeVisible();
            await page
                .getByRole('button', { name: 'Reihenfolge', exact: true })
                .click();
            await expect(
                page.getByRole('tab', { name: /Reihenfolge/ }),
            ).toHaveAttribute('aria-selected', 'true');
        }

        await expect
            .poll(() => getOrderedExerciseNames(page))
            .toEqual(['Bankdrücken', 'Schrägbankdrücken', 'Butterfly']);

        // Butterfly zweimal nach oben schieben -> Position 1
        const moveButterflyUp = page.getByRole('button', {
            name: 'Butterfly nach oben verschieben',
            exact: true,
        });
        await moveButterflyUp.click();
        await expect
            .poll(() => getOrderedExerciseNames(page))
            .toEqual(['Bankdrücken', 'Butterfly', 'Schrägbankdrücken']);

        await moveButterflyUp.click();
        await expect
            .poll(() => getOrderedExerciseNames(page))
            .toEqual(['Butterfly', 'Bankdrücken', 'Schrägbankdrücken']);
        await expect(moveButterflyUp).toBeDisabled();

        // Bankdrücken entfernen
        await page
            .getByRole('button', {
                name: 'Bankdrücken aus Plan entfernen',
                exact: true,
            })
            .click();
        await expect
            .poll(() => getOrderedExerciseNames(page))
            .toEqual(['Butterfly', 'Schrägbankdrücken']);

        // Prüfen, dass Katalog-Badges synchron aktualisiert wurden
        if (isMobile) {
            await page.getByRole('tab', { name: 'Auswählen' }).click();
        }
        await expect(getCatalogButton(page, 'Butterfly')).toHaveAttribute(
            'aria-label',
            /Position 1 im Plan/,
        );
        await expect(
            getCatalogButton(page, 'Schrägbankdrücken'),
        ).toHaveAttribute('aria-label', /Position 2 im Plan/);
        await expect(getCatalogButton(page, 'Bankdrücken')).toHaveAttribute(
            'aria-pressed',
            'false',
        );

        // Warten bis IndexedDB-Transaktion abgeschlossen ist, dann zurück zum Plan & Reload
        await expect(page.locator('#plan-panel-order')).toHaveAttribute(
            'data-syncing',
            'false',
        );
        await page.getByRole('button', { name: 'Zurück' }).click();

        await expect(page).toHaveURL(/\/training\/plan\?id=\d+/);
        await page.reload();

        const planItems = page.locator('.MuiImageListItemBar-title');
        await expect(planItems).toHaveText(['Butterfly', 'Schrägbankdrücken']);

        expect(pageErrors).toEqual([]);
    });

    test('Reihenfolge per Drag & Drop ändern und nach Reload behalten', async ({
        page,
        isMobile,
    }) => {
        await createPlanAndOpenMachineSelect(page, 'Pull Drag Test');

        await getCatalogButton(page, 'Latzug').click();
        await getCatalogButton(page, 'Klimmzüge').click();
        await getCatalogButton(page, 'Rudermaschine').click();

        if (isMobile) {
            await page.getByRole('tab', { name: /Reihenfolge/ }).click();
        }

        await expect
            .poll(() => getOrderedExerciseNames(page))
            .toEqual(['Latzug', 'Klimmzüge', 'Rudermaschine']);

        const orderList = page.getByRole('list', {
            name: 'Ausgewählte Übungen in Trainingsreihenfolge',
        });
        const firstItem = orderList.locator(':scope > li').nth(0);
        const thirdHandle = orderList
            .locator(':scope > li')
            .nth(2)
            .locator('[data-drag-handle="true"]');

        const handleBox = await thirdHandle.boundingBox();
        const firstBox = await firstItem.boundingBox();
        expect(handleBox).not.toBeNull();
        expect(firstBox).not.toBeNull();

        if (handleBox && firstBox) {
            const startX = handleBox.x + handleBox.width / 2;
            const startY = handleBox.y + handleBox.height / 2;
            const targetY = firstBox.y + 8;

            await page.mouse.move(startX, startY);
            await page.mouse.down();
            await page.mouse.move(startX, targetY, { steps: 14 });
            await page.mouse.up();
        }

        await expect
            .poll(() => getOrderedExerciseNames(page))
            .toEqual(['Rudermaschine', 'Latzug', 'Klimmzüge']);

        // Warten bis IndexedDB-Transaktion abgeschlossen ist, dann Reload
        await expect(page.locator('#plan-panel-order')).toHaveAttribute(
            'data-syncing',
            'false',
        );
        await page.reload();
        if (isMobile) {
            await page.getByRole('tab', { name: /Reihenfolge/ }).click();
        }
        await expect
            .poll(() => getOrderedExerciseNames(page))
            .toEqual(['Rudermaschine', 'Latzug', 'Klimmzüge']);
    });

    test('Mobile Tabs per Tastatur steuerbar und kein horizontaler Überlauf', async ({
        page,
        isMobile,
    }) => {
        test.skip(!isMobile, 'Nur für mobile Ansicht relevant');

        await createPlanAndOpenMachineSelect(page, 'Mobile Layout Test');

        await getCatalogButton(page, 'Bankdrücken').click();
        await getCatalogButton(page, 'Latzug').click();

        const catalogTab = page.getByRole('tab', { name: 'Auswählen' });
        const orderTab = page.getByRole('tab', { name: /Reihenfolge/ });

        await expect(catalogTab).toHaveAttribute('aria-selected', 'true');
        const catalogOverflow = await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
        );
        expect(catalogOverflow).toBe(true);

        await catalogTab.focus();
        await page.keyboard.press('ArrowRight');
        await expect(orderTab).toHaveAttribute('aria-selected', 'true');
        await expect(orderTab).toBeFocused();

        const orderOverflow = await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
        );
        expect(orderOverflow).toBe(true);
    });
});
