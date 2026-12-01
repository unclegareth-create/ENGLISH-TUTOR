/* ==========================================================================
   The Spoken Repair Desk (GarethEnglish.com)
   Audio-First C1 Speaking Slip Detector powered by Study 07 Spoken Corpus
   Zero dependencies, zero em-dashes, Web Audio SFX, Invoker Commands copy.
   ========================================================================== */
(function () {
  'use strict';

  const DAILY_CLOCK_SECONDS = 90;
  const SFX_STORAGE_KEY = 'gm_srd_sfx_muted_v1';

  const CATEGORIES = [
    { id: 'all', label: 'All 12 Clips' },
    { id: 'verb_clause', label: 'Verb Patterns & Clause Order' },
    { id: 'tense_aspect', label: 'Tense & Aspect' },
    { id: 'prepositions', label: 'Dependent Prepositions' },
    { id: 'articles_count', label: 'Articles & Countability' },
    { id: 'lexical_pron', label: 'Lexical & Pronunciation' }
  ];

  const CATEGORY_MAP = {};
  CATEGORIES.forEach(function (c) {
    CATEGORY_MAP[c.id] = c.label;
  });

  /* 12 anonymised real spoken slips from assets/data/red-pen-corpus.json */
  const SPOKEN_CLIPS = [
    {
      id: 'SPN-09',
      clipNum: 1,
      audio: 'assets/audio/tts/srd_clip_01.mp3',
      category: 'verb_clause',
      l1Family: 'Slavic',
      original: "I've always wondered how do computers work.",
      corrected: "I've always wondered how computers work.",
      slipPhrase: 'how do computers',
      targetTokens: [3, 4, 5],
      repairs: [
        { text: 'how computers work', correct: true },
        { text: 'how are computers working', correct: false },
        { text: 'that how computers work', correct: false }
      ],
      rule: 'Indirect and embedded questions use statement word order (Subject + Verb) with no auxiliary "do" inversion.'
    },
    {
      id: 'SPN-13',
      clipNum: 2,
      audio: 'assets/audio/tts/srd_clip_02.mp3',
      category: 'verb_clause',
      l1Family: 'Slavic',
      original: 'Many people struggle to focus due to more tools are competing for their attention.',
      corrected: 'Many people struggle to focus because more tools are competing for their attention.',
      slipPhrase: 'due to',
      targetTokens: [5, 6],
      repairs: [
        { text: 'because', correct: true },
        { text: 'owing to', correct: false },
        { text: 'despite', correct: false }
      ],
      rule: 'Pair "because" with a full clause (Subject + Verb). Reserve "due to" for noun phrases or gerunds.'
    },
    {
      id: 'SPN-18',
      clipNum: 3,
      audio: 'assets/audio/tts/srd_clip_03.mp3',
      category: 'verb_clause',
      l1Family: 'German',
      original: 'My daughter hates interrupting when she is studying.',
      corrected: 'My daughter hates being interrupted when she is studying.',
      slipPhrase: 'interrupting',
      targetTokens: [3],
      repairs: [
        { text: 'being interrupted', correct: true },
        { text: 'to interrupt', correct: false },
        { text: 'having interrupted', correct: false }
      ],
      rule: 'Use the passive gerund ("hates being interrupted") when the subject receives the action rather than causing it.'
    },
    {
      id: 'SPN-17',
      clipNum: 4,
      audio: 'assets/audio/tts/srd_clip_04.mp3',
      category: 'tense_aspect',
      l1Family: 'German',
      original: "I didn't see her for 10 years.",
      corrected: "I haven't seen her for 10 years.",
      slipPhrase: "didn't see",
      targetTokens: [1, 2],
      repairs: [
        { text: "haven't seen", correct: true },
        { text: "hadn't seen", correct: false },
        { text: "wasn't seeing", correct: false }
      ],
      rule: 'An unfinished duration extending up to the present ("for 10 years") requires Present Perfect, not Past Simple.'
    },
    {
      id: 'SPN-04',
      clipNum: 5,
      audio: 'assets/audio/tts/srd_clip_05.mp3',
      category: 'tense_aspect',
      l1Family: 'Romance',
      original: "They don't have found a genuine sense of purpose yet.",
      corrected: "They haven't found a genuine sense of purpose yet.",
      slipPhrase: "don't have found",
      targetTokens: [1, 2, 3],
      repairs: [
        { text: "haven't found", correct: true },
        { text: "didn't found", correct: false },
        { text: "haven't been finding", correct: false }
      ],
      rule: 'In Present Perfect, negate the auxiliary "have" directly ("haven\'t / hasn\'t + past participle"), never "don\'t have + past participle".'
    },
    {
      id: 'SPN-35',
      clipNum: 6,
      audio: 'assets/audio/tts/srd_clip_06.mp3',
      category: 'tense_aspect',
      l1Family: 'Armenian',
      original: "Recently, I've working and cleaning.",
      corrected: "Recently, I've been working and cleaning.",
      slipPhrase: "I've working",
      targetTokens: [1, 2],
      repairs: [
        { text: "I've been working", correct: true },
        { text: "I'm working", correct: false },
        { text: 'I had working', correct: false }
      ],
      rule: 'Present Perfect Continuous requires the auxiliary "been" between "have" and the -ing verb ("I\'ve been working").'
    },
    {
      id: 'SPN-01',
      clipNum: 7,
      audio: 'assets/audio/tts/srd_clip_07.mp3',
      category: 'prepositions',
      l1Family: 'Romance',
      original: 'He tried to explain me the situation before the meeting started.',
      corrected: 'He tried to explain the situation to me before the meeting started.',
      slipPhrase: 'explain me the situation',
      targetTokens: [3, 4, 5, 6],
      repairs: [
        { text: 'explain the situation to me', correct: true },
        { text: 'explain me about the situation', correct: false },
        { text: 'explain to me about the situation', correct: false }
      ],
      rule: '"Explain" cannot take a personal direct object without "to": always use "explain something to someone".'
    },
    {
      id: 'SPN-21',
      clipNum: 8,
      audio: 'assets/audio/tts/srd_clip_08.mp3',
      category: 'prepositions',
      l1Family: 'German',
      original: 'I reflected about our conversation over the weekend.',
      corrected: 'I reflected on our conversation over the weekend.',
      slipPhrase: 'reflected about',
      targetTokens: [1, 2],
      repairs: [
        { text: 'reflected on', correct: true },
        { text: 'reflected over', correct: false },
        { text: 'reflected to', correct: false }
      ],
      rule: 'Always pair the verb "reflect" with "on" (or "upon"), never "about".'
    },
    {
      id: 'SPN-11',
      clipNum: 9,
      audio: 'assets/audio/tts/srd_clip_09.mp3',
      category: 'articles_count',
      l1Family: 'Slavic',
      original: 'We get useful informations from the medias.',
      corrected: 'We get useful information from the media.',
      slipPhrase: 'informations ... medias',
      targetTokens: [3, 6],
      repairs: [
        { text: 'information from the media', correct: true },
        { text: 'an information from media', correct: false },
        { text: 'informations from media', correct: false }
      ],
      rule: '"Information" is strictly uncountable (no -s), and "media" is already plural (never "medias").'
    },
    {
      id: 'SPN-26',
      clipNum: 10,
      audio: 'assets/audio/tts/srd_clip_10.mp3',
      category: 'articles_count',
      l1Family: 'Slavic',
      original: "I don't have much meetings this week.",
      corrected: "I don't have many meetings this week.",
      slipPhrase: 'much meetings',
      targetTokens: [3, 4],
      repairs: [
        { text: 'many meetings', correct: true },
        { text: 'a lot meetings', correct: false },
        { text: 'much meeting', correct: false }
      ],
      rule: 'Use "many" with plural countable nouns ("meetings"); reserve "much" for uncountable nouns.'
    },
    {
      id: 'SPN-40',
      clipNum: 11,
      audio: 'assets/audio/tts/srd_clip_11.mp3',
      category: 'lexical_pron',
      l1Family: 'Slavic',
      original: 'It took brevity to speak up in front of management.',
      corrected: 'It took bravery to speak up in front of management.',
      slipPhrase: 'brevity',
      targetTokens: [2],
      repairs: [
        { text: 'bravery', correct: true },
        { text: 'briefness', correct: false },
        { text: 'boldness of brevity', correct: false }
      ],
      rule: 'Near-twin pronunciation confusion: "bravery" (courage) vs "brevity" (shortness of speech).'
    },
    {
      id: 'SPN-25',
      clipNum: 12,
      audio: 'assets/audio/tts/srd_clip_12.mp3',
      category: 'lexical_pron',
      l1Family: 'Mandarin',
      original: 'The building had an exaggerating look and feel.',
      corrected: 'The building had an exaggerated look and feel.',
      slipPhrase: 'exaggerating',
      targetTokens: [4],
      repairs: [
        { text: 'exaggerated', correct: true },
        { text: 'exaggerative', correct: false },
        { text: 'exaggeration', correct: false }
      ],
      rule: 'Use the past-participle adjective "exaggerated" for a resulting overdone quality, not active "-ing" ("exaggerating").'
    }
  ];

  /* ------------------------------------------------------------------------
     Web Audio Studio SFX (Muteable, zero external audio assets required)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let sfxMuted = false;
  try {
    sfxMuted = localStorage.getItem(SFX_STORAGE_KEY) === '1';
  } catch (_) {
    sfxMuted = false;
  }

  function ensureAudioCtx() {
    if (sfxMuted) return null;
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playStudioClick(freq, duration, gainPeak) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(80, freq * 0.65), now + duration);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  function playSpotCue() {
    playStudioClick(520, 0.09, 0.08);
  }

  function playStampSuccess() {
    playStudioClick(440, 0.08, 0.09);
    setTimeout(function () {
      playStudioClick(660, 0.13, 0.09);
    }, 65);
  }

  function playStampMiss() {
    playStudioClick(220, 0.14, 0.08);
  }

  /* ------------------------------------------------------------------------
     Deterministic Date Seeding (Daily Desk Edition)
     ------------------------------------------------------------------------ */
  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededRandom(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildDailySet(dateKey) {
    const rng = seededRandom(hashString('srd-daily-' + dateKey));
    const catKeys = ['verb_clause', 'tense_aspect', 'prepositions', 'articles_count', 'lexical_pron'];
    const chosen = catKeys.map(function (cat) {
      const pool = SPOKEN_CLIPS.filter(function (c) { return c.category === cat; });
      const idx = Math.floor(rng() * pool.length);
      return pool[idx];
    });
    for (let i = chosen.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = chosen[i];
      chosen[i] = chosen[j];
      chosen[j] = tmp;
    }
    return chosen;
  }

  function shuffleRepairs(clip, salt) {
    const rng = seededRandom(hashString(clip.id + '-' + salt));
    const arr = clip.repairs.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /* ------------------------------------------------------------------------
     State & Helpers
     ------------------------------------------------------------------------ */
  const state = {
    mode: 'daily',
    category: 'all',
    dateKey: getTodayKey(),
    roundClips: [],
    currentIndex: 0,
    results: [],
    transcriptOpen: false,
    slipSpotted: false,
    wrongTokenTaps: 0,
    repaired: false,
    listensOnCurrent: 0,
    playbackRate: 1.0,
    timerEnabled: true,
    timerRunning: false,
    timerExpired: false,
    secondsLeft: DAILY_CLOCK_SECONDS,
    timerHandle: null
  };

  function el(id) {
    return document.getElementById(id);
  }

  function announce(msg) {
    const live = el('srd-live-region');
    if (!live) return;
    live.textContent = '';
    setTimeout(function () {
      live.textContent = msg;
    }, 20);
  }

  function formatClock(sec) {
    const safe = Math.max(0, Math.floor(sec));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return m + ':' + String(s).padStart(2, '0');
  }

  function formatTimecode(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + String(s).padStart(2, '0');
  }

  function trackEvent(name, detail) {
    if (typeof window.gmTrackEvent === 'function') {
      try {
        window.gmTrackEvent(name, detail || {});
      } catch (_) {}
    }
  }

  /* ------------------------------------------------------------------------
     Timer Engine
     ------------------------------------------------------------------------ */
  function stopTimer() {
    if (state.timerHandle) {
      clearInterval(state.timerHandle);
      state.timerHandle = null;
    }
    state.timerRunning = false;
  }

  function startTimer() {
    if (!state.timerEnabled || state.timerRunning || state.timerExpired) return;
    state.timerRunning = true;
    state.timerHandle = setInterval(function () {
      state.secondsLeft = Math.max(0, state.secondsLeft - 1);
      if (state.secondsLeft <= 0) {
        state.timerExpired = true;
        stopTimer();
        announce('Studio clock reached zero. You can still finish repairing the remaining clips.');
      }
      renderTimerUi();
    }, 1000);
    renderTimerUi();
  }

  function renderTimerUi() {
    const pill = el('srd-timer-pill');
    const disp = el('srd-timer-display');
    const pauseBtn = el('srd-pause-btn');
    const toggleBtn = el('srd-clock-toggle-btn');

    if (disp) {
      disp.textContent = state.timerEnabled ? formatClock(state.secondsLeft) : 'Untimed';
    }
    if (pill) {
      pill.classList.toggle('is-warning', state.timerEnabled && state.secondsLeft <= 20 && state.secondsLeft > 0);
      pill.classList.toggle('is-expired', state.timerEnabled && state.timerExpired);
    }
    if (pauseBtn) {
      pauseBtn.hidden = !state.timerEnabled;
      if (state.timerExpired) {
        pauseBtn.textContent = 'Clock Finished';
        pauseBtn.disabled = true;
      } else {
        pauseBtn.disabled = false;
        pauseBtn.textContent = state.timerRunning ? 'Pause Clock' : (state.secondsLeft < DAILY_CLOCK_SECONDS ? 'Resume Clock' : 'Start Clock');
      }
    }
    if (toggleBtn) {
      toggleBtn.hidden = state.mode === 'daily';
      toggleBtn.setAttribute('aria-pressed', state.timerEnabled ? 'true' : 'false');
      toggleBtn.textContent = state.timerEnabled ? '90s Clock: On' : '90s Clock: Off';
    }
  }

  function renderSfxToggle() {
    const btn = el('srd-sfx-btn');
    const lbl = el('srd-sfx-label');
    if (btn) btn.setAttribute('aria-pressed', sfxMuted ? 'false' : 'true');
    if (lbl) lbl.textContent = sfxMuted ? 'Desk SFX: Off' : 'Desk SFX: On';
  }

  /* ------------------------------------------------------------------------
     Audio Deck Controller (Studio-Mastered Piper British MP3s)
     ------------------------------------------------------------------------ */
  function setAudioPlayingUi(isPlaying) {
    const deck = el('srd-audio-deck');
    const playIcon = el('srd-play-icon');
    const pauseIcon = el('srd-pause-icon');
    const playLabel = el('srd-play-label');
    const deckLabel = el('srd-deck-label');
    const deckPip = el('srd-deck-pip');
    const heroPip = el('srd-hero-pip');

    if (deck) deck.classList.toggle('is-playing', isPlaying);
    if (playIcon) playIcon.hidden = isPlaying;
    if (pauseIcon) pauseIcon.hidden = !isPlaying;
    if (playLabel) playLabel.textContent = isPlaying ? 'Pause Clip' : (state.listensOnCurrent > 0 ? 'Replay Clip' : 'Play Clip');
    if (deckLabel) deckLabel.textContent = isPlaying ? 'On Air: Playing Studio Clip' : 'Studio Feed Ready';
    if (deckPip) deckPip.classList.toggle('is-live', isPlaying);
    if (heroPip) heroPip.classList.toggle('is-live', isPlaying);
  }

  function loadCurrentAudio(clip) {
    const audio = el('srd-audio-el');
    const fill = el('srd-progress-fill');
    const tc = el('srd-timecode');
    const countEl = el('srd-play-count');

    state.listensOnCurrent = 0;
    if (countEl) countEl.textContent = 'Listens: 0';
    if (fill) fill.style.width = '0%';
    if (tc) tc.textContent = '0:00 / 0:00';
    setAudioPlayingUi(false);

    if (audio) {
      audio.pause();
      audio.src = clip.audio;
      audio.playbackRate = state.playbackRate;
      audio.load();
    }
  }

  function toggleAudioPlayback(forceRestart) {
    const audio = el('srd-audio-el');
    if (!audio) return;

    if (state.timerEnabled && !state.timerRunning && !state.timerExpired) {
      startTimer();
    }

    if (forceRestart) {
      audio.currentTime = 0;
      audio.playbackRate = state.playbackRate;
      audio.play().catch(function () {});
      return;
    }

    if (audio.paused || audio.ended) {
      if (audio.ended) audio.currentTime = 0;
      audio.playbackRate = state.playbackRate;
      audio.play().catch(function () {});
    } else {
      audio.pause();
    }
  }

  /* ------------------------------------------------------------------------
     Round Lifecycle & Rendering
     ------------------------------------------------------------------------ */
  function startRound(mode, category) {
    stopTimer();
    state.mode = mode;
    state.category = category || 'all';
    state.currentIndex = 0;
    state.results = [];
    state.timerExpired = false;
    state.secondsLeft = DAILY_CLOCK_SECONDS;
    state.timerEnabled = mode === 'daily' ? true : state.timerEnabled;

    if (mode === 'daily') {
      state.roundClips = buildDailySet(state.dateKey);
      state.timerEnabled = true;
    } else {
      state.roundClips = state.category === 'all'
        ? SPOKEN_CLIPS.slice()
        : SPOKEN_CLIPS.filter(function (c) { return c.category === state.category; });
    }

    const dailyBtn = el('srd-mode-daily');
    const clinicBtn = el('srd-mode-clinic');
    const filterBar = el('srd-filter-bar');
    if (dailyBtn) dailyBtn.setAttribute('aria-pressed', mode === 'daily' ? 'true' : 'false');
    if (clinicBtn) clinicBtn.setAttribute('aria-pressed', mode === 'clinic' ? 'true' : 'false');
    if (filterBar) filterBar.hidden = mode !== 'clinic';

    const arena = el('srd-arena-section');
    const verdict = el('srd-verdict-section');
    if (arena) arena.hidden = false;
    if (verdict) verdict.hidden = true;

    renderFilterChips();
    renderTimerUi();
    renderCurrentClip();
    announce(mode === 'daily'
      ? 'Daily Desk Edition ready: 5 spoken clips on a 90-second studio clock.'
      : 'Full Clinic Mode ready: ' + state.roundClips.length + ' voiced clips loaded.');
  }

  function renderFilterChips() {
    const wrap = el('srd-filter-chips');
    if (!wrap) return;
    wrap.innerHTML = '';
    CATEGORIES.forEach(function (cat) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'srd-chip';
      btn.setAttribute('aria-pressed', state.category === cat.id ? 'true' : 'false');
      const count = cat.id === 'all'
        ? SPOKEN_CLIPS.length
        : SPOKEN_CLIPS.filter(function (c) { return c.category === cat.id; }).length;
      btn.textContent = cat.label + ' (' + count + ')';
      btn.addEventListener('click', function () {
        if (state.category === cat.id) return;
        playSpotCue();
        startRound('clinic', cat.id);
      });
      wrap.appendChild(btn);
    });
  }

  function renderPips() {
    const strip = el('srd-pip-strip');
    if (!strip) return;
    strip.innerHTML = '';
    state.roundClips.forEach(function (_, idx) {
      const pip = document.createElement('span');
      pip.className = 'srd-pip';
      const res = state.results[idx];
      if (res) {
        if (res.repairCorrect && res.firstTapClean) {
          pip.classList.add('is-correct');
        } else if (res.repairCorrect) {
          pip.classList.add('is-partial');
        } else {
          pip.classList.add('is-miss');
        }
      } else if (idx === state.currentIndex) {
        pip.classList.add('is-current');
      }
      strip.appendChild(pip);
    });
  }

  function renderCurrentClip() {
    const clip = state.roundClips[state.currentIndex];
    if (!clip) return;

    state.transcriptOpen = false;
    state.slipSpotted = false;
    state.wrongTokenTaps = 0;
    state.repaired = false;

    const stepEl = el('srd-step-counter');
    if (stepEl) {
      stepEl.textContent = 'Clip ' + (state.currentIndex + 1) + ' of ' + state.roundClips.length;
    }

    const pills = el('srd-meta-pills');
    if (pills) {
      pills.innerHTML =
        '<span class="srd-meta-pill">' + CATEGORY_MAP[clip.category] + '</span>' +
        '<span class="srd-meta-pill is-navy">Corpus ' + clip.id + '</span>';
    }

    renderPips();
    loadCurrentAudio(clip);

    /* Collapse transcript by default (Listen-First discipline) */
    const revealBtn = el('srd-reveal-btn');
    const tokenPanel = el('srd-token-panel');
    const earNote = el('srd-ear-note');
    const spotStatus = el('srd-spot-status');

    if (revealBtn) {
      revealBtn.setAttribute('aria-expanded', 'false');
      revealBtn.textContent = 'Reveal Transcript';
    }
    if (tokenPanel) tokenPanel.hidden = true;
    if (earNote) {
      earNote.textContent = 'Listen first with the transcript folded, then open it to tap the exact slip word or phrase.';
    }
    if (spotStatus) {
      spotStatus.className = 'srd-spot-status';
      spotStatus.textContent = 'Tip: Click any faulty word in the spoken slip. Use Left and Right arrows by keyboard.';
    }

    /* Render clickable tokens inside transcript drawer */
    const arena = el('srd-token-arena');
    if (arena) {
      arena.innerHTML = '';
      const words = clip.original.split(' ');
      words.forEach(function (word, idx) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'srd-token';
        btn.textContent = word;
        btn.setAttribute('data-token-idx', String(idx));
        arena.appendChild(btn);
      });
    }

    /* Render 3 shuffled C1 repair stamp cards */
    const repairGrid = el('srd-repair-grid');
    const repairHint = el('srd-repair-hint');
    if (repairHint) {
      repairHint.textContent = 'Stamp the natural C1 repair by ear or after flagging the slip above.';
    }
    if (repairGrid) {
      repairGrid.innerHTML = '';
      const shuffled = shuffleRepairs(clip, state.mode === 'daily' ? state.dateKey : 'clinic');
      const labels = ['Stamp A', 'Stamp B', 'Stamp C'];
      shuffled.forEach(function (opt, idx) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'srd-stamp-card';
        card.setAttribute('data-correct', opt.correct ? '1' : '0');
        card.innerHTML =
          '<span class="srd-stamp-key">' + labels[idx] + '</span>' +
          '<span class="srd-stamp-phrase">' + escapeHtml(opt.text) + '</span>';
        card.addEventListener('click', function () {
          handleRepairStamp(card, opt);
        });
        repairGrid.appendChild(card);
      });
    }

    const fb = el('srd-feedback-panel');
    if (fb) {
      fb.hidden = true;
      fb.innerHTML = '';
      fb.className = 'srd-feedback-panel';
    }

    const nextBtn = el('srd-next-btn');
    if (nextBtn) {
      nextBtn.hidden = true;
      nextBtn.textContent = state.currentIndex + 1 === state.roundClips.length
        ? 'View Desk Verdict'
        : 'Next Clip';
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toggleTranscript(forceOpen) {
    const revealBtn = el('srd-reveal-btn');
    const tokenPanel = el('srd-token-panel');
    if (!revealBtn || !tokenPanel) return;

    const nextOpen = typeof forceOpen === 'boolean' ? forceOpen : !state.transcriptOpen;
    state.transcriptOpen = nextOpen;
    tokenPanel.hidden = !nextOpen;
    revealBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    revealBtn.textContent = nextOpen ? 'Fold Transcript' : 'Reveal Transcript';
    playSpotCue();
  }

  function handleTokenTap(btn) {
    if (state.repaired) return;
    const clip = state.roundClips[state.currentIndex];
    if (!clip) return;

    if (state.timerEnabled && !state.timerRunning && !state.timerExpired) {
      startTimer();
    }

    const idx = Number(btn.getAttribute('data-token-idx'));
    const spotStatus = el('srd-spot-status');

    if (clip.targetTokens.indexOf(idx) !== -1) {
      state.slipSpotted = true;
      playSpotCue();
      const allBtns = el('srd-token-arena').querySelectorAll('button.srd-token');
      allBtns.forEach(function (b) {
        const bi = Number(b.getAttribute('data-token-idx'));
        b.classList.remove('is-wrong-tap');
        if (clip.targetTokens.indexOf(bi) !== -1) {
          b.classList.add('is-spotted');
        }
      });
      if (spotStatus) {
        spotStatus.className = 'srd-spot-status is-good';
        spotStatus.textContent = 'Slip spotted ("' + clip.slipPhrase + '"). Now stamp the natural C1 repair below.';
      }
      announce('Slip spotted: ' + clip.slipPhrase + '. Choose the natural C1 repair below.');
    } else {
      state.wrongTokenTaps += 1;
      btn.classList.add('is-wrong-tap');
      playStampMiss();
      if (spotStatus) {
        spotStatus.className = 'srd-spot-status is-warn';
        spotStatus.textContent = 'That word is clean. Replay the clip and listen closely to the verb, preposition, or noun form.';
      }
      announce('That word is clean. Try another word or replay the audio.');
    }
  }

  function handleRepairStamp(clickedCard, chosenOpt) {
    if (state.repaired) return;
    const clip = state.roundClips[state.currentIndex];
    if (!clip) return;

    if (state.timerEnabled && !state.timerRunning && !state.timerExpired) {
      startTimer();
    }

    state.repaired = true;
    const repairCorrect = Boolean(chosenOpt.correct);
    const firstTapClean = state.wrongTokenTaps === 0;
    const earOnlyCatch = !state.transcriptOpen && repairCorrect;

    /* Lock and highlight repair cards */
    const cards = el('srd-repair-grid').querySelectorAll('button.srd-stamp-card');
    cards.forEach(function (c) {
      c.disabled = true;
      if (c.getAttribute('data-correct') === '1') {
        c.classList.add('is-correct');
      } else if (c === clickedCard && !repairCorrect) {
        c.classList.add('is-wrong');
      }
    });

    /* Reveal transcript and strike the faulty tokens */
    toggleTranscript(true);
    const tokens = el('srd-token-arena').querySelectorAll('button.srd-token');
    tokens.forEach(function (t) {
      t.disabled = true;
      const ti = Number(t.getAttribute('data-token-idx'));
      if (clip.targetTokens.indexOf(ti) !== -1) {
        t.classList.remove('is-spotted');
        t.classList.add('is-repaired');
      }
    });

    if (repairCorrect) {
      playStampSuccess();
    } else {
      playStampMiss();
    }

    const correctRepair = clip.repairs.find(function (r) { return r.correct; }).text;

    state.results.push({
      clip: clip,
      repairCorrect: repairCorrect,
      firstTapClean: firstTapClean,
      earOnlyCatch: earOnlyCatch,
      chosenText: chosenOpt.text,
      correctText: correctRepair,
      listens: state.listensOnCurrent
    });

    renderPips();

    const fb = el('srd-feedback-panel');
    if (fb) {
      fb.hidden = false;
      fb.className = 'srd-feedback-panel ' + (repairCorrect ? 'is-success' : 'is-review');
      const headline = repairCorrect
        ? (earOnlyCatch ? 'Spot-On Ear Catch (Zero Transcript Needed)' : 'Clean C1 Repair Stamped')
        : 'Close, Check the Natural C1 Frame';
      fb.innerHTML =
        '<h3 class="srd-feedback-title">' + headline + '</h3>' +
        '<div class="srd-compare-grid">' +
          '<div class="srd-compare-box">' +
            '<span class="srd-compare-label">Spoken Slip (' + clip.id + ')</span>' +
            '<p class="srd-compare-text">' + escapeHtml(clip.original) + '</p>' +
          '</div>' +
          '<div class="srd-compare-box">' +
            '<span class="srd-compare-label">Natural C1 Repair</span>' +
            '<p class="srd-compare-text"><strong>' + escapeHtml(clip.corrected) + '</strong></p>' +
          '</div>' +
        '</div>' +
        '<p class="srd-rule-note"><strong>Belfast Desk Note:</strong> ' + escapeHtml(clip.rule) + '</p>';
    }

    const nextBtn = el('srd-next-btn');
    if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.textContent = state.currentIndex + 1 === state.roundClips.length
        ? 'View Desk Verdict'
        : 'Next Clip';
    }

    announce(repairCorrect
      ? 'Clean repair stamped: ' + clip.corrected
      : 'Review the natural C1 repair: ' + clip.corrected);
  }

  function advanceClip() {
    const audio = el('srd-audio-el');
    if (audio) audio.pause();

    if (state.currentIndex + 1 < state.roundClips.length) {
      state.currentIndex += 1;
      renderCurrentClip();
      playSpotCue();
    } else {
      finishRound();
    }
  }

  /* ------------------------------------------------------------------------
     Verdict Card & Shareable Text
     ------------------------------------------------------------------------ */
  function finishRound() {
    stopTimer();
    const audio = el('srd-audio-el');
    if (audio) audio.pause();

    const arena = el('srd-arena-section');
    const verdict = el('srd-verdict-section');
    if (arena) arena.hidden = true;
    if (verdict) verdict.hidden = false;

    const total = state.results.length;
    const correctCount = state.results.filter(function (r) { return r.repairCorrect; }).length;
    const cleanFirstTaps = state.results.filter(function (r) { return r.repairCorrect && r.firstTapClean; }).length;
    const earOnlyCount = state.results.filter(function (r) { return r.earOnlyCatch; }).length;
    const precisionPct = total > 0 ? Math.round((cleanFirstTaps / total) * 100) : 0;

    let title = 'Good Warm-Up at the Desk';
    let summary = 'Replay the missed clips aloud once each: hearing the faulty phrase next to the C1 repair locks the pattern into live speech.';
    if (correctCount === total && precisionPct >= 80) {
      title = 'Razor-Sharp Broadcast Ear';
      summary = 'You caught every spoken slip cleanly and stamped the natural C1 repair without second-guessing.';
    } else if (correctCount >= Math.ceil(total * 0.8)) {
      title = 'Strong Belfast-Desk Ear';
      summary = 'Most spoken habits jumped straight out at you. Review the one slip family below so it stops sneaking into fast answers.';
    } else if (correctCount >= Math.ceil(total * 0.6)) {
      title = 'Steady Progress Under Studio Speed';
      summary = 'You spotted the core errors, though a couple of subtle prepositions or tense frames slipped past at natural pace.';
    }

    if (el('srd-verdict-kicker')) {
      el('srd-verdict-kicker').textContent = state.mode === 'daily'
        ? 'Daily Desk Edition (' + state.dateKey + ')'
        : 'Full Clinic Verdict (' + CATEGORY_MAP[state.category] + ')';
    }
    if (el('srd-verdict-title')) el('srd-verdict-title').textContent = title;
    if (el('srd-verdict-summary')) el('srd-verdict-summary').textContent = summary;

    if (el('srd-kpi-score')) el('srd-kpi-score').textContent = correctCount + ' / ' + total;
    if (el('srd-kpi-score-note')) {
      el('srd-kpi-score-note').textContent = earOnlyCount > 0
        ? earOnlyCount + ' caught purely by ear'
        : 'Clean C1 spoken repairs';
    }
    if (el('srd-kpi-precision')) el('srd-kpi-precision').textContent = precisionPct + '%';
    if (el('srd-kpi-time')) {
      el('srd-kpi-time').textContent = state.timerEnabled ? formatClock(state.secondsLeft) : 'Untimed';
    }
    if (el('srd-kpi-time-note')) {
      el('srd-kpi-time-note').textContent = state.timerEnabled
        ? (state.timerExpired ? 'Finished after 90s bell' : 'Remaining on 90s clock')
        : 'Untimed clinic study';
    }

    /* Tiles */
    const tilesWrap = el('srd-verdict-tiles');
    const emojiRow = [];
    if (tilesWrap) {
      tilesWrap.innerHTML = '';
      state.results.forEach(function (res, idx) {
        const tile = document.createElement('span');
        tile.className = 'srd-score-tile ' + (
          res.repairCorrect && res.firstTapClean ? 'is-perfect' : (res.repairCorrect ? 'is-partial' : 'is-miss')
        );
        tile.textContent = String(idx + 1);
        tile.title = res.clip.id + ': ' + (res.repairCorrect ? 'Repaired' : 'Review');
        tilesWrap.appendChild(tile);
        emojiRow.push(res.repairCorrect && res.firstTapClean ? '🟩' : (res.repairCorrect ? '🟨' : '🟥'));
      });
    }

    /* Category breakdown */
    const breakdownWrap = el('srd-breakdown-list');
    const catStats = {};
    state.results.forEach(function (res) {
      const k = res.clip.category;
      if (!catStats[k]) catStats[k] = { ok: 0, total: 0 };
      catStats[k].total += 1;
      if (res.repairCorrect) catStats[k].ok += 1;
    });

    if (breakdownWrap) {
      breakdownWrap.innerHTML = '';
      Object.keys(catStats).forEach(function (k) {
        const row = document.createElement('div');
        row.className = 'srd-breakdown-row';
        row.innerHTML =
          '<strong>' + escapeHtml(CATEGORY_MAP[k]) + '</strong>' +
          '<span>' + catStats[k].ok + ' / ' + catStats[k].total + ' repaired cleanly</span>';
        breakdownWrap.appendChild(row);
      });
    }

    /* Full ledger */
    const ledgerWrap = el('srd-ledger-list');
    if (ledgerWrap) {
      ledgerWrap.innerHTML = '';
      state.results.forEach(function (res, idx) {
        const item = document.createElement('div');
        item.className = 'srd-ledger-item';
        item.innerHTML =
          '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
            '<strong>Clip ' + (idx + 1) + ' (' + res.clip.id + '): ' + escapeHtml(CATEGORY_MAP[res.clip.category]) + '</strong>' +
            '<span>' + (res.repairCorrect ? 'Clean Repair' : 'Needs Review') + '</span>' +
          '</div>' +
          '<div style="font-size:0.86rem;color:#526277;">Slip: ' + escapeHtml(res.clip.original) + '</div>' +
          '<div style="font-size:0.88rem;color:#065f46;"><strong>C1 Repair:</strong> ' + escapeHtml(res.clip.corrected) + '</div>' +
          '<div style="font-size:0.82rem;color:#334155;">' + escapeHtml(res.clip.rule) + '</div>';
        ledgerWrap.appendChild(item);
      });
    }

    /* Shareable verdict text */
    const shareText = [
      'The Spoken Repair Desk (GarethEnglish.com)',
      (state.mode === 'daily' ? 'Daily Desk Edition: ' + state.dateKey : 'Full Clinic: ' + CATEGORY_MAP[state.category]),
      'Score: ' + correctCount + '/' + total + ' | First-Tap Precision: ' + precisionPct + '% | Clock: ' + (state.timerEnabled ? formatClock(state.secondsLeft) : 'Untimed'),
      emojiRow.join(' '),
      'https://garethenglish.com/spoken-repair-desk.html'
    ].join('\n');

    const copyPre = el('srd-verdict-copy-text');
    if (copyPre) copyPre.textContent = shareText;

    trackEvent('srd_round_complete', {
      mode: state.mode,
      score: correctCount,
      total: total,
      precision_pct: precisionPct
    });

    verdict.scrollIntoView({ behavior: 'smooth', block: 'start' });
    announce('Round finished. You repaired ' + correctCount + ' of ' + total + ' spoken clips.');
  }

  /* ------------------------------------------------------------------------
     Invoker Commands (--copy) with Progressive Fallback
     ------------------------------------------------------------------------ */
  function initInvokerCopy() {
    const target = el('srd-verdict-copy-text');
    const copyBtn = document.querySelector('button[command="--copy"][commandfor="srd-verdict-copy-text"]');
    if (!target || !copyBtn) return;

    const tip = copyBtn.parentElement ? copyBtn.parentElement.querySelector('.srd-copy-tip') : null;

    function doCopy() {
      const text = target.textContent || '';
      if (!text) return;
      const done = function () {
        copyBtn.classList.add('is-copied');
        if (tip) tip.textContent = 'Copied to clipboard';
        playSpotCue();
        setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          if (tip) tip.textContent = '';
        }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(done);
      } else {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (_) {}
        done();
      }
    }

    let handledByCommand = false;
    target.addEventListener('command', function (e) {
      if (e.command === '--copy') {
        handledByCommand = true;
        doCopy();
      }
    });

    copyBtn.addEventListener('click', function () {
      setTimeout(function () {
        if (!handledByCommand) doCopy();
        handledByCommand = false;
      }, 0);
    });
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function wireEvents() {
    const dailyDate = el('srd-daily-date');
    if (dailyDate) dailyDate.textContent = state.dateKey;

    const modeDaily = el('srd-mode-daily');
    if (modeDaily) {
      modeDaily.addEventListener('click', function () {
        if (state.mode === 'daily') return;
        playSpotCue();
        startRound('daily', 'all');
      });
    }

    const modeClinic = el('srd-mode-clinic');
    if (modeClinic) {
      modeClinic.addEventListener('click', function () {
        if (state.mode === 'clinic') return;
        playSpotCue();
        state.timerEnabled = false;
        startRound('clinic', 'all');
      });
    }

    const pauseBtn = el('srd-pause-btn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        if (!state.timerEnabled || state.timerExpired) return;
        if (state.timerRunning) {
          stopTimer();
        } else {
          startTimer();
        }
        renderTimerUi();
      });
    }

    const clockToggleBtn = el('srd-clock-toggle-btn');
    if (clockToggleBtn) {
      clockToggleBtn.addEventListener('click', function () {
        if (state.mode === 'daily') return;
        state.timerEnabled = !state.timerEnabled;
        stopTimer();
        state.secondsLeft = DAILY_CLOCK_SECONDS;
        state.timerExpired = false;
        renderTimerUi();
      });
    }

    const sfxBtn = el('srd-sfx-btn');
    if (sfxBtn) {
      sfxBtn.addEventListener('click', function () {
        sfxMuted = !sfxMuted;
        try {
          localStorage.setItem(SFX_STORAGE_KEY, sfxMuted ? '1' : '0');
        } catch (_) {}
        renderSfxToggle();
        if (!sfxMuted) playSpotCue();
      });
    }

    /* Audio console events */
    const playBtn = el('srd-play-btn');
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        toggleAudioPlayback(false);
      });
    }

    const replayClipBtn = el('srd-replay-clip-btn');
    if (replayClipBtn) {
      replayClipBtn.addEventListener('click', function () {
        toggleAudioPlayback(true);
      });
    }

    const speedBtn = el('srd-speed-btn');
    if (speedBtn) {
      speedBtn.addEventListener('click', function () {
        state.playbackRate = state.playbackRate === 1.0 ? 0.85 : 1.0;
        speedBtn.textContent = state.playbackRate === 1.0 ? '1.0x' : '0.85x';
        const audio = el('srd-audio-el');
        if (audio) audio.playbackRate = state.playbackRate;
        playSpotCue();
      });
    }

    const audio = el('srd-audio-el');
    if (audio) {
      audio.addEventListener('play', function () {
        setAudioPlayingUi(true);
      });
      audio.addEventListener('pause', function () {
        setAudioPlayingUi(false);
      });
      audio.addEventListener('ended', function () {
        state.listensOnCurrent += 1;
        const countEl = el('srd-play-count');
        if (countEl) countEl.textContent = 'Listens: ' + state.listensOnCurrent;
        setAudioPlayingUi(false);
        const fill = el('srd-progress-fill');
        if (fill) fill.style.width = '100%';
      });
      audio.addEventListener('timeupdate', function () {
        const tc = el('srd-timecode');
        const fill = el('srd-progress-fill');
        if (tc) {
          tc.textContent = formatTimecode(audio.currentTime) + ' / ' + formatTimecode(audio.duration || 0);
        }
        if (fill && audio.duration) {
          fill.style.width = Math.min(100, (audio.currentTime / audio.duration) * 100) + '%';
        }
      });
      audio.addEventListener('loadedmetadata', function () {
        const tc = el('srd-timecode');
        if (tc) tc.textContent = '0:00 / ' + formatTimecode(audio.duration || 0);
      });
    }

    /* Transcript toggle & token interactions */
    const revealBtn = el('srd-reveal-btn');
    if (revealBtn) {
      revealBtn.addEventListener('click', function () {
        toggleTranscript();
      });
    }

    const tokenArena = el('srd-token-arena');
    if (tokenArena) {
      tokenArena.addEventListener('click', function (e) {
        const btn = e.target.closest('button.srd-token');
        if (!btn || btn.disabled) return;
        handleTokenTap(btn);
      });

      tokenArena.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const btn = e.target.closest('button.srd-token');
        if (!btn) return;
        const all = Array.from(tokenArena.querySelectorAll('button.srd-token'));
        const pos = all.indexOf(btn);
        if (pos < 0) return;
        const nextPos = e.key === 'ArrowRight'
          ? Math.min(all.length - 1, pos + 1)
          : Math.max(0, pos - 1);
        if (nextPos !== pos) {
          e.preventDefault();
          all[nextPos].focus();
        }
      });
    }

    const nextBtn = el('srd-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', advanceClip);

    const replayRoundBtn = el('srd-replay-round-btn');
    if (replayRoundBtn) {
      replayRoundBtn.addEventListener('click', function () {
        startRound(state.mode, state.category);
      });
    }

    const openClinicBtn = el('srd-open-clinic-btn');
    if (openClinicBtn) {
      openClinicBtn.addEventListener('click', function () {
        state.timerEnabled = false;
        startRound('clinic', 'all');
      });
    }
  }

  /* Expose deterministic helpers for automated checks */
  window.__gmSpokenRepairEngine = {
    SPOKEN_CLIPS: SPOKEN_CLIPS,
    CATEGORIES: CATEGORIES,
    buildDailySet: buildDailySet
  };

  document.addEventListener('DOMContentLoaded', function () {
    initInvokerCopy();
    renderSfxToggle();
    wireEvents();
    startRound('daily', 'all');
  });
})();
