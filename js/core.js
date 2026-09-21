/* Chinote core: 저장소, 셔플 덱, TTS, 라우터 */
(function () {
  'use strict';
  window.Chinote = window.Chinote || {};
  var Chinote = window.Chinote;
  Chinote.views = Chinote.views || {};

  /* ---------- 앱 버전 (PRD 3.10 설정 화면에 표시. sw.js CACHE_VERSION과 함께 올린다) ---------- */
  Chinote.version = '0.3.1';

  /* ---------- 테마 (PRD 2, 3.10): 라이트/다크, localStorage 저장, OS 설정을 따르지 않는다 ----------
   * index.html의 head 인라인 스크립트가 첫 페인트 전에 같은 localStorage 키를 읽어
   * html[data-theme]를 미리 세팅해 두므로(플리커 방지), 여기서는 그 상태를 이어받아
   * API로 감싸기만 한다. */
  var THEME_KEY = 'chinote.theme';
  var THEME_COLORS = { light: '#FBFBFA', dark: '#0E0F11' };

  function applyThemeColorMeta(value) {
    var meta = document.getElementById('meta-theme-color') || document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[value] || THEME_COLORS.light);
  }

  Chinote.theme = {
    get: function () {
      return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    },
    set: function (value) {
      var v = value === 'dark' ? 'dark' : 'light';
      try { window.localStorage.setItem(THEME_KEY, v); } catch (e) { /* 저장 실패는 무시 */ }
      document.documentElement.setAttribute('data-theme', v);
      applyThemeColorMeta(v);
    },
    toggle: function () {
      Chinote.theme.set(Chinote.theme.get() === 'dark' ? 'light' : 'dark');
    }
  };

  /* ---------- localStorage 설정 저장/복원 ---------- */
  var STORE_PREFIX = 'chinote.';
  Chinote.store = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(STORE_PREFIX + key);
        if (raw === null || raw === undefined) return fallback;
        return JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value));
      } catch (e) {
        /* 저장 실패는 조용히 무시 (프라이빗 모드 등) */
      }
    }
  };

  /* ---------- 전역 설정 얇은 접근자 (Chinote.store 위에 기본값만 얹는다) ----------
   * showKo: 한글 발음 표시(기본 true, PRD 3.5)
   * ttsRate: 소리 속도 'slow'|'mid'|'normal'(기본 'slow', PRD 3.8) - 예전 값('slow'/'normal')과 호환
   * ttsVoice: 고른 음성의 voiceURI 또는 name. 저장 안 돼 있으면(기본값 없음) 자동 선택(PRD 3.8)
   * audioSource: 'auto'(기본, 녹음 우선) | 'tts'(기기 음성만) — PRD 3.8 */
  var SETTINGS_DEFAULTS = { showKo: true, ttsRate: 'slow', audioSource: 'auto' };
  Chinote.settings = {
    get: function (key) {
      var fallback = SETTINGS_DEFAULTS.hasOwnProperty(key) ? SETTINGS_DEFAULTS[key] : undefined;
      return Chinote.store.get(key, fallback);
    },
    set: function (key, value) {
      Chinote.store.set(key, value);
    }
  };

  /* ---------- 셔플 덱: 한 바퀴 돌 때까지 재등장 없음, 재섞을 때 직전 항목 연속 금지 ---------- */
  function shuffleArray(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  Chinote.createShuffleDeck = function (items) {
    var source = items ? items.slice() : [];
    var deck = [];
    var lastItem = null;

    function reshuffle() {
      if (source.length === 0) { deck = []; return; }
      var arr = shuffleArray(source);
      if (lastItem !== null && arr.length > 1 && arr[0] === lastItem) {
        var idx = 1 + Math.floor(Math.random() * (arr.length - 1));
        var tmp = arr[0]; arr[0] = arr[idx]; arr[idx] = tmp;
      }
      deck = arr;
    }

    reshuffle();

    return {
      next: function () {
        if (deck.length === 0) reshuffle();
        if (deck.length === 0) return null;
        var item = deck.shift();
        lastItem = item;
        return item;
      },
      remaining: function () { return deck.length; },
      size: function () { return source.length; },
      setItems: function (newItems) {
        source = newItems ? newItems.slice() : [];
        lastItem = null;
        reshuffle();
      }
    };
  };

  /* ---------- TTS 헬퍼 (PRD 3.8): 기기 speechSynthesis, zh-CN ---------- */
  var tts = {
    supported: 'speechSynthesis' in window,
    voice: null,
    listeners: []
  };

  /* 성조(zh-CN, 중국 본토 보통화) 음성을 우선순위대로 고른다.
   * zh-TW(대만)·zh-HK(광둥어)는 피한다 - 성조·발음이 달라 학습에 맞지 않는다. */
  var ZH_PREFIXES = ['zh-cn', 'zh_cn', 'cmn-hans-cn'];
  /* 고품질 음성 이름 키워드(PRD 3.8): 자동 선택 때 이 이름이 든 음성을 먼저 고른다 */
  var QUALITY_VOICE_RE = /natural|online|neural|xiaoxiao|yunxi|google|tingting|premium|enhanced/i;
  function isTaiwanOrHongKong(lang) {
    return lang.indexOf('zh-tw') === 0 || lang.indexOf('zh_tw') === 0 ||
           lang.indexOf('zh-hk') === 0 || lang.indexOf('zh_hk') === 0;
  }
  /* zh-CN 계열(대만·홍콩 제외) 음성 전부. 설정의 음성 고르기 목록, 자동 선택 둘 다 이걸 바탕으로 한다. */
  function getZhVoices() {
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
    var out = [];
    for (var i = 0; i < voices.length; i++) {
      var lang = (voices[i].lang || '').toLowerCase();
      if (lang.indexOf('zh') === 0 && !isTaiwanOrHongKong(lang)) out.push(voices[i]);
    }
    return out;
  }
  /* 사용자가 설정에서 고른 음성(voiceURI 또는 name)을 찾는다. 없으면 null. */
  function findPreferredVoice(zhVoices, pref) {
    if (!pref) return null;
    for (var i = 0; i < zhVoices.length; i++) {
      if (zhVoices[i].voiceURI === pref || zhVoices[i].name === pref) return zhVoices[i];
    }
    return null;
  }
  /* 자동 선택(PRD 3.8): zh-CN 계열 중 고품질 이름 → zh-CN 계열 아무거나 →
   * 그 외 zh(대만·홍콩 제외) 중 고품질 이름 → 그 외 zh 아무거나, 순서로 고른다. */
  function pickAutoVoice(zhVoices) {
    var p, i, v, lang;
    for (p = 0; p < ZH_PREFIXES.length; p++) {
      for (i = 0; i < zhVoices.length; i++) {
        v = zhVoices[i]; lang = (v.lang || '').toLowerCase();
        if (lang.indexOf(ZH_PREFIXES[p]) === 0 && QUALITY_VOICE_RE.test(v.name || '')) return v;
      }
    }
    for (p = 0; p < ZH_PREFIXES.length; p++) {
      for (i = 0; i < zhVoices.length; i++) {
        v = zhVoices[i]; lang = (v.lang || '').toLowerCase();
        if (lang.indexOf(ZH_PREFIXES[p]) === 0) return v;
      }
    }
    for (i = 0; i < zhVoices.length; i++) {
      if (QUALITY_VOICE_RE.test(zhVoices[i].name || '')) return zhVoices[i];
    }
    return zhVoices.length ? zhVoices[0] : null;
  }
  function pickZhVoice() {
    if (!tts.supported) return null;
    var zhVoices = getZhVoices();
    var pref = Chinote.settings ? Chinote.settings.get('ttsVoice') : null;
    return findPreferredVoice(zhVoices, pref) || pickAutoVoice(zhVoices);
  }

  function refreshVoice() {
    var found = pickZhVoice();
    var changed = found !== tts.voice;
    tts.voice = found;
    if (changed) {
      tts.listeners.forEach(function (fn) {
        try { fn(!!tts.voice); } catch (e) {}
      });
    }
  }

  if (tts.supported) {
    refreshVoice();
    try {
      window.speechSynthesis.onvoiceschanged = refreshVoice;
    } catch (e) {}
  }

  /* 소리 속도 설정(PRD 3.8): '느리게'(기본, 0.6배) | '중간'(0.8배) | '보통'(1.0배).
   * 예전 저장값('slow'/'normal')과 호환된다 - 키 이름은 그대로 두고 slow의 배율만 낮췄다. */
  var TTS_RATE_MAP = { slow: 0.6, mid: 0.8, normal: 1.0 };
  var TTS_RATE_LABEL = { slow: '느린 속도', mid: '중간 속도', normal: '보통 속도' };
  var TTS_RATE_CYCLE = ['slow', 'mid', 'normal'];
  function currentRateMode() {
    var mode = Chinote.settings ? Chinote.settings.get('ttsRate') : 'slow';
    return TTS_RATE_MAP.hasOwnProperty(mode) ? mode : 'slow';
  }
  function nextRateMode(mode) {
    var idx = TTS_RATE_CYCLE.indexOf(mode);
    if (idx < 0) idx = 0;
    return TTS_RATE_CYCLE[(idx + 1) % TTS_RATE_CYCLE.length];
  }

  /* 같은 글자를 8초 안에 다시 읽으면 다음 속도로 순환한다(PRD 3.8: 느리게→중간→보통→느리게).
   * opts.rate를 명시하거나 opts.noCycle이면(퀴즈 자동 재생 등) 이 상태를 건드리지 않는다.
   * 다른 글자를 읽으면 순환은 기본 속도로 되돌아간다. */
  var CYCLE_WINDOW_MS = 8000;
  var cycleText = null;
  var cycleTime = 0;
  var cycleMode = null;

  /* ---------- 녹음 음성 (PRD 3.8, 4.10) ----------
   * audio/ 폴더의 mp3(audio-cmn, CC BY-SA)를 먼저 찾고 없으면 기기 TTS로 물러난다.
   * 색인은 js/data/audio-index.js → Chinote.audioIndex.
   * 경로는 모두 상대 경로라 file://로 열어도 동작한다(fetch를 쓰지 않는다). */

  /* 녹음은 원래 또박또박 느리게 읽으므로 TTS보다 덜 늦춘다. 속도를 바꿔도 음높이는
   * 반드시 유지한다(preservesPitch) — 음높이가 흔들리면 성조 학습이 망가진다. */
  var REC_RATE_MAP = { slow: 0.75, mid: 0.9, normal: 1.0 };
  var AUDIO_CACHE_MAX = 20;
  var audioCache = {};
  var audioCacheKeys = [];
  var currentAudio = null;

  /* 색인의 syl 문자열('a1 a2 …')을 조회용 객체로 한 번만 편다 */
  var sylSetCache = null;
  function sylSet() {
    if (sylSetCache) return sylSetCache;
    sylSetCache = {};
    var idx = Chinote.audioIndex;
    var raw = (idx && typeof idx.syl === 'string') ? idx.syl : '';
    raw.split(' ').forEach(function (name) { if (name) sylSetCache[name] = true; });
    return sylSetCache;
  }

  /* 한자 1글자 → 음절+성조 역색인(Chinote.syllables[*].ex). 같은 한자가 두 읽기에
   * 나오면(다음자) 어느 소리인지 알 수 없으므로 제외한다(null). */
  var charSylCache = null;
  function charSylIndex() {
    if (charSylCache) return charSylCache;
    charSylCache = {};
    var S = Chinote.syllables;
    var set = sylSet();
    if (S) {
      for (var base in S) {
        if (!Object.prototype.hasOwnProperty.call(S, base)) continue;
        var ex = S[base] && S[base].ex;
        if (!ex) continue;
        for (var t = 1; t <= 4; t++) {
          var ch = ex[t];
          if (!ch) continue;
          if (Object.prototype.hasOwnProperty.call(charSylCache, ch)) {
            charSylCache[ch] = null;          /* 두 번 나왔다 → 쓰지 않는다 */
            continue;
          }
          charSylCache[ch] = set[base + t] ? (base + t) : null;
        }
      }
    }
    return charSylCache;
  }

  function isSingleHanzi(text) {
    return typeof text === 'string' && text.length === 1 && /[㐀-鿿]/.test(text);
  }

  /* 'ma1' 같은 단일 음절이면 그 음절 파일 경로, 아니면 null */
  function sylAudioPath(py) {
    if (!py || typeof py !== 'string') return null;
    var name = py.toLowerCase();
    if (!/^[a-z]+[1-4]$/.test(name)) return null;      /* 여러 음절·경성(5)은 녹음이 없다 */
    return sylSet()[name] ? 'audio/syl/' + name + '.mp3' : null;
  }

  /* 화면에서 "이 음절은 녹음이 있는가"를 물어볼 때 쓴다(병음 화면의 버튼 활성 판단) */
  Chinote.hasSyllableAudio = function (py) { return !!sylAudioPath(py); };

  /* 색인에 있는 모든 파일 경로(설정의 "오프라인용 소리 모두 받기"가 쓴다) */
  Chinote.audioFiles = function () {
    var out = [];
    var idx = Chinote.audioIndex;
    if (!idx) return out;
    if (typeof idx.syl === 'string') {
      idx.syl.split(' ').forEach(function (n) { if (n) out.push('audio/syl/' + n + '.mp3'); });
    }
    if (idx.word) {
      for (var zh in idx.word) {
        if (Object.prototype.hasOwnProperty.call(idx.word, zh)) out.push('audio/word/' + idx.word[zh] + '.mp3');
      }
    }
    return out;
  };

  /* 재생할 녹음 파일 찾기 (PRD 3.8 순서):
   *  ① opts.py가 단일 음절 → 음절 파일
   *  ② 색인의 단어(한자 문자열이 정확히 같을 때) → 단어 파일
   *  ③ opts.py 없이 한자 1글자 → 대표 한자 역색인으로 음절 파일
   * opts.forceTts이거나 설정이 '기기 음성만'이면 찾지 않는다. */
  function findRecording(text, opts) {
    if (opts && opts.forceTts) return null;
    if (Chinote.settings.get('audioSource') === 'tts') return null;
    if (!Chinote.audioIndex) return null;
    var fromPy = sylAudioPath(opts && opts.py);
    if (fromPy) return fromPy;
    /* 한 글자는 음절 녹음을 단어 녹음보다 먼저 찾는다: 두 세트는 녹음한 사람이 달라서,
     * 낱글자가 어떤 것은 음절 세트·어떤 것은 단어 세트로 나면 목소리가 뒤섞여 들린다. */
    if (!(opts && opts.py) && isSingleHanzi(text)) {
      var name = charSylIndex()[text];
      if (name) return 'audio/syl/' + name + '.mp3';
    }
    var wordMap = Chinote.audioIndex.word;
    if (wordMap && Object.prototype.hasOwnProperty.call(wordMap, text)) {
      return 'audio/word/' + wordMap[text] + '.mp3';
    }
    return null;
  }

  /* new Audio 재사용 캐시(최근 20개). 같은 소리를 연타해도 매번 새로 받지 않는다. */
  function getAudioEl(src) {
    if (audioCache[src]) return audioCache[src];
    var el = new Audio(src);
    el.preload = 'auto';
    audioCache[src] = el;
    audioCacheKeys.push(src);
    while (audioCacheKeys.length > AUDIO_CACHE_MAX) {
      var old = audioCacheKeys.shift();
      if (old === src || !audioCache[old]) continue;
      try { audioCache[old].pause(); } catch (e) {}
      delete audioCache[old];
    }
    return el;
  }

  function dropAudioEl(src) {
    var i = audioCacheKeys.indexOf(src);
    if (i >= 0) audioCacheKeys.splice(i, 1);
    delete audioCache[src];
  }

  function stopAudio() {
    if (!currentAudio) return;
    try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {}
    currentAudio = null;
  }

  /* 녹음 재생. 로드 실패·play() 거부면 onFail(보통 TTS 대체)을 부른다. */
  function playRecording(src, rate, onFail) {
    var el;
    try { el = getAudioEl(src); } catch (e) { if (onFail) onFail(); return; }
    stopAudio();
    if (tts.supported) { try { window.speechSynthesis.cancel(); } catch (e) {} }

    var failed = false;
    function fail() {
      if (failed) return;
      failed = true;
      el.onerror = null;
      if (currentAudio === el) currentAudio = null;
      dropAudioEl(src);                       /* 다음에 다시 시도할 수 있게 캐시에서 뺀다 */
      if (typeof onFail === 'function') onFail();
    }
    el.onerror = fail;

    try {
      el.currentTime = 0;
      el.playbackRate = rate;
      el.preservesPitch = true;
      el.mozPreservesPitch = true;
      el.webkitPreservesPitch = true;
    } catch (e) {}

    currentAudio = el;
    var p;
    try { p = el.play(); } catch (e) { fail(); return; }
    if (p && typeof p.catch === 'function') p['catch'](function () { fail(); });
  }

  /* 기기 TTS로 읽는다. 읽었으면 true. */
  function speakWithTts(text, rate) {
    if (!tts.supported || !tts.voice || !text) return false;
    try {
      /* 연타 시 이전 발화를 취소하고 새로 읽는다 */
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = tts.voice.lang || 'zh-CN';
      utter.voice = tts.voice;
      utter.rate = rate;
      window.speechSynthesis.speak(utter);
    } catch (e) { return false; }
    return true;
  }

  Chinote.tts = {
    hasVoice: function () { return !!tts.voice; },
    onReady: function (fn) {
      if (typeof fn === 'function') tts.listeners.push(fn);
    },
    offReady: function (fn) {
      var idx = tts.listeners.indexOf(fn);
      if (idx >= 0) tts.listeners.splice(idx, 1);
    },
    /* zh-CN 계열(대만·홍콩 제외) 음성 목록. 설정의 음성 고르기 목록에 쓴다. */
    listVoices: function () { return getZhVoices(); },
    /* 음성 선택 저장(voiceURI 또는 name) + 즉시 반영. 빈 값('' 등)이면 자동 선택으로 되돌아간다. */
    setVoice: function (value) {
      Chinote.settings.set('ttsVoice', value || '');
      refreshVoice();
    },
    /* 소리 계층을 이 함수 하나로 모은다(PRD 3.8). 녹음(audio/)을 먼저 찾고 없으면 기기 TTS.
     *   opts.py      : 'ma1' 같은 단일 음절이면 그 음절 녹음을 먼저 쓴다
     *   opts.noCycle : 속도 순환을 건드리지 않는다(퀴즈 자동 재생 등)
     *   opts.rate    : 속도를 직접 지정(순환·설정 무시)
     *   opts.forceTts: 녹음을 쓰지 않고 기기 TTS로만 읽는다
     * 소리를 냈으면(녹음 재생 시작 또는 TTS 발화) true를 돌려준다. */
    speak: function (text, opts) {
      opts = opts || {};
      if (!text) return false;

      var src = findRecording(text, opts);
      var explicitRate = (typeof opts.rate === 'number') ? opts.rate : null;
      var mode = null;
      if (explicitRate === null) {
        if (opts.noCycle) {
          mode = currentRateMode();
        } else {
          /* 같은 소리를 8초 안에 다시 누르면 다음 속도로 순환한다. 순환 키는 실제로
           * 재생하는 대상(녹음 파일 또는 글자)이라 녹음·TTS가 섞여도 헷갈리지 않는다. */
          var key = src || text;
          var now = Date.now();
          var isCycling = key === cycleText && (now - cycleTime) <= CYCLE_WINDOW_MS;
          mode = isCycling ? nextRateMode(cycleMode) : currentRateMode();
          cycleText = key;
          cycleTime = now;
          cycleMode = mode;
          if (isCycling && Chinote.ui && typeof Chinote.ui.toast === 'function') {
            Chinote.ui.toast(TTS_RATE_LABEL[mode]);
          }
        }
      }
      var ttsRate = explicitRate !== null ? explicitRate : TTS_RATE_MAP[mode];
      var recRate = explicitRate !== null ? explicitRate : REC_RATE_MAP[mode];

      if (src) {
        /* opts.noFallback: 녹음이 실패해도 TTS로 읽지 않는다(text가 대표 한자가 아니라
         * 병음일 때 — 기기 음성이 로마자를 영어로 읽어 버리는 것을 막는다). */
        playRecording(src, recRate, opts.noFallback ? null : function () { speakWithTts(text, ttsRate); });
        return true;
      }
      stopAudio();
      return speakWithTts(text, ttsRate);
    },
    stop: function () {
      stopAudio();
      if (!tts.supported) return;
      try { window.speechSynthesis.cancel(); } catch (e) {}
    },
    /* 소리를 낼 수 있으면 내고, 아무것도 낼 수 없을 때만 음성 설치 안내를 띄운다.
     * 녹음이 있으면 기기에 중국어 음성이 없어도 소리가 나므로 안내하지 않는다. */
    speakOrNotify: function (text, opts) {
      if (!text) return;
      if (Chinote.tts.speak(text, opts)) return;
      Chinote.showVoiceHelp();
    }
  };

  /* ---------- 음성 없음 안내 모달 ---------- */
  Chinote.showVoiceHelp = function () {
    var modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return;
    /* 차례로 듣기처럼 연속 호출되는 자리에서 안내가 겹쳐 쌓이지 않게 한 번만 띄운다 */
    if (modalRoot.querySelector('.voice-help-overlay')) return;

    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay voice-help-overlay';
    var dialog = document.createElement('div');
    dialog.className = 'modal-dialog modal-info';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', '닫기');
    closeBtn.appendChild(Chinote.makeIcon('close'));

    var title = document.createElement('h2');
    title.className = 'modal-info-title';
    title.textContent = '중국어 음성을 찾을 수 없어요';

    var body = document.createElement('div');
    body.className = 'modal-info-body';

    var p1 = document.createElement('p');
    p1.textContent = '이 기기·브라우저에는 중국어(zh-CN, 중국 본토 보통화) 음성이 설치되어 있지 않은 것 같습니다.';

    var p2 = document.createElement('p');
    var b2 = document.createElement('strong');
    b2.textContent = 'Windows: ';
    p2.appendChild(b2);
    p2.appendChild(document.createTextNode('설정 → 시간 및 언어 → 음성 → 음성 추가 → 중국어(간체, 중국)'));

    var p3 = document.createElement('p');
    var b3 = document.createElement('strong');
    b3.textContent = 'Android·iPhone·Mac: ';
    p3.appendChild(b3);
    p3.appendChild(document.createTextNode('설정의 음성/텍스트 음성 변환(TTS) 언어에 중국어(중국 본토, 간체)가 있는지 확인해 보세요. 없으면 언어팩을 내려받아야 할 수 있어요. 대만(繁體)·광둥어 음성은 성조·발음이 달라 이 앱에는 맞지 않습니다.'));

    body.appendChild(p1);
    body.appendChild(p2);
    body.appendChild(p3);

    dialog.appendChild(closeBtn);
    dialog.appendChild(title);
    dialog.appendChild(body);
    overlay.appendChild(dialog);
    modalRoot.appendChild(overlay);

    function close() {
      document.removeEventListener('keydown', onKeydown);
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }
    function onKeydown(e) { if (e.key === 'Escape') close(); }
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', onKeydown);
  };

  /* ---------- 해시 라우터 ---------- */
  /* 뷰 이름 뒤에 하위 경로를 둘 수 있다: #/tones/quiz 처럼.
   * 설정 화면 = 하위 경로 없음, 진행 화면 = '/run'(또는 그 화면의 하위 경로). 새로고침으로
   * 하위 경로에 바로 들어오면 각 뷰가 스스로 설정 화면으로 돌려보낸다(모듈 스코프 플래그가
   * 새로고침 시 초기화되므로). */
  var routerContainer = null;
  var routerTitleEl = null;
  var currentView = null;
  var currentName = null;
  var currentSub = '';

  /* 라우트 이름 → 화면 제목. 다른 에이전트가 아직 해당 js/views/*.js를 안 올렸어도
   * (Chinote.views[name]이 비어 있어도) 이 표에 있는 이름이면 "준비 중" 화면을 보여주고,
   * 표에 없는 이름만 메인으로 돌려보낸다(오타·삭제된 링크 방어). */
  var ROUTE_TITLES = {
    home: '차이나 노트',
    tones: '성조',
    pinyin: '병음',
    hanzi: '한자 기초',
    words: '단어',
    sentences: '문장',
    settings: '설정',
    about: '정보·출처'
  };

  function parseHash(hash) {
    var clean = (hash || '').replace(/^#\/?/, '');
    var slashIdx = clean.indexOf('/');
    var name = slashIdx >= 0 ? clean.slice(0, slashIdx) : clean;
    var sub = slashIdx >= 0 ? clean.slice(slashIdx + 1) : '';
    if (!name) return { name: 'home', sub: '' };
    if (!ROUTE_TITLES.hasOwnProperty(name)) return { name: 'home', sub: '' };
    return { name: name, sub: sub };
  }

  /* 등록된 라우트지만 아직 view가 없을 때(다른 에이전트 작업 중, 또는 v1 범위 밖) 보여주는
   * 자리표시 화면. 절대 죽지 않는다 — 그냥 빈 화면 대신 "준비 중"만 보인다. */
  function renderComingSoon(container, title) {
    var wrap = document.createElement('div');
    wrap.className = 'coming-soon view-fade';
    var h2 = document.createElement('h2');
    h2.className = 'coming-soon-title';
    h2.textContent = title;
    var p = document.createElement('p');
    p.className = 'coming-soon-desc';
    p.textContent = '이 화면은 아직 준비 중입니다.';
    wrap.appendChild(h2);
    wrap.appendChild(p);
    container.appendChild(wrap);
  }

  /* 라우트 이름 → 개념 안내 키(PRD 3.11, 4.9). 이 표에 있는 라우트는 하위 경로에서도
   * 헤더에 안내 글자 버튼을 보이고, 하위 경로가 없는 첫 화면에서는 한 번 자동으로 연다. */
  var GUIDE_ROUTES = { tones: 'tones', pinyin: 'pinyin', hanzi: 'hanzi', words: 'words', sentences: 'sentences' };

  /* 헤더 오른쪽(#header-spacer) 자리에 안내 글자 버튼을 채운다. Chinote.guides가 아직
   * 없거나(다른 에이전트 작업 중) 그 라우트에 안내가 없으면 빈 칸으로 둔다(기존 자리표시 유지
   * → 제목이 계속 가운데 정렬된다). 버튼은 #header-spacer와 같은 44px 박스 안에 절대 위치로
   * 오른쪽 정렬해, 글자 길이가 달라도 헤더 좌우 폭 균형(레이아웃 폭)은 항상 같다. */
  function updateGuideButton(parsed) {
    var spacer = document.getElementById('header-spacer');
    if (!spacer) return;
    spacer.innerHTML = '';
    spacer.classList.remove('has-guide-btn');
    var key = GUIDE_ROUTES[parsed.name];
    var guide = key && Chinote.guides ? Chinote.guides[key] : null;
    if (!guide || !guide.button) return;
    spacer.classList.add('has-guide-btn');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'header-guide-btn';
    btn.textContent = guide.button;
    btn.addEventListener('click', function () { Chinote.showGuide(key); });
    spacer.appendChild(btn);
  }

  /* 그 단계에 처음 들어왔을 때(하위 경로 없는 첫 화면) 안내를 한 번 자동으로 연다(PRD 3.11).
   * localStorage 'guideSeen.<key>'에 기록해 다시는 자동으로 열지 않는다. */
  function maybeAutoOpenGuide(parsed) {
    var key = GUIDE_ROUTES[parsed.name];
    if (!key || parsed.sub) return;
    if (!Chinote.guides || !Chinote.guides[key]) return;
    var seenKey = 'guideSeen.' + key;
    if (Chinote.store.get(seenKey, false)) return;
    Chinote.store.set(seenKey, true);
    /* 화면 전환 페이드와 겹치지 않도록 한 틱 늦춘다 */
    setTimeout(function () {
      if (typeof Chinote.showGuide === 'function') Chinote.showGuide(key);
    }, 50);
  }

  function updateHeader(parsed) {
    var backBtn = document.getElementById('btn-back');
    updateGuideButton(parsed);
    if (!backBtn) return;
    if (parsed.name === 'home') {
      backBtn.style.visibility = 'hidden';
      backBtn.onclick = null;
    } else {
      backBtn.style.visibility = 'visible';
      var target;
      if (parsed.sub) {
        target = '#/' + parsed.name;
      } else if (parsed.name === 'about') {
        /* PRD 3.10: 정보·출처의 뒤로는 메인이 아니라 설정으로 돌아간다(설정에서 들어오므로) */
        target = '#/settings';
      } else {
        target = '#/';
      }
      backBtn.onclick = function () { window.location.hash = target; };
    }
  }

  function render() {
    var parsed = parseHash(window.location.hash);
    if (currentView && typeof currentView.unmount === 'function') {
      try { currentView.unmount(); } catch (e) { /* 뷰 정리 오류는 무시 */ }
    }
    if (!routerContainer) return;
    routerContainer.innerHTML = '';
    var view = Chinote.views[parsed.name];
    currentView = view || null;
    currentName = parsed.name;
    currentSub = parsed.sub;
    var title = (view && view.title) || ROUTE_TITLES[parsed.name] || '차이나 노트';
    if (routerTitleEl) {
      routerTitleEl.textContent = title;
    }
    try {
      document.title = title === '차이나 노트' ? title : title + ' · 차이나 노트';
    } catch (e) {}
    updateHeader(parsed);
    if (view && typeof view.mount === 'function') {
      try {
        view.mount(routerContainer, parsed.sub);
      } catch (e) {
        routerContainer.innerHTML = '<p class="error-message">화면을 불러오는 중 문제가 생겼습니다.</p>';
      }
    } else {
      /* 등록된 라우트인데 view가 아직 없다 → "화면을 찾을 수 없습니다" 대신 준비 중 화면 */
      renderComingSoon(routerContainer, title);
    }
    maybeAutoOpenGuide(parsed);
  }

  Chinote.router = {
    init: function (container, titleEl) {
      routerContainer = container;
      routerTitleEl = titleEl;
      window.addEventListener('hashchange', render);
      render();
    },
    navigate: function (hash) {
      window.location.hash = hash;
    },
    currentName: function () { return currentName; },
    currentSub: function () { return currentSub; }
  };

  /* ---------- 인라인 SVG 선 아이콘 (이모지 대체) ---------- */
  var ICON_PATHS = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    prev: '<path d="M18 5l-8 7 8 7"/><path d="M8 5v14"/>',
    next: '<path d="M6 5l8 7-8 7"/><path d="M16 5v14"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    play: '<path d="M7 4l12 8-12 8V4z" stroke-linejoin="round"/>',
    speak: '<path d="M4 9v6h4l5 4V5L8 9H4z" stroke-linejoin="round"/><path d="M16.2 9a4 4 0 010 6"/><path d="M18.6 6.5a8 8 0 010 11"/>',
    chevronDown: '<path d="M6 9l6 6 6-6"/>',
    chevronRight: '<path d="M9 6l6 6-6 6"/>',
    ai: '<path d="M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v9a1.5 1.5 0 01-1.5 1.5H9l-4 4v-4H5.5A1.5 1.5 0 014 14.5v-9z" stroke-linejoin="round"/><path d="M10 9.3c0-1.1.9-2 2-2s2 .7 2 1.6c0 1.3-2 1.5-2 3"/><path d="M12 16v.01"/>',
    strokes: '<path d="M4 20h4L18.5 9.5a2.12 2.12 0 000-3l-1-1a2.12 2.12 0 00-3 0L4 15v5z" stroke-linejoin="round"/><path d="M13.5 6.5l3 3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 13.5a7.6 7.6 0 000-3l2-1.4-2-3.4-2.3.9a7.5 7.5 0 00-2.6-1.5L14 2.5h-4l-.5 2.6a7.5 7.5 0 00-2.6 1.5l-2.3-.9-2 3.4 2 1.4a7.6 7.6 0 000 3l-2 1.4 2 3.4 2.3-.9c.76.66 1.64 1.17 2.6 1.5l.5 2.6h4l.5-2.6a7.5 7.5 0 002.6-1.5l2.3.9 2-3.4-2-1.4z" stroke-linejoin="round"/>'
  };

  Chinote.makeIcon = function (name, extraClass) {
    var span = document.createElement('span');
    span.className = 'icon' + (extraClass ? ' ' + extraClass : '');
    span.setAttribute('aria-hidden', 'true');
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '20');
    svg.setAttribute('height', '20');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.innerHTML = ICON_PATHS[name] || '';
    span.appendChild(svg);
    return span;
  };

  Chinote.makeIconButton = function (iconName, ariaLabel, extraClass) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn-icon' + (extraClass ? ' ' + extraClass : '');
    b.setAttribute('aria-label', ariaLabel);
    b.appendChild(Chinote.makeIcon(iconName));
    return b;
  };

  /* 상단 바 뒤로 버튼에도 아이콘을 채운다 (이 스크립트는 헤더 마크업 뒤에서 실행된다) */
  (function fillBackIcon() {
    var backBtn = document.getElementById('btn-back');
    if (backBtn && !backBtn.querySelector('svg')) {
      backBtn.appendChild(Chinote.makeIcon('back'));
    }
  })();

  /* ---------- 설정 화면 공용 UI (세그먼트 컨트롤 · 칩 · 접이식 칩 · 슬라이더) ---------- */
  Chinote.ui = {
    field: function (labelText) {
      var fieldset = document.createElement('fieldset');
      fieldset.className = 'settings-field';
      var legend = document.createElement('legend');
      legend.textContent = labelText;
      fieldset.appendChild(legend);
      return fieldset;
    },

    /* 단일 선택 세그먼트 컨트롤. options: [{value,label}] */
    segmented: function (name, options, current, onChange) {
      var row = document.createElement('div');
      row.className = 'segmented';
      row.setAttribute('role', 'radiogroup');
      options.forEach(function (opt) {
        var label = document.createElement('label');
        label.className = 'segmented-option' + (opt.value === current ? ' selected' : '');
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = name;
        input.value = opt.value;
        input.checked = opt.value === current;
        input.addEventListener('change', function () {
          if (!input.checked) return;
          Array.prototype.forEach.call(row.children, function (child) {
            child.classList.toggle('selected', child === label);
          });
          onChange(opt.value);
        });
        var span = document.createElement('span');
        span.textContent = opt.label;
        label.appendChild(input);
        label.appendChild(span);
        row.appendChild(label);
      });
      return row;
    },

    /* 복수 선택 칩 한 개 */
    chip: function (labelText, checked, onChange) {
      var label = document.createElement('label');
      label.className = 'chip' + (checked ? ' selected' : '');
      var input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = checked;
      input.addEventListener('change', function () {
        label.classList.toggle('selected', input.checked);
        onChange(input.checked);
      });
      var span = document.createElement('span');
      span.textContent = labelText;
      label.appendChild(input);
      label.appendChild(span);
      return label;
    },

    /* 여러 개 칩을 한 그룹으로(접지 않고 전부 보여준다) */
    chipGroup: function (items, isSelectedFn, onToggleFn) {
      var group = document.createElement('div');
      group.className = 'chip-group';
      items.forEach(function (item) {
        var checked = isSelectedFn(item.key);
        var chip = Chinote.ui.chip(item.label, checked, function (v) { onToggleFn(item.key, v); });
        group.appendChild(chip);
      });
      return group;
    },

    /* 글자·단어·문장 옆에 스피커 버튼을 붙인다. targetEl을 감싸는 인라인 앵커를 만들고
     * 그 오른쪽 바깥(left:100%)에 버튼을 절대 위치시킨다 — targetEl은 기존 흐름 그대로
     * 가운데 정렬되어 밀리지 않고, 버튼은 글자 폭에 따라 항상 그 오른쪽 옆에 붙는다.
     * (다음 단계의 "획순" 버튼도 같은 자리에 더할 수 있도록 actions를 그룹으로 둔다.) */
    attachSpeaker: function (targetEl, onSpeak, opts) {
      opts = opts || {};
      var anchor = document.createElement('span');
      anchor.className = 'speak-anchor' + (opts.extraClass ? ' ' + opts.extraClass : '');
      var parent = targetEl.parentNode;
      var nextSibling = targetEl.nextSibling;
      anchor.appendChild(targetEl);

      var actions = document.createElement('span');
      actions.className = 'speak-anchor-actions';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-speak';
      btn.setAttribute('aria-label', opts.ariaLabel || '소리 듣기');
      btn.appendChild(Chinote.makeIcon('speak'));
      btn.addEventListener('click', function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        if (typeof onSpeak === 'function') onSpeak();
      });
      actions.appendChild(btn);
      anchor.appendChild(actions);

      if (parent) parent.insertBefore(anchor, nextSibling);
      return { anchor: anchor, actions: actions, button: btn };
    },

    /* 발음·뜻 자리에 쓰는 점선 빈칸 상자. 카드를 누르면 .blank 클래스를 지워 값이 드러난다. */
    fieldSlot: function (labelText, valueText, valueClass) {
      var slot = document.createElement('span');
      slot.className = 'field-slot blank';
      var label = document.createElement('span');
      label.className = 'field-slot-label';
      label.textContent = labelText;
      var value = document.createElement('span');
      value.className = 'field-slot-value' + (valueClass ? ' ' + valueClass : '');
      value.textContent = valueText;
      slot.appendChild(label);
      slot.appendChild(value);
      return slot;
    },

    /* 행 목록 컨테이너(메인·설정 공용). 안에 Chinote.ui.row()로 만든 행을 순서대로 넣는다. */
    rowList: function () {
      var list = document.createElement('div');
      list.className = 'row-list';
      return list;
    },

    /* 행 목록의 행 하나. opts:
     *  href       : 있으면 <a>로 만든다(링크 이동)
     *  onClick    : 클릭 핸들러(href 없이 <div>로 만들 때도 쓸 수 있다)
     *  glyph      : 한자 글리프 텍스트(왼쪽, lang="zh-Hans")
     *  glyphSmall : 글리프를 작게(여러 글자일 때)
     *  icon       : glyph 대신 아이콘 이름(makeIcon)
     *  title, desc: 본문 제목·설명
     *  meta       : 오른쪽 보조 텍스트(개수 등)
     *  chevron    : true면 오른쪽에 이동 화살표
     *  control    : 오른쪽에 붙일 임의의 컨트롤 엘리먼트(세그먼트 등). 이 경우 행 자체는 클릭 대상이 아니다.
     *  ariaLabel  : 접근성 라벨
     */
    row: function (opts) {
      opts = opts || {};
      var tag = opts.href ? 'a' : (opts.control ? 'div' : (opts.onClick ? 'button' : 'div'));
      var el = document.createElement(tag);
      el.className = 'row' + (opts.extraClass ? ' ' + opts.extraClass : '');
      if (tag === 'button') el.type = 'button';
      if (opts.href) el.href = opts.href;
      if (opts.ariaLabel) el.setAttribute('aria-label', opts.ariaLabel);
      if (typeof opts.onClick === 'function') el.addEventListener('click', opts.onClick);

      if (opts.glyph) {
        var glyph = document.createElement('span');
        glyph.className = 'row-glyph' + (opts.glyphSmall ? ' is-sm' : '');
        glyph.lang = 'zh-Hans';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = opts.glyph;
        el.appendChild(glyph);
      } else if (opts.icon) {
        var iconWrap = document.createElement('span');
        iconWrap.className = 'row-glyph';
        iconWrap.setAttribute('aria-hidden', 'true');
        iconWrap.appendChild(Chinote.makeIcon(opts.icon));
        el.appendChild(iconWrap);
      }

      var body = document.createElement('span');
      body.className = 'row-body';
      if (opts.title) {
        var t = document.createElement('span');
        t.className = 'row-title';
        t.textContent = opts.title;
        body.appendChild(t);
      }
      if (opts.desc) {
        var d = document.createElement('span');
        d.className = 'row-desc';
        d.textContent = opts.desc;
        body.appendChild(d);
      }
      el.appendChild(body);

      if (opts.meta) {
        var m = document.createElement('span');
        m.className = 'row-meta';
        m.textContent = opts.meta;
        el.appendChild(m);
      }
      if (opts.control) {
        var controlWrap = document.createElement('span');
        controlWrap.className = 'row-control';
        controlWrap.appendChild(opts.control);
        el.appendChild(controlWrap);
      }
      if (opts.chevron) {
        el.appendChild(Chinote.makeIcon('chevronRight', 'row-chevron'));
      }
      return el;
    },

    sliderRow: function (min, max, step, value, ariaLabel, formatFn, onInput) {
      var row = document.createElement('div');
      row.className = 'range-row';
      var input = document.createElement('input');
      input.type = 'range';
      input.min = String(min);
      input.max = String(max);
      input.step = String(step);
      input.value = String(value);
      input.setAttribute('aria-label', ariaLabel);
      var out = document.createElement('span');
      out.className = 'range-value';
      out.textContent = formatFn(value);
      input.addEventListener('input', function () {
        var v = parseInt(input.value, 10);
        out.textContent = formatFn(v);
        onInput(v);
      });
      row.appendChild(input);
      row.appendChild(out);
      return row;
    }
  };

  /* ---------- 작은 토스트(PRD 3.8: 속도가 바뀌어 재생될 때) ----------
   * 화면 아래 가운데, 그림자 없이 --ink 배경·--bg 글자의 알약 모양. aria-live polite.
   * 한 번에 하나만 - 연타되면 타이머만 새로 잡고 같은 엘리먼트를 재사용한다. */
  var toastEl = null;
  var toastTimer = null;
  Chinote.ui.toast = function (msg) {
    if (!msg) return;
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    /* 리플로우를 강제해 연타 시에도 페이드가 다시 재생되게 한다 */
    toastEl.classList.remove('is-visible');
    void toastEl.offsetWidth;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (toastEl) toastEl.classList.remove('is-visible');
    }, 1200);
  };

  /* ---------- 공용 모달 뼈대 ---------- */
  /* buildBody(dialog, close)로 본문을 채운다. opts.wide(폭 넓게)·opts.scroll(세로 스크롤 허용)·
   * opts.onClose(닫힐 때 콜백)를 받는다. 각 화면(js/views/*)이 저마다 복제해 쓰던 모달 뼈대를
   * 하나로 모은 것 - 기존 화면들은 그대로 두고, 새로 쓰는 곳(Chinote.showGuide, 설정의 음성
   * 고르기)만 이걸 쓴다. */
  Chinote.ui.openModal = function (buildBody, opts) {
    opts = opts || {};
    var modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return null;

    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    var dialog = document.createElement('div');
    dialog.className = 'modal-dialog' +
      (opts.wide ? ' modal-dialog--wide' : '') +
      (opts.scroll ? ' modal-dialog--scroll' : '');
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', '닫기');
    closeBtn.appendChild(Chinote.makeIcon('close'));
    dialog.appendChild(closeBtn);

    function close() {
      if (Chinote.tts && typeof Chinote.tts.stop === 'function') Chinote.tts.stop();
      document.removeEventListener('keydown', onKeydown);
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (typeof opts.onClose === 'function') opts.onClose();
    }
    function onKeydown(e) { if (e.key === 'Escape') close(); }

    if (typeof buildBody === 'function') buildBody(dialog, close);

    overlay.appendChild(dialog);
    modalRoot.appendChild(overlay);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', onKeydown);
    return { close: close, dialog: dialog, overlay: overlay };
  };

  /* 병음을 성조 색으로 칠해서 그린다(안내 모달 예문용). Chinote.pinyin이 일부만 있어도
   * (다른 에이전트 작업 중) 죽지 않고 순서대로 물러난다. home.js의 buildPinyinEl과 같은 방식. */
  function buildGuidePinyin(py) {
    var wrap = document.createElement('span');
    wrap.className = 'py';
    if (!py) return wrap;
    var pinyinUtil = Chinote.pinyin;
    if (pinyinUtil && typeof pinyinUtil.parse === 'function' && typeof pinyinUtil.mark === 'function') {
      try {
        pinyinUtil.parse(py).forEach(function (syl, i) {
          var text = pinyinUtil.mark(syl.base, syl.tone);
          if (i > 0 && /^[aoe]/i.test(syl.base)) text = "'" + text;
          var span = document.createElement('span');
          span.className = typeof pinyinUtil.toneClass === 'function' ? pinyinUtil.toneClass(syl.tone) : ('tone-' + syl.tone);
          span.textContent = text;
          wrap.appendChild(span);
        });
        return wrap;
      } catch (e) { /* fallback 아래로 */ }
    }
    if (pinyinUtil && typeof pinyinUtil.toMarked === 'function') {
      try { wrap.textContent = pinyinUtil.toMarked(py); return wrap; } catch (e) {}
    }
    wrap.textContent = py;
    return wrap;
  }

  function buildGuideExample(ex) {
    var row = document.createElement('button');
    row.type = 'button';
    row.className = 'guide-example';

    var zh = document.createElement('span');
    zh.className = 'guide-example-zh';
    zh.lang = 'zh-Hans';
    zh.textContent = ex.zh || '';
    row.appendChild(zh);

    if (ex.py) row.appendChild(buildGuidePinyin(ex.py));

    if (ex.meaning) {
      var meaning = document.createElement('span');
      meaning.className = 'guide-example-meaning';
      meaning.textContent = ex.meaning;
      row.appendChild(meaning);
    }

    row.appendChild(Chinote.makeIcon('speak', 'guide-example-speak'));
    row.addEventListener('click', function () { Chinote.tts.speakOrNotify(ex.zh, { py: ex.py }); });
    return row;
  }

  /* ---------- 개념 안내 모달(PRD 3.11, 데이터는 js/data/guides.js → Chinote.guides) ----------
   * 구성: title → lead(포인트 색 옅은 면) → sections(소제목 + 문단 + 예문) → "알겠어요" 버튼.
   * 본문이 길 수 있으므로 스크롤 가능한 넓은 모달을 쓴다. */
  Chinote.showGuide = function (key) {
    var guide = Chinote.guides && Chinote.guides[key];
    if (!guide) return;

    Chinote.ui.openModal(function (dialog, close) {
      dialog.classList.add('guide-modal');

      var title = document.createElement('h2');
      title.className = 'guide-title';
      title.textContent = guide.title || '';
      dialog.appendChild(title);

      if (guide.lead) {
        var lead = document.createElement('p');
        lead.className = 'guide-lead';
        lead.textContent = guide.lead;
        dialog.appendChild(lead);
      }

      (guide.sections || []).forEach(function (sec) {
        var section = document.createElement('div');
        section.className = 'guide-section';
        if (sec.h) {
          var h = document.createElement('h3');
          h.className = 'guide-section-title';
          h.textContent = sec.h;
          section.appendChild(h);
        }
        (sec.body || []).forEach(function (paragraph) {
          var p = document.createElement('p');
          p.className = 'guide-section-body';
          p.textContent = paragraph;
          section.appendChild(p);
        });
        if (sec.examples && sec.examples.length) {
          var list = document.createElement('div');
          list.className = 'guide-example-list';
          sec.examples.forEach(function (ex) { list.appendChild(buildGuideExample(ex)); });
          section.appendChild(list);
        }
        dialog.appendChild(section);
      });

      var doneBtn = document.createElement('button');
      doneBtn.type = 'button';
      doneBtn.className = 'btn-primary guide-done-btn';
      doneBtn.textContent = '알겠어요';
      doneBtn.addEventListener('click', close);
      dialog.appendChild(doneBtn);
    }, { wide: true, scroll: true });
  };
})();
