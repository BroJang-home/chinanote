/* 설정 화면 (#/settings, PRD 3.10). 메인 상단 설정 버튼으로 들어온다.
 * 뒤로/홈은 메인(#/)으로 돌아간다(라우터 기본 동작, 별도 처리 불필요).
 * 저장 키(모두 Chinote.store/Chinote.settings, 'chinote.' 접두사가 자동으로 붙는다):
 *   theme    : 'light' | 'dark' (기본 'light', Chinote.theme가 관리)
 *   ttsRate  : 'slow' | 'mid' | 'normal' (기본 'slow', PRD 3.8. 예전 'slow'/'normal' 값과 호환)
 *   ttsVoice : 고른 음성의 voiceURI 또는 name (기본 없음 = 자동, Chinote.tts.setVoice가 관리)
 *   audioSource : 'auto' | 'tts' — 녹음 우선 / 기기 음성만 (기본 'auto', PRD 3.8)
 *   showKo   : true | false, 한글 발음 표시 (기본 true) */
(function () {
  'use strict';
  window.Chinote = window.Chinote || {};
  var Chinote = window.Chinote;

  var AUDIO_CACHE_NAME = 'chinote-audio-v1';
  var OFFLINE_CONCURRENCY = 4;

  function offlineAudioAvailable() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return false;
    if (!window.caches || !navigator.serviceWorker || !navigator.serviceWorker.controller) return false;
    return typeof Chinote.audioFiles === 'function' && Chinote.audioFiles().length > 0;
  }

  /* 서비스 워커가 있을 때만 쓰는 상자. 조건이 안 맞으면 null(화면에 아무것도 안 붙는다). */
  function buildOfflineAudioBox() {
    if (!offlineAudioAvailable()) return null;
    var files = Chinote.audioFiles();

    var box = document.createElement('div');
    box.className = 'settings-offline-audio';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-secondary settings-offline-btn';
    btn.textContent = '오프라인용 소리 모두 받기';
    box.appendChild(btn);

    var status = document.createElement('p');
    status.className = 'settings-offline-status';
    status.setAttribute('aria-live', 'polite');
    status.textContent = '녹음 파일 ' + files.length + '개 (약 ' + Math.round(files.length * 4.3 / 1024) + 'MB)';
    box.appendChild(status);

    btn.addEventListener('click', function () {
      btn.disabled = true;
      var total = files.length, done = 0, failed = 0, idx = 0;
      status.textContent = '받는 중… 0 / ' + total;

      window.caches.open(AUDIO_CACHE_NAME).then(function (cache) {
        function next() {
          if (idx >= total) return Promise.resolve();
          var url = files[idx++];
          return cache.match(url).then(function (hit) {
            return hit ? null : cache.add(url);
          }).catch(function () { failed++; }).then(function () {
            done++;
            if (done % 20 === 0 || done === total) status.textContent = '받는 중… ' + done + ' / ' + total;
            return next();
          });
        }
        var runners = [];
        for (var i = 0; i < Math.min(OFFLINE_CONCURRENCY, total); i++) runners.push(next());
        return Promise.all(runners);
      }).then(function () {
        status.textContent = failed
          ? '소리 ' + (total - failed) + '개를 받았어요. ' + failed + '개는 실패했어요(인터넷 연결 후 다시 시도해 보세요)'
          : '오프라인에서도 소리가 나와요 (' + total + '개)';
        btn.disabled = false;
      }).catch(function () {
        status.textContent = '소리를 받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요';
        btn.disabled = false;
      });
    });

    return box;
  }

  function render(container) {
    var wrap = document.createElement('div');
    wrap.className = 'settings-page-view view-fade';

    var list = Chinote.ui.rowList();

    /* 테마: 라이트/다크 세그먼트 컨트롤 */
    var themeSegmented = Chinote.ui.segmented('settings-theme', [
      { value: 'light', label: '라이트' },
      { value: 'dark', label: '다크' }
    ], Chinote.theme.get(), function (v) { Chinote.theme.set(v); });
    themeSegmented.style.minWidth = '160px';

    list.appendChild(Chinote.ui.row({
      title: '테마',
      control: themeSegmented
    }));

    /* 소리: 녹음 우선(기본) | 기기 음성만 (PRD 3.8) */
    var sourceSegmented = Chinote.ui.segmented('settings-audio-source', [
      { value: 'auto', label: '녹음 우선' },
      { value: 'tts', label: '기기 음성만' }
    ], Chinote.settings.get('audioSource'), function (v) {
      Chinote.settings.set('audioSource', v);
      if (Chinote.tts && typeof Chinote.tts.stop === 'function') Chinote.tts.stop();
    });
    sourceSegmented.style.minWidth = '200px';

    list.appendChild(Chinote.ui.row({
      title: '소리',
      desc: '성조·병음·일부 단어는 사람이 녹음한 소리로 들려줘요. 문장은 기기 음성으로 읽어요',
      control: sourceSegmented
    }));

    /* 소리 속도: 느리게(기본) | 중간 | 보통 (PRD 3.8) */
    var rateSegmented = Chinote.ui.segmented('settings-tts-rate', [
      { value: 'slow', label: '느리게' },
      { value: 'mid', label: '중간' },
      { value: 'normal', label: '보통' }
    ], Chinote.settings.get('ttsRate'), function (v) { Chinote.settings.set('ttsRate', v); });
    rateSegmented.style.minWidth = '200px';

    list.appendChild(Chinote.ui.row({
      title: '소리 속도',
      desc: '단어·문장을 읽어주는 빠르기. 같은 글자를 8초 안에 다시 누르면 다음 속도로 넘어가요',
      control: rateSegmented
    }));

    /* 음성 고르기: 자동 + zh-CN 계열 음성 목록. 누르면 목록 모달(PRD 3.8) */
    var voiceRow = Chinote.ui.row({
      title: '음성',
      desc: currentVoiceLabel(),
      chevron: true,
      onClick: function () { openVoiceModal(); }
    });
    list.appendChild(voiceRow);

    function currentVoiceLabel() {
      var pref = Chinote.settings.get('ttsVoice');
      if (!pref) return '자동';
      var voices = Chinote.tts.listVoices ? Chinote.tts.listVoices() : [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].voiceURI === pref || voices[i].name === pref) return voices[i].name;
      }
      return '자동';
    }

    function refreshVoiceDesc() {
      var descEl = voiceRow.querySelector('.row-desc');
      if (descEl) descEl.textContent = currentVoiceLabel();
    }

    /* 음성 목록 모달: 자동 + 음성 이름들, 각 항목에 들어 보기 버튼 + 선택 표시 */
    function openVoiceModal() {
      Chinote.ui.openModal(function (dialog, close) {
        dialog.classList.add('voice-modal');
        var title = document.createElement('h2');
        title.className = 'guide-title';
        title.textContent = '음성 고르기';
        dialog.appendChild(title);

        var list2 = document.createElement('div');
        list2.className = 'voice-option-list';
        dialog.appendChild(list2);

        var voices = Chinote.tts.listVoices ? Chinote.tts.listVoices() : [];
        var current = Chinote.settings.get('ttsVoice') || '';

        function buildOption(value, label) {
          var row = document.createElement('div');
          row.className = 'voice-option' + (value === current ? ' selected' : '');

          var main = document.createElement('button');
          main.type = 'button';
          main.className = 'voice-option-main';
          var name = document.createElement('span');
          name.className = 'voice-option-name';
          name.textContent = label;
          main.appendChild(name);
          if (value === current) {
            var check = document.createElement('span');
            check.className = 'voice-option-check';
            check.textContent = '선택됨';
            main.appendChild(check);
          }
          main.addEventListener('click', function () {
            Chinote.tts.setVoice(value);
            refreshVoiceDesc();
            close();
          });
          row.appendChild(main);

          var tryBtn = document.createElement('button');
          tryBtn.type = 'button';
          tryBtn.className = 'voice-option-try';
          tryBtn.textContent = '들어 보기';
          tryBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            /* 음성을 고르는 자리이므로 녹음이 아니라 그 기기 음성으로만 들려준다 */
            Chinote.tts.speakOrNotify('你好，欢迎来到中国。', { noCycle: true, forceTts: true });
          });
          row.appendChild(tryBtn);

          return row;
        }

        function renderOptions() {
          list2.innerHTML = '';
          list2.appendChild(buildOption('', '자동'));
          voices.forEach(function (v) {
            list2.appendChild(buildOption(v.voiceURI || v.name, v.name));
          });
          if (!voices.length) {
            var empty = document.createElement('p');
            empty.className = 'empty-notice';
            empty.textContent = '이 기기에서 중국어 음성을 찾지 못했어요. 잠시 후 다시 열어 보세요.';
            list2.appendChild(empty);
          }
        }
        renderOptions();

        /* 음성 목록이 늦게(onvoiceschanged) 채워지는 기기 대응 - 모달이 열려 있는 동안만 듣는다 */
        function onVoicesReady() {
          voices = Chinote.tts.listVoices ? Chinote.tts.listVoices() : [];
          renderOptions();
        }
        Chinote.tts.onReady(onVoicesReady);
        voiceModalCleanup = function () { Chinote.tts.offReady(onVoicesReady); };
      }, { wide: true, scroll: true, onClose: function () {
        if (voiceModalCleanup) { voiceModalCleanup(); voiceModalCleanup = null; }
      } });
    }
    var voiceModalCleanup = null;

    wrap.appendChild(list);

    /* 소리가 기계음 같을 때 기기별 고품질 음성 안내(PRD 3.8) - 접이식 아닌 짧은 안내문 */
    var voiceHelp = document.createElement('div');
    voiceHelp.className = 'settings-voice-help';
    [
      '소리가 기계음 같으면',
      'Windows: Edge 브라우저로 열면 ‘Natural’ 음성을 쓸 수 있어요',
      'Android: 설정 → 텍스트 음성 변환 → Google 음성 데이터에서 중국어 내려받기',
      'iPhone·Mac: 설정 → 손쉬운 사용 → 음성 콘텐츠 → 음성에서 중국어 고품질 음성 내려받기'
    ].forEach(function (line, i) {
      var p = document.createElement('p');
      p.className = 'settings-voice-help-line' + (i === 0 ? ' is-lead' : '');
      p.textContent = line;
      voiceHelp.appendChild(p);
    });
    wrap.appendChild(voiceHelp);

    /* 오프라인용 소리 모두 받기 (PRD 3.8): 서비스 워커가 잡고 있을 때만 의미가 있으므로
     * SW가 활성일 때만 보인다(file://·localhost에서는 숨긴다). 색인의 mp3를 동시 4개씩
     * caches에 담는다 — 앱 데이터를 fetch로 읽는 것이 아니라 캐시에 미리 넣는 일이다. */
    var offline = buildOfflineAudioBox();
    if (offline) wrap.appendChild(offline);

    var list2 = Chinote.ui.rowList();

    /* 한글 발음 표시: 켬(기본) | 끔 (PRD 3.5) */
    var koSegmented = Chinote.ui.segmented('settings-show-ko', [
      { value: true, label: '켬' },
      { value: false, label: '끔' }
    ], Chinote.settings.get('showKo'), function (v) { Chinote.settings.set('showKo', v); });
    koSegmented.style.minWidth = '160px';

    list2.appendChild(Chinote.ui.row({
      title: '한글 발음 표시',
      desc: '보조 표기일 뿐, 성조와 zh/j/z 구분은 적을 수 없어요',
      control: koSegmented
    }));

    /* 정보·출처로 이동 */
    list2.appendChild(Chinote.ui.row({
      href: '#/about',
      title: '정보·출처',
      desc: '데이터 기준 자료, 저작자 표시',
      chevron: true
    }));

    /* 앱 버전(정보 표시용, 이동 없음) */
    list2.appendChild(Chinote.ui.row({
      title: '앱 버전',
      meta: 'v' + Chinote.version
    }));

    wrap.appendChild(list2);
    container.appendChild(wrap);
  }

  Chinote.views.settings = {
    title: '설정',
    mount: function (container) { render(container); },
    unmount: function () {}
  };
})();
