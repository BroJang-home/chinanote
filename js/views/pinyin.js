/* 병음 화면 (#/pinyin, PRD 3.3). 탭: 성모 | 운모 | 헷갈리는 소리 | 음절표.
 * 데이터는 js/data/pinyin.js(Chinote.initials, Chinote.finals, Chinote.syllables,
 * Chinote.pinyinContrasts), 표시 변환은 js/pinyin.js(Chinote.pinyin)가 만든다.
 * 두 파일이 아직 없을 수 있으므로 이 화면은 데이터·유틸 부재를 조용히 견딘다
 * (없으면 "데이터 준비 중"만 보여주고 계속 동작한다). */
(function () {
  'use strict';
  window.Chinote = window.Chinote || {};
  var Chinote = window.Chinote;
  Chinote.views = Chinote.views || {};

  var TAB_DEFS = [
    { key: 'initials', label: '성모' },
    { key: 'finals', label: '운모' },
    { key: 'contrasts', label: '헷갈리는 소리' },
    { key: 'table', label: '음절표' }
  ];

  /* PRD 4.3의 group 값 예시를 한국어 소제목으로. 실제 데이터의 group 문자열이
   * 조금 다르더라도(예: 'i' vs 'i-') 못 찾으면 원래 키를 그대로 소제목에 쓴다 */
  var INITIAL_GROUP_LABELS = {
    labial: '입술소리 · b p m f',
    alveolar: '혀끝소리 · d t n l',
    velar: '목구멍 쪽 소리 · g k h',
    palatal: '혓바닥소리 · j q x',
    retroflex: '혀 말아 올리는 소리 · zh ch sh r',
    sibilant: '혀끝 마찰 소리 · z c s',
    semi: '반모음 · y w'
  };
  var FINAL_GROUP_LABELS = {
    simple: '기본 홀소리',
    compound: '겹홀소리',
    nasal: '콧소리 받침 (-n · -ng)',
    'i-': 'i로 시작하는 소리',
    i: 'i로 시작하는 소리',
    'u-': 'u로 시작하는 소리',
    u: 'u로 시작하는 소리',
    'v-': 'ü로 시작하는 소리',
    v: 'ü로 시작하는 소리',
    special: '그 밖의 소리'
  };

  var SEQ_GAP_MS = 900;

  /* ---------- js/pinyin.js 유틸 안전 래퍼 (아직 없어도 죽지 않게) ---------- */
  function markPy(base, tone) {
    if (Chinote.pinyin && typeof Chinote.pinyin.mark === 'function') {
      try { return Chinote.pinyin.mark(base, tone); } catch (e) { /* 폴백으로 진행 */ }
    }
    return tone ? (base + tone) : base;
  }
  function toneClassOf(tone) {
    if (Chinote.pinyin && typeof Chinote.pinyin.toneClass === 'function') {
      try { return Chinote.pinyin.toneClass(tone); } catch (e) { /* 폴백으로 진행 */ }
    }
    return tone ? ('tone-' + tone) : '';
  }
  /* 'zhi1' → {base:'zhi', tone:1}. Chinote.pinyin.parse가 있으면 그걸 우선 쓴다 */
  function splitSyllable(py) {
    if (!py) return null;
    if (Chinote.pinyin && typeof Chinote.pinyin.parse === 'function') {
      try {
        var parsed = Chinote.pinyin.parse(py);
        if (parsed && parsed.length && parsed[0] && parsed[0].base) {
          return { base: parsed[0].base, tone: parsed[0].tone };
        }
      } catch (e) { /* 폴백으로 진행 */ }
    }
    var m = /^([a-zA-Z]+)([1-5])$/.exec(py);
    if (!m) return null;
    return { base: m[1].toLowerCase(), tone: parseInt(m[2], 10) };
  }

  /* ---------- 낱음절 소리 (PRD 3.3, 3.8) ----------
   * 녹음(audio/syl/<음절>.mp3)이 있으면 그걸 쓰고, 없으면 병음이 아니라 대표 한자를 TTS로
   * 읽힌다. 그래서 opts.py로 음절 이름을 같이 넘긴다.
   * 다른 화면도 쓸 수 있게 Chinote.speakSyllable로 내보낸다. 이미 정의되어 있으면
   * (다른 화면이 먼저 정의했다면) 덮어쓰지 않는다. */
  /* 그 음절을 들려줄 수 있는가: 녹음이 있거나 대표 한자가 있으면 된다 */
  function canSpeakSyllable(py) {
    var parsed = splitSyllable(py);
    if (!parsed) return false;
    var entry = Chinote.syllables && Chinote.syllables[parsed.base];
    if (entry && entry.ex && entry.ex[parsed.tone]) return true;
    return typeof Chinote.hasSyllableAudio === 'function' &&
           Chinote.hasSyllableAudio(parsed.base + parsed.tone);
  }
  function speakSyllable(py) {
    var parsed = splitSyllable(py);
    if (!parsed) return false;
    var name = parsed.base + parsed.tone;
    var entry = Chinote.syllables && Chinote.syllables[parsed.base];
    var han = entry && entry.ex && entry.ex[parsed.tone];
    if (han) { Chinote.tts.speakOrNotify(han, { py: name }); return true; }
    /* 대표 한자가 없는 음절(다음자를 피해 비워 둔 칸)은 녹음이 있을 때만 들려준다.
     * 녹음이 실패해도 TTS가 병음 철자를 읽지 않도록 noFallback. */
    if (typeof Chinote.hasSyllableAudio === 'function' && Chinote.hasSyllableAudio(name)) {
      Chinote.tts.speak(name, { py: name, noFallback: true });
      return true;
    }
    return false;
  }
  if (typeof Chinote.speakSyllable !== 'function') {
    Chinote.speakSyllable = speakSyllable;
  }

  function emptyNotice(text) {
    var p = document.createElement('p');
    p.className = 'empty-notice';
    p.textContent = text || '데이터 준비 중입니다.';
    return p;
  }

  /* 음절 버튼: 성조 부호 병음(색) + 대표 한자. 대표 한자가 없어도 녹음이 있으면 활성화한다
   * (한자 자리는 비워 둔다 - 다음자를 피해 일부러 안 고른 칸이다). 둘 다 없으면 비활성. */
  function buildSyllableButton(py) {
    var parsed = splitSyllable(py);
    var base = parsed ? parsed.base : py;
    var tone = parsed ? parsed.tone : null;
    var entry = Chinote.syllables ? Chinote.syllables[base] : null;
    var han = (entry && entry.ex) ? entry.ex[tone] : null;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pinyin-syl-btn';

    var pySpan = document.createElement('span');
    pySpan.className = 'py' + (tone ? ' ' + toneClassOf(tone) : '');
    pySpan.textContent = markPy(base, tone);
    btn.appendChild(pySpan);

    if (han || canSpeakSyllable(py)) {
      if (han) {
        var hanSpan = document.createElement('span');
        hanSpan.className = 'pinyin-syl-han';
        hanSpan.lang = 'zh-Hans';
        hanSpan.textContent = han;
        btn.appendChild(hanSpan);
      }
      btn.appendChild(Chinote.makeIcon('speak', 'pinyin-syl-icon'));
      btn.setAttribute('aria-label', markPy(base, tone) + (han ? ' ' + han : '') + ' 소리 듣기');
      btn.addEventListener('click', function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        Chinote.speakSyllable(py);
      });
    } else {
      btn.disabled = true;
      btn.classList.add('is-empty');
    }
    return btn;
  }

  /* ---------- 공용 모달 뼈대 (chart.js와 같은 방식) ---------- */
  function openModal(buildBody) {
    var modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return;

    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    var dialog = document.createElement('div');
    dialog.className = 'modal-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', '닫기');
    closeBtn.appendChild(Chinote.makeIcon('close'));

    var body = document.createElement('div');
    body.className = 'pinyin-modal-body';
    buildBody(body);

    dialog.appendChild(closeBtn);
    dialog.appendChild(body);
    overlay.appendChild(dialog);
    modalRoot.appendChild(overlay);

    function close() {
      Chinote.tts.stop();
      document.removeEventListener('keydown', onKeydown);
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }
    function onKeydown(e) { if (e.key === 'Escape') close(); }
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', onKeydown);
  }

  function addHeading(body, text) {
    var h = document.createElement('h4');
    h.className = 'pinyin-modal-heading';
    h.textContent = text;
    body.appendChild(h);
  }

  /* 성모·운모 칸 크게 보기: 소리 내는 법, 주의점, 예시 음절 */
  function openLetterModal(item) {
    openModal(function (body) {
      var big = document.createElement('div');
      big.className = 'py pinyin-modal-py';
      big.textContent = item.id || '';
      body.appendChild(big);

      var ko = document.createElement('div');
      ko.className = 'pinyin-modal-ko';
      ko.textContent = item.ko || '';
      body.appendChild(ko);

      if (item.how) {
        addHeading(body, '소리 내는 법');
        var howP = document.createElement('p');
        howP.className = 'pinyin-modal-text';
        howP.textContent = item.how;
        body.appendChild(howP);
      }

      if (item.caution) {
        addHeading(body, '한국인이 주의할 점');
        var capP = document.createElement('p');
        capP.className = 'pinyin-modal-text pinyin-modal-caution';
        capP.textContent = item.caution;
        body.appendChild(capP);
      }

      var exList = item.ex || [];
      if (exList.length) {
        addHeading(body, '예시 음절');
        var exRow = document.createElement('div');
        exRow.className = 'pinyin-modal-examples';
        exList.forEach(function (py) { exRow.appendChild(buildSyllableButton(py)); });
        body.appendChild(exRow);
      }
    });
  }

  /* 음절표 칸 크게 보기: 그 음절의 성조 1~4(+경성) */
  function openSyllableModal(base) {
    var entry = Chinote.syllables && Chinote.syllables[base];
    if (!entry) return;
    openModal(function (body) {
      var big = document.createElement('div');
      big.className = 'py pinyin-modal-py';
      big.textContent = base;
      body.appendChild(big);

      var ko = document.createElement('div');
      ko.className = 'pinyin-modal-ko';
      ko.textContent = entry.ko || '';
      body.appendChild(ko);

      addHeading(body, '성조별 소리');
      var tones = [1, 2, 3, 4];
      if (entry.ex && entry.ex[5]) tones.push(5);
      var tonesRow = document.createElement('div');
      tonesRow.className = 'pinyin-modal-tones';
      tones.forEach(function (t) { tonesRow.appendChild(buildSyllableButton(base + t)); });
      body.appendChild(tonesRow);
    });
  }

  /* ---------- 성모 · 운모 탭 ---------- */
  function buildLetterCell(item) {
    var showKo = Chinote.store.get('showKo', true);
    var cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'pinyin-cell';
    cell.setAttribute('aria-label', (item.id || '') + (item.ko ? ' ' + item.ko : '') + ' 자세히 보기');

    var py = document.createElement('span');
    py.className = 'py pinyin-cell-py';
    py.textContent = item.id || '';
    cell.appendChild(py);

    if (showKo) {
      var ko = document.createElement('span');
      ko.className = 'pinyin-cell-ko';
      ko.textContent = item.ko || '';
      cell.appendChild(ko);
    }

    if (item.hard) {
      var dot = document.createElement('span');
      dot.className = 'pinyin-hard-dot';
      dot.setAttribute('aria-hidden', 'true');
      cell.appendChild(dot);
    }

    cell.addEventListener('click', function () { openLetterModal(item); });
    return cell;
  }

  function renderLetterTab(container, items, groupLabels) {
    if (!items || !items.length) {
      container.appendChild(emptyNotice());
      return;
    }
    var groups = [];
    var seen = {};
    items.forEach(function (it) {
      var g = (it && it.group) || '';
      if (!seen[g]) { seen[g] = true; groups.push(g); }
    });
    groups.forEach(function (g) {
      var groupItems = items.filter(function (it) { return ((it && it.group) || '') === g; });
      var section = document.createElement('section');
      section.className = 'pinyin-group';
      var h3 = document.createElement('h3');
      h3.className = 'pinyin-group-title';
      h3.textContent = groupLabels[g] || g || '그 밖';
      section.appendChild(h3);
      var grid = document.createElement('div');
      grid.className = 'pinyin-grid';
      groupItems.forEach(function (it) { grid.appendChild(buildLetterCell(it)); });
      section.appendChild(grid);
      container.appendChild(section);
    });
  }

  /* ---------- 헷갈리는 소리 탭 ---------- */
  function buildContrastSetRow(set, cleanupFns) {
    var row = document.createElement('div');
    row.className = 'pinyin-contrast-set';

    var btnsWrap = document.createElement('div');
    btnsWrap.className = 'pinyin-contrast-btns';
    var buttons = (set || []).map(function (py) {
      var btn = buildSyllableButton(py);
      btnsWrap.appendChild(btn);
      return btn;
    });

    var playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'pinyin-play-btn';
    playBtn.appendChild(Chinote.makeIcon('play'));
    var playLabel = document.createElement('span');
    playLabel.textContent = '차례로 듣기';
    playBtn.appendChild(playLabel);

    var timers = [];
    function clearTimers() {
      timers.forEach(function (t) { clearTimeout(t); });
      timers = [];
      buttons.forEach(function (b) { b.classList.remove('is-playing'); });
    }
    playBtn.addEventListener('click', function () {
      clearTimers();
      Chinote.tts.stop();
      (set || []).forEach(function (py, i) {
        timers.push(setTimeout(function () {
          buttons.forEach(function (b) { b.classList.remove('is-playing'); });
          var btn = buttons[i];
          if (btn && !btn.disabled) {
            btn.classList.add('is-playing');
            Chinote.speakSyllable(py);
          }
        }, i * SEQ_GAP_MS));
      });
      timers.push(setTimeout(function () {
        buttons.forEach(function (b) { b.classList.remove('is-playing'); });
      }, (set || []).length * SEQ_GAP_MS));
    });

    if (cleanupFns) cleanupFns.push(clearTimers);

    row.appendChild(btnsWrap);
    row.appendChild(playBtn);
    return row;
  }

  function renderContrastsTab(container, cleanupFns) {
    var list = Chinote.pinyinContrasts;
    if (!list || !list.length) {
      container.appendChild(emptyNotice());
      return;
    }
    list.forEach(function (group) {
      var section = document.createElement('section');
      section.className = 'pinyin-contrast-group';
      var h3 = document.createElement('h3');
      h3.className = 'pinyin-group-title';
      h3.textContent = group.title || group.id || '';
      section.appendChild(h3);
      if (group.tip) {
        var tip = document.createElement('p');
        tip.className = 'pinyin-contrast-tip';
        tip.textContent = group.tip;
        section.appendChild(tip);
      }
      (group.sets || []).forEach(function (set) {
        section.appendChild(buildContrastSetRow(set, cleanupFns));
      });
      container.appendChild(section);
    });
  }

  /* ---------- 음절표 탭 ---------- */
  function renderTableTab(container) {
    var initials = Chinote.initials || [];
    var finals = Chinote.finals || [];
    var syl = Chinote.syllables;
    if (!initials.length || !finals.length || !syl) {
      container.appendChild(emptyNotice());
      return;
    }

    var idx = {};
    Object.keys(syl).forEach(function (base) {
      var e = syl[base];
      if (!e) return;
      idx[(e.i || '') + '|' + e.f] = base;
    });

    var cols = [{ id: '', label: '−' }].concat(initials.map(function (it) {
      return { id: it.id, label: it.id };
    }));

    var wrap = document.createElement('div');
    wrap.className = 'pinyin-table-wrap';
    var table = document.createElement('table');
    table.className = 'pinyin-table';

    var thead = document.createElement('thead');
    var headRow = document.createElement('tr');
    var corner = document.createElement('th');
    corner.scope = 'col';
    corner.className = 'pinyin-table-corner';
    corner.setAttribute('aria-hidden', 'true');
    headRow.appendChild(corner);
    cols.forEach(function (c) {
      var th = document.createElement('th');
      th.scope = 'col';
      th.className = 'pinyin-table-col-head py';
      th.textContent = c.label;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = document.createElement('tbody');
    finals.forEach(function (f) {
      var tr = document.createElement('tr');
      var rowHead = document.createElement('th');
      rowHead.scope = 'row';
      rowHead.className = 'pinyin-table-row-head py';
      rowHead.textContent = f.id;
      tr.appendChild(rowHead);
      cols.forEach(function (c) {
        var base = idx[c.id + '|' + f.id];
        var td = document.createElement('td');
        td.className = 'pinyin-table-cell';
        if (base) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'pinyin-table-syl py';
          btn.textContent = base;
          btn.setAttribute('aria-label', base + ' 자세히 보기');
          btn.addEventListener('click', function () { openSyllableModal(base); });
          td.appendChild(btn);
        } else {
          td.className += ' is-empty';
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    container.appendChild(wrap);
  }

  /* ---------- 화면 ---------- */
  var currentRoot = null;

  function render(container) {
    var wrap = document.createElement('div');
    wrap.className = 'pinyin-view view-fade';

    var intro = document.createElement('div');
    intro.className = 'pinyin-intro';
    var i1 = document.createElement('p');
    i1.textContent = '병음은 중국어 소리를 로마자로 적은 것입니다. 영어식으로 읽으면 안 됩니다.';
    var i2 = document.createElement('p');
    i2.textContent = '한글 표기는 비슷한 소리를 나타낼 뿐이니, 꼭 소리를 들어 보세요.';
    intro.appendChild(i1);
    intro.appendChild(i2);
    wrap.appendChild(intro);

    var validKeys = TAB_DEFS.map(function (t) { return t.key; });
    var savedTab = Chinote.store.get('pinyin.tab', 'initials');
    var state = { tab: validKeys.indexOf(savedTab) >= 0 ? savedTab : 'initials' };

    var cleanupFns = [];
    function clearCleanup() {
      cleanupFns.forEach(function (fn) { try { fn(); } catch (e) { /* 정리 오류 무시 */ } });
      cleanupFns = [];
    }

    var tabsWrap = document.createElement('div');
    tabsWrap.className = 'pinyin-tabs';
    var body = document.createElement('div');
    body.className = 'pinyin-body';

    function renderBody() {
      clearCleanup();
      Chinote.tts.stop();
      body.innerHTML = '';
      if (state.tab === 'initials') renderLetterTab(body, Chinote.initials, INITIAL_GROUP_LABELS);
      else if (state.tab === 'finals') renderLetterTab(body, Chinote.finals, FINAL_GROUP_LABELS);
      else if (state.tab === 'contrasts') renderContrastsTab(body, cleanupFns);
      else if (state.tab === 'table') renderTableTab(body);
    }

    tabsWrap.appendChild(Chinote.ui.segmented('pinyin-tab', TAB_DEFS.map(function (t) {
      return { value: t.key, label: t.label };
    }), state.tab, function (v) {
      state.tab = v;
      Chinote.store.set('pinyin.tab', v);
      renderBody();
    }));

    wrap.appendChild(tabsWrap);
    wrap.appendChild(body);
    container.appendChild(wrap);

    renderBody();

    wrap._cleanup = clearCleanup;
    currentRoot = wrap;
  }

  Chinote.views.pinyin = {
    title: '병음',
    mount: function (container) { render(container); },
    unmount: function () {
      if (currentRoot && currentRoot._cleanup) currentRoot._cleanup();
      currentRoot = null;
      var modalRoot = document.getElementById('modal-root');
      if (modalRoot) modalRoot.innerHTML = '';
      Chinote.tts.stop();
    }
  };
})();
