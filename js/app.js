/* =========================================================
   프랑스어 첫걸음 — application
   ========================================================= */
(() => {
  'use strict';

  const DATA = window.APP_DATA;
  const THEMES = DATA.themes;
  const DAY = 86400000;
  const LS_KEY = 'bonjour-ko-vocab-v1';

  const ICON_SPEAKER = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
  const ICON_SEARCH = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

  /* ---------- 데이터 평탄화 ---------- */
  const WORDS = [];
  THEMES.forEach((theme) => {
    theme.words.forEach((w, i) => {
      WORDS.push(Object.assign({}, w, { id: theme.id + '-' + i, themeId: theme.id, theme: theme }));
    });
  });
  const WORD_MAP = new Map(WORDS.map((w) => [w.id, w]));

  /* ---------- DOM / 유틸 ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const view = document.getElementById('view');

  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function dateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }
  const todayKey = () => dateKey(new Date());

  const themeById = (id) => THEMES.find((t) => t.id === id) || null;
  const themeWords = (id) => WORDS.filter((w) => w.themeId === id);

  function headword(w) {
    if (!w.art) return w.fr;
    return w.art.endsWith("'") ? w.art + w.fr : w.art + ' ' + w.fr;
  }

  const GENDER_LABEL = { m: '남성', f: '여성', p: '복수' };
  function genderChip(w) {
    if (!w.g || !GENDER_LABEL[w.g]) return '';
    return '<span class="gender-chip">' + GENDER_LABEL[w.g] + '</span>';
  }

  /* ---------- 저장소 ---------- */
  const DEFAULT_SETTINGS = { rate: 0.9, voice: '', autoPlay: true, showIpa: true, autoExample: false };

  function defaultStore() {
    return {
      version: 1,
      words: {},
      settings: Object.assign({}, DEFAULT_SETTINGS),
      best: {},
      streak: { count: 0, last: null },
      lastTheme: null
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      const base = defaultStore();
      return {
        version: 1,
        words: parsed.words || {},
        settings: Object.assign({}, base.settings, parsed.settings || {}),
        best: parsed.best || {},
        streak: Object.assign({}, base.streak, parsed.streak || {}),
        lastTheme: parsed.lastTheme || null
      };
    } catch (err) {
      return defaultStore();
    }
  }

  let store = loadStore();

  function persist() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(store)); } catch (err) { /* 저장 불가 환경 무시 */ }
  }

  /* ---------- 단어 상태 / 복습 ---------- */
  function recordOf(id) { return store.words[id] || null; }

  function statusOf(w) {
    const r = recordOf(w.id);
    if (!r) return 'new';
    if (r.due && r.due > Date.now()) return r.s === 'known' ? 'known' : 'learning';
    return 'due';
  }

  const countBy = (status, list = WORDS) => list.filter((w) => statusOf(w) === status).length;

  const INTERVALS = [1, 2, 4, 7, 15];

  function rateWord(id, good) {
    const now = Date.now();
    const r = store.words[id] || { s: 'learning', due: 0, reps: 0 };
    if (!good) {
      r.reps = 0;
      r.s = 'learning';
      r.due = now; // 바로 복습 대기
    } else {
      r.reps = Math.min((r.reps || 0) + 1, INTERVALS.length);
      r.due = now + INTERVALS[r.reps - 1] * DAY;
      r.s = r.reps >= 3 ? 'known' : 'learning';
    }
    store.words[id] = r;
    touchStreak();
    persist();
  }

  function touchStreak() {
    const today = todayKey();
    if (store.streak.last === today) return;
    const yesterday = dateKey(new Date(Date.now() - DAY));
    store.streak.count = store.streak.last === yesterday ? (store.streak.count || 0) + 1 : 1;
    store.streak.last = today;
  }

  function buildSession(themeId) {
    const list = themeWords(themeId);
    const due = list.filter((w) => statusOf(w) === 'due');
    const fresh = list.filter((w) => statusOf(w) === 'new');
    const learning = list.filter((w) => statusOf(w) === 'learning');
    const picked = [];
    const seen = new Set();
    shuffle(due).concat(shuffle(fresh)).forEach((w) => {
      if (!seen.has(w.id)) { seen.add(w.id); picked.push(w); }
    });
    if (picked.length < 8) {
      shuffle(learning).forEach((w) => {
        if (!seen.has(w.id) && picked.length < 8) { seen.add(w.id); picked.push(w); }
      });
    }
    if (!picked.length) return shuffle(list).slice(0, 12).map((w) => w.id);
    return picked.slice(0, 12).map((w) => w.id);
  }

  /* ---------- 음성 ---------- */
  const synth = ('speechSynthesis' in window) ? window.speechSynthesis : null;
  let voices = [];

  function loadVoices() {
    if (!synth) return;
    try { voices = synth.getVoices() || []; } catch (err) { voices = []; }
  }

  function frenchVoices() {
    return voices.filter((v) => /^fr/i.test(v.lang || ''));
  }

  function currentVoice() {
    const list = frenchVoices();
    if (!list.length) return null;
    if (store.settings.voice) {
      const chosen = list.find((v) => v.name === store.settings.voice);
      if (chosen) return chosen;
    }
    return list.find((v) => /fr[-_]FR/i.test(v.lang)) || list[0];
  }

  function speak(text) {
    speakSequence([text]);
  }

  function speakSequence(texts) {
    if (!synth) {
      toast('이 브라우저는 음성 합성을 지원하지 않아요. Chrome, Edge, Safari를 권장해요.');
      return;
    }
    try { synth.cancel(); } catch (err) { /* ignore */ }
    texts.forEach((text) => {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'fr-FR';
      utter.rate = Number(store.settings.rate) || 0.9;
      utter.pitch = 1;
      const voice = currentVoice();
      if (voice) utter.voice = voice;
      try { synth.speak(utter); } catch (err) { toast('음성을 재생하지 못했어요.'); }
    });
  }

  function refreshVoiceOptions() {
    const select = $('#voice-select');
    if (!select) return;
    const list = frenchVoices();
    select.innerHTML = '<option value="">자동 선택</option>' + list.map((v) => (
      '<option value="' + esc(v.name) + '">' + esc(v.name) + ' (' + esc(v.lang) + ')</option>'
    )).join('');
    select.value = store.settings.voice;
  }

  /* ---------- 토스트 ---------- */
  let toastTimer = null;
  function toast(message) {
    const node = $('#toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2800);
  }

  /* ---------- 라우팅 ---------- */
  let session = null;
  let quiz = null;
  let lastRouteKey = null;

  function currentRoute() {
    const hash = (location.hash || '#/').replace(/^#\/?/, '');
    const parts = hash.split('/');
    return { page: parts[0] || 'home', param: parts[1] || null };
  }

  function navigate(path) {
    const target = path === 'home' ? '#/' : '#/' + path;
    if (location.hash === target) render();
    else location.hash = target;
  }

  function updateNav(page) {
    const map = { home: 'home', book: 'book', theme: 'book', study: 'book', quiz: 'quiz', quizrun: 'quiz', settings: 'settings' };
    const active = map[page] || 'home';
    document.querySelectorAll('[data-route]').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-route') === active);
    });
  }

  function render() {
    const route = currentRoute();
    updateNav(route.page);
    const key = route.page + '/' + (route.param || '');
    if (key !== lastRouteKey) {
      window.scrollTo(0, 0);
      lastRouteKey = key;
    }
    switch (route.page) {
      case 'home': renderHome(); break;
      case 'book': renderBook(); break;
      case 'quiz': renderQuizPicker(); break;
      case 'settings': renderSettings(); break;
      case 'theme': renderTheme(route.param); break;
      case 'study': renderStudy(); break;
      case 'quizrun': renderQuiz(); break;
      default: renderHome();
    }
  }

  /* ---------- 홈 ---------- */
  function renderHome() {
    const known = countBy('known');
    const learning = countBy('learning');
    const due = countBy('due');
    const lastTheme = themeById(store.lastTheme) || THEMES[0];
    const streak = store.streak.count || 0;

    view.innerHTML = `
      <div class="wrap">
        <section class="hero">
          <div class="hero-kicker">한국어로 배우는 프랑스어</div>
          <h1>프랑스어, 한 단어씩.<br>매일 조금씩.</h1>
          <p>인사, 숫자, 여행, 자기소개까지 — 대한민국 표준어 화자를 위해 정리한 프랑스어 기초 단어 ${WORDS.length}개. 뜻과 예문, 발음 듣기, 복습까지 한곳에서 학습하세요.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-action="continue">이어서 학습하기</button>
            ${due > 0 ? `<button class="btn btn-ghost-light" type="button" data-action="review">오늘의 복습 ${due}개</button>` : ''}
          </div>
          <div class="hero-meta">
            <span>${streak > 0 ? '🔥 연속 학습 ' + streak + '일' : '오늘 첫 학습을 시작해 보세요'}</span>
            <span>마지막 학습 · ${esc(lastTheme.ko)}</span>
          </div>
        </section>

        <section class="stats">
          <div class="stat blue"><b>${WORDS.length}</b><span>전체 단어</span></div>
          <div class="stat green"><b>${known}</b><span>외운 단어</span></div>
          <div class="stat gold"><b>${learning}</b><span>학습 중</span></div>
          <div class="stat red"><b>${due}</b><span>오늘 복습</span></div>
        </section>
        <p class="stats-note">진행 상황은 학습 카드의 평가와 퀴즈 정답·오답으로 갱신됩니다. 같은 단어를 3번 맞히면 '외운 단어'로 분류돼요.</p>

        ${due > 0 ? `
        <div class="review-banner">
          <div class="rb-text"><span class="rb-emoji">🔁</span><span>복습할 단어가 <b>${due}개</b> 있어요. 잊기 전에 다시 확인해 보세요.</span></div>
          <button class="btn btn-primary btn-sm" type="button" data-action="review">복습 시작</button>
        </div>` : ''}

        <div class="section-head">
          <h2>테마별 단어</h2>
          <span>${THEMES.length}개 테마 · ${WORDS.length}개 단어</span>
        </div>
        <div class="theme-grid">
          ${THEMES.map(themeCardHtml).join('')}
        </div>
      </div>`;
  }

  function themeCardHtml(theme) {
    const words = themeWords(theme.id);
    const known = words.filter((w) => statusOf(w) === 'known').length;
    const pct = words.length ? Math.round((known / words.length) * 100) : 0;
    return `
      <a class="theme-card" href="#/theme/${esc(theme.id)}">
        <div class="theme-top">
          <div class="theme-icon" aria-hidden="true">${theme.icon}</div>
          <div class="theme-titles">
            <h3>${esc(theme.ko)}</h3>
            <p>${esc(theme.fr)}</p>
          </div>
          <span class="theme-count">${words.length}단어</span>
        </div>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <div class="theme-meta"><span>외운 단어 ${known}개</span><span>${pct}%</span></div>
      </a>`;
  }

  /* ---------- 테마 페이지 ---------- */
  function renderTheme(id) {
    const theme = themeById(id);
    if (!theme) { navigate('home'); return; }
    const words = themeWords(id);
    const known = words.filter((w) => statusOf(w) === 'known').length;
    const due = words.filter((w) => statusOf(w) === 'due').length;
    const learning = words.filter((w) => statusOf(w) === 'learning').length;

    view.innerHTML = `
      <div class="wrap">
        <a class="back-link" href="#/">← 홈으로</a>
        <div class="theme-hero">
          <div class="theme-icon lg" aria-hidden="true">${theme.icon}</div>
          <div>
            <h1>${esc(theme.ko)}</h1>
            <p class="fr-title">${esc(theme.fr)}</p>
          </div>
        </div>
        <div class="theme-stats">
          <span class="pill">전체 <b>${words.length}</b>개</span>
          <span class="pill green">외운 <b>${known}</b>개</span>
          <span class="pill">학습 중 <b>${learning}</b>개</span>
          <span class="pill red">복습 <b>${due}</b>개</span>
        </div>
        <div class="tip">
          <span class="tip-icon" aria-hidden="true">💡</span>
          <p>${esc(theme.tip)}</p>
        </div>
        <div class="theme-actions">
          <button class="btn btn-primary" type="button" data-action="study-theme" data-id="${esc(theme.id)}">학습 시작</button>
          <button class="btn btn-secondary" type="button" data-action="quiz-theme" data-id="${esc(theme.id)}">퀴즈 풀기</button>
        </div>
        <div class="section-head">
          <h2>단어 목록</h2>
          <span>${words.length}개</span>
        </div>
        <div class="word-list">
          ${words.map(wordRowHtml).join('')}
        </div>
      </div>`;
  }

  function wordRowHtml(w) {
    const status = statusOf(w);
    const statusLabel = { new: '새 단어', learning: '학습 중', known: '외운 단어', due: '복습 필요' }[status];
    return `
      <div class="word-row">
        <span class="status-dot ${status}" title="${statusLabel}" aria-label="${statusLabel}"></span>
        <div class="main">
          <div class="word-line">
            ${w.art ? `<span class="art">${esc(w.art)}</span>` : ''}
            <span class="headword">${esc(w.fr)}</span>
            ${genderChip(w)}
            <span class="ipa">${esc(w.ipa)}</span>
          </div>
          <div class="ko">${esc(w.ko)}</div>
          <div class="ex">
            <span class="ex-text"><span class="fr">${esc(w.exFr)}</span> — ${esc(w.exKo)}</span>
            <button class="audio-btn xs" type="button" data-action="speak" data-word="${esc(w.id)}" data-part="example" title="예문 듣기" aria-label="${esc(w.exFr)} 예문 듣기">${ICON_SPEAKER}</button>
          </div>
        </div>
        <div class="row-actions">
          <button class="audio-btn sm" type="button" data-action="speak" data-word="${esc(w.id)}" data-part="word" aria-label="${esc(w.fr)} 발음 듣기">${ICON_SPEAKER}</button>
        </div>
      </div>`;
  }

  /* ---------- 단어장 ---------- */
  function renderBook() {
    view.innerHTML = `
      <div class="wrap">
        <div class="page-head">
          <h1>단어장</h1>
          <p>모든 테마의 단어를 한곳에서 검색하고 발음을 들어보세요.</p>
        </div>
        <div class="search-wrap">
          ${ICON_SEARCH}
          <input id="book-search" class="search" type="search" placeholder="프랑스어 또는 한국어로 검색" autocomplete="off" aria-label="단어 검색">
        </div>
        <p class="book-count" id="book-count"></p>
        <div id="book-list"></div>
      </div>`;
    const input = $('#book-search');
    if (input) input.addEventListener('input', () => renderBookList(input.value));
    renderBookList('');
  }

  function renderBookList(query) {
    const q = (query || '').trim().toLowerCase();
    let total = 0;
    const html = THEMES.map((theme) => {
      const words = themeWords(theme.id).filter((w) => {
        if (!q) return true;
        return (headword(w) + ' ' + w.ko + ' ' + w.exFr + ' ' + w.exKo).toLowerCase().includes(q);
      });
      total += words.length;
      if (!words.length) return '';
      return `
        <details class="book-theme" ${q ? 'open' : ''}>
          <summary>
            <span class="theme-icon sm" aria-hidden="true">${theme.icon}</span>
            <span class="book-title">${esc(theme.ko)}</span>
            <span class="book-sub">${esc(theme.fr)}</span>
            <span class="book-num">${words.length}</span>
          </summary>
          <div class="word-list">
            ${words.map(wordRowHtml).join('')}
          </div>
        </details>`;
    }).join('');

    const list = $('#book-list');
    if (list) list.innerHTML = html || '<div class="empty">검색 결과가 없어요. 다른 단어로 검색해 보세요.</div>';
    const count = $('#book-count');
    if (count) count.textContent = q ? total + '개 일치' : '전체 ' + WORDS.length + '개 단어';
  }

  /* ---------- 학습 ---------- */
  function startStudy(ids, opts) {
    const options = opts || {};
    if (!ids || !ids.length) { toast('학습할 단어가 없어요.'); return; }
    session = {
      ids: ids.slice(),
      themeId: options.themeId || null,
      title: options.title || '프랑스어 학습',
      kind: options.kind || 'theme',
      i: 0,
      revealed: false,
      again: 0,
      good: 0,
      finished: false
    };
    if (options.themeId) {
      store.lastTheme = options.themeId;
      persist();
    }
    navigate('study');
  }

  function segmentBar(total, index) {
    let html = '';
    for (let i = 0; i < total; i++) {
      const cls = i < index ? 'done' : (i === index ? 'current' : '');
      html += '<span class="' + cls + '"></span>';
    }
    return '<div class="segment-bar" aria-hidden="true">' + html + '</div>';
  }

  function renderStudy() {
    if (!session) { navigate('home'); return; }
    if (session.finished) { renderStudySummary(); return; }
    const w = WORD_MAP.get(session.ids[session.i]);
    if (!w) { session.finished = true; renderStudySummary(); return; }

    const backHref = session.themeId ? '#/theme/' + session.themeId : '#/';
    view.innerHTML = `
      <div class="wrap">
        <div class="study-top">
          <a class="back-link" href="${esc(backHref)}">← 나가기</a>
          <div class="study-title">${esc(session.title)}</div>
          <div class="study-count">${session.i + 1} / ${session.ids.length}</div>
        </div>
        ${segmentBar(session.ids.length, session.i)}
        <div class="flashcard">
          <div class="card-top">
            ${genderChip(w)}
            <span class="card-theme">${esc(w.theme.ko)}</span>
          </div>
          <div class="word">${esc(headword(w))}</div>
          ${store.settings.showIpa ? `<div class="ipa-line">${esc(w.ipa)}</div>` : ''}
          <div class="word-audio-row">
            <button class="audio-btn" type="button" data-action="speak" data-word="${esc(w.id)}" data-part="word" aria-label="발음 듣기">${ICON_SPEAKER}</button>
          </div>

          ${session.revealed ? `
          <div class="reveal-zone">
            <div class="meaning">${esc(w.ko)}</div>
            <div class="example">
              <div class="example-line">
                <span>${esc(w.exFr)}</span>
              </div>
              <div class="ko-line">${esc(w.exKo)}</div>
              <div class="example-actions">
                <button class="mini-audio" type="button" data-action="speak" data-word="${esc(w.id)}" data-part="example">${ICON_SPEAKER} 예문 듣기</button>
                <button class="mini-audio" type="button" data-action="speak-context" data-word="${esc(w.id)}">${ICON_SPEAKER} 단어 + 예문 듣기</button>
              </div>
            </div>
          </div>
          <div class="rate-row">
            <button class="btn btn-again" type="button" data-action="rate" data-good="0">다시 볼게요 <kbd>1</kbd></button>
            <button class="btn btn-good" type="button" data-action="rate" data-good="1">알겠어요 <kbd>2</kbd></button>
          </div>` : `
          <button class="btn btn-primary btn-block reveal-btn" type="button" data-action="reveal">뜻 보기 <kbd>Space</kbd></button>`}
        </div>
        <p class="shortcut-hint">단축키 · Space 뜻 보기 · 1 다시 볼게요 · 2 알겠어요</p>
      </div>`;

    if (!session.revealed && store.settings.autoPlay) {
      setTimeout(() => speak(headword(w)), 280);
    }
  }

  function renderStudySummary() {
    const total = session.ids.length;
    view.innerHTML = `
      <div class="wrap">
        <div class="summary-card">
          <div class="summary-emoji" aria-hidden="true">🎉</div>
          <h1>학습 완료!</h1>
          <p>${esc(session.title)} · 총 ${total}개 단어</p>
          <div class="summary-stats">
            <div><b>${session.good}</b><span>알겠어요</span></div>
            <div><b>${session.again}</b><span>다시 볼 단어</span></div>
            <div><b>${store.streak.count || 0}일</b><span>연속 학습</span></div>
          </div>
          <div class="summary-actions">
            <button class="btn btn-primary" type="button" data-action="again-study">한 번 더 학습</button>
            <a class="btn btn-secondary" href="#/">홈으로</a>
          </div>
        </div>
      </div>`;
  }

  function reveal() {
    if (!session || session.revealed || session.finished) return;
    session.revealed = true;
    renderStudy();
    if (store.settings.autoExample) {
      const w = WORD_MAP.get(session.ids[session.i]);
      if (w) setTimeout(() => speak(w.exFr), 320);
    }
  }

  function rate(good) {
    if (!session || !session.revealed || session.finished) return;
    const id = session.ids[session.i];
    rateWord(id, good);
    if (good) session.good += 1; else session.again += 1;
    session.i += 1;
    session.revealed = false;
    if (session.i >= session.ids.length) session.finished = true;
    renderStudy();
  }

  function againStudy() {
    if (!session) return;
    if (session.kind === 'review') {
      const ids = shuffle(WORDS.filter((w) => statusOf(w) === 'due')).slice(0, 15).map((w) => w.id);
      if (!ids.length) {
        toast('복습할 단어가 없어요. 새로운 테마를 시작해 보세요!');
        navigate('home');
        return;
      }
      startStudy(ids, { title: '오늘의 복습', kind: 'review' });
      return;
    }
    const theme = themeById(session.themeId);
    if (!theme) { navigate('home'); return; }
    startStudy(buildSession(theme.id), { themeId: theme.id, title: theme.ko, kind: 'theme' });
  }

  /* ---------- 퀴즈 ---------- */
  function renderQuizPicker() {
    const allBest = store.best.all || 0;
    view.innerHTML = `
      <div class="wrap">
        <div class="page-head">
          <h1>퀴즈</h1>
          <p>단어를 읽고, 듣고, 고르세요. 테마별 10문항 · 최고 점수를 기록합니다.</p>
        </div>
        <div class="quiz-all-card">
          <div>
            <b>전체 랜덤 퀴즈</b>
            <span>${allBest > 0 ? '최고 점수 ' + allBest + ' / 10' : '모든 테마에서 무작위로 출제'}</span>
          </div>
          <button class="btn btn-primary" type="button" data-action="quiz-all">시작하기</button>
        </div>
        <div class="theme-grid">
          ${THEMES.map((theme) => `
            <a class="theme-card" href="#/quiz" data-action="quiz-theme" data-id="${esc(theme.id)}">
              <div class="theme-top">
                <div class="theme-icon" aria-hidden="true">${theme.icon}</div>
                <div class="theme-titles">
                  <h3>${esc(theme.ko)}</h3>
                  <p>${esc(theme.fr)}</p>
                </div>
                <span class="theme-count">${themeWords(theme.id).length}단어</span>
              </div>
              <div class="theme-meta">
                <span>${(store.best[theme.id] || 0) > 0 ? '최고 점수 ' + store.best[theme.id] + ' / 10' : '아직 기록 없음'}</span>
                <span>퀴즈 시작 →</span>
              </div>
            </a>`).join('')}
        </div>
      </div>`;
  }

  function makeQuestion(word, pool) {
    const r = Math.random();
    const type = r < 0.35 ? 'listen' : (r < 0.7 ? 'fr2ko' : 'ko2fr');
    const keyFn = type === 'ko2fr' ? (w) => headword(w) : (w) => w.ko;
    const correctKey = keyFn(word);
    const seen = new Set([correctKey]);
    const options = [word];
    shuffle(pool.filter((w) => w.id !== word.id)).forEach((w) => {
      if (options.length >= 4) return;
      const k = keyFn(w);
      if (!seen.has(k)) { seen.add(k); options.push(w); }
    });
    return { word: word, type: type, options: shuffle(options) };
  }

  function startQuiz(themeId) {
    const pool = themeId === 'all' ? WORDS : themeWords(themeId);
    if (pool.length < 4) { toast('퀴즈를 만들 단어가 부족해요.'); return; }
    const chosen = shuffle(pool).slice(0, Math.min(10, pool.length));
    quiz = {
      themeId: themeId,
      title: themeId === 'all' ? '전체 랜덤 퀴즈' : themeById(themeId).ko,
      questions: chosen.map((w) => makeQuestion(w, pool)),
      i: 0,
      score: 0,
      answered: false,
      selected: null,
      lastCorrect: false,
      finished: false
    };
    navigate('quizrun');
  }

  function renderQuiz() {
    if (!quiz) { navigate('quiz'); return; }
    if (quiz.finished) { renderQuizResult(); return; }
    const q = quiz.questions[quiz.i];
    const optionLabel = (opt) => (q.type === 'ko2fr' ? headword(opt) : opt.ko);
    const instruction = q.type === 'listen'
      ? '소리를 듣고 알맞은 뜻을 고르세요'
      : (q.type === 'ko2fr' ? '알맞은 프랑스어 단어를 고르세요' : '알맞은 뜻을 고르세요');

    let prompt = '';
    if (q.type === 'listen') {
      prompt = `<button class="listen-btn" type="button" data-action="speak" data-word="${esc(q.word.id)}" data-part="word">${ICON_SPEAKER}<span>다시 듣기</span></button>`;
    } else if (q.type === 'ko2fr') {
      prompt = `<div class="prompt-ko">${esc(q.word.ko)}</div>`;
    } else {
      prompt = `<div class="prompt-fr">${esc(headword(q.word))}</div>`;
    }

    view.innerHTML = `
      <div class="wrap">
        <div class="study-top">
          <a class="back-link" href="#/quiz">← 나가기</a>
          <div class="study-title">${esc(quiz.title)}</div>
          <div class="study-count">${quiz.i + 1} / ${quiz.questions.length}</div>
        </div>
        ${segmentBar(quiz.questions.length, quiz.i)}
        <div class="quiz-card">
          <p class="instruction">${instruction}</p>
          <div class="quiz-prompt">${prompt}</div>
          <div class="options">
            ${q.options.map((opt, idx) => {
              let cls = '';
              if (quiz.answered) {
                if (opt.id === q.word.id) cls = 'correct';
                else if (idx === quiz.selected) cls = 'wrong';
                else cls = 'dim';
              }
              return `<button class="option ${cls}" type="button" data-action="answer" data-index="${idx}" ${quiz.answered ? 'disabled' : ''}>
                <span class="key">${'ABCD'[idx]}</span>
                <span class="${q.type === 'ko2fr' ? 'opt-fr' : ''}">${esc(optionLabel(opt))}</span>
              </button>`;
            }).join('')}
          </div>
          ${quiz.answered ? `
          <div class="feedback ${quiz.lastCorrect ? 'ok' : 'no'}">
            ${quiz.lastCorrect ? '정답이에요!' : '아쉬워요.'}
            <b>${esc(headword(q.word))}</b> — ${esc(q.word.ko)}
          </div>
          <div class="quiz-next">
            <button class="btn btn-primary" type="button" data-action="next">${quiz.i + 1 >= quiz.questions.length ? '결과 보기' : '다음 문제'}</button>
          </div>` : ''}
        </div>
      </div>`;

    if (q.type === 'listen' && !quiz.answered) {
      setTimeout(() => speak(headword(q.word)), 380);
    }
  }

  function answer(index) {
    if (!quiz || quiz.answered) return;
    const q = quiz.questions[quiz.i];
    const opt = q.options[index];
    if (!opt) return;
    quiz.answered = true;
    quiz.selected = index;
    quiz.lastCorrect = opt.id === q.word.id;
    if (quiz.lastCorrect) quiz.score += 1;
    rateWord(q.word.id, quiz.lastCorrect);
    renderQuiz();
  }

  function nextQuestion() {
    if (!quiz || !quiz.answered) return;
    quiz.i += 1;
    quiz.answered = false;
    quiz.selected = null;
    if (quiz.i >= quiz.questions.length) {
      quiz.finished = true;
      const key = quiz.themeId || 'all';
      if (quiz.score > (store.best[key] || 0)) {
        store.best[key] = quiz.score;
        persist();
      }
    }
    renderQuiz();
  }

  function renderQuizResult() {
    const total = quiz.questions.length;
    const pct = total ? Math.round((quiz.score / total) * 100) : 0;
    const key = quiz.themeId || 'all';
    const best = store.best[key] || 0;
    const message = pct === 100
      ? '완벽해요! 프랑스어 감각이 살아나고 있어요.'
      : (pct >= 70 ? '훌륭해요! 조금만 더 복습하면 완벽해요.'
        : (pct >= 40 ? '좋은 시작이에요. 틀린 단어를 다시 확인해 보세요.'
          : '괜찮아요. 학습 페이지에서 단어를 다시 익혀 보세요.'));
    view.innerHTML = `
      <div class="wrap">
        <div class="summary-card">
          <div class="summary-emoji" aria-hidden="true">${pct >= 70 ? '🏆' : '💪'}</div>
          <h1>퀴즈 결과</h1>
          <p>${esc(quiz.title)} · ${total}문항 중 ${quiz.score}문항 정답</p>
          <div class="summary-stats">
            <div><b>${pct}점</b><span>점수</span></div>
            <div><b>${quiz.score} / ${total}</b><span>정답</span></div>
            <div><b>${best} / 10</b><span>최고 기록</span></div>
          </div>
          <p style="margin:0 0 22px;font-size:14px">${message}</p>
          <div class="summary-actions">
            <button class="btn btn-primary" type="button" data-action="quiz-restart">다시 도전</button>
            <a class="btn btn-secondary" href="#/quiz">다른 주제</a>
            <a class="btn btn-secondary" href="#/book">단어장 보기</a>
          </div>
        </div>
      </div>`;
  }

  /* ---------- 설정 ---------- */
  function toggleRow(key, title, description) {
    const checked = store.settings[key] ? 'checked' : '';
    return `
      <div class="setting-row">
        <div class="label"><b>${title}</b><span>${description}</span></div>
        <label class="switch">
          <input type="checkbox" data-setting="${key}" ${checked} aria-label="${title}">
          <span class="track"></span>
        </label>
      </div>`;
  }

  function rateLabel(value) {
    if (value <= 0.8) return '느리게';
    if (value < 1.05) return '보통';
    return '빠르게';
  }

  function renderSettings() {
    const known = countBy('known');
    const due = countBy('due');
    const pct = WORDS.length ? Math.round((known / WORDS.length) * 100) : 0;
    const voiceList = frenchVoices();

    view.innerHTML = `
      <div class="wrap">
        <div class="page-head">
          <h1>설정</h1>
          <p>학습 환경을 나에게 맞게 조절하세요.</p>
        </div>

        <div class="panel">
          <div class="panel-head">🔊 발음</div>
          <div class="setting-row">
            <div class="label"><b>말하기 속도</b><span id="rate-label">${rateLabel(store.settings.rate)}</span></div>
            <input type="range" min="0.6" max="1.2" step="0.05" value="${store.settings.rate}" data-setting="rate" aria-label="말하기 속도">
          </div>
          <div class="setting-row">
            <div class="label"><b>프랑스어 목소리</b><span>브라우저에 설치된 음성 중 선택</span></div>
            <select id="voice-select" data-setting="voice" aria-label="프랑스어 목소리">
              <option value="">자동 선택</option>
              ${voiceList.map((v) => `<option value="${esc(v.name)}" ${store.settings.voice === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}
            </select>
          </div>
          <div class="setting-row">
            <div class="label"><b>음성 테스트</b><span>프랑스어 발음을 들어보세요</span></div>
            <button class="btn btn-secondary btn-sm" type="button" data-action="test-voice">재생</button>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">📚 학습</div>
          ${toggleRow('autoPlay', '단어 자동 재생', '학습 카드가 나타나면 발음을 바로 들려줍니다')}
          ${toggleRow('showIpa', '발음 기호(IPA) 표시', '단어 아래에 국제 음성 기호를 표시합니다')}
          ${toggleRow('autoExample', '예문도 자동 재생', '뜻을 확인할 때 예문도 함께 읽어줍니다')}
        </div>

        <div class="panel">
          <div class="panel-head">📊 학습 기록</div>
          <div class="setting-row">
            <div class="label"><b>진행 상황</b><span>외운 단어 ${known}개 · 복습 대기 ${due}개 · 연속 학습 ${store.streak.count || 0}일</span></div>
            <span class="big-num">${pct}%</span>
          </div>
          <div class="setting-row">
            <div class="label"><b>기록 초기화</b><span>학습 기록과 최고 점수를 모두 지웁니다</span></div>
            <button class="btn btn-danger btn-sm" type="button" data-action="reset">초기화</button>
          </div>
        </div>

        <p class="note">발음은 브라우저 내장 음성 합성(Web Speech API)을 사용합니다. 프랑스어 음성이 설치되어 있지 않으면 기본 음성으로 재생될 수 있어요. Chrome, Edge, Safari에서 가장 잘 작동하며, 학습 기록은 이 브라우저의 로컬 저장소에만 저장됩니다.</p>
      </div>`;
  }

  /* ---------- 이벤트 ---------- */
  document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.getAttribute('data-action');

    switch (action) {
      case 'continue': {
        const theme = themeById(store.lastTheme) || THEMES[0];
        startStudy(buildSession(theme.id), { themeId: theme.id, title: theme.ko, kind: 'theme' });
        break;
      }
      case 'review': {
        const ids = shuffle(WORDS.filter((w) => statusOf(w) === 'due')).slice(0, 15).map((w) => w.id);
        if (!ids.length) { toast('지금 복습할 단어가 없어요.'); break; }
        startStudy(ids, { title: '오늘의 복습', kind: 'review' });
        break;
      }
      case 'study-theme': {
        const theme = themeById(actionEl.getAttribute('data-id'));
        if (theme) startStudy(buildSession(theme.id), { themeId: theme.id, title: theme.ko, kind: 'theme' });
        break;
      }
      case 'quiz-theme': {
        event.preventDefault();
        startQuiz(actionEl.getAttribute('data-id'));
        break;
      }
      case 'quiz-all':
        startQuiz('all');
        break;
      case 'reveal':
        reveal();
        break;
      case 'rate':
        rate(actionEl.getAttribute('data-good') === '1');
        break;
      case 'again-study':
        againStudy();
        break;
      case 'speak': {
        const w = WORD_MAP.get(actionEl.getAttribute('data-word'));
        if (w) speak(actionEl.getAttribute('data-part') === 'example' ? w.exFr : headword(w));
        break;
      }
      case 'speak-context': {
        const w = WORD_MAP.get(actionEl.getAttribute('data-word'));
        if (w) speakSequence([headword(w), w.exFr]);
        break;
      }
      case 'answer':
        answer(Number(actionEl.getAttribute('data-index')));
        break;
      case 'next':
        nextQuestion();
        break;
      case 'quiz-restart':
        if (quiz) startQuiz(quiz.themeId);
        break;
      case 'test-voice':
        speak("Bonjour ! Je m'appelle Minho. J'apprends le français.");
        break;
      case 'reset':
        if (window.confirm('정말 초기화할까요? 학습 기록과 최고 점수가 모두 삭제됩니다.')) {
          store = defaultStore();
          persist();
          renderSettings();
          toast('학습 기록을 초기화했어요.');
        }
        break;
      default:
        break;
    }
  });

  document.addEventListener('change', (event) => {
    const input = event.target.closest('[data-setting]');
    if (!input) return;
    const key = input.getAttribute('data-setting');
    if (key === 'rate') return;
    if (input.type === 'checkbox') store.settings[key] = input.checked;
    else store.settings[key] = input.value;
    persist();
  });

  document.addEventListener('input', (event) => {
    const input = event.target.closest('[data-setting="rate"]');
    if (!input) return;
    store.settings.rate = parseFloat(input.value);
    const label = document.getElementById('rate-label');
    if (label) label.textContent = rateLabel(store.settings.rate);
    persist();
  });

  document.addEventListener('keydown', (event) => {
    if (currentRoute().page !== 'study' || !session || session.finished) return;
    const tag = (event.target && event.target.tagName ? event.target.tagName : '').toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    if (event.key === ' ' || event.key === 'Enter') {
      if (tag === 'button' || tag === 'a') return;
      event.preventDefault();
      if (!session.revealed) reveal();
      return;
    }
    if (event.key === '1' && session.revealed) { event.preventDefault(); rate(false); }
    if (event.key === '2' && session.revealed) { event.preventDefault(); rate(true); }
  });

  /* ---------- 음성 목록 로드 ---------- */
  if (synth) {
    loadVoices();
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', () => { loadVoices(); refreshVoiceOptions(); });
    } else {
      synth.onvoiceschanged = () => { loadVoices(); refreshVoiceOptions(); };
    }
  }

  window.addEventListener('hashchange', render);
  render();
})();
