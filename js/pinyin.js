/* Chinote.pinyin — 병음 유틸 (PRD 4.2)
 *
 * 순수 함수만 둔다(DOM 없음). 브라우저에서는 window.Chinote.pinyin,
 * Node에서는 require('./js/pinyin.js')로 쓴다(tools/validate-data.js).
 *
 * 데이터 표기(PRD 4.1): 숫자 성조 병음. ü는 v로 적는다.
 *   단어 = 음절을 붙여 씀(ni3hao3) / 문장 = 단어 사이 공백(wo3 xiang3 he1 ka1fei1)
 *   儿化 = 앞 음절 뒤에 r5(na3r5)
 *
 * toKo()는 Chinote.syllables[..].ko를 쓴다. 음절표가 늦게 실려도 되도록
 * 호출 시점에 찾아보고, Node에서는 setSyllables(map)으로 직접 넣을 수도 있다.
 */
(function (root) {
  'use strict';

  var Chinote = root.Chinote = root.Chinote || {};

  /* 성조 부호가 붙은 모음. 순서는 1성·2성·3성·4성 */
  var MARKS = {
    'a': 'āáǎà',
    'e': 'ēéěè',
    'i': 'īíǐì',
    'o': 'ōóǒò',
    'u': 'ūúǔù',
    'ü': 'ǖǘǚǜ'
  };
  var VOWELS = 'aeiouü';
  /* 문장에서 허용하는 문장부호(PRD 4.1) */
  var PUNCT = '，。？！、';

  /* 음절표 주입(Node 전용). 넣지 않으면 호출 시점의 Chinote.syllables를 본다. */
  var injected = null;

  function setSyllables(map) { injected = map || null; }

  function table() {
    if (injected) return injected;
    if (Chinote && Chinote.syllables) return Chinote.syllables;
    if (root.Chinote && root.Chinote.syllables) return root.Chinote.syllables;
    return null;
  }

  function syllable(base) {
    var t = table();
    return (t && Object.prototype.hasOwnProperty.call(t, base)) ? t[base] : null;
  }

  function isSyllable(base) {
    return !!syllable(base);
  }

  /* --- 성조 부호 --------------------------------------------------------- */

  /* mark('lv', 4) → 'lǜ' / mark('hao', 3) → 'hǎo'
   * 부호 자리: a·e가 있으면 그것, 없고 ou면 o, 그 밖에는 마지막 모음.
   *   (iu → u, ui → i 는 "마지막 모음" 규칙으로 저절로 맞는다)
   * 성조 5(경성)와 성조가 없는 경우는 부호를 붙이지 않는다. */
  function mark(base, tone) {
    var s = String(base == null ? '' : base).replace(/v/g, 'ü');
    if (!(tone >= 1 && tone <= 4)) return s;
    var idx = -1, i;
    if (s.indexOf('a') >= 0) idx = s.indexOf('a');
    else if (s.indexOf('e') >= 0) idx = s.indexOf('e');
    else if (s.indexOf('ou') >= 0) idx = s.indexOf('o');
    else {
      for (i = s.length - 1; i >= 0; i--) {
        if (VOWELS.indexOf(s.charAt(i)) >= 0) { idx = i; break; }
      }
    }
    if (idx < 0) return s;                       /* 모음이 없다(ng 등) */
    var m = MARKS[s.charAt(idx)];
    if (!m) return s;
    return s.slice(0, idx) + m.charAt(tone - 1) + s.slice(idx + 1);
  }

  /* --- 파싱 -------------------------------------------------------------- */

  function makeSyllable(base, tone) {
    var s = {
      base: base,
      tone: tone,
      marked: mark(base, tone)
    };
    if (base === 'r' && tone === 5) s.er = true;        /* 儿化 */
    if (!(tone >= 1 && tone <= 5)) s.noTone = true;     /* 성조 숫자가 없다 */
    return s;
  }

  /* parse('ni3hao3') → [{base:'ni',tone:3,marked:'nǐ'}, {base:'hao',tone:3,marked:'hǎo'}]
   * 잘못된 입력도 던지지 않고 가능한 만큼 돌려준다. 오류 목록은 validate()가 준다. */
  function parse(py) {
    var out = [], buf = '', i, ch, code;
    if (typeof py !== 'string') return out;
    for (i = 0; i < py.length; i++) {
      ch = py.charAt(i);
      code = py.charCodeAt(i);
      if (code >= 48 && code <= 57) {                    /* 0-9 */
        out.push(makeSyllable(buf, code - 48));
        buf = '';
      } else if ((ch >= 'a' && ch <= 'z') || ch === 'ü') {
        buf += ch;
      } else if (ch === "'" || ch === "’") { /* 격음 부호는 버린다 */
        continue;
      } else if (ch === ' ') {
        if (buf) { out.push(makeSyllable(buf, 0)); buf = ''; }
      } else {
        if (buf) { out.push(makeSyllable(buf, 0)); buf = ''; }
        out.push({ base: ch, tone: 0, marked: ch, noTone: true, bad: true });
      }
    }
    if (buf) out.push(makeSyllable(buf, 0));
    return out;
  }

  /* parseSentence('wo3 xiang3 he1 ka1fei1') → [[음절…], [음절…], …] 단어별 */
  function parseSentence(py) {
    var words = String(py == null ? '' : py).split(/\s+/), out = [], i;
    for (i = 0; i < words.length; i++) {
      if (words[i]) out.push(parse(words[i]));
    }
    return out;
  }

  /* 단어 단위로 처리하고 공백은 그대로 둔다 */
  function mapWords(py, fn) {
    if (typeof py !== 'string') return '';
    var parts = py.split(' '), out = [], i;
    for (i = 0; i < parts.length; i++) {
      out.push(parts[i] ? fn(parse(parts[i])) : '');
    }
    return out.join(' ');
  }

  /* --- 표시용 문자열 ------------------------------------------------------ */

  /* toMarked('ni3hao3') → 'nǐhǎo' / toMarked('xi1an1') → "xī'ān" */
  function toMarked(py) {
    return mapWords(py, function (sylls) {
      var out = '', i, s, first;
      for (i = 0; i < sylls.length; i++) {
        s = sylls[i];
        if (s.er) { out += 'r'; continue; }             /* 儿化는 앞 음절에 붙인다 */
        first = s.base.charAt(0);
        if (out && (first === 'a' || first === 'o' || first === 'e')) out += "'";
        out += s.marked;
      }
      return out;
    });
  }

  /* 儿化: 앞 한글 음절에 ㄹ받침. 받침이 이미 있으면 뒤에 '얼'(PRD 5장) */
  function addEr(str) {
    if (!str) return '얼';
    var cp = str.charCodeAt(str.length - 1);
    if (cp >= 0xAC00 && cp <= 0xD7A3) {
      if ((cp - 0xAC00) % 28 === 0) {                   /* 받침 없음 → ㄹ(종성 8) */
        return str.slice(0, -1) + String.fromCharCode(cp + 8);
      }
    }
    return str + '얼';
  }

  /* toKo('ni3hao3') → '니하오'. 모르는 음절은 병음을 그대로 둔다. */
  function toKo(py) {
    return mapWords(py, function (sylls) {
      var out = '', i, s, e;
      for (i = 0; i < sylls.length; i++) {
        s = sylls[i];
        if (s.er) { out = addEr(out); continue; }
        e = syllable(s.base);
        out += (e && e.ko) ? e.ko : s.marked;
      }
      return out;
    });
  }

  function toneClass(tone) {
    return 'tone-' + ((tone >= 1 && tone <= 5) ? tone : 5);
  }

  /* 성조만 뽑아낸다: tones('ni3hao3') → [3,3] */
  function tones(py) {
    var out = [];
    parseSentence(py).forEach(function (w) {
      w.forEach(function (s) { out.push(s.tone); });
    });
    return out;
  }

  /* --- 한자 ↔ 음절 맞추기 -------------------------------------------------- */

  /* 코드 포인트 단위로 자른다(확장 한자 대비) */
  function chars(str) {
    var out = [], i = 0, cp;
    while (i < str.length) {
      cp = str.charCodeAt(i);
      if (cp >= 0xD800 && cp <= 0xDBFF && i + 1 < str.length) {
        out.push(str.substr(i, 2)); i += 2;
      } else {
        out.push(str.charAt(i)); i += 1;
      }
    }
    return out;
  }

  /* align('你好吗？', 'ni3 hao3 ma5')
   *   → [{ch:'你',base:'ni',tone:3,marked:'nǐ',ko:'니'}, …, {ch:'？',punct:true}]
   * 한자 수와 음절 수가 맞지 않으면 null. */
  function align(zh, py) {
    if (typeof zh !== 'string' || typeof py !== 'string') return null;
    var sylls = [];
    parseSentence(py).forEach(function (w) {
      w.forEach(function (s) { sylls.push(s); });
    });
    var list = chars(zh), out = [], k = 0, i, ch, s, e;
    for (i = 0; i < list.length; i++) {
      ch = list[i];
      if (ch === ' ' || ch === '　') continue;
      if (PUNCT.indexOf(ch) >= 0) { out.push({ ch: ch, punct: true }); continue; }
      if (k >= sylls.length) return null;
      s = sylls[k++];
      e = syllable(s.base);
      out.push({
        ch: ch,
        base: s.base,
        tone: s.tone,
        marked: s.marked,
        ko: (e && e.ko) ? e.ko : ''
      });
    }
    if (k !== sylls.length) return null;
    return out;
  }

  /* --- 검사 -------------------------------------------------------------- */

  /* validate('ni3hao3') → [] / 오류가 있으면 사람이 읽을 메시지 목록 */
  function validate(py) {
    var errs = [];
    if (typeof py !== 'string' || !py.length) { errs.push('병음이 비어 있다'); return errs; }
    if (/[A-Z]/.test(py)) errs.push('대문자가 있다: ' + py);
    var badChars = py.replace(/[a-z1-5 ]/g, '');
    if (badChars) errs.push('쓸 수 없는 글자 "' + badChars + '": ' + py);
    if (/^ | $|  /.test(py)) errs.push('앞뒤 공백이거나 공백이 겹쳤다: "' + py + '"');

    var words = py.split(' '), t = table();
    words.forEach(function (w) {
      if (!w) return;
      var sylls = parse(w);
      if (!sylls.length) { errs.push('음절이 없다: ' + w); return; }
      sylls.forEach(function (s, idx) {
        if (s.bad) { errs.push('쓸 수 없는 글자: ' + s.base + ' (' + w + ')'); return; }
        if (!(s.tone >= 1 && s.tone <= 5)) {
          errs.push('성조 숫자가 없다: ' + s.base + ' (' + w + ')');
          return;
        }
        if (s.base === 'r' && s.tone === 5) {
          if (idx === 0) errs.push('儿化 r5가 단어 맨 앞에 있다: ' + w);
          return;
        }
        if (s.base === 'r') { errs.push('儿化는 r5로 적는다: ' + w); return; }
        if (t && !Object.prototype.hasOwnProperty.call(t, s.base)) {
          errs.push('모르는 음절: ' + s.base + ' (' + w + ')');
        }
      });
    });
    return errs;
  }

  Chinote.pinyin = {
    parse: parse,
    parseSentence: parseSentence,
    mark: mark,
    toMarked: toMarked,
    toKo: toKo,
    align: align,
    toneClass: toneClass,
    tones: tones,
    validate: validate,
    syllable: syllable,
    isSyllable: isSyllable,
    setSyllables: setSyllables,
    PUNCT: PUNCT
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Chinote.pinyin;
  }
})(typeof window !== 'undefined' ? window : globalThis);
