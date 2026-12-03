/* Al Muhajer POS – only used to show phone notifications. It does not cache anything. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(list => {
    const c = list.find(w => w.url.includes("pos.html"));
    return c ? c.focus() : self.clients.openWindow("pos.html");
  }));
});
