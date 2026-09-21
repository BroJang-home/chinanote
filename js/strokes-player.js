/* 획순 재생기 (PRD 3.7 · 4.8)
 *
 * 계약
 *   Chinote.strokesPlayer.has(ch)                 → boolean (js/data/strokes.js에 있는 글자인가)
 *   Chinote.strokesPlayer.open(ch, opts)          → 획순 모달을 연다. opts.py가 있으면 병음도 보여준다.
 *   Chinote.strokesPlayer.mount(container, ch, o) → container 안에 캔버스를 그리고
 *                                                   { replay, step, destroy, … }를 돌려준다.
 *
 * 그리는 법 (라이브러리 없이 Hanzi Writer와 같은 원리)
 *   Make Me a Hanzi 좌표계는 1024×1024이고 y가 뒤집혀 있다 →
 *   <svg viewBox="0 0 1024 1024"><g transform="scale(1,-1) translate(0,-900)">
 *   획마다 outline path(s[i])를 clipPath로 두고, 그 안에서 중심선(m[i])을 아주 굵은 선으로
 *   stroke-dasharray/stroke-dashoffset 애니메이션 → 붓이 지나가며 획이 채워진다.
 *   아직 안 그린 획은 옅은 회색 outline, 그린 획은 --ink, 지금 그리는 획은 --accent.
 *   prefers-reduced-motion이면 애니메이션 없이 전체 획을 번호와 함께 보여 준다.
 */
(function () {
  'use strict';

  var root = typeof window !== 'undefined' ? window : globalThis;
  var Chinote = (root.Chinote = root.Chinote || {});

  var SVGNS = 'http://www.w3.org/2000/svg';
  var VIEW = 1024;          /* 원본 좌표계 한 변 */
  var FLIP = 'scale(1,-1) translate(0,-900)';
  var BRUSH_WIDTH = 200;    /* 붓 굵기(원본 좌표 기준). clipPath가 획 밖을 잘라 준다. */

  /* 속도 배수. 세션 동안 마지막 선택을 기억한다(저장은 하지 않는다). */
  var SPEED_FACTOR = { normal: 1, slow: 1.9 };
  var speed = 'normal';

  var uidSeq = 0;

  /* ---------- 작은 유틸 ---------- */
  function svgEl(tag) { return document.createElementNS(SVGNS, tag); }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function prefersReducedMotion() {
    try {
      return !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) { return false; }
  }

  function entryOf(ch) {
    var table = Chinote.strokes;
    if (!table || typeof ch !== 'string' || !ch) return null;
    var e = table[ch];
    if (!e || !e.s || !e.m || !e.s.length || e.s.length !== e.m.length) return null;
    return e;
  }

  /* median 점 목록 → 폴리라인 d. 점이 하나뿐이면(아주 짧은 점획) 아주 짧은 선으로 만든다. */
  function medianD(points) {
    if (!points || !points.length) return '';
    var d = 'M' + points[0][0] + ' ' + points[0][1];
    if (points.length === 1) return d + 'L' + (points[0][0] + 0.5) + ' ' + points[0][1];
    for (var i = 1; i < points.length; i++) {
      d += 'L' + points[i][0] + ' ' + points[i][1];
    }
    return d;
  }

  /* 폴리라인 길이(원본 좌표 단위). getTotalLength에 기대지 않고 직접 잰다. */
  function medianLength(points) {
    var len = 0;
    for (var i = 1; i < points.length; i++) {
      var dx = points[i][0] - points[i - 1][0];
      var dy = points[i][1] - points[i - 1][1];
      len += Math.sqrt(dx * dx + dy * dy);
    }
    return len || 1;
  }

  /* 원본 좌표 → 화면(뒤집기 전) 좌표. 획 번호처럼 뒤집히면 안 되는 것에 쓴다. */
  function toScreen(pt) { return { x: pt[0], y: 900 - pt[1] }; }

  /* ---------- 캔버스 만들기 ---------- */
  /* opts: { showNumbers, onProgress(doneCount, total), autoplay } */
  function mount(container, ch, opts) {
    opts = opts || {};

    var wrap = document.createElement('div');
    wrap.className = 'strokes-canvas' + (opts.extraClass ? ' ' + opts.extraClass : '');

    var entry = entryOf(ch);
    if (!entry) {
      wrap.classList.add('is-empty');
      var note = document.createElement('p');
      note.className = 'strokes-empty';
      note.textContent = '이 글자는 획순 데이터가 없습니다.';
      wrap.appendChild(note);
      if (container) container.appendChild(wrap);
      return {
        strokeCount: 0,
        hasData: false,
        element: wrap,
        replay: function () {},
        step: function () {},
        showAll: function () {},
        setSpeed: function () {},
        destroy: function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
      };
    }

    var reduced = prefersReducedMotion();
    var showNumbers = opts.showNumbers != null ? !!opts.showNumbers : reduced;
    var total = entry.s.length;
    var uid = 'strokes-' + (++uidSeq);

    var svg = svgEl('svg');
    svg.setAttribute('viewBox', '0 0 ' + VIEW + ' ' + VIEW);
    svg.setAttribute('class', 'strokes-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', ch + ' 획순');

    /* 배경 십자 점선 가이드 */
    var grid = svgEl('g');
    grid.setAttribute('class', 'strokes-grid');
    grid.setAttribute('aria-hidden', 'true');
    var mid = VIEW / 2;
    [[mid, 0, mid, VIEW], [0, mid, VIEW, mid]].forEach(function (c) {
      var line = svgEl('line');
      line.setAttribute('x1', c[0]); line.setAttribute('y1', c[1]);
      line.setAttribute('x2', c[2]); line.setAttribute('y2', c[3]);
      grid.appendChild(line);
    });
    svg.appendChild(grid);

    var defs = svgEl('defs');
    svg.appendChild(defs);

    /* 글자: 원본 좌표계(y 뒤집힘)로 들어간다 */
    var glyph = svgEl('g');
    glyph.setAttribute('transform', FLIP);
    svg.appendChild(glyph);

    /* 획 번호: 뒤집히면 글씨가 거울이 되므로 바깥(뒤집지 않은) 좌표계에 둔다 */
    var numbers = svgEl('g');
    numbers.setAttribute('class', 'strokes-numbers');
    numbers.setAttribute('aria-hidden', 'true');
    if (!showNumbers) numbers.style.display = 'none';
    svg.appendChild(numbers);

    var items = [];

    entry.s.forEach(function (d, i) {
      var clipId = uid + '-c' + i;

      var clip = svgEl('clipPath');
      clip.setAttribute('id', clipId);
      clip.setAttribute('clipPathUnits', 'userSpaceOnUse');
      var clipPath = svgEl('path');
      clipPath.setAttribute('d', d);
      clip.appendChild(clipPath);
      defs.appendChild(clip);

      var g = svgEl('g');
      g.setAttribute('class', 'strokes-stroke');

      /* 아직 안 그린 획: 옅은 회색 outline */
      var outline = svgEl('path');
      outline.setAttribute('class', 'strokes-outline');
      outline.setAttribute('d', d);
      g.appendChild(outline);

      /* 붓: outline 안으로만 보이게 잘라 낸다 */
      var inkG = svgEl('g');
      inkG.setAttribute('class', 'strokes-ink');
      inkG.setAttribute('clip-path', 'url(#' + clipId + ')');
      var brush = svgEl('path');
      brush.setAttribute('class', 'strokes-brush');
      brush.setAttribute('d', medianD(entry.m[i]));
      brush.setAttribute('stroke-width', BRUSH_WIDTH);
      inkG.appendChild(brush);
      g.appendChild(inkG);

      glyph.appendChild(g);

      var len = medianLength(entry.m[i]);
      brush.style.strokeDasharray = String(len);
      brush.style.strokeDashoffset = String(len);

      items.push({ group: g, brush: brush, len: len, anim: null });

      /* 획 번호 배지 */
      var start = toScreen(entry.m[i][0]);
      var badge = svgEl('g');
      badge.setAttribute('class', 'strokes-num');
      badge.setAttribute('transform', 'translate(' +
        clamp(start.x, 56, VIEW - 56) + ',' + clamp(start.y, 56, VIEW - 56) + ')');
      var circle = svgEl('circle');
      circle.setAttribute('r', '46');
      var text = svgEl('text');
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('dy', '0.34em');
      text.textContent = String(i + 1);
      badge.appendChild(circle);
      badge.appendChild(text);
      numbers.appendChild(badge);
    });

    wrap.appendChild(svg);
    if (container) container.appendChild(wrap);

    /* ---------- 재생 제어 ---------- */
    var timers = [];
    var playToken = 0;
    var doneCount = 0;

    function report() {
      if (typeof opts.onProgress === 'function') {
        try { opts.onProgress(doneCount, total); } catch (e) { /* 무시 */ }
      }
    }

    function clearTimers() {
      timers.forEach(function (t) { root.clearTimeout(t); });
      timers = [];
    }

    function cancelAnim(it) {
      if (it.anim) {
        try { it.anim.cancel(); } catch (e) { /* 무시 */ }
        it.anim = null;
      }
    }

    function halt() {
      playToken++;
      clearTimers();
      items.forEach(cancelAnim);
    }

    function hideFrom(i) {
      for (var k = i; k < items.length; k++) {
        var it = items[k];
        cancelAnim(it);
        it.brush.style.transition = '';
        it.brush.style.strokeDashoffset = String(it.len);
        /* 둥근 선 끝 때문에 offset이 꽉 차도 시작점에 점이 보인다 → 차례가 올 때까지 숨긴다 */
        it.brush.style.visibility = 'hidden';
        it.group.classList.remove('is-drawing', 'is-done');
      }
    }

    function finish(i) {
      var it = items[i];
      cancelAnim(it);
      it.brush.style.transition = '';
      it.brush.style.strokeDashoffset = '0';
      it.brush.style.visibility = '';
      it.group.classList.remove('is-drawing');
      it.group.classList.add('is-done');
    }

    function reset() {
      halt();
      hideFrom(0);
      doneCount = 0;
      report();
    }

    function showAll() {
      halt();
      for (var i = 0; i < items.length; i++) finish(i);
      doneCount = total;
      report();
    }

    /* 획 하나를 그린다. done()은 다 그린 뒤에 부른다. */
    function draw(i, token, done) {
      var it = items[i];
      var factor = SPEED_FACTOR[speed] || 1;
      var duration = clamp(it.len * 0.85, 280, 1000) * factor;

      it.brush.style.visibility = '';
      it.group.classList.add('is-drawing');
      /* 지금 그리고 있는 획 번호를 먼저 알린다(모달의 "n번째 획" 표시용) */
      if (typeof opts.onProgress === 'function') {
        try { opts.onProgress(i + 1, total); } catch (e) { /* 무시 */ }
      }

      var endedOnce = false;
      function ended() {
        if (endedOnce || token !== playToken) return;
        endedOnce = true;
        finish(i);
        doneCount = Math.max(doneCount, i + 1);
        report();
        if (typeof done === 'function') done();
      }

      if (typeof it.brush.animate === 'function') {
        try {
          it.anim = it.brush.animate(
            [{ strokeDashoffset: String(it.len) }, { strokeDashoffset: '0' }],
            { duration: duration, easing: 'linear', fill: 'forwards' }
          );
          it.anim.onfinish = ended;
          /* 화면이 가려져 있으면 onfinish가 늦게 온다 → 타이머로도 끝을 잡는다 */
          timers.push(root.setTimeout(ended, duration + 80));
          return;
        } catch (e) { /* WAAPI가 없으면 transition으로 */ }
      }
      it.brush.style.transition = 'stroke-dashoffset ' + duration + 'ms linear';
      void it.brush.getBoundingClientRect();
      it.brush.style.strokeDashoffset = '0';
      timers.push(root.setTimeout(ended, duration + 20));
    }

    /* 처음부터 순서대로 재생 */
    function replay() {
      halt();
      hideFrom(0);
      doneCount = 0;
      report();
      if (reduced) { showAll(); return; }

      var token = playToken;
      var i = 0;
      var gap = 150 * (SPEED_FACTOR[speed] || 1);

      function next() {
        if (token !== playToken || i >= items.length) return;
        var at = i;
        draw(at, token, function () {
          i = at + 1;
          if (i < items.length) timers.push(root.setTimeout(next, gap));
        });
      }
      next();
    }

    /* 한 획씩: 누를 때마다 다음 획. 마지막 다음에는 처음으로 돌아간다. */
    function step() {
      halt();
      if (doneCount >= total) {
        hideFrom(0);
        doneCount = 0;
        report();
      }
      /* 이미 그린 데까지는 즉시 완성형으로 맞춘다 */
      for (var k = 0; k < doneCount; k++) finish(k);
      hideFrom(doneCount);
      var i = doneCount;
      if (i >= total) return;
      if (reduced) {
        finish(i);
        doneCount = i + 1;
        report();
        return;
      }
      draw(i, playToken, null);
    }

    function setSpeed(next) {
      if (next !== 'slow' && next !== 'normal') return;
      speed = next;
    }

    function destroy() {
      halt();
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }

    function setShowNumbers(v) {
      showNumbers = !!v;
      numbers.style.display = showNumbers ? '' : 'none';
    }

    /* 초기 상태 */
    if (reduced) { showAll(); }
    else if (opts.autoplay !== false) { replay(); }
    else { report(); }

    return {
      element: wrap,
      strokeCount: total,
      hasData: true,
      reducedMotion: reduced,
      replay: replay,
      step: step,
      showAll: showAll,
      reset: reset,
      setSpeed: setSpeed,
      setShowNumbers: setShowNumbers,
      destroy: destroy
    };
  }

  /* ---------- 병음 (호출하는 쪽이 opts.py를 줄 때만) ---------- */
  function pinyinNode(pyRaw) {
    var wrap = document.createElement('span');
    wrap.className = 'strokes-py';
    var parsed = null;
    if (Chinote.pinyin && typeof Chinote.pinyin.parse === 'function') {
      try { parsed = Chinote.pinyin.parse(pyRaw); } catch (e) { parsed = null; }
    }
    if (!parsed || !parsed.length) {
      wrap.className += ' py';
      wrap.textContent = pyRaw;
      return wrap;
    }
    parsed.forEach(function (syl) {
      var span = document.createElement('span');
      var toneClass = '';
      if (Chinote.pinyin && typeof Chinote.pinyin.toneClass === 'function') {
        try { toneClass = Chinote.pinyin.toneClass(syl.tone) || ''; } catch (e) { toneClass = ''; }
      }
      span.className = 'py' + (toneClass ? ' ' + toneClass : '');
      span.textContent = syl.marked || (syl.base + (syl.tone || ''));
      wrap.appendChild(span);
    });
    return wrap;
  }

  /* ---------- 모달 ---------- */
  /* 공용 모달 컴포넌트는 아직 없다(js/views/pinyin.js·hanzi.js가 각자 같은 뼈대를 쓴다).
   * 여기서도 같은 마크업(.modal-overlay > .modal-dialog > .modal-close)을 그대로 따른다. */
  function open(ch, opts) {
    opts = opts || {};
    var modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return null;
    if (!entryOf(ch)) return null;

    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    var dialog = document.createElement('div');
    dialog.className = 'modal-dialog strokes-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-label', ch + ' 획순');

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', '닫기');
    if (typeof Chinote.makeIcon === 'function') {
      closeBtn.appendChild(Chinote.makeIcon('close'));
    } else {
      closeBtn.textContent = '×';
    }

    var body = document.createElement('div');
    body.className = 'strokes-body';

    if (opts.py) body.appendChild(pinyinNode(opts.py));

    var canvasHost = document.createElement('div');
    canvasHost.className = 'strokes-host';
    body.appendChild(canvasHost);

    var meta = document.createElement('p');
    meta.className = 'strokes-meta';
    var metaCount = document.createElement('span');
    metaCount.className = 'strokes-meta-count';
    var metaNow = document.createElement('span');
    metaNow.className = 'strokes-meta-now';
    meta.appendChild(metaCount);
    meta.appendChild(metaNow);
    body.appendChild(meta);

    var controls = document.createElement('div');
    controls.className = 'strokes-controls';
    body.appendChild(controls);

    function makeBtn(label, extraClass) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'strokes-btn' + (extraClass ? ' ' + extraClass : '');
      b.textContent = label;
      controls.appendChild(b);
      return b;
    }

    var replayBtn = makeBtn('다시 보기', 'strokes-btn--primary');
    var stepBtn = makeBtn('한 획씩');
    var speedBtn = makeBtn('');

    /* 모달이 문서에 들어간 뒤에 재생한다(붙기 전에는 애니메이션이 제대로 안 도는 브라우저가 있다) */
    var player = mount(canvasHost, ch, {
      autoplay: false,
      onProgress: function (done, total) {
        metaNow.textContent = done > 0 ? (' · ' + done + '번째 획') : '';
        metaCount.textContent = total + '획';
      }
    });

    metaCount.textContent = player.strokeCount + '획';

    /* 속도 버튼은 지금 속도를 보여 주고, 누르면 다른 쪽으로 바뀐다(느리게 ↔ 보통) */
    function syncSpeedBtn() {
      var now = speed === 'slow' ? '느리게' : '보통';
      var other = speed === 'slow' ? '보통' : '느리게';
      speedBtn.textContent = '속도 ' + now;
      speedBtn.setAttribute('aria-label', '속도 ' + now + ', 누르면 ' + other + '로 바꿉니다');
    }
    syncSpeedBtn();

    /* 모션을 줄이는 설정이면 애니메이션이 없으므로 속도 토글은 의미가 없다 */
    if (player.reducedMotion) speedBtn.disabled = true;

    replayBtn.addEventListener('click', function () { player.replay(); });
    stepBtn.addEventListener('click', function () { player.step(); });
    speedBtn.addEventListener('click', function () {
      player.setSpeed(speed === 'slow' ? 'normal' : 'slow');
      syncSpeedBtn();
    });

    dialog.appendChild(closeBtn);
    dialog.appendChild(body);
    overlay.appendChild(dialog);
    modalRoot.appendChild(overlay);
    player.replay();

    var closed = false;
    function close() {
      if (closed) return;
      closed = true;
      document.removeEventListener('keydown', onKeydown);
      player.destroy();                       /* 타이머·애니메이션 정리 */
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }
    function onKeydown(e) { if (e.key === 'Escape') close(); }
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', onKeydown);

    return { close: close };
  }

  Chinote.strokesPlayer = {
    has: function (ch) { return !!entryOf(ch); },
    open: open,
    mount: mount
  };
})();
