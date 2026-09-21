/* Chinote 서비스 워커: 앱 셸 프리캐시 + cache-first
 * 녹음 mp3(audio/)는 수가 많고 용량이 크므로 프리캐시하지 않고, 재생할 때 담는
 * 런타임 캐시를 따로 쓴다(별도 이름이라 앱 버전을 올려도 지워지지 않는다).
 * 설정의 "오프라인용 소리 모두 받기"도 같은 캐시에 담는다. */
var CACHE_VERSION = 'chinote-v0.3.1';
var AUDIO_CACHE = 'chinote-audio-v1';

var PRECACHE_URLS = [
  './',
  './index.html',
  './css/fonts.css',
  './css/style.css',
  './css/tones.css',
  './css/pinyin.css',
  './css/hanzi.css',
  './css/trainer.css',
  './css/strokes.css',
  './js/pinyin.js',
  './js/data/pinyin.js',
  './js/data/tones.js',
  './js/data/radicals.js',
  './js/data/word-categories.js',
  './js/data/words-a.js',
  './js/data/words-b.js',
  './js/data/words-c.js',
  './js/data/words-d.js',
  './js/data/words-e.js',
  './js/data/sentence-categories.js',
  './js/data/sentences-travel.js',
  './js/data/sentences-life.js',
  './js/data/strokes.js',
  './js/data/guides.js',
  './js/data/audio-index.js',
  './js/core.js',
  './js/intro.js',
  './js/strokes-player.js',
  './js/trainer.js',
  './js/views/home.js',
  './js/views/tones.js',
  './js/views/pinyin.js',
  './js/views/hanzi.js',
  './js/views/words.js',
  './js/views/sentences.js',
  './js/views/settings.js',
  './js/views/about.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './fonts/pretendard-400.subset.woff2',
  './fonts/pretendard-500.subset.woff2',
  './fonts/pretendard-700.subset.woff2'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(function (cache) {
      /* 개별 URL마다 따로 add하고 실패는 조용히 무시한다 — 아직 다른 에이전트가
       * 올리지 않은 파일(js/data/*, js/views/{tones,pinyin,hanzi,words,sentences}.js,
       * css/{tones,pinyin,hanzi,trainer}.css 등) 하나가 404여도 설치 전체가 실패하지 않는다. */
      return Promise.all(PRECACHE_URLS.map(function (url) {
        return fetch(url).then(function (resp) {
          if (resp && resp.ok) return cache.put(url, resp);
        }).catch(function () { /* 개별 자산 실패는 무시 */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      /* 녹음 캐시(AUDIO_CACHE)는 앱 버전과 따로 간다 — 버전을 올려도 받아 둔 소리를 지우지 않는다 */
      return Promise.all(keys.filter(function (k) {
        return k !== CACHE_VERSION && k !== AUDIO_CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* audio/ 아래 요청인가 (프리캐시 대신 재생할 때 담는 런타임 캐시로 보낸다) */
function isAudioRequest(request) {
  try {
    return new URL(request.url).pathname.indexOf('/audio/') >= 0;
  } catch (e) {
    return request.url.indexOf('/audio/') >= 0;
  }
}

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  if (isAudioRequest(event.request)) {
    /* cache-first: 한 번 재생한 소리는 그 뒤로 오프라인에서도 난다 */
    event.respondWith(
      caches.open(AUDIO_CACHE).then(function (cache) {
        return cache.match(event.request).then(function (cached) {
          if (cached) return cached;
          return fetch(event.request).then(function (resp) {
            /* mp3는 Range 요청이 206으로 올 수 있다 — 200일 때만 담는다 */
            if (resp && resp.status === 200) cache.put(event.request, resp.clone());
            return resp;
          });
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request).then(function (resp) {
        if (resp && resp.ok) {
          var copy = resp.clone();
          caches.open(CACHE_VERSION).then(function (cache) { cache.put(event.request, copy); });
        }
        return resp;
      }).catch(function () { return cached; });
    })
  );
});
