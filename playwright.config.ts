import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PLAYWRIGHT_PORT ?? 3100);
const BASE_URL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
    testDir: './tests/e2e',
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: process.env.CI
        ? [['github'], ['html', { open: 'never' }]]
        : [['list'], ['html', { open: 'never' }]],
    use: {
        baseURL: BASE_URL,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
    },
    projects: [
        {
            name: 'desktop-chromium',
            use: {
                ...devices['Desktop Chrome'],
                viewport: { width: 1280, height: 800 },
            },
        },
        {
            name: 'mobile-chromium',
            use: {
                ...devices['Pixel 7'],
                viewport: { width: 390, height: 844 },
                hasTouch: true,
            },
        },
    ],
    webServer: {
        command: `npm run build && npx next start -p ${PORT} -H 127.0.0.1`,
        url: `${BASE_URL}/training/plans`,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
    },
});
