/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "90dbb1973a07b0d054ab2d84fc74861c"
  }, {
    "url": "pwa-512x512.png",
    "revision": "288b506e5591666cd6966971129939bd"
  }, {
    "url": "pwa-192x192.png",
    "revision": "9ab1341ae677dd6fa01528b587199f26"
  }, {
    "url": "index.html",
    "revision": "a3ce462b24de4593bcf46a4551e02c5b"
  }, {
    "url": "icon.svg",
    "revision": "38e0b766d34a0b700d75ff1deb72abbf"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b9516e38080de660aa2d9d15259e1b48"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/poster_yield_savings_1797092321676-GdJgYwkC.jpg",
    "revision": null
  }, {
    "url": "assets/poster_virtual_card_1797092322773-BhZ7YBvQ.jpg",
    "revision": null
  }, {
    "url": "assets/poster_vip_dining_1797095372439-zVPi5bYr.jpg",
    "revision": null
  }, {
    "url": "assets/poster_travel_rewards_1797092323628-WIXpb45U.jpg",
    "revision": null
  }, {
    "url": "assets/poster_stock_invest_1797095355575-BaMtD0gF.jpg",
    "revision": null
  }, {
    "url": "assets/poster_qr_cashback_1797092322233-VJfobXwM.jpg",
    "revision": null
  }, {
    "url": "assets/poster_fast_credit_1797095355167-DUBugvu5.jpg",
    "revision": null
  }, {
    "url": "assets/poster_bill_cashback_1797095356164-D-Jbk-X-.jpg",
    "revision": null
  }, {
    "url": "assets/index-CsLPotiD.js",
    "revision": null
  }, {
    "url": "assets/index-BRFtIBeH.css",
    "revision": null
  }, {
    "url": "assets/dest_saigon_1797093503473-2BO-yMzL.jpg",
    "revision": null
  }, {
    "url": "assets/dest_hanoi_1797093504096-DcK1Qu7d.jpg",
    "revision": null
  }, {
    "url": "assets/dest_danang_1797093506879-F9u71Ret.jpg",
    "revision": null
  }, {
    "url": "assets/banner_global_travel_1797093499331-CXNhjWS2.jpg",
    "revision": null
  }, {
    "url": "assets/banner_gaming_hub_1797093507897-DNctTIm1.jpg",
    "revision": null
  }, {
    "url": "assets/banner_fast_loan_1797093501238-CkUooE8q.jpg",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b9516e38080de660aa2d9d15259e1b48"
  }, {
    "url": "icon.svg",
    "revision": "38e0b766d34a0b700d75ff1deb72abbf"
  }, {
    "url": "pwa-192x192.png",
    "revision": "9ab1341ae677dd6fa01528b587199f26"
  }, {
    "url": "pwa-512x512.png",
    "revision": "288b506e5591666cd6966971129939bd"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "90dbb1973a07b0d054ab2d84fc74861c"
  }, {
    "url": "manifest.webmanifest",
    "revision": "228b1392039143d3793c1ea6734160d9"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
