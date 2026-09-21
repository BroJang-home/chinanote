/* 문장 장면 (PRD 4.6). axis: travel = 여행 장면, life = 삶 이야기. 문장 데이터 파일은 여기 있는 id만 쓴다. */
(function () {
  window.Chinote = window.Chinote || {};
  Chinote.sentenceCategories = [
    { id: 'greeting',   label: '인사·한 마디',   axis: 'travel' },
    { id: 'restaurant', label: '식당',           axis: 'travel' },
    { id: 'shopping',   label: '쇼핑·계산',      axis: 'travel' },
    { id: 'transport',  label: '길·교통',        axis: 'travel' },
    { id: 'hotel',      label: '숙소',           axis: 'travel' },
    { id: 'sightseeing',label: '구경·사진',      axis: 'travel' },
    { id: 'trouble',    label: '곤란할 때',      axis: 'travel' },
    { id: 'hospital',   label: '병원·약국',      axis: 'travel' },
    { id: 'phone',      label: '휴대폰·결제·예약', axis: 'travel' },
    { id: 'language',   label: '말이 안 통할 때', axis: 'travel' },
    { id: 'intro',      label: '자기소개',       axis: 'life' },
    { id: 'family',     label: '가족',           axis: 'life' },
    { id: 'love',       label: '연애·결혼',      axis: 'life' },
    { id: 'work',       label: '일·직장',        axis: 'life' },
    { id: 'money',      label: '돈·생활',        axis: 'life' },
    { id: 'hobby',      label: '취미·여가',      axis: 'life' },
    { id: 'hometown',   label: '고향·사는 곳',   axis: 'life' },
    { id: 'feeling',    label: '성격·감정',      axis: 'life' },
    { id: 'health',     label: '건강·나이',      axis: 'life' },
    { id: 'dream',      label: '꿈·계획',        axis: 'life' },
    { id: 'food-talk',  label: '음식 이야기·술자리', axis: 'life' },
    { id: 'weather',    label: '날씨·계절',      axis: 'life' },
    { id: 'culture',    label: '한국과 중국',    axis: 'life' }
  ];
})();
