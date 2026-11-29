# 차이나 노트 (China Note)

중국어를 처음 배우는 한국인을 위한 학습 웹앱입니다.
**성조 → 병음 → 한자 기초 → 단어 → 문장** 순서로, 한자를 전혀 몰라도 시작할 수 있게 만들었습니다. 중국 본토 기준(간체자, 보통화)입니다.

**바로 쓰기 → https://brojang-home.github.io/chinanote/**

설치나 회원가입 없이 브라우저에서 바로 열립니다. 서버 없이 기기 안에서만 동작하고, 한 번 열어 두면 오프라인에서도 쓸 수 있습니다.

## 무엇을 할 수 있나

| 메뉴 | 내용 |
|---|---|
| **① 성조** | 성조 5개(1~4성 + 경성)를 음높이 그래프와 한국어 말투 비유로 배우고, 소리를 듣고 맞히고, 두 음절 성조 조합을 연습합니다. |
| **② 병음** | 성모·운모 표, 한국인이 헷갈리는 소리 비교(zh·j·z, ü·u, -n·-ng 등), 성모 × 운모 음절표. |
| **③ 한자 기초** | 한자가 만들어지는 원리, 기본 획 8개, 부수 100개와 획순 애니메이션. |
| **④ 단어** | 단어 1,132개를 난이도와 분류로 골라 카드로 익힙니다. 한국 한자어와 같은 말이면 함께 보여 줍니다. |
| **⑤ 문장** | 짧은 문장 475개. 여행 장면과 삶 이야기 장면으로 나뉘고, 글자마다 병음이 붙습니다. |

그 밖에:

- **사람 목소리 녹음** — 음절과 단어는 원어민 녹음을 먼저 재생하고, 없을 때만 기기 음성 합성(TTS)을 씁니다.
- **속도 3단계** — 같은 소리를 다시 누르면 느리게 → 중간 → 보통으로 바뀝니다.
- **성조 색** — 병음을 성조별 색으로 칠해 눈으로도 구분합니다.
- **AI에게 물어보기** — 단어·문장 카드에서 질문 프롬프트를 만들어 복사하거나 Claude로 엽니다.
- **라이트 / 다크 테마**, **홈 화면에 추가(PWA)**

학습 설정은 브라우저(localStorage)에만 저장되며, 외부로 보내는 데이터는 없습니다.

## 내 컴퓨터에서 실행하기

저장소를 내려받은 폴더에서 `python3 -m http.server 8000` 을 실행한 뒤 http://localhost:8000 을 엽니다. `index.html` 을 바로 열어도 동작합니다.

이 저장소는 배포 전용입니다. `main` 브랜치에 올리면 GitHub Pages가 그대로 배포합니다.

## 포함된 외부 자료와 라이선스

- **획순 데이터** `js/data/strokes.js` — [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) `graphics.txt`에서 추출. Arphic PL KaitiM GB / Arphic PL UKai 글꼴에서 온 데이터, © Arphic Technology, **Arphic Public License**. 이 파일은 같은 라이선스를 따릅니다.
- **녹음 음성** `audio/` — [audio-cmn](https://github.com/hugolpz/audio-cmn). 음절 Chen Wang, 단어 Yue Tan, 수집·정리 Hugo Lopez / Shtooka 프로젝트, **[CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/)**. 가공은 파일명 변경뿐이며 이 폴더의 mp3는 같은 조건으로 배포됩니다. 자세한 표기는 [`audio/README.md`](audio/README.md).
- **글꼴** — Pretendard, SIL Open Font License 1.1 ([`fonts/LICENSES.md`](fonts/LICENSES.md)).
