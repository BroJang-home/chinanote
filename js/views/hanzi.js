/* 한자 기초 화면 (#/hanzi, PRD 3.4). 탭: 한자란 | 기본 획 | 부수.
 * 데이터는 js/data/radicals.js(Chinote.hanziIntro, Chinote.basicStrokes,
 * Chinote.strokeOrderRules, Chinote.radicals), 표시 변환은 js/pinyin.js(Chinote.pinyin)가
 * 만든다. 획순 재생은 Chinote.strokesPlayer(js/strokes-player.js, 아직 빈 스텁일 수 있다)가
 * 맡는다: has(ch)가 없거나 false면 획순 버튼을 그리지 않는다. 데이터·유틸이 아직 없어도
 * 이 화면은 죽지 않는다(없으면 "데이터 준비 중"만 보여주고 계속 동작한다). */
(function () {
  'use strict';
  window.Chinote = window.Chinote || {};
  var Chinote = window.Chinote;
  Chinote.views = Chinote.views || {};

  var TAB_DEFS = [
    { key: 'intro', label: '한자란' },
    { key: 'strokes', label: '기본 획' },
    { key: 'radicals', label: '부수' }
  ];

  var LEVEL_ORDER = [1, 2, 3];
  var LEVEL_LABELS = {
    1: '가장 먼저 익히는 부수',
    2: '그다음 부수',
    3: '나머지 부수'
  };

  /* ---------- js/pinyin.js 유틸 안전 래퍼 ---------- */
  function hasPinyinApi() {
    return !!(Chinote.pinyin &&
      typeof Chinote.pinyin.parse === 'function' &&
      typeof Chinote.pinyin.mark === 'function' &&
      typeof Chinote.pinyin.toneClass === 'function');
  }

  /* 병음 문자열(숫자 성조, 여러 음절 가능)을 음절마다 <span class="py tone-N">로 그린다.
   * Chinote.pinyin이 없으면 "데이터 준비 중"만 보여준다(PRD 4.2 계약을 그대로 못 쓰는 경우). */
  function pinyinWordNode(pyRaw, extraClass) {
    var wrap = document.createElement('span');
    wrap.className = 'hanzi-py-word' + (extraClass ? ' ' + extraClass : '');
    if (!pyRaw) return wrap;
    if (!hasPinyinApi()) {
      wrap.textContent = '데이터 준비 중';
      wrap.classList.add('hanzi-py-missing');
      return wrap;
    }
    var syllables = null;
    try { syllables = Chinote.pinyin.parse(pyRaw); } catch (e) { syllables = null; }
    if (!syllables || !syllables.length) {
      wrap.textContent = pyRaw;
      return wrap;
    }
    syllables.forEach(function (syl) {
      var span = document.createElement('span');
      span.className = 'py ' + Chinote.pinyin.toneClass(syl.tone);
      span.textContent = syl.marked || (syl.base + (syl.tone || ''));
      wrap.appendChild(span);
    });
    return wrap;
  }

  function emptyNotice(text) {
    var p = document.createElement('p');
    p.className = 'empty-notice';
    p.textContent = text || '데이터 준비 중입니다.';
    return p;
  }

  /* ---------- 획순 버튼 (PRD 3.7, Chinote.strokesPlayer) ---------- */
  function hasStrokes(ch) {
    return !!(ch && Chinote.strokesPlayer &&
      typeof Chinote.strokesPlayer.has === 'function' &&
      Chinote.strokesPlayer.has(ch));
  }

  function buildStrokesButton(ch) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hanzi-strokes-btn';
    btn.appendChild(Chinote.makeIcon('strokes'));
    var label = document.createElement('span');
    label.textContent = '획순 보기';
    btn.appendChild(label);
    btn.setAttribute('aria-label', ch + ' 획순 보기');
    btn.addEventListener('click', function (e) {
      if (e && e.stopPropagation) e.stopPropagation();
      Chinote.strokesPlayer.open(ch);
    });
    return btn;
  }

  /* ---------- 예시 칩: 한자(크게) + 병음(.py.tone-N) + 뜻 + 누르면 소리 ---------- */
  function buildExampleItem(item, opts) {
    opts = opts || {};
    var wrap = document.createElement('div');
    wrap.className = 'hanzi-example';

    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'hanzi-example-chip';

    var zh = document.createElement('span');
    zh.className = 'hanzi-example-zh';
    zh.lang = 'zh-Hans';
    zh.textContent = item.zh || '';
    chip.appendChild(zh);

    chip.appendChild(pinyinWordNode(item.py));

    var meaning = document.createElement('span');
    meaning.className = 'hanzi-example-meaning';
    meaning.textContent = item.meaning || '';
    chip.appendChild(meaning);

    chip.appendChild(Chinote.makeIcon('speak', 'hanzi-example-icon'));
    chip.setAttribute('aria-label', (item.zh || '') + (item.meaning ? ' ' + item.meaning : '') + ' 소리 듣기');
    chip.addEventListener('click', function (e) {
      if (e && e.stopPropagation) e.stopPropagation();
      Chinote.tts.speakOrNotify(item.zh, { py: item.py });
    });
    wrap.appendChild(chip);

    if (opts.withStrokes && hasStrokes(item.zh)) {
      wrap.appendChild(buildStrokesButton(item.zh));
    }
    return wrap;
  }

  /* ---------- 한자란 탭 ---------- */
  function renderIntroTab(container) {
    var chapters = Chinote.hanziIntro;
    if (!chapters || !chapters.length) {
      container.appendChild(emptyNotice());
      return;
    }
    chapters.forEach(function (ch, idx) {
      var section = document.createElement('section');
      section.className = 'hanzi-intro-chapter';

      var head = document.createElement('div');
      head.className = 'hanzi-intro-chapter-head';
      var num = document.createElement('span');
      num.className = 'hanzi-intro-chapter-num';
      num.textContent = String(idx + 1);
      var title = document.createElement('h3');
      title.className = 'hanzi-intro-chapter-title';
      title.textContent = ch.title || '';
      head.appendChild(num);
      head.appendChild(title);
      section.appendChild(head);

      (ch.body || []).forEach(function (para) {
        var p = document.createElement('p');
        p.className = 'hanzi-intro-chapter-p';
        p.textContent = para;
        section.appendChild(p);
      });

      var examples = ch.examples || [];
      if (examples.length) {
        var exRow = document.createElement('div');
        exRow.className = 'hanzi-intro-examples';
        examples.forEach(function (ex) {
          exRow.appendChild(buildExampleItem(ex, {}));
        });
        section.appendChild(exRow);
      }

      container.appendChild(section);
    });
  }

  /* ---------- 기본 획 탭 ---------- */
  function renderStrokesTab(container) {
    var strokes = Chinote.basicStrokes;
    if (!strokes || !strokes.length) {
      container.appendChild(emptyNotice());
      return;
    }

    var list = document.createElement('div');
    list.className = 'hanzi-strokes-list';
    strokes.forEach(function (s) {
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'hanzi-stroke-row';
      row.setAttribute('aria-label', (s.zh || '') + ' ' + (s.ko || '') + ' 소리 듣기');

      var zh = document.createElement('span');
      zh.className = 'hanzi-stroke-zh';
      zh.lang = 'zh-Hans';
      zh.textContent = s.zh || '';
      row.appendChild(zh);

      var info = document.createElement('span');
      info.className = 'hanzi-stroke-info';
      var nameLine = document.createElement('span');
      nameLine.className = 'hanzi-stroke-name-line';
      nameLine.appendChild(pinyinWordNode(s.py));
      var ko = document.createElement('span');
      ko.className = 'hanzi-stroke-ko';
      ko.textContent = s.ko || '';
      nameLine.appendChild(ko);
      info.appendChild(nameLine);
      if (s.desc) {
        var desc = document.createElement('span');
        desc.className = 'hanzi-stroke-desc';
        desc.textContent = s.desc;
        info.appendChild(desc);
      }
      row.appendChild(info);

      if (s.example) {
        var ex = document.createElement('span');
        ex.className = 'hanzi-stroke-example';
        ex.lang = 'zh-Hans';
        ex.textContent = s.example;
        row.appendChild(ex);
      }

      row.appendChild(Chinote.makeIcon('speak', 'hanzi-stroke-icon'));
      row.addEventListener('click', function () { Chinote.tts.speakOrNotify(s.zh); });

      list.appendChild(row);
    });
    container.appendChild(list);

    var rules = Chinote.strokeOrderRules;
    if (rules && rules.length) {
      var rulesWrap = document.createElement('section');
      rulesWrap.className = 'hanzi-rules';
      var h3 = document.createElement('h3');
      h3.className = 'hanzi-rules-title';
      h3.textContent = '획순의 큰 원칙';
      rulesWrap.appendChild(h3);

      var rl = document.createElement('div');
      rl.className = 'hanzi-rules-list';
      rules.forEach(function (r) {
        var row = document.createElement('div');
        row.className = 'hanzi-rule-row';
        var text = document.createElement('p');
        text.className = 'hanzi-rule-text';
        text.textContent = r.rule || '';
        row.appendChild(text);
        if (r.example) {
          var exBtn = document.createElement('button');
          exBtn.type = 'button';
          exBtn.className = 'hanzi-rule-example';
          exBtn.lang = 'zh-Hans';
          exBtn.textContent = r.example;
          exBtn.setAttribute('aria-label', r.example + ' 소리 듣기');
          exBtn.addEventListener('click', function () { Chinote.tts.speakOrNotify(r.example); });
          row.appendChild(exBtn);
        }
        rl.appendChild(row);
      });
      rulesWrap.appendChild(rl);
      container.appendChild(rulesWrap);
    }
  }

  /* ---------- 부수 탭 ---------- */
  function buildRadicalCell(r) {
    var cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'hanzi-radical-cell';
    cell.setAttribute('aria-label', (r.char || '') + ' ' + (r.name || '') + ' 자세히 보기');

    var ch = document.createElement('span');
    ch.className = 'hanzi-radical-cell-char';
    ch.lang = 'zh-Hans';
    ch.textContent = r.char || '';
    cell.appendChild(ch);

    var name = document.createElement('span');
    name.className = 'hanzi-radical-cell-name';
    name.textContent = r.name || '';
    cell.appendChild(name);

    cell.addEventListener('click', function () { openRadicalModal(r); });
    return cell;
  }

  function renderRadicalsTab(container) {
    var radicals = Chinote.radicals;
    if (!radicals || !radicals.length) {
      container.appendChild(emptyNotice());
      return;
    }
    LEVEL_ORDER.forEach(function (lvl) {
      var items = radicals.filter(function (r) { return r.level === lvl; });
      if (!items.length) return;
      var section = document.createElement('section');
      section.className = 'hanzi-radical-group';
      var h3 = document.createElement('h3');
      h3.className = 'hanzi-radical-group-title';
      h3.textContent = LEVEL_LABELS[lvl] || ('레벨 ' + lvl);
      section.appendChild(h3);
      var grid = document.createElement('div');
      grid.className = 'hanzi-radical-grid';
      items.forEach(function (r) { grid.appendChild(buildRadicalCell(r)); });
      section.appendChild(grid);
      container.appendChild(section);
    });
  }

  /* ---------- 공용 모달 뼈대 (pinyin.js와 같은 방식) ---------- */
  function openModal(buildBody, opts) {
    opts = opts || {};
    var modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return;

    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    var dialog = document.createElement('div');
    dialog.className = 'modal-dialog' + (opts.wide ? ' modal-dialog--wide' : '');
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', '닫기');
    closeBtn.appendChild(Chinote.makeIcon('close'));

    var body = document.createElement('div');
    body.className = 'hanzi-modal-body';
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

  /* 부수 크게 보기: 글자, 원래 글자(있으면), 이름, 뜻, 병음(있으면, 누르면 소리),
   * 그림 기원(story), 이 조각이 들어간 글자 3개, 획순 버튼(부수 글자 + 예시 글자 각각) */
  function openRadicalModal(r) {
    openModal(function (body) {
      var headRow = document.createElement('div');
      headRow.className = 'hanzi-modal-head';
      var big = document.createElement('span');
      big.className = 'hanzi-modal-char';
      big.lang = 'zh-Hans';
      big.textContent = r.char || '';
      headRow.appendChild(big);
      if (hasStrokes(r.char)) headRow.appendChild(buildStrokesButton(r.char));
      body.appendChild(headRow);

      if (r.origin) {
        var origin = document.createElement('p');
        origin.className = 'hanzi-modal-origin';
        origin.appendChild(document.createTextNode('원래 글자 '));
        var originCh = document.createElement('span');
        originCh.lang = 'zh-Hans';
        originCh.textContent = r.origin;
        origin.appendChild(originCh);
        body.appendChild(origin);
      }

      var name = document.createElement('p');
      name.className = 'hanzi-modal-name';
      name.textContent = r.name || '';
      body.appendChild(name);

      var meaning = document.createElement('p');
      meaning.className = 'hanzi-modal-meaning';
      meaning.textContent = r.meaning || '';
      body.appendChild(meaning);

      if (r.py) {
        var speakTarget = r.origin || r.char;
        var pyBtn = document.createElement('button');
        pyBtn.type = 'button';
        pyBtn.className = 'hanzi-modal-py-btn';
        pyBtn.appendChild(pinyinWordNode(r.py));
        pyBtn.appendChild(Chinote.makeIcon('speak', 'hanzi-modal-py-icon'));
        pyBtn.setAttribute('aria-label', speakTarget + ' 소리 듣기');
        pyBtn.addEventListener('click', function () { Chinote.tts.speakOrNotify(speakTarget); });
        body.appendChild(pyBtn);
      }

      if (r.story) {
        var story = document.createElement('p');
        story.className = 'hanzi-modal-story';
        story.textContent = r.story;
        body.appendChild(story);
      }

      var examples = r.examples || [];
      if (examples.length) {
        var h4 = document.createElement('h4');
        h4.className = 'hanzi-modal-examples-heading';
        h4.textContent = '이 조각이 들어간 글자';
        body.appendChild(h4);
        var exWrap = document.createElement('div');
        exWrap.className = 'hanzi-modal-examples';
        examples.forEach(function (ex) {
          exWrap.appendChild(buildExampleItem(ex, { withStrokes: true }));
        });
        body.appendChild(exWrap);
      }
    }, { wide: true });
  }

  /* ---------- 화면 ---------- */
  var currentRoot = null;

  function render(container) {
    var wrap = document.createElement('div');
    wrap.className = 'hanzi-view view-fade';

    var validKeys = TAB_DEFS.map(function (t) { return t.key; });
    var savedTab = Chinote.store.get('hanzi.tab', 'intro');
    var state = { tab: validKeys.indexOf(savedTab) >= 0 ? savedTab : 'intro' };

    var tabsWrap = document.createElement('div');
    tabsWrap.className = 'hanzi-tabs';
    var body = document.createElement('div');
    body.className = 'hanzi-body';

    function renderBody() {
      Chinote.tts.stop();
      body.innerHTML = '';
      if (state.tab === 'intro') renderIntroTab(body);
      else if (state.tab === 'strokes') renderStrokesTab(body);
      else if (state.tab === 'radicals') renderRadicalsTab(body);
    }

    tabsWrap.appendChild(Chinote.ui.segmented('hanzi-tab', TAB_DEFS.map(function (t) {
      return { value: t.key, label: t.label };
    }), state.tab, function (v) {
      state.tab = v;
      Chinote.store.set('hanzi.tab', v);
      renderBody();
    }));

    wrap.appendChild(tabsWrap);
    wrap.appendChild(body);
    container.appendChild(wrap);

    renderBody();
    currentRoot = wrap;
  }

  Chinote.views.hanzi = {
    title: '한자 기초',
    mount: function (container) { render(container); },
    unmount: function () {
      currentRoot = null;
      var modalRoot = document.getElementById('modal-root');
      if (modalRoot) modalRoot.innerHTML = '';
      Chinote.tts.stop();
    }
  };
})();
