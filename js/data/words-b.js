/* 단어 데이터 B — 난이도 3 (HSK 2급 범위에서 새로 나오는 어휘). PRD 4.1·4.5. */
(function () {
  window.Chinote = window.Chinote || {};
  Chinote.words = (Chinote.words || []).concat([
    /* 인사·기본 표현 */
    { id:'w1003', zh:'不好意思', py:'bu4hao3yi4si5', meaning:'미안합니다, 쑥스럽다', level:3, category:'greeting', hanja:'' },

    /* 대명사·지시어 */
    { id:'w1008', zh:'别人', py:'bie2ren2', meaning:'다른 사람, 남', level:3, category:'pronoun', hanja:'' },

    /* 숫자·양사 */
    { id:'w1016', zh:'第一', py:'di4yi1', meaning:'첫 번째, 제일', level:3, category:'number', hanja:'제일' },
    { id:'w1018', zh:'件', py:'jian4', meaning:'벌, 건(옷·일을 세는 말)', level:3, category:'number', hanja:'' },
    { id:'w1020', zh:'条', py:'tiao2', meaning:'가늘고 긴 것을 세는 말', level:3, category:'number', hanja:'' },
    { id:'w1021', zh:'位', py:'wei4', meaning:'분(사람을 높여 세는 말)', level:3, category:'number', hanja:'' },

    /* 시간·날짜 */
    { id:'w1028', zh:'以前', py:'yi3qian2', meaning:'이전, 예전', level:3, category:'time', hanja:'이전' },
    { id:'w1029', zh:'以后', py:'yi3hou4', meaning:'이후, 나중에', level:3, category:'time', hanja:'이후' },
    { id:'w1030', zh:'一会儿', py:'yi2hui4r5', meaning:'잠시, 곧', level:3, category:'time', hanja:'' },
    { id:'w1031', zh:'后来', py:'hou4lai2', meaning:'그 뒤에, 나중에', level:3, category:'time', hanja:'' },
    { id:'w1032', zh:'每天', py:'mei3tian1', meaning:'매일', level:3, category:'time', hanja:'' },
    { id:'w1033', zh:'周末', py:'zhou1mo4', meaning:'주말', level:3, category:'time', hanja:'주말' },

    /* 사람·가족 */
    { id:'w1040', zh:'爷爷', py:'ye2ye5', meaning:'할아버지', level:3, category:'people', hanja:'' },
    { id:'w1041', zh:'奶奶', py:'nai3nai5', meaning:'할머니', level:3, category:'people', hanja:'' },
    { id:'w1042', zh:'叔叔', py:'shu1shu5', meaning:'삼촌, 아저씨', level:3, category:'people', hanja:'' },
    { id:'w1043', zh:'阿姨', py:'a1yi2', meaning:'이모, 아주머니', level:3, category:'people', hanja:'' },
    { id:'w1046', zh:'家人', py:'jia1ren2', meaning:'가족', level:3, category:'people', hanja:'' },
    { id:'w1047', zh:'男', py:'nan2', meaning:'남자의, 남성', level:3, category:'people', hanja:'' },
    { id:'w1048', zh:'女', py:'nv3', meaning:'여자의, 여성', level:3, category:'people', hanja:'' },

    /* 연애·결혼 */
    { id:'w1050', zh:'妻子', py:'qi1zi5', meaning:'아내', level:3, category:'love', hanja:'' },
    { id:'w1051', zh:'丈夫', py:'zhang4fu5', meaning:'남편', level:3, category:'love', hanja:'' },
    { id:'w1052', zh:'结婚', py:'jie2hun1', meaning:'결혼하다', level:3, category:'love', hanja:'결혼' },
    { id:'w1053', zh:'男朋友', py:'nan2peng2you5', meaning:'남자친구', level:3, category:'love', hanja:'' },
    { id:'w1054', zh:'女朋友', py:'nv3peng2you5', meaning:'여자친구', level:3, category:'love', hanja:'' },

    /* 몸·건강 */
    { id:'w1055', zh:'身体', py:'shen1ti3', meaning:'몸, 신체', level:3, category:'body', hanja:'신체' },
    { id:'w1057', zh:'头', py:'tou2', meaning:'머리', level:3, category:'body', hanja:'' },
    { id:'w1059', zh:'嘴', py:'zui3', meaning:'입', level:3, category:'body', hanja:'' },
    { id:'w1060', zh:'疼', py:'teng2', meaning:'아프다', level:3, category:'body', hanja:'' },
    { id:'w1061', zh:'感冒', py:'gan3mao4', meaning:'감기에 걸리다', level:3, category:'body', hanja:'' },
    { id:'w1064', zh:'健康', py:'jian4kang1', meaning:'건강하다', level:3, category:'body', hanja:'건강' },
    { id:'w1065', zh:'舒服', py:'shu1fu5', meaning:'편하다, 몸이 개운하다', level:3, category:'body', hanja:'' },

    /* 감정·성격 */
    { id:'w1067', zh:'快乐', py:'kuai4le4', meaning:'즐겁다', level:3, category:'feeling', hanja:'' },
    { id:'w1069', zh:'担心', py:'dan1xin1', meaning:'걱정하다', level:3, category:'feeling', hanja:'' },
    { id:'w1070', zh:'害怕', py:'hai4pa4', meaning:'무서워하다', level:3, category:'feeling', hanja:'' },
    { id:'w1071', zh:'有意思', py:'you3yi4si5', meaning:'재미있다', level:3, category:'feeling', hanja:'' },

    /* 음식·음료 */
    { id:'w1075', zh:'西瓜', py:'xi1gua1', meaning:'수박', level:3, category:'food', hanja:'' },
    { id:'w1077', zh:'牛肉', py:'niu2rou4', meaning:'소고기', level:3, category:'food', hanja:'' },
    { id:'w1078', zh:'鱼', py:'yu2', meaning:'물고기, 생선', level:3, category:'food', hanja:'' },
    { id:'w1080', zh:'饺子', py:'jiao3zi5', meaning:'만두(교자)', level:3, category:'food', hanja:'' },
    { id:'w1081', zh:'汤', py:'tang1', meaning:'국, 탕', level:3, category:'food', hanja:'' },
    { id:'w1082', zh:'酒', py:'jiu3', meaning:'술', level:3, category:'food', hanja:'' },
    { id:'w1084', zh:'好喝', py:'hao3he1', meaning:'맛있다(마시는 것)', level:3, category:'food', hanja:'' },

    /* 식당·주문 */
    { id:'w1086', zh:'服务员', py:'fu2wu4yuan2', meaning:'종업원', level:3, category:'restaurant', hanja:'' },
    { id:'w1087', zh:'菜单', py:'cai4dan1', meaning:'메뉴판', level:3, category:'restaurant', hanja:'' },
    { id:'w1088', zh:'筷子', py:'kuai4zi5', meaning:'젓가락', level:3, category:'restaurant', hanja:'' },

    /* 쇼핑·돈 */
    { id:'w1092', zh:'试', py:'shi4', meaning:'해 보다, 입어 보다', level:3, category:'shopping', hanja:'' },

    /* 교통·길 */
    { id:'w1094', zh:'公共汽车', py:'gong1gong4qi4che1', meaning:'버스', level:3, category:'transport', hanja:'' },
    { id:'w1096', zh:'火车站', py:'huo3che1zhan4', meaning:'기차역', level:3, category:'transport', hanja:'' },
    { id:'w1098', zh:'开车', py:'kai1che1', meaning:'운전하다', level:3, category:'transport', hanja:'' },

    /* 장소·건물 */
    { id:'w1100', zh:'教室', py:'jiao4shi4', meaning:'교실', level:3, category:'place', hanja:'교실' },
    { id:'w1102', zh:'左边', py:'zuo3bian5', meaning:'왼쪽', level:3, category:'place', hanja:'' },
    { id:'w1103', zh:'右边', py:'you4bian5', meaning:'오른쪽', level:3, category:'place', hanja:'' },
    { id:'w1105', zh:'中间', py:'zhong1jian1', meaning:'중간, 가운데', level:3, category:'place', hanja:'중간' },
    { id:'w1106', zh:'附近', py:'fu4jin4', meaning:'부근, 근처', level:3, category:'place', hanja:'부근' },
    { id:'w1107', zh:'房子', py:'fang2zi5', meaning:'집, 건물', level:3, category:'place', hanja:'' },

    /* 숙소 */
    { id:'w1108', zh:'宾馆', py:'bin1guan3', meaning:'호텔', level:3, category:'hotel', hanja:'' },

    /* 여행·구경 */
    { id:'w1111', zh:'旅游', py:'lv3you2', meaning:'여행하다', level:3, category:'travel', hanja:'' },
    { id:'w1113', zh:'照片', py:'zhao4pian4', meaning:'사진', level:3, category:'travel', hanja:'' },

    /* 자연·날씨 */
    { id:'w1114', zh:'晴', py:'qing2', meaning:'맑다', level:3, category:'nature', hanja:'' },
    { id:'w1115', zh:'阴', py:'yin1', meaning:'흐리다', level:3, category:'nature', hanja:'' },
    { id:'w1117', zh:'太阳', py:'tai4yang2', meaning:'해, 태양', level:3, category:'nature', hanja:'태양' },
    { id:'w1118', zh:'山', py:'shan1', meaning:'산', level:3, category:'nature', hanja:'산' },
    { id:'w1119', zh:'海', py:'hai3', meaning:'바다', level:3, category:'nature', hanja:'' },

    /* 집·물건 */
    { id:'w1123', zh:'报纸', py:'bao4zhi3', meaning:'신문', level:3, category:'home', hanja:'' },
    { id:'w1124', zh:'灯', py:'deng1', meaning:'등, 불', level:3, category:'home', hanja:'' },
    { id:'w1125', zh:'包', py:'bao1', meaning:'가방', level:3, category:'home', hanja:'' },
    { id:'w1126', zh:'钱包', py:'qian2bao1', meaning:'지갑', level:3, category:'home', hanja:'' },

    /* 옷·색 */
    { id:'w1130', zh:'黑', py:'hei1', meaning:'검다, 검은색', level:3, category:'clothes', hanja:'' },
    { id:'w1131', zh:'红', py:'hong2', meaning:'빨갛다, 빨간색', level:3, category:'clothes', hanja:'' },
    { id:'w1132', zh:'蓝', py:'lan2', meaning:'파랗다, 파란색', level:3, category:'clothes', hanja:'' },
    { id:'w1133', zh:'黄', py:'huang2', meaning:'노랗다, 노란색', level:3, category:'clothes', hanja:'' },
    { id:'w1134', zh:'绿', py:'lv4', meaning:'푸르다, 초록색', level:3, category:'clothes', hanja:'' },
    { id:'w1135', zh:'鞋', py:'xie2', meaning:'신발', level:3, category:'clothes', hanja:'' },
    { id:'w1136', zh:'帽子', py:'mao4zi5', meaning:'모자', level:3, category:'clothes', hanja:'' },

    /* 일·직장 */
    { id:'w1137', zh:'公司', py:'gong1si1', meaning:'회사', level:3, category:'work', hanja:'' },
    { id:'w1140', zh:'同事', py:'tong2shi4', meaning:'동료', level:3, category:'work', hanja:'' },
    { id:'w1141', zh:'事情', py:'shi4qing5', meaning:'일, 사건', level:3, category:'work', hanja:'' },

    /* 공부·언어 */
    { id:'w1143', zh:'题', py:'ti2', meaning:'문제(시험 문제)', level:3, category:'study', hanja:'' },
    { id:'w1144', zh:'问题', py:'wen4ti2', meaning:'문제, 질문', level:3, category:'study', hanja:'문제' },
    { id:'w1146', zh:'教', py:'jiao1', meaning:'가르치다', level:3, category:'study', hanja:'' },
    { id:'w1147', zh:'练习', py:'lian4xi2', meaning:'연습하다', level:3, category:'study', hanja:'연습' },
    { id:'w1148', zh:'铅笔', py:'qian1bi3', meaning:'연필', level:3, category:'study', hanja:'연필' },

    /* 취미·여가 */
    { id:'w1150', zh:'唱歌', py:'chang4ge1', meaning:'노래하다', level:3, category:'hobby', hanja:'' },
    { id:'w1151', zh:'跳舞', py:'tiao4wu3', meaning:'춤추다', level:3, category:'hobby', hanja:'' },
    { id:'w1152', zh:'跑步', py:'pao3bu4', meaning:'달리기하다', level:3, category:'hobby', hanja:'' },
    { id:'w1153', zh:'游泳', py:'you2yong3', meaning:'수영하다', level:3, category:'hobby', hanja:'' },
    { id:'w1154', zh:'运动', py:'yun4dong4', meaning:'운동하다', level:3, category:'hobby', hanja:'운동' },
    { id:'w1155', zh:'音乐', py:'yin1yue4', meaning:'음악', level:3, category:'hobby', hanja:'음악' },
    { id:'w1156', zh:'足球', py:'zu2qiu2', meaning:'축구', level:3, category:'hobby', hanja:'' },
    { id:'w1157', zh:'篮球', py:'lan2qiu2', meaning:'농구', level:3, category:'hobby', hanja:'' },

    /* 휴대폰·인터넷 */

    /* 나라·고향 */

    /* 동사 */
    { id:'w1163', zh:'帮助', py:'bang1zhu4', meaning:'돕다', level:3, category:'verb', hanja:'' },
    { id:'w1164', zh:'出', py:'chu1', meaning:'나가다, 나오다', level:3, category:'verb', hanja:'' },
    { id:'w1172', zh:'应该', py:'ying1gai1', meaning:'~해야 한다', level:3, category:'verb', hanja:'' },
    { id:'w1173', zh:'让', py:'rang4', meaning:'~하게 하다, 시키다', level:3, category:'verb', hanja:'' },
    { id:'w1183', zh:'准备', py:'zhun3bei4', meaning:'준비하다', level:3, category:'verb', hanja:'준비' },
    { id:'w1188', zh:'完', py:'wan2', meaning:'끝나다, 다 ~하다', level:3, category:'verb', hanja:'' },
    { id:'w1191', zh:'带', py:'dai4', meaning:'지니다, 데리고 가다', level:3, category:'verb', hanja:'' },
    { id:'w1193', zh:'放', py:'fang4', meaning:'놓다, 두다', level:3, category:'verb', hanja:'' },
    { id:'w1195', zh:'忘记', py:'wang4ji4', meaning:'잊다', level:3, category:'verb', hanja:'' },
    { id:'w1196', zh:'记得', py:'ji4de5', meaning:'기억하고 있다', level:3, category:'verb', hanja:'' },
    { id:'w1197', zh:'决定', py:'jue2ding4', meaning:'결정하다', level:3, category:'verb', hanja:'결정' },
    { id:'w1199', zh:'聊天', py:'liao2tian1', meaning:'수다 떨다, 이야기 나누다', level:3, category:'verb', hanja:'' },

    /* 형용사 */
    { id:'w1201', zh:'短', py:'duan3', meaning:'짧다', level:3, category:'adjective', hanja:'' },
    { id:'w1207', zh:'旧', py:'jiu4', meaning:'낡다, 오래되다', level:3, category:'adjective', hanja:'' },
    { id:'w1212', zh:'胖', py:'pang4', meaning:'뚱뚱하다', level:3, category:'adjective', hanja:'' },
    { id:'w1213', zh:'瘦', py:'shou4', meaning:'마르다', level:3, category:'adjective', hanja:'' },
    { id:'w1214', zh:'干净', py:'gan1jing4', meaning:'깨끗하다', level:3, category:'adjective', hanja:'' },
    { id:'w1216', zh:'容易', py:'rong2yi4', meaning:'쉽다', level:3, category:'adjective', hanja:'' },
    { id:'w1217', zh:'简单', py:'jian3dan1', meaning:'간단하다', level:3, category:'adjective', hanja:'간단' },
    { id:'w1218', zh:'重要', py:'zhong4yao4', meaning:'중요하다', level:3, category:'adjective', hanja:'중요' },

    /* 부사·접속 */
    { id:'w1222', zh:'再', py:'zai4', meaning:'다시, 또', level:3, category:'adverb', hanja:'' },
    { id:'w1227', zh:'已经', py:'yi3jing1', meaning:'이미, 벌써', level:3, category:'adverb', hanja:'' },
    { id:'w1229', zh:'正在', py:'zheng4zai4', meaning:'~하고 있는 중이다', level:3, category:'adverb', hanja:'' },
    { id:'w1230', zh:'只', py:'zhi3', meaning:'단지, ~만', level:3, category:'adverb', hanja:'' },
    { id:'w1231', zh:'一定', py:'yi2ding4', meaning:'반드시, 꼭', level:3, category:'adverb', hanja:'' },
    { id:'w1232', zh:'马上', py:'ma3shang4', meaning:'곧, 바로', level:3, category:'adverb', hanja:'' },
    { id:'w1233', zh:'特别', py:'te4bie2', meaning:'특별히, 아주', level:3, category:'adverb', hanja:'특별' },
    { id:'w1234', zh:'比较', py:'bi3jiao4', meaning:'비교적, 꽤', level:3, category:'adverb', hanja:'' },
    { id:'w1235', zh:'更', py:'geng4', meaning:'더, 더욱', level:3, category:'adverb', hanja:'' },
    { id:'w1236', zh:'有点儿', py:'you3dian3r5', meaning:'조금(마음에 안 들 때)', level:3, category:'adverb', hanja:'' },
    { id:'w1237', zh:'虽然', py:'sui1ran2', meaning:'비록 ~이지만', level:3, category:'adverb', hanja:'' },
    { id:'w1238', zh:'但是', py:'dan4shi4', meaning:'그러나, 하지만', level:3, category:'adverb', hanja:'' },
    { id:'w1240', zh:'所以', py:'suo3yi3', meaning:'그래서', level:3, category:'adverb', hanja:'' },
    { id:'w1241', zh:'而且', py:'er2qie3', meaning:'게다가', level:3, category:'adverb', hanja:'' },
    { id:'w1242', zh:'还是', py:'hai2shi5', meaning:'아니면; 그래도 ~하는 게 낫다', level:3, category:'adverb', hanja:'' },
    { id:'w1243', zh:'然后', py:'ran2hou4', meaning:'그런 다음, 그러고 나서', level:3, category:'adverb', hanja:'' },

    /* 조사·의문사·기능어 */
    { id:'w1245', zh:'得', py:'de5', meaning:'(동사 뒤) 정도를 이어 주는 말', level:3, category:'function', hanja:'' },
    { id:'w1246', zh:'过', py:'guo5', meaning:'(동사 뒤) ~한 적 있다', level:3, category:'function', hanja:'' },
    { id:'w1247', zh:'着', py:'zhe5', meaning:'(동사 뒤) ~하고 있다, ~한 채로', level:3, category:'function', hanja:'' },
    { id:'w1248', zh:'比', py:'bi3', meaning:'~보다(비교)', level:3, category:'function', hanja:'' },
    { id:'w1250', zh:'离', py:'li2', meaning:'~에서(떨어진 거리)', level:3, category:'function', hanja:'' },
    { id:'w1251', zh:'往', py:'wang3', meaning:'~쪽으로', level:3, category:'function', hanja:'' },

    /* 곤란할 때 */
    { id:'w1255', zh:'帮忙', py:'bang1mang2', meaning:'도와주다, 거들다', level:3, category:'emergency', hanja:'' },
    { id:'w1256', zh:'小心', py:'xiao3xin1', meaning:'조심하다', level:3, category:'emergency', hanja:'' }
  ]);
})();
