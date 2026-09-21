/* 메인 화면: 번호 붙은 학습 메뉴 5개 + 오늘의 단어 + 단어·문장 수 요약 (PRD 3.1)
 * 이 화면에서는 공용 상단 바를 숨기고(html.is-home), 제목 줄 오른쪽에 설정 버튼을 둔다. */
(function () {
  'use strict';
  window.Chinote = window.Chinote || {};
  var Chinote = window.Chinote;

  var MENU = [
    {
      hash: '#/tones', title: '① 성조', desc: '중국어의 음높이 네 가지부터', guideKey: 'tones',
      badge: function () { return (Chinote.tones && Chinote.tones.length) || 0; }
    },
    {
      hash: '#/pinyin', title: '② 병음', desc: '소리 내는 법과 헷갈리는 발음을 구분해요', guideKey: 'pinyin',
      badge: function () {
        var initials = (Chinote.initials && Chinote.initials.length) || 0;
        var finals = (Chinote.finals && Chinote.finals.length) || 0;
        return initials + finals;
      }
    },
    {
      hash: '#/hanzi', title: '③ 한자 기초', desc: '한자가 어떻게 생겼는지부터 알아봐요', guideKey: 'hanzi',
      badge: function () { return (Chinote.radicals && Chinote.radicals.length) || 0; }
    },
    {
      hash: '#/words', title: '④ 단어', desc: '여행과 일상에서 쓰는 단어를 카드로 익혀요', guideKey: 'words',
      badge: function () { return (Chinote.words && Chinote.words.length) || 0; }
    },
    {
      hash: '#/sentences', title: '⑤ 문장', desc: '짧은 문장으로 대화를 연습해요', guideKey: 'sentences',
      badge: function () { return (Chinote.sentences && Chinote.sentences.length) || 0; }
    }
  ];

  /* 메뉴 설명은 Chinote.guides[guideKey].lead가 있으면 그것을 쓴다(PRD 3.11, 두 줄까지 허용) */
  function menuDesc(card) {
    var guide = Chinote.guides && Chinote.guides[card.guideKey];
    return (guide && guide.lead) || card.desc;
  }

  /* 메뉴 위 "중국어는 어떤 말인가요?" 행(PRD 3.11) - Chinote.guides가 없으면 숨긴다 */
  function buildChineseGuideRow() {
    var guide = Chinote.guides && Chinote.guides.chinese;
    if (!guide) return null;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'home-guide-row';
    var label = document.createElement('span');
    label.textContent = guide.title || '중국어는 어떤 말인가요?';
    btn.appendChild(label);
    btn.appendChild(Chinote.makeIcon('chevronRight', 'row-chevron'));
    btn.addEventListener('click', function () { Chinote.showGuide('chinese'); });
    return btn;
  }

  function pickRandom(list) {
    if (!list || !list.length) return null;
    return list[Math.floor(Math.random() * list.length)];
  }

  /* 병음을 성조 색으로 칠해서 그린다(PRD 3 공통, 4.4). Chinote.pinyin이 아직 없거나
   * 유틸이 일부만 있어도(다른 에이전트 작업 중) 죽지 않고 순서대로 물러난다. */
  function buildPinyinEl(py) {
    var wrap = document.createElement('span');
    wrap.className = 'py';
    if (!py) { wrap.textContent = ''; return wrap; }

    var pinyinUtil = Chinote.pinyin;
    if (pinyinUtil && typeof pinyinUtil.parse === 'function' && typeof pinyinUtil.mark === 'function') {
      try {
        var syllables = pinyinUtil.parse(py);
        syllables.forEach(function (syl, i) {
          var text = pinyinUtil.mark(syl.base, syl.tone);
          if (i > 0 && /^[aoe]/i.test(syl.base)) text = "'" + text;
          var span = document.createElement('span');
          span.className = typeof pinyinUtil.toneClass === 'function' ? pinyinUtil.toneClass(syl.tone) : ('tone-' + syl.tone);
          span.textContent = text;
          wrap.appendChild(span);
        });
        return wrap;
      } catch (e) { /* 파싱 실패 시 아래 fallback으로 */ }
    }
    if (pinyinUtil && typeof pinyinUtil.toMarked === 'function') {
      try { wrap.textContent = pinyinUtil.toMarked(py); return wrap; } catch (e) { /* fallback */ }
    }
    wrap.textContent = py;
    return wrap;
  }

  function buildTodayWord() {
    var row = document.createElement('div');
    row.className = 'today-row';
    row.setAttribute('role', 'button');
    row.setAttribute('tabindex', '0');

    var item = pickRandom(Chinote.words);

    var zh = document.createElement('p');
    zh.className = 'today-zh' + (item && item.zh && item.zh.length > 4 ? ' is-long' : '');
    zh.lang = 'zh-Hans';
    zh.textContent = item ? item.zh : '·';

    var body = document.createElement('div');
    body.className = 'today-body';
    var eyebrow = document.createElement('span');
    eyebrow.className = 'today-eyebrow';
    eyebrow.textContent = '오늘의 단어';
    body.appendChild(eyebrow);

    if (!item) {
      row.appendChild(zh);
      var empty = document.createElement('span');
      empty.className = 'row-desc';
      empty.textContent = '데이터 준비 중';
      body.appendChild(empty);
      row.appendChild(body);
      return row;
    }

    var fields = document.createElement('div');
    fields.className = 'today-fields';
    fields.appendChild(buildPinyinEl(item.py));
    var meaningSlot = Chinote.ui.fieldSlot('뜻', item.meaning, 'card-meaning');
    fields.appendChild(meaningSlot);
    body.appendChild(fields);

    row.appendChild(zh);
    row.appendChild(body);

    var speakBtn = document.createElement('button');
    speakBtn.type = 'button';
    speakBtn.className = 'btn-speak';
    speakBtn.setAttribute('aria-label', '소리 듣기');
    speakBtn.appendChild(Chinote.makeIcon('speak'));
    speakBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      Chinote.tts.speakOrNotify(item.zh);
    });
    row.appendChild(speakBtn);

    function reveal() { meaningSlot.classList.remove('blank'); }
    row.addEventListener('click', function () {
      if (meaningSlot.classList.contains('blank')) { reveal(); return; }
      Chinote.tts.speakOrNotify(item.zh);
    });
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); row.click(); }
    });

    return row;
  }

  function render(container) {
    var wrap = document.createElement('div');
    wrap.className = 'home-view view-fade';

    var title = document.createElement('div');
    title.className = 'home-title';
    var h2 = document.createElement('h2');
    h2.textContent = '차이나 노트';
    var p = document.createElement('p');
    p.textContent = '처음 만나는 중국어 · 성조부터 문장까지';
    var titleText = document.createElement('div');
    titleText.className = 'home-title-text';
    titleText.appendChild(h2);
    titleText.appendChild(p);
    title.appendChild(titleText);
    var gear = Chinote.makeIconButton('gear', '설정');
    gear.classList.add('home-settings-btn');
    gear.addEventListener('click', function () { Chinote.router.navigate('#/settings'); });
    title.appendChild(gear);
    wrap.appendChild(title);

    var chineseGuideRow = buildChineseGuideRow();
    if (chineseGuideRow) wrap.appendChild(chineseGuideRow);

    var menuTitle = document.createElement('p');
    menuTitle.className = 'home-section-title';
    menuTitle.textContent = '학습 순서';
    wrap.appendChild(menuTitle);

    var menuList = Chinote.ui.rowList();
    MENU.forEach(function (card) {
      var count = card.badge();
      menuList.appendChild(Chinote.ui.row({
        href: card.hash,
        title: card.title,
        desc: menuDesc(card),
        meta: count > 0 ? count + '개' : '',
        chevron: true,
        ariaLabel: card.title + ' 이동'
      }));
    });
    wrap.appendChild(menuList);

    var todayTitle = document.createElement('p');
    todayTitle.className = 'home-section-title';
    todayTitle.textContent = '오늘의';
    wrap.appendChild(todayTitle);

    var todayList = Chinote.ui.rowList();
    todayList.appendChild(buildTodayWord());
    wrap.appendChild(todayList);

    var wordCount = (Chinote.words && Chinote.words.length) || 0;
    var sentenceCount = (Chinote.sentences && Chinote.sentences.length) || 0;
    var summary = document.createElement('p');
    summary.className = 'home-summary';
    summary.textContent = '단어 ' + wordCount + '개 · 문장 ' + sentenceCount + '개';
    wrap.appendChild(summary);

    var footer = document.createElement('p');
    footer.className = 'home-footer-note';
    footer.textContent = '오프라인에서도 쓸 수 있어요 · 홈 화면에 추가해 두면 더 편해요.';
    wrap.appendChild(footer);

    container.appendChild(wrap);
  }

  Chinote.views.home = {
    title: '차이나 노트',
    mount: function (container) {
      /* 메인에서는 공용 상단 바를 숨기고, 제목 줄 오른쪽에 설정 버튼을 둔다 */
      document.documentElement.classList.add('is-home');
      render(container);
    },
    unmount: function () {
      Chinote.tts.stop();
      document.documentElement.classList.remove('is-home');
    }
  };
})();
