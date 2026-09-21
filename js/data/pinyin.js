/* 병음 데이터 (PRD 4.3) — Chinote.initials / finals / syllables / pinyinContrasts
 *
 * ▣ 무엇을 기준으로 만들었나
 * 1) 음절 목록: 현대 표준 중국어(보통화)의 유효 음절 401개. 표준 병음 음절표
 *    (성모 21 + y·w, 운모 37)에서 실제로 쓰이는 조합만 손으로 골랐다.
 *    감탄사 전용(ê, hm, hng, n, ng, yo, lo, dia, fiao, rua, chua, nou, kei, zhei …)과
 *    사전에만 남은 희귀 음절은 뺐다. 초보 학습용 음절표가 목적이므로
 *    "그 음절로 읽는 흔한 글자가 하나도 없는 칸"은 넣지 않았다.
 * 2) ko(한글 발음): 국립국어원 외래어 표기법 제2장 [표 5] 중국어의 주음부호·한글
 *    대조표 + 제4장 제7절(중국어의 표기) 제2항을 따랐다.
 *    - 성모: b ㅂ / p ㅍ / m ㅁ / f ㅍ / d ㄷ / t ㅌ / n ㄴ / l ㄹ / g ㄱ / k ㅋ / h ㅎ
 *            j ㅈ / q ㅊ / x ㅅ / zh ㅈ / ch ㅊ / sh ㅅ / r ㄹ / z ㅉ / c ㅊ / s ㅆ
 *    - 운모: a 아, o 오, e 어, ai 아이, ei 에이, ao 아오, ou 어우, an 안, en 언,
 *            ang 앙, eng 엉, ong 웅, er 얼, i 이, ia 야, ie 예, iao 야오, iu 유,
 *            ian 옌, in 인, iang 양, ing 잉, iong 융, u 우, ua 와, uo 워, uai 와이,
 *            ui 우이, uan 완, un 운, uang 왕, ueng 웡, ü 위, üe 웨, üan 위안, ün 윈
 *    - 제7절 제2항: ㅈ·ㅉ·ㅊ으로 적는 성모(j q z c zh ch) 뒤의 ㅑ ㅒ ㅖ ㅛ ㅠ는
 *      ㅏ ㅐ ㅔ ㅗ ㅜ로 적는다 → jia 자, jie 제, jiao 자오, jiu 주, jian 젠,
 *      jiang 장, jiong 중, qia 차, qie 체, qiao 차오, qiu 추, qian 첸, qiang 창, qiong 충.
 *      (x는 이 항에 없으므로 xia 샤, xie 셰, xiao 샤오, xiu 슈, xian 셴, xiang 샹, xiong 슝)
 *    - 성모 + -i(zhi/chi/shi/ri/zi/ci/si)는 대조표대로 즈·츠·스·르·쯔·츠·쓰.
 *    - 자주 어긋나는 칸은 하나하나 확인했다: zi 쯔 / ci 츠 / si 쓰, zhi 즈 / chi 츠 /
 *      shi 스 / ri 르, yan 옌 / yuan 위안 / you 유 / wen 원 / weng 웡,
 *      dui 두이 / gui 구이 / hui 후이, diu 듀 / liu 류 / jiu 주 / xiu 슈,
 *      feng 펑 / weng 웡, dong 둥 / zhong 중 / cong 충(-ong = 웅 계열),
 *      jun 쥔 / juan 쥐안 / xue 쉐 / xuan 쉬안.
 *    ※ 표에 용례가 드문 nüe·lüe는 대조표(üe = 웨)를 그대로 적용해 눼·뤠로 적었다.
 * 3) ex(대표 한자): 그 성조로 읽는 **흔한 간체자이면서 읽기가 하나뿐인(또는 압도적인)**
 *    글자만 넣었다. 낱음절 소리는 이 글자를 TTS에 읽혀서 낸다(PRD 3.3).
 *    다음자(行 长 还 得 了 着 号 分 发 干 当 中 重 种 少 便 空 干 조 등)는 넣지 않았다.
 *    확신이 없는 성조는 비워 두었다 — 비어 있으면 그 칸은 소리를 내지 않는다.
 *
 * 데이터 표기는 PRD 4.1(숫자 성조, ü = v)을 따른다.
 */
(function () {
  window.Chinote = window.Chinote || {};
  var C = window.Chinote;

  /* ---------------------------------------------------------------- 성모 21 + y·w */
  C.initials = [
    { id: 'b', group: 'labial', ko: 'ㅂ', hard: false,
      how: '두 입술을 붙였다 떼면서 "ㅃ"에 가깝게 낸다. 바람은 거의 나오지 않는다.',
      caution: '한국어 "바"보다 "빠"에 가깝게 들린다. 숨을 세게 뱉지 않는 것이 요령이다.',
      ex: ['ba1', 'bei3'] },
    { id: 'p', group: 'labial', ko: 'ㅍ', hard: false,
      how: '입술을 떼면서 "ㅍ"과 함께 숨을 훅 내뱉는다.',
      caution: '입 앞에 손바닥을 대면 바람이 느껴져야 한다. b와는 오직 바람의 차이다.',
      ex: ['pa2', 'peng2'] },
    { id: 'm', group: 'labial', ko: 'ㅁ', hard: false,
      how: '한국어 "ㅁ"과 거의 같다. 입술을 붙인 채 코로 소리를 낸다.',
      caution: '',
      ex: ['ma1', 'mai3'] },
    { id: 'f', group: 'labial', ko: 'ㅍ(f)', hard: true,
      how: '윗니를 아랫입술에 살짝 대고 그 틈으로 바람을 길게 내보낸다.',
      caution: '한국어에 없는 소리다. "ㅎ"나 "ㅍ"로 내면 다른 글자가 된다. 반드시 윗니가 입술에 닿아야 한다.',
      ex: ['fan4', 'feng1'] },

    { id: 'd', group: 'alveolar', ko: 'ㄷ', hard: false,
      how: '혀끝을 윗니 뒤 잇몸에 댔다 떼면서 "ㄸ"에 가깝게 낸다.',
      caution: '한국어 "다"보다 "따"에 가깝다. 숨을 뱉지 않는다.',
      ex: ['da4', 'dian4'] },
    { id: 't', group: 'alveolar', ko: 'ㅌ', hard: false,
      how: '같은 자리에서 혀끝을 떼면서 숨을 훅 내뱉는다.',
      caution: 'd와는 바람의 차이뿐이다. 바람이 없으면 d로 들린다.',
      ex: ['ta1', 'tian1'] },
    { id: 'n', group: 'alveolar', ko: 'ㄴ', hard: false,
      how: '한국어 "ㄴ"과 같다.',
      caution: '',
      ex: ['ni3', 'nan2'] },
    { id: 'l', group: 'alveolar', ko: 'ㄹ', hard: false,
      how: '혀끝을 윗잇몸에 붙였다 떼며 "라"의 ㄹ처럼 낸다.',
      caution: '영어 r처럼 혀를 말면 안 된다. 혀끝이 한 번 닿았다 떨어져야 한다.',
      ex: ['lai2', 'li4'] },

    { id: 'g', group: 'velar', ko: 'ㄱ', hard: false,
      how: '혀 뒤쪽을 목구멍 가까운 입천장에 댔다 떼며 "ㄲ"에 가깝게 낸다.',
      caution: '한국어 "가"보다 "까"에 가깝다.',
      ex: ['gao1', 'guo2'] },
    { id: 'k', group: 'velar', ko: 'ㅋ', hard: false,
      how: '같은 자리에서 "ㅋ"과 함께 숨을 훅 내뱉는다.',
      caution: 'g와는 바람의 차이뿐이다.',
      ex: ['ke4', 'kuai4'] },
    { id: 'h', group: 'velar', ko: 'ㅎ', hard: false,
      how: '목 안쪽을 살짝 긁는 느낌으로 "ㅎ"을 낸다.',
      caution: '한국어 "ㅎ"보다 거칠고 목 안쪽에서 난다. f와 섞이지 않게 한다.',
      ex: ['hao3', 'he1'] },

    { id: 'j', group: 'palatal', ko: 'ㅈ', hard: true,
      how: '입을 옆으로 살짝 벌리고 혀를 납작하게 둔 채 "지"라고 한다.',
      caution: '영어 j(주)가 아니다. 그리고 zh와 달리 혀를 말지 않는다.',
      ex: ['ji1', 'jia1'] },
    { id: 'q', group: 'palatal', ko: 'ㅊ', hard: true,
      how: 'j와 같은 자리에서 "치"라고 하며 숨을 훅 내뱉는다.',
      caution: '영어 q(쿠)가 아니다. "ㅋ" 소리는 전혀 들어가지 않는다.',
      ex: ['qi4', 'qing3'] },
    { id: 'x', group: 'palatal', ko: 'ㅅ', hard: true,
      how: '입을 옆으로 벌리고 "시"처럼 얇은 바람 소리를 낸다.',
      caution: '영어 x(엑스)가 아니다. sh와 달리 혀를 말지 않는다.',
      ex: ['xi1', 'xue2'] },

    { id: 'zh', group: 'retroflex', ko: 'ㅈ', hard: true,
      how: '혀끝을 위로 말아 입천장 가운데에 대고 "즈"라고 한다. 입술은 살짝 앞으로.',
      caution: '한국인이 가장 많이 뭉개는 소리다. 혀를 말지 않으면 j와 똑같아진다.',
      ex: ['zhi1', 'zhe4', 'zhong1'] },
    { id: 'ch', group: 'retroflex', ko: 'ㅊ', hard: true,
      how: '혀를 말아 올린 채 "츠"라고 하며 숨을 훅 내뱉는다.',
      caution: 'zh와는 바람의 차이다. 혀를 마는 것은 똑같다.',
      ex: ['chi1', 'cha2'] },
    { id: 'sh', group: 'retroflex', ko: 'ㅅ', hard: true,
      how: '혀를 말아 올린 채 "스"라고 바람을 낸다.',
      caution: 'x(시)와 섞이지 않게 반드시 혀를 만다. 입술도 살짝 내민다.',
      ex: ['shi4', 'shu1'] },
    { id: 'r', group: 'retroflex', ko: 'ㄹ(r)', hard: true,
      how: 'sh와 같이 혀를 말아 올린 자리에서 목청을 울리며 "르"라고 한다.',
      caution: '한국어 ㄹ도 영어 r도 아니다. 日(rì)는 "리"가 아니라 "르"에 가깝다.',
      ex: ['ri4', 'ren2'] },

    { id: 'z', group: 'sibilant', ko: 'ㅉ', hard: true,
      how: '혀끝을 윗니 뒤에 딱 붙였다 떼며 "쯔"라고 한다. 바람은 거의 없다.',
      caution: 'zh와 달리 혀를 말지 않는다. 혀끝이 앞니에 닿아 있어야 한다.',
      ex: ['zi4', 'zai4'] },
    { id: 'c', group: 'sibilant', ko: 'ㅊ', hard: true,
      how: '같은 자리에서 "츠"라고 하며 숨을 훅 내뱉는다.',
      caution: '영어 c(크)가 아니다. z와는 바람의 차이뿐이다.',
      ex: ['ci4', 'cai4'] },
    { id: 's', group: 'sibilant', ko: 'ㅆ', hard: false,
      how: '혀끝을 윗니 뒤에 두고 "쓰"처럼 바람을 낸다.',
      caution: 'sh와 달리 혀를 말지 않는다.',
      ex: ['si4', 'san1'] },

    { id: 'y', group: 'semi', ko: 'ㅇ(이)', hard: false,
      how: '뒤에 오는 소리를 "야, 예, 유"처럼 이어 주는 역할만 한다.',
      caution: '따로 내는 자음이 아니다. i나 ü로 시작하는 음절의 표기용 글자다.',
      ex: ['yi1', 'ya1', 'yu3'] },
    { id: 'w', group: 'semi', ko: 'ㅇ(우)', hard: false,
      how: '입술을 동그랗게 모아 "와, 워"처럼 u 소리를 이어 준다.',
      caution: '따로 내는 자음이 아니다. u로 시작하는 음절의 표기용 글자다.',
      ex: ['wu3', 'wo3', 'wan4'] }
  ];

  /* ------------------------------------------------------------------ 운모 37 */
  C.finals = [
    /* 단운모 */
    { id: 'a',  group: 'simple', ko: '아', hard: false,
      how: '입을 크게 벌리고 "아".', caution: '', ex: ['ma1', 'ba4'] },
    { id: 'o',  group: 'simple', ko: '오', hard: false,
      how: '입술을 동그랗게 모아 "오". b·p·m·f 뒤에만 나온다.',
      caution: '실제로는 "우오"에 가깝게 들린다.', ex: ['bo1', 'po4'] },
    { id: 'e',  group: 'simple', ko: '어', hard: true,
      how: '입 모양은 "으" 그대로 두고 소리만 "어"를 낸다.',
      caution: '영어처럼 "에"로 읽으면 안 된다. "어"와 "으" 사이 소리다.', ex: ['he1', 'ge1'] },
    { id: 'i',  group: 'simple', ko: '이', hard: false,
      how: '입을 옆으로 벌리고 "이".',
      caution: 'zhi·chi·shi·ri·zi·ci·si의 i는 이 소리가 아니다(아래 -i 참고).', ex: ['yi1', 'ni3'] },
    { id: 'u',  group: 'simple', ko: '우', hard: false,
      how: '입술을 동그랗게 모아 앞으로 내밀고 "우".', caution: '', ex: ['wu3', 'shu1'] },
    { id: 'v',  group: 'simple', ko: '위', hard: true,
      how: '입술은 "우" 모양으로 오므린 채, 소리만 "이"를 낸다. ü(v)로 적는다.',
      caution: '한국어 "위"처럼 입술을 도중에 펴면 u가 된다. 끝까지 오므린 채로 둔다.',
      ex: ['nv3', 'lv4'] },

    /* 복운모 */
    { id: 'ai', group: 'compound', ko: '아이', hard: false,
      how: '"아"를 길게, "이"는 짧게 붙인다.', caution: '', ex: ['hai3', 'lai2'] },
    { id: 'ei', group: 'compound', ko: '에이', hard: false,
      how: '"에"에서 "이"로 가볍게 미끄러진다.', caution: '', ex: ['bei3', 'mei3'] },
    { id: 'ao', group: 'compound', ko: '아오', hard: false,
      how: '"아"에서 입술을 모으며 "오"로 간다.', caution: '', ex: ['hao3', 'mao1'] },
    { id: 'ou', group: 'compound', ko: '어우', hard: false,
      how: '"어"에서 입술을 모으며 "우"로 간다.',
      caution: '"오우"가 아니라 "어우"다.', ex: ['tou2', 'shou3'] },

    /* 비운모 */
    { id: 'an',  group: 'nasal', ko: '안', hard: false,
      how: '"아" 뒤에 혀끝을 윗잇몸에 붙여 받침 ㄴ.', caution: '', ex: ['san1', 'han4'] },
    { id: 'en',  group: 'nasal', ko: '언', hard: false,
      how: '"어" 뒤에 받침 ㄴ.', caution: '"엔"이 아니다.', ex: ['men2', 'hen3'] },
    { id: 'ang', group: 'nasal', ko: '앙', hard: true,
      how: '"아" 뒤에 입을 벌린 채 코로 울리는 받침 ㅇ.',
      caution: 'an과 헷갈리기 쉽다. 혀끝이 어디에도 닿지 않아야 ang이다.', ex: ['tang1', 'chang4'] },
    { id: 'eng', group: 'nasal', ko: '엉', hard: true,
      how: '"어" 뒤에 받침 ㅇ.', caution: 'en과의 차이는 혀끝이 닿느냐다.', ex: ['feng1', 'sheng1'] },
    { id: 'ong', group: 'nasal', ko: '웅', hard: false,
      how: '입술을 모아 "우"에 가깝게 내고 받침 ㅇ. 앞에 성모가 오면 둥·중처럼 적는다.',
      caution: '"옹"이 아니라 "웅"에 가깝다.', ex: ['dong1', 'zhong1'] },

    /* i 계열 */
    { id: 'ia',   group: 'i-', ko: '야', hard: false,
      how: '"이"에서 "아"로 빠르게 이어 "야".',
      caution: 'j·q 뒤에서는 한글로 자·차처럼 적는다(jia 자).', ex: ['jia1', 'xia4'] },
    { id: 'ie',   group: 'i-', ko: '예', hard: false,
      how: '"이"에서 "에"로 이어 "예". 여기서는 e가 "에" 소리다.',
      caution: 'e를 "어"로 읽으면 안 되는 자리다.', ex: ['xie4', 'jie3'] },
    { id: 'iao',  group: 'i-', ko: '야오', hard: false,
      how: '"이 + 아오"를 한 번에 이어 "야오".', caution: '', ex: ['xiao3', 'jiao4'] },
    { id: 'iu',   group: 'i-', ko: '유', hard: false,
      how: '원래 iou다. "이어우"를 빠르게 이어 "유"에 가깝게 낸다.',
      caution: '성조 부호는 u 위에 붙는다(liú). j·q 뒤에서는 주·추로 적는다.', ex: ['liu2', 'jiu3'] },
    { id: 'ian',  group: 'i-', ko: '옌', hard: true,
      how: '글자는 ian이지만 소리는 "이엔"에 가깝다.',
      caution: '"이안"으로 읽으면 안 된다. 한글로도 옌·톈·녠처럼 적는다.', ex: ['tian1', 'nian2'] },
    { id: 'in',   group: 'i-', ko: '인', hard: false,
      how: '"이" 뒤에 받침 ㄴ.', caution: '', ex: ['xin1', 'yin1'] },
    { id: 'iang', group: 'i-', ko: '양', hard: false,
      how: '"이 + 앙"을 이어 "양".', caution: '', ex: ['xiang3', 'liang3'] },
    { id: 'ing',  group: 'i-', ko: '잉', hard: false,
      how: '"이" 뒤에 받침 ㅇ.', caution: 'in과의 차이를 끝까지 지킨다.', ex: ['ming2', 'qing3'] },
    { id: 'iong', group: 'i-', ko: '융', hard: false,
      how: '"이 + 웅"을 이어 "융".', caution: '', ex: ['xiong2', 'yong4'] },

    /* u 계열 */
    { id: 'ua',   group: 'u-', ko: '와', hard: false,
      how: '"우"에서 "아"로 이어 "와".', caution: '', ex: ['hua1', 'gua1'] },
    { id: 'uo',   group: 'u-', ko: '워', hard: false,
      how: '"우"에서 "어"로 이어 "워".', caution: '"우오"가 아니라 "워"다.', ex: ['guo2', 'zuo4'] },
    { id: 'uai',  group: 'u-', ko: '와이', hard: false,
      how: '"우 + 아이"를 이어 "와이".', caution: '', ex: ['kuai4', 'guai1'] },
    { id: 'ui',   group: 'u-', ko: '우이', hard: false,
      how: '원래 uei다. "우에이"를 빠르게 이어 "웨이"처럼 낸다.',
      caution: '성조 부호는 i 위에 붙는다(guì). 한글로는 구이·두이·후이로 적는다.', ex: ['dui4', 'gui4'] },
    { id: 'uan',  group: 'u-', ko: '완', hard: false,
      how: '"우 + 안"을 이어 "완".', caution: '', ex: ['chuan2', 'guan1'] },
    { id: 'un',   group: 'u-', ko: '운', hard: false,
      how: '원래 uen이다. 성모 뒤에서는 "운"에 가깝게 들린다.',
      caution: '성모 없이 홀로 쓰면 wen(원)이 된다.', ex: ['chun1', 'kun4'] },
    { id: 'uang', group: 'u-', ko: '왕', hard: false,
      how: '"우 + 앙"을 이어 "왕".', caution: '', ex: ['huang2', 'guang1'] },
    { id: 'ueng', group: 'u-', ko: '웡', hard: false,
      how: '"우 + 엉"을 이어 "웡". weng 하나에만 쓰인다.', caution: '', ex: ['weng1'] },

    /* ü 계열 */
    { id: 've',  group: 'v-', ko: '웨', hard: true,
      how: '입술을 오므린 ü에서 "에"로 이어 준다.',
      caution: 'j·q·x·y 뒤에서는 점 없이 ue로 적지만 소리는 üe다(xué).', ex: ['xue2', 'yue4'] },
    { id: 'van', group: 'v-', ko: '위안', hard: true,
      how: 'ü에서 "엔"으로 이어 "위엔"에 가깝게 낸다.',
      caution: '한글로는 위안·쥐안으로 적지만 소리는 "위엔"에 가깝다.', ex: ['yuan2', 'quan2'] },
    { id: 'vn',  group: 'v-', ko: '윈', hard: false,
      how: 'ü 뒤에 받침 ㄴ.', caution: '', ex: ['yun2', 'jun1'] },

    /* 특수 */
    { id: 'er', group: 'special', ko: '얼', hard: false,
      how: '"어"를 내면서 혀끝을 위로 말아 올린다. 二·耳·儿이 이 소리다.',
      caution: '단어 끝에 붙는 儿化도 이 혀 동작이다.', ex: ['er2', 'er4'] },
    { id: '-i', group: 'special', ko: '으', hard: true,
      how: 'zhi·chi·shi·ri·zi·ci·si에서만 쓰는 소리. 앞 자음을 그대로 늘여 즈·츠·스·르·쯔·츠·쓰처럼 낸다.',
      caution: '"이"로 읽으면 안 된다. 한국인이 가장 많이 틀리는 자리다.', ex: ['zhi1', 'si4'] }
  ];

  /* --------------------------------------------------------------- 음절표 401개 */
  C.syllables = {};
  function add(map) { for (var k in map) { if (map.hasOwnProperty(k)) C.syllables[k] = map[k]; } }

  /* 성모 없음 (i:'') */
  add({
    a:   { i: '',  f: 'a',   ko: '아',   ex: { 1: '阿' } },
    ai:  { i: '',  f: 'ai',  ko: '아이', ex: { 1: '哀', 2: '癌', 3: '矮', 4: '爱' } },
    an:  { i: '',  f: 'an',  ko: '안',   ex: { 1: '安', 4: '岸' } },
    ang: { i: '',  f: 'ang', ko: '앙',   ex: { 2: '昂' } },
    ao:  { i: '',  f: 'ao',  ko: '아오', ex: { 1: '凹', 3: '袄', 4: '傲' } },
    e:   { i: '',  f: 'e',   ko: '어',   ex: { 2: '鹅', 4: '饿' } },
    ei:  { i: '',  f: 'ei',  ko: '에이', ex: {} },
    en:  { i: '',  f: 'en',  ko: '언',   ex: { 1: '恩' } },
    eng: { i: '',  f: 'eng', ko: '엉',   ex: {} },
    er:  { i: '',  f: 'er',  ko: '얼',   ex: { 2: '儿', 3: '耳', 4: '二' } },
    o:   { i: '',  f: 'o',   ko: '오',   ex: {} },
    ou:  { i: '',  f: 'ou',  ko: '어우', ex: { 1: '欧', 3: '偶' } }
  });

  /* y (i·ü로 시작하는 음절) */
  add({
    yi:   { i: 'y', f: 'i',    ko: '이',   ex: { 1: '衣', 2: '姨', 3: '椅', 4: '意' } },
    ya:   { i: 'y', f: 'ia',   ko: '야',   ex: { 1: '压', 2: '牙', 3: '哑', 4: '亚' } },
    ye:   { i: 'y', f: 'ie',   ko: '예',   ex: { 1: '椰', 2: '爷', 3: '也', 4: '夜' } },
    yao:  { i: 'y', f: 'iao',  ko: '야오', ex: { 1: '腰', 2: '摇', 3: '咬', 4: '药' } },
    you:  { i: 'y', f: 'iu',   ko: '유',   ex: { 1: '优', 2: '油', 3: '有', 4: '又' } },
    yan:  { i: 'y', f: 'ian',  ko: '옌',   ex: { 1: '烟', 2: '盐', 3: '眼', 4: '验' } },
    yin:  { i: 'y', f: 'in',   ko: '인',   ex: { 1: '音', 2: '银', 3: '引', 4: '印' } },
    yang: { i: 'y', f: 'iang', ko: '양',   ex: { 1: '央', 2: '羊', 3: '养', 4: '样' } },
    ying: { i: 'y', f: 'ing',  ko: '잉',   ex: { 1: '英', 2: '迎', 3: '影', 4: '硬' } },
    yong: { i: 'y', f: 'iong', ko: '융',   ex: { 1: '拥', 3: '永', 4: '用' } },
    yu:   { i: 'y', f: 'v',    ko: '위',   ex: { 2: '鱼', 3: '雨', 4: '玉' } },
    yue:  { i: 'y', f: 've',   ko: '웨',   ex: { 1: '约', 4: '月' } },
    yuan: { i: 'y', f: 'van',  ko: '위안', ex: { 1: '冤', 2: '元', 3: '远', 4: '愿' } },
    yun:  { i: 'y', f: 'vn',   ko: '윈',   ex: { 2: '云', 3: '允', 4: '运' } }
  });

  /* w (u로 시작하는 음절) */
  add({
    wu:   { i: 'w', f: 'u',    ko: '우',   ex: { 1: '屋', 2: '无', 3: '五', 4: '雾' } },
    wa:   { i: 'w', f: 'ua',   ko: '와',   ex: { 1: '挖', 2: '娃', 3: '瓦', 4: '袜' } },
    wo:   { i: 'w', f: 'uo',   ko: '워',   ex: { 1: '窝', 3: '我', 4: '卧' } },
    wai:  { i: 'w', f: 'uai',  ko: '와이', ex: { 1: '歪', 4: '外' } },
    wei:  { i: 'w', f: 'ui',   ko: '웨이', ex: { 1: '威', 2: '围', 3: '伟', 4: '胃' } },
    wan:  { i: 'w', f: 'uan',  ko: '완',   ex: { 1: '弯', 2: '完', 3: '晚', 4: '万' } },
    wen:  { i: 'w', f: 'un',   ko: '원',   ex: { 1: '温', 2: '文', 3: '稳', 4: '问' } },
    wang: { i: 'w', f: 'uang', ko: '왕',   ex: { 1: '汪', 2: '王', 3: '往', 4: '忘' } },
    weng: { i: 'w', f: 'ueng', ko: '웡',   ex: { 1: '翁' } }
  });

  /* b */
  add({
    ba:   { i: 'b', f: 'a',    ko: '바',   ex: { 1: '八', 2: '拔', 3: '把', 4: '爸', 5: '吧' } },
    bo:   { i: 'b', f: 'o',    ko: '보',   ex: { 1: '波', 2: '伯' } },
    bai:  { i: 'b', f: 'ai',   ko: '바이', ex: { 2: '白', 3: '百', 4: '拜' } },
    bei:  { i: 'b', f: 'ei',   ko: '베이', ex: { 1: '杯', 3: '北', 4: '被' } },
    bao:  { i: 'b', f: 'ao',   ko: '바오', ex: { 1: '包', 3: '饱', 4: '抱' } },
    ban:  { i: 'b', f: 'an',   ko: '반',   ex: { 1: '班', 3: '板', 4: '办' } },
    ben:  { i: 'b', f: 'en',   ko: '번',   ex: { 3: '本', 4: '笨' } },
    bang: { i: 'b', f: 'ang',  ko: '방',   ex: { 1: '帮', 3: '绑', 4: '棒' } },
    beng: { i: 'b', f: 'eng',  ko: '벙',   ex: { 1: '崩' } },
    bi:   { i: 'b', f: 'i',    ko: '비',   ex: { 1: '逼', 2: '鼻', 3: '笔', 4: '必' } },
    bie:  { i: 'b', f: 'ie',   ko: '볘',   ex: { 2: '别' } },
    biao: { i: 'b', f: 'iao',  ko: '뱌오', ex: { 1: '标', 3: '表' } },
    bian: { i: 'b', f: 'ian',  ko: '볜',   ex: { 1: '边', 3: '扁', 4: '变' } },
    bin:  { i: 'b', f: 'in',   ko: '빈',   ex: { 1: '宾' } },
    bing: { i: 'b', f: 'ing',  ko: '빙',   ex: { 1: '冰', 3: '饼', 4: '病' } },
    bu:   { i: 'b', f: 'u',    ko: '부',   ex: { 3: '补', 4: '布' } }
  });

  /* p */
  add({
    pa:   { i: 'p', f: 'a',    ko: '파',   ex: { 1: '趴', 2: '爬', 4: '怕' } },
    po:   { i: 'p', f: 'o',    ko: '포',   ex: { 1: '坡', 2: '婆', 4: '破' } },
    pai:  { i: 'p', f: 'ai',   ko: '파이', ex: { 1: '拍', 2: '排', 4: '派' } },
    pei:  { i: 'p', f: 'ei',   ko: '페이', ex: { 2: '赔', 4: '配' } },
    pao:  { i: 'p', f: 'ao',   ko: '파오', ex: { 1: '抛', 3: '跑', 4: '炮' } },
    pou:  { i: 'p', f: 'ou',   ko: '퍼우', ex: { 1: '剖' } },
    pan:  { i: 'p', f: 'an',   ko: '판',   ex: { 2: '盘', 4: '判' } },
    pen:  { i: 'p', f: 'en',   ko: '펀',   ex: { 1: '喷', 2: '盆' } },
    pang: { i: 'p', f: 'ang',  ko: '팡',   ex: { 2: '旁', 4: '胖' } },
    peng: { i: 'p', f: 'eng',  ko: '펑',   ex: { 1: '烹', 2: '朋', 4: '碰' } },
    pi:   { i: 'p', f: 'i',    ko: '피',   ex: { 1: '批', 2: '皮', 3: '匹', 4: '屁' } },
    pie:  { i: 'p', f: 'ie',   ko: '폐',   ex: { 3: '撇' } },
    piao: { i: 'p', f: 'iao',  ko: '퍄오', ex: { 1: '飘', 4: '票' } },
    pian: { i: 'p', f: 'ian',  ko: '폔',   ex: { 1: '偏', 4: '片' } },
    pin:  { i: 'p', f: 'in',   ko: '핀',   ex: { 1: '拼', 2: '贫', 3: '品' } },
    ping: { i: 'p', f: 'ing',  ko: '핑',   ex: { 2: '平' } },
    pu:   { i: 'p', f: 'u',    ko: '푸',   ex: { 1: '扑', 2: '葡', 3: '普' } }
  });

  /* m */
  add({
    ma:   { i: 'm', f: 'a',    ko: '마',   ex: { 1: '妈', 2: '麻', 3: '马', 4: '骂', 5: '吗' } },
    mo:   { i: 'm', f: 'o',    ko: '모',   ex: { 2: '摩', 4: '墨' } },
    me:   { i: 'm', f: 'e',    ko: '머',   ex: { 5: '么' } },
    mai:  { i: 'm', f: 'ai',   ko: '마이', ex: { 3: '买', 4: '卖' } },
    mei:  { i: 'm', f: 'ei',   ko: '메이', ex: { 2: '梅', 3: '美', 4: '妹' } },
    mao:  { i: 'm', f: 'ao',   ko: '마오', ex: { 1: '猫', 2: '毛', 4: '帽' } },
    mou:  { i: 'm', f: 'ou',   ko: '머우', ex: { 2: '谋' } },
    man:  { i: 'm', f: 'an',   ko: '만',   ex: { 2: '馒', 3: '满', 4: '慢' } },
    men:  { i: 'm', f: 'en',   ko: '먼',   ex: { 2: '门', 5: '们' } },
    mang: { i: 'm', f: 'ang',  ko: '망',   ex: { 2: '忙' } },
    meng: { i: 'm', f: 'eng',  ko: '멍',   ex: { 4: '梦' } },
    mi:   { i: 'm', f: 'i',    ko: '미',   ex: { 2: '迷', 3: '米', 4: '密' } },
    mie:  { i: 'm', f: 'ie',   ko: '몌',   ex: { 4: '灭' } },
    miao: { i: 'm', f: 'iao',  ko: '먀오', ex: { 2: '苗', 4: '妙' } },
    miu:  { i: 'm', f: 'iu',   ko: '뮤',   ex: { 4: '谬' } },
    mian: { i: 'm', f: 'ian',  ko: '몐',   ex: { 2: '棉', 3: '免', 4: '面' } },
    min:  { i: 'm', f: 'in',   ko: '민',   ex: { 2: '民' } },
    ming: { i: 'm', f: 'ing',  ko: '밍',   ex: { 2: '明', 4: '命' } },
    mu:   { i: 'm', f: 'u',    ko: '무',   ex: { 3: '母', 4: '木' } }
  });

  /* f */
  add({
    fa:   { i: 'f', f: 'a',    ko: '파',   ex: { 2: '罚', 3: '法' } },
    fo:   { i: 'f', f: 'o',    ko: '포',   ex: { 2: '佛' } },
    fei:  { i: 'f', f: 'ei',   ko: '페이', ex: { 1: '飞', 2: '肥', 4: '费' } },
    fou:  { i: 'f', f: 'ou',   ko: '퍼우', ex: { 3: '否' } },
    fan:  { i: 'f', f: 'an',   ko: '판',   ex: { 1: '翻', 2: '烦', 3: '反', 4: '饭' } },
    fen:  { i: 'f', f: 'en',   ko: '펀',   ex: { 2: '坟', 3: '粉', 4: '份' } },
    fang: { i: 'f', f: 'ang',  ko: '팡',   ex: { 1: '方', 2: '房', 3: '访', 4: '放' } },
    feng: { i: 'f', f: 'eng',  ko: '펑',   ex: { 1: '风', 2: '逢', 4: '凤' } },
    fu:   { i: 'f', f: 'u',    ko: '푸',   ex: { 1: '夫', 2: '服', 3: '府', 4: '父' } }
  });

  /* d */
  add({
    da:   { i: 'd', f: 'a',    ko: '다',   ex: { 2: '达', 3: '打', 4: '大' } },
    de:   { i: 'd', f: 'e',    ko: '더',   ex: { 2: '德', 5: '的' } },
    dai:  { i: 'd', f: 'ai',   ko: '다이', ex: { 1: '呆', 4: '带' } },
    dei:  { i: 'd', f: 'ei',   ko: '데이', ex: {} },
    dao:  { i: 'd', f: 'ao',   ko: '다오', ex: { 1: '刀', 3: '岛', 4: '到' } },
    dou:  { i: 'd', f: 'ou',   ko: '더우', ex: { 3: '抖', 4: '豆' } },
    dan:  { i: 'd', f: 'an',   ko: '단',   ex: { 1: '丹', 3: '胆', 4: '蛋' } },
    dang: { i: 'd', f: 'ang',  ko: '당',   ex: { 3: '党' } },
    deng: { i: 'd', f: 'eng',  ko: '덩',   ex: { 1: '灯', 3: '等' } },
    di:   { i: 'd', f: 'i',    ko: '디',   ex: { 1: '低', 2: '敌', 3: '底', 4: '第' } },
    die:  { i: 'd', f: 'ie',   ko: '뎨',   ex: { 1: '爹', 2: '叠' } },
    diao: { i: 'd', f: 'iao',  ko: '댜오', ex: { 1: '雕', 4: '掉' } },
    diu:  { i: 'd', f: 'iu',   ko: '듀',   ex: { 1: '丢' } },
    dian: { i: 'd', f: 'ian',  ko: '뎬',   ex: { 3: '点', 4: '电' } },
    ding: { i: 'd', f: 'ing',  ko: '딩',   ex: { 1: '丁', 3: '顶', 4: '定' } },
    dong: { i: 'd', f: 'ong',  ko: '둥',   ex: { 1: '东', 3: '懂', 4: '动' } },
    du:   { i: 'd', f: 'u',    ko: '두',   ex: { 2: '读', 3: '堵', 4: '度' } },
    duo:  { i: 'd', f: 'uo',   ko: '둬',   ex: { 1: '多', 3: '朵' } },
    dui:  { i: 'd', f: 'ui',   ko: '두이', ex: { 1: '堆', 4: '对' } },
    duan: { i: 'd', f: 'uan',  ko: '돤',   ex: { 1: '端', 3: '短', 4: '断' } },
    dun:  { i: 'd', f: 'un',   ko: '둔',   ex: { 1: '吨', 4: '顿' } }
  });

  /* t */
  add({
    ta:   { i: 't', f: 'a',    ko: '타',   ex: { 1: '他', 3: '塔', 4: '踏' } },
    te:   { i: 't', f: 'e',    ko: '터',   ex: { 4: '特' } },
    tai:  { i: 't', f: 'ai',   ko: '타이', ex: { 2: '台', 4: '太' } },
    tao:  { i: 't', f: 'ao',   ko: '타오', ex: { 2: '桃', 3: '讨', 4: '套' } },
    tou:  { i: 't', f: 'ou',   ko: '터우', ex: { 1: '偷', 2: '头' } },
    tan:  { i: 't', f: 'an',   ko: '탄',   ex: { 2: '谈', 3: '毯', 4: '叹' } },
    tang: { i: 't', f: 'ang',  ko: '탕',   ex: { 1: '汤', 2: '糖', 3: '躺', 4: '烫' } },
    teng: { i: 't', f: 'eng',  ko: '텅',   ex: { 2: '疼' } },
    ti:   { i: 't', f: 'i',    ko: '티',   ex: { 1: '踢', 2: '提', 3: '体', 4: '替' } },
    tie:  { i: 't', f: 'ie',   ko: '톄',   ex: { 1: '贴', 3: '铁' } },
    tiao: { i: 't', f: 'iao',  ko: '탸오', ex: { 2: '条', 4: '跳' } },
    tian: { i: 't', f: 'ian',  ko: '톈',   ex: { 1: '天', 2: '甜', 3: '舔' } },
    ting: { i: 't', f: 'ing',  ko: '팅',   ex: { 1: '听', 2: '停', 3: '挺' } },
    tong: { i: 't', f: 'ong',  ko: '퉁',   ex: { 1: '通', 2: '同', 3: '桶', 4: '痛' } },
    tu:   { i: 't', f: 'u',    ko: '투',   ex: { 1: '突', 2: '图', 3: '土', 4: '兔' } },
    tuo:  { i: 't', f: 'uo',   ko: '퉈',   ex: { 1: '拖', 3: '妥' } },
    tui:  { i: 't', f: 'ui',   ko: '투이', ex: { 1: '推', 3: '腿', 4: '退' } },
    tuan: { i: 't', f: 'uan',  ko: '퇀',   ex: { 2: '团' } },
    tun:  { i: 't', f: 'un',   ko: '툰',   ex: { 1: '吞' } }
  });

  /* n */
  add({
    na:    { i: 'n', f: 'a',    ko: '나',   ex: { 2: '拿', 3: '哪', 4: '那' } },
    ne:    { i: 'n', f: 'e',    ko: '너',   ex: { 5: '呢' } },
    nai:   { i: 'n', f: 'ai',   ko: '나이', ex: { 3: '奶', 4: '耐' } },
    nei:   { i: 'n', f: 'ei',   ko: '네이', ex: { 4: '内' } },
    nao:   { i: 'n', f: 'ao',   ko: '나오', ex: { 3: '脑', 4: '闹' } },
    nan:   { i: 'n', f: 'an',   ko: '난',   ex: { 2: '男' } },
    nen:   { i: 'n', f: 'en',   ko: '넌',   ex: { 4: '嫩' } },
    nang:  { i: 'n', f: 'ang',  ko: '낭',   ex: {} },
    neng:  { i: 'n', f: 'eng',  ko: '넝',   ex: { 2: '能' } },
    ni:    { i: 'n', f: 'i',    ko: '니',   ex: { 2: '泥', 3: '你' } },
    nie:   { i: 'n', f: 'ie',   ko: '녜',   ex: { 1: '捏' } },
    niao:  { i: 'n', f: 'iao',  ko: '냐오', ex: { 3: '鸟' } },
    niu:   { i: 'n', f: 'iu',   ko: '뉴',   ex: { 2: '牛' } },
    nian:  { i: 'n', f: 'ian',  ko: '녠',   ex: { 2: '年', 4: '念' } },
    nin:   { i: 'n', f: 'in',   ko: '닌',   ex: { 2: '您' } },
    niang: { i: 'n', f: 'iang', ko: '냥',   ex: { 2: '娘' } },
    ning:  { i: 'n', f: 'ing',  ko: '닝',   ex: { 2: '柠' } },
    nong:  { i: 'n', f: 'ong',  ko: '눙',   ex: { 2: '农' } },
    nu:    { i: 'n', f: 'u',    ko: '누',   ex: { 3: '努', 4: '怒' } },
    nuo:   { i: 'n', f: 'uo',   ko: '눠',   ex: { 4: '诺' } },
    nuan:  { i: 'n', f: 'uan',  ko: '놘',   ex: { 3: '暖' } },
    nv:    { i: 'n', f: 'v',    ko: '뉘',   ex: { 3: '女' } },
    nve:   { i: 'n', f: 've',   ko: '눼',   ex: { 4: '虐' } }
  });

  /* l */
  add({
    la:    { i: 'l', f: 'a',    ko: '라',   ex: { 1: '拉', 4: '辣', 5: '啦' } },
    le:    { i: 'l', f: 'e',    ko: '러',   ex: {} },
    lai:   { i: 'l', f: 'ai',   ko: '라이', ex: { 2: '来' } },
    lei:   { i: 'l', f: 'ei',   ko: '레이', ex: { 2: '雷' } },
    lao:   { i: 'l', f: 'ao',   ko: '라오', ex: { 2: '劳', 3: '老' } },
    lou:   { i: 'l', f: 'ou',   ko: '러우', ex: { 2: '楼' } },
    lan:   { i: 'l', f: 'an',   ko: '란',   ex: { 2: '蓝', 3: '懒', 4: '烂' } },
    lang:  { i: 'l', f: 'ang',  ko: '랑',   ex: { 2: '狼', 4: '浪' } },
    leng:  { i: 'l', f: 'eng',  ko: '렁',   ex: { 3: '冷' } },
    li:    { i: 'l', f: 'i',    ko: '리',   ex: { 2: '离', 3: '理', 4: '力' } },
    lia:   { i: 'l', f: 'ia',   ko: '랴',   ex: { 3: '俩' } },
    lie:   { i: 'l', f: 'ie',   ko: '례',   ex: { 4: '列' } },
    liao:  { i: 'l', f: 'iao',  ko: '랴오', ex: { 2: '聊' } },
    liu:   { i: 'l', f: 'iu',   ko: '류',   ex: { 2: '流', 4: '六' } },
    lian:  { i: 'l', f: 'ian',  ko: '롄',   ex: { 2: '连', 3: '脸', 4: '练' } },
    lin:   { i: 'l', f: 'in',   ko: '린',   ex: { 2: '林' } },
    liang: { i: 'l', f: 'iang', ko: '량',   ex: { 2: '凉', 3: '两', 4: '亮' } },
    ling:  { i: 'l', f: 'ing',  ko: '링',   ex: { 2: '零', 3: '领', 4: '另' } },
    long:  { i: 'l', f: 'ong',  ko: '룽',   ex: { 2: '龙' } },
    lu:    { i: 'l', f: 'u',    ko: '루',   ex: { 4: '路' } },
    luo:   { i: 'l', f: 'uo',   ko: '뤄',   ex: { 2: '罗' } },
    luan:  { i: 'l', f: 'uan',  ko: '롼',   ex: { 4: '乱' } },
    lun:   { i: 'l', f: 'un',   ko: '룬',   ex: { 2: '轮' } },
    lv:    { i: 'l', f: 'v',    ko: '뤼',   ex: { 3: '旅', 4: '绿' } },
    lve:   { i: 'l', f: 've',   ko: '뤠',   ex: { 4: '略' } }
  });

  /* g */
  add({
    ga:    { i: 'g', f: 'a',    ko: '가',   ex: {} },
    ge:    { i: 'g', f: 'e',    ko: '거',   ex: { 1: '哥', 2: '格', 4: '个' } },
    gai:   { i: 'g', f: 'ai',   ko: '가이', ex: { 1: '该', 3: '改', 4: '盖' } },
    gei:   { i: 'g', f: 'ei',   ko: '게이', ex: {} },
    gao:   { i: 'g', f: 'ao',   ko: '가오', ex: { 1: '高', 3: '搞', 4: '告' } },
    gou:   { i: 'g', f: 'ou',   ko: '거우', ex: { 3: '狗', 4: '够' } },
    gan:   { i: 'g', f: 'an',   ko: '간',   ex: { 1: '甘', 3: '感' } },
    gen:   { i: 'g', f: 'en',   ko: '건',   ex: { 1: '根' } },
    gang:  { i: 'g', f: 'ang',  ko: '강',   ex: { 1: '刚', 3: '港' } },
    geng:  { i: 'g', f: 'eng',  ko: '겅',   ex: { 1: '耕' } },
    gong:  { i: 'g', f: 'ong',  ko: '궁',   ex: { 1: '工', 4: '共' } },
    gu:    { i: 'g', f: 'u',    ko: '구',   ex: { 1: '姑', 3: '古', 4: '故' } },
    gua:   { i: 'g', f: 'ua',   ko: '과',   ex: { 1: '瓜', 4: '挂' } },
    guo:   { i: 'g', f: 'uo',   ko: '궈',   ex: { 2: '国', 3: '果' } },
    guai:  { i: 'g', f: 'uai',  ko: '과이', ex: { 1: '乖', 4: '怪' } },
    gui:   { i: 'g', f: 'ui',   ko: '구이', ex: { 1: '归', 3: '鬼', 4: '贵' } },
    guan:  { i: 'g', f: 'uan',  ko: '관',   ex: { 1: '关', 3: '管', 4: '惯' } },
    gun:   { i: 'g', f: 'un',   ko: '군',   ex: { 3: '滚' } },
    guang: { i: 'g', f: 'uang', ko: '광',   ex: { 1: '光', 3: '广' } }
  });

  /* k */
  add({
    ka:    { i: 'k', f: 'a',    ko: '카',   ex: { 1: '咖' } },
    ke:    { i: 'k', f: 'e',    ko: '커',   ex: { 1: '科', 3: '渴', 4: '课' } },
    kai:   { i: 'k', f: 'ai',   ko: '카이', ex: { 1: '开' } },
    kao:   { i: 'k', f: 'ao',   ko: '카오', ex: { 3: '烤', 4: '靠' } },
    kou:   { i: 'k', f: 'ou',   ko: '커우', ex: { 3: '口' } },
    kan:   { i: 'k', f: 'an',   ko: '칸',   ex: { 3: '砍' } },
    ken:   { i: 'k', f: 'en',   ko: '컨',   ex: { 3: '肯' } },
    kang:  { i: 'k', f: 'ang',  ko: '캉',   ex: { 1: '康', 4: '抗' } },
    keng:  { i: 'k', f: 'eng',  ko: '컹',   ex: { 1: '坑' } },
    kong:  { i: 'k', f: 'ong',  ko: '쿵',   ex: { 3: '恐' } },
    ku:    { i: 'k', f: 'u',    ko: '쿠',   ex: { 1: '哭', 3: '苦', 4: '裤' } },
    kua:   { i: 'k', f: 'ua',   ko: '콰',   ex: { 1: '夸' } },
    kuo:   { i: 'k', f: 'uo',   ko: '쿼',   ex: { 4: '阔' } },
    kuai:  { i: 'k', f: 'uai',  ko: '콰이', ex: { 4: '快' } },
    kui:   { i: 'k', f: 'ui',   ko: '쿠이', ex: { 1: '亏' } },
    kuan:  { i: 'k', f: 'uan',  ko: '콴',   ex: { 1: '宽' } },
    kun:   { i: 'k', f: 'un',   ko: '쿤',   ex: { 4: '困' } },
    kuang: { i: 'k', f: 'uang', ko: '쾅',   ex: { 4: '况' } }
  });

  /* h */
  add({
    ha:    { i: 'h', f: 'a',    ko: '하',   ex: { 1: '哈' } },
    he:    { i: 'h', f: 'e',    ko: '허',   ex: { 1: '喝', 2: '河', 4: '贺' } },
    hai:   { i: 'h', f: 'ai',   ko: '하이', ex: { 2: '孩', 3: '海', 4: '害' } },
    hei:   { i: 'h', f: 'ei',   ko: '헤이', ex: { 1: '黑' } },
    hao:   { i: 'h', f: 'ao',   ko: '하오', ex: { 2: '豪', 3: '好' } },
    hou:   { i: 'h', f: 'ou',   ko: '허우', ex: { 2: '猴', 4: '后' } },
    han:   { i: 'h', f: 'an',   ko: '한',   ex: { 2: '寒', 4: '汉' } },
    hen:   { i: 'h', f: 'en',   ko: '헌',   ex: { 3: '很', 4: '恨' } },
    hang:  { i: 'h', f: 'ang',  ko: '항',   ex: { 2: '航' } },
    heng:  { i: 'h', f: 'eng',  ko: '헝',   ex: { 2: '恒' } },
    hong:  { i: 'h', f: 'ong',  ko: '훙',   ex: { 2: '红' } },
    hu:    { i: 'h', f: 'u',    ko: '후',   ex: { 1: '呼', 2: '湖', 4: '户' } },
    hua:   { i: 'h', f: 'ua',   ko: '화',   ex: { 1: '花', 2: '滑', 4: '画' } },
    huo:   { i: 'h', f: 'uo',   ko: '훠',   ex: { 2: '活', 3: '火', 4: '货' } },
    huai:  { i: 'h', f: 'uai',  ko: '화이', ex: { 2: '怀', 4: '坏' } },
    hui:   { i: 'h', f: 'ui',   ko: '후이', ex: { 1: '灰', 2: '回', 3: '毁', 4: '会' } },
    huan:  { i: 'h', f: 'uan',  ko: '환',   ex: { 1: '欢', 2: '环', 4: '换' } },
    hun:   { i: 'h', f: 'un',   ko: '훈',   ex: { 1: '婚', 2: '魂' } },
    huang: { i: 'h', f: 'uang', ko: '황',   ex: { 2: '黄' } }
  });

  /* j — 국립국어원 제7절 제2항으로 ㅑ·ㅕ·ㅛ·ㅠ·ㅖ가 ㅏ·ㅓ·ㅗ·ㅜ·ㅔ로 단순해진다 */
  add({
    ji:    { i: 'j', f: 'i',    ko: '지',   ex: { 1: '机', 2: '急', 3: '己', 4: '记' } },
    jia:   { i: 'j', f: 'ia',   ko: '자',   ex: { 1: '家', 4: '嫁' } },
    jie:   { i: 'j', f: 'ie',   ko: '제',   ex: { 1: '街', 2: '节', 3: '姐', 4: '界' } },
    jiao:  { i: 'j', f: 'iao',  ko: '자오', ex: { 1: '交', 3: '脚', 4: '叫' } },
    jiu:   { i: 'j', f: 'iu',   ko: '주',   ex: { 3: '九', 4: '旧' } },
    jian:  { i: 'j', f: 'ian',  ko: '젠',   ex: { 1: '尖', 3: '减', 4: '件' } },
    jin:   { i: 'j', f: 'in',   ko: '진',   ex: { 1: '今', 3: '紧', 4: '近' } },
    jiang: { i: 'j', f: 'iang', ko: '장',   ex: { 1: '江', 3: '讲', 4: '酱' } },
    jing:  { i: 'j', f: 'ing',  ko: '징',   ex: { 1: '京', 3: '井', 4: '静' } },
    jiong: { i: 'j', f: 'iong', ko: '중',   ex: { 3: '窘' } },
    ju:    { i: 'j', f: 'v',    ko: '쥐',   ex: { 1: '居', 2: '局', 3: '举', 4: '句' } },
    jue:   { i: 'j', f: 've',   ko: '줴',   ex: { 2: '决' } },
    juan:  { i: 'j', f: 'van',  ko: '쥐안', ex: { 1: '捐' } },
    jun:   { i: 'j', f: 'vn',   ko: '쥔',   ex: { 1: '军' } }
  });

  /* q */
  add({
    qi:    { i: 'q', f: 'i',    ko: '치',   ex: { 1: '七', 2: '齐', 3: '起', 4: '气' } },
    qia:   { i: 'q', f: 'ia',   ko: '차',   ex: {} },
    qie:   { i: 'q', f: 'ie',   ko: '체',   ex: { 2: '茄' } },
    qiao:  { i: 'q', f: 'iao',  ko: '차오', ex: { 1: '敲', 2: '桥', 3: '巧' } },
    qiu:   { i: 'q', f: 'iu',   ko: '추',   ex: { 1: '秋', 2: '球' } },
    qian:  { i: 'q', f: 'ian',  ko: '첸',   ex: { 1: '千', 2: '钱', 3: '浅', 4: '欠' } },
    qin:   { i: 'q', f: 'in',   ko: '친',   ex: { 1: '亲', 2: '琴' } },
    qiang: { i: 'q', f: 'iang', ko: '창',   ex: { 1: '枪', 2: '墙' } },
    qing:  { i: 'q', f: 'ing',  ko: '칭',   ex: { 1: '青', 2: '情', 3: '请', 4: '庆' } },
    qiong: { i: 'q', f: 'iong', ko: '충',   ex: { 2: '穷' } },
    qu:    { i: 'q', f: 'v',    ko: '취',   ex: { 1: '区', 3: '取', 4: '去' } },
    que:   { i: 'q', f: 've',   ko: '췌',   ex: { 1: '缺', 4: '确' } },
    quan:  { i: 'q', f: 'van',  ko: '취안', ex: { 2: '全', 4: '劝' } },
    qun:   { i: 'q', f: 'vn',   ko: '췬',   ex: { 2: '群' } }
  });

  /* x — 제2항에 해당하지 않으므로 ㅑ·ㅕ·ㅛ·ㅠ를 그대로 쓴다 */
  add({
    xi:    { i: 'x', f: 'i',    ko: '시',   ex: { 1: '西', 2: '习', 3: '洗', 4: '细' } },
    xia:   { i: 'x', f: 'ia',   ko: '샤',   ex: { 1: '虾', 4: '下' } },
    xie:   { i: 'x', f: 'ie',   ko: '셰',   ex: { 1: '些', 2: '鞋', 3: '写', 4: '谢' } },
    xiao:  { i: 'x', f: 'iao',  ko: '샤오', ex: { 1: '消', 3: '小', 4: '笑' } },
    xiu:   { i: 'x', f: 'iu',   ko: '슈',   ex: { 1: '休', 4: '秀' } },
    xian:  { i: 'x', f: 'ian',  ko: '셴',   ex: { 1: '先', 2: '咸', 3: '显', 4: '现' } },
    xin:   { i: 'x', f: 'in',   ko: '신',   ex: { 1: '心', 4: '信' } },
    xiang: { i: 'x', f: 'iang', ko: '샹',   ex: { 1: '香', 3: '想', 4: '向' } },
    xing:  { i: 'x', f: 'ing',  ko: '싱',   ex: { 1: '星', 3: '醒', 4: '姓' } },
    xiong: { i: 'x', f: 'iong', ko: '슝',   ex: { 1: '兄', 2: '熊' } },
    xu:    { i: 'x', f: 'v',    ko: '쉬',   ex: { 1: '需', 3: '许', 4: '续' } },
    xue:   { i: 'x', f: 've',   ko: '쉐',   ex: { 2: '学', 3: '雪' } },
    xuan:  { i: 'x', f: 'van',  ko: '쉬안', ex: { 1: '宣', 3: '选' } },
    xun:   { i: 'x', f: 'vn',   ko: '쉰',   ex: { 2: '寻', 4: '训' } }
  });

  /* zh */
  add({
    zha:    { i: 'zh', f: 'a',    ko: '자',   ex: { 1: '渣', 3: '眨' } },
    zhe:    { i: 'zh', f: 'e',    ko: '저',   ex: { 3: '者', 4: '这' } },
    zhi:    { i: 'zh', f: '-i',   ko: '즈',   ex: { 1: '知', 2: '直', 3: '纸', 4: '制' } },
    zhai:   { i: 'zh', f: 'ai',   ko: '자이', ex: { 1: '摘', 2: '宅', 4: '债' } },
    zhao:   { i: 'zh', f: 'ao',   ko: '자오', ex: { 1: '招', 3: '找', 4: '照' } },
    zhou:   { i: 'zh', f: 'ou',   ko: '저우', ex: { 1: '周', 4: '皱' } },
    zhan:   { i: 'zh', f: 'an',   ko: '잔',   ex: { 1: '沾', 3: '展', 4: '站' } },
    zhen:   { i: 'zh', f: 'en',   ko: '전',   ex: { 1: '针', 3: '枕', 4: '阵' } },
    zhang:  { i: 'zh', f: 'ang',  ko: '장',   ex: { 1: '张', 3: '掌', 4: '丈' } },
    zheng:  { i: 'zh', f: 'eng',  ko: '정',   ex: { 1: '蒸', 3: '整', 4: '证' } },
    zhong:  { i: 'zh', f: 'ong',  ko: '중',   ex: { 1: '钟', 4: '众' } },
    zhu:    { i: 'zh', f: 'u',    ko: '주',   ex: { 1: '猪', 2: '竹', 3: '主', 4: '住' } },
    zhua:   { i: 'zh', f: 'ua',   ko: '좌',   ex: { 1: '抓' } },
    zhuo:   { i: 'zh', f: 'uo',   ko: '줘',   ex: { 1: '桌' } },
    zhuai:  { i: 'zh', f: 'uai',  ko: '좌이', ex: {} },
    zhui:   { i: 'zh', f: 'ui',   ko: '주이', ex: { 1: '追' } },
    zhuan:  { i: 'zh', f: 'uan',  ko: '좐',   ex: { 1: '砖', 4: '赚' } },
    zhun:   { i: 'zh', f: 'un',   ko: '준',   ex: { 3: '准' } },
    zhuang: { i: 'zh', f: 'uang', ko: '좡',   ex: { 1: '装', 4: '壮' } }
  });

  /* ch */
  add({
    cha:    { i: 'ch', f: 'a',    ko: '차',   ex: { 1: '插', 2: '茶' } },
    che:    { i: 'ch', f: 'e',    ko: '처',   ex: { 1: '车' } },
    chi:    { i: 'ch', f: '-i',   ko: '츠',   ex: { 1: '吃', 2: '池', 3: '尺', 4: '翅' } },
    chai:   { i: 'ch', f: 'ai',   ko: '차이', ex: { 1: '拆' } },
    chao:   { i: 'ch', f: 'ao',   ko: '차오', ex: { 1: '超', 3: '炒' } },
    chou:   { i: 'ch', f: 'ou',   ko: '처우', ex: { 2: '愁', 3: '丑', 4: '臭' } },
    chan:   { i: 'ch', f: 'an',   ko: '찬',   ex: { 3: '产' } },
    chen:   { i: 'ch', f: 'en',   ko: '천',   ex: { 2: '沉', 4: '趁' } },
    chang:  { i: 'ch', f: 'ang',  ko: '창',   ex: { 2: '尝', 3: '厂', 4: '唱' } },
    cheng:  { i: 'ch', f: 'eng',  ko: '청',   ex: { 2: '成', 4: '秤' } },
    chong:  { i: 'ch', f: 'ong',  ko: '충',   ex: { 2: '虫' } },
    chu:    { i: 'ch', f: 'u',    ko: '추',   ex: { 1: '出', 2: '厨' } },
    chuo:   { i: 'ch', f: 'uo',   ko: '춰',   ex: {} },
    chuai:  { i: 'ch', f: 'uai',  ko: '촤이', ex: {} },
    chui:   { i: 'ch', f: 'ui',   ko: '추이', ex: { 1: '吹' } },
    chuan:  { i: 'ch', f: 'uan',  ko: '촨',   ex: { 1: '穿', 2: '船' } },
    chun:   { i: 'ch', f: 'un',   ko: '춘',   ex: { 1: '春', 2: '纯' } },
    chuang: { i: 'ch', f: 'uang', ko: '촹',   ex: { 1: '窗', 2: '床' } }
  });

  /* sh */
  add({
    sha:    { i: 'sh', f: 'a',    ko: '사',   ex: { 1: '沙', 3: '傻' } },
    she:    { i: 'sh', f: 'e',    ko: '서',   ex: { 2: '蛇', 4: '社' } },
    shi:    { i: 'sh', f: '-i',   ko: '스',   ex: { 1: '湿', 2: '十', 3: '使', 4: '是' } },
    shai:   { i: 'sh', f: 'ai',   ko: '사이', ex: { 4: '晒' } },
    shei:   { i: 'sh', f: 'ei',   ko: '세이', ex: {} },
    shao:   { i: 'sh', f: 'ao',   ko: '사오', ex: { 1: '烧' } },
    shou:   { i: 'sh', f: 'ou',   ko: '서우', ex: { 1: '收', 3: '手', 4: '瘦' } },
    shan:   { i: 'sh', f: 'an',   ko: '산',   ex: { 1: '山' } },
    shen:   { i: 'sh', f: 'en',   ko: '선',   ex: { 1: '深', 2: '神', 3: '审' } },
    shang:  { i: 'sh', f: 'ang',  ko: '상',   ex: { 1: '商', 4: '上' } },
    sheng:  { i: 'sh', f: 'eng',  ko: '성',   ex: { 1: '声', 4: '剩' } },
    shu:    { i: 'sh', f: 'u',    ko: '수',   ex: { 1: '书', 3: '鼠', 4: '树' } },
    shua:   { i: 'sh', f: 'ua',   ko: '솨',   ex: { 1: '刷' } },
    shuo:   { i: 'sh', f: 'uo',   ko: '숴',   ex: { 1: '说' } },
    shuai:  { i: 'sh', f: 'uai',  ko: '솨이', ex: { 4: '帅' } },
    shui:   { i: 'sh', f: 'ui',   ko: '수이', ex: { 3: '水', 4: '睡' } },
    shuan:  { i: 'sh', f: 'uan',  ko: '솬',   ex: {} },
    shun:   { i: 'sh', f: 'un',   ko: '순',   ex: { 4: '顺' } },
    shuang: { i: 'sh', f: 'uang', ko: '솽',   ex: { 1: '双' } }
  });

  /* r */
  add({
    ran:  { i: 'r', f: 'an',  ko: '란',   ex: { 2: '然', 3: '染' } },
    rang: { i: 'r', f: 'ang', ko: '랑',   ex: { 4: '让' } },
    rao:  { i: 'r', f: 'ao',  ko: '라오', ex: { 4: '绕' } },
    re:   { i: 'r', f: 'e',   ko: '러',   ex: { 4: '热' } },
    ren:  { i: 'r', f: 'en',  ko: '런',   ex: { 2: '人', 3: '忍', 4: '认' } },
    reng: { i: 'r', f: 'eng', ko: '렁',   ex: { 1: '扔' } },
    ri:   { i: 'r', f: '-i',  ko: '르',   ex: { 4: '日' } },
    rong: { i: 'r', f: 'ong', ko: '룽',   ex: { 2: '容' } },
    rou:  { i: 'r', f: 'ou',  ko: '러우', ex: { 4: '肉' } },
    ru:   { i: 'r', f: 'u',   ko: '루',   ex: { 2: '如', 4: '入' } },
    ruan: { i: 'r', f: 'uan', ko: '롼',   ex: { 3: '软' } },
    rui:  { i: 'r', f: 'ui',  ko: '루이', ex: { 4: '锐' } },
    run:  { i: 'r', f: 'un',  ko: '룬',   ex: { 4: '润' } },
    ruo:  { i: 'r', f: 'uo',  ko: '뤄',   ex: { 4: '弱' } }
  });

  /* z */
  add({
    za:   { i: 'z', f: 'a',   ko: '짜',   ex: { 2: '杂' } },
    ze:   { i: 'z', f: 'e',   ko: '쩌',   ex: { 2: '责' } },
    zi:   { i: 'z', f: '-i',  ko: '쯔',   ex: { 1: '资', 3: '紫', 4: '字' } },
    zai:  { i: 'z', f: 'ai',  ko: '짜이', ex: { 1: '栽', 4: '在' } },
    zei:  { i: 'z', f: 'ei',  ko: '쩨이', ex: { 2: '贼' } },
    zao:  { i: 'z', f: 'ao',  ko: '짜오', ex: { 1: '糟', 3: '早', 4: '造' } },
    zou:  { i: 'z', f: 'ou',  ko: '쩌우', ex: { 3: '走' } },
    zan:  { i: 'z', f: 'an',  ko: '짠',   ex: { 4: '赞' } },
    zen:  { i: 'z', f: 'en',  ko: '쩐',   ex: { 3: '怎' } },
    zang: { i: 'z', f: 'ang', ko: '짱',   ex: {} },
    zeng: { i: 'z', f: 'eng', ko: '쩡',   ex: { 1: '增' } },
    zong: { i: 'z', f: 'ong', ko: '쭝',   ex: { 1: '宗', 3: '总' } },
    zu:   { i: 'z', f: 'u',   ko: '쭈',   ex: { 1: '租', 2: '足', 3: '祖' } },
    zuo:  { i: 'z', f: 'uo',  ko: '쭤',   ex: { 3: '左', 4: '坐' } },
    zui:  { i: 'z', f: 'ui',  ko: '쭈이', ex: { 3: '嘴', 4: '最' } },
    zuan: { i: 'z', f: 'uan', ko: '쫜',   ex: {} },
    zun:  { i: 'z', f: 'un',  ko: '쭌',   ex: { 1: '尊' } }
  });

  /* c */
  add({
    ca:   { i: 'c', f: 'a',   ko: '차',   ex: { 1: '擦' } },
    ce:   { i: 'c', f: 'e',   ko: '처',   ex: { 4: '测' } },
    ci:   { i: 'c', f: '-i',  ko: '츠',   ex: { 2: '词', 3: '此', 4: '次' } },
    cai:  { i: 'c', f: 'ai',  ko: '차이', ex: { 1: '猜', 2: '才', 3: '彩', 4: '菜' } },
    cao:  { i: 'c', f: 'ao',  ko: '차오', ex: { 1: '操', 3: '草' } },
    cou:  { i: 'c', f: 'ou',  ko: '처우', ex: { 4: '凑' } },
    can:  { i: 'c', f: 'an',  ko: '찬',   ex: { 1: '餐' } },
    cen:  { i: 'c', f: 'en',  ko: '천',   ex: {} },
    cang: { i: 'c', f: 'ang', ko: '창',   ex: { 1: '仓' } },
    ceng: { i: 'c', f: 'eng', ko: '청',   ex: { 2: '层' } },
    cong: { i: 'c', f: 'ong', ko: '충',   ex: { 1: '聪', 2: '从' } },
    cu:   { i: 'c', f: 'u',   ko: '추',   ex: { 1: '粗', 4: '醋' } },
    cuo:  { i: 'c', f: 'uo',  ko: '춰',   ex: { 4: '错' } },
    cui:  { i: 'c', f: 'ui',  ko: '추이', ex: { 1: '催', 4: '脆' } },
    cuan: { i: 'c', f: 'uan', ko: '촨',   ex: {} },
    cun:  { i: 'c', f: 'un',  ko: '춘',   ex: { 1: '村', 2: '存' } }
  });

  /* s */
  add({
    sa:   { i: 's', f: 'a',   ko: '싸',   ex: { 3: '洒' } },
    se:   { i: 's', f: 'e',   ko: '써',   ex: { 4: '色' } },
    si:   { i: 's', f: '-i',  ko: '쓰',   ex: { 1: '司', 3: '死', 4: '四' } },
    sai:  { i: 's', f: 'ai',  ko: '싸이', ex: { 4: '赛' } },
    sao:  { i: 's', f: 'ao',  ko: '싸오', ex: { 3: '嫂' } },
    sou:  { i: 's', f: 'ou',  ko: '써우', ex: { 1: '搜' } },
    san:  { i: 's', f: 'an',  ko: '싼',   ex: { 1: '三', 3: '伞' } },
    sen:  { i: 's', f: 'en',  ko: '썬',   ex: { 1: '森' } },
    sang: { i: 's', f: 'ang', ko: '쌍',   ex: { 1: '桑' } },
    seng: { i: 's', f: 'eng', ko: '썽',   ex: { 1: '僧' } },
    song: { i: 's', f: 'ong', ko: '쑹',   ex: { 1: '松', 4: '送' } },
    su:   { i: 's', f: 'u',   ko: '쑤',   ex: { 2: '俗', 4: '素' } },
    suo:  { i: 's', f: 'uo',  ko: '쒀',   ex: { 3: '所' } },
    sui:  { i: 's', f: 'ui',  ko: '쑤이', ex: { 1: '虽', 4: '岁' } },
    suan: { i: 's', f: 'uan', ko: '쏸',   ex: { 1: '酸', 4: '算' } },
    sun:  { i: 's', f: 'un',  ko: '쑨',   ex: { 3: '损' } }
  });

  /* SYLLABLES_END */

  /* --------------------------------------------- 헷갈리는 소리 (PRD 3.3) */
  C.pinyinContrasts = [
    { id: 'zh-j-z', title: 'ㅈ처럼 들리는 세 소리 (zh · j · z)',
      tip: '셋 다 한글로는 "ㅈ"이지만 혀 위치가 다르다. zh는 혀를 말아 올리고, j는 혀를 납작하게 두고 입을 옆으로 벌리며, z는 혀끝을 앞니 뒤에 붙인다.',
      sets: [['zhi1', 'ji1', 'zi1'], ['zhu1', 'ju1', 'zu1'], ['zhan4', 'jian4', 'zan4']] },
    { id: 'ch-q-c', title: 'ㅊ처럼 들리는 세 소리 (ch · q · c)',
      tip: 'zh·j·z에 바람을 얹은 짝이다. 혀 위치는 그대로 두고 숨만 훅 내뱉는다.',
      sets: [['chi2', 'qi2', 'ci2'], ['chu1', 'qu1', 'cu1'], ['chang2', 'qiang2', 'cang1']] },
    { id: 'sh-x-s', title: 'ㅅ처럼 들리는 세 소리 (sh · x · s)',
      tip: 'sh는 혀를 말고, x는 입을 옆으로 벌려 얇게, s는 혀끝을 앞니 뒤에 둔다.',
      sets: [['shi4', 'xi4', 'si4'], ['shan1', 'xian1', 'san1'], ['shu1', 'xu1', 'su4']] },
    { id: 'r-l', title: 'r은 ㄹ이 아니다',
      tip: 'r은 sh처럼 혀를 말아 올린 채 목청을 울린다. 혀끝이 잇몸에 닿는 한국어 ㄹ과는 전혀 다르다.',
      sets: [['ri4', 'li4'], ['ren2', 'lin2'], ['rou4', 'lou2'], ['ran2', 'lan2']] },
    { id: 'f', title: 'f — 윗니를 입술에 대는 소리',
      tip: '한국어에 없는 소리다. ㅍ나 ㅎ로 내면 다른 글자가 된다. 윗니가 아랫입술에 닿는지 손으로 확인한다.',
      sets: [['fan4', 'pan2'], ['fei1', 'pei4'], ['fu4', 'hu4'], ['fang1', 'huang2']] },
    { id: 'v-u', title: 'ü(v)와 u',
      tip: 'ü는 입술을 "우" 모양으로 오므린 채 "이" 소리를 낸다. 도중에 입술을 펴면 u가 된다.',
      sets: [['lv4', 'lu4'], ['nv3', 'nu3'], ['yu3', 'wu3'], ['xu1', 'shu1']] },
    { id: 'e', title: 'e는 "에"가 아니다',
      tip: '혼자 쓰인 e는 "어"와 "으" 사이 소리다. ie·üe처럼 i·ü 뒤에 올 때만 "에"로 들린다.',
      sets: [['he2', 'ha1'], ['de2', 'da2'], ['ke4', 'ka1'], ['xie4', 'xi4']] },
    { id: 'n-ng', title: '받침 ㄴ과 ㅇ (-n · -ng)',
      tip: '-n은 혀끝이 윗잇몸에 닿고, -ng는 어디에도 닿지 않은 채 코로 울린다. 뜻이 완전히 달라진다.',
      sets: [['fan4', 'fang4'], ['xin1', 'xing1'], ['ren2', 'reng1'], ['ban4', 'bang4']] },
    { id: 'i-two', title: '같은 i, 다른 소리',
      tip: 'yi·xi·qi의 i는 "이"지만, zhi·chi·shi·ri·zi·ci·si의 i는 "으"에 가깝다.',
      sets: [['yi1', 'zhi1', 'zi1'], ['xi1', 'shi1', 'si1'], ['qi4', 'chi4', 'ci4']] },
    { id: 'english', title: '영어식으로 읽으면 틀리는 글자',
      tip: 'q는 "쿠"가 아니라 "치", x는 "엑스"가 아니라 "시", c는 "크"가 아니라 "츠", z는 "즈"보다 "쯔"에 가깝다.',
      sets: [['qi1', 'xi1'], ['ci4', 'cu1'], ['zi4', 'zhe4'], ['ri4', 'rou4']] }
  ];
})();
