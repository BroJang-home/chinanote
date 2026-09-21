/* 단어 분류 (PRD 4.5). 단어 데이터 파일(words-*.js)은 여기 있는 id만 쓴다. */
(function () {
  window.Chinote = window.Chinote || {};
  Chinote.wordCategories = [
    { id: 'greeting',  label: '인사·기본 표현' },
    { id: 'pronoun',   label: '대명사·지시어' },
    { id: 'number',    label: '숫자·양사' },
    { id: 'time',      label: '시간·날짜' },
    { id: 'people',    label: '사람·가족' },
    { id: 'love',      label: '연애·결혼' },
    { id: 'body',      label: '몸·건강' },
    { id: 'feeling',   label: '감정·성격' },
    { id: 'food',      label: '음식·음료' },
    { id: 'restaurant',label: '식당·주문' },
    { id: 'shopping',  label: '쇼핑·돈' },
    { id: 'transport', label: '교통·길' },
    { id: 'place',     label: '장소·건물' },
    { id: 'hotel',     label: '숙소' },
    { id: 'travel',    label: '여행·구경' },
    { id: 'nature',    label: '자연·날씨' },
    { id: 'home',      label: '집·물건' },
    { id: 'clothes',   label: '옷·색' },
    { id: 'work',      label: '일·직장' },
    { id: 'study',     label: '공부·언어' },
    { id: 'hobby',     label: '취미·여가' },
    { id: 'tech',      label: '휴대폰·인터넷' },
    { id: 'country',   label: '나라·고향' },
    { id: 'verb',      label: '동사' },
    { id: 'adjective', label: '형용사' },
    { id: 'adverb',    label: '부사·접속' },
    { id: 'function',  label: '조사·의문사·기능어' },
    { id: 'emergency', label: '곤란할 때' }
  ];
})();
