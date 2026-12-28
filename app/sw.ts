/// <reference lib="webworker" />

import { defaultCache } from '@serwist/next/worker';
import type { PrecacheEntry, RuntimeCaching, SerwistPlugin } from 'serwist';
import {
    CacheFirst,
    ExpirationPlugin,
    Serwist,
    StaleWhileRevalidate,
} from 'serwist';

declare const self: ServiceWorkerGlobalScope & {
    __SW_MANIFEST: (string | PrecacheEntry)[];
};

const STALE_RUNTIME_CACHES = ['pages-html', 'pages-rsc', 'pages-rsc-prefetch'];

const STATIC_DETAIL_ROUTE_PREFIXES = ['/training/plan', '/training/machine'];

function stripSearchParamsUrl(rawUrl: string): string {
    const url = new URL(rawUrl);
    return url.origin + url.pathname;
}

function shouldStripRscQueryParams(pathname: string): boolean {
    return STATIC_DETAIL_ROUTE_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    );
}

const stripRscQueryKeyPlugin: SerwistPlugin = {
    cacheKeyWillBeUsed: async ({ request }) => {
        const url = new URL(request.url);
        if (shouldStripRscQueryParams(url.pathname)) {
            url.searchParams.delete('id');
            url.searchParams.delete('fromPlan');
            return new Request(url.toString(), {
                headers: request.headers,
                method: request.method,
            });
        }
        return request;
    },
};

const documentCachePlugin = (
    getSerwist: () => Serwist | null,
): SerwistPlugin => ({
    cacheKeyWillBeUsed: async ({ request }) => {
        return new Request(stripSearchParamsUrl(request.url), {
            headers: request.headers,
            method: request.method,
        });
    },
    cachedResponseWillBeUsed: async ({ request, cachedResponse }) => {
        if (cachedResponse) return cachedResponse;
        const serwist = getSerwist();
        if (!serwist) return null;
        const url = new URL(request.url);
        return await serwist.matchPrecache(url.pathname);
    },
    handlerDidError: async ({ request }) => {
        const serwist = getSerwist();
        if (!serwist) return undefined;
        const url = new URL(request.url);
        return (
            (await serwist.matchPrecache(url.pathname)) ||
            (await serwist.matchPrecache('/offline.html'))
        );
    },
});

const serwistRef: { current: Serwist | null } = { current: null };

const customCaching: RuntimeCaching[] = [
    // Next.js static JS & CSS bundles - immutable, cache first
    {
        matcher: ({ url }) => url.pathname.startsWith('/_next/static/'),
        handler: new CacheFirst({
            cacheName: 'next-static-assets',
            plugins: [
                new ExpirationPlugin({
                    maxEntries: 512,
                    maxAgeSeconds: 365 * 24 * 60 * 60,
                    maxAgeFrom: 'last-used',
                }),
            ],
        }),
    },
    // Static images, icons, and CS lineups (cached on first view, never bloats SW install)
    {
        matcher: ({ url }) =>
            /\.(?:jpg|jpeg|gif|png|svg|ico|webp|avif)$/i.test(url.pathname) ||
            url.pathname.startsWith('/csLineups/') ||
            url.pathname.startsWith('/csMapIcons/') ||
            url.pathname.startsWith('/csSideIcons/') ||
            url.pathname.startsWith('/inputIcons/'),
        handler: new CacheFirst({
            cacheName: 'static-image-assets',
            plugins: [
                new ExpirationPlugin({
                    maxEntries: 512,
                    maxAgeSeconds: 365 * 24 * 60 * 60,
                    maxAgeFrom: 'last-used',
                }),
            ],
        }),
    },
    // Fonts
    {
        matcher: ({ url }) =>
            /\.(?:eot|otf|ttc|ttf|woff|woff2|font\.css)$/i.test(url.pathname),
        handler: new CacheFirst({
            cacheName: 'static-font-assets',
            plugins: [
                new ExpirationPlugin({
                    maxEntries: 64,
                    maxAgeSeconds: 365 * 24 * 60 * 60,
                    maxAgeFrom: 'last-used',
                }),
            ],
        }),
    },
    // App Router RSC prefetch requests
    {
        matcher: ({ request, url: { pathname }, sameOrigin }) =>
            request.headers.get('RSC') === '1' &&
            request.headers.get('Next-Router-Prefetch') === '1' &&
            sameOrigin &&
            !pathname.startsWith('/api/'),
        handler: new StaleWhileRevalidate({
            cacheName: 'pages-rsc-prefetch',
            plugins: [
                stripRscQueryKeyPlugin,
                new ExpirationPlugin({
                    maxEntries: 64,
                    maxAgeSeconds: 7 * 24 * 60 * 60,
                }),
            ],
        }),
    },
    // App Router RSC navigation requests
    {
        matcher: ({ request, url: { pathname }, sameOrigin }) =>
            request.headers.get('RSC') === '1' &&
            sameOrigin &&
            !pathname.startsWith('/api/'),
        handler: new StaleWhileRevalidate({
            cacheName: 'pages-rsc',
            plugins: [
                stripRscQueryKeyPlugin,
                new ExpirationPlugin({
                    maxEntries: 64,
                    maxAgeSeconds: 7 * 24 * 60 * 60,
                }),
            ],
        }),
    },
    // HTML document navigations: instant cache/precache hit + background update
    {
        matcher: ({ request, url: { pathname }, sameOrigin }) =>
            (request.mode === 'navigate' ||
                request.destination === 'document') &&
            sameOrigin &&
            !pathname.startsWith('/api/'),
        handler: new StaleWhileRevalidate({
            cacheName: 'pages-html',
            plugins: [
                documentCachePlugin(() => serwistRef.current),
                new ExpirationPlugin({
                    maxEntries: 32,
                    maxAgeSeconds: 7 * 24 * 60 * 60,
                }),
            ],
        }),
    },
    ...defaultCache,
];

const serwistInstance = new Serwist({
    precacheEntries: self.__SW_MANIFEST,
    skipWaiting: true,
    clientsClaim: true,
    navigationPreload: false,
    runtimeCaching: customCaching,
    fallbacks: {
        entries: [
            {
                url: '/offline.html',
                matcher({ request }) {
                    return request.destination === 'document';
                },
            },
        ],
    },
});

serwistRef.current = serwistInstance;

self.addEventListener('activate', (event) => {
    event.waitUntil(
        Promise.all(STALE_RUNTIME_CACHES.map((name) => caches.delete(name))),
    );
});

serwistInstance.addEventListeners();
