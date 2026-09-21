/* 성조 화면: #/tones (모음), #/tones/learn (배우기), #/tones/quiz (듣고 맞히기), #/tones/pairs (성조 쌍)
 * PRD 3.2 · 데이터 계약 PRD 4.4. Chinote.tones / Chinote.tonePairs / Chinote.toneSandhi / Chinote.toneQuiz /
 * Chinote.pinyin 이 아직 없어도 죽지 않고 "데이터 준비 중"을 보여준다. */
(function () {
  'use strict';
  window.Chinote = window.Chinote || {};
  var Chinote = window.Chinote;
  Chinote.views = Chinote.views || {};

  var SVGNS = 'http://www.w3.org/2000/svg';

  /* ========================================================================
   * 데이터 접근 헬퍼
   * ==================================================================== */
  function hasPinyinApi() {
    return !!(Chinote.pinyin && typeof Chinote.pinyin.parse === 'function' && typeof Chinote.pinyin.mark === 'function');
  }
  function toneClassOf(n) {
    if (hasPinyinApi() && typeof Chinote.pinyin.toneClass === 'function') {
      try { return Chinote.pinyin.toneClass(n); } catch (e) { /* 무시하고 안전망으로 */ }
    }
    return 'tone-' + n;
  }
  function hasTones() { return Array.isArray(Chinote.tones) && Chinote.tones.length > 0; }
  function hasPairs() { return Array.isArray(Chinote.tonePairs) && Chinote.tonePairs.length > 0; }
  function hasSandhi() { return Array.isArray(Chinote.toneSandhi) && Chinote.toneSandhi.length > 0; }
  function hasQuizSingle() {
    return !!(Chinote.toneQuiz && Array.isArray(Chinote.toneQuiz.single) && Chinote.toneQuiz.single.length > 0);
  }

  function findTone(n) {
    if (!hasTones()) return null;
    for (var i = 0; i < Chinote.tones.length; i++) {
      if (Chinote.tones[i].tone === n) return Chinote.tones[i];
    }
    return null;
  }

  /* py('ma3') 끝자리 숫자로 성조를 읽는다. Chinote.pinyin 없이도 동작하는 안전망. */
  function syllableTone(py) {
    if (!py) return null;
    var m = /([1-5])$/.exec(py);
    return m ? parseInt(m[1], 10) : null;
  }
  function syllableBase(py) {
    return py ? py.replace(/[1-5]$/, '') : '';
  }
  /* 여러 음절이 붙은 병음('ni3hao3')을 음절 단위로 쪼갠다(Chinote.pinyin 없을 때 안전망) */
  function fallbackParseSyllables(pyRaw) {
    var out = [];
    var re = /[a-zA-Z]+[1-5]/g;
    var m;
    while ((m = re.exec(pyRaw))) {
      var tok = m[0];
      out.push({ base: tok.slice(0, -1), tone: parseInt(tok.slice(-1), 10) });
    }
    return out;
  }

  function toneNumLabel(n) { return n === 5 ? '경성' : n + '성'; }

  /* 경성(5성)은 자체 높이가 없다. 그래프에서는 짧은 점으로 그리고, 높이는 앞 성조에 따라 정한다
   * (PRD 3.11): 1성 뒤 2, 2성 뒤 3, 3성 뒤 4, 4성 뒤 1. 앞 성조를 모르는 단독 아이콘은 가운데(3). */
  var TONE5_HEIGHT_AFTER = { 1: 2, 2: 3, 3: 4, 4: 1 };
  var TONE_LINE_STROKE_WIDTH = 4; /* css .tones-graph-line stroke-width와 맞춘다 */
  var TONE5_DOT_RADIUS = TONE_LINE_STROKE_WIDTH * 1.3;

  /* 성조 번호 → 그래프 세그먼트. 5성(경성)은 점(dot)으로, afterTone(앞 성조)이 있으면 그에 맞는 높이로 */
  function toneSegment(toneNum, afterTone) {
    if (toneNum === 5) {
      var h = (afterTone && TONE5_HEIGHT_AFTER[afterTone]) ? TONE5_HEIGHT_AFTER[afterTone] : 3;
      return { tone: 5, contour: [h], dot: true };
    }
    var def = findTone(toneNum);
    return { tone: toneNum, contour: (def && def.contour) || [3, 3] };
  }

  /* ========================================================================
   * 공용 DOM 빌더: 한자 · 병음(.py.tone-N) · 성조 그래프
   * ==================================================================== */
  function hanziEl(text, extraClass) {
    var el = document.createElement('span');
    el.className = 'tones-hanzi' + (extraClass ? ' ' + extraClass : '');
    el.lang = 'zh-Hans';
    el.textContent = text || '';
    return el;
  }

  /* 병음을 음절마다 <span class="py tone-N">로 그린다(PRD 4.4) */
  function pinyinNode(pyRaw, extraClass) {
    var wrap = document.createElement('span');
    wrap.className = 'tones-py-word' + (extraClass ? ' ' + extraClass : '');
    if (!pyRaw) return wrap;
    var syllables = null;
    if (hasPinyinApi()) {
      try { syllables = Chinote.pinyin.parse(pyRaw); } catch (e) { syllables = null; }
    }
    if (!syllables || !syllables.length) syllables = fallbackParseSyllables(pyRaw);
    syllables.forEach(function (syl) {
      var span = document.createElement('span');
      span.className = 'py ' + toneClassOf(syl.tone);
      var text = syl.base + (syl.tone || '');
      if (hasPinyinApi()) {
        try { text = Chinote.pinyin.mark(syl.base, syl.tone); } catch (e) { /* 표기 실패 시 숫자 병음 유지 */ }
      }
      span.textContent = text;
      wrap.appendChild(span);
    });
    return wrap;
  }

  function svgElNode(tag) { return document.createElementNS(SVGNS, tag); }

  /* Catmull-Rom → 3차 베지어 변환으로 점들을 부드러운 곡선으로 잇는다 */
  function catmullRomPath(points) {
    if (points.length === 1) return 'M' + points[0][0] + ',' + points[0][1];
    if (points.length === 2) return 'M' + points[0][0] + ',' + points[0][1] + ' L' + points[1][0] + ',' + points[1][1];
    var d = 'M' + points[0][0] + ',' + points[0][1];
    for (var i = 0; i < points.length - 1; i++) {
      var p0 = points[i === 0 ? i : i - 1];
      var p1 = points[i];
      var p2 = points[i + 1];
      var p3 = points[i + 2 < points.length ? i + 2 : i + 1];
      var c1x = p1[0] + (p2[0] - p0[0]) / 6;
      var c1y = p1[1] + (p2[1] - p0[1]) / 6;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6;
      var c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ' C' + c1x + ',' + c1y + ' ' + c2x + ',' + c2y + ' ' + p2[0] + ',' + p2[1];
    }
    return d;
  }

  /* segments: [{tone, contour:[1~5,…], dashed:[1~5,…]?}, …]
   * opts.overlay=true면 모든 구간을 같은 폭에 겹쳐 그린다(네 성조 비교용) */
  function buildContourSvg(segments, opts) {
    opts = opts || {};
    var w = opts.width || 160;
    var h = opts.height || 72;
    var padX = 6, padY = 8;
    var innerW = w - padX * 2;
    var innerH = h - padY * 2;
    var n = segments.length || 1;

    var svg = svgElNode('svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('class', 'tones-graph-svg' + (opts.extraClass ? ' ' + opts.extraClass : ''));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');

    for (var lvl = 1; lvl <= 5; lvl++) {
      var y = padY + innerH * (1 - (lvl - 1) / 4);
      var line = svgElNode('line');
      line.setAttribute('x1', padX); line.setAttribute('x2', w - padX);
      line.setAttribute('y1', y); line.setAttribute('y2', y);
      line.setAttribute('class', 'tones-graph-hair');
      svg.appendChild(line);
    }

    function toPoints(contour, segIndex) {
      var segW = opts.overlay ? innerW : innerW / n;
      var x0 = opts.overlay ? padX : padX + segW * segIndex;
      return contour.map(function (v, i) {
        var x = x0 + segW * (contour.length === 1 ? 0.5 : i / (contour.length - 1));
        var y = padY + innerH * (1 - (v - 1) / 4);
        return [x, y];
      });
    }

    segments.forEach(function (seg, i) {
      /* 경성: 곡선 대신 짧은 점 하나(반지름은 선 두께의 약 1.3배) */
      if (seg.dot) {
        var pt = toPoints(seg.contour, i)[0];
        var circle = svgElNode('circle');
        circle.setAttribute('cx', pt[0]);
        circle.setAttribute('cy', pt[1]);
        circle.setAttribute('r', TONE5_DOT_RADIUS);
        circle.setAttribute('class', 'tones-graph-dot ' + toneClassOf(seg.tone));
        svg.appendChild(circle);
        return;
      }
      var path = svgElNode('path');
      path.setAttribute('d', catmullRomPath(toPoints(seg.contour, i)));
      path.setAttribute('class', 'tones-graph-line ' + toneClassOf(seg.tone));
      svg.appendChild(path);
      if (seg.dashed) {
        var dpath = svgElNode('path');
        dpath.setAttribute('d', catmullRomPath(toPoints(seg.dashed, i)));
        dpath.setAttribute('class', 'tones-graph-line tones-graph-line--dashed ' + toneClassOf(seg.tone));
        svg.appendChild(dpath);
      }
    });

    return svg;
  }

  /* 왼쪽에 "높음/낮음" 라벨을 붙인 그래프 컴포넌트 */
  function graphWithLabels(segments, opts) {
    var wrap = document.createElement('div');
    wrap.className = 'tones-graph' + (opts && opts.extraClass ? ' ' + opts.extraClass : '');
    var labels = document.createElement('div');
    labels.className = 'tones-graph-labels';
    var high = document.createElement('span'); high.textContent = '높음';
    var low = document.createElement('span'); low.textContent = '낮음';
    labels.appendChild(high);
    labels.appendChild(low);
    wrap.appendChild(labels);
    wrap.appendChild(buildContourSvg(segments, opts));
    return wrap;
  }

  function miniGraph(toneNum, opts) {
    return buildContourSvg([toneSegment(toneNum, opts && opts.afterTone)], {
      width: (opts && opts.width) || 40,
      height: (opts && opts.height) || 22,
      extraClass: 'tones-graph-svg--mini'
    });
  }

  function legendItem(kind, text) {
    var span = document.createElement('span');
    span.className = 'tones-graph-legend-item';
    var swatch = document.createElement('span');
    swatch.className = 'tones-graph-legend-swatch tone-3' + (kind === 'dashed' ? ' is-dashed' : '');
    var label = document.createElement('span');
    label.textContent = text;
    span.appendChild(swatch);
    span.appendChild(label);
    return span;
  }

  function speakerButton(text, ariaLabel) {
    var btn = Chinote.makeIconButton('speak', ariaLabel || '소리 듣기');
    btn.classList.add('btn-speak');
    btn.addEventListener('click', function (e) {
      if (e && e.stopPropagation) e.stopPropagation();
      Chinote.tts.speakOrNotify(text);
    });
    return btn;
  }

  /* ========================================================================
   * #/tones — 모음: 배우기 / 듣고 맞히기 / 성조 쌍
   * ==================================================================== */
  var activeCleanup = null;

  /* 네 성조 비교 "차례로 듣기"의 예약 타이머(챕터 전환·화면 이탈 시 정리) */
  var sequencePlayTimers = [];
  function clearSequenceTimers() {
    sequencePlayTimers.forEach(function (id) { clearTimeout(id); });
    sequencePlayTimers = [];
  }

  function renderIndex(container) {
    var wrap = document.createElement('div');
    wrap.className = 'tones-view tones-index view-fade';

    var intro = document.createElement('div');
    intro.className = 'tones-index-intro';
    var h2 = document.createElement('h2');
    h2.textContent = '성조';
    var p = document.createElement('p');
    p.textContent = '중국어는 소리의 높낮이(성조)로 뜻이 갈려요. 설명 → 듣기 → 구분하기 순서로 익혀 보세요.';
    intro.appendChild(h2);
    intro.appendChild(p);
    wrap.appendChild(intro);

    if (!hasTones()) {
      var notice = document.createElement('p');
      notice.className = 'empty-notice';
      notice.textContent = '성조 데이터가 아직 없습니다. 데이터 준비 후 다시 열어주세요.';
      wrap.appendChild(notice);
      container.appendChild(wrap);
      return;
    }

    var hint = document.createElement('p');
    hint.className = 'tones-index-hint';
    hint.textContent = '처음이면 배우기부터 해보세요.';
    wrap.appendChild(hint);

    var list = Chinote.ui.rowList();
    list.appendChild(Chinote.ui.row({
      href: '#/tones/learn',
      title: '배우기',
      desc: '성조 5개를 하나씩 배우고 마지막에 네 성조를 비교합니다.',
      meta: Chinote.tones.length + '장',
      chevron: true
    }));
    list.appendChild(Chinote.ui.row({
      href: '#/tones/quiz',
      title: '듣고 맞히기',
      desc: '소리를 듣고 어떤 성조인지 골라봅니다.',
      chevron: true
    }));
    list.appendChild(Chinote.ui.row({
      href: '#/tones/pairs',
      title: '성조 쌍',
      desc: '두 음절이 만났을 때의 소리와 변조 규칙을 봅니다.',
      meta: hasPairs() ? Chinote.tonePairs.length + '개' : '',
      chevron: true
    }));
    wrap.appendChild(list);

    container.appendChild(wrap);
  }

  Chinote.views.tones = {
    title: '성조',
    mount: function (container, sub) {
      activeCleanup = null;
      if (sub === 'learn') { renderLearn(container); }
      else if (sub === 'quiz') { renderQuiz(container); }
      else if (sub === 'pairs') { renderPairs(container); }
      else { renderIndex(container); }
    },
    unmount: function () {
      if (activeCleanup) { try { activeCleanup(); } catch (e) { /* 정리 오류는 무시 */ } }
      activeCleanup = null;
      Chinote.tts.stop();
    }
  };

  /* 아래 배우기/퀴즈/성조 쌍 구현은 이어서 정의한다(임시 전방 선언은 쓰지 않고,
   * 위 mount에서 참조하는 renderLearn/renderQuiz/renderPairs는 함수 선언이라 호이스팅된다). */

  /* ========================================================================
   * #/tones/learn — 배우기: 성조 5장 + 네 성조 비교
   * ==================================================================== */
  function buildCompareItems() {
    var found = {};
    if (hasTones()) {
      [1, 2, 3, 4].forEach(function (tn) {
        var def = findTone(tn);
        if (!def || !Array.isArray(def.examples)) return;
        var hit = null;
        def.examples.forEach(function (ex) {
          if (!hit && syllableBase(ex.py) === 'ma') hit = ex;
        });
        if (hit) found[tn] = hit;
      });
    }
    var complete = [1, 2, 3, 4].every(function (tn) { return !!found[tn]; });
    if (complete) return [found[1], found[2], found[3], found[4]];
    /* 데이터에 ma1~ma4 예시가 없으면 어느 교재에나 나오는 표준 예시로 대신한다(妈麻马骂) */
    return [
      { zh: '妈', py: 'ma1', meaning: '엄마' },
      { zh: '麻', py: 'ma2', meaning: '삼(마)' },
      { zh: '马', py: 'ma3', meaning: '말' },
      { zh: '骂', py: 'ma4', meaning: '욕하다' }
    ];
  }

  function buildLearnChapters() {
    var chapters = [];
    if (!hasTones()) return chapters;
    Chinote.tones.slice().sort(function (a, b) { return a.tone - b.tone; }).forEach(function (t) {
      chapters.push({ type: t.tone === 5 ? 'tone5' : 'tone', tone: t });
    });
    chapters.push({ type: 'compare', items: buildCompareItems() });
    return chapters;
  }

  function buildExampleButton(ex) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tones-example';
    btn.appendChild(hanziEl(ex.zh, 'tones-example-hanzi'));
    btn.appendChild(pinyinNode(ex.py, 'tones-example-py'));
    if (ex.meaning) {
      var m = document.createElement('span');
      m.className = 'tones-example-meaning';
      m.textContent = ex.meaning;
      btn.appendChild(m);
    }
    btn.setAttribute('aria-label', ex.zh + ' 소리 듣기');
    /* 단일 음절 예시는 py를 같이 넘겨 음절 녹음(audio/syl)을 먼저 쓰게 한다(PRD 3.8) */
    btn.addEventListener('click', function () { Chinote.tts.speakOrNotify(ex.zh, { py: ex.py }); });
    return btn;
  }

  function buildToneChapter(t) {
    var el = document.createElement('div');
    el.className = 'tones-chapter';

    var seg = { tone: t.tone, contour: t.contour || [3, 3] };
    var hasFull = t.tone === 3 && Array.isArray(t.contourFull);
    if (hasFull) seg.dashed = t.contourFull;
    el.appendChild(graphWithLabels([seg], { extraClass: 'tones-chapter-graph' }));

    if (hasFull) {
      var legend = document.createElement('div');
      legend.className = 'tones-graph-legend';
      legend.appendChild(legendItem('solid', '단어·문장 속에서'));
      legend.appendChild(legendItem('dashed', '혼자 또박또박 읽을 때'));
      el.appendChild(legend);
    }

    var nick = document.createElement('h3');
    nick.className = 'tones-chapter-nick';
    nick.textContent = toneNumLabel(t.tone) + (t.nick ? ' · ' + t.nick : '');
    el.appendChild(nick);

    if (t.desc) {
      var desc = document.createElement('p');
      desc.className = 'tones-chapter-desc';
      desc.textContent = t.desc;
      el.appendChild(desc);
    }
    if (t.feel) {
      var feel = document.createElement('p');
      feel.className = 'tones-chapter-feel';
      feel.textContent = t.feel;
      el.appendChild(feel);
    }
    if (t.mistake) {
      var mistake = document.createElement('p');
      mistake.className = 'tones-chapter-mistake';
      mistake.textContent = '흔한 실수: ' + t.mistake;
      el.appendChild(mistake);
    }
    if (Array.isArray(t.examples) && t.examples.length) {
      var exWrap = document.createElement('div');
      exWrap.className = 'tones-example-list';
      t.examples.forEach(function (ex) { exWrap.appendChild(buildExampleButton(ex)); });
      el.appendChild(exWrap);
    }
    return el;
  }

  /* 경성 장 전용: tonePairs의 N-5 조합 첫 단어를 예시로 쓴다 */
  function tone5MiniExample(afterTone) {
    if (!hasPairs()) return null;
    var pair = null;
    Chinote.tonePairs.forEach(function (p) { if (p.id === afterTone + '-5') pair = p; });
    return (pair && Array.isArray(pair.words) && pair.words.length) ? pair.words[0] : null;
  }

  function buildTone5Chapter(t) {
    var el = document.createElement('div');
    el.className = 'tones-chapter tones-chapter--five';

    var nick = document.createElement('h3');
    nick.className = 'tones-chapter-nick';
    nick.textContent = toneNumLabel(t.tone) + (t.nick ? ' · ' + t.nick : '');
    el.appendChild(nick);

    if (t.desc) {
      var desc = document.createElement('p');
      desc.className = 'tones-chapter-desc';
      desc.textContent = t.desc;
      el.appendChild(desc);
    }
    if (t.feel) {
      var feel = document.createElement('p');
      feel.className = 'tones-chapter-feel';
      feel.textContent = t.feel;
      el.appendChild(feel);
    }

    var note = document.createElement('p');
    note.className = 'tones-chapter-five-note';
    note.textContent = '경성은 제 높이가 없어요. 앞 글자에 가볍게 붙어서, 앞 성조에 따라 높이가 달라져요.';
    el.appendChild(note);

    var grid = document.createElement('div');
    grid.className = 'tones-five-grid';
    [1, 2, 3, 4].forEach(function (afterTone) {
      var cell = document.createElement('div');
      cell.className = 'tones-five-cell';

      var graphWrap = document.createElement('div');
      graphWrap.className = 'tones-five-graph';
      graphWrap.appendChild(buildContourSvg(
        [toneSegment(afterTone), toneSegment(5, afterTone)],
        { width: 64, height: 40, extraClass: 'tones-graph-svg--five' }
      ));
      cell.appendChild(graphWrap);

      var label = document.createElement('p');
      label.className = 'tones-five-label';
      label.textContent = toneNumLabel(afterTone) + ' + 경성';
      cell.appendChild(label);

      var example = tone5MiniExample(afterTone);
      if (example) cell.appendChild(buildExampleButton(example));

      grid.appendChild(cell);
    });
    el.appendChild(grid);

    if (t.mistake) {
      var mistake = document.createElement('p');
      mistake.className = 'tones-chapter-mistake';
      mistake.textContent = '흔한 실수: ' + t.mistake;
      el.appendChild(mistake);
    }

    return el;
  }

  function buildCompareChapter(items) {
    var el = document.createElement('div');
    el.className = 'tones-chapter tones-chapter--compare';

    var segs = items.map(function (it) {
      var tn = syllableTone(it.py) || 1;
      var def = findTone(tn);
      return { tone: tn, contour: (def && def.contour) || [3, 3] };
    });
    el.appendChild(graphWithLabels(segs, { overlay: true, extraClass: 'tones-chapter-graph tones-chapter-graph--overlay' }));

    var nick = document.createElement('h3');
    nick.className = 'tones-chapter-nick';
    nick.textContent = '네 성조 비교';
    el.appendChild(nick);

    var desc = document.createElement('p');
    desc.className = 'tones-chapter-desc';
    desc.textContent = '같은 음절이라도 성조가 다르면 완전히 다른 말이 됩니다. 하나씩 눌러 소리를 비교해 보세요.';
    el.appendChild(desc);

    var exWrap = document.createElement('div');
    exWrap.className = 'tones-example-list tones-example-list--compare';
    items.forEach(function (it) { exWrap.appendChild(buildExampleButton(it)); });
    el.appendChild(exWrap);

    var seqBtn = document.createElement('button');
    seqBtn.type = 'button';
    seqBtn.className = 'btn-secondary tones-compare-sequence';
    seqBtn.textContent = '차례로 듣기';
    seqBtn.addEventListener('click', function () {
      clearSequenceTimers();
      var buttons = Array.prototype.slice.call(exWrap.querySelectorAll('.tones-example'));
      buttons.forEach(function (b) { b.classList.remove('is-playing'); });
      items.forEach(function (it, i) {
        var id = setTimeout(function () {
          buttons.forEach(function (b) { b.classList.remove('is-playing'); });
          if (buttons[i]) buttons[i].classList.add('is-playing');
          Chinote.tts.speakOrNotify(it.zh, { py: it.py, noCycle: true });
          if (i === items.length - 1) {
            var clearId = setTimeout(function () {
              if (buttons[i]) buttons[i].classList.remove('is-playing');
            }, 900);
            sequencePlayTimers.push(clearId);
          }
        }, i * 1200);
        sequencePlayTimers.push(id);
      });
    });
    el.appendChild(seqBtn);

    return el;
  }

  function renderLearn(container) {
    var chapters = buildLearnChapters();
    var wrap = document.createElement('div');
    wrap.className = 'tones-view tones-learn view-fade';
    container.appendChild(wrap);

    if (chapters.length === 0) {
      var notice = document.createElement('p');
      notice.className = 'empty-notice';
      notice.textContent = '성조 데이터가 아직 없습니다. 데이터 준비 후 다시 열어주세요.';
      wrap.appendChild(notice);
      return;
    }

    var index = 0;

    var progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    var progressFill = document.createElement('div');
    progressFill.className = 'progress-fill';
    progressBar.appendChild(progressFill);
    wrap.appendChild(progressBar);

    var stage = document.createElement('div');
    stage.className = 'tones-learn-stage';
    wrap.appendChild(stage);

    var controlBar = document.createElement('div');
    controlBar.className = 'control-bar';
    var controls = document.createElement('div');
    controls.className = 'control-bar-inner';
    controlBar.appendChild(controls);

    var prevBtn = Chinote.makeIconButton('prev', '이전 장');
    var nextBtn = Chinote.makeIconButton('next', '다음 장');
    var exitBtn = document.createElement('button');
    exitBtn.type = 'button';
    exitBtn.className = 'btn-exit';
    exitBtn.textContent = '나가기';
    exitBtn.setAttribute('aria-label', '배우기 끝내고 성조 화면으로 나가기');
    exitBtn.addEventListener('click', function () { Chinote.router.navigate('#/tones'); });

    controls.appendChild(prevBtn);
    controls.appendChild(nextBtn);
    controls.appendChild(exitBtn);
    container.appendChild(controlBar);

    function renderChapter() {
      Chinote.tts.stop();
      clearSequenceTimers();
      stage.innerHTML = '';
      progressFill.style.width = ((index + 1) / chapters.length * 100) + '%';
      var ch = chapters[index];
      var chapterEl;
      if (ch.type === 'tone5') chapterEl = buildTone5Chapter(ch.tone);
      else if (ch.type === 'compare') chapterEl = buildCompareChapter(ch.items);
      else chapterEl = buildToneChapter(ch.tone);
      stage.appendChild(chapterEl);
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === chapters.length - 1;
    }

    prevBtn.addEventListener('click', function () { if (index > 0) { index--; renderChapter(); } });
    nextBtn.addEventListener('click', function () { if (index < chapters.length - 1) { index++; renderChapter(); } });

    function onKeydown(e) {
      if (e.key === 'ArrowRight') { if (index < chapters.length - 1) { index++; renderChapter(); } }
      else if (e.key === 'ArrowLeft') { if (index > 0) { index--; renderChapter(); } }
    }
    document.addEventListener('keydown', onKeydown);

    /* 스와이프(선택 기능): 가로로 크게 밀면 이전/다음 장 */
    var touchStartX = null;
    function onTouchStart(e) { touchStartX = (e.touches && e.touches[0]) ? e.touches[0].clientX : null; }
    function onTouchEnd(e) {
      if (touchStartX == null) return;
      var endX = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientX : touchStartX;
      var dx = endX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) < 40) return;
      if (dx < 0 && index < chapters.length - 1) { index++; renderChapter(); }
      else if (dx > 0 && index > 0) { index--; renderChapter(); }
    }
    stage.addEventListener('touchstart', onTouchStart, { passive: true });
    stage.addEventListener('touchend', onTouchEnd, { passive: true });

    renderChapter();

    activeCleanup = function () {
      document.removeEventListener('keydown', onKeydown);
      stage.removeEventListener('touchstart', onTouchStart);
      stage.removeEventListener('touchend', onTouchEnd);
      clearSequenceTimers();
      if (controlBar.parentNode) controlBar.parentNode.removeChild(controlBar);
    };
  }

  /* ========================================================================
   * #/tones/quiz — 듣고 맞히기: 단계 선택 → 진행 (같은 해시 안에서 내부 전환)
   * ==================================================================== */
  var QUIZ_STEPS = [
    { id: 1, label: '① 1성 vs 4성', desc: '가장 뚜렷하게 다른 짝부터', tones: [1, 4] },
    { id: 2, label: '② 2성 vs 3성', desc: '가장 헷갈리는 짝', tones: [2, 3] },
    { id: 3, label: '③ 네 성조 전부', desc: '1~4성을 모두 구분', tones: [1, 2, 3, 4] },
    { id: 4, label: '④ 2음절', desc: '앞 음절·뒤 음절 성조를 각각 고르기', pairMode: true }
  ];

  function stepAvailable(step) {
    if (step.pairMode) return hasPairs();
    if (!hasQuizSingle()) return false;
    return step.tones.some(function (t) {
      return Chinote.toneQuiz.single.some(function (it) { return syllableTone(it.py) === t; });
    });
  }

  function buildToneOptionButton(toneNum, onClick) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tones-quiz-option';
    btn.appendChild(miniGraph(toneNum));
    var label = document.createElement('span');
    label.textContent = toneNumLabel(toneNum);
    btn.appendChild(label);
    btn.addEventListener('click', onClick);
    return btn;
  }

  function buildSingleDeck(tones) {
    return (Chinote.toneQuiz && Chinote.toneQuiz.single ? Chinote.toneQuiz.single : [])
      .filter(function (it) { return tones.indexOf(syllableTone(it.py)) >= 0; })
      .map(function (it) {
        return { kind: 'single', zh: it.zh, py: it.py, meaning: it.meaning || '', tone: syllableTone(it.py) };
      });
  }

  function buildPairDeck() {
    var items = [];
    (Chinote.tonePairs || []).forEach(function (pair) {
      (pair.words || []).forEach(function (w) {
        var answerTones = pair.tones;
        /* 3성+3성은 적힌 성조와 실제 소리가 다르다(변조): 정답은 실제 소리(2성+3성) */
        if (pair.id === '3-3') answerTones = [2, 3];
        items.push({
          kind: 'pair', zh: w.zh, py: w.py, meaning: w.meaning || '',
          tones: pair.tones, answerTones: answerTones, pairId: pair.id
        });
      });
    });
    return items;
  }

  function renderQuizSelect(container, onStart) {
    var wrap = document.createElement('div');
    wrap.className = 'tones-view tones-quiz-select view-fade';
    var h2 = document.createElement('h2');
    h2.className = 'tones-section-title';
    h2.textContent = '단계를 골라주세요';
    wrap.appendChild(h2);

    if (!hasQuizSingle() && !hasPairs()) {
      var notice = document.createElement('p');
      notice.className = 'empty-notice';
      notice.textContent = '퀴즈 데이터가 아직 없습니다. 데이터 준비 후 다시 열어주세요.';
      wrap.appendChild(notice);
      container.appendChild(wrap);
      return function () {};
    }

    var list = Chinote.ui.rowList();
    QUIZ_STEPS.forEach(function (step) {
      var available = stepAvailable(step);
      var row = Chinote.ui.row({
        title: step.label,
        desc: available ? step.desc : step.desc + ' · 데이터 준비 중',
        chevron: available,
        onClick: available ? function () { onStart(step.id); } : undefined,
        ariaLabel: step.label
      });
      if (!available) { row.classList.add('tones-row-disabled'); row.setAttribute('aria-disabled', 'true'); }
      list.appendChild(row);
    });
    wrap.appendChild(list);
    container.appendChild(wrap);
    return function () {};
  }

  function renderQuizProgress(container, stepId, onExit) {
    var step = null;
    QUIZ_STEPS.forEach(function (s) { if (s.id === stepId) step = s; });
    if (!step) { onExit(); return function () {}; }

    var items = step.pairMode ? buildPairDeck() : buildSingleDeck(step.tones);
    if (items.length === 0) { onExit(); return function () {}; }

    var deck = Chinote.createShuffleDeck(items);
    var correctCount = 0, totalCount = 0;
    var current = null;
    var answered = false;
    var selection = { front: null, back: null };
    var confirmPairFn = null;

    /* 문제 소리. 단일 음절 문제는 py를 넘겨 음절 녹음(audio/syl)을 먼저 쓰고,
     * 2음절 문제는 한자 문자열로 단어 녹음 색인을 타게 둔다(PRD 3.8). */
    function speakCurrent(noCycle) {
      if (!current) return;
      var opts = {};
      if (current.kind === 'single' && current.py) opts.py = current.py;
      if (noCycle) opts.noCycle = true;
      Chinote.tts.speakOrNotify(current.zh, opts);
    }

    var wrap = document.createElement('div');
    wrap.className = 'tones-view tones-quiz-progress view-fade';

    var scoreEl = document.createElement('p');
    scoreEl.className = 'tones-quiz-score';
    wrap.appendChild(scoreEl);

    var stage = document.createElement('div');
    stage.className = 'tones-quiz-stage';
    wrap.appendChild(stage);

    container.appendChild(wrap);

    var controlBar = document.createElement('div');
    controlBar.className = 'control-bar';
    var controls = document.createElement('div');
    controls.className = 'control-bar-inner';
    controlBar.appendChild(controls);

    var replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'btn-secondary';
    replayBtn.textContent = '다시 듣기';
    replayBtn.addEventListener('click', function () { speakCurrent(false); });

    var exitBtn = document.createElement('button');
    exitBtn.type = 'button';
    exitBtn.className = 'btn-exit';
    exitBtn.textContent = '나가기';
    exitBtn.setAttribute('aria-label', '퀴즈 끝내고 단계 선택으로 나가기');
    exitBtn.addEventListener('click', function () { cleanup(); onExit(); });

    controls.appendChild(replayBtn);
    controls.appendChild(exitBtn);
    container.appendChild(controlBar);

    function updateScore() {
      scoreEl.textContent = '맞은 개수 ' + correctCount + ' / ' + totalCount;
    }
    updateScore();

    function nextQuestion() {
      var item = deck.next();
      if (!item) { cleanup(); onExit(); return; }
      current = item;
      answered = false;
      selection.front = null; selection.back = null;
      confirmPairFn = null;
      renderQuestion();
      speakCurrent(true);
    }

    function renderQuestion() {
      stage.innerHTML = '';
      if (step.pairMode) renderPairQuestion(); else renderSingleQuestion();
    }

    function renderSingleQuestion() {
      var prompt = document.createElement('p');
      prompt.className = 'tones-quiz-prompt';
      prompt.textContent = '어떤 성조일까요?';
      stage.appendChild(prompt);

      var optWrap = document.createElement('div');
      optWrap.className = 'tones-quiz-options';
      step.tones.forEach(function (t) {
        var btn = buildToneOptionButton(t, function () { chooseSingle(t); });
        btn.setAttribute('data-tone', String(t));
        optWrap.appendChild(btn);
      });
      stage.appendChild(optWrap);

      var resultHost = document.createElement('div');
      resultHost.className = 'tones-quiz-result';
      stage.appendChild(resultHost);
    }

    function markOptionButtons(correctTone, chosenTone) {
      Array.prototype.forEach.call(stage.querySelectorAll('.tones-quiz-option'), function (b) {
        var bt = parseInt(b.getAttribute('data-tone'), 10);
        b.disabled = true;
        if (bt === correctTone) b.classList.add('is-correct');
        if (bt === chosenTone && chosenTone !== correctTone) b.classList.add('is-wrong');
      });
    }

    function chooseSingle(t) {
      if (answered) return;
      answered = true;
      totalCount++;
      var isCorrect = t === current.tone;
      if (isCorrect) correctCount++;
      updateScore();
      markOptionButtons(current.tone, t);
      showSingleResult(isCorrect);
    }

    function showSingleResult(isCorrect) {
      var resultHost = stage.querySelector('.tones-quiz-result');
      resultHost.innerHTML = '';
      var banner = document.createElement('p');
      banner.className = 'tones-quiz-banner ' + (isCorrect ? 'is-correct' : 'is-wrong');
      banner.textContent = isCorrect ? '맞았습니다' : '틀렸습니다';
      resultHost.appendChild(banner);

      var answerRow = document.createElement('div');
      answerRow.className = 'tones-quiz-answer';
      answerRow.appendChild(hanziEl(current.zh, 'tones-quiz-answer-hanzi'));
      answerRow.appendChild(pinyinNode(current.py, 'tones-quiz-answer-py'));
      resultHost.appendChild(answerRow);

      if (current.meaning) {
        var meaning = document.createElement('p');
        meaning.className = 'tones-quiz-meaning';
        meaning.textContent = current.meaning;
        resultHost.appendChild(meaning);
      }

      var toneDef = findTone(current.tone);
      resultHost.appendChild(graphWithLabels(
        [{ tone: current.tone, contour: (toneDef && toneDef.contour) || [3, 3] }],
        { extraClass: 'tones-quiz-answer-graph' }
      ));

      var nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'btn-primary tones-quiz-next';
      nextBtn.textContent = '다음';
      nextBtn.addEventListener('click', nextQuestion);
      resultHost.appendChild(nextBtn);

      speakCurrent(true);
      nextBtn.focus();
    }

    function renderPairQuestion() {
      var prompt = document.createElement('p');
      prompt.className = 'tones-quiz-prompt';
      prompt.textContent = '앞 음절·뒤 음절의 성조는?';
      stage.appendChild(prompt);

      var frontLabel = document.createElement('p');
      frontLabel.className = 'tones-quiz-subtitle';
      frontLabel.textContent = '앞 음절';
      stage.appendChild(frontLabel);
      var frontWrap = document.createElement('div');
      frontWrap.className = 'tones-quiz-options';
      [1, 2, 3, 4].forEach(function (t) {
        var btn = buildToneOptionButton(t, function () { selection.front = t; syncPairSelection(); });
        btn.setAttribute('data-front-tone', String(t));
        frontWrap.appendChild(btn);
      });
      stage.appendChild(frontWrap);

      var backLabel = document.createElement('p');
      backLabel.className = 'tones-quiz-subtitle';
      backLabel.textContent = '뒤 음절 (경성 포함)';
      stage.appendChild(backLabel);
      var backWrap = document.createElement('div');
      backWrap.className = 'tones-quiz-options';
      [1, 2, 3, 4, 5].forEach(function (t) {
        var btn = buildToneOptionButton(t, function () { selection.back = t; syncPairSelection(); });
        btn.setAttribute('data-back-tone', String(t));
        backWrap.appendChild(btn);
      });
      stage.appendChild(backWrap);

      var confirmBtn = document.createElement('button');
      confirmBtn.type = 'button';
      confirmBtn.className = 'btn-primary tones-quiz-confirm';
      confirmBtn.textContent = '확인';
      confirmBtn.disabled = true;
      confirmBtn.addEventListener('click', function () { confirmPair(); });
      stage.appendChild(confirmBtn);

      var resultHost = document.createElement('div');
      resultHost.className = 'tones-quiz-result';
      stage.appendChild(resultHost);

      function syncPairSelection() {
        Array.prototype.forEach.call(frontWrap.querySelectorAll('.tones-quiz-option'), function (b) {
          b.classList.toggle('is-selected', parseInt(b.getAttribute('data-front-tone'), 10) === selection.front);
        });
        Array.prototype.forEach.call(backWrap.querySelectorAll('.tones-quiz-option'), function (b) {
          b.classList.toggle('is-selected', parseInt(b.getAttribute('data-back-tone'), 10) === selection.back);
        });
        confirmBtn.disabled = !(selection.front && selection.back);
      }

      function confirmPair() {
        if (answered) return;
        if (!selection.front || !selection.back) return;
        answered = true;
        totalCount++;
        var isCorrect = selection.front === current.answerTones[0] && selection.back === current.answerTones[1];
        if (isCorrect) correctCount++;
        updateScore();
        Array.prototype.forEach.call(frontWrap.querySelectorAll('.tones-quiz-option'), function (b) { b.disabled = true; });
        Array.prototype.forEach.call(backWrap.querySelectorAll('.tones-quiz-option'), function (b) { b.disabled = true; });
        confirmBtn.disabled = true;
        showPairResult(isCorrect);
      }
      confirmPairFn = confirmPair;
    }

    function showPairResult(isCorrect) {
      var resultHost = stage.querySelector('.tones-quiz-result');
      resultHost.innerHTML = '';
      var banner = document.createElement('p');
      banner.className = 'tones-quiz-banner ' + (isCorrect ? 'is-correct' : 'is-wrong');
      banner.textContent = isCorrect ? '맞았습니다' : '틀렸습니다';
      resultHost.appendChild(banner);

      var answerRow = document.createElement('div');
      answerRow.className = 'tones-quiz-answer';
      answerRow.appendChild(hanziEl(current.zh, 'tones-quiz-answer-hanzi'));
      answerRow.appendChild(pinyinNode(current.py, 'tones-quiz-answer-py'));
      resultHost.appendChild(answerRow);

      if (current.meaning) {
        var meaning = document.createElement('p');
        meaning.className = 'tones-quiz-meaning';
        meaning.textContent = current.meaning;
        resultHost.appendChild(meaning);
      }
      if (current.pairId === '3-3') {
        var note = document.createElement('p');
        note.className = 'tones-quiz-sandhi-note';
        note.textContent = '적기는 3성+3성, 소리는 2성+3성(변조)입니다.';
        resultHost.appendChild(note);
      }

      var segs = [
        toneSegment(current.answerTones[0]),
        toneSegment(current.answerTones[1], current.answerTones[0])
      ];
      resultHost.appendChild(graphWithLabels(segs, { extraClass: 'tones-quiz-answer-graph' }));

      var nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'btn-primary tones-quiz-next';
      nextBtn.textContent = '다음';
      nextBtn.addEventListener('click', nextQuestion);
      resultHost.appendChild(nextBtn);

      speakCurrent(true);
      nextBtn.focus();
    }

    function onKeydown(e) {
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        speakCurrent(false);
        return;
      }
      if (e.key === 'Enter') {
        if (answered) { e.preventDefault(); nextQuestion(); }
        else if (step.pairMode && selection.front && selection.back && confirmPairFn) {
          e.preventDefault(); confirmPairFn();
        }
        return;
      }
      if (!step.pairMode && !answered && /^[1-4]$/.test(e.key)) {
        var t = parseInt(e.key, 10);
        if (step.tones.indexOf(t) >= 0) {
          var btn = stage.querySelector('.tones-quiz-option[data-tone="' + t + '"]');
          if (btn) btn.click();
        }
      }
    }
    document.addEventListener('keydown', onKeydown);

    function cleanup() {
      document.removeEventListener('keydown', onKeydown);
      Chinote.tts.stop();
      if (controlBar.parentNode) controlBar.parentNode.removeChild(controlBar);
    }

    nextQuestion();
    return cleanup;
  }

  function renderQuiz(container) {
    var localCleanup = null;
    function showSelect() {
      if (localCleanup) { localCleanup(); localCleanup = null; }
      container.innerHTML = '';
      localCleanup = renderQuizSelect(container, function (stepId) { showProgress(stepId); });
    }
    function showProgress(stepId) {
      if (localCleanup) { localCleanup(); localCleanup = null; }
      container.innerHTML = '';
      localCleanup = renderQuizProgress(container, stepId, showSelect);
    }
    showSelect();
    activeCleanup = function () { if (localCleanup) localCleanup(); };
  }

  /* ========================================================================
   * #/tones/pairs — 성조 쌍: 4×5 격자 + 변조 3규칙
   * ==================================================================== */
  function pairsIndex() {
    var idx = {};
    (Chinote.tonePairs || []).forEach(function (p) { idx[p.id] = p; });
    return idx;
  }

  function buildWordRow(w) {
    var row = document.createElement('div');
    row.className = 'row tones-word-row';
    var body = document.createElement('span');
    body.className = 'row-body';
    var line1 = document.createElement('span');
    line1.className = 'row-title tones-word-row-main';
    line1.appendChild(hanziEl(w.zh));
    line1.appendChild(pinyinNode(w.py));
    body.appendChild(line1);
    if (w.meaning) {
      var d = document.createElement('span');
      d.className = 'row-desc';
      d.textContent = w.meaning;
      body.appendChild(d);
    }
    row.appendChild(body);
    row.appendChild(speakerButton(w.zh, w.zh + ' 소리 듣기'));
    return row;
  }

  function buildSandhiSection() {
    if (!hasSandhi()) return null;
    var section = document.createElement('div');
    section.className = 'tones-sandhi';
    var h3 = document.createElement('h3');
    h3.className = 'tones-section-title';
    h3.textContent = '변조 3규칙';
    section.appendChild(h3);

    Chinote.toneSandhi.forEach(function (rule) {
      var card = document.createElement('div');
      card.className = 'tones-sandhi-card';
      var title = document.createElement('p');
      title.className = 'tones-sandhi-title';
      title.textContent = rule.title || '';
      card.appendChild(title);
      if (rule.rule) {
        var ruleP = document.createElement('p');
        ruleP.className = 'tones-sandhi-rule';
        ruleP.textContent = rule.rule;
        card.appendChild(ruleP);
      }
      (rule.examples || []).forEach(function (ex) {
        var exRow = document.createElement('div');
        exRow.className = 'tones-sandhi-example';

        var writtenWrap = document.createElement('span');
        writtenWrap.className = 'tones-sandhi-written';
        var writtenLabel = document.createElement('span');
        writtenLabel.className = 'tones-sandhi-label';
        writtenLabel.textContent = '적기';
        writtenWrap.appendChild(writtenLabel);
        writtenWrap.appendChild(hanziEl(ex.zh));
        writtenWrap.appendChild(pinyinNode(ex.py));

        var arrow = document.createElement('span');
        arrow.className = 'tones-sandhi-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '→';

        var spokenWrap = document.createElement('span');
        spokenWrap.className = 'tones-sandhi-spoken';
        var spokenLabel = document.createElement('span');
        spokenLabel.className = 'tones-sandhi-label';
        spokenLabel.textContent = '소리';
        spokenWrap.appendChild(spokenLabel);
        spokenWrap.appendChild(pinyinNode(ex.spoken || ex.py));

        exRow.appendChild(writtenWrap);
        exRow.appendChild(arrow);
        exRow.appendChild(spokenWrap);

        if (ex.meaning) {
          var m = document.createElement('span');
          m.className = 'tones-sandhi-meaning';
          m.textContent = ex.meaning;
          exRow.appendChild(m);
        }
        exRow.appendChild(speakerButton(ex.zh, ex.zh + ' 소리 듣기'));
        card.appendChild(exRow);
      });
      section.appendChild(card);
    });

    return section;
  }

  function renderPairs(container) {
    var wrap = document.createElement('div');
    wrap.className = 'tones-view tones-pairs view-fade';
    container.appendChild(wrap);

    if (!hasPairs()) {
      var notice = document.createElement('p');
      notice.className = 'empty-notice';
      notice.textContent = '성조 쌍 데이터가 아직 없습니다. 데이터 준비 후 다시 열어주세요.';
      wrap.appendChild(notice);
      return;
    }

    var idx = pairsIndex();

    var intro = document.createElement('p');
    intro.className = 'tones-pairs-intro';
    intro.textContent = '앞 성조(세로) · 뒤 성조(가로)를 눌러 실제 단어와 소리를 확인해 보세요.';
    wrap.appendChild(intro);

    var gridWrap = document.createElement('div');
    gridWrap.className = 'tones-pairs-grid';

    var corner = document.createElement('div');
    corner.className = 'tones-pairs-cell tones-pairs-cell--corner';
    gridWrap.appendChild(corner);

    [1, 2, 3, 4, 5].forEach(function (bt) {
      var head = document.createElement('div');
      head.className = 'tones-pairs-cell tones-pairs-cell--head';
      head.textContent = toneNumLabel(bt);
      gridWrap.appendChild(head);
    });

    var detailHost = document.createElement('div');
    detailHost.className = 'tones-pairs-detail';

    var selectedCellEl = null;
    function renderPairDetail(pair) {
      detailHost.innerHTML = '';
      var title = document.createElement('h3');
      title.className = 'tones-pairs-detail-title';
      title.textContent = toneNumLabel(pair.tones[0]) + ' + ' + toneNumLabel(pair.tones[1]);
      detailHost.appendChild(title);

      detailHost.appendChild(graphWithLabels([
        toneSegment(pair.tones[0]),
        toneSegment(pair.tones[1], pair.tones[0])
      ], { width: 200, height: 84, extraClass: 'tones-pairs-detail-graph' }));

      if (Array.isArray(pair.words) && pair.words.length) {
        var list = Chinote.ui.rowList();
        pair.words.forEach(function (w) { list.appendChild(buildWordRow(w)); });
        detailHost.appendChild(list);
      } else {
        var none = document.createElement('p');
        none.className = 'settings-note';
        none.textContent = '단어 데이터가 아직 없습니다.';
        detailHost.appendChild(none);
      }
    }
    function selectPair(pair, cellEl) {
      if (selectedCellEl) selectedCellEl.classList.remove('is-selected');
      cellEl.classList.add('is-selected');
      selectedCellEl = cellEl;
      renderPairDetail(pair);
    }

    [1, 2, 3, 4].forEach(function (ft) {
      var rowHead = document.createElement('div');
      rowHead.className = 'tones-pairs-cell tones-pairs-cell--head';
      rowHead.textContent = toneNumLabel(ft);
      gridWrap.appendChild(rowHead);

      [1, 2, 3, 4, 5].forEach(function (bt) {
        var id = ft + '-' + bt;
        var pair = idx[id];
        var cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'tones-pairs-cell tones-pairs-cell--combo';
        var label = document.createElement('span');
        label.className = 'tones-pairs-combo-label';
        label.textContent = ft + '+' + bt;
        cell.appendChild(label);
        if (pair) {
          cell.appendChild(buildContourSvg([
            toneSegment(ft),
            toneSegment(bt, ft)
          ], { width: 52, height: 22, extraClass: 'tones-graph-svg--mini' }));
          cell.setAttribute('aria-label', ft + '성 + ' + toneNumLabel(bt) + ' 조합 보기');
          cell.addEventListener('click', function () { selectPair(pair, cell); });
        } else {
          cell.disabled = true;
        }
        gridWrap.appendChild(cell);
      });
    });

    wrap.appendChild(gridWrap);
    wrap.appendChild(detailHost);

    var sandhiSection = buildSandhiSection();
    if (sandhiSection) wrap.appendChild(sandhiSection);
  }
})();
