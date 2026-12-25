const CACHE_NAME = "dragon-go-shell-v31";
const APP_SHELL = [
  "./",
  "./HOME.html",
  "./menu.html",
  "./index.html",
  "./kim-captcha.js?v=2",
  "./images/captcha-kim-hair.jpg",
  "./images/captcha-kim-bald.webp",
  "./market.html",
  "./profil.html",
  "./kassa_dragon.html",
  "./monitor_kuhnhya.html",
  "./monitor_klient.html",
  "./admin.html",
  "./dragon-theme.css",
  "./dragon-header.css",
  "./dragon-header.js",
  "./mao.html",
  "./vietnam-fd.html",
  "./dragon_go.webmanifest",
  "./manifest.json",
  "./sw.js",
  "./dragon_static_config.js",
  "./menu.js",
  "./menu_availability.js",
  "./dragon_kassa_modifier_logic.js",
  "./dragon_burger_menu.js",
  "./descriptions.json",
  "./logo.png",
  "./fon1.png",
  "./promo.jpg",
  "./DockIconLang.png",
  "./DockIconKorzina.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  event.respondWith(
    caches.match(request).then(cached => {
      const networkFetch = fetch(request)
        .then(response => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const targetUrl = new URL(event.notification.data?.url || "./menu.html?screen=orders", self.location.origin).href;

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(windowClients => {
      for (const client of windowClients) {
        if ("focus" in client) {
          if ("navigate" in client) {
            return client.navigate(targetUrl).then(() => client.focus());
          }
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
