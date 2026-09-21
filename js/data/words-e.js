/* 단어 데이터 E (PRD 4.5) — 보충분.
 * 얇은 분류(연애·결혼, 인사, 숙소, 옷, 집, 취미, 곤란할 때 …)와
 * "여행지에서 만난 사람과 서로의 삶을 이야기할 때" 쓰는 말(가족 구성, 직업, 성격,
 * 돈·생활, 건강, 계획)을 채운다. 병음은 숫자 성조(PRD 4.1).
 */
(function () {
  window.Chinote = window.Chinote || {};
  Chinote.words = (Chinote.words || []).concat([

    /* ── 연애·결혼 ─────────────────────────────────────────── */
    { id: 'w4001', zh: '恋爱',   py: 'lian4ai4',      meaning: '연애하다', level: 4, category: 'love', hanja: '' },
    { id: 'w4002', zh: '初恋',   py: 'chu1lian4',     meaning: '첫사랑', level: 4, category: 'love', hanja: '' },
    { id: 'w4003', zh: '表白',   py: 'biao3bai2',     meaning: '고백하다', level: 5, category: 'love', hanja: '' },
    { id: 'w4004', zh: '约会',   py: 'yue1hui4',      meaning: '데이트하다', level: 4, category: 'love', hanja: '' },
    { id: 'w4005', zh: '分手',   py: 'fen1shou3',     meaning: '헤어지다', level: 4, category: 'love', hanja: '' },
    { id: 'w4006', zh: '相亲',   py: 'xiang1qin1',    meaning: '맞선을 보다, 소개팅하다', level: 5, category: 'love', hanja: '' },
    { id: 'w4007', zh: '暗恋',   py: 'an4lian4',      meaning: '짝사랑하다', level: 5, category: 'love', hanja: '' },
    { id: 'w4008', zh: '对象',   py: 'dui4xiang4',    meaning: '사귀는 사람, 애인', level: 5, category: 'love', hanja: '' },
    { id: 'w4009', zh: '情侣',   py: 'qing2lv3',      meaning: '연인, 커플', level: 5, category: 'love', hanja: '' },
    { id: 'w4010', zh: '异地恋', py: 'yi4di4lian4',   meaning: '장거리 연애', level: 5, category: 'love', hanja: '' },
    { id: 'w4011', zh: '想念',   py: 'xiang3nian4',   meaning: '보고 싶다, 그리워하다', level: 4, category: 'love', hanja: '' },
    { id: 'w4012', zh: '爱情',   py: 'ai4qing2',      meaning: '사랑, 애정', level: 4, category: 'love', hanja: '애정' },
    { id: 'w4013', zh: '浪漫',   py: 'lang4man4',     meaning: '낭만적이다', level: 5, category: 'love', hanja: '낭만' },
    { id: 'w4014', zh: '吵架',   py: 'chao3jia4',     meaning: '다투다', level: 4, category: 'love', hanja: '' },
    { id: 'w4015', zh: '和好',   py: 'he2hao3',       meaning: '화해하다', level: 5, category: 'love', hanja: '' },
    { id: 'w4016', zh: '求婚',   py: 'qiu2hun1',      meaning: '청혼하다', level: 5, category: 'love', hanja: '' },
    { id: 'w4017', zh: '订婚',   py: 'ding4hun1',     meaning: '약혼하다', level: 5, category: 'love', hanja: '' },
    { id: 'w4018', zh: '婚礼',   py: 'hun1li3',       meaning: '결혼식', level: 4, category: 'love', hanja: '' },
    { id: 'w4019', zh: '蜜月',   py: 'mi4yue4',       meaning: '신혼여행', level: 5, category: 'love', hanja: '' },
    { id: 'w4020', zh: '离婚',   py: 'li2hun1',       meaning: '이혼하다', level: 4, category: 'love', hanja: '이혼' },
    { id: 'w4021', zh: '同居',   py: 'tong2ju1',      meaning: '동거하다', level: 5, category: 'love', hanja: '동거' },
    { id: 'w4022', zh: '夫妻',   py: 'fu1qi1',        meaning: '부부', level: 5, category: 'love', hanja: '' },
    { id: 'w4023', zh: '老公',   py: 'lao3gong1',     meaning: '남편', level: 4, category: 'love', hanja: '' },
    { id: 'w4024', zh: '老婆',   py: 'lao3po5',       meaning: '아내', level: 4, category: 'love', hanja: '' },
    { id: 'w4025', zh: '情人节', py: 'qing2ren2jie2', meaning: '밸런타인데이', level: 5, category: 'love', hanja: '' },

    /* ── 인사·기본 표현 ────────────────────────────────────── */
    { id: 'w4026', zh: '好的',     py: 'hao3de5',          meaning: '좋아요, 알겠어요', level: 2, category: 'greeting', hanja: '' },
    { id: 'w4027', zh: '是的',     py: 'shi4de5',          meaning: '네, 그래요', level: 2, category: 'greeting', hanja: '' },
    { id: 'w4028', zh: '晚安',     py: 'wan3an1',          meaning: '안녕히 주무세요', level: 2, category: 'greeting', hanja: '' },
    { id: 'w4029', zh: '晚上好',   py: 'wan3shang5hao3',   meaning: '안녕하세요(저녁 인사)', level: 2, category: 'greeting', hanja: '' },
    { id: 'w4030', zh: '没问题',   py: 'mei2wen4ti2',      meaning: '문제없어요', level: 3, category: 'greeting', hanja: '' },
    { id: 'w4031', zh: '没事',     py: 'mei2shi4',         meaning: '괜찮아요, 별일 아니다', level: 3, category: 'greeting', hanja: '' },
    { id: 'w4032', zh: '不用谢',   py: 'bu2yong4xie4',     meaning: '천만에요', level: 3, category: 'greeting', hanja: '' },
    { id: 'w4033', zh: '好久不见', py: 'hao3jiu3bu2jian4', meaning: '오랜만이에요', level: 3, category: 'greeting', hanja: '' },
    { id: 'w4034', zh: '生日快乐', py: 'sheng1ri4kuai4le4', meaning: '생일 축하해요', level: 3, category: 'greeting', hanja: '' },
    { id: 'w4035', zh: '辛苦了',   py: 'xin1ku3le5',       meaning: '수고하셨어요', level: 4, category: 'greeting', hanja: '' },
    { id: 'w4036', zh: '恭喜',     py: 'gong1xi3',         meaning: '축하하다', level: 4, category: 'greeting', hanja: '' },
    { id: 'w4037', zh: '慢走',     py: 'man4zou3',         meaning: '조심히 가세요', level: 4, category: 'greeting', hanja: '' },
    { id: 'w4038', zh: '随便',     py: 'sui2bian4',        meaning: '아무거나 좋다, 마음대로 하다', level: 4, category: 'greeting', hanja: '' },
    { id: 'w4039', zh: '拜托',     py: 'bai4tuo1',         meaning: '부탁드리다', level: 5, category: 'greeting', hanja: '' },
    { id: 'w4040', zh: '算了',     py: 'suan4le5',         meaning: '됐어요, 그만두자', level: 5, category: 'greeting', hanja: '' },
    { id: 'w4041', zh: '一路平安', py: 'yi2lu4ping2an1',   meaning: '가시는 길 평안하세요', level: 5, category: 'greeting', hanja: '' },

    /* ── 사람·가족 ─────────────────────────────────────────── */
    { id: 'w4042', zh: '男孩儿',   py: 'nan2hai2r5',       meaning: '남자아이', level: 2, category: 'people', hanja: '' },
    { id: 'w4043', zh: '女孩儿',   py: 'nv3hai2r5',        meaning: '여자아이', level: 2, category: 'people', hanja: '' },
    { id: 'w4044', zh: '大学生',   py: 'da4xue2sheng1',    meaning: '대학생', level: 3, category: 'people', hanja: '대학생' },
    { id: 'w4045', zh: '老人',     py: 'lao3ren2',         meaning: '노인', level: 4, category: 'people', hanja: '노인' },
    { id: 'w4046', zh: '年轻人',   py: 'nian2qing1ren2',   meaning: '젊은이', level: 4, category: 'people', hanja: '' },
    { id: 'w4047', zh: '家庭',     py: 'jia1ting2',        meaning: '가정', level: 4, category: 'people', hanja: '가정' },
    { id: 'w4048', zh: '兄弟姐妹', py: 'xiong1di4jie3mei4', meaning: '형제자매', level: 4, category: 'people', hanja: '형제자매' },
    { id: 'w4049', zh: '独生子女', py: 'du2sheng1zi3nv3',  meaning: '외동', level: 5, category: 'people', hanja: '' },
    { id: 'w4050', zh: '外公',     py: 'wai4gong1',        meaning: '외할아버지', level: 5, category: 'people', hanja: '' },
    { id: 'w4051', zh: '外婆',     py: 'wai4po2',          meaning: '외할머니', level: 5, category: 'people', hanja: '' },
    { id: 'w4052', zh: '舅舅',     py: 'jiu4jiu5',         meaning: '외삼촌', level: 5, category: 'people', hanja: '' },
    { id: 'w4053', zh: '姑姑',     py: 'gu1gu5',           meaning: '고모', level: 5, category: 'people', hanja: '' },
    { id: 'w4054', zh: '星座',     py: 'xing1zuo4',        meaning: '별자리', level: 5, category: 'people', hanja: '' },

    /* ── 일·직장 (직업 이름) ───────────────────────────────── */
    { id: 'w4055', zh: '职业',     py: 'zhi2ye4',          meaning: '직업', level: 4, category: 'work', hanja: '직업' },
    { id: 'w4056', zh: '上班族',   py: 'shang4ban1zu2',    meaning: '회사원, 직장인', level: 5, category: 'work', hanja: '' },
    { id: 'w4057', zh: '公务员',   py: 'gong1wu4yuan2',    meaning: '공무원', level: 4, category: 'work', hanja: '공무원' },
    { id: 'w4058', zh: '护士',     py: 'hu4shi5',          meaning: '간호사', level: 4, category: 'work', hanja: '' },
    { id: 'w4059', zh: '厨师',     py: 'chu2shi1',         meaning: '요리사', level: 4, category: 'work', hanja: '' },
    { id: 'w4060', zh: '工程师',   py: 'gong1cheng2shi1',  meaning: '엔지니어', level: 5, category: 'work', hanja: '' },
    { id: 'w4061', zh: '律师',     py: 'lv4shi1',          meaning: '변호사', level: 5, category: 'work', hanja: '' },
    { id: 'w4062', zh: '记者',     py: 'ji4zhe3',          meaning: '기자', level: 5, category: 'work', hanja: '기자' },
    { id: 'w4063', zh: '教授',     py: 'jiao4shou4',       meaning: '교수', level: 5, category: 'work', hanja: '교수' },
    { id: 'w4064', zh: '程序员',   py: 'cheng2xu4yuan2',   meaning: '프로그래머', level: 5, category: 'work', hanja: '' },
    { id: 'w4065', zh: '农民',     py: 'nong2min2',        meaning: '농민', level: 5, category: 'work', hanja: '농민' },
    { id: 'w4066', zh: '工人',     py: 'gong1ren2',        meaning: '노동자', level: 5, category: 'work', hanja: '' },
    { id: 'w4067', zh: '家庭主妇', py: 'jia1ting2zhu3fu4', meaning: '주부', level: 5, category: 'work', hanja: '가정주부' },
    { id: 'w4068', zh: '自由职业', py: 'zi4you2zhi2ye4',   meaning: '프리랜서', level: 5, category: 'work', hanja: '' },
    { id: 'w4069', zh: '做生意',   py: 'zuo4sheng1yi5',    meaning: '장사하다', level: 4, category: 'work', hanja: '' },
    { id: 'w4070', zh: '工厂',     py: 'gong1chang3',      meaning: '공장', level: 5, category: 'work', hanja: '공장' },
    { id: 'w4071', zh: '找工作',   py: 'zhao3gong1zuo4',   meaning: '일자리를 구하다', level: 4, category: 'work', hanja: '' },
    { id: 'w4072', zh: '面试',     py: 'mian4shi4',        meaning: '면접을 보다', level: 4, category: 'work', hanja: '' },

    /* ── 감정·성격 ─────────────────────────────────────────── */
    { id: 'w4073', zh: '内向', py: 'nei4xiang4',  meaning: '내성적이다', level: 5, category: 'feeling', hanja: '' },
    { id: 'w4074', zh: '外向', py: 'wai4xiang4',  meaning: '외향적이다', level: 5, category: 'feeling', hanja: '' },
    { id: 'w4075', zh: '幽默', py: 'you1mo4',     meaning: '유머러스하다', level: 5, category: 'feeling', hanja: '' },
    { id: 'w4076', zh: '老实', py: 'lao3shi5',    meaning: '순하고 성실하다', level: 5, category: 'feeling', hanja: '' },
    { id: 'w4077', zh: '温柔', py: 'wen1rou2',    meaning: '다정하고 부드럽다', level: 5, category: 'feeling', hanja: '' },
    { id: 'w4078', zh: '善良', py: 'shan4liang2', meaning: '착하다', level: 5, category: 'feeling', hanja: '' },
    { id: 'w4079', zh: '活泼', py: 'huo2po5',     meaning: '활발하다', level: 5, category: 'feeling', hanja: '' },
    { id: 'w4080', zh: '脾气', py: 'pi2qi5',      meaning: '성미, 성깔', level: 5, category: 'feeling', hanja: '' },
    { id: 'w4081', zh: '懒',   py: 'lan3',        meaning: '게으르다', level: 4, category: 'feeling', hanja: '' },
    { id: 'w4082', zh: '感情', py: 'gan3qing2',   meaning: '정, 감정', level: 4, category: 'feeling', hanja: '감정' },
    { id: 'w4083', zh: '失望', py: 'shi1wang4',   meaning: '실망하다', level: 4, category: 'feeling', hanja: '실망' },
    { id: 'w4084', zh: '紧张', py: 'jin3zhang1',  meaning: '긴장하다', level: 4, category: 'feeling', hanja: '긴장' },
    { id: 'w4085', zh: '感动', py: 'gan3dong4',   meaning: '감동하다', level: 4, category: 'feeling', hanja: '감동' },
    { id: 'w4086', zh: '讨厌', py: 'tao3yan4',    meaning: '싫다, 밉다', level: 4, category: 'feeling', hanja: '' },

    /* ── 쇼핑·돈 (돈·생활) ─────────────────────────────────── */
    { id: 'w4087', zh: '价格',   py: 'jia4ge2',        meaning: '가격', level: 4, category: 'shopping', hanja: '가격' },
    { id: 'w4088', zh: '收入',   py: 'shou1ru4',       meaning: '수입, 소득', level: 4, category: 'shopping', hanja: '수입' },
    { id: 'w4089', zh: '花钱',   py: 'hua1qian2',      meaning: '돈을 쓰다', level: 4, category: 'shopping', hanja: '' },
    { id: 'w4090', zh: '赚钱',   py: 'zhuan4qian2',    meaning: '돈을 벌다', level: 4, category: 'shopping', hanja: '' },
    { id: 'w4091', zh: '存钱',   py: 'cun2qian2',      meaning: '저금하다', level: 4, category: 'shopping', hanja: '' },
    { id: 'w4092', zh: '物价',   py: 'wu4jia4',        meaning: '물가', level: 5, category: 'shopping', hanja: '물가' },
    { id: 'w4093', zh: '房价',   py: 'fang2jia4',      meaning: '집값', level: 5, category: 'shopping', hanja: '' },
    { id: 'w4094', zh: '贷款',   py: 'dai4kuan3',      meaning: '대출', level: 5, category: 'shopping', hanja: '' },
    { id: 'w4095', zh: '生活费', py: 'sheng1huo2fei4', meaning: '생활비', level: 5, category: 'shopping', hanja: '생활비' },

    /* ── 숙소 ──────────────────────────────────────────────── */
    { id: 'w4096', zh: '拖鞋',     py: 'tuo1xie2',        meaning: '슬리퍼', level: 4, category: 'hotel', hanja: '' },
    { id: 'w4097', zh: '大厅',     py: 'da4ting1',        meaning: '로비, 홀', level: 5, category: 'hotel', hanja: '' },
    { id: 'w4098', zh: '床单',     py: 'chuang2dan1',     meaning: '침대 시트', level: 5, category: 'hotel', hanja: '' },
    { id: 'w4099', zh: '洗发水',   py: 'xi3fa4shui3',     meaning: '샴푸', level: 5, category: 'hotel', hanja: '' },
    { id: 'w4100', zh: '寄存',     py: 'ji4cun2',         meaning: '맡기다, 보관하다', level: 5, category: 'hotel', hanja: '' },
    { id: 'w4101', zh: '青年旅舍', py: 'qing1nian2lv3she4', meaning: '게스트하우스', level: 5, category: 'hotel', hanja: '' },

    /* ── 식당·주문 ─────────────────────────────────────────── */
    { id: 'w4102', zh: '服务',   py: 'fu2wu4',      meaning: '서비스하다', level: 4, category: 'restaurant', hanja: '' },
    { id: 'w4103', zh: '纸巾',   py: 'zhi3jin1',    meaning: '휴지, 티슈', level: 4, category: 'restaurant', hanja: '' },
    { id: 'w4104', zh: '上菜',   py: 'shang4cai4',  meaning: '음식을 내오다', level: 5, category: 'restaurant', hanja: '' },
    { id: 'w4105', zh: '自助餐', py: 'zi4zhu4can1', meaning: '뷔페', level: 5, category: 'restaurant', hanja: '' },
    { id: 'w4106', zh: '小费',   py: 'xiao3fei4',   meaning: '팁', level: 5, category: 'restaurant', hanja: '' },

    /* ── 음식·음료 ─────────────────────────────────────────── */
    { id: 'w4107', zh: '猪肉', py: 'zhu1rou4', meaning: '돼지고기', level: 3, category: 'food', hanja: '' },
    { id: 'w4108', zh: '鸡肉', py: 'ji1rou4',  meaning: '닭고기', level: 3, category: 'food', hanja: '' },
    { id: 'w4109', zh: '盐',   py: 'yan2',     meaning: '소금', level: 4, category: 'food', hanja: '' },
    { id: 'w4110', zh: '糖',   py: 'tang2',    meaning: '설탕, 사탕', level: 4, category: 'food', hanja: '' },

    /* ── 옷·색 ─────────────────────────────────────────────── */
    { id: 'w4111', zh: '外套',   py: 'wai4tao4',      meaning: '외투', level: 4, category: 'clothes', hanja: '' },
    { id: 'w4112', zh: '袜子',   py: 'wa4zi5',        meaning: '양말', level: 4, category: 'clothes', hanja: '' },
    { id: 'w4113', zh: '眼镜',   py: 'yan3jing4',     meaning: '안경', level: 4, category: 'clothes', hanja: '안경' },
    { id: 'w4114', zh: '围巾',   py: 'wei2jin1',      meaning: '목도리', level: 5, category: 'clothes', hanja: '' },
    { id: 'w4115', zh: '手套',   py: 'shou3tao4',     meaning: '장갑', level: 5, category: 'clothes', hanja: '' },
    { id: 'w4116', zh: '运动鞋', py: 'yun4dong4xie2', meaning: '운동화', level: 5, category: 'clothes', hanja: '' },
    { id: 'w4117', zh: '灰色',   py: 'hui1se4',       meaning: '회색', level: 5, category: 'clothes', hanja: '회색' },
    { id: 'w4118', zh: '紫色',   py: 'zi3se4',        meaning: '보라색', level: 5, category: 'clothes', hanja: '' },

    /* ── 집·물건 ───────────────────────────────────────────── */
    { id: 'w4119', zh: '钥匙',   py: 'yao4shi5',   meaning: '열쇠', level: 4, category: 'home', hanja: '' },
    { id: 'w4120', zh: '窗户',   py: 'chuang1hu5', meaning: '창문', level: 4, category: 'home', hanja: '' },
    { id: 'w4121', zh: '牙膏',   py: 'ya2gao1',    meaning: '치약', level: 4, category: 'home', hanja: '' },
    { id: 'w4122', zh: '垃圾',   py: 'la1ji1',     meaning: '쓰레기', level: 4, category: 'home', hanja: '' },
    { id: 'w4123', zh: '搬家',   py: 'ban1jia1',   meaning: '이사하다', level: 4, category: 'home', hanja: '' },
    { id: 'w4124', zh: '沙发',   py: 'sha1fa1',    meaning: '소파', level: 5, category: 'home', hanja: '' },
    { id: 'w4125', zh: '洗衣机', py: 'xi3yi1ji1',  meaning: '세탁기', level: 5, category: 'home', hanja: '' },
    { id: 'w4126', zh: '客厅',   py: 'ke4ting1',   meaning: '거실', level: 5, category: 'home', hanja: '' },

    /* ── 취미·여가 ─────────────────────────────────────────── */
    { id: 'w4127', zh: '歌',     py: 'ge1',        meaning: '노래', level: 3, category: 'hobby', hanja: '' },
    { id: 'w4128', zh: '看书',   py: 'kan4shu1',   meaning: '책을 읽다', level: 3, category: 'hobby', hanja: '' },
    { id: 'w4129', zh: '歌手',   py: 'ge1shou3',   meaning: '가수', level: 4, category: 'hobby', hanja: '가수' },
    { id: 'w4130', zh: '小说',   py: 'xiao3shuo1', meaning: '소설', level: 4, category: 'hobby', hanja: '소설' },
    { id: 'w4131', zh: '电视剧', py: 'dian4shi4ju4', meaning: '드라마', level: 4, category: 'hobby', hanja: '' },
    { id: 'w4132', zh: '散步',   py: 'san4bu4',    meaning: '산책하다', level: 4, category: 'hobby', hanja: '' },
    { id: 'w4133', zh: '健身',   py: 'jian4shen1', meaning: '운동하다, 헬스하다', level: 5, category: 'hobby', hanja: '' },

    /* ── 몸·건강 ───────────────────────────────────────────── */
    { id: 'w4134', zh: '牙',   py: 'ya2',       meaning: '이, 치아', level: 4, category: 'body', hanja: '' },
    { id: 'w4135', zh: '肚子', py: 'du4zi5',    meaning: '배', level: 4, category: 'body', hanja: '' },
    { id: 'w4136', zh: '减肥', py: 'jian3fei2', meaning: '살을 빼다', level: 4, category: 'body', hanja: '' },
    { id: 'w4137', zh: '咳嗽', py: 'ke2sou5',   meaning: '기침하다', level: 5, category: 'body', hanja: '' },
    { id: 'w4138', zh: '挂号', py: 'gua4hao4',  meaning: '(병원에서) 접수하다', level: 5, category: 'body', hanja: '' },
    { id: 'w4139', zh: '住院', py: 'zhu4yuan4', meaning: '입원하다', level: 5, category: 'body', hanja: '' },

    /* ── 곤란할 때 ─────────────────────────────────────────── */
    { id: 'w4140', zh: '丢',     py: 'diu1',           meaning: '잃어버리다', level: 4, category: 'emergency', hanja: '' },
    { id: 'w4141', zh: '身份证', py: 'shen1fen4zheng4', meaning: '신분증', level: 4, category: 'emergency', hanja: '신분증' },
    { id: 'w4142', zh: '着火',   py: 'zhao2huo3',      meaning: '불이 나다', level: 5, category: 'emergency', hanja: '' },
    { id: 'w4143', zh: '停电',   py: 'ting2dian4',     meaning: '정전되다', level: 5, category: 'emergency', hanja: '' },
    { id: 'w4144', zh: '救护车', py: 'jiu4hu4che1',    meaning: '구급차', level: 5, category: 'emergency', hanja: '' },
    { id: 'w4145', zh: '挂失',   py: 'gua4shi1',       meaning: '분실 신고를 하다', level: 5, category: 'emergency', hanja: '' },

    /* ── 휴대폰·인터넷 ─────────────────────────────────────── */
    { id: 'w4146', zh: '视频', py: 'shi4pin2',   meaning: '동영상', level: 4, category: 'tech', hanja: '' },
    { id: 'w4147', zh: '耳机', py: 'er3ji1',     meaning: '이어폰', level: 4, category: 'tech', hanja: '' },
    { id: 'w4148', zh: '短信', py: 'duan3xin4',  meaning: '문자 메시지', level: 5, category: 'tech', hanja: '' },
    { id: 'w4149', zh: '屏幕', py: 'ping2mu4',   meaning: '화면', level: 5, category: 'tech', hanja: '' },
    { id: 'w4150', zh: '软件', py: 'ruan3jian4', meaning: '앱, 소프트웨어', level: 5, category: 'tech', hanja: '' },
    { id: 'w4151', zh: '分享', py: 'fen1xiang3', meaning: '공유하다', level: 5, category: 'tech', hanja: '' },

    /* ── 공부·언어 ─────────────────────────────────────────── */
    { id: 'w4152', zh: '单词', py: 'dan1ci2',    meaning: '단어', level: 3, category: 'study', hanja: '' },
    { id: 'w4153', zh: '发音', py: 'fa1yin1',    meaning: '발음', level: 4, category: 'study', hanja: '발음' },
    { id: 'w4154', zh: '声调', py: 'sheng1diao4', meaning: '성조', level: 4, category: 'study', hanja: '성조' },
    { id: 'w4155', zh: '拼音', py: 'pin1yin1',   meaning: '병음', level: 4, category: 'study', hanja: '' },
    { id: 'w4156', zh: '外语', py: 'wai4yu3',    meaning: '외국어', level: 4, category: 'study', hanja: '' },
    { id: 'w4157', zh: '毕业', py: 'bi4ye4',     meaning: '졸업하다', level: 4, category: 'study', hanja: '' },

    /* ── 시간·날짜 ─────────────────────────────────────────── */
    { id: 'w4158', zh: '明年', py: 'ming2nian2', meaning: '내년', level: 2, category: 'time', hanja: '' },
    { id: 'w4159', zh: '前天', py: 'qian2tian1', meaning: '그저께', level: 3, category: 'time', hanja: '' },
    { id: 'w4160', zh: '后天', py: 'hou4tian1',  meaning: '모레', level: 3, category: 'time', hanja: '' },
    { id: 'w4161', zh: '假期', py: 'jia4qi1',    meaning: '휴가 기간, 방학', level: 4, category: 'time', hanja: '' },
    { id: 'w4162', zh: '春节', py: 'chun1jie2',  meaning: '춘절, 설', level: 4, category: 'time', hanja: '' },
    { id: 'w4163', zh: '将来', py: 'jiang1lai2', meaning: '앞으로, 장래', level: 5, category: 'time', hanja: '장래' },

    /* ── 대명사·지시어 ─────────────────────────────────────── */
    { id: 'w4164', zh: '这个', py: 'zhe4ge5', meaning: '이것', level: 1, category: 'pronoun', hanja: '' },
    { id: 'w4165', zh: '那个', py: 'na4ge5',  meaning: '저것, 그것', level: 1, category: 'pronoun', hanja: '' },
    { id: 'w4166', zh: '哪个', py: 'na3ge5',  meaning: '어느 것', level: 2, category: 'pronoun', hanja: '' },
    { id: 'w4167', zh: '这里', py: 'zhe4li3', meaning: '여기', level: 2, category: 'pronoun', hanja: '' },
    { id: 'w4168', zh: '那里', py: 'na4li3',  meaning: '거기, 저기', level: 2, category: 'pronoun', hanja: '' },
    { id: 'w4169', zh: '哪里', py: 'na3li3',  meaning: '어디', level: 2, category: 'pronoun', hanja: '' },

    /* ── 장소·건물 ─────────────────────────────────────────── */
    { id: 'w4170', zh: '里面', py: 'li3mian4',  meaning: '안, 안쪽', level: 3, category: 'place', hanja: '' },
    { id: 'w4171', zh: '外面', py: 'wai4mian4', meaning: '밖, 바깥', level: 3, category: 'place', hanja: '' },
    { id: 'w4172', zh: '对面', py: 'dui4mian4', meaning: '맞은편', level: 4, category: 'place', hanja: '' },

    /* ── 동사 ──────────────────────────────────────────────── */
    { id: 'w4173', zh: '发',   py: 'fa1',       meaning: '보내다, 부치다', level: 3, category: 'verb', hanja: '' },
    { id: 'w4174', zh: '尝',   py: 'chang2',    meaning: '맛보다', level: 4, category: 'verb', hanja: '' },
    { id: 'w4175', zh: '打开', py: 'da3kai1',   meaning: '열다, 켜다', level: 4, category: 'verb', hanja: '' },
    { id: 'w4176', zh: '推荐', py: 'tui1jian4', meaning: '추천하다', level: 4, category: 'verb', hanja: '추천' },
    { id: 'w4177', zh: '感谢', py: 'gan3xie4',  meaning: '감사하다', level: 4, category: 'verb', hanja: '감사' },
    { id: 'w4178', zh: '联系', py: 'lian2xi4',  meaning: '연락하다', level: 4, category: 'verb', hanja: '' },
    { id: 'w4179', zh: '陪',   py: 'pei2',      meaning: '함께 있어 주다', level: 5, category: 'verb', hanja: '' },
    { id: 'w4180', zh: '坚持', py: 'jian1chi2', meaning: '꾸준히 하다', level: 5, category: 'verb', hanja: '' },

    /* ── 형용사 ────────────────────────────────────────────── */
    { id: 'w4181', zh: '行',   py: 'xing2',      meaning: '된다, 괜찮다', level: 3, category: 'adjective', hanja: '' },
    { id: 'w4182', zh: '不行', py: 'bu4xing2',   meaning: '안 된다', level: 3, category: 'adjective', hanja: '' },
    { id: 'w4183', zh: '棒',   py: 'bang4',      meaning: '훌륭하다, 멋지다', level: 4, category: 'adjective', hanja: '' },
    { id: 'w4184', zh: '合适', py: 'he2shi4',    meaning: '알맞다', level: 4, category: 'adjective', hanja: '' },
    { id: 'w4185', zh: '好玩儿', py: 'hao3wan2r5', meaning: '재미있다', level: 4, category: 'adjective', hanja: '' },
    { id: 'w4186', zh: '暖和', py: 'nuan3huo5',  meaning: '따뜻하다', level: 4, category: 'adjective', hanja: '' },
    { id: 'w4187', zh: '凉快', py: 'liang2kuai5', meaning: '시원하다', level: 4, category: 'adjective', hanja: '' },
    { id: 'w4188', zh: '厉害', py: 'li4hai5',    meaning: '대단하다', level: 5, category: 'adjective', hanja: '' },

    /* ── 자연·날씨 ─────────────────────────────────────────── */
    { id: 'w4189', zh: '下雪',     py: 'xia4xue3',       meaning: '눈이 오다', level: 3, category: 'nature', hanja: '' },
    { id: 'w4190', zh: '河',       py: 'he2',            meaning: '강, 하천', level: 4, category: 'nature', hanja: '' },
    { id: 'w4191', zh: '台风',     py: 'tai2feng1',      meaning: '태풍', level: 5, category: 'nature', hanja: '태풍' },
    { id: 'w4192', zh: '天气预报', py: 'tian1qi4yu4bao4', meaning: '일기예보', level: 5, category: 'nature', hanja: '' },

    /* ── 여행·구경 ─────────────────────────────────────────── */
    { id: 'w4193', zh: '旅行', py: 'lv3xing2',   meaning: '여행하다', level: 3, category: 'travel', hanja: '여행' },
    { id: 'w4194', zh: '特产', py: 'te4chan3',   meaning: '특산품', level: 5, category: 'travel', hanja: '' },
    { id: 'w4195', zh: '行程', py: 'xing2cheng2', meaning: '여행 일정', level: 5, category: 'travel', hanja: '' },
    { id: 'w4196', zh: '打卡', py: 'da3ka3',     meaning: '인증샷을 찍다', level: 5, category: 'travel', hanja: '' },

    /* ── 나라·고향 ─────────────────────────────────────────── */
    { id: 'w4197', zh: '日本',   py: 'ri4ben3',       meaning: '일본', level: 2, category: 'country', hanja: '일본' },
    { id: 'w4198', zh: '美国',   py: 'mei3guo2',      meaning: '미국', level: 2, category: 'country', hanja: '미국' },
    { id: 'w4199', zh: '英国',   py: 'ying1guo2',     meaning: '영국', level: 3, category: 'country', hanja: '영국' },
    { id: 'w4200', zh: '外国人', py: 'wai4guo2ren2',  meaning: '외국인', level: 3, category: 'country', hanja: '외국인' },
    { id: 'w4201', zh: '家乡',   py: 'jia1xiang1',    meaning: '고향', level: 4, category: 'country', hanja: '' },

    /* ── 교통·길 ───────────────────────────────────────────── */
    { id: 'w4202', zh: '上车', py: 'shang4che1',  meaning: '차에 타다', level: 3, category: 'transport', hanja: '' },
    { id: 'w4203', zh: '下车', py: 'xia4che1',    meaning: '차에서 내리다', level: 3, category: 'transport', hanja: '' },
    { id: 'w4204', zh: '走路', py: 'zou3lu4',     meaning: '걷다', level: 3, category: 'transport', hanja: '' },
    { id: 'w4205', zh: '车票', py: 'che1piao4',   meaning: '차표', level: 3, category: 'transport', hanja: '' },
    { id: 'w4206', zh: '方向', py: 'fang1xiang4', meaning: '방향', level: 4, category: 'transport', hanja: '방향' },

    /* ── 숫자·양사 / 기능어 / 부사 ─────────────────────────── */
    { id: 'w4207', zh: '号码',     py: 'hao4ma3',         meaning: '번호', level: 4, category: 'number', hanja: '' },
    { id: 'w4208', zh: '份',       py: 'fen4',            meaning: '인분, 부(세는 말)', level: 4, category: 'number', hanja: '' },
    { id: 'w4209', zh: '什么时候', py: 'shen2me5shi2hou5', meaning: '언제', level: 2, category: 'function', hanja: '' },
    { id: 'w4210', zh: '还有',     py: 'hai2you3',        meaning: '그리고, 또', level: 3, category: 'adverb', hanja: '' }

  ]);
})();
