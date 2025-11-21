const CACHE_NAME = "tapnex-v1.0.3-no-founders" // Bump this version number // Force cache clear - founders removed
const urlsToCache = [
  "/",
  "/features",
  "/solutions",
  "/about",
  "/contact",
  "/tapnex-logo.png",
  "/nextgen-logo.png",
  "/manifest.json",
]

// Install event
self.addEventListener("install", (event) => {
  console.log("Service Worker installing. Version:", CACHE_NAME)
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache)
      })
      .then(() => {
        // Force the waiting service worker to become active
        return self.skipWaiting()
      }),
  )
})

// Activate event
self.addEventListener("activate", (event) => {
  console.log("Service Worker activating. Clearing old caches...")
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log(`Deleting old cache: ${cacheName}`)
              return caches.delete(cacheName)
            }
          }),
        )
      })
      .then(() => {
        console.log("Old caches cleared. Claiming clients...")
        // Take control of all clients immediately
        return self.clients.claim()
      }),
  )
})

// Fetch event
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Return cached version or fetch from network
      return response || fetch(event.request)
    }),
  )
})
