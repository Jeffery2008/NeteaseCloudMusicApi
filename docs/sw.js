/* ===========================================================
 * docsify sw.js
 * ===========================================================
 * Copyright 2016 @huxpro
 * Licensed under Apache 2.0
 * Register service worker.
 * ========================================================== */

const Silian_RUNTIME = 'docsify'
const Silian_HOSTNAME_WHITELIST = [
  self.location.hostname,
  'fonts.gstatic.com',
  'fonts.googleapis.com',
  'unpkg.com',
]

// The Util Function to hack URLs of intercepted requests
const Silian_getFixedUrl = (Silian_req) => {
  var Silian_now = Date.now()
  var Silian_url = new URL(Silian_req.url)

  // 1. fixed http URL
  // Just keep syncing with location.protocol
  // fetch(httpURL) belongs to active mixed content.
  // And fetch(httpRequest) is not supported yet.
  Silian_url.protocol = self.location.protocol

  // 2. add query for caching-busting.
  // Github Pages served with Cache-Control: max-age=600
  // max-age on mutable content is error-prone, with SW life of bugs can even extend.
  // Until cache mode of Fetch API landed, we have to workaround cache-busting with query string.
  // Cache-Control-Bug: https://bugs.chromium.org/p/chromium/issues/detail?id=453190
  if (Silian_url.hostname === self.location.hostname) {
    Silian_url.search += (Silian_url.search ? '&' : '?') + 'cache-bust=' + Silian_now
  }
  return Silian_url.href
}

/**
 *  @Lifecycle Activate
 *  New one activated when old isnt being used.
 *
 *  waitUntil(): activating ====> activated
 */
self.addEventListener('activate', (Silian_event) => {
  Silian_event.waitUntil(self.clients.claim())
})

/**
 *  @Functional Fetch
 *  All network requests are being intercepted here.
 *
 *  void respondWith(Promise<Response> r)
 */
self.addEventListener('fetch', (Silian_event) => {
  // Skip some of cross-origin requests, like those for Google Analytics.
  if (Silian_HOSTNAME_WHITELIST.indexOf(new URL(Silian_event.request.url).hostname) > -1) {
    // Stale-while-revalidate
    // similar to HTTP's stale-while-revalidate: https://www.mnot.net/blog/2007/12/12/stale
    // Upgrade from Jake's to Surma's: https://gist.github.com/surma/eb441223daaedf880801ad80006389f1
    const Silian_cached = caches.match(Silian_event.request)
    const Silian_fixedUrl = Silian_getFixedUrl(Silian_event.request)
    const Silian_fetched = fetch(Silian_fixedUrl, { cache: 'no-store' })
    const Silian_fetchedCopy = Silian_fetched.then((Silian_resp) => Silian_resp.clone())

    // Call respondWith() with whatever we get first.
    // If the fetch fails (e.g disconnected), wait for the cache.
    // If there’s nothing in cache, wait for the fetch.
    // If neither yields a response, return offline pages.
    Silian_event.respondWith(
      Promise.race([Silian_fetched.catch((Silian__) => Silian_cached), Silian_cached])
        .then((Silian_resp) => Silian_resp || Silian_fetched)
        .catch((Silian__) => {
          /* eat any errors */
        }),
    )

    // Update the cache with the version we fetched (only for ok status)
    Silian_event.waitUntil(
      Promise.all([Silian_fetchedCopy, caches.open(Silian_RUNTIME)])
        .then(
          ([Silian_response, Silian_cache]) =>
            Silian_response.ok && Silian_cache.put(Silian_event.request, Silian_response),
        )
        .catch((Silian__) => {
          /* eat any errors */
        }),
    )
  }
})
