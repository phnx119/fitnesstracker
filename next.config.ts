import withSerwistInit from '@serwist/next';
import type { NextConfig } from 'next';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const BUILD_REVISION =
    process.env.VERCEL_GIT_COMMIT_SHA || Date.now().toString(36);

const STATIC_APP_ROUTES = [
    '/',
    '/home',
    '/training/plans',
    '/training/plans/createPlan',
    '/training/plan',
    '/training/plan/addMachine',
    '/training/plan/settings',
    '/training/machines',
    '/training/machines/createMachine',
    '/training/machine',
    '/training/machine/settings',
    '/settings',
    '/dbviewer',
];

const ESSENTIAL_PUBLIC_ASSETS = [
    'manifest.json',
    'offline.html',
    'agentpatrick.png',
];

function getFileHash(filePath: string): string {
    return crypto
        .createHash('md5')
        .update(fs.readFileSync(filePath))
        .digest('hex');
}

function getAdditionalPrecacheEntries(): { url: string; revision: string }[] {
    const publicDir = path.resolve(process.cwd(), 'public');
    const entries: { url: string; revision: string }[] = [];

    for (const asset of ESSENTIAL_PUBLIC_ASSETS) {
        const fullPath = path.join(publicDir, asset);
        if (fs.existsSync(fullPath)) {
            entries.push({
                url: '/' + asset,
                revision: getFileHash(fullPath),
            });
        }
    }

    for (const route of STATIC_APP_ROUTES) {
        entries.push({
            url: route,
            revision: BUILD_REVISION,
        });
    }

    return entries;
}

const withSerwist = withSerwistInit({
    swSrc: 'app/sw.ts',
    swDest: 'public/sw.js',
    disable: process.env.NODE_ENV === 'development',
    additionalPrecacheEntries: getAdditionalPrecacheEntries(),
});

const nextConfig: NextConfig = {
    reactStrictMode: true,
    compress: true,
    images: {
        unoptimized: true,
    },
    experimental: {
        optimizePackageImports: [
            '@mui/material',
            '@mui/icons-material',
            '@tabler/icons-react',
            '@base-ui/react',
            'dexie',
        ],
    },
    compiler: {
        removeConsole: process.env.NODE_ENV === 'production',
    },
    async headers() {
        return [
            {
                source: '/:path*.:ext(jpg|jpeg|png|webp|avif|svg|ico|woff|woff2)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
        ];
    },
};

export default withSerwist(nextConfig);
