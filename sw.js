/**
 * インチキ解体業者 / WRECK WORKS
 * Scoped Service Worker for Offline Support & Safe Atomic Auto-Updates
 *
 * - Strictly scoped to this game's directory (works on GitHub Pages subdirectories).
 * - Uses a unique cache prefix ("wreck-works-pwa-cache-") so it never interferes
 *   with other games hosted on the same domain or touches IndexedDB / localStorage.
 * - Downloads all required assets into a new versioned cache before activating,
 *   preventing code/asset version mismatches and preserving the previous version
 *   if an update download fails.
 * - Waits for a safe moment (client SKIP_WAITING message) before activating updates
 *   so active gameplay is never forcibly reloaded.
 */

// === AUTO-GENERATED PWA CONFIG START ===
const APP_ID = "wreck-works";
const APP_VERSION = "1.0.0-fa974f39ed";
const CACHE_PREFIX = "wreck-works-pwa-cache-";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/audio-engine.js",
  "./assets/audio-ui.css",
  "./assets/favicon-16.png",
  "./assets/favicon-32.png",
  "./assets/favicon.ico",
  "./assets/i18n.js",
  "./assets/icon-180.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-192.png",
  "./assets/icon-maskable-512.png",
  "./assets/index-CI9WxX0R.css",
  "./assets/index-UPn0x77Y.js",
  "./assets/manifest.webmanifest",
  "./assets/pwa-manager.js",
  "./assets/pwa-ui.css",
  "./assets/vfx-engine.js",
  "./assets/vfx.css",
  "./assets/viewport-scale.css",
  "./assets/viewport-scale.js"
];
const MEDIA_ASSETS = [
  "./game-art/client_01.webp",
  "./game-art/client_02.webp",
  "./game-art/client_03.webp",
  "./game-art/client_04.webp",
  "./game-art/client_05.webp",
  "./game-art/client_06.webp",
  "./game-art/client_07.webp",
  "./game-art/client_08.webp",
  "./game-art/client_09.webp",
  "./game-art/client_10.webp",
  "./game-art/client_11.webp",
  "./game-art/client_12.webp",
  "./game-art/client_13.webp",
  "./game-art/client_14.webp",
  "./game-art/stage_bg_ch01.webp",
  "./game-art/stage_bg_ch02.webp",
  "./game-art/stage_bg_ch03.webp",
  "./game-art/stage_bg_ch04.webp",
  "./game-art/stage_bg_ch05.webp",
  "./game-art/stage_bg_ch06.webp",
  "./game-art/title_bg-optimized.webp",
  "./game-art/tool_cushion.webp",
  "./game-art/tool_cutter.webp",
  "./game-art/tool_dynamite.webp",
  "./game-art/tool_jack.webp",
  "./game-art/tool_precision.webp",
  "./game-art/tool_weight.webp",
  "./game-art/tool_wire.webp",
  "./game-art/ui_footer_bg-optimized.webp",
  "./game-art/ui_header_bg.webp",
  "./game-art/ui_logo.webp",
  "./story/story_ch01-optimized.webp",
  "./story/story_ch02-optimized.webp",
  "./story/story_ch03-optimized.webp",
  "./story/story_ch04-optimized.webp",
  "./story/story_ch05-optimized.webp",
  "./story/story_ch06-optimized.webp",
  "./story/story_ed-optimized.webp",
  "./story/story_op-optimized.webp"
];
// === AUTO-GENERATED PWA CONFIG END ===

const CACHE_NAME = `${CACHE_PREFIX}v${APP_VERSION}`;
const MEDIA_BATCH_SIZE = 4;

function getScopeUrl() {
  return new URL(self.registration.scope);
}

function toScopedUrl(relPath) {
  return new URL(relPath, getScopeUrl()).href;
}

function stripQuery(urlHref) {
  const u = new URL(urlHref);
  return `${u.origin}${u.pathname}`;
}

async function broadcastMessage(payload) {
  try {
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of clients) {
      client.postMessage(payload);
    }
  } catch {
    // Ignore client broadcast errors
  }
}

async function fetchFreshForPrecache(url) {
  const req = new Request(url, { cache: "reload" });
  const res = await fetch(req);
  if (!res || !res.ok) {
    throw new Error(`Precache failed (${res ? res.status : "network"}): ${url}`);
  }
  return res;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const allAssets = [...CORE_ASSETS, ...MEDIA_ASSETS];
      const total = allAssets.length;
      let loaded = 0;

      // 1. Precache all core assets atomically (HTML, CSS, JS, manifest, icons)
      for (const rel of CORE_ASSETS) {
        const url = toScopedUrl(rel);
        const res = await fetchFreshForPrecache(url);
        await cache.put(url, res);
        loaded++;
      }
      await broadcastMessage({
        type: "PWA_CACHE_PROGRESS",
        appId: APP_ID,
        version: APP_VERSION,
        loaded,
        total,
        phase: "core",
      });

      // 2. Precache media assets in small batches to avoid saturating mobile connections
      for (let i = 0; i < MEDIA_ASSETS.length; i += MEDIA_BATCH_SIZE) {
        const batch = MEDIA_ASSETS.slice(i, i + MEDIA_BATCH_SIZE);
        await Promise.all(
          batch.map(async (rel) => {
            const url = toScopedUrl(rel);
            const res = await fetchFreshForPrecache(url);
            await cache.put(url, res);
            loaded++;
          })
        );
        await broadcastMessage({
          type: "PWA_CACHE_PROGRESS",
          appId: APP_ID,
          version: APP_VERSION,
          loaded,
          total,
          phase: loaded >= total ? "done" : "media",
        });
      }

      // First install (no active SW controlling pages yet) can activate immediately.
      // Subsequent updates stay in "waiting" so gameplay is never interrupted.
      if (!self.registration.active) {
        await self.skipWaiting();
      }
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((key) => {
          // Delete ONLY older caches belonging to this game
          if (key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return Promise.resolve(false);
        })
      );
      await self.clients.claim();
      await broadcastMessage({
        type: "PWA_ACTIVATED",
        appId: APP_ID,
        version: APP_VERSION,
        cacheName: CACHE_NAME,
      });
    })()
  );
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") return;

  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
    return;
  }

  if (data.type === "GET_VERSION") {
    const reply = {
      type: "PWA_VERSION_INFO",
      appId: APP_ID,
      version: APP_VERSION,
      cacheName: CACHE_NAME,
      assetCount: CORE_ASSETS.length + MEDIA_ASSETS.length,
    };
    if (event.ports && event.ports[0]) {
      event.ports[0].postMessage(reply);
    } else if (event.source) {
      event.source.postMessage(reply);
    }
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const scopeHref = getScopeUrl().href;

  // Strictly limit handling to same-origin requests within this game's scope
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(scopeHref)) return;

  // Always bypass cache for version probe & Service Worker script itself
  if (url.pathname.endsWith("/pwa-version.json") || url.pathname.endsWith("/sw.js")) {
    event.respondWith(
      fetch(request, { cache: "no-store" }).catch(async () => {
        if (url.pathname.endsWith("/pwa-version.json")) {
          return new Response(
            JSON.stringify({ appId: APP_ID, version: APP_VERSION, offline: true }),
            { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" } }
          );
        }
        return new Response("", { status: 503, statusText: "Offline" });
      })
    );
    return;
  }

  // Navigation requests: serve consistent cached shell so HTML & JS/CSS versions match
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const indexUrl = toScopedUrl("./index.html");
        const cached =
          (await cache.match(indexUrl)) ||
          (await cache.match(scopeHref));
        if (cached) return cached;

        try {
          const networkRes = await fetch(request);
          if (networkRes && networkRes.ok) {
            cache.put(indexUrl, networkRes.clone()).catch(() => {});
          }
          return networkRes;
        } catch {
          return new Response("Offline", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }
      })()
    );
    return;
  }

  // Static game assets inside scope: versioned Cache-First with query-stripped lookup
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const canonicalUrl = stripQuery(request.url);
      const cached =
        (await cache.match(request.url)) ||
        (await cache.match(canonicalUrl));
      if (cached) return cached;

      try {
        const networkRes = await fetch(request);
        if (networkRes && networkRes.ok && networkRes.type === "basic") {
          cache.put(canonicalUrl, networkRes.clone()).catch(() => {});
        }
        return networkRes;
      } catch {
        return new Response("", { status: 503, statusText: "Offline" });
      }
    })()
  );
});
