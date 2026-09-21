# audio/ — 사람이 녹음한 중국어 소리

이 폴더의 mp3는 **CC BY-SA로 배포**된다. 앱을 재배포할 때 아래 표기와 같은 라이선스를 유지해야 한다.

- 원 저장소: **audio-cmn** <https://github.com/hugolpz/audio-cmn>
- 음절 녹음(`syl/`, 1604개): **Chen Wang**
- 단어·글자 녹음(`word/`, 870개): **Yue Tan** — Shtooka `cmn-caen-tan` 팩 <http://packs.shtooka.net/cmn-caen-tan/readme.txt>
- 수집·정리·압축·파일명: **Hugo Lopez** (PLIDAM, INALCO) / 녹음 소프트웨어: **Nicolas Vion**
- 라이선스: **CC BY-SA** <https://creativecommons.org/licenses/by-sa/4.0/>
  (원 저장소 README는 버전 없이 "CC-by-sa"로만 밝힌다.)

## 가공 내용

**파일명 변경만 했다.** 소리 자체는 원본 `24k-abr` 판 그대로이며 자르거나 고치지 않았다.

- `syl/<음절+성조>.mp3` ← `24k-abr/syllabs/cmn-<성조병음>.mp3`
  (우리 표기는 PRD 4.1을 따른다: ü는 `v`, j·q·x·y 뒤는 `u`. 원본의 `cmn-jv4.mp3`는 `ju4.mp3`가 된다.)
- `word/<id>.mp3` ← `24k-abr/hsk/cmn-<한자>.mp3`
  (한자 파일명을 피하려고 `Chinote.words`의 id(`w0001`), id가 없는 성조 예시는 코드포인트 hex(`4eca-5929`)로 바꿨다.)

색인은 `js/data/audio-index.js`, 만드는 도구는 `tools/build-audio.js`다.
원본 파일은 저장소에 넣지 않고 OS 임시 폴더에만 둔다.
