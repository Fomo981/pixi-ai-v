
const CACHE_NAME = 'pixi-chat.vercel app';
const CACHE_PREFIX = 'pixi-chat.netlify.app';

const ASSETS = [
    '/',
    '/index.html',
    '/pixi.js',
    '/theme.js',
    '/apple-touch-icon.png',
    '/pixi-logo.png',
    '/pixi-wallpaper.png',
    '/manifest.json'
];

// INSTALL
self.addEventListener('install', event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );

});

// ACTIVATE
self.addEventListener('activate', event => {

    event.waitUntil(

        caches.keys().then(keys => {

            return Promise.all(

                keys
                    .filter(key =>
                        key.startsWith(CACHE_PREFIX) &&
                        key !== CACHE_NAME
                    )
                    .map(key => caches.delete(key))

            );

        }).then(() => self.clients.claim())

    );

});

// FETCH
self.addEventListener('fetch', event => {

    const request = event.request;

    if (request.method !== 'GET') return;

    const url = new URL(request.url);

    // Do not interfere with external requests.
    if (url.origin !== self.location.origin) return;

    // NETWORK FIRST FOR ALL APP REQUESTS
    event.respondWith(

        fetch(request, { cache: 'no-store' })

            .then(response => {

                if (response.ok && response.type === 'basic') {

                    const responseClone = response.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(request, responseClone);
                    });

                }

                return response;

            })

            .catch(async () => {

                const cached = await caches.match(request);

                if (cached) return cached;

                if (request.mode === 'navigate') {

                    return caches.match('/index.html');

                }

                return new Response(
                    'Pixi is currently offline. Please reconnect.',
                    {
                        status: 503,
                        headers: {
                            'Content-Type': 'text/plain'
                        }
                    }
                );

            })

    );

});
