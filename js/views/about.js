/* 정보·출처 화면 (#/about, PRD 3.10). 설정 화면의 "정보·출처" 행으로 들어온다.
 * 학습 순서 근거 요약은 docs/research.md를 사람이 읽기 쉽게 옮긴 것이다. */
(function () {
  'use strict';
  window.Chinote = window.Chinote || {};
  var Chinote = window.Chinote;

  function section(titleText) {
    var sec = document.createElement('section');
    sec.className = 'about-section';
    var h2 = document.createElement('h2');
    h2.className = 'about-section-title';
    h2.textContent = titleText;
    sec.appendChild(h2);
    return sec;
  }

  function paragraph(text, className) {
    var p = document.createElement('p');
    p.className = className || 'about-text';
    p.textContent = text;
    return p;
  }

  function externalLink(url, text) {
    var a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = text || url;
    return a;
  }

  function render(container) {
    var wrap = document.createElement('div');
    wrap.className = 'about-view view-fade';

    var intro = section('이 앱은');
    intro.appendChild(paragraph(
      '중국어를 1도 모르는 초보자가 성조 → 병음 → 한자 기초 → 단어 → 문장 순서로 익히는 ' +
      '개인용 학습 앱입니다. 서버 없이 기기 안에서만 동작하고, 오프라인에서도 쓸 수 있어요.'
    ));
    wrap.appendChild(intro);

    var whySection = section('왜 이 순서인가');
    whySection.appendChild(paragraph(
      '성조는 철자보다 먼저, 처음부터 단어에 붙여서 배웁니다(mā 엄마 / má 삼 / mǎ 말 / mà 꾸짖다처럼 ' +
      '성조가 곧 단어의 일부라서). 병음은 영어식으로 읽으면 q·x·c·zh·e·ü 발음이 굳어 버리므로 ' +
      '소리부터 따로 익힙니다. 한자는 대부분 뜻 부분 + 소리 부분의 조합이라, 자주 쓰는 부수 약 ' +
      '100개만 알아도 낯선 한자가 "아는 조각의 조합"으로 보이기 시작합니다.'
    ));
    wrap.appendChild(whySection);

    var koSection = section('한글 발음에 대하여');
    koSection.appendChild(paragraph(
      '카드마다 나오는 한글 발음(예: 니하오)은 소리를 처음 떠올리기 위한 보조일 뿐입니다. ' +
      '한글로는 성조(높낮이)와 zh·j·z 같은 구분을 정확히 적을 수 없어요. 실제 소리는 항상 ' +
      '병음(성조 색)과 스피커 버튼의 음성을 기준으로 삼아 주세요.'
    ));
    wrap.appendChild(koSection);

    var soundSection = section('소리');
    soundSection.appendChild(paragraph(
      '음절(성조·병음)과 상당수의 단어는 사람이 녹음한 소리를 들려줍니다. 녹음이 없는 말과 ' +
      '문장은 기기에 설치된 음성 합성(TTS, speechSynthesis)으로 읽습니다. 중국어(zh-CN, 중국 본토 ' +
      '보통화) 음성이 없는 기기에서는 녹음이 없는 항목의 스피커 버튼을 누르면 설치 방법을 안내합니다.'
    ));
    var audioP = document.createElement('p');
    audioP.className = 'about-text';
    audioP.appendChild(document.createTextNode('음절·단어 녹음: '));
    audioP.appendChild(externalLink('https://github.com/hugolpz/audio-cmn', 'audio-cmn'));
    audioP.appendChild(document.createTextNode(' (Hugo Lopez, Shtooka 프로젝트) — 음절 Chen Wang, 단어 Yue Tan, '));
    audioP.appendChild(externalLink('https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA'));
    audioP.appendChild(document.createTextNode('. 파일명만 바꿔 담았고 소리는 원본 그대로입니다.'));
    soundSection.appendChild(audioP);
    wrap.appendChild(soundSection);

    var strokeSection = section('획순 데이터');
    var strokeP = document.createElement('p');
    strokeP.className = 'about-text';
    strokeP.appendChild(document.createTextNode('한자 획순 좌표는 '));
    strokeP.appendChild(externalLink('https://github.com/skishore/makemeahanzi', 'Make Me a Hanzi'));
    strokeP.appendChild(document.createTextNode('에서 필요한 글자만 뽑아 다듬었습니다. '));
    strokeP.appendChild(externalLink('https://github.com/skishore/makemeahanzi', 'Arphic Public License'));
    strokeP.appendChild(document.createTextNode(' 원문 저작권 표시를 유지합니다.'));
    strokeSection.appendChild(strokeP);
    wrap.appendChild(strokeSection);

    var fontSection = section('글꼴 라이선스');
    fontSection.appendChild(paragraph(
      '한글·UI에는 Pretendard를 씁니다(SIL Open Font License 1.1). 원문 라이선스 파일은 이 앱을 ' +
      '내려받은 자리의 fonts/LICENSES.md(그리고 같은 폴더의 LICENSE-*.txt)에 그대로 들어 있습니다. ' +
      '한자는 v1에서 기기(운영체제)에 설치된 글꼴을, 병음도 시스템 글꼴만 씁니다.'
    ));
    wrap.appendChild(fontSection);

    container.appendChild(wrap);
  }

  Chinote.views.about = {
    title: '정보·출처',
    mount: function (container) { render(container); },
    unmount: function () {}
  };
})();
