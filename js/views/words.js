/* 단어 외우기: 공용 카드 트레이너(js/trainer.js) 설정. 데이터 계약(PRD 4.5):
 * { id, zh, py, meaning, level, category, hanja? } */
(function () {
  'use strict';
  window.Chinote = window.Chinote || {};
  var Chinote = window.Chinote;

  Chinote.views.words = Chinote.createCardTrainer({
    key: 'words',
    title: '단어 외우기',
    isSentence: false,
    categoryFieldLabel: '분류',
    getItems: function () { return Chinote.words; },
    getCategories: function () { return Chinote.wordCategories; },
    getSpeakText: function (item) { return item.zh; },
    emptyMessage: '표시할 단어 데이터가 아직 없습니다. 데이터 준비 후 다시 열어주세요.'
  });
})();
