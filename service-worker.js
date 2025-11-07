self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("vocab-app").then(cache =>
      cache.addAll([
        "./",
        "./index.html",
        "./student.html",
        "./style.css",
        "./teacher.js",
        "./student.js"
      ])
    )
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});