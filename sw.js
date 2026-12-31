/* ==========================================================
   Grammar Crypt & Core Static Assets: Service Worker
   Enables offline Grammar Crypt play plus fast stale-while-revalidate
   repeat-visit caching for core site-wide static bundles.
   ========================================================== */
'use strict';

const CACHE_NAME = 'grammar-crypt-v20';
const PRECACHE_ASSETS = [
    './grammar-crypt.html',
    './crypt.min.css',
    './crypt-levels.min.js',
    './crypt.min.js',
    './wasm-webgl-engine.js',
    './assets/wasm/arcade_physics.wasm',
    './audio.js',
    './course-bridge.js',
    './analytics.min.js',
    './dossier.min.js',
    './teacher-white-label.js',
    './teacher-white-label.min.js',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './icon-512-maskable.png',
    './assets/vendor/confetti.browser.min.js',
    './assets/fonts/fonts.css',
    './assets/fonts/jetbrains-mono-500-latin.woff2',
    './assets/fonts/jetbrains-mono-700-latin.woff2',
    './assets/fonts/playfair-display-700-latin.woff2',
    './assets/fonts/plus-jakarta-sans-500-latin.woff2',
    './assets/fonts/plus-jakarta-sans-700-latin.woff2',
    './assets/fonts/plus-jakarta-sans-800-latin.woff2',
    './assets/fonts/cormorant-garamond-normal-latin.woff2',
    './assets/fonts/cormorant-garamond-italic-latin.woff2'
];

const NETWORK_FIRST_PATTERN = /\/(grammar-crypt\.html|crypt(\.min)?\.(css|js)|crypt-levels(\.min)?\.js|wasm-webgl-engine\.js|audio\.js|course-bridge\.js|teacher-white-label(\.min)?\.js)$/;
const SWR_STATIC_PATTERN = /(\/(style\.min\.css|site\.min\.js|analytics\.min\.js|dossier\.min\.js|arcade_physics\.wasm|manifest\.json|icon-(192|512)(-maskable)?\.png|confetti\.browser\.min\.js)|\/assets\/fonts\/(fonts\.css|.*\.woff2)|\/assets\/audio\/crypt\/.*\.mp3|\/assets\/arcade\/grammar_crypt\.svg)$/;

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return Promise.all(
                PRECACHE_ASSETS.map((assetUrl) =>
                    cache.add(assetUrl).catch((err) => {
                        console.warn('[SW] Precache partial skip:', assetUrl, err);
                    })
                )
            );
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    const isNetworkFirst = NETWORK_FIRST_PATTERN.test(url.pathname);
    const isSwrStatic = SWR_STATIC_PATTERN.test(url.pathname);
    if (!isNetworkFirst && !isSwrStatic) return;

    // Keep exact query-versioned keys for non-precached site-wide CSS/JS so ?v= bumps bust cache immediately,
    // while normalizing precached assets (?v=15 / ?v=16 / ?v=17) to avoid duplicate entries and precache misses.
    const isVersionedBundle = /\/(style\.min\.css|site\.min\.js|dossier\.min\.js)$/.test(url.pathname) && Boolean(url.search);
    const normalizedKey = isVersionedBundle ? (url.origin + url.pathname + url.search) : (url.origin + url.pathname);

    // Network-first for Grammar Crypt HTML and app logic so deployments never suffer version skew.
    if (isNetworkFirst) {
        event.respondWith(
            fetch(event.request)
                .then((networkResponse) => {
                    if (networkResponse && networkResponse.status === 200) {
                        const responseClone = networkResponse.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(normalizedKey, responseClone));
                    }
                    return networkResponse;
                })
                .catch(() => caches.match(event.request, { ignoreSearch: true }))
        );
        return;
    }

    // Stale-while-revalidate for core static bundles, fonts, icons, and runtime-played boss audio.
    event.respondWith(
        caches.match(event.request, { ignoreSearch: !isVersionedBundle }).then((cachedResponse) => {
            const fetchPromise = fetch(event.request)
                .then((networkResponse) => {
                    if (networkResponse && networkResponse.status === 200) {
                        const responseClone = networkResponse.clone();
                        caches.open(CACHE_NAME).then((cache) => {
                            cache.put(normalizedKey, responseClone);
                        });
                    }
                    return networkResponse;
                })
                .catch(() => cachedResponse || (isVersionedBundle ? caches.match(event.request, { ignoreSearch: true }) : undefined));

            return cachedResponse || fetchPromise;
        })
    );
});
