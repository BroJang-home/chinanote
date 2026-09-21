/* 문장 익히기: 공용 카드 트레이너(js/trainer.js) 설정. 단어 외우기와 같은 방식이며
 * 분류 대신 장면(여행 장면 / 삶 이야기 두 축, sentenceCategories의 axis)을 쓴다.
 * 데이터 계약(PRD 4.6): { id, zh, py, meaning, level, category } */
(function () {
  'use strict';
  window.Chinote = window.Chinote || {};
  var Chinote = window.Chinote;

  Chinote.views.sentences = Chinote.createCardTrainer({
    key: 'sentences',
    title: '문장 익히기',
    isSentence: true,
    categoryFieldLabel: '장면',
    categoryAxisLabels: { travel: '여행 장면', life: '삶 이야기' },
    getItems: function () { return Chinote.sentences; },
    getCategories: function () { return Chinote.sentenceCategories; },
    getSpeakText: function (item) { return item.zh; },
    emptyMessage: '문장 데이터가 아직 없습니다. 데이터 준비 후 다시 열어주세요.'
  });
})();
