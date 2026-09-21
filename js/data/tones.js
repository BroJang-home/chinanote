/* 성조 데이터 (PRD 4.4) — Chinote.tones / tonePairs / toneSandhi / toneQuiz
 *
 * 기준: docs/research.md 2장.
 *  - 3성은 실제 말에서 거의 언제나 "낮게 깔린 음"이다. contour는 낮은 음 중심으로 두고,
 *    혼자 또박또박 읽을 때만 끝이 올라가는 모양을 contourFull에 따로 적는다.
 *  - 중국어 단어 대부분이 2음절이므로 성조 쌍 20개를 실제 단어로 익히게 한다.
 *  - 단어는 HSK 1~3급 범위의 아주 흔한 2음절 단어만 골랐다.
 *
 * 병음은 PRD 4.1(숫자 성조, 사전형)을 따른다. 3성 변조는 적지 않는다.
 * toneSandhi만 예외로, py에 "적힌 성조"(사전형)를, spoken에 "실제 소리"를 적는다.
 */
(function () {
  window.Chinote = window.Chinote || {};
  var C = window.Chinote;

  /* ------------------------------------------------------------------ 성조 5개 */
  C.tones = [
    {
      tone: 1, name: '1성', nick: '높게 쭉',
      contour: [5, 5],
      desc: '처음부터 끝까지 같은 높이로, 높게 뻗는다.',
      feel: '노래의 "솔—" 음을 잡고 그 높이로 끝까지 끄는 느낌. 목소리가 흔들리지 않아야 한다.',
      mistake: '끝에서 저절로 내려간다. 한국어 말끝이 내려가는 버릇 때문이다. 끝까지 같은 높이를 지킨다.',
      examples: [
        { zh: '妈', py: 'ma1', meaning: '엄마' },
        { zh: '天', py: 'tian1', meaning: '하늘' },
        { zh: '猫', py: 'mao1', meaning: '고양이' },
        { zh: '三', py: 'san1', meaning: '셋' }
      ]
    },
    {
      tone: 2, name: '2성', nick: '아래에서 위로',
      contour: [3, 5],
      desc: '중간 높이에서 시작해 끝을 끌어올린다.',
      feel: '잘 못 들어서 "뭐?" 하고 되물을 때 그 말끝. 짧고 시원하게 올린다.',
      mistake: '천천히 올려서 3성처럼 들린다. 시작을 너무 낮게 잡지 말고, 중간에서 곧장 올린다.',
      examples: [
        { zh: '人', py: 'ren2', meaning: '사람' },
        { zh: '来', py: 'lai2', meaning: '오다' },
        { zh: '茶', py: 'cha2', meaning: '차' },
        { zh: '学', py: 'xue2', meaning: '배우다' }
      ]
    },
    {
      tone: 3, name: '3성', nick: '낮게 깔고',
      contour: [2, 1, 1],
      contourFull: [2, 1, 4],
      desc: '목소리를 바닥에 깔아 낮은 채로 둔다. 혼자 또박또박 읽을 때만 끝이 살짝 올라간다.',
      feel: '"음…" 하고 낮게 수긍할 때 그 소리. 올리는 것이 아니라 내려놓는 것이다.',
      mistake: '"내렸다가 올린다"고 배워서 끝을 올리다가 2성처럼 들린다. 말 속에서는 거의 언제나 낮게 깔린 채로 끝난다.',
      examples: [
        { zh: '我', py: 'wo3', meaning: '나' },
        { zh: '好', py: 'hao3', meaning: '좋다' },
        { zh: '马', py: 'ma3', meaning: '말' },
        { zh: '水', py: 'shui3', meaning: '물' }
      ]
    },
    {
      tone: 4, name: '4성', nick: '위에서 아래로',
      contour: [5, 1],
      desc: '가장 높은 데서 바닥까지 단번에 떨어뜨린다.',
      feel: '"야!" 하고 단호하게 부를 때. 짧고 힘 있게 뚝 떨어진다.',
      mistake: '힘을 빼서 밋밋해지거나, 너무 길게 끌어 1성처럼 들린다. 짧게 끊는다.',
      examples: [
        { zh: '是', py: 'shi4', meaning: '~이다' },
        { zh: '四', py: 'si4', meaning: '넷' },
        { zh: '去', py: 'qu4', meaning: '가다' },
        { zh: '爱', py: 'ai4', meaning: '사랑하다' }
      ]
    },
    {
      tone: 5, name: '경성', nick: '가볍게 툭',
      contour: [3],
      desc: '성조 없이 짧고 약하게. 높이는 앞 글자에 따라 저절로 정해진다.',
      feel: '"~네", "~요"처럼 힘을 빼고 짧게 툭 얹는 느낌.',
      mistake: '또박또박 읽으려다 앞 글자만큼 세게 낸다. 짧고 흐리게 내는 것이 맞다.',
      examples: [
        { zh: '吗', py: 'ma5', meaning: '~입니까(의문)' },
        { zh: '呢', py: 'ne5', meaning: '~는요?' },
        { zh: '吧', py: 'ba5', meaning: '~하자' },
        { zh: '们', py: 'men5', meaning: '~들' }
      ]
    }
  ];

  /* ------------------------------------------------------------- 성조 쌍 20개 */
  C.tonePairs = [
    { id: '1-1', tones: [1, 1], words: [
      { zh: '今天', py: 'jin1tian1', meaning: '오늘' },
      { zh: '飞机', py: 'fei1ji1', meaning: '비행기' },
      { zh: '咖啡', py: 'ka1fei1', meaning: '커피' },
      { zh: '公司', py: 'gong1si1', meaning: '회사' }
    ] },
    { id: '1-2', tones: [1, 2], words: [
      { zh: '中国', py: 'zhong1guo2', meaning: '중국' },
      { zh: '中文', py: 'zhong1wen2', meaning: '중국어' },
      { zh: '欢迎', py: 'huan1ying2', meaning: '환영하다' },
      { zh: '公园', py: 'gong1yuan2', meaning: '공원' }
    ] },
    { id: '1-3', tones: [1, 3], words: [
      { zh: '英语', py: 'ying1yu3', meaning: '영어' },
      { zh: '身体', py: 'shen1ti3', meaning: '몸' },
      { zh: '开始', py: 'kai1shi3', meaning: '시작하다' },
      { zh: '铅笔', py: 'qian1bi3', meaning: '연필' }
    ] },
    { id: '1-4', tones: [1, 4], words: [
      { zh: '天气', py: 'tian1qi4', meaning: '날씨' },
      { zh: '生日', py: 'sheng1ri4', meaning: '생일' },
      { zh: '工作', py: 'gong1zuo4', meaning: '일, 일하다' },
      { zh: '医院', py: 'yi1yuan4', meaning: '병원' }
    ] },
    { id: '1-5', tones: [1, 5], words: [
      { zh: '妈妈', py: 'ma1ma5', meaning: '엄마' },
      { zh: '先生', py: 'xian1sheng5', meaning: '~씨, 선생' },
      { zh: '桌子', py: 'zhuo1zi5', meaning: '책상' },
      { zh: '休息', py: 'xiu1xi5', meaning: '쉬다' }
    ] },

    { id: '2-1', tones: [2, 1], words: [
      { zh: '明天', py: 'ming2tian1', meaning: '내일' },
      { zh: '昨天', py: 'zuo2tian1', meaning: '어제' },
      { zh: '时间', py: 'shi2jian1', meaning: '시간' },
      { zh: '房间', py: 'fang2jian1', meaning: '방' }
    ] },
    { id: '2-2', tones: [2, 2], words: [
      { zh: '学习', py: 'xue2xi2', meaning: '공부하다' },
      { zh: '同学', py: 'tong2xue2', meaning: '같은 반 친구' },
      { zh: '足球', py: 'zu2qiu2', meaning: '축구' },
      { zh: '银行', py: 'yin2hang2', meaning: '은행' }
    ] },
    { id: '2-3', tones: [2, 3], words: [
      { zh: '啤酒', py: 'pi2jiu3', meaning: '맥주' },
      { zh: '牛奶', py: 'niu2nai3', meaning: '우유' },
      { zh: '词典', py: 'ci2dian3', meaning: '사전' },
      { zh: '游泳', py: 'you2yong3', meaning: '수영하다' }
    ] },
    { id: '2-4', tones: [2, 4], words: [
      { zh: '学校', py: 'xue2xiao4', meaning: '학교' },
      { zh: '迟到', py: 'chi2dao4', meaning: '늦다, 지각하다' },
      { zh: '结束', py: 'jie2shu4', meaning: '끝나다' },
      { zh: '难过', py: 'nan2guo4', meaning: '슬프다' }
    ] },
    { id: '2-5', tones: [2, 5], words: [
      { zh: '朋友', py: 'peng2you5', meaning: '친구' },
      { zh: '名字', py: 'ming2zi5', meaning: '이름' },
      { zh: '学生', py: 'xue2sheng5', meaning: '학생' },
      { zh: '时候', py: 'shi2hou5', meaning: '때' }
    ] },

    { id: '3-1', tones: [3, 1], words: [
      { zh: '老师', py: 'lao3shi1', meaning: '선생님' },
      { zh: '手机', py: 'shou3ji1', meaning: '휴대폰' },
      { zh: '北京', py: 'bei3jing1', meaning: '베이징' },
      { zh: '火车', py: 'huo3che1', meaning: '기차' }
    ] },
    { id: '3-2', tones: [3, 2], words: [
      { zh: '美国', py: 'mei3guo2', meaning: '미국' },
      { zh: '起床', py: 'qi3chuang2', meaning: '일어나다' },
      { zh: '旅行', py: 'lv3xing2', meaning: '여행하다' },
      { zh: '可能', py: 'ke3neng2', meaning: '아마, ~일 수 있다' }
    ] },
    { id: '3-3', tones: [3, 3], note: '앞의 3성은 실제로는 2성으로 소리 난다(ni3hao3 → ni2hao3).', words: [
      { zh: '你好', py: 'ni3hao3', meaning: '안녕하세요' },
      { zh: '手表', py: 'shou3biao3', meaning: '손목시계' },
      { zh: '洗澡', py: 'xi3zao3', meaning: '목욕하다' },
      { zh: '可以', py: 'ke3yi3', meaning: '~해도 된다' }
    ] },
    { id: '3-4', tones: [3, 4], words: [
      { zh: '考试', py: 'kao3shi4', meaning: '시험' },
      { zh: '好看', py: 'hao3kan4', meaning: '보기 좋다, 예쁘다' },
      { zh: '跑步', py: 'pao3bu4', meaning: '달리기하다' },
      { zh: '感谢', py: 'gan3xie4', meaning: '감사하다' }
    ] },
    { id: '3-5', tones: [3, 5], words: [
      { zh: '我们', py: 'wo3men5', meaning: '우리' },
      { zh: '姐姐', py: 'jie3jie5', meaning: '언니, 누나' },
      { zh: '耳朵', py: 'er3duo5', meaning: '귀' },
      { zh: '喜欢', py: 'xi3huan5', meaning: '좋아하다' }
    ] },

    { id: '4-1', tones: [4, 1], words: [
      { zh: '面包', py: 'mian4bao1', meaning: '빵' },
      { zh: '上班', py: 'shang4ban1', meaning: '출근하다' },
      { zh: '电梯', py: 'dian4ti1', meaning: '엘리베이터' },
      { zh: '教室', py: 'jiao4shi1', meaning: '교실' }
    ] },
    { id: '4-2', tones: [4, 2], words: [
      { zh: '大学', py: 'da4xue2', meaning: '대학' },
      { zh: '客人', py: 'ke4ren2', meaning: '손님' },
      { zh: '地图', py: 'di4tu2', meaning: '지도' },
      { zh: '上学', py: 'shang4xue2', meaning: '등교하다' }
    ] },
    { id: '4-3', tones: [4, 3], words: [
      { zh: '电脑', py: 'dian4nao3', meaning: '컴퓨터' },
      { zh: '汉语', py: 'han4yu3', meaning: '중국어' },
      { zh: '号码', py: 'hao4ma3', meaning: '번호' },
      { zh: '跳舞', py: 'tiao4wu3', meaning: '춤추다' }
    ] },
    { id: '4-4', tones: [4, 4], words: [
      { zh: '再见', py: 'zai4jian4', meaning: '안녕히 가세요' },
      { zh: '电话', py: 'dian4hua4', meaning: '전화' },
      { zh: '饭店', py: 'fan4dian4', meaning: '식당, 호텔' },
      { zh: '现在', py: 'xian4zai4', meaning: '지금' }
    ] },
    { id: '4-5', tones: [4, 5], words: [
      { zh: '谢谢', py: 'xie4xie5', meaning: '고맙습니다' },
      { zh: '意思', py: 'yi4si5', meaning: '뜻' },
      { zh: '认识', py: 'ren4shi5', meaning: '알다, 알게 되다' },
      { zh: '告诉', py: 'gao4su5', meaning: '알려 주다' }
    ] }
  ];

  /* --------------------------------------------------------------- 변조 3규칙 */
  C.toneSandhi = [
    {
      id: '3-3', title: '3성 + 3성',
      rule: '3성이 두 번 이어지면 앞의 3성을 2성으로 낸다. 글자에 적힌 성조는 그대로지만 소리만 바뀐다.',
      examples: [
        { zh: '你好', py: 'ni3hao3', spoken: 'ni2hao3', meaning: '안녕하세요' },
        { zh: '很好', py: 'hen3hao3', spoken: 'hen2hao3', meaning: '아주 좋다' },
        { zh: '可以', py: 'ke3yi3', spoken: 'ke2yi3', meaning: '~해도 된다' },
        { zh: '水果', py: 'shui3guo3', spoken: 'shui2guo3', meaning: '과일' }
      ]
    },
    {
      id: 'bu', title: '不(bù)',
      rule: '不는 본래 4성인데, 뒤에 4성이 오면 2성(bú)으로 바뀐다. 1·2·3성 앞에서는 그대로 4성이다.',
      examples: [
        { zh: '不是', py: 'bu4shi4', spoken: 'bu2shi4', meaning: '아니다' },
        { zh: '不要', py: 'bu4yao4', spoken: 'bu2yao4', meaning: '~하지 마라' },
        { zh: '不对', py: 'bu4dui4', spoken: 'bu2dui4', meaning: '틀리다' },
        { zh: '不错', py: 'bu4cuo4', spoken: 'bu2cuo4', meaning: '괜찮다, 훌륭하다' }
      ]
    },
    {
      id: 'yi', title: '一(yī)',
      rule: '一는 홀로 세거나 번호를 읽을 때만 1성이다. 뒤에 4성이 오면 2성(yí), 1·2·3성이 오면 4성(yì)으로 바뀐다.',
      examples: [
        { zh: '一个', py: 'yi1ge4', spoken: 'yi2ge4', meaning: '한 개' },
        { zh: '一半', py: 'yi1ban4', spoken: 'yi2ban4', meaning: '절반' },
        { zh: '一起', py: 'yi1qi3', spoken: 'yi4qi3', meaning: '함께' },
        { zh: '一天', py: 'yi1tian1', spoken: 'yi4tian1', meaning: '하루' }
      ]
    }
  ];

  /* ------------------------------------------------- 듣고 맞히기 문제 (낱글자) */
  /* 다음자는 넣지 않는다. 같은 음절의 네 성조 세트(ma·ba·da·tang·yi 등)를 포함한다. */
  C.toneQuiz = {
    single: [
      /* 1성 */
      { zh: '妈', py: 'ma1' }, { zh: '八', py: 'ba1' }, { zh: '搭', py: 'da1' },
      { zh: '汤', py: 'tang1' }, { zh: '衣', py: 'yi1' }, { zh: '天', py: 'tian1' },
      { zh: '三', py: 'san1' }, { zh: '猫', py: 'mao1' }, { zh: '书', py: 'shu1' },
      { zh: '高', py: 'gao1' }, { zh: '家', py: 'jia1' }, { zh: '心', py: 'xin1' },
      { zh: '西', py: 'xi1' }, { zh: '开', py: 'kai1' }, { zh: '听', py: 'ting1' },
      { zh: '吃', py: 'chi1' }, { zh: '说', py: 'shuo1' }, { zh: '车', py: 'che1' },
      { zh: '花', py: 'hua1' }, { zh: '今', py: 'jin1' }, { zh: '风', py: 'feng1' },
      { zh: '星', py: 'xing1' }, { zh: '喝', py: 'he1' }, { zh: '山', py: 'shan1' },
      { zh: '七', py: 'qi1' }, { zh: '哥', py: 'ge1' },

      /* 2성 */
      { zh: '麻', py: 'ma2' }, { zh: '拔', py: 'ba2' }, { zh: '达', py: 'da2' },
      { zh: '糖', py: 'tang2' }, { zh: '姨', py: 'yi2' }, { zh: '人', py: 'ren2' },
      { zh: '来', py: 'lai2' }, { zh: '茶', py: 'cha2' }, { zh: '学', py: 'xue2' },
      { zh: '红', py: 'hong2' }, { zh: '门', py: 'men2' }, { zh: '白', py: 'bai2' },
      { zh: '甜', py: 'tian2' }, { zh: '年', py: 'nian2' }, { zh: '鱼', py: 'yu2' },
      { zh: '牛', py: 'niu2' }, { zh: '钱', py: 'qian2' }, { zh: '明', py: 'ming2' },
      { zh: '头', py: 'tou2' }, { zh: '图', py: 'tu2' }, { zh: '民', py: 'min2' },
      { zh: '河', py: 'he2' }, { zh: '云', py: 'yun2' }, { zh: '国', py: 'guo2' },
      { zh: '船', py: 'chuan2' }, { zh: '熊', py: 'xiong2' },

      /* 3성 */
      { zh: '马', py: 'ma3' }, { zh: '把', py: 'ba3' }, { zh: '打', py: 'da3' },
      { zh: '躺', py: 'tang3' }, { zh: '椅', py: 'yi3' }, { zh: '我', py: 'wo3' },
      { zh: '好', py: 'hao3' }, { zh: '水', py: 'shui3' }, { zh: '五', py: 'wu3' },
      { zh: '手', py: 'shou3' }, { zh: '口', py: 'kou3' }, { zh: '走', py: 'zou3' },
      { zh: '老', py: 'lao3' }, { zh: '买', py: 'mai3' }, { zh: '想', py: 'xiang3' },
      { zh: '洗', py: 'xi3' }, { zh: '九', py: 'jiu3' }, { zh: '狗', py: 'gou3' },
      { zh: '早', py: 'zao3' }, { zh: '冷', py: 'leng3' }, { zh: '女', py: 'nv3' },
      { zh: '雨', py: 'yu3' }, { zh: '请', py: 'qing3' }, { zh: '小', py: 'xiao3' },
      { zh: '米', py: 'mi3' }, { zh: '纸', py: 'zhi3' },

      /* 4성 */
      { zh: '骂', py: 'ma4' }, { zh: '爸', py: 'ba4' }, { zh: '大', py: 'da4' },
      { zh: '烫', py: 'tang4' }, { zh: '意', py: 'yi4' }, { zh: '是', py: 'shi4' },
      { zh: '四', py: 'si4' }, { zh: '去', py: 'qu4' }, { zh: '爱', py: 'ai4' },
      { zh: '快', py: 'kuai4' }, { zh: '电', py: 'dian4' }, { zh: '路', py: 'lu4' },
      { zh: '贵', py: 'gui4' }, { zh: '树', py: 'shu4' }, { zh: '睡', py: 'shui4' },
      { zh: '饭', py: 'fan4' }, { zh: '菜', py: 'cai4' }, { zh: '万', py: 'wan4' },
      { zh: '热', py: 're4' }, { zh: '日', py: 'ri4' }, { zh: '站', py: 'zhan4' },
      { zh: '最', py: 'zui4' }, { zh: '面', py: 'mian4' }, { zh: '病', py: 'bing4' },
      { zh: '笑', py: 'xiao4' }, { zh: '岁', py: 'sui4' }
    ],
    /* 2음절 문제는 tonePairs의 단어를 그대로 쓴다(별도 데이터 없음) */
    pairs: null
  };
})();
