/* ==========================================================
   Connected Speech & Rhythm Lab
   Offline STFT Spectrogram, Dual-Layer Canvas, Live Mic Overlay,
   Contrast Scorer, Daily 5, Duel Mode & Self-Test
   ========================================================== */
(() => {
  'use strict';

  const D = window.CONNECTED_SPEECH_DATA;
  if (!D) {
    console.error('connected-speech-data.js must be loaded before connected-speech.js');
    return;
  }

  const STORAGE_KEY = 'gm_connected_speech_state_v1';
  const BEST_STORAGE_KEY = 'gm_speech_best_v1';
  const STUDY_DAYS_KEY = 'gm_study_days_v1';
  const SFX_PREF_KEY = 'gm_connected_speech_sfx_v1';
  const CLEAN_KEY = 'gm_teacher_clean_screenshare';
  const SHARE_BASE_URL = 'https://garethenglish.com/connected-speech-lab.html';
  const BUNDLE_URL = 'assets/audio/tts/connected-speech-bundle.js';
  const ROMAN_ACTS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  const ENVELOPE_BUCKETS = 120;
  const SPEC_COLS = 96;
  const SPEC_BANDS = 36;
  const FFT_SIZE = 512;

  const $ = (id) => document.getElementById(id);

  /* ---------------- STATE ---------------- */
  let state = {
    currentIdx: 0,
    streak: 0,
    dailyStreak: 0,
    lastDailyDate: '',
    lastDailyGrid: '',
    completedIds: [],
    missedIds: [],
    bestScores: {},
    playerName: ''
  };

  let personalBest = {
    bestAccuracy: 0,
    bestRunAvg: 0,
    bestStreak: 0,
    completedActs: [],
    updatedAt: ''
  };
  let sessionNewBest = { accuracy: false, streak: false };
  let fieldGuideReturnFocus = null;

  let currentDrill = D.allDrills[0];
  let renderGen = 0;
  let playbackSpeed = 1.0;
  let quietMode = false;
  let soundEnabled = true;
  let inSelfTest = false;

  // Session prosody history (drillId -> { pct, peakPct, valleyPct, passed, attempts })
  const sessionHistory = new Map();

  // Retina DPR logical canvas dimensions
  let canvasLogicalW = 760;
  let canvasLogicalH = 260;
  let canvasDpr = 1;
  let currentPlayheadNorm = 0;

  // Tap-rhythm musical timing, beat pulse strip & canvas ripples
  let tapSeqStartTs = 0;
  let tapFirstPos = 0;
  let tapLastPadIdx = -1;
  let activeCanvasRipples = [];
  let rippleRafId = null;
  let currentActiveTokenIdx = -1;
  let currentBeatTimeline = [];
  let activeBeatIdx = -1;
  let beatPulseTapTimer = null;

  // Audio contexts & bundle state
  let decodeCtx = null;
  let playCtx = null;
  let bundlePromise = null;
  const analysisCache = new Map();

  // Playback / recording state
  let isPlayingRef = false;
  let isPlayRefPending = false;
  let playRefSeq = 0;
  let isPlayingMine = false;
  let isComparing = false;
  let isRecording = false;
  let activeSourceNode = null;
  let fallbackAudioEl = null;
  let playStartTs = 0;
  let playTotalMs = 2000;
  let playSweepMode = 'ref'; // 'ref' | 'mine'
  let rafId = null;
  let compareAbort = false;

  // Mic / capture state
  let micStream = null;
  let micSource = null;
  let analyser = null;
  let freqData = null;
  let timeData = null;
  let mediaRecorder = null;
  let recChunks = [];
  let recordStartTs = 0;
  let recordWindowMs = 3200;

  // Student envelope & captured audio
  let studentEnvelope = new Float32Array(ENVELOPE_BUCKETS);
  let hasStudentTrace = false;
  let isSimulatedTake = false;
  let userAudioBuffer = null;
  let userAudioUrl = '';
  let lastScoreResult = null;
  let takeBaseStreak = null;
  let takeAttemptRecorded = false;
  let takeSolveSfxPlayed = false;
  let takeDailyWritten = false;
  let takeDuelWritten = false;
  let takeWeakestWritten = false;
  let takeFinalized = false;

  // Modes
  let dailyActive = false;
  let dailyData = null;
  let dailyStep = 0;
  let dailyResults = [];

  let duelActive = false;
  let duelSpec = null;
  let duelStep = 0;
  let duelResults = [];
  let duelElapsedMs = 0;
  let duelTurnStartedAt = null;
  let duelTimerInterval = null;

  let weakestActive = false;
  let weakestSteps = [];
  let weakestStep = 0;
  let weakestResults = [];

  let activeRecapMode = null;
  let recapReturnFocus = null;

  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_) {
      return false;
    }
  }

  /* ---------------- STUDIO WEB AUDIO MICRO-SFX (MUTEABLE) ---------------- */
  function loadSfxPreference() {
    try {
      const saved = localStorage.getItem(SFX_PREF_KEY);
      if (saved === 'off') soundEnabled = false;
      else if (saved === 'on') soundEnabled = true;
    } catch (_) {}
  }

  function saveSfxPreference() {
    if (inSelfTest) return;
    try {
      localStorage.setItem(SFX_PREF_KEY, soundEnabled ? 'on' : 'off');
    } catch (_) {}
  }

  function syncSoundToggleUI() {
    const btn = $('audio-toggle');
    if (!btn) return;
    btn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
    btn.textContent = soundEnabled ? '🔊 SFX On' : '🔇 SFX Muted';
  }

  function toggleStudioSound() {
    soundEnabled = !soundEnabled;
    saveSfxPreference();
    syncSoundToggleUI();
    if (soundEnabled) sfx('switch');
  }

  function getPlayCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!playCtx) playCtx = new Ctx();
    if (playCtx.state === 'suspended') {
      playCtx.resume().catch(() => {});
    }
    return playCtx;
  }

  function getDecodeCtx() {
    if (decodeCtx) return decodeCtx;
    const OffCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (OffCtx) {
      decodeCtx = new OffCtx(1, 1, 44100);
      return decodeCtx;
    }
    return getPlayCtx();
  }

  function playUiTone(freq, dur, vol, type = 'sine', delay = 0, endFreq = null) {
    if (!soundEnabled || inSelfTest) return;
    const ctx = getPlayCtx();
    if (!ctx) return;
    try {
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (endFreq && endFreq > 0) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
      }
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch (_) {}
  }

  function sfx(kind) {
    if (!soundEnabled || inSelfTest) return;
    if (kind === 'stress') {
      // Crisp accented wooden studio metronome block
      playUiTone(880, 0.032, 0.042, 'triangle', 0, 520);
      playUiTone(2350, 0.012, 0.014, 'sine', 0, 1400);
    } else if (kind === 'weak') {
      // Soft unstressed wood tap for /ə/ valleys
      playUiTone(460, 0.024, 0.02, 'sine', 0, 300);
    } else if (kind === 'locked') {
      // Subtle harmonic shimmer on Locked In timing
      playUiTone(1318.5, 0.048, 0.012, 'sine', 0.006);
    } else if (kind === 'switch') {
      // Clean broadcast console switch click
      playUiTone(1680, 0.01, 0.016, 'triangle', 0, 820);
    } else if (kind === 'nudge') {
      // Gentle neutral two-step cue for developing takes
      playUiTone(440, 0.08, 0.018, 'sine', 0);
      playUiTone(392, 0.11, 0.016, 'sine', 0.075);
    } else if (kind === 'solve') {
      // Warm BBC-style studio triad chime on nailed prosody
      playUiTone(523.25, 0.14, 0.028, 'sine', 0);
      playUiTone(659.25, 0.16, 0.026, 'sine', 0.075);
      playUiTone(783.99, 0.22, 0.024, 'sine', 0.15);
    }
  }

  /* ---------------- TELEMETRY & STORAGE ---------------- */
  function trackEvent(eventName, params) {
    if (inSelfTest) return;
    try {
      if (typeof window.trackFunnelEvent === 'function') {
        window.trackFunnelEvent(eventName, { tool: 'connected-speech-lab', ...(params || {}) });
      }
    } catch (_) {}
  }

  function ensureState(raw) {
    const out = {
      currentIdx: 0,
      streak: 0,
      dailyStreak: 0,
      lastDailyDate: '',
      lastDailyGrid: '',
      completedIds: [],
      missedIds: [],
      bestScores: {},
      playerName: ''
    };
    if (raw && typeof raw === 'object') {
      const idx = parseInt(raw.currentIdx, 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < D.allDrills.length) out.currentIdx = idx;
      out.streak = Math.max(0, parseInt(raw.streak, 10) || 0);
      out.dailyStreak = Math.max(0, parseInt(raw.dailyStreak, 10) || 0);
      out.lastDailyDate = typeof raw.lastDailyDate === 'string' ? raw.lastDailyDate : '';
      out.lastDailyGrid = typeof raw.lastDailyGrid === 'string' ? raw.lastDailyGrid : '';
      if (Array.isArray(raw.completedIds)) {
        out.completedIds = [...new Set(raw.completedIds.filter((id) => Boolean(D.findById(id))))];
      }
      if (Array.isArray(raw.missedIds)) {
        out.missedIds = [...new Set(raw.missedIds.filter((id) => Boolean(D.findById(id))))];
      }
      if (raw.bestScores && typeof raw.bestScores === 'object') {
        Object.keys(raw.bestScores).forEach((k) => {
          if (D.findById(k)) {
            out.bestScores[k] = Math.max(0, Math.min(100, Math.round(Number(raw.bestScores[k]) || 0)));
          }
        });
      }
      if (typeof raw.playerName === 'string') {
        out.playerName = raw.playerName.replace(/[^A-Za-z0-9 _.-]/g, '').trim().slice(0, 18);
      }
    }
    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      state = ensureState(raw ? JSON.parse(raw) : null);
    } catch (_) {
      state = ensureState(null);
    }
  }

  function saveState() {
    if (inSelfTest) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getLocalIsoDate(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function recordStudyDay(dateStr) {
    if (inSelfTest || /[?&]selftest=1\b/.test(location.search)) return;
    const day = /^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || '')) ? String(dateStr) : getLocalIsoDate();
    try {
      const raw = localStorage.getItem(STUDY_DAYS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(parsed)
        ? parsed.filter((item) => typeof item === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item))
        : [];
      if (list.indexOf(day) === -1) list.push(day);
      list.sort();
      localStorage.setItem(STUDY_DAYS_KEY, JSON.stringify(list.slice(-30)));
    } catch (_) {}
  }

  /* ---------------- PERSISTED PERSONAL BEST & MASTERY SEAL (gm_speech_best_v1) ---------------- */
  function ensurePersonalBest(raw) {
    const out = {
      bestAccuracy: 0,
      bestRunAvg: 0,
      bestStreak: 0,
      completedActs: [],
      updatedAt: ''
    };
    if (raw && typeof raw === 'object') {
      out.bestAccuracy = Math.max(0, Math.min(100, Math.round(Number(raw.bestAccuracy) || 0)));
      out.bestRunAvg = Math.max(0, Math.min(100, Math.round(Number(raw.bestRunAvg) || 0)));
      out.bestStreak = Math.max(0, Math.round(Number(raw.bestStreak) || 0));
      if (Array.isArray(raw.completedActs)) {
        out.completedActs = [...new Set(
          raw.completedActs
            .map((a) => parseInt(a, 10))
            .filter((a) => !Number.isNaN(a) && a >= 1 && a <= D.acts.length)
        )].sort((a, b) => a - b);
      }
      if (typeof raw.updatedAt === 'string') out.updatedAt = raw.updatedAt;
    }
    return out;
  }

  function computeCompletedActsFromState() {
    const cleared = [];
    D.acts.forEach((actMeta) => {
      const drills = D.allDrills.filter((d) => d.act === actMeta.act);
      if (!drills.length) return;
      const allPassed = drills.every((d) => (state.bestScores[d.id] || 0) >= 75 || state.completedIds.includes(d.id));
      if (allPassed) cleared.push(actMeta.act);
    });
    return cleared;
  }

  function loadPersonalBest() {
    try {
      const raw = localStorage.getItem(BEST_STORAGE_KEY);
      personalBest = ensurePersonalBest(raw ? JSON.parse(raw) : null);
    } catch (_) {
      personalBest = ensurePersonalBest(null);
    }
    // Reconcile any prior progress already stored in state
    const maxScore = Object.values(state.bestScores || {}).reduce((acc, v) => Math.max(acc, Number(v) || 0), 0);
    if (maxScore > personalBest.bestAccuracy) personalBest.bestAccuracy = maxScore;
    if (state.streak > personalBest.bestStreak) personalBest.bestStreak = state.streak;
    const derivedActs = computeCompletedActsFromState();
    personalBest.completedActs = [...new Set([...personalBest.completedActs, ...derivedActs])].sort((a, b) => a - b);
  }

  function savePersonalBest() {
    if (inSelfTest) return;
    try {
      personalBest.updatedAt = new Date().toISOString();
      localStorage.setItem(BEST_STORAGE_KEY, JSON.stringify(personalBest));
    } catch (_) {}
  }

  function updatePersonalBestFromTake(drill, res) {
    let changed = false;
    let isNewAcc = false;
    let isNewStreak = false;
    let actClearedNow = false;

    if (res && res.overallPct > personalBest.bestAccuracy) {
      personalBest.bestAccuracy = res.overallPct;
      sessionNewBest.accuracy = true;
      isNewAcc = true;
      changed = true;
    }
    if (state.streak > personalBest.bestStreak) {
      personalBest.bestStreak = state.streak;
      sessionNewBest.streak = true;
      isNewStreak = true;
      changed = true;
    }

    const actNum = drill ? drill.act : 0;
    const actDrills = actNum ? D.allDrills.filter((d) => d.act === actNum) : [];
    const actAllPassed = actDrills.length > 0 && actDrills.every(
      (d) => (state.bestScores[d.id] || 0) >= 75 || state.completedIds.includes(d.id)
    );
    const actAvg = actDrills.length > 0
      ? Math.round(actDrills.reduce((sum, d) => sum + (state.bestScores[d.id] || 0), 0) / actDrills.length)
      : 0;

    if (actAllPassed && actNum >= 1 && !personalBest.completedActs.includes(actNum)) {
      personalBest.completedActs = [...personalBest.completedActs, actNum].sort((a, b) => a - b);
      actClearedNow = true;
      changed = true;
    }
    if (actAllPassed && actAvg > personalBest.bestRunAvg) {
      personalBest.bestRunAvg = actAvg;
      changed = true;
    }
    if (changed) savePersonalBest();
    syncPersonalBestUI();

    return {
      isNewAcc,
      isNewStreak,
      actClearedNow,
      actAllPassed,
      actNum,
      actAvg
    };
  }

  function updatePersonalBestFromRun(avgPct) {
    if (avgPct > personalBest.bestRunAvg) {
      personalBest.bestRunAvg = Math.min(100, Math.round(avgPct));
      savePersonalBest();
      syncPersonalBestUI();
    }
  }

  function syncPersonalBestUI() {
    const badge = $('hud-best-badge');
    if (badge) {
      const clearedCount = personalBest.completedActs.length;
      const totalActs = D.acts.length;
      badge.classList.toggle('has-mastery', clearedCount > 0);
      if (personalBest.bestAccuracy > 0) {
        badge.textContent = clearedCount > 0
          ? `🏆 Best ${personalBest.bestAccuracy}% · ${clearedCount}/${totalActs} Acts`
          : `🏆 Best ${personalBest.bestAccuracy}% · 🔥 ${personalBest.bestStreak}`;
      } else {
        badge.textContent = '🏆 Best --%';
      }
      badge.title = `Personal Best: ${personalBest.bestAccuracy || 0}% match, ${personalBest.bestStreak || 0} best streak, ${clearedCount}/${totalActs} Acts cleared (click for Prosody Report)`;
    }
    document.querySelectorAll('#act-jump-bar .act-pill[data-act]').forEach((btn) => {
      const actNum = parseInt(btn.dataset.act || '', 10);
      if (!Number.isNaN(actNum)) {
        btn.dataset.cleared = personalBest.completedActs.includes(actNum) ? 'true' : 'false';
      }
    });
  }

  function renderMasterySeal(sealEl, eyebrowEl, titleEl, opts) {
    if (!sealEl) return;
    if (!opts || !opts.show) {
      sealEl.classList.add('hidden');
      sealEl.classList.remove('is-stamped');
      return;
    }
    if (eyebrowEl && opts.eyebrow) eyebrowEl.textContent = opts.eyebrow;
    if (titleEl && opts.title) titleEl.textContent = opts.title;
    sealEl.classList.remove('hidden', 'is-stamped');
    if (!prefersReducedMotion()) {
      void sealEl.offsetWidth;
      sealEl.classList.add('is-stamped');
    }
  }

  /* ---------------- CLEAN SCREENSHARE / WHITE-LABEL GUARD ---------------- */
  function isCleanMode(forceClean) {
    if (forceClean === true) return true;
    if (forceClean === false) return false;
    try {
      if (localStorage.getItem(CLEAN_KEY) === 'true') return true;
    } catch (_) {}
    try {
      if (new URLSearchParams(location.search).get('wl') === '1') return true;
    } catch (_) {}
    return !!(document.body && document.body.classList.contains('gm-clean-screenshare'));
  }

  function syncCleanModeUI(forceClean) {
    const clean = isCleanMode(forceClean);
    if (clean && document.body && !document.body.classList.contains('gm-clean-screenshare')) {
      document.body.classList.add('gm-clean-screenshare');
    } else if (forceClean === false && document.body) {
      document.body.classList.remove('gm-clean-screenshare');
    }
    const strip = $('belfast-desk-strip');
    if (strip) strip.classList.toggle('hidden', clean);
    const bridgeWrap = document.querySelector('[data-course-bridge]');
    if (bridgeWrap) bridgeWrap.classList.toggle('hidden', clean);
    const bridgeCard = $('gm-course-bridge');
    if (bridgeCard) bridgeCard.classList.toggle('hidden', clean);
  }

  /* ---------------- PROTOCOL-ADAPTIVE BUNDLE & AUDIO DECODING ---------------- */
  function ensureFileBundleLoaded() {
    if (window.location.protocol !== 'file:') {
      return Promise.resolve();
    }
    if (window.GARETH_CONNECTED_SPEECH_B64) {
      return Promise.resolve();
    }
    if (bundlePromise) return bundlePromise;

    bundlePromise = new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = BUNDLE_URL;
      script.async = true;
      script.onload = resolve;
      script.onerror = resolve;
      document.head.appendChild(script);
    });
    return bundlePromise;
  }

  async function fetchOrBundleArrayBuffer(url) {
    if (window.location.protocol === 'file:') {
      await ensureFileBundleLoaded();
      const map = window.GARETH_CONNECTED_SPEECH_B64;
      if (map && map[url]) {
        const bin = window.atob(map[url]);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
          bytes[i] = bin.charCodeAt(i);
        }
        return bytes.buffer;
      }
    }
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status} for ${url}`);
    return resp.arrayBuffer();
  }

  async function decodeBytesSafe(arrayBuffer) {
    const ctx = getDecodeCtx();
    if (!ctx) throw new Error('AudioContext unavailable');
    const copy = arrayBuffer.slice(0);
    return ctx.decodeAudioData(copy);
  }

  /* ---------------- OFFLINE STFT SPECTROGRAM & ENVELOPE DSP ---------------- */
  const hannWindow = (() => {
    const w = new Float32Array(FFT_SIZE);
    for (let i = 0; i < FFT_SIZE; i++) {
      w[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (FFT_SIZE - 1)));
    }
    return w;
  })();

  function fftRadix2(re, im) {
    const n = re.length;
    let j = 0;
    for (let i = 0; i < n; i++) {
      if (i < j) {
        const tr = re[i]; re[i] = re[j]; re[j] = tr;
        const ti = im[i]; im[i] = im[j]; im[j] = ti;
      }
      let m = n >> 1;
      while (m >= 1 && j >= m) {
        j -= m;
        m >>= 1;
      }
      j += m;
    }
    for (let size = 2; size <= n; size <<= 1) {
      const half = size >> 1;
      const step = (-2 * Math.PI) / size;
      for (let start = 0; start < n; start += size) {
        for (let k = 0; k < half; k++) {
          const angle = k * step;
          const wr = Math.cos(angle);
          const wi = Math.sin(angle);
          const idx1 = start + k;
          const idx2 = idx1 + half;
          const tr = wr * re[idx2] - wi * im[idx2];
          const ti = wr * im[idx2] + wi * re[idx2];
          re[idx2] = re[idx1] - tr;
          im[idx2] = im[idx1] - ti;
          re[idx1] += tr;
          im[idx1] += ti;
        }
      }
    }
  }

  function findActiveSpeechBounds(samples, sampleRate) {
    const win = Math.max(64, Math.floor(sampleRate * 0.025));
    const step = Math.max(32, Math.floor(sampleRate * 0.01));
    const rmsList = [];
    let maxRms = 0;
    for (let i = 0; i + win <= samples.length; i += step) {
      let sum = 0;
      for (let k = 0; k < win; k++) {
        const v = samples[i + k];
        sum += v * v;
      }
      const r = Math.sqrt(sum / win);
      if (r > maxRms) maxRms = r;
      rmsList.push({ idx: i, r });
    }
    if (maxRms < 1e-4 || rmsList.length === 0) {
      return { startSample: 0, endSample: samples.length, maxRms };
    }
    const thresh = maxRms * 0.05;
    let firstIdx = 0;
    let lastIdx = rmsList.length - 1;
    for (let i = 0; i < rmsList.length; i++) {
      if (rmsList[i].r >= thresh) {
        firstIdx = i;
        break;
      }
    }
    for (let i = rmsList.length - 1; i >= 0; i--) {
      if (rmsList[i].r >= thresh) {
        lastIdx = i;
        break;
      }
    }
    const padLead = Math.floor(sampleRate * 0.03);
    const padTail = Math.floor(sampleRate * 0.04);
    const startSample = Math.max(0, rmsList[firstIdx].idx - padLead);
    const endSample = Math.min(samples.length, rmsList[lastIdx].idx + win + padTail);
    if (endSample - startSample < Math.floor(sampleRate * 0.25)) {
      return { startSample: 0, endSample: samples.length, maxRms };
    }
    return { startSample, endSample, maxRms };
  }

  function computeEnvelopeFromSamples(samples, startSample, endSample, bucketsCount) {
    const span = Math.max(1, endSample - startSample);
    const raw = new Float32Array(bucketsCount);
    let maxVal = 1e-5;
    for (let b = 0; b < bucketsCount; b++) {
      const a = startSample + Math.floor((b / bucketsCount) * span);
      const z = Math.max(a + 1, startSample + Math.floor(((b + 1) / bucketsCount) * span));
      let sum = 0;
      for (let i = a; i < z && i < samples.length; i++) {
        const s = samples[i];
        sum += s * s;
      }
      const rms = Math.sqrt(sum / Math.max(1, z - a));
      raw[b] = rms;
      if (rms > maxVal) maxVal = rms;
    }
    // Gentle 3-tap smoothing + normalization
    const out = new Float32Array(bucketsCount);
    for (let b = 0; b < bucketsCount; b++) {
      const prev = raw[Math.max(0, b - 1)];
      const cur = raw[b];
      const next = raw[Math.min(bucketsCount - 1, b + 1)];
      const smoothed = (prev * 0.2 + cur * 0.6 + next * 0.2) / maxVal;
      out[b] = Math.min(0.98, Math.max(0.03, smoothed));
    }
    return out;
  }

  function computeSpectrogram(samples, sampleRate, startSample, endSample) {
    const span = Math.max(FFT_SIZE, endSample - startSample);
    const grid = new Float32Array(SPEC_COLS * SPEC_BANDS);
    const re = new Float32Array(FFT_SIZE);
    const im = new Float32Array(FFT_SIZE);

    // Log-spaced frequency bins from 90 Hz to min(5200, nyquist)
    const minHz = 90;
    const maxHz = Math.min(5200, sampleRate * 0.48);
    const halfBins = FFT_SIZE / 2;
    const bandBounds = [];
    for (let band = 0; band < SPEC_BANDS; band++) {
      const f0 = minHz * Math.pow(maxHz / minHz, band / SPEC_BANDS);
      const f1 = minHz * Math.pow(maxHz / minHz, (band + 1) / SPEC_BANDS);
      const b0 = Math.max(1, Math.floor((f0 / sampleRate) * FFT_SIZE));
      const b1 = Math.min(halfBins - 1, Math.max(b0, Math.ceil((f1 / sampleRate) * FFT_SIZE)));
      bandBounds.push([b0, b1]);
    }

    let maxLog = 1e-4;
    for (let col = 0; col < SPEC_COLS; col++) {
      const center = startSample + Math.floor(((col + 0.5) / SPEC_COLS) * span);
      const frameStart = center - (FFT_SIZE >> 1);
      for (let i = 0; i < FFT_SIZE; i++) {
        const sIdx = frameStart + i;
        const val = (sIdx >= 0 && sIdx < samples.length) ? samples[sIdx] : 0;
        re[i] = val * hannWindow[i];
        im[i] = 0;
      }
      fftRadix2(re, im);

      for (let band = 0; band < SPEC_BANDS; band++) {
        const [b0, b1] = bandBounds[band];
        let peakMag = 0;
        for (let k = b0; k <= b1; k++) {
          const mag = Math.sqrt(re[k] * re[k] + im[k] * im[k]) / (FFT_SIZE * 0.5);
          if (mag > peakMag) peakMag = mag;
        }
        const logVal = Math.log1p(peakMag * 42);
        grid[col * SPEC_BANDS + band] = logVal;
        if (logVal > maxLog) maxLog = logVal;
      }
    }

    for (let i = 0; i < grid.length; i++) {
      grid[i] = Math.min(1, grid[i] / maxLog);
    }

    return { cols: SPEC_COLS, bands: SPEC_BANDS, grid };
  }

  function buildFallbackEnvelope(drill) {
    const env = new Float32Array(ENVELOPE_BUCKETS);
    for (let b = 0; b < ENVELOPE_BUCKETS; b++) {
      const pos = b / (ENVELOPE_BUCKETS - 1);
      let val = 0.22;
      drill.peaks.forEach((p) => {
        const d = (pos - p.pos) / 0.06;
        val += (p.amp - 0.22) * Math.exp(-0.5 * d * d);
      });
      drill.valleys.forEach((v) => {
        const d = (pos - v.pos) / 0.045;
        val -= 0.16 * Math.exp(-0.5 * d * d);
      });
      env[b] = Math.min(0.97, Math.max(0.06, val));
    }
    return env;
  }

  function analyzeAudioBuffer(buffer, drill) {
    const samples = buffer.getChannelData(0);
    const sampleRate = buffer.sampleRate;
    const { startSample, endSample } = findActiveSpeechBounds(samples, sampleRate);
    const envelope = computeEnvelopeFromSamples(samples, startSample, endSample, ENVELOPE_BUCKETS);
    const spectrogram = computeSpectrogram(samples, sampleRate, startSample, endSample);
    const activeStartSec = startSample / sampleRate;
    const activeEndSec = endSample / sampleRate;
    return {
      drillId: drill.id,
      buffer,
      sampleRate,
      durationSec: buffer.duration,
      activeStartSec,
      activeEndSec,
      activeSpanSec: Math.max(0.4, activeEndSec - activeStartSec),
      envelope,
      spectrogram,
      peaks: drill.peaks,
      valleys: drill.valleys
    };
  }

  function synthesizeProsodyBuffer(drill) {
    const profile = drill.synthProfile || {};
    const sampleRate = 22050;
    const durationSec = Math.max(1.8, Math.min(4.5, Number(profile.durationSec) || 2.8));
    const leadSec = 0.08;
    const tailSec = 0.1;
    const activeSec = Math.max(1.2, durationSec - leadSec - tailSec);
    const totalSamples = Math.round(durationSec * sampleRate);
    const samples = new Float32Array(totalSamples);
    const baseHz = Number(profile.baseHz) || 156;
    const intonation = profile.intonation || 'broadcast_fall';
    const peaks = drill.peaks || [];
    const valleys = drill.valleys || [];

    let phase = 0;
    let maxAbs = 1e-4;

    for (let i = 0; i < totalSamples; i++) {
      const t = i / sampleRate;
      if (t < leadSec || t > leadSec + activeSec) {
        samples[i] = 0;
        continue;
      }
      const pos = (t - leadSec) / activeSec;

      // Soft phrasing boundary taper at start and end of active speech
      const edgeFade = Math.min(1, pos / 0.045, (1 - pos) / 0.055);

      // Compute stress-peak envelope and schwa-valley dips
      let env = 0.24;
      for (let p = 0; p < peaks.length; p++) {
        const d = (pos - peaks[p].pos) / 0.056;
        env += (peaks[p].amp - 0.2) * Math.exp(-0.5 * d * d);
      }
      for (let v = 0; v < valleys.length; v++) {
        const d = (pos - valleys[v].pos) / 0.042;
        env -= 0.14 * Math.exp(-0.5 * d * d);
      }
      env = Math.min(0.98, Math.max(0.06, env)) * edgeFade;

      // Natural British pitch declination with stressed-syllable pitch accents
      let f0 = baseHz * (1.08 - 0.26 * pos);
      if (intonation === 'rising_question' && pos > 0.78) {
        f0 += baseHz * 0.24 * ((pos - 0.78) / 0.22);
      } else if (intonation === 'lecture_pivot' && pos > 0.34 && pos < 0.5) {
        f0 += baseHz * 0.08 * Math.sin(((pos - 0.34) / 0.16) * Math.PI);
      }
      for (let p = 0; p < peaks.length; p++) {
        const d = (pos - peaks[p].pos) / 0.052;
        f0 += 32 * peaks[p].amp * Math.exp(-0.5 * d * d);
      }

      phase += (2 * Math.PI * f0) / sampleRate;

      // Warm vocal-formant harmonic stack lighting 300 Hz - 3.6 kHz STFT bands cleanly
      const bright = 0.35 + 0.65 * env;
      const wave =
        Math.sin(phase) * 0.52 +
        Math.sin(phase * 2 + 0.2) * (0.28 * bright) +
        Math.sin(phase * 3 + 0.4) * (0.22 * bright) +
        Math.sin(phase * 5 + 0.7) * (0.14 * bright * bright) +
        Math.sin(phase * 8 + 1.1) * (0.09 * bright * bright) +
        Math.sin(phase * 12 + 0.3) * (0.05 * bright * bright);

      const out = wave * env;
      samples[i] = out;
      const abs = Math.abs(out);
      if (abs > maxAbs) maxAbs = abs;
    }

    const norm = 0.52 / maxAbs;
    for (let i = 0; i < totalSamples; i++) {
      samples[i] *= norm;
    }

    const ctx = getDecodeCtx() || getPlayCtx();
    if (ctx && typeof ctx.createBuffer === 'function') {
      const buf = ctx.createBuffer(1, totalSamples, sampleRate);
      buf.getChannelData(0).set(samples);
      return buf;
    }
    return {
      sampleRate,
      duration: totalSamples / sampleRate,
      length: totalSamples,
      getChannelData: () => samples
    };
  }

  function getSpeedLabel(spd) {
    return Number(spd) <= 0.9 ? '0.8x Slow Studio' : '1.0x Natural British';
  }

  function encodeBufferToWavBlobUrl(audioBuffer) {
    if (!audioBuffer || typeof Blob === 'undefined' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
      return '';
    }
    try {
      const samples = audioBuffer.getChannelData(0);
      const sampleRate = Math.round(audioBuffer.sampleRate || 22050);
      const numSamples = samples.length;
      const bytesPerSample = 2;
      const dataSize = numSamples * bytesPerSample;
      const buf = new ArrayBuffer(44 + dataSize);
      const view = new DataView(buf);
      const writeStr = (off, str) => {
        for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
      };
      writeStr(0, 'RIFF');
      view.setUint32(4, 36 + dataSize, true);
      writeStr(8, 'WAVE');
      writeStr(12, 'fmt ');
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, 1, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * bytesPerSample, true);
      view.setUint16(32, bytesPerSample, true);
      view.setUint16(34, 16, true);
      writeStr(36, 'data');
      view.setUint32(40, dataSize, true);
      let offset = 44;
      for (let i = 0; i < numSamples; i++) {
        const s = Math.max(-1, Math.min(1, samples[i]));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        offset += 2;
      }
      return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    } catch (_) {
      return '';
    }
  }

  function configurePitchPreservingAudio(audioEl, rate) {
    if (!audioEl) return;
    const safeRate = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
    if ('preservesPitch' in audioEl) audioEl.preservesPitch = true;
    if ('mozPreservesPitch' in audioEl) audioEl.mozPreservesPitch = true;
    if ('webkitPreservesPitch' in audioEl) audioEl.webkitPreservesPitch = true;
    audioEl.defaultPlaybackRate = safeRate;
    audioEl.playbackRate = safeRate;
  }

  async function ensureDrillAnalysis(drill) {
    if (analysisCache.has(drill.id)) {
      return analysisCache.get(drill.id);
    }
    if (drill.audioMode === 'prosody_synth' || !drill.audioSrc) {
      const synthBuf = synthesizeProsodyBuffer(drill);
      const analysis = analyzeAudioBuffer(synthBuf, drill);
      analysis.isSynth = true;
      analysis.mediaUrl = encodeBufferToWavBlobUrl(synthBuf);
      analysisCache.set(drill.id, analysis);
      return analysis;
    }
    try {
      const arr = await fetchOrBundleArrayBuffer(drill.audioSrc);
      const buf = await decodeBytesSafe(arr);
      const analysis = analyzeAudioBuffer(buf, drill);
      if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
        try {
          analysis.mediaUrl = URL.createObjectURL(new Blob([arr], { type: 'audio/mpeg' }));
        } catch (_) {
          analysis.mediaUrl = '';
        }
      }
      analysisCache.set(drill.id, analysis);
      return analysis;
    } catch (err) {
      const fallback = {
        drillId: drill.id,
        buffer: null,
        mediaUrl: '',
        sampleRate: 22050,
        durationSec: 2.4,
        activeStartSec: 0,
        activeEndSec: 2.2,
        activeSpanSec: 2.2,
        envelope: buildFallbackEnvelope(drill),
        spectrogram: null,
        peaks: drill.peaks,
        valleys: drill.valleys
      };
      return fallback;
    }
  }

  /* ---------------- DUAL-LAYER RETINA CANVAS RENDERING ---------------- */
  function resizeStudioCanvases() {
    const stack = $('canvas-stack') || document.querySelector('.canvas-stack');
    const refCanvas = $('cs-ref-canvas');
    const liveCanvas = $('cs-live-canvas');
    if (!refCanvas || !liveCanvas) return;

    const cssW = Math.max(260, Math.round((stack && stack.clientWidth) || refCanvas.clientWidth || 760));
    const cssH = Math.max(180, Math.round((stack && stack.clientHeight) || refCanvas.clientHeight || 260));
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2.5));

    canvasLogicalW = cssW;
    canvasLogicalH = cssH;
    canvasDpr = dpr;

    [refCanvas, liveCanvas].forEach((c) => {
      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (c.width !== targetW || c.height !== targetH) {
        c.width = targetW;
        c.height = targetH;
      }
      const ctx = c.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });

    drawReferenceLayer();
    drawLiveLayer(currentPlayheadNorm);
  }

  function getCanvasMetrics() {
    const W = canvasLogicalW;
    const H = canvasLogicalH;
    const isNarrow = W < 460;
    const padTop = isNarrow ? 26 : 30;
    const padBot = isNarrow ? 34 : 38;
    const padLeft = isNarrow ? 10 : 16;
    const padRight = isNarrow ? 20 : 28;
    const usableW = Math.max(80, W - padLeft - padRight);
    const usableH = Math.max(60, H - padTop - padBot);
    const baseLineY = H - padBot;
    return { W, H, isNarrow, padTop, padBot, padLeft, padRight, usableW, usableH, baseLineY };
  }

  function traceSmoothEnvelope(ctx, env, padLeft, usableW, baseLineY, scaleH) {
    const len = env.length;
    for (let b = 0; b < len; b++) {
      const x = padLeft + (b / (len - 1)) * usableW;
      const y = baseLineY - env[b] * scaleH;
      if (b === 0) {
        ctx.moveTo(x, y);
      } else {
        const prevX = padLeft + ((b - 1) / (len - 1)) * usableW;
        const prevY = baseLineY - env[b - 1] * scaleH;
        const midX = (prevX + x) * 0.5;
        const midY = (prevY + y) * 0.5;
        ctx.quadraticCurveTo(prevX, prevY, midX, midY);
        if (b === len - 1) ctx.lineTo(x, y);
      }
    }
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function heatColor(t) {
    // Deep studio navy -> cyan-teal -> warm broadcast amber -> bright gold
    const x = Math.max(0, Math.min(1, t));
    let r, g, b;
    if (x < 0.35) {
      const k = x / 0.35;
      r = Math.round(6 + k * 8);
      g = Math.round(14 + k * 82);
      b = Math.round(32 + k * 128);
    } else if (x < 0.7) {
      const k = (x - 0.35) / 0.35;
      r = Math.round(14 + k * 230);
      g = Math.round(96 + k * 64);
      b = Math.round(160 - k * 145);
    } else {
      const k = (x - 0.7) / 0.3;
      r = Math.round(244 + k * 11);
      g = Math.round(160 + k * 82);
      b = Math.round(15 + k * 105);
    }
    return `rgb(${r},${g},${b})`;
  }

  function drawReferenceLayer() {
    const canvas = $('cs-ref-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);

    const { W, H, isNarrow, padTop, padLeft, padRight, usableW, usableH, baseLineY } = getCanvasMetrics();
    const drill = currentDrill;
    const cached = analysisCache.get(drill.id);
    const refEnv = cached ? cached.envelope : buildFallbackEnvelope(drill);
    const spec = cached ? cached.spectrogram : null;

    ctx.clearRect(0, 0, W, H);

    // 1. Broadcast studio backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#0a1326');
    bgGrad.addColorStop(0.75, '#040a18');
    bgGrad.addColorStop(1, '#020612');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Offline STFT Spectrogram heatmap
    if (spec && spec.grid) {
      const cellW = usableW / spec.cols;
      const cellH = usableH / spec.bands;
      for (let col = 0; col < spec.cols; col++) {
        const x = padLeft + col * cellW;
        for (let band = 0; band < spec.bands; band++) {
          const val = spec.grid[col * spec.bands + band];
          if (val < 0.08) continue;
          const y = baseLineY - (band + 1) * cellH;
          ctx.fillStyle = heatColor(val);
          ctx.globalAlpha = 0.2 + val * 0.54;
          ctx.fillRect(x, y, Math.ceil(cellW + 0.5), Math.ceil(cellH + 0.5));
        }
      }
      ctx.globalAlpha = 1;
    }

    // 3. Precision horizontal frequency graticule & vertical quarter-beat grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      const y = padTop + (usableH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(W - padRight, y);
      ctx.stroke();
    }
    for (let q = 1; q <= 3; q++) {
      const qx = padLeft + usableW * (q * 0.25);
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(qx, padTop);
      ctx.lineTo(qx, baseLineY);
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('4 kHz', padLeft + 4, padTop + 10);
    ctx.fillText('1.5 kHz', padLeft + 4, padTop + usableH * 0.5);
    if (!isNarrow) {
      ctx.fillText('300 Hz', padLeft + 4, baseLineY - 26);
    }

    // 4. Weak-Form /ə/ Valley Zones
    drill.valleys.forEach((v) => {
      const vx = padLeft + v.pos * usableW;
      const bandW = Math.max(18, usableW * 0.068);
      ctx.save();
      const vGrad = ctx.createLinearGradient(0, padTop, 0, baseLineY);
      vGrad.addColorStop(0, 'rgba(52, 211, 153, 0.03)');
      vGrad.addColorStop(1, 'rgba(52, 211, 153, 0.16)');
      ctx.fillStyle = vGrad;
      ctx.fillRect(vx - bandW * 0.5, padTop, bandW, usableH);

      ctx.strokeStyle = 'rgba(52, 211, 153, 0.42)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(vx, padTop + 14);
      ctx.lineTo(vx, baseLineY);
      ctx.stroke();
      ctx.restore();

      // Valley pill along floor
      const label = isNarrow && v.label.length > 10 ? v.label.split(' ')[0] : v.label;
      ctx.font = `700 ${isNarrow ? '8.5px' : '9.5px'} "JetBrains Mono", monospace`;
      const tw = ctx.measureText(label).width + 10;
      const clampedX = Math.max(padLeft + tw / 2, Math.min(W - padRight - tw / 2, vx));
      ctx.fillStyle = 'rgba(6, 78, 59, 0.88)';
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.72)';
      ctx.lineWidth = 1;
      roundRectPath(ctx, clampedX - tw / 2, baseLineY - 20, tw, 15, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#a7f3d0';
      ctx.textAlign = 'center';
      ctx.fillText(label, clampedX, baseLineY - 9.5);
    });

    // 5. Glowing Stress-Peak Pillars (rising from floor to peak crest)
    const envScaleH = usableH * 0.86;
    const pillarW = isNarrow ? 12 : 18;
    drill.peaks.forEach((p) => {
      const px = padLeft + p.pos * usableW;
      const envIdx = Math.min(refEnv.length - 1, Math.max(0, Math.round(p.pos * (refEnv.length - 1))));
      const envVal = Math.max(refEnv[envIdx], p.amp * 0.68);
      const py = baseLineY - envVal * envScaleH;

      // Luminous amber-gold vertical pillar
      ctx.save();
      const pilGrad = ctx.createLinearGradient(0, py, 0, baseLineY);
      pilGrad.addColorStop(0, 'rgba(251, 191, 36, 0.44)');
      pilGrad.addColorStop(0.55, 'rgba(245, 158, 11, 0.16)');
      pilGrad.addColorStop(1, 'rgba(245, 158, 11, 0.02)');
      ctx.fillStyle = pilGrad;
      roundRectPath(ctx, px - pillarW * 0.5, py, pillarW, baseLineY - py, 6);
      ctx.fill();

      // Subtle vertical centre hairline inside pillar
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.34)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, py + 4);
      ctx.lineTo(px, baseLineY);
      ctx.stroke();

      // Soft crest halo glow
      const halo = ctx.createRadialGradient(px, py, 1, px, py, isNarrow ? 14 : 20);
      halo.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
      halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(px, py, isNarrow ? 14 : 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 6. Smooth Gold Reference Stress Envelope
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(padLeft, baseLineY);
    traceSmoothEnvelope(ctx, refEnv, padLeft, usableW, baseLineY, envScaleH);
    ctx.lineTo(padLeft + usableW, baseLineY);
    ctx.closePath();
    const areaGrad = ctx.createLinearGradient(0, padTop, 0, baseLineY);
    areaGrad.addColorStop(0, 'rgba(251, 191, 36, 0.28)');
    areaGrad.addColorStop(1, 'rgba(251, 191, 36, 0.02)');
    ctx.fillStyle = areaGrad;
    ctx.fill();

    ctx.beginPath();
    traceSmoothEnvelope(ctx, refEnv, padLeft, usableW, baseLineY, envScaleH);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.4;
    ctx.shadowColor = 'rgba(251, 191, 36, 0.45)';
    ctx.shadowBlur = 6;
    ctx.stroke();
    ctx.restore();

    // 7. Stress Peak Nodes & Non-Overlapping Broadcast Callout Pills
    let lastLabelRight = padLeft - 4;
    drill.peaks.forEach((p) => {
      const px = padLeft + p.pos * usableW;
      const envIdx = Math.min(refEnv.length - 1, Math.max(0, Math.round(p.pos * (refEnv.length - 1))));
      const envVal = Math.max(refEnv[envIdx], p.amp * 0.68);
      const py = baseLineY - envVal * envScaleH;

      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fde047';
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.font = `700 ${isNarrow ? '9px' : '10px'} "JetBrains Mono", monospace`;
      const tw = ctx.measureText(p.label).width + (isNarrow ? 8 : 11);
      let lx = Math.max(padLeft + tw / 2, Math.min(W - padRight - tw / 2, px));
      let ly = Math.max(5, py - 24);
      if (lx - tw / 2 < lastLabelRight + 3) {
        ly = Math.min(padTop + 16, ly + 17);
      }
      lastLabelRight = lx + tw / 2;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.78)';
      ctx.lineWidth = 1;
      roundRectPath(ctx, lx - tw / 2, ly, tw, 16, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'center';
      ctx.fillText(p.label, lx, ly + 11.5);
    });

    // 8. Visual Rhythm Beat Track along baseline
    const beatTrackY = baseLineY + 7;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padLeft, beatTrackY);
    ctx.lineTo(padLeft + usableW, beatTrackY);
    ctx.stroke();

    // Valley circles on beat track
    drill.valleys.forEach((v) => {
      const vx = padLeft + v.pos * usableW;
      ctx.beginPath();
      ctx.arc(vx, beatTrackY, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#064e3b';
      ctx.fill();
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    // Stress peak diamonds on beat track
    drill.peaks.forEach((p) => {
      const px = padLeft + p.pos * usableW;
      ctx.save();
      ctx.translate(px, beatTrackY);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-3.4, -3.4, 6.8, 6.8);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1;
      ctx.strokeRect(-3.4, -3.4, 6.8, 6.8);
      ctx.restore();
    });

    // Subtle right-edge VU meter housing track
    const vuX = W - padRight + 8;
    const vuW = isNarrow ? 6 : 10;
    const vuH = usableH;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.7)';
    ctx.lineWidth = 1;
    roundRectPath(ctx, vuX, padTop, vuW, vuH, 3);
    ctx.fill();
    ctx.stroke();

    // 9. Bottom Time Axis
    const span = (cached ? cached.activeSpanSec : 2.1) / playbackSpeed;
    ctx.fillStyle = '#94a3b8';
    ctx.font = `600 ${isNarrow ? '9px' : '10px'} "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText('0.0s', padLeft, H - 8);
    ctx.textAlign = 'center';
    if (!isNarrow) {
      ctx.fillText(`${(span * 0.25).toFixed(1)}s`, padLeft + usableW * 0.25, H - 8);
    }
    ctx.fillText(`${(span * 0.5).toFixed(1)}s`, padLeft + usableW * 0.5, H - 8);
    if (!isNarrow) {
      ctx.fillText(`${(span * 0.75).toFixed(1)}s`, padLeft + usableW * 0.75, H - 8);
    }
    ctx.textAlign = 'right';
    ctx.fillText(`${span.toFixed(1)}s (${playbackSpeed.toFixed(1)}x)`, padLeft + usableW, H - 8);
  }

  function spawnCanvasRipple(posNorm, amp, kind = 'locked') {
    if (inSelfTest || prefersReducedMotion()) return;
    const color = kind === 'early' ? '#38bdf8' : (kind === 'late' ? '#fbbf24' : '#34d399');
    activeCanvasRipples.push({
      pos: Math.max(0.03, Math.min(0.97, posNorm)),
      amp: Math.max(0.18, Math.min(0.95, amp || 0.75)),
      startTs: performance.now(),
      durMs: 560,
      color
    });
    if (!rippleRafId && !rafId) {
      const tickRipple = () => {
        const now = performance.now();
        activeCanvasRipples = activeCanvasRipples.filter((r) => now - r.startTs < r.durMs);
        drawLiveLayer(currentPlayheadNorm);
        if (activeCanvasRipples.length > 0 && !rafId) {
          rippleRafId = requestAnimationFrame(tickRipple);
        } else {
          rippleRafId = null;
        }
      };
      rippleRafId = requestAnimationFrame(tickRipple);
    }
  }

  function drawVuMeter(ctx, levelNorm, metrics) {
    const { W, isNarrow, padTop, padRight, usableH } = metrics;
    const vuX = W - padRight + 8;
    const vuW = isNarrow ? 6 : 10;
    const segs = 12;
    const gap = 2;
    const segH = (usableH - gap * (segs + 1)) / segs;
    const litCount = Math.round(Math.max(0, Math.min(1, levelNorm)) * segs);
    for (let i = 0; i < segs; i++) {
      const sy = padTop + usableH - (i + 1) * (segH + gap);
      const isLit = i < litCount;
      if (i >= 10) ctx.fillStyle = isLit ? '#ef4444' : 'rgba(239, 68, 68, 0.14)';
      else if (i >= 7) ctx.fillStyle = isLit ? '#fbbf24' : 'rgba(251, 191, 36, 0.14)';
      else ctx.fillStyle = isLit ? '#34d399' : 'rgba(52, 211, 153, 0.14)';
      ctx.fillRect(vuX + 1, sy, Math.max(2, vuW - 2), Math.max(2, segH));
    }
  }

  function drawLiveLayer(playheadNorm = 0) {
    currentPlayheadNorm = playheadNorm;
    const canvas = $('cs-live-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);

    const metrics = getCanvasMetrics();
    const { W, H, padTop, padLeft, usableW, usableH, baseLineY } = metrics;
    const envScaleH = usableH * 0.86;
    ctx.clearRect(0, 0, W, H);

    // 1. Live / Captured Student Vocal Envelope (Smooth Cyan Bézier)
    if (hasStudentTrace || isRecording) {
      ctx.save();
      ctx.beginPath();
      traceSmoothEnvelope(ctx, studentEnvelope, padLeft, usableW, baseLineY, envScaleH);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.6;
      ctx.shadowColor = 'rgba(56, 189, 248, 0.45)';
      ctx.shadowBlur = 6;
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.lineTo(padLeft + usableW, baseLineY);
      ctx.lineTo(padLeft, baseLineY);
      ctx.closePath();
      const cyanGrad = ctx.createLinearGradient(0, padTop, 0, baseLineY);
      cyanGrad.addColorStop(0, 'rgba(56, 189, 248, 0.30)');
      cyanGrad.addColorStop(1, 'rgba(56, 189, 248, 0.02)');
      ctx.fillStyle = cyanGrad;
      ctx.fill();
      ctx.restore();
    }

    // 2. Active Stress-Peak Pillar Highlight as Playhead Sweeps Across
    let liveLevel = 0;
    const cached = analysisCache.get(currentDrill.id);
    const activeEnv = (playSweepMode === 'mine' && hasStudentTrace)
      ? studentEnvelope
      : (cached ? cached.envelope : buildFallbackEnvelope(currentDrill));

    if (playheadNorm > 0 && playheadNorm <= 1 && (isPlayingRef || isPlayingMine || isRecording)) {
      const idx = Math.min(activeEnv.length - 1, Math.max(0, Math.round(playheadNorm * (activeEnv.length - 1))));
      liveLevel = activeEnv[idx] || 0.2;

      currentDrill.peaks.forEach((p) => {
        const dist = Math.abs(playheadNorm - p.pos);
        if (dist < 0.06) {
          const intensity = 1 - dist / 0.06;
          const px = padLeft + p.pos * usableW;
          const py = baseLineY - Math.max(activeEnv[idx] || 0.5, p.amp * 0.68) * envScaleH;
          ctx.save();
          const burst = ctx.createRadialGradient(px, py, 2, px, py, 26);
          burst.addColorStop(0, `rgba(254, 240, 138, ${(0.55 * intensity).toFixed(3)})`);
          burst.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = burst;
          ctx.beginPath();
          ctx.arc(px, py, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
    }

    // 3. Live 60fps Oscilloscope Waveform during Recording or Playback
    if (isRecording && analyser && timeData && !quietMode) {
      ctx.save();
      analyser.getByteTimeDomainData(timeData);
      const midY = padTop + usableH * 0.54;
      let peakMic = 0;
      ctx.beginPath();
      for (let i = 0; i < timeData.length; i++) {
        const x = padLeft + (i / (timeData.length - 1)) * usableW;
        const v = (timeData[i] - 128) / 128;
        if (Math.abs(v) > peakMic) peakMic = Math.abs(v);
        const y = midY + v * (usableH * 0.42);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      liveLevel = Math.min(1, peakMic * 2.2);
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.92)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    } else if ((isPlayingRef || isPlayingMine) && !prefersReducedMotion()) {
      const midY = padTop + usableH * 0.55;
      const now = performance.now() * 0.015;
      ctx.save();
      ctx.beginPath();
      for (let px = padLeft; px <= padLeft + usableW; px += 4) {
        const wave = Math.sin(px * 0.05 + now) * Math.cos(px * 0.021 - now * 0.7) * liveLevel * (usableH * 0.2);
        const y = midY + wave;
        if (px === padLeft) ctx.moveTo(px, y);
        else ctx.lineTo(px, y);
      }
      ctx.strokeStyle = isPlayingMine ? 'rgba(56, 189, 248, 0.85)' : 'rgba(251, 191, 36, 0.82)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // 4. Broadcast VU Level Bar
    drawVuMeter(ctx, liveLevel, metrics);

    // 5. Expanding Canvas Beat Ripples on Rhythm Pad Taps
    if (activeCanvasRipples.length > 0) {
      const now = performance.now();
      activeCanvasRipples = activeCanvasRipples.filter((r) => now - r.startTs < r.durMs);
      activeCanvasRipples.forEach((r) => {
        const t = Math.min(1, (now - r.startTs) / r.durMs);
        const rx = padLeft + r.pos * usableW;
        const ry = baseLineY - r.amp * envScaleH;
        const radius = 6 + t * 30;
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.85;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.2 * (1 - t * 0.5);
        ctx.beginPath();
        ctx.arc(rx, ry, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
    }

    // 6. Broadcast Playhead Scrub Beam + Trailing Wash + Envelope Tracking Bead
    if (playheadNorm > 0 && playheadNorm <= 1) {
      const playX = padLeft + playheadNorm * usableW;
      const beamColor = isRecording ? '#ef4444' : (playSweepMode === 'mine' ? '#38bdf8' : '#fbbf24');
      const trailRgb = isRecording ? '239, 68, 68' : (playSweepMode === 'mine' ? '56, 189, 248' : '251, 191, 36');

      // Trailing luminous sweep gradient behind playhead
      const trailW = Math.min(28, playX - padLeft);
      if (trailW > 2) {
        const trailGrad = ctx.createLinearGradient(playX - trailW, 0, playX, 0);
        trailGrad.addColorStop(0, `rgba(${trailRgb}, 0)`);
        trailGrad.addColorStop(1, `rgba(${trailRgb}, 0.22)`);
        ctx.fillStyle = trailGrad;
        ctx.fillRect(playX - trailW, padTop - 4, trailW, baseLineY - (padTop - 4));
      }

      // Vertical scrub hairline
      ctx.save();
      ctx.strokeStyle = beamColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(playX, padTop - 4);
      ctx.lineTo(playX, baseLineY + 7);
      ctx.stroke();

      // Top broadcast caret triangle
      ctx.fillStyle = beamColor;
      ctx.beginPath();
      ctx.moveTo(playX - 5, padTop - 9);
      ctx.lineTo(playX + 5, padTop - 9);
      ctx.lineTo(playX, padTop - 2);
      ctx.closePath();
      ctx.fill();

      // Tracking bead riding smoothly along the active envelope
      const envIdx = Math.min(activeEnv.length - 1, Math.max(0, Math.round(playheadNorm * (activeEnv.length - 1))));
      const beadY = baseLineY - (activeEnv[envIdx] || 0.15) * envScaleH;
      ctx.beginPath();
      ctx.arc(playX, beadY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = beamColor;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  }

  /* ---------------- CONTRAST SCORING & DOSSIER INTEGRATION ---------------- */
  function sampleEnvelopeWindow(env, centerPos, halfWidth) {
    const startB = Math.max(0, Math.floor((centerPos - halfWidth) * (ENVELOPE_BUCKETS - 1)));
    const endB = Math.min(ENVELOPE_BUCKETS - 1, Math.ceil((centerPos + halfWidth) * (ENVELOPE_BUCKETS - 1)));
    let peak = 0;
    let sum = 0;
    let count = 0;
    for (let b = startB; b <= endB; b++) {
      const v = env[b];
      if (v > peak) peak = v;
      sum += v;
      count++;
    }
    return { mean: count ? sum / count : 0, max: peak };
  }

  function cosineSimilarity(a, b) {
    let dot = 0;
    let na = 0;
    let nb = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    if (na < 1e-6 || nb < 1e-6) return 0;
    return dot / (Math.sqrt(na) * Math.sqrt(nb));
  }

  function scoreStudentTrace(drill, stuEnv) {
    const cached = analysisCache.get(drill.id);
    const refEnv = cached ? cached.envelope : buildFallbackEnvelope(drill);

    // Normalize student envelope if active peak is weak or loud so rhythm contrast drives score
    let maxStu = 0;
    for (let i = 0; i < stuEnv.length; i++) {
      if (stuEnv[i] > maxStu) maxStu = stuEnv[i];
    }
    const normStu = new Float32Array(ENVELOPE_BUCKETS);
    const scale = maxStu > 0.08 ? 0.94 / maxStu : 1;
    for (let i = 0; i < ENVELOPE_BUCKETS; i++) {
      normStu[i] = Math.min(0.98, stuEnv[i] * scale);
    }

    // 1. Peak Energy Hits on stressed syllables
    let peakSum = 0;
    let hitPeaks = 0;
    drill.peaks.forEach((p) => {
      const peakVal = sampleEnvelopeWindow(normStu, p.pos, 0.065).max;
      peakSum += peakVal;
      if (peakVal >= 0.28) hitPeaks++;
    });
    const peakMean = peakSum / Math.max(1, drill.peaks.length);
    const peakCov = hitPeaks / Math.max(1, drill.peaks.length);

    // 2. Weak-form / schwa valley compression (lower valley energy = stronger contrast!)
    let valleySum = 0;
    let hitValleys = 0;
    drill.valleys.forEach((v) => {
      const win = sampleEnvelopeWindow(normStu, v.pos, 0.05);
      valleySum += win.mean;
      if (win.max >= 0.02) hitValleys++;
    });
    const valleyMean = valleySum / Math.max(1, drill.valleys.length);
    const valleyCov = hitValleys / Math.max(1, drill.valleys.length);

    // 3. Stress-vs-Weak Contrast Ratio & Envelope Alignment
    const contrast = Math.max(0, peakMean - valleyMean);
    const sim = cosineSimilarity(refEnv, normStu);

    const peakPct = Math.round(Math.max(15, Math.min(100, peakMean * 104)));
    const valleyPct = Math.round(Math.max(15, Math.min(100, (1 - Math.max(0, valleyMean - 0.14) / 0.72) * 100)));
    const contrastBoost = Math.min(1, contrast / 0.52);
    const coverageScale = Math.pow(peakCov, 1.8) * (0.85 + 0.15 * valleyCov);
    const overallPct = Math.round(
      Math.max(25, Math.min(99, (sim * 46 + contrastBoost * 34 + (peakPct / 100) * 12 + (valleyPct / 100) * 8) * coverageScale))
    );

    const passed = overallPct >= 75 && contrast >= 0.22;
    let feedback = '';
    if (maxStu < 0.06) {
      return {
        overallPct: 0,
        peakPct: 0,
        valleyPct: 0,
        contrast: 0,
        passed: false,
        feedback: 'I could not pick up enough vocal energy: check your microphone or tap the rhythm pads below.'
      };
    }

    if (overallPct >= 86 && contrast >= 0.35 && peakCov === 1) {
      feedback = `Spot on! Your stressed peaks (${peakPct}%) stand sharply above your reduced /ə/ valleys (${valleyPct}% compression), giving this sentence genuine British stress-timing.`;
    } else if (valleyMean > 0.56) {
      feedback = `Your stressed words landed well, yet your weak forms stayed too loud (${valleyPct}% valley contrast). Let the unstressed syllables in "${drill.phoneticRespelling.split(' ')[0]}" drop almost to a whisper so the main verbs and nouns pop.`;
    } else if (peakMean < 0.58 || peakCov < 1) {
      feedback = `Good light valleys, though your main stress peaks need a firmer lift. Lean harder into the capitalised beats: ${drill.peaks.map((p) => p.label).join(' · ')}.`;
    } else {
      feedback = `Solid C1 rhythm (${overallPct}%). Listen once more at 0.8x Slow Studio and try exaggerating the gap between the loud peaks and the relaxed schwa valleys.`;
    }

    return { overallPct, peakPct, valleyPct, contrast, passed, feedback };
  }

  function applyScoreToUI(res, modeLabel, options = {}) {
    lastScoreResult = res;
    const card = $('score-card');
    const badge = $('score-badge');
    const syncNote = $('dossier-sync-note');
    const overallEl = $('metric-overall');
    const peaksEl = $('metric-peaks');
    const valleysEl = $('metric-valleys');
    const fbEl = $('score-feedback');

    if (card) {
      card.classList.remove('hidden');
      card.classList.toggle('is-developing', !res.passed);
    }
    if (badge) {
      badge.textContent = `${res.overallPct}% Match · ${res.passed ? 'Strong C1 Contrast' : 'Keep Tightening Weak Forms'}`;
    }
    if (syncNote) {
      syncNote.textContent = options.finalizeTake === false
        ? 'Preview · Tap remaining pad to log this take'
        : (modeLabel || '✓ Saved to your practice log');
    }
    if (overallEl) overallEl.textContent = `${res.overallPct}%`;
    if (peaksEl) peaksEl.textContent = `${res.peakPct}%`;
    if (valleysEl) valleysEl.textContent = `${res.valleyPct}%`;
    if (fbEl) fbEl.textContent = res.feedback;

    if (res.overallPct > 0 && options.finalizeTake !== false) {
      takeFinalized = true;
      if (takeBaseStreak === null) {
        takeBaseStreak = state.streak;
      }
      if (res.passed) {
        state.streak = takeBaseStreak + 1;
        if (!state.completedIds.includes(currentDrill.id)) {
          state.completedIds.push(currentDrill.id);
        }
        if (res.overallPct >= 82) {
          state.missedIds = state.missedIds.filter((id) => id !== currentDrill.id);
        }
      } else {
        state.streak = 0;
        if (!state.missedIds.includes(currentDrill.id)) {
          state.missedIds.push(currentDrill.id);
        }
      }
      const prevBest = state.bestScores[currentDrill.id] || 0;
      if (res.overallPct > prevBest) state.bestScores[currentDrill.id] = res.overallPct;
      const prevSess = sessionHistory.get(currentDrill.id);
      sessionHistory.set(currentDrill.id, {
        pct: prevSess ? Math.max(prevSess.pct, res.overallPct) : res.overallPct,
        lastPct: res.overallPct,
        lowestPct: prevSess ? Math.min(prevSess.lowestPct, res.overallPct) : res.overallPct,
        peakPct: res.peakPct,
        valleyPct: res.valleyPct,
        passed: Boolean((prevSess && prevSess.passed) || res.passed),
        hadMiss: Boolean((prevSess && prevSess.hadMiss) || !res.passed),
        attempts: (prevSess ? prevSess.attempts : 0) + 1
      });
      if (!inSelfTest) {
        saveState();
      }
      const bestOutcome = updatePersonalBestFromTake(currentDrill, res);
      if (bestOutcome.actClearedNow || (bestOutcome.actAllPassed && res.passed)) {
        recordStudyDay();
      }
      const inlineSeal = $('act-mastery-seal');
      if (bestOutcome.actAllPassed && res.passed) {
        const roman = ROMAN_ACTS[bestOutcome.actNum - 1] || String(bestOutcome.actNum);
        const eyebrow = bestOutcome.actNum === 6
          ? `ACT ${roman} CLEARED · C2 EAR TRAINING (${bestOutcome.actAvg}% AVG)`
          : (bestOutcome.actNum === 5
            ? `ACT ${roman} CLEARED · C2 MASTERY (${bestOutcome.actAvg}% AVG)`
            : `ACT ${roman} CLEARED · 6/6 CLEAN CONTRAST (${bestOutcome.actAvg}% AVG)`);
        renderMasterySeal(
          inlineSeal,
          $('act-mastery-eyebrow'),
          $('act-mastery-title'),
          { show: true, eyebrow, title: 'STUDIO MASTER · BBC BROADCAST READY' }
        );
      } else {
        renderMasterySeal(inlineSeal, null, null, { show: false });
      }
      updateHudUI();

      if (res.passed && !takeSolveSfxPlayed) {
        takeSolveSfxPlayed = true;
        sfx('solve');
      } else if (!res.passed && !takeSolveSfxPlayed) {
        takeSolveSfxPlayed = true;
        sfx('nudge');
      }

      if (!takeAttemptRecorded) {
        takeAttemptRecorded = true;
        recordDossierAttempt(res);
      }

      if (dailyActive && (dailyResults[dailyStep] == null || takeDailyWritten)) {
        dailyResults[dailyStep] = {
          id: currentDrill.id,
          pct: res.overallPct,
          passed: res.passed,
          simulated: isSimulatedTake
        };
        takeDailyWritten = true;
      }
      if (duelActive && (duelResults[duelStep] == null || takeDuelWritten)) {
        duelResults[duelStep] = {
          id: currentDrill.id,
          pct: res.overallPct,
          passed: res.passed,
          simulated: isSimulatedTake
        };
        takeDuelWritten = true;
        if (res.passed) pauseDuelTimer();
      }
      if (weakestActive && (weakestResults[weakestStep] == null || takeWeakestWritten)) {
        weakestResults[weakestStep] = {
          id: currentDrill.id,
          pct: res.overallPct,
          passed: res.passed,
          simulated: isSimulatedTake
        };
        takeWeakestWritten = true;
      }
    }
  }

  function recordDossierAttempt(res) {
    if (inSelfTest) return;
    const payload = {
      game: 'Connected Speech Lab',
      category: 'prosody_cadence',
      drillId: currentDrill.id,
      title: currentDrill.title,
      correct: Boolean(res.passed),
      passed: Boolean(res.passed),
      score: res.overallPct,
      maxScore: 100,
      timestamp: new Date().toISOString()
    };
    try {
      if (window.CandidateDossier && typeof window.CandidateDossier.recordAttempt === 'function') {
        window.CandidateDossier.recordAttempt(payload);
      }
      window.dispatchEvent(new CustomEvent('dossier:attempt', { detail: payload }));
    } catch (_) {}
    trackEvent('connected_speech_attempt', {
      drillId: currentDrill.id,
      act: currentDrill.act,
      pct: res.overallPct,
      passed: res.passed
    });
  }

  /* ---------------- PLAYBACK & RECORDING CONTROLS ---------------- */
  function updateWellStatus(text, stateKind = 'ready') {
    const textEl = $('well-status-text');
    const dotEl = $('well-dot');
    if (textEl) textEl.textContent = text;
    if (dotEl) {
      dotEl.className = 'well-dot' + (
        stateKind === 'rec' ? ' is-rec' :
        stateKind === 'play' ? ' is-play' :
        stateKind === 'ok' ? ' is-ok' : ''
      );
    }
  }

  function updateWellTimer(elapsedSec, totalSec) {
    const el = $('well-timer');
    if (!el) return;
    const clamped = Math.max(0, Math.min(totalSec, elapsedSec));
    el.textContent = `${clamped.toFixed(1)}s / ${totalSec.toFixed(1)}s`;
  }

  function syncActionButtons() {
    const replayBtn = $('btn-replay-mine');
    const compareBtn = $('btn-compare');
    const canReplay = hasStudentTrace || Boolean(userAudioBuffer || userAudioUrl);
    if (replayBtn) replayBtn.disabled = !canReplay;
    if (compareBtn) compareBtn.disabled = !canReplay;
  }

  function ensureFallbackAudioEl() {
    if (!fallbackAudioEl && typeof Audio !== 'undefined') {
      fallbackAudioEl = new Audio();
      fallbackAudioEl.preload = 'none';
      fallbackAudioEl.addEventListener('error', () => {
        if (isPlayingRef || isPlayingMine) {
          updateWellStatus('Audio unavailable · Rhythm envelope sweep active.', 'play');
        }
      });
    }
    return fallbackAudioEl;
  }

  function buildBeatTimeline(drill) {
    const items = [];
    (drill.peaks || []).forEach((p) => {
      items.push({ pos: Number(p.pos) || 0, role: 'stress', label: String(p.label || 'BEAT'), amp: Number(p.amp) || 0.9 });
    });
    (drill.valleys || []).forEach((v) => {
      const raw = String(v.label || '/ə/');
      const shortLbl = raw.length > 18 ? raw.split(' ')[0] : raw;
      items.push({ pos: Number(v.pos) || 0, role: 'weak', label: shortLbl, fullLabel: raw, amp: 0.22 });
    });
    items.sort((a, b) => a.pos - b.pos);
    return items;
  }

  function renderBeatPulseStrip(drill) {
    currentBeatTimeline = buildBeatTimeline(drill);
    activeBeatIdx = -1;
    clearTimeout(beatPulseTapTimer);
    const wrap = $('beat-pulse-nodes');
    const prog = $('beat-pulse-progress');
    const liveLbl = $('beat-pulse-live-label');
    if (prog) prog.style.width = '0%';
    if (liveLbl) {
      liveLbl.textContent = 'Ready';
      liveLbl.classList.remove('is-stress-now', 'is-weak-now');
    }
    if (!wrap) return;
    wrap.textContent = '';
    currentBeatTimeline.forEach((beat, idx) => {
      const node = document.createElement('span');
      node.className = `beat-node ${beat.role === 'stress' ? 'is-stress' : 'is-weak'}`;
      node.dataset.beatIdx = String(idx);
      node.dataset.role = beat.role;
      node.dataset.pos = String(beat.pos);
      const bar = document.createElement('span');
      bar.className = 'beat-bar';
      bar.setAttribute('aria-hidden', 'true');
      const txt = document.createElement('span');
      txt.className = 'beat-text';
      txt.textContent = beat.label;
      node.append(bar, txt);
      wrap.appendChild(node);
    });
  }

  function clearBeatPulseActive(clearTapped = false) {
    clearTimeout(beatPulseTapTimer);
    activeBeatIdx = -1;
    const prog = $('beat-pulse-progress');
    const liveLbl = $('beat-pulse-live-label');
    if (prog && (clearTapped || !hasStudentTrace)) prog.style.width = '0%';
    if (liveLbl) {
      liveLbl.textContent = hasStudentTrace && !clearTapped ? 'Take captured' : 'Ready';
      liveLbl.classList.remove('is-stress-now', 'is-weak-now');
    }
    document.querySelectorAll('#beat-pulse-nodes .beat-node').forEach((el) => {
      el.classList.remove('is-pulsing', 'is-passed');
      if (clearTapped) el.classList.remove('is-tapped');
    });
  }

  function syncBeatPulseStrip(progressNorm) {
    const nodes = document.querySelectorAll('#beat-pulse-nodes .beat-node');
    const prog = $('beat-pulse-progress');
    const liveLbl = $('beat-pulse-live-label');
    if (!nodes.length || !currentBeatTimeline.length) return;
    if (progressNorm <= 0 || progressNorm >= 1) {
      if (prog) prog.style.width = '0%';
      if (activeBeatIdx !== -1) {
        nodes.forEach((el) => el.classList.remove('is-pulsing', 'is-passed'));
        activeBeatIdx = -1;
      }
      if (liveLbl) {
        liveLbl.textContent = 'Ready';
        liveLbl.classList.remove('is-stress-now', 'is-weak-now');
      }
      return;
    }
    if (prog) prog.style.width = `${Math.max(0, Math.min(100, progressNorm * 100)).toFixed(1)}%`;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < currentBeatTimeline.length; i++) {
      const dist = Math.abs(currentBeatTimeline[i].pos - progressNorm);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    const targetIdx = bestDist <= 0.16 ? bestIdx : -1;
    nodes.forEach((el, i) => {
      el.classList.toggle('is-passed', currentBeatTimeline[i].pos < progressNorm - 0.04);
      el.classList.toggle('is-pulsing', i === targetIdx);
    });
    if (targetIdx !== activeBeatIdx) {
      activeBeatIdx = targetIdx;
      if (liveLbl) {
        if (targetIdx >= 0) {
          const b = currentBeatTimeline[targetIdx];
          liveLbl.textContent = b.role === 'stress' ? `● BEAT: ${b.label}` : `○ /ə/: ${b.label}`;
          liveLbl.classList.toggle('is-stress-now', b.role === 'stress');
          liveLbl.classList.toggle('is-weak-now', b.role !== 'stress');
        } else {
          liveLbl.textContent = 'Tracking rhythm...';
          liveLbl.classList.remove('is-stress-now', 'is-weak-now');
        }
      }
    }
  }

  function pulseBeatStripForTap(posNorm, role, assignedPeaks) {
    const nodes = document.querySelectorAll('#beat-pulse-nodes .beat-node');
    const prog = $('beat-pulse-progress');
    const liveLbl = $('beat-pulse-live-label');
    if (!nodes.length || !currentBeatTimeline.length) return;

    const hitIndices = new Set();
    if (role === 'stress' && Array.isArray(assignedPeaks) && assignedPeaks.length > 0) {
      assignedPeaks.forEach((p) => {
        const idx = currentBeatTimeline.findIndex((b) => b.role === 'stress' && Math.abs(b.pos - p.pos) < 0.02);
        if (idx >= 0) hitIndices.add(idx);
      });
    }
    if (hitIndices.size === 0) {
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let i = 0; i < currentBeatTimeline.length; i++) {
        const b = currentBeatTimeline[i];
        const rolePenalty = b.role === role ? 0 : 0.08;
        const d = Math.abs(b.pos - posNorm) + rolePenalty;
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestIdx >= 0) hitIndices.add(bestIdx);
    }

    if (prog) prog.style.width = `${Math.max(4, Math.min(100, posNorm * 100)).toFixed(1)}%`;
    nodes.forEach((el, i) => {
      const hit = hitIndices.has(i);
      el.classList.toggle('is-pulsing', hit);
      if (hit) el.classList.add('is-tapped');
    });

    const firstHit = hitIndices.size > 0 ? currentBeatTimeline[[...hitIndices][0]] : null;
    if (liveLbl && firstHit) {
      liveLbl.textContent = firstHit.role === 'stress' ? `● BEAT: ${firstHit.label}` : `○ /ə/: ${firstHit.label}`;
      liveLbl.classList.toggle('is-stress-now', firstHit.role === 'stress');
      liveLbl.classList.toggle('is-weak-now', firstHit.role !== 'stress');
    }

    clearTimeout(beatPulseTapTimer);
    beatPulseTapTimer = setTimeout(() => {
      if (!isPlayingRef && !isPlayingMine && !isRecording) {
        nodes.forEach((el) => el.classList.remove('is-pulsing'));
      }
    }, 520);
  }

  function highlightActiveWordToken(progressNorm) {
    const tokens = document.querySelectorAll('#sentence-segments .word-token');
    if (!tokens.length) return;
    if (progressNorm <= 0 || progressNorm >= 1) {
      if (currentActiveTokenIdx !== -1) {
        tokens.forEach((el) => el.classList.remove('is-active-token'));
        currentActiveTokenIdx = -1;
      }
      return;
    }
    const idx = Math.min(tokens.length - 1, Math.max(0, Math.floor(progressNorm * tokens.length)));
    if (idx !== currentActiveTokenIdx) {
      tokens.forEach((el, i) => el.classList.toggle('is-active-token', i === idx));
      currentActiveTokenIdx = idx;
    }
  }

  function stopAllAudioAndAnim() {
    compareAbort = true;
    isPlayingRef = false;
    isPlayRefPending = false;
    playRefSeq += 1;
    isPlayingMine = false;
    isComparing = false;

    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (rippleRafId) {
      cancelAnimationFrame(rippleRafId);
      rippleRafId = null;
    }
    highlightActiveWordToken(0);
    clearBeatPulseActive(false);
    if (activeSourceNode) {
      try { activeSourceNode.onended = null; activeSourceNode.stop(); } catch (_) {}
      activeSourceNode = null;
    }
    if (fallbackAudioEl) {
      try { fallbackAudioEl.pause(); fallbackAudioEl.currentTime = 0; } catch (_) {}
    }

    const playLbl = $('play-ref-label');
    const playBtn = $('btn-play-ref');
    if (playLbl) playLbl.textContent = 'Listen to British Model';
    if (playBtn) playBtn.classList.remove('is-playing');

    if (isRecording) {
      finishMicRecording(true);
    }
  }

  function startSweepLoop(onTick, onDone) {
    if (rafId) cancelAnimationFrame(rafId);
    const tick = () => {
      const elapsed = performance.now() - playStartTs;
      const progress = Math.min(1, elapsed / Math.max(200, playTotalMs));
      if (onTick) onTick(progress, elapsed);
      highlightActiveWordToken(progress);
      syncBeatPulseStrip(progress);
      drawLiveLayer(progress);
      if (progress >= 1) {
        rafId = null;
        highlightActiveWordToken(0);
        syncBeatPulseStrip(0);
        if (onDone) onDone();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function playPitchPreservedMedia(url, startOffset, rate, onFallback) {
    if (!url || typeof Audio === 'undefined') return false;
    try {
      const audioEl = ensureFallbackAudioEl();
      if (!audioEl) return false;
      audioEl.pause();
      if (audioEl.src !== url) {
        audioEl.src = url;
      }
      configurePitchPreservingAudio(audioEl, rate);
      const startAtOffset = () => {
        configurePitchPreservingAudio(audioEl, rate);
        try {
          if (startOffset > 0 && Number.isFinite(audioEl.duration) && startOffset < audioEl.duration - 0.15) {
            audioEl.currentTime = startOffset;
          } else {
            audioEl.currentTime = 0;
          }
        } catch (_) {}
      };
      if (audioEl.readyState >= 1) {
        startAtOffset();
      } else {
        audioEl.addEventListener('loadedmetadata', startAtOffset, { once: true });
      }
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (onFallback) onFallback();
        });
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  async function playReferenceClip(onFinishedCallback) {
    if (isPlayRefPending) return;
    if (isPlayingRef && !onFinishedCallback) {
      stopAllAudioAndAnim();
      updateWellStatus('Ready · Listen, then shadow with your mic or tap rhythm.', 'ready');
      drawLiveLayer(0);
      return;
    }
    if (!onFinishedCallback) stopAllAudioAndAnim();

    const mySeq = ++playRefSeq;
    isPlayRefPending = true;
    const needsDecode = !analysisCache.has(currentDrill.id);
    if (needsDecode) {
      updateWellStatus('Loading British audio & STFT spectrogram...', 'play');
    }
    let analysis;
    try {
      analysis = await ensureDrillAnalysis(currentDrill);
    } finally {
      isPlayRefPending = false;
    }
    if (mySeq !== playRefSeq || (onFinishedCallback && compareAbort)) return;
    if (needsDecode) {
      drawReferenceLayer();
      updateWellTimer(0, (analysis.activeSpanSec || 2.1) / playbackSpeed);
    }

    const ctx = getPlayCtx();
    const startOffset = Math.max(0, (analysis.activeStartSec || 0) - 0.02);
    const activeDur = Math.max(0.5, (analysis.activeEndSec || analysis.durationSec) - startOffset);
    const scaledMs = (activeDur / playbackSpeed) * 1000;
    const speedLbl = getSpeedLabel(playbackSpeed);

    isPlayingRef = true;
    playSweepMode = 'ref';
    playStartTs = performance.now();
    playTotalMs = scaledMs;

    const playLbl = $('play-ref-label');
    const playBtn = $('btn-play-ref');
    if (playLbl) playLbl.textContent = 'Stop Model';
    if (playBtn) playBtn.classList.add('is-playing');
    updateWellStatus(
      currentDrill.audioMode === 'prosody_synth'
        ? `Playing Studio Prosody Synth contour (${speedLbl})...`
        : `Playing British model (${speedLbl})...`,
      'play'
    );

    const startBufferFallback = () => {
      if (!isPlayingRef || mySeq !== playRefSeq) return false;
      if (ctx && analysis.buffer && typeof ctx.createBufferSource === 'function') {
        try {
          const src = ctx.createBufferSource();
          src.buffer = analysis.buffer;
          src.playbackRate.value = playbackSpeed;
          src.connect(ctx.destination);
          activeSourceNode = src;
          src.start(0, startOffset, activeDur + 0.05);
          return true;
        } catch (_) {}
      }
      return false;
    };

    let playedViaMedia = false;
    let playedViaNode = false;
    const usePitchPreservedSlow = Math.abs(playbackSpeed - 1.0) > 0.005 && Boolean(analysis.mediaUrl);
    if (usePitchPreservedSlow) {
      playedViaMedia = playPitchPreservedMedia(analysis.mediaUrl, startOffset, playbackSpeed, () => {
        if (!activeSourceNode) startBufferFallback();
      });
    }
    if (!playedViaMedia) {
      playedViaNode = startBufferFallback();
    }
    if (!playedViaMedia && !playedViaNode && (analysis.mediaUrl || currentDrill.audioSrc) && typeof Audio !== 'undefined') {
      try {
        const audioEl = ensureFallbackAudioEl();
        if (audioEl) {
          audioEl.src = analysis.mediaUrl || currentDrill.audioSrc;
          configurePitchPreservingAudio(audioEl, playbackSpeed);
          audioEl.onloadedmetadata = () => {
            configurePitchPreservingAudio(audioEl, playbackSpeed);
            if (isPlayingRef && Number.isFinite(audioEl.duration) && audioEl.duration > 0.4) {
              playTotalMs = (audioEl.duration / playbackSpeed) * 1000;
            }
          };
          audioEl.play().catch(() => {});
          playedViaMedia = true;
        }
      } catch (_) {}
    }

    startSweepLoop(
      (prog, elapsed) => updateWellTimer(elapsed / 1000, playTotalMs / 1000),
      () => {
        isPlayingRef = false;
        activeSourceNode = null;
        if (playedViaMedia && fallbackAudioEl) {
          try { fallbackAudioEl.pause(); fallbackAudioEl.currentTime = 0; } catch (_) {}
        }
        if (playLbl) playLbl.textContent = 'Listen to British Model';
        if (playBtn) playBtn.classList.remove('is-playing');
        drawLiveLayer(0);
        if (onFinishedCallback) {
          onFinishedCallback();
        } else {
          updateWellStatus('Model finished · Your turn to shadow or tap rhythm.', 'ready');
        }
      }
    );
  }

  async function playMyTake(onFinishedCallback) {
    if (!hasStudentTrace && !userAudioBuffer && !userAudioUrl) return;
    if (!onFinishedCallback) stopAllAudioAndAnim();

    const analysis = analysisCache.get(currentDrill.id);
    const refSpan = analysis ? analysis.activeSpanSec : 2.1;
    let durMs = Math.max(900, (refSpan / playbackSpeed) * 1000);
    let playedAudio = false;

    if (userAudioUrl && Math.abs(playbackSpeed - 1.0) > 0.005 && typeof Audio !== 'undefined') {
      playedAudio = playPitchPreservedMedia(userAudioUrl, 0, playbackSpeed);
    }
    if (!playedAudio && userAudioBuffer) {
      const ctx = getPlayCtx();
      if (ctx) {
        try {
          const samples = userAudioBuffer.getChannelData(0);
          const { startSample, endSample } = findActiveSpeechBounds(samples, userAudioBuffer.sampleRate);
          const startSec = startSample / userAudioBuffer.sampleRate;
          const spanSec = Math.max(0.35, (endSample - startSample) / userAudioBuffer.sampleRate);
          durMs = (spanSec / playbackSpeed) * 1000;
          const src = ctx.createBufferSource();
          src.buffer = userAudioBuffer;
          src.playbackRate.value = playbackSpeed;
          src.connect(ctx.destination);
          activeSourceNode = src;
          src.start(0, startSec, spanSec + 0.04);
          playedAudio = true;
        } catch (_) {}
      }
    } else if (!playedAudio && userAudioUrl && typeof Audio !== 'undefined') {
      try {
        const audioEl = ensureFallbackAudioEl();
        if (audioEl) {
          audioEl.src = userAudioUrl;
          configurePitchPreservingAudio(audioEl, playbackSpeed);
          audioEl.play().catch(() => {});
          playedAudio = true;
        }
      } catch (_) {}
    }

    isPlayingMine = true;
    playSweepMode = 'mine';
    playStartTs = performance.now();
    playTotalMs = durMs;
    updateWellStatus(
      playedAudio ? 'Replaying your recorded take...' : 'Replaying your rhythm envelope trace...',
      'play'
    );

    // Optional soft rhythmic cadence pulse when in quiet/simulated mode with SFX enabled
    let nextPeakIdx = 0;
    const peaks = currentDrill.peaks || [];

    startSweepLoop(
      (prog, elapsed) => {
        updateWellTimer(elapsed / 1000, durMs / 1000);
        if (!playedAudio && soundEnabled && nextPeakIdx < peaks.length && prog >= peaks[nextPeakIdx].pos) {
          sfx('stress');
          nextPeakIdx++;
        }
      },
      () => {
        isPlayingMine = false;
        activeSourceNode = null;
        drawLiveLayer(0);
        if (onFinishedCallback) {
          onFinishedCallback();
        } else {
          updateWellStatus('Replay finished · Try Compare Ref → Mine or advance to the next clip.', 'ok');
        }
      }
    );
  }

  function playCompareRefThenMine() {
    if (!hasStudentTrace && !userAudioBuffer && !userAudioUrl) return;
    stopAllAudioAndAnim();
    compareAbort = false;
    isComparing = true;
    updateWellStatus('Compare 1/2 · Playing British Reference...', 'play');
    playReferenceClip(() => {
      if (compareAbort) return;
      updateWellStatus('Compare pause · Next up: Your Take...', 'play');
      setTimeout(() => {
        if (compareAbort) return;
        updateWellStatus('Compare 2/2 · Playing Your Take...', 'play');
        playMyTake(() => {
          isComparing = false;
          updateWellStatus('Ref → Mine comparison complete.', 'ok');
        });
      }, 240);
    });
  }

  async function startMicShadowing() {
    if (isRecording) {
      finishMicRecording(false);
      return;
    }
    stopAllAudioAndAnim();
    resetStudentTraceOnly();

    const needsDecode = !analysisCache.has(currentDrill.id);
    const analysis = await ensureDrillAnalysis(currentDrill);
    if (needsDecode) {
      drawReferenceLayer();
    }
    const refSpan = analysis ? analysis.activeSpanSec : 2.2;
    recordWindowMs = Math.max(2500, Math.round((refSpan / playbackSpeed) * 1000) + 950);

    const recBtn = $('btn-record-mic');
    if (!quietMode && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        try {
          micStream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false }
          });
        } catch (_) {
          micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        const ctx = getPlayCtx();
        if (ctx) {
          micSource = ctx.createMediaStreamSource(micStream);
          analyser = ctx.createAnalyser();
          analyser.fftSize = 1024;
          analyser.smoothingTimeConstant = 0.72;
          micSource.connect(analyser);
          freqData = new Uint8Array(analyser.frequencyBinCount);
          timeData = new Uint8Array(analyser.fftSize);
        }
        if (typeof MediaRecorder !== 'undefined') {
          recChunks = [];
          const opts = MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/webm')
            ? { mimeType: 'audio/webm' }
            : undefined;
          mediaRecorder = opts ? new MediaRecorder(micStream, opts) : new MediaRecorder(micStream);
          mediaRecorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) recChunks.push(ev.data);
          };
          mediaRecorder.start(100);
        }
      } catch (_) {
        quietMode = true;
        syncQuietModeUI();
      }
    } else {
      quietMode = true;
      syncQuietModeUI();
    }

    isRecording = true;
    playSweepMode = 'mine';
    recordStartTs = performance.now();
    if (recBtn) {
      recBtn.classList.add('is-recording');
      recBtn.textContent = quietMode ? '⏹ Stop Rhythm Window' : '⏹ Stop & Score';
    }
    updateWellStatus(
      quietMode
        ? 'Quiet-room window active · Tap the rhythm pads below in order.'
        : 'Listening · Shadow the British rhythm now!',
      'rec'
    );

    const tickRec = () => {
      if (!isRecording) return;
      const elapsed = performance.now() - recordStartTs;
      const prog = Math.min(1, elapsed / recordWindowMs);
      updateWellTimer(elapsed / 1000, recordWindowMs / 1000);

      if (!quietMode && analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
        let sumSq = 0;
        const maxBin = Math.min(freqData.length, 110);
        for (let i = 2; i < maxBin; i++) {
          const v = freqData[i] / 255;
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / Math.max(1, maxBin - 2));
        const bucket = Math.min(ENVELOPE_BUCKETS - 1, Math.max(0, Math.floor(prog * (ENVELOPE_BUCKETS - 1))));
        studentEnvelope[bucket] = Math.max(studentEnvelope[bucket], Math.min(0.98, rms * 1.9));
        if (rms > 0.03) hasStudentTrace = true;
      }

      syncBeatPulseStrip(prog);
      drawLiveLayer(prog);
      if (elapsed >= recordWindowMs) {
        finishMicRecording(false);
        return;
      }
      rafId = requestAnimationFrame(tickRec);
    };
    rafId = requestAnimationFrame(tickRec);
  }

  function finishMicRecording(cancelled) {
    if (!isRecording) return;
    isRecording = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    const recBtn = $('btn-record-mic');
    if (recBtn) {
      recBtn.classList.remove('is-recording');
      recBtn.textContent = '🎙️ Shadow with Mic';
    }

    const stopTracks = () => {
      if (micStream) {
        micStream.getTracks().forEach((t) => t.stop());
        micStream = null;
      }
      micSource = null;
      analyser = null;
    };

    const finalizeScore = () => {
      if (cancelled) return;
      if (!hasStudentTrace && quietMode) {
        updateWellStatus('Tap the rhythm pads below or click Simulate C1 Shadowing.', 'ready');
        drawLiveLayer(0);
        return;
      }
      isSimulatedTake = false;
      syncActionButtons();
      drawLiveLayer(0);
      const res = scoreStudentTrace(currentDrill, studentEnvelope);
      applyScoreToUI(res, quietMode ? '✓ Quiet-room rhythm scored' : '✓ Live mic recording scored');
      updateWellStatus(`Scored: ${res.overallPct}% Match`, res.passed ? 'ok' : 'ready');
    };

    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      const mr = mediaRecorder;
      mediaRecorder = null;
      mr.onstop = async () => {
        stopTracks();
        if (cancelled) return;
        try {
          if (recChunks.length > 0) {
            const blob = new Blob(recChunks, { type: mr.mimeType || 'audio/webm' });
            if (userAudioUrl) {
              try { URL.revokeObjectURL(userAudioUrl); } catch (_) {}
            }
            userAudioUrl = URL.createObjectURL(blob);
            const arr = await blob.arrayBuffer();
            const decoded = await decodeBytesSafe(arr);
            userAudioBuffer = decoded;
            const samples = decoded.getChannelData(0);
            const { startSample, endSample, maxRms } = findActiveSpeechBounds(samples, decoded.sampleRate);
            if (maxRms > 0.004) {
              studentEnvelope = computeEnvelopeFromSamples(samples, startSample, endSample, ENVELOPE_BUCKETS);
              hasStudentTrace = true;
            }
          }
        } catch (_) {
          // Keep live AnalyserNode envelope if WebM decode fails on short take
        }
        finalizeScore();
      };
      try { mr.stop(); } catch (_) { stopTracks(); finalizeScore(); }
    } else {
      mediaRecorder = null;
      stopTracks();
      finalizeScore();
    }
  }

  /* ---------------- QUIET-ROOM TAP-RHYTHM & SIMULATED C1 SHADOWING ---------------- */
  function injectEnvelopeGaussian(pos, amp, radiusBuckets = 7) {
    const center = Math.round(pos * (ENVELOPE_BUCKETS - 1));
    for (let i = -radiusBuckets; i <= radiusBuckets; i++) {
      const idx = center + i;
      if (idx >= 0 && idx < ENVELOPE_BUCKETS) {
        const w = Math.cos((i / (radiusBuckets + 1)) * (Math.PI / 2));
        const val = amp * w;
        if (val > studentEnvelope[idx]) {
          studentEnvelope[idx] = val;
        }
      }
    }
    hasStudentTrace = true;
  }

  function injectEnvelopeSpanFloor(spanStart, spanEnd, floorVal = 0.15) {
    const b0 = Math.max(0, Math.round(spanStart * (ENVELOPE_BUCKETS - 1)));
    const b1 = Math.min(ENVELOPE_BUCKETS - 1, Math.round(spanEnd * (ENVELOPE_BUCKETS - 1)));
    for (let b = b0; b <= b1; b++) {
      if (floorVal > studentEnvelope[b]) {
        studentEnvelope[b] = floorVal;
      }
    }
    hasStudentTrace = true;
  }

  function getStressChunkPeaks(drill, targetChunkIdx) {
    const chunks = drill.rhythmChunks || [];
    const stressChunks = chunks
      .map((c, idx) => ({ chunk: c, idx }))
      .filter((item) => item.chunk.role === 'stress');
    if (!stressChunks.length) return [];

    return (drill.peaks || []).filter((p) => {
      let nearestIdx = stressChunks[0].idx;
      let nearestDist = Math.abs(stressChunks[0].chunk.pos - p.pos);
      for (let i = 1; i < stressChunks.length; i++) {
        const dist = Math.abs(stressChunks[i].chunk.pos - p.pos);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearestIdx = stressChunks[i].idx;
        }
      }
      return nearestIdx === targetChunkIdx;
    });
  }

  function computeTapTimingVerdict(chunk, idx) {
    const cached = analysisCache.get(currentDrill.id);
    const spanMs = ((cached ? cached.activeSpanSec : 2.1) / playbackSpeed) * 1000;
    const now = performance.now();

    // Case A: Tapping live while British model or recording sweep is running
    if ((isPlayingRef || isRecording) && currentPlayheadNorm > 0 && currentPlayheadNorm <= 1) {
      const deltaMs = Math.round((currentPlayheadNorm - chunk.pos) * spanMs);
      if (Math.abs(deltaMs) <= 170) return { kind: 'locked', label: 'Locked In', deltaMs };
      if (deltaMs < -170) return { kind: 'early', label: 'Slightly Early', deltaMs };
      return { kind: 'late', label: 'Slightly Late', deltaMs };
    }

    // Case B: Free-tempo tapping anchored to the first pad hit
    if (tapSeqStartTs === 0 || idx <= tapLastPadIdx) {
      tapSeqStartTs = now;
      tapFirstPos = chunk.pos;
      tapLastPadIdx = idx;
      return { kind: 'locked', label: 'Locked In', deltaMs: 0, isAnchor: true };
    }

    const expectedMs = Math.max(140, (chunk.pos - tapFirstPos) * spanMs);
    const actualMs = now - tapSeqStartTs;
    const deltaMs = Math.round(actualMs - expectedMs);
    tapLastPadIdx = idx;

    if (Math.abs(deltaMs) <= 220) return { kind: 'locked', label: 'Locked In', deltaMs };
    if (deltaMs < -220) return { kind: 'early', label: 'Slightly Early', deltaMs };
    return { kind: 'late', label: 'Slightly Late', deltaMs };
  }

  function showTimingFeedback(verdict, btnEl) {
    if (inSelfTest || !verdict) return;

    const badge = $('rhythm-timing-badge');
    if (badge) {
      badge.classList.remove('hidden', 'is-locked', 'is-early', 'is-late');
      badge.classList.add(
        verdict.kind === 'early' ? 'is-early' : (verdict.kind === 'late' ? 'is-late' : 'is-locked')
      );
      const msNote = verdict.isAnchor || Math.abs(verdict.deltaMs) < 25
        ? ''
        : ` (${verdict.deltaMs > 0 ? '+' : ''}${verdict.deltaMs}ms)`;
      const icon = verdict.kind === 'locked' ? '✓' : (verdict.kind === 'early' ? '⏪' : '⏩');
      badge.textContent = `${icon} ${verdict.label}${msNote}`;
    }

    if (btnEl && !prefersReducedMotion()) {
      // Expanding radial ring ripple on pad
      const ripple = document.createElement('span');
      ripple.className = `pad-ripple ripple-${verdict.kind}`;
      ripple.setAttribute('aria-hidden', 'true');
      btnEl.appendChild(ripple);
      setTimeout(() => {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      }, 560);

      // Transient floating micro timing badge above pad
      const oldToast = btnEl.querySelector('.pad-timing-toast');
      if (oldToast) oldToast.remove();
      const toast = document.createElement('span');
      toast.className = `pad-timing-toast is-${verdict.kind}`;
      toast.setAttribute('aria-hidden', 'true');
      toast.textContent = verdict.label;
      btnEl.appendChild(toast);
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 980);
    }
  }

  function updateNextPadHighlight() {
    const pads = Array.from(document.querySelectorAll('#rhythm-pads .rhythm-pad'));
    let nextIdx = pads.findIndex((p) => !p.classList.contains('is-hit'));
    pads.forEach((p, i) => p.classList.toggle('is-next-pad', i === nextIdx));
  }

  function tapNextRhythmPad() {
    const pads = Array.from(document.querySelectorAll('#rhythm-pads .rhythm-pad'));
    if (!pads.length) return;
    let nextIdx = pads.findIndex((p) => !p.classList.contains('is-hit'));
    if (nextIdx < 0) {
      resetStudentTraceOnly();
      nextIdx = 0;
    }
    const targetBtn = pads[nextIdx];
    const chunk = (currentDrill.rhythmChunks || [])[nextIdx];
    if (targetBtn && chunk) {
      handleRhythmPadTap(chunk, targetBtn, nextIdx);
    }
  }

  function handleRhythmPadTap(chunk, btnEl, chunkIdx) {
    if (btnEl) btnEl.classList.add('is-hit');
    const chunks = currentDrill.rhythmChunks || [];
    const idx = typeof chunkIdx === 'number' ? chunkIdx : chunks.indexOf(chunk);
    const verdict = computeTapTimingVerdict(chunk, idx);
    showTimingFeedback(verdict, btnEl);

    const spanStart = idx > 0 ? (chunks[idx - 1].pos + chunk.pos) / 2 : 0;
    const spanEnd = idx >= 0 && idx < chunks.length - 1 ? (chunk.pos + chunks[idx + 1].pos) / 2 : 1;

    injectEnvelopeSpanFloor(spanStart, spanEnd, 0.15);

    const isStress = chunk.role === 'stress';
    let assignedPeaks = [];
    if (isStress) {
      assignedPeaks = idx >= 0 ? getStressChunkPeaks(currentDrill, idx) : [];
      const pulseAmp = chunk.amp || 0.9;
      if (assignedPeaks.length > 0) {
        assignedPeaks.forEach((p) => injectEnvelopeGaussian(p.pos, pulseAmp, 5));
      } else {
        injectEnvelopeGaussian(chunk.pos, pulseAmp, 5);
      }
    } else {
      injectEnvelopeGaussian(chunk.pos, 0.19, 5);
    }

    sfx(isStress ? 'stress' : 'weak');
    if (verdict.kind === 'locked' && !verdict.isAnchor) {
      sfx('locked');
    }

    isSimulatedTake = true;
    syncActionButtons();
    updateNextPadHighlight();
    spawnCanvasRipple(chunk.pos, isStress ? (chunk.amp || 0.85) : 0.25, verdict.kind);
    highlightActiveWordToken(chunk.pos);
    pulseBeatStripForTap(chunk.pos, chunk.role, assignedPeaks);
    drawLiveLayer(chunk.pos);

    const hitCount = document.querySelectorAll('#rhythm-pads .rhythm-pad.is-hit').length;
    const isFinalPad = hitCount >= chunks.length;
    if (hitCount >= Math.max(2, chunks.length - 1)) {
      const res = scoreStudentTrace(currentDrill, studentEnvelope);
      applyScoreToUI(res, '✓ Tap-rhythm pattern scored', { finalizeTake: isFinalPad });
      updateWellStatus(
        isFinalPad
          ? `Rhythm tapped (${verdict.label}) · ${res.overallPct}% Match`
          : `Preview (${verdict.label}) · ${res.overallPct}% Match (tap remaining pad)`,
        isFinalPad && res.passed ? 'ok' : 'ready'
      );
    } else {
      updateWellStatus(`Tapped "${chunk.text}" · ${verdict.label} (${hitCount}/${chunks.length})`, 'ready');
    }
  }

  function simulateC1Shadowing() {
    stopAllAudioAndAnim();
    resetStudentTraceOnly();

    const cached = analysisCache.get(currentDrill.id);
    const refEnv = cached ? cached.envelope : buildFallbackEnvelope(currentDrill);
    // Shape a realistic C1 high-contrast trace aligned to refEnv + boosted stress peaks / compressed valleys
    for (let i = 0; i < ENVELOPE_BUCKETS; i++) {
      studentEnvelope[i] = Math.min(0.95, Math.max(0.08, refEnv[i] * 0.88));
    }
    currentDrill.peaks.forEach((p) => injectEnvelopeGaussian(p.pos, Math.min(0.96, p.amp * 0.95), 7));
    currentDrill.valleys.forEach((v) => {
      const c = Math.round(v.pos * (ENVELOPE_BUCKETS - 1));
      for (let i = -4; i <= 4; i++) {
        const idx = c + i;
        if (idx >= 0 && idx < ENVELOPE_BUCKETS) {
          studentEnvelope[idx] = Math.min(studentEnvelope[idx], 0.27);
        }
      }
    });

    hasStudentTrace = true;
    isSimulatedTake = true;
    document.querySelectorAll('#rhythm-pads .rhythm-pad').forEach((b) => b.classList.add('is-hit'));

    syncActionButtons();
    drawLiveLayer(0);
    const res = scoreStudentTrace(currentDrill, studentEnvelope);
    applyScoreToUI(res, '✓ Simulated C1 shadowing scored');
    updateWellStatus(`Simulated C1 shadowing · ${res.overallPct}% Match`, res.passed ? 'ok' : 'ready');
  }

  function resetStudentTraceOnly() {
    studentEnvelope.fill(0);
    hasStudentTrace = false;
    isSimulatedTake = false;
    lastScoreResult = null;
    takeBaseStreak = null;
    takeAttemptRecorded = false;
    takeSolveSfxPlayed = false;
    takeDailyWritten = false;
    takeDuelWritten = false;
    takeWeakestWritten = false;
    takeFinalized = false;
    tapSeqStartTs = 0;
    tapFirstPos = 0;
    tapLastPadIdx = -1;
    activeCanvasRipples = [];
    userAudioBuffer = null;
    if (userAudioUrl) {
      try { URL.revokeObjectURL(userAudioUrl); } catch (_) {}
      userAudioUrl = '';
    }
    document.querySelectorAll('#rhythm-pads .rhythm-pad').forEach((b) => {
      b.classList.remove('is-hit');
      b.querySelectorAll('.pad-ripple, .pad-timing-toast').forEach((el) => el.remove());
    });
    const timingBadge = $('rhythm-timing-badge');
    if (timingBadge) {
      timingBadge.classList.add('hidden');
      timingBadge.textContent = '';
    }
    updateNextPadHighlight();
    highlightActiveWordToken(0);
    clearBeatPulseActive(true);
    const card = $('score-card');
    if (card) card.classList.add('hidden');
    renderMasterySeal($('act-mastery-seal'), null, null, { show: false });
    syncActionButtons();
    drawLiveLayer(0);
  }

  function syncQuietModeUI() {
    const btn = $('btn-mode-toggle');
    if (btn) {
      btn.textContent = quietMode ? 'Switch to microphone' : 'Quiet room? Tap rhythm';
      btn.setAttribute('aria-pressed', quietMode ? 'true' : 'false');
    }
    const pill = $('engine-status-pill');
    if (pill) {
      pill.textContent = quietMode
        ? 'Quiet-Room Tap Rhythm Mode'
        : (currentDrill && currentDrill.audioMode === 'prosody_synth'
          ? 'Studio Prosody Synth Ready'
          : 'British Neural Audio Ready');
    }
  }

  /* ---------------- RENDERING & NAVIGATION ---------------- */
  function updateHudUI() {
    const prog = $('hud-progress');
    const streak = $('streak-display');
    if (prog) {
      if (duelActive && duelSpec) {
        prog.textContent = `Duel ${duelStep + 1}/${duelSpec.steps.length}`;
      } else if (dailyActive && dailyData) {
        prog.textContent = `Daily ${dailyStep + 1}/${dailyData.steps.length}`;
      } else if (weakestActive && weakestSteps.length) {
        prog.textContent = `Focus ${weakestStep + 1}/${weakestSteps.length}`;
      } else {
        prog.textContent = `Clip ${state.currentIdx + 1}/${D.allDrills.length}`;
      }
    }
    if (streak) streak.textContent = `🔥 ${state.streak}`;
  }

  function syncActPills() {
    document.querySelectorAll('#act-jump-bar .act-pill').forEach((btn) => {
      const actNum = parseInt(btn.dataset.act || '', 10);
      const mode = btn.dataset.mode || '';
      let active = false;
      if (duelActive) active = mode === 'duel';
      else if (dailyActive) active = mode === 'daily';
      else if (weakestActive) active = false;
      else if (!Number.isNaN(actNum)) active = actNum === currentDrill.act;
      btn.classList.toggle('active', active);
    });
  }

  function buildSegmentWordContent(text, hasIncomingGlideBridge = false) {
    const frag = document.createDocumentFragment();
    let remaining = String(text || '');

    // Highlight leading intrusive/linking glide prefixes (-r-, w-, j-)
    const glideMatch = /^(?:-([rwj])-|([wj])-)(.+)$/i.exec(remaining);
    if (glideMatch) {
      if (!hasIncomingGlideBridge) {
        const glideChar = (glideMatch[1] || glideMatch[2]).toLowerCase();
        const glideTag = document.createElement('span');
        glideTag.className = 'glide-prefix-tag';
        glideTag.textContent = `/${glideChar}/`;
        glideTag.title = `Linking /${glideChar}/ glide`;
        frag.appendChild(glideTag);
      }
      remaining = glideMatch[3];
    }

    // Parse inline elision (t)/(d) and catenation underscore _
    const tokenRx = /\(([td])\)|(_)/gi;
    let lastIndex = 0;
    let match;
    while ((match = tokenRx.exec(remaining)) !== null) {
      if (match.index > lastIndex) {
        frag.appendChild(document.createTextNode(remaining.slice(lastIndex, match.index)));
      }
      if (match[1]) {
        const elided = document.createElement('span');
        elided.className = 'elided-char';
        elided.textContent = match[1];
        elided.title = `Elided /${match[1].toLowerCase()}/ in consonant cluster`;
        elided.setAttribute('aria-label', `elided ${match[1]}`);
        frag.appendChild(elided);
      } else if (match[2]) {
        const arc = document.createElement('span');
        arc.className = 'inline-catenation-arc';
        arc.title = 'Consonant-to-vowel catenation link';
        arc.setAttribute('aria-hidden', 'true');
        arc.appendChild(buildTieArcSvg('inline-catenation-svg'));
        frag.appendChild(arc);
      }
      lastIndex = tokenRx.lastIndex;
    }
    if (lastIndex < remaining.length) {
      frag.appendChild(document.createTextNode(remaining.slice(lastIndex)));
    }
    return frag;
  }

  function buildTieArcSvg(className) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', className);
    svg.setAttribute('viewBox', '0 0 20 9');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M2 2 Q10 9.5 18 2');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('stroke-linecap', 'round');
    svg.appendChild(path);
    return svg;
  }

  function buildLinkingBridgeEl(cue) {
    const bridge = document.createElement('span');
    bridge.className = `link-bridge bridge-${cue.type}`;
    bridge.dataset.cueIndices = `${cue.fromIdx},${cue.toIdx}`;
    bridge.title = cue.label;
    bridge.setAttribute('aria-label', cue.label);

    const pill = document.createElement('span');
    pill.className = 'link-bridge-pill';
    pill.textContent = cue.glyph;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'link-bridge-arc');
    svg.setAttribute('viewBox', '0 0 36 12');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M3 2 Q18 12 33 2');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2.2');
    path.setAttribute('stroke-linecap', 'round');
    svg.appendChild(path);

    bridge.append(pill, svg);
    return bridge;
  }

  function setCueFocus(indices, active) {
    const idxSet = new Set(indices || []);
    document.querySelectorAll('#sentence-segments .word-token').forEach((el) => {
      const idx = Number(el.dataset.segIdx);
      el.classList.toggle('is-cue-focus', Boolean(active && idxSet.has(idx)));
    });
    document.querySelectorAll('#sentence-segments .link-bridge').forEach((el) => {
      const parts = (el.dataset.cueIndices || '').split(',').map(Number);
      const hit = parts.length === 2 && idxSet.has(parts[0]) && idxSet.has(parts[1]);
      el.classList.toggle('is-cue-focus', Boolean(active && hit));
    });
  }

  function toggleBlueprint(forceState) {
    const panel = $('blueprint-panel');
    const btn = $('btn-blueprint');
    if (!panel || !btn) return;
    const willShow = typeof forceState === 'boolean' ? forceState : panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !willShow);
    btn.setAttribute('aria-expanded', willShow ? 'true' : 'false');
    btn.textContent = willShow ? '🙈 Hide Phonetic Blueprint' : '👁️ Reveal Phonetic Blueprint';
  }

  async function renderCurrentDrill() {
    const gen = ++renderGen;
    stopAllAudioAndAnim();
    resetStudentTraceOnly();
    toggleBlueprint(false);

    const d = currentDrill;
    const globalNum = Math.max(1, D.allDrills.findIndex((item) => item.id === d.id) + 1);
    updateHudUI();
    syncActPills();
    syncQuietModeUI();
    syncPersonalBestUI();
    updateModeBadge();

    if ($('drill-meta-tag')) {
      const stepLabel = duelActive && duelSpec
        ? `DUEL ${duelStep + 1}/${duelSpec.steps.length}`
        : (dailyActive && dailyData
          ? `DAILY ${dailyStep + 1}/${dailyData.steps.length}`
          : (weakestActive && weakestSteps.length
            ? `FOCUS ${weakestStep + 1}/${weakestSteps.length}`
            : `CLIP ${String(globalNum).padStart(2, '0')}/${D.allDrills.length}`));
      $('drill-meta-tag').textContent = `ACT ${d.act} · ${d.cefr} · ${stepLabel}`;
    }
    if ($('drill-title')) $('drill-title').textContent = `${globalNum}. ${d.title.replace(/^\d+\.\s*/, '')}`;
    if ($('scene-context')) $('scene-context').textContent = d.context;
    if ($('target-feature-badge')) $('target-feature-badge').textContent = d.targetFeature;

    // Sentence segments with visual linking arcs, elision highlights, and schwa badges
    const segWrap = $('sentence-segments');
    const cues = Array.isArray(d.cues) ? d.cues : [];
    const boundaryMap = new Map();
    const tokenCueMap = new Map();
    cues.forEach((c) => {
      if (typeof c.fromIdx === 'number' && typeof c.toIdx === 'number') {
        boundaryMap.set(c.fromIdx, c);
      } else if (typeof c.segIdx === 'number') {
        tokenCueMap.set(c.segIdx, c);
      }
    });

    if (segWrap) {
      segWrap.textContent = '';
      d.segments.forEach((seg, segIdx) => {
        const hasElision = /\([td]\)/i.test(seg.text);
        const hasCatenation = /_/.test(seg.text);
        const hasSchwa = seg.role === 'weak' && /ə/.test(seg.ipa);
        const tokenCue = tokenCueMap.get(segIdx);
        const incomingBridge = boundaryMap.get(segIdx - 1);
        const hasIncomingGlideBridge = Boolean(
          incomingBridge && incomingBridge.toIdx === segIdx && incomingBridge.type === 'intrusion'
        );

        const chip = document.createElement('span');
        chip.className = `word-token ${seg.role === 'stress' ? 'is-stress' : 'is-weak'}${hasElision ? ' is-elision' : ''}`;
        chip.dataset.segIdx = String(segIdx);

        const wordRow = document.createElement('span');
        wordRow.className = 'token-word-row';
        wordRow.appendChild(buildSegmentWordContent(seg.text, hasIncomingGlideBridge));

        const ipaSpan = document.createElement('span');
        ipaSpan.className = 'token-ipa';
        ipaSpan.textContent = seg.ipa;

        chip.append(wordRow, ipaSpan);

        // Concise visual role pill when highlighting a specific connected-speech mechanism
        if (hasElision) {
          const rolePill = document.createElement('span');
          rolePill.className = 'token-role-pill pill-elision';
          rolePill.textContent = 'Elision';
          chip.appendChild(rolePill);
        } else if (hasCatenation) {
          const rolePill = document.createElement('span');
          rolePill.className = 'token-role-pill pill-link';
          rolePill.textContent = 'Link';
          rolePill.appendChild(buildTieArcSvg('pill-tie-svg'));
          chip.appendChild(rolePill);
        } else if (tokenCue && tokenCue.type === 'assimilation') {
          const rolePill = document.createElement('span');
          rolePill.className = 'token-role-pill pill-assim';
          rolePill.textContent = 'Blend';
          chip.appendChild(rolePill);
        } else if (tokenCue && tokenCue.type === 'intrusion') {
          const rolePill = document.createElement('span');
          rolePill.className = 'token-role-pill pill-link';
          rolePill.textContent = `Glide ${tokenCue.glyph}`;
          chip.appendChild(rolePill);
        } else if (hasSchwa) {
          const rolePill = document.createElement('span');
          rolePill.className = 'token-role-pill pill-schwa';
          rolePill.textContent = 'Weak /ə/';
          chip.appendChild(rolePill);
        }

        segWrap.appendChild(chip);

        // Insert crisp SVG linking arc between adjacent bridged tokens
        const bridgeCue = boundaryMap.get(segIdx);
        if (bridgeCue && bridgeCue.toIdx === segIdx + 1) {
          segWrap.appendChild(buildLinkingBridgeEl(bridgeCue));
        }
      });
    }

    // Interactive Active Cues Bar
    const cuesBar = $('active-cues-bar');
    if (cuesBar) {
      cuesBar.textContent = '';
      const cueTypeNames = {
        elision: 'Elision',
        intrusion: 'Glide',
        linking: 'Linking',
        assimilation: 'Blend',
        weak: 'Schwa'
      };
      cues.forEach((cue) => {
        const chipBtn = document.createElement('button');
        chipBtn.type = 'button';
        chipBtn.className = `cue-chip cue-${cue.type}`;
        const indices = typeof cue.fromIdx === 'number' ? [cue.fromIdx, cue.toIdx] : [cue.segIdx];
        const tag = document.createElement('span');
        tag.className = 'cue-type-tag';
        tag.textContent = cueTypeNames[cue.type] || 'Cue';
        const lbl = document.createElement('span');
        lbl.className = 'cue-label';
        String(cue.label).split('\u25e1').forEach((part, partIdx) => {
          if (partIdx > 0) {
            const tie = document.createElement('span');
            tie.className = 'cue-tie';
            tie.setAttribute('aria-hidden', 'true');
            tie.appendChild(buildTieArcSvg('cue-tie-svg'));
            lbl.appendChild(tie);
          }
          if (part) lbl.appendChild(document.createTextNode(part));
        });
        chipBtn.setAttribute('aria-label', `${tag.textContent}: ${String(cue.label).replace(/\s*\u25e1\s*/g, ' linked to ')}`);
        chipBtn.append(tag, lbl);
        chipBtn.addEventListener('mouseenter', () => setCueFocus(indices, true));
        chipBtn.addEventListener('mouseleave', () => setCueFocus(indices, false));
        chipBtn.addEventListener('focus', () => setCueFocus(indices, true));
        chipBtn.addEventListener('blur', () => setCueFocus(indices, false));
        chipBtn.addEventListener('click', () => {
          sfx('switch');
          setCueFocus(indices, true);
          setTimeout(() => setCueFocus(indices, false), 1100);
        });
        cuesBar.appendChild(chipBtn);
      });
    }

    // Live Stress-Timing Beat Pulse Strip beneath the spectrogram
    renderBeatPulseStrip(d);

    // Tactile Rhythm Beat Pads (>= 56px tall with keycap badges & role indicators)
    const padsWrap = $('rhythm-pads');
    if (padsWrap) {
      padsWrap.textContent = '';
      d.rhythmChunks.forEach((chunk, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `rhythm-pad ${chunk.role === 'stress' ? 'pad-stress' : 'pad-weak'}`;
        btn.setAttribute(
          'aria-label',
          `Beat ${idx + 1}: ${chunk.text}, ${chunk.role === 'stress' ? 'stressed peak' : 'weak schwa valley'}`
        );

        const keycap = document.createElement('span');
        keycap.className = 'pad-keycap';
        keycap.setAttribute('aria-hidden', 'true');
        keycap.textContent = String(idx + 1);

        const lbl = document.createElement('span');
        lbl.className = 'pad-label';
        lbl.textContent = chunk.text;

        const roleTag = document.createElement('span');
        roleTag.className = 'pad-role-tag';
        roleTag.textContent = chunk.role === 'stress' ? '● Peak Beat' : '○ /ə/ Valley';

        btn.append(keycap, lbl, roleTag);
        btn.addEventListener('click', () => handleRhythmPadTap(chunk, btn, idx));
        padsWrap.appendChild(btn);
      });
      updateNextPadHighlight();
    }

    // Phonetic Blueprint fields
    if ($('bp-feature-title')) $('bp-feature-title').textContent = d.targetFeature;
    if ($('bp-cefr')) $('bp-cefr').textContent = d.cefr;
    if ($('bp-written')) $('bp-written').textContent = `“${d.writtenText}”`;
    if ($('bp-ipa')) $('bp-ipa').textContent = d.weakIpa;
    if ($('bp-respelling')) $('bp-respelling').textContent = d.phoneticRespelling;
    if ($('bp-formula')) $('bp-formula').textContent = d.formula;
    if ($('bp-note')) $('bp-note').textContent = d.belfastNote;

    if ($('btn-next')) {
      if (duelActive && duelSpec && duelStep === duelSpec.steps.length - 1) {
        $('btn-next').textContent = 'Finish Duel →';
      } else if (dailyActive && dailyData && dailyStep === dailyData.steps.length - 1) {
        $('btn-next').textContent = 'Finish Daily 5 →';
      } else if (weakestActive && weakestSteps.length && weakestStep === weakestSteps.length - 1) {
        $('btn-next').textContent = 'Finish Focus Drill →';
      } else if (!dailyActive && !duelActive && !weakestActive && state.currentIdx === D.allDrills.length - 1) {
        $('btn-next').textContent = `Finish All ${D.allDrills.length} Clips →`;
      } else {
        $('btn-next').textContent = 'Next Clip →';
      }
    }

    const cached = analysisCache.get(d.id);
    drawReferenceLayer();
    drawLiveLayer(0);
    if (cached) {
      updateWellTimer(0, (cached.activeSpanSec || 2.1) / playbackSpeed);
      updateWellStatus('Spectrogram ready · Listen to the British model, then shadow.', 'ready');
    } else if (d.audioMode === 'prosody_synth' || !d.audioSrc) {
      const analysis = await ensureDrillAnalysis(d);
      if (gen === renderGen && currentDrill.id === d.id) {
        drawReferenceLayer();
        updateWellTimer(0, (analysis.activeSpanSec || 2.1) / playbackSpeed);
        updateWellStatus('Spectrogram ready · Listen to the British model, then shadow.', 'ready');
      }
    } else {
      updateWellTimer(0, 2.1 / playbackSpeed);
      updateWellStatus('Ready · Click Listen to load British audio & spectrogram, or tap rhythm.', 'ready');
    }
  }

  function jumpToAct(actNum) {
    exitSpecialModes();
    const idx = D.allDrills.findIndex((d) => d.act === actNum);
    if (idx < 0) return;
    state.currentIdx = idx;
    currentDrill = D.allDrills[idx];
    saveState();
    renderCurrentDrill();
  }

  function nextClip() {
    const committedScore = takeFinalized ? lastScoreResult : null;
    if (duelActive && duelSpec) {
      if (duelResults[duelStep] == null) {
        duelResults[duelStep] = {
          id: currentDrill.id,
          pct: committedScore ? committedScore.overallPct : 0,
          passed: Boolean(committedScore && committedScore.passed),
          simulated: isSimulatedTake
        };
      }
      if (duelStep + 1 < duelSpec.steps.length) {
        duelStep += 1;
        currentDrill = duelSpec.steps[duelStep].drill;
        resumeDuelTimer();
        renderCurrentDrill();
      } else {
        pauseDuelTimer();
        openRecapModal('duel');
      }
      return;
    }

    if (dailyActive && dailyData) {
      if (dailyResults[dailyStep] == null) {
        dailyResults[dailyStep] = {
          id: currentDrill.id,
          pct: committedScore ? committedScore.overallPct : 0,
          passed: Boolean(committedScore && committedScore.passed),
          simulated: isSimulatedTake
        };
      }
      if (dailyStep + 1 < dailyData.steps.length) {
        dailyStep += 1;
        currentDrill = dailyData.steps[dailyStep].drill;
        renderCurrentDrill();
      } else {
        openRecapModal('daily');
      }
      return;
    }

    if (weakestActive && weakestSteps.length) {
      if (weakestResults[weakestStep] == null) {
        weakestResults[weakestStep] = {
          id: currentDrill.id,
          pct: committedScore ? committedScore.overallPct : 0,
          passed: Boolean(committedScore && committedScore.passed),
          simulated: isSimulatedTake
        };
      }
      if (weakestStep + 1 < weakestSteps.length) {
        weakestStep += 1;
        currentDrill = weakestSteps[weakestStep].drill;
        renderCurrentDrill();
      } else {
        openRecapModal('weakest');
      }
      return;
    }

    if (state.currentIdx + 1 < D.allDrills.length) {
      state.currentIdx += 1;
      currentDrill = D.allDrills[state.currentIdx];
      saveState();
      renderCurrentDrill();
    } else {
      openRecapModal('campaign');
    }
  }

  /* ---------------- DAILY 5 & DUEL MODES ---------------- */
  function formatClock(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = String(s % 60).padStart(2, '0');
    return `${m}:${rem}`;
  }

  function currentDuelSeconds() {
    let totalMs = duelElapsedMs;
    if (duelTurnStartedAt !== null) {
      totalMs += Math.max(0, Date.now() - duelTurnStartedAt);
    }
    return Math.round(totalMs / 1000);
  }

  function updateModeBadge() {
    const badge = $('mode-badge');
    const exitBtn = $('exit-mode-btn');
    if (!badge || !exitBtn) return;

    if (duelActive && duelSpec) {
      badge.classList.remove('hidden', 'daily-active', 'weakest-active');
      exitBtn.classList.remove('hidden');
      badge.textContent = `⚔️ Duel ${duelStep + 1}/${duelSpec.steps.length} · ${formatClock(currentDuelSeconds())}`;
    } else if (dailyActive && dailyData) {
      badge.classList.remove('hidden', 'weakest-active');
      badge.classList.add('daily-active');
      exitBtn.classList.remove('hidden');
      badge.textContent = `🎲 Daily ${dailyStep + 1}/${dailyData.steps.length}`;
    } else if (weakestActive && weakestSteps.length) {
      badge.classList.remove('hidden', 'daily-active');
      badge.classList.add('weakest-active');
      exitBtn.classList.remove('hidden');
      badge.textContent = `🎯 Focus Drill ${weakestStep + 1}/${weakestSteps.length}`;
    } else {
      badge.classList.add('hidden');
      badge.classList.remove('daily-active', 'weakest-active');
      exitBtn.classList.add('hidden');
      badge.textContent = '';
    }
  }

  function resumeDuelTimer() {
    if (!duelActive) return;
    if (duelTurnStartedAt === null) duelTurnStartedAt = Date.now();
    if (!duelTimerInterval && !inSelfTest) {
      duelTimerInterval = setInterval(updateModeBadge, 250);
    }
    updateModeBadge();
  }

  function pauseDuelTimer() {
    if (duelTurnStartedAt !== null) {
      duelElapsedMs += Math.max(0, Date.now() - duelTurnStartedAt);
      duelTurnStartedAt = null;
    }
    if (duelTimerInterval) {
      clearInterval(duelTimerInterval);
      duelTimerInterval = null;
    }
    updateModeBadge();
  }

  function exitSpecialModes() {
    pauseDuelTimer();
    dailyActive = false;
    dailyData = null;
    dailyStep = 0;
    dailyResults = [];
    duelActive = false;
    duelSpec = null;
    duelStep = 0;
    duelResults = [];
    duelElapsedMs = 0;
    weakestActive = false;
    weakestSteps = [];
    weakestStep = 0;
    weakestResults = [];
    const banner = $('duel-target-banner');
    if (banner) {
      banner.classList.add('hidden');
      banner.textContent = '';
    }
    updateModeBadge();
  }

  function startWeakestDrill(clipItems) {
    const items = (clipItems || [])
      .map((item) => {
        const drill = typeof item === 'string' ? D.findById(item) : (item && item.drill ? item.drill : D.findById(item && item.id));
        if (!drill) return null;
        const prevPct = typeof item === 'object' && item !== null && Number.isFinite(item.pct)
          ? item.pct
          : (state.bestScores[drill.id] || 0);
        return { id: drill.id, drill, prevPct };
      })
      .filter(Boolean)
      .slice(0, 5);
    if (!items.length) return false;

    exitSpecialModes();
    toggleDuelDrawer(false);
    weakestActive = true;
    weakestSteps = items;
    weakestStep = 0;
    weakestResults = [];
    currentDrill = weakestSteps[0].drill;
    renderCurrentDrill();
    return true;
  }

  function startDailyMode() {
    exitSpecialModes();
    toggleDuelDrawer(false);
    dailyActive = true;
    dailyData = D.dailyGauntlet(D.getTodaySeed());
    dailyStep = 0;
    dailyResults = [];
    currentDrill = dailyData.steps[0].drill;
    renderCurrentDrill();
  }

  function startDuelMode(spec) {
    if (!spec || !spec.steps || spec.steps.length < 3) return false;
    exitSpecialModes();
    toggleDuelDrawer(false);
    duelActive = true;
    duelSpec = spec;
    duelStep = 0;
    duelResults = [];
    duelElapsedMs = 0;
    duelTurnStartedAt = null;

    const banner = $('duel-target-banner');
    if (banner) {
      if (spec.avgPct > 0 || spec.sec > 0 || spec.by) {
        const who = spec.by ? `${spec.by} scored` : 'Target to beat:';
        const scorePart = spec.avgPct > 0 ? ` ${spec.avgPct}% avg` : '';
        const timePart = spec.sec > 0 ? ` in ${formatClock(spec.sec)}` : '';
        banner.textContent = `⚔️ Rhythm Duel · ${who}${scorePart}${timePart}`;
        banner.classList.remove('hidden');
      } else {
        banner.textContent = `⚔️ Rhythm Duel · ${spec.steps.length} Clips`;
        banner.classList.remove('hidden');
      }
    }

    currentDrill = duelSpec.steps[0].drill;
    resumeDuelTimer();
    renderCurrentDrill();
    return true;
  }

  /* ---------------- DUEL FORGE DRAWER ---------------- */
  function initDuelForgeUI() {
    const grid = $('duel-slots-grid');
    if (!grid) return;
    grid.textContent = '';
    const initial = D.duelPreset('all_mix').ids;
    for (let slot = 0; slot < 5; slot++) {
      const field = document.createElement('div');
      field.className = 'duel-slot-field';
      const lbl = document.createElement('label');
      lbl.setAttribute('for', `duel-slot-${slot}`);
      lbl.textContent = `Clip ${slot + 1}`;
      const sel = document.createElement('select');
      sel.id = `duel-slot-${slot}`;
      sel.className = 'duel-slot-select';

      D.acts.forEach((actMeta) => {
        const grp = document.createElement('optgroup');
        grp.label = actMeta.title;
        D.allDrills.filter((d) => d.act === actMeta.act).forEach((d) => {
          const opt = document.createElement('option');
          opt.value = d.id;
          const globalNum = String(D.allDrills.findIndex((item) => item.id === d.id) + 1).padStart(2, '0');
          opt.textContent = `${globalNum} · ${d.writtenText.slice(0, 32)} (${d.cefr})`;
          grp.appendChild(opt);
        });
        sel.appendChild(grp);
      });

      sel.value = initial[slot];
      sel.addEventListener('change', updateDuelPreview);
      field.append(lbl, sel);
      grid.appendChild(field);
    }
    updateDuelPreview();
  }

  function getSelectedDuelIds() {
    return Array.from(document.querySelectorAll('#duel-slots-grid .duel-slot-select')).map((s) => s.value);
  }

  function applyDuelPreset(presetKey) {
    const preset = D.duelPreset(presetKey);
    const sels = Array.from(document.querySelectorAll('#duel-slots-grid .duel-slot-select'));
    preset.ids.forEach((id, idx) => {
      if (sels[idx]) sels[idx].value = id;
    });
    if ($('duel-forge-status')) $('duel-forge-status').textContent = '';
    updateDuelPreview();
  }

  function updateDuelPreview() {
    const ids = getSelectedDuelIds();
    const uniqueIds = [...new Set(ids)];
    const statusEl = $('duel-forge-status');
    if (statusEl) {
      if (uniqueIds.length < ids.length) {
        const dupCount = ids.length - uniqueIds.length;
        statusEl.textContent = `${uniqueIds.length} distinct clips selected (${dupCount} duplicate slot${dupCount > 1 ? 's' : ''} omitted).`;
      } else if (/distinct clips selected/i.test(statusEl.textContent)) {
        statusEl.textContent = '';
      }
    }
    const preview = $('duel-preview-list');
    if (!preview || preview.classList.contains('hidden')) return;
    preview.textContent = '';
    ids.forEach((id, idx) => {
      const d = D.findById(id);
      if (!d) return;
      const line = document.createElement('div');
      line.textContent = `${idx + 1}. [${d.cefr}] "${d.writtenText}" -> ${d.phoneticRespelling}`;
      preview.appendChild(line);
    });
  }

  function toggleDuelDrawer(forceOpen) {
    const drawer = $('duel-forge-drawer');
    const btn = $('duel-forge-btn');
    if (!drawer) return;
    const willOpen = typeof forceOpen === 'boolean' ? forceOpen : drawer.classList.contains('hidden');
    drawer.classList.toggle('hidden', !willOpen);
    if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  function stripEmDashes(str) {
    return String(str || '').replace(new RegExp(String.fromCharCode(8212), 'g'), ' - ');
  }

  let copyToastTimer = null;
  function showCopyToast(message) {
    const toast = $('copy-study-toast');
    if (!toast) return;
    clearTimeout(copyToastTimer);
    toast.textContent = stripEmDashes(message || 'Copied!');
    toast.classList.add('is-visible');
    copyToastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2300);
  }

  function copyTextWithFallback(text, onDone) {
    const cleanText = stripEmDashes(text);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(cleanText)
        .then(() => { if (onDone) onDone(cleanText); })
        .catch(() => fallbackCopy(cleanText, onDone));
    } else {
      fallbackCopy(cleanText, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    const prevFocus = document.activeElement;
    let ta = null;
    try {
      ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.setAttribute('aria-hidden', 'true');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      if (typeof ta.setSelectionRange === 'function') {
        ta.setSelectionRange(0, text.length);
      }
      document.execCommand('copy');
    } catch (_) {
      // Clipboard fallback attempted
    } finally {
      if (ta && ta.parentNode) ta.parentNode.removeChild(ta);
      if (prevFocus && document.contains(prevFocus) && typeof prevFocus.focus === 'function') {
        try { prevFocus.focus(); } catch (_) {}
      }
      if (onDone) onDone(text);
    }
  }

  function formatClearedActsSummary() {
    const cleared = personalBest.completedActs || [];
    if (!cleared.length) return `0/${D.acts.length}`;
    const romans = cleared.map((a) => ROMAN_ACTS[a - 1] || String(a)).join(', ');
    return `${romans} (${cleared.length}/${D.acts.length})`;
  }

  function formatClipStudyEntry(drill, idx, scoreNote) {
    const roman = ROMAN_ACTS[drill.act - 1] || String(drill.act);
    const featMeta = D.FEATURE_META[drill.featureGroup];
    const mechanism = featMeta
      ? `${featMeta.shortLabel} (${drill.targetFeature})`
      : drill.targetFeature;
    const headerScore = scoreNote ? ` | ${scoreNote}` : '';
    return [
      `${idx + 1}. [Clip ${drill.num} | Act ${roman} | ${drill.cefr}${headerScore}] "${drill.writtenText}"`,
      `   British Stress-Timing: ${drill.phoneticRespelling}`,
      `   IPA Transcription: ${drill.weakIpa}`,
      `   Connected-Speech Mechanism: ${mechanism}`,
      `   Rhythm Formula: ${drill.formula}`
    ];
  }

  function buildStudyNotesText(modeOverride) {
    const mode = modeOverride || activeRecapMode || (
      duelActive ? 'duel' : (dailyActive ? 'daily' : (weakestActive ? 'weakest' : 'session'))
    );
    const stats = getRecapStats(mode);
    const today = new Date().toISOString().slice(0, 10);
    const curAct = currentDrill ? currentDrill.act : 1;
    const curActMeta = D.acts.find((a) => a.act === curAct);
    const curActRoman = ROMAN_ACTS[curAct - 1] || String(curAct);
    const curActLabel = curActMeta
      ? `Act ${curActRoman}: ${curActMeta.shortTitle}`
      : `Act ${curActRoman}`;

    const modeLabel = mode === 'daily'
      ? `Daily 5 (${stats.seed || today})`
      : (mode === 'duel'
        ? `Rhythm Duel (${stats.maxScore} Clips, ${formatClock(stats.sec)})`
        : (mode === 'weakest'
          ? `Weakest-Clips Focus Drill (${stats.maxScore} Clips)`
          : (mode === 'campaign'
            ? `Full ${D.acts.length}-Act Studio (All ${D.allDrills.length} Clips)`
            : `Standard Studio (${curActLabel})`)));

    const scoreSummary = (mode === 'session' || mode === 'campaign')
      ? (stats.practicedCount > 0
        ? `${stats.avgPct}% avg across ${stats.practicedCount} practised (${stats.score}/${stats.maxScore} mastered)`
        : `0/${stats.maxScore} clips practised yet`)
      : `${stats.avgPct}% avg (${stats.score}/${stats.maxScore} clean contrast)`;

    const pbParts = [
      `Best Clip ${personalBest.bestAccuracy || 0}%`,
      `Best Run ${personalBest.bestRunAvg || 0}%`,
      `Best Streak ${personalBest.bestStreak || 0}`,
      `Acts Cleared ${formatClearedActsSummary()}`
    ];

    const lines = [
      'Connected Speech Lab | British Prosody Study Notes',
      `Mode / Act: ${modeLabel} | Date: ${today}`,
      `Prosody Score: ${scoreSummary}`,
      `Personal Best: ${pbParts.join(' | ')}`
    ];

    if (stats.prosody && (stats.prosody.strongest || stats.prosody.trickiest)) {
      const insightBits = [];
      if (stats.prosody.strongest) {
        insightBits.push(`Strongest: ${stats.prosody.strongest.meta.shortLabel} (${stats.prosody.strongest.avg}% avg)`);
      }
      if (stats.prosody.trickiest) {
        const tVal = stats.prosody.trickiest.practiced > 0
          ? `${stats.prosody.trickiest.avg}% avg`
          : 'next to practise';
        insightBits.push(`Focus Area: ${stats.prosody.trickiest.meta.shortLabel} (${tVal})`);
      }
      if (insightBits.length) lines.push(insightBits.join(' | '));
    }

    lines.push('');

    const isRunMode = mode === 'daily' || mode === 'duel' || mode === 'weakest';
    let missedItems = [];
    if (isRunMode) {
      missedItems = (stats.steps || []).filter((st) => !st.passed && st.drill);
    } else {
      const missedMap = new Map();
      (stats.steps || []).forEach((st) => {
        if (!st.drill) return;
        const sess = sessionHistory.get(st.id);
        const isMissed = (st.pct > 0 && !st.passed) ||
          state.missedIds.includes(st.id) ||
          Boolean(sess && sess.hadMiss && st.pct < 82);
        if (isMissed) missedMap.set(st.id, st);
      });
      missedItems = Array.from(missedMap.values()).sort((a, b) => a.pct - b.pct);
    }

    if (missedItems.length > 0) {
      lines.push(`Missed or Tricky Clips (${missedItems.length}):`);
      missedItems.forEach((st, idx) => {
        const sess = sessionHistory.get(st.id);
        const displayPct = st.pct > 0 ? st.pct : (sess ? sess.lastPct : 0);
        const scoreNote = displayPct > 0 ? `${displayPct}% match` : 'needs take';
        lines.push(...formatClipStudyEntry(st.drill, idx, scoreNote));
      });
    } else {
      const practisedItems = isRunMode
        ? (stats.steps || []).filter((st) => Boolean(st.drill))
        : (stats.steps || []).filter((st) => st.pct > 0 && st.drill);

      if (practisedItems.length > 0) {
        lines.push('Missed Clips: None (Clean Sweep!)');
        lines.push('');
        const displayPractised = practisedItems.slice(0, 12);
        lines.push(`Practised British Prosody Clips (${displayPractised.length}${practisedItems.length > displayPractised.length ? ` of ${practisedItems.length}` : ''}):`);
        displayPractised.forEach((st, idx) => {
          lines.push(...formatClipStudyEntry(st.drill, idx, `${st.pct}% match`));
        });
      } else if (currentDrill) {
        lines.push('Missed Clips: None logged yet');
        lines.push('');
        lines.push('Current Studio Clip to Practise (1):');
        lines.push(...formatClipStudyEntry(currentDrill, 0, 'Active clip'));
      }
    }

    lines.push('');
    lines.push(`Practice Studio: ${SHARE_BASE_URL}`);
    return stripEmDashes(lines.join('\n'));
  }

  function buildFieldGuideSummaryText() {
    const today = new Date().toISOString().slice(0, 10);
    const curAct = currentDrill ? currentDrill.act : 1;
    const curActMeta = D.acts.find((a) => a.act === curAct);
    const curActRoman = ROMAN_ACTS[curAct - 1] || String(curAct);
    const curActLabel = curActMeta
      ? `Act ${curActRoman}: ${curActMeta.shortTitle}`
      : `Act ${curActRoman}`;

    const pbParts = [
      `Best Clip ${personalBest.bestAccuracy || 0}%`,
      `Best Run ${personalBest.bestRunAvg || 0}%`,
      `Best Streak ${personalBest.bestStreak || 0}`,
      `Acts Cleared ${formatClearedActsSummary()}`
    ];

    const lines = [
      'Connected Speech Lab | British Connected Speech Field Guide Summary',
      `Current Studio Act: ${curActLabel} | Date: ${today}`,
      `Personal Best: ${pbParts.join(' | ')}`,
      '',
      '5 Core British Connected Speech Mechanisms:'
    ];

    (D.FIELD_GUIDE || []).forEach((fg) => {
      lines.push('');
      lines.push(`${fg.code}. ${fg.name} (${fg.badge})`);
      lines.push(`   Rule: ${fg.rule}`);
      (fg.examples || []).forEach((ex) => {
        lines.push(`   - "${ex.written}" -> ${ex.spoken} | IPA: ${ex.ipa}`);
      });
    });

    const trickyDrills = state.missedIds
      .map((id) => D.findById(id))
      .filter(Boolean)
      .slice(0, 5);
    if (trickyDrills.length > 0) {
      lines.push('');
      lines.push(`Your Current Tricky Clips to Re-Drill (${trickyDrills.length}):`);
      trickyDrills.forEach((drill, idx) => {
        const sess = sessionHistory.get(drill.id);
        const pct = sess ? sess.lastPct : (state.bestScores[drill.id] || 0);
        lines.push(...formatClipStudyEntry(drill, idx, pct > 0 ? `${pct}% match` : 'tricky clip'));
      });
    }

    lines.push('');
    lines.push(`Practice Studio: ${SHARE_BASE_URL}`);
    return stripEmDashes(lines.join('\n'));
  }

  function flashCopyButton(btn, successText) {
    if (!btn) return;
    if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
    const origLabel = btn.dataset.origLabel;
    btn.textContent = successText || '✓ Copied!';
    btn.classList.add('is-copied');
    if (btn._copyTimer) clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      if (btn) {
        btn.textContent = origLabel;
        btn.classList.remove('is-copied');
      }
    }, 2200);
  }

  function copyStudyNotes(btnId) {
    const mode = activeRecapMode || (
      duelActive ? 'duel' : (dailyActive ? 'daily' : (weakestActive ? 'weakest' : 'session'))
    );
    const notesText = buildStudyNotesText(mode);
    const btn = $(btnId || 'btn-copy-speech-notes');
    sfx('switch');
    copyTextWithFallback(notesText, () => {
      flashCopyButton(btn, '✓ Copied!');
      showCopyToast('Copied! British prosody study notes ready to paste.');
      trackEvent('connected_speech_study_notes_copied', {
        mode,
        missedCount: state.missedIds.length
      });
    });
    return notesText;
  }

  function copyFieldGuideSummary(btnId) {
    const summaryText = buildFieldGuideSummaryText();
    const btn = $(btnId || 'btn-copy-field-guide');
    sfx('switch');
    copyTextWithFallback(summaryText, () => {
      flashCopyButton(btn, '✓ Copied!');
      showCopyToast('Copied! Field Guide summary ready to paste.');
      trackEvent('connected_speech_field_guide_copied', {
        missedCount: state.missedIds.length
      });
    });
    return summaryText;
  }

  function chunkEmojiRow(squares, rowSize) {
    const size = Math.max(1, rowSize || 10);
    if (!squares.length) return '🟥';
    const rows = [];
    for (let i = 0; i < squares.length; i += size) {
      rows.push(squares.slice(i, i + size).join(''));
    }
    return rows.join('\n');
  }

  function buildShareResultText(modeOverride) {
    const mode = modeOverride || activeRecapMode || (
      duelActive ? 'duel' : (dailyActive ? 'daily' : (weakestActive ? 'weakest' : 'session'))
    );
    const stats = getRecapStats(mode);
    const today = getLocalIsoDate();
    const stepsForGrid = mode === 'session' || mode === 'campaign'
      ? (stats.steps.some((s) => s.pct > 0) ? stats.steps.filter((s) => s.pct > 0) : stats.steps.slice(0, 5))
      : stats.steps;
    const squares = stepsForGrid.map((s) => (s.passed ? '🟩' : (s.pct >= 55 ? '🟨' : '🟥')));

    const header = mode === 'daily'
      ? `Connected Speech Lab | Daily 5 (${stats.seed || today})`
      : (mode === 'duel'
        ? `Connected Speech Lab | Rhythm Duel (${today})`
        : (mode === 'weakest'
          ? `Connected Speech Lab | Weakest Clips Focus (${today})`
          : `Connected Speech Lab | Prosody Report (${today})`));

    const denom = mode === 'session' ? (stats.practicedCount || stats.maxScore) : stats.maxScore;
    const tailMetric = mode === 'daily'
      ? `🔥 ${Math.max(1, state.dailyStreak || 0)}d Streak`
      : (mode === 'duel'
        ? `⏱ ${formatClock(stats.sec || 0)}`
        : `Streak: ${state.streak}`);

    const lines = [
      header,
      chunkEmojiRow(squares, 10),
      `${stats.score}/${denom} Clean · ${stats.avgPct}% Avg Match · ${tailMetric}`,
      `${SHARE_BASE_URL}?daily=1`
    ];
    return stripEmDashes(lines.join('\n'));
  }

  function shareResultCard(btnId) {
    const mode = activeRecapMode || (
      duelActive ? 'duel' : (dailyActive ? 'daily' : (weakestActive ? 'weakest' : 'session'))
    );
    const shareText = buildShareResultText(mode);
    const btn = $(btnId || 'btn-share-result');
    sfx('switch');
    copyTextWithFallback(shareText, () => {
      flashCopyButton(btn, '✓ Copied!');
      showCopyToast('Result copied!');
      trackEvent('connected_speech_result_shared', { mode });
    });
    return shareText;
  }

  function buildDuelUrl(token) {
    if (location.protocol.startsWith('http')) {
      return `${location.origin}${location.pathname}?duel=${encodeURIComponent(token)}`;
    }
    return `${SHARE_BASE_URL}?duel=${encodeURIComponent(token)}`;
  }

  /* ---------------- BRITISH CONNECTED SPEECH FIELD GUIDE DRAWER ---------------- */
  function svgEl(tag, attrs, text) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => el.setAttribute(k, String(attrs[k])));
    }
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function buildFieldGuideSvg(kind) {
    const svg = svgEl('svg', {
      class: 'fg-diagram-svg',
      viewBox: '0 0 460 92',
      role: 'img',
      'aria-label': `Phonetic arc diagram for ${kind}`
    });

    if (kind === 'elision') {
      svg.append(
        svgEl('rect', { x: 18, y: 24, width: 96, height: 34, rx: 8, fill: '#fffbeb', stroke: '#fcd34d', 'stroke-width': 1.5 }),
        svgEl('text', { x: 66, y: 46, 'text-anchor': 'middle', fill: '#78350f', 'font-family': 'EB Garamond, Georgia, serif', 'font-size': 18, 'font-weight': 700 }, 'pas'),
        svgEl('rect', { x: 122, y: 26, width: 42, height: 30, rx: 7, fill: '#fff1f2', stroke: '#be123c', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }),
        svgEl('text', { x: 143, y: 46, 'text-anchor': 'middle', fill: '#be123c', 'font-family': 'JetBrains Mono, monospace', 'font-size': 15, 'font-weight': 800 }, '(t)'),
        svgEl('line', { x1: 128, y1: 50, x2: 158, y2: 32, stroke: '#be123c', 'stroke-width': 2 }),
        svgEl('rect', { x: 172, y: 24, width: 88, height: 34, rx: 8, fill: '#f0f9ff', stroke: '#bae6fd', 'stroke-width': 1.5 }),
        svgEl('text', { x: 216, y: 46, 'text-anchor': 'middle', fill: '#0369a1', 'font-family': 'EB Garamond, Georgia, serif', 'font-size': 18, 'font-weight': 700 }, 'the'),
        svgEl('path', { d: 'M98 22 Q143 2 188 22', fill: 'none', stroke: '#be123c', 'stroke-width': 2.2, 'stroke-linecap': 'round' }),
        svgEl('polygon', { points: '185,17 193,23 183,25', fill: '#be123c' }),
        svgEl('text', { x: 143, y: 12, 'text-anchor': 'middle', fill: '#be123c', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 800 }, 'skip /t/'),
        svgEl('text', { x: 282, y: 45, fill: '#475569', 'font-family': 'JetBrains Mono, monospace', 'font-size': 14, 'font-weight': 800 }, '->'),
        svgEl('rect', { x: 312, y: 24, width: 130, height: 34, rx: 8, fill: '#ecfdf5', stroke: '#6ee7b7', 'stroke-width': 1.5 }),
        svgEl('text', { x: 377, y: 46, 'text-anchor': 'middle', fill: '#047857', 'font-family': 'JetBrains Mono, monospace', 'font-size': 14, 'font-weight': 700 }, '/pɑːs ði/'),
        svgEl('text', { x: 230, y: 80, 'text-anchor': 'middle', fill: '#475569', 'font-family': 'Plus Jakarta Sans, sans-serif', 'font-size': 11, 'font-weight': 600 }, 'Consonant + /t, d/ + Consonant -> drop the trapped middle stop')
      );
      return svg;
    }

    if (kind === 'assimilation') {
      svg.append(
        svgEl('rect', { x: 16, y: 20, width: 108, height: 34, rx: 8, fill: '#fdf2f8', stroke: '#f9a8d4', 'stroke-width': 1.5 }),
        svgEl('text', { x: 70, y: 42, 'text-anchor': 'middle', fill: '#9d174d', 'font-family': 'EB Garamond, Georgia, serif', 'font-size': 17, 'font-weight': 700 }, 'Would /d/'),
        svgEl('rect', { x: 148, y: 20, width: 92, height: 34, rx: 8, fill: '#fdf2f8', stroke: '#f9a8d4', 'stroke-width': 1.5 }),
        svgEl('text', { x: 194, y: 42, 'text-anchor': 'middle', fill: '#9d174d', 'font-family': 'EB Garamond, Georgia, serif', 'font-size': 17, 'font-weight': 700 }, 'you /j/'),
        svgEl('path', { d: 'M102 55 Q136 74 170 55', fill: 'none', stroke: '#9d174d', 'stroke-width': 2.3, 'stroke-linecap': 'round' }),
        svgEl('rect', { x: 112, y: 58, width: 48, height: 18, rx: 9, fill: '#9d174d' }),
        svgEl('text', { x: 136, y: 71, 'text-anchor': 'middle', fill: '#ffffff', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10.5, 'font-weight': 800 }, '/dʒ/'),
        svgEl('text', { x: 262, y: 42, fill: '#475569', 'font-family': 'JetBrains Mono, monospace', 'font-size': 14, 'font-weight': 800 }, '->'),
        svgEl('rect', { x: 290, y: 20, width: 152, height: 34, rx: 8, fill: '#ecfdf5', stroke: '#6ee7b7', 'stroke-width': 1.5 }),
        svgEl('text', { x: 366, y: 42, 'text-anchor': 'middle', fill: '#047857', 'font-family': 'JetBrains Mono, monospace', 'font-size': 13.5, 'font-weight': 700 }, '/wʊdʒə/ · /tem p/'),
        svgEl('text', { x: 366, y: 78, 'text-anchor': 'middle', fill: '#475569', 'font-family': 'Plus Jakarta Sans, sans-serif', 'font-size': 11, 'font-weight': 600 }, '/d+j -> dʒ/ · /t+j -> tʃ/ · /n+p -> m p/')
      );
      return svg;
    }

    if (kind === 'intrusion') {
      const bridges = [
        { x: 14, left: 'data', glide: '/r/', right: 'on', note: 'open /ə/ + V' },
        { x: 164, left: 'too', glide: '/w/', right: 'often', note: 'rounded /uː/ + V' },
        { x: 314, left: 'way', glide: '/j/', right: 'out', note: 'front /eɪ/ + V' }
      ];
      bridges.forEach((b) => {
        svg.append(
          svgEl('rect', { x: b.x, y: 18, width: 56, height: 30, rx: 7, fill: '#fffbeb', stroke: '#fcd34d', 'stroke-width': 1.4 }),
          svgEl('text', { x: b.x + 28, y: 38, 'text-anchor': 'middle', fill: '#78350f', 'font-family': 'EB Garamond, Georgia, serif', 'font-size': 15.5, 'font-weight': 700 }, b.left),
          svgEl('rect', { x: b.x + 76, y: 18, width: 56, height: 30, rx: 7, fill: '#f0f9ff', stroke: '#bae6fd', 'stroke-width': 1.4 }),
          svgEl('text', { x: b.x + 104, y: 38, 'text-anchor': 'middle', fill: '#0369a1', 'font-family': 'EB Garamond, Georgia, serif', 'font-size': 15.5, 'font-weight': 700 }, b.right),
          svgEl('path', { d: `M${b.x + 48} 49 Q${b.x + 66} 66 ${b.x + 84} 49`, fill: 'none', stroke: '#6d28d9', 'stroke-width': 2.2, 'stroke-linecap': 'round' }),
          svgEl('rect', { x: b.x + 51, y: 50, width: 30, height: 16, rx: 8, fill: '#f5f3ff', stroke: '#c4b5fd', 'stroke-width': 1.2 }),
          svgEl('text', { x: b.x + 66, y: 61.5, 'text-anchor': 'middle', fill: '#6d28d9', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 800 }, b.glide),
          svgEl('text', { x: b.x + 66, y: 82, 'text-anchor': 'middle', fill: '#475569', 'font-family': 'Plus Jakarta Sans, sans-serif', 'font-size': 10.5, 'font-weight': 600 }, b.note)
        );
      });
      return svg;
    }

    if (kind === 'catenation') {
      svg.append(
        svgEl('rect', { x: 18, y: 22, width: 92, height: 34, rx: 8, fill: '#fffbeb', stroke: '#fcd34d', 'stroke-width': 1.5 }),
        svgEl('text', { x: 54, y: 44, 'text-anchor': 'middle', fill: '#78350f', 'font-family': 'EB Garamond, Georgia, serif', 'font-size': 18, 'font-weight': 700 }, 'LOO'),
        svgEl('rect', { x: 78, y: 27, width: 24, height: 24, rx: 5, fill: '#0284c7' }),
        svgEl('text', { x: 90, y: 43.5, 'text-anchor': 'middle', fill: '#ffffff', 'font-family': 'JetBrains Mono, monospace', 'font-size': 13, 'font-weight': 800 }, 'k'),
        svgEl('rect', { x: 132, y: 22, width: 72, height: 34, rx: 8, fill: '#f0f9ff', stroke: '#bae6fd', 'stroke-width': 1.5 }),
        svgEl('text', { x: 168, y: 44, 'text-anchor': 'middle', fill: '#0369a1', 'font-family': 'EB Garamond, Georgia, serif', 'font-size': 18, 'font-weight': 700 }, 'at'),
        svgEl('path', { d: 'M92 56 Q124 76 154 56', fill: 'none', stroke: '#0284c7', 'stroke-width': 2.3, 'stroke-linecap': 'round' }),
        svgEl('polygon', { points: '150,53 159,54 154,62', fill: '#0284c7' }),
        svgEl('text', { x: 226, y: 44, fill: '#475569', 'font-family': 'JetBrains Mono, monospace', 'font-size': 14, 'font-weight': 800 }, '->'),
        svgEl('rect', { x: 254, y: 22, width: 186, height: 34, rx: 8, fill: '#ecfdf5', stroke: '#6ee7b7', 'stroke-width': 1.5 }),
        svgEl('text', { x: 347, y: 44, 'text-anchor': 'middle', fill: '#047857', 'font-family': 'JetBrains Mono, monospace', 'font-size': 14, 'font-weight': 700 }, 'LOO · kuh · t  /ˈlʊk ət/'),
        svgEl('text', { x: 230, y: 82, 'text-anchor': 'middle', fill: '#475569', 'font-family': 'Plus Jakarta Sans, sans-serif', 'font-size': 11, 'font-weight': 600 }, 'Final consonant hops onto the next vowel as its new syllable onset')
      );
      return svg;
    }

    // Default: weak_forms (stress-timing peaks over schwa /ə/ valleys)
    svg.append(
      svgEl('line', { x1: 20, y1: 64, x2: 440, y2: 64, stroke: '#cbd5e1', 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }),
      svgEl('path', {
        d: 'M24 62 Q58 62 84 60 Q114 58 136 22 Q158 58 198 60 Q238 62 264 20 Q290 58 338 60 Q374 62 406 24 Q426 52 438 60',
        fill: 'none',
        stroke: '#d97706',
        'stroke-width': 2.6,
        'stroke-linecap': 'round'
      }),
      svgEl('circle', { cx: 64, cy: 61, r: 5, fill: '#047857' }),
      svgEl('text', { x: 64, y: 80, 'text-anchor': 'middle', fill: '#047857', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10.5, 'font-weight': 700 }, 'As a /əz ə/'),
      svgEl('circle', { cx: 136, cy: 22, r: 6, fill: '#f59e0b', stroke: '#78350f', 'stroke-width': 1.5 }),
      svgEl('text', { x: 136, y: 12, 'text-anchor': 'middle', fill: '#78350f', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10.5, 'font-weight': 800 }, 'MAT-ter'),
      svgEl('circle', { cx: 200, cy: 60, r: 5, fill: '#047857' }),
      svgEl('text', { x: 200, y: 80, 'text-anchor': 'middle', fill: '#047857', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10.5, 'font-weight': 700 }, 'of /əv/'),
      svgEl('circle', { cx: 264, cy: 20, r: 6, fill: '#f59e0b', stroke: '#78350f', 'stroke-width': 1.5 }),
      svgEl('text', { x: 264, y: 11, 'text-anchor': 'middle', fill: '#78350f', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10.5, 'font-weight': 800 }, 'FACT'),
      svgEl('circle', { cx: 338, cy: 60, r: 5, fill: '#047857' }),
      svgEl('text', { x: 338, y: 80, 'text-anchor': 'middle', fill: '#047857', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10.5, 'font-weight': 700 }, 'to /tə/'),
      svgEl('circle', { cx: 406, cy: 24, r: 6, fill: '#f59e0b', stroke: '#78350f', 'stroke-width': 1.5 }),
      svgEl('text', { x: 406, y: 13, 'text-anchor': 'middle', fill: '#78350f', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10.5, 'font-weight': 800 }, 're-FORM')
    );
    return svg;
  }

  function initFieldGuideUI() {
    const nav = $('field-guide-nav');
    const list = $('field-guide-list');
    const entries = Array.isArray(D.FIELD_GUIDE) ? D.FIELD_GUIDE : [];
    if (!list) return;

    if (nav) nav.textContent = '';
    list.textContent = '';

    entries.forEach((fg) => {
      if (nav) {
        const navBtn = document.createElement('button');
        navBtn.type = 'button';
        navBtn.className = 'fg-nav-pill';
        navBtn.textContent = `${fg.code} · ${fg.name.split(' ')[0]}`;
        navBtn.addEventListener('click', () => {
          sfx('switch');
          const target = $(`fg-card-${fg.id}`);
          if (target && typeof target.scrollIntoView === 'function') {
            target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
          }
        });
        nav.appendChild(navBtn);
      }

      const card = document.createElement('article');
      card.id = `fg-card-${fg.id}`;
      card.className = `fg-card fg-tone-${fg.tone || 'linking'}`;

      const top = document.createElement('div');
      top.className = 'fg-card-top';
      const titleGroup = document.createElement('div');
      titleGroup.className = 'fg-title-group';
      const code = document.createElement('span');
      code.className = 'fg-code';
      code.textContent = fg.code;
      const heading = document.createElement('h3');
      heading.className = 'fg-name';
      heading.textContent = fg.name;
      titleGroup.append(code, heading);

      const badge = document.createElement('span');
      badge.className = 'fg-badge';
      badge.textContent = fg.badge;
      top.append(titleGroup, badge);

      const svgWrap = document.createElement('div');
      svgWrap.className = 'fg-svg-wrap';
      svgWrap.appendChild(buildFieldGuideSvg(fg.diagramKind));

      const rule = document.createElement('p');
      rule.className = 'fg-rule';
      rule.textContent = fg.rule;

      const exWrap = document.createElement('div');
      exWrap.className = 'fg-examples';
      (fg.examples || []).forEach((ex) => {
        const row = document.createElement('div');
        row.className = 'fg-example-row';

        const line = document.createElement('div');
        line.className = 'fg-ex-line';
        const wrt = document.createElement('span');
        wrt.className = 'fg-ex-written';
        wrt.textContent = `“${ex.written}”`;
        const arrow = document.createElement('span');
        arrow.className = 'fg-ex-arrow';
        arrow.textContent = '->';
        const spk = document.createElement('span');
        spk.className = 'fg-ex-spoken';
        spk.textContent = ex.spoken;
        line.append(wrt, arrow, spk);

        const ipa = document.createElement('code');
        ipa.className = 'fg-ex-ipa';
        ipa.textContent = ex.ipa;

        row.append(line, ipa);
        exWrap.appendChild(row);
      });

      const footer = document.createElement('div');
      footer.className = 'fg-card-footer';
      const exDrill = D.findById(fg.exampleClipId);
      if (exDrill) {
        const jumpBtn = document.createElement('button');
        jumpBtn.type = 'button';
        jumpBtn.className = 'fg-jump-btn';
        jumpBtn.dataset.jumpClip = exDrill.id;
        jumpBtn.textContent = `Practise Clip ${exDrill.num} (Act ${ROMAN_ACTS[exDrill.act - 1] || exDrill.act}) →`;
        jumpBtn.addEventListener('click', () => {
          sfx('switch');
          toggleFieldGuide(false);
          exitSpecialModes();
          const idx = D.allDrills.findIndex((item) => item.id === exDrill.id);
          if (idx >= 0) {
            state.currentIdx = idx;
            currentDrill = D.allDrills[idx];
            saveState();
            renderCurrentDrill();
          }
        });
        footer.appendChild(jumpBtn);
      }

      card.append(top, svgWrap, rule, exWrap, footer);
      list.appendChild(card);
    });
  }

  function isFieldGuideOpen() {
    const modal = $('field-guide-modal');
    return Boolean(modal && !modal.hidden);
  }

  function toggleFieldGuide(forceOpen) {
    const modal = $('field-guide-modal');
    const triggerBtn = $('field-guide-btn');
    if (!modal) return;
    const willOpen = typeof forceOpen === 'boolean' ? forceOpen : modal.hidden;
    if (willOpen === !modal.hidden) return;

    if (willOpen) {
      fieldGuideReturnFocus = document.activeElement;
      modal.hidden = false;
      if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'true');
      const closeBtn = $('btn-close-field-guide');
      if (closeBtn && !inSelfTest) {
        try { closeBtn.focus(); } catch (_) {}
      }
    } else {
      modal.hidden = true;
      if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'false');
      if (!inSelfTest && fieldGuideReturnFocus && document.contains(fieldGuideReturnFocus)) {
        try { fieldGuideReturnFocus.focus(); } catch (_) {}
      }
      fieldGuideReturnFocus = null;
    }
  }

  /* ---------------- PROSODY REPORT & RECAP MODAL ---------------- */
  let lastRecapWeakestItems = [];

  function computeProsodyFeatureReport(stepItems) {
    const featureOrder = ['weak_forms', 'linking', 'stress_timing', 'rapid_delivery', 'uk_irish_rapid'];
    const buckets = {};
    featureOrder.forEach((key) => {
      buckets[key] = { key, meta: D.FEATURE_META[key], total: 0, practiced: 0, sumPct: 0, passed: 0, items: [] };
    });

    (stepItems || []).forEach((st) => {
      const drill = st.drill || D.findById(st.id);
      if (!drill) return;
      const group = D.getFeatureGroupForDrill(drill);
      const b = buckets[group] || buckets.weak_forms;
      b.total += 1;
      if (st.pct > 0) {
        b.practiced += 1;
        b.sumPct += st.pct;
      }
      if (st.passed) b.passed += 1;
      b.items.push({ id: drill.id, drill, pct: st.pct, passed: st.passed });
    });

    const summaries = featureOrder.map((key) => {
      const b = buckets[key];
      const avg = b.practiced > 0 ? Math.round(b.sumPct / b.practiced) : 0;
      return { ...b, avg };
    });

    const practicedFeatures = summaries.filter((s) => s.practiced > 0);
    let strongest = null;
    let trickiest = null;
    if (practicedFeatures.length > 0) {
      const sorted = practicedFeatures.slice().sort((a, b) => b.avg - a.avg);
      strongest = sorted[0];
      trickiest = sorted[sorted.length - 1];
      if (practicedFeatures.length === 1) {
        const unpracticed = summaries.find((s) => s.practiced === 0);
        if (unpracticed) trickiest = unpracticed;
      }
    }

    // Select up to 5 weakest clips to drill next (prioritizing scored-below-85, then unpracticed)
    const allItems = (stepItems || [])
      .map((st) => ({ id: st.id, drill: st.drill || D.findById(st.id), pct: st.pct || 0, passed: Boolean(st.passed) }))
      .filter((x) => Boolean(x.drill));

    const scoredUnder85 = allItems.filter((x) => x.pct > 0 && x.pct < 85).sort((a, b) => a.pct - b.pct);
    const unpracticedItems = allItems.filter((x) => x.pct === 0);
    const remainingScored = allItems.filter((x) => x.pct >= 85).sort((a, b) => a.pct - b.pct);

    const weakestClips = [...scoredUnder85, ...unpracticedItems, ...remainingScored].slice(0, 5);
    return { summaries, strongest, trickiest, weakestClips };
  }

  function getRecapStats(mode) {
    if (mode === 'daily' && dailyData) {
      const steps = dailyData.steps.map((st, idx) => {
        const res = dailyResults[idx] || { pct: 0, passed: false };
        return {
          id: st.id,
          drill: st.drill,
          emoji: res.passed ? '🟩' : (res.pct > 0 ? '🟨' : '⬜'),
          cefr: st.cefr,
          sentence: st.drill.writtenText,
          note: `${res.pct}% match · ${st.drill.phoneticRespelling}`,
          pct: res.pct,
          passed: res.passed
        };
      });
      const avgPct = Math.round(steps.reduce((a, b) => a + b.pct, 0) / Math.max(1, steps.length));
      const cleanCount = steps.filter((s) => s.passed).length;
      return {
        mode: 'daily',
        seed: dailyData.seed,
        ids: dailyData.steps.map((s) => s.id),
        grid: steps.map((s) => s.emoji).join(''),
        avgPct,
        score: cleanCount,
        maxScore: steps.length,
        steps,
        prosody: computeProsodyFeatureReport(steps)
      };
    }

    if (mode === 'duel' && duelSpec) {
      const sec = currentDuelSeconds();
      const steps = duelSpec.steps.map((st, idx) => {
        const res = duelResults[idx] || { pct: 0, passed: false };
        return {
          id: st.id,
          drill: st.drill,
          emoji: res.passed ? '🟩' : (res.pct > 0 ? '🟨' : '⬜'),
          cefr: st.cefr,
          sentence: st.drill.writtenText,
          note: `${res.pct}% match · ${st.drill.phoneticRespelling}`,
          pct: res.pct,
          passed: res.passed
        };
      });
      const avgPct = Math.round(steps.reduce((a, b) => a + b.pct, 0) / Math.max(1, steps.length));
      const cleanCount = steps.filter((s) => s.passed).length;
      let verdict = null;
      if (duelSpec.avgPct > 0 || duelSpec.sec > 0) {
        const won = duelSpec.sec > 0
          ? (avgPct > duelSpec.avgPct || (avgPct === duelSpec.avgPct && sec <= duelSpec.sec))
          : (avgPct >= duelSpec.avgPct);
        const timePart = duelSpec.sec > 0 ? ` in ${formatClock(duelSpec.sec)}` : '';
        verdict = {
          kind: won ? 'win' : 'loss',
          text: won
            ? `🏆 You beat ${duelSpec.by || 'the challenger'} (${avgPct}% vs ${duelSpec.avgPct}%)!`
            : `Target was ${duelSpec.avgPct}%${timePart}: run again or copy a counter-duel!`
        };
      }
      return {
        mode: 'duel',
        ids: duelSpec.ids,
        avgPct,
        sec,
        score: cleanCount,
        maxScore: steps.length,
        verdict,
        steps,
        prosody: computeProsodyFeatureReport(steps)
      };
    }

    if (mode === 'weakest' && weakestSteps.length) {
      const steps = weakestSteps.map((st, idx) => {
        const res = weakestResults[idx] || { pct: 0, passed: false };
        const diff = res.pct - (st.prevPct || 0);
        const diffTag = st.prevPct > 0 ? ` (${diff >= 0 ? '+' : ''}${diff}% vs prior)` : '';
        return {
          id: st.id,
          drill: st.drill,
          emoji: res.passed ? '🟩' : (res.pct > 0 ? '🟨' : '⬜'),
          cefr: st.drill.cefr,
          sentence: st.drill.writtenText,
          note: `${res.pct}% match${diffTag} · ${st.drill.phoneticRespelling}`,
          pct: res.pct,
          passed: res.passed
        };
      });
      const avgPct = Math.round(steps.reduce((a, b) => a + b.pct, 0) / Math.max(1, steps.length));
      const cleanCount = steps.filter((s) => s.passed).length;
      return {
        mode: 'weakest',
        ids: weakestSteps.map((s) => s.id),
        avgPct,
        score: cleanCount,
        maxScore: steps.length,
        steps,
        prosody: computeProsodyFeatureReport(steps)
      };
    }

    const steps = D.allDrills.map((d) => {
      const sess = sessionHistory.get(d.id);
      const best = Math.max(state.bestScores[d.id] || 0, sess ? sess.pct : 0);
      const passed = best >= 75;
      return {
        id: d.id,
        drill: d,
        emoji: passed ? '🟩' : (best > 0 ? '🟨' : '⬜'),
        cefr: d.cefr,
        sentence: d.writtenText,
        note: best > 0 ? `Best: ${best}% · ${d.phoneticRespelling}` : `Not practised yet · ${d.phoneticRespelling}`,
        pct: best,
        passed
      };
    });
    const practiced = steps.filter((s) => s.pct > 0);
    const avgPct = practiced.length
      ? Math.round(practiced.reduce((a, b) => a + b.pct, 0) / practiced.length)
      : 0;
    const cleanCount = steps.filter((s) => s.passed).length;
    return {
      mode: mode === 'session' ? 'session' : 'campaign',
      avgPct,
      practicedCount: practiced.length,
      score: cleanCount,
      maxScore: steps.length,
      steps,
      prosody: computeProsodyFeatureReport(steps)
    };
  }

  function renderProsodyReportSections(prosody) {
    const insightsEl = $('recap-prosody-insights');
    const barsEl = $('recap-feature-bars');
    const replayBtn = $('btn-replay-weakest');
    lastRecapWeakestItems = (prosody && prosody.weakestClips) ? prosody.weakestClips : [];

    if (insightsEl) {
      insightsEl.textContent = '';
      if (prosody && (prosody.strongest || prosody.trickiest)) {
        insightsEl.classList.remove('hidden');

        if (prosody.strongest) {
          const card = document.createElement('div');
          card.className = 'insight-card is-strongest';
          const k = document.createElement('span');
          k.className = 'insight-kicker';
          k.textContent = 'Strongest Feature';
          const t = document.createElement('span');
          t.className = 'insight-title';
          t.textContent = `${prosody.strongest.meta.shortLabel} · ${prosody.strongest.avg}% avg`;
          const n = document.createElement('p');
          n.className = 'insight-note';
          n.textContent = `${prosody.strongest.passed}/${prosody.strongest.practiced} clips nailed with crisp contrast between stressed beats and weak valleys.`;
          card.append(k, t, n);
          insightsEl.appendChild(card);
        }

        if (prosody.trickiest) {
          const card = document.createElement('div');
          card.className = 'insight-card is-trickiest';
          const k = document.createElement('span');
          k.className = 'insight-kicker';
          k.textContent = 'Trickiest Feature';
          const t = document.createElement('span');
          t.className = 'insight-title';
          t.textContent = prosody.trickiest.practiced > 0
            ? `${prosody.trickiest.meta.shortLabel} · ${prosody.trickiest.avg}% avg`
            : `${prosody.trickiest.meta.shortLabel} · Next to Practise`;
          const n = document.createElement('p');
          n.className = 'insight-note';
          n.textContent = prosody.trickiest.meta.tip;
          card.append(k, t, n);
          insightsEl.appendChild(card);
        }
      } else {
        insightsEl.classList.add('hidden');
      }
    }

    if (barsEl) {
      barsEl.textContent = '';
      if (prosody && Array.isArray(prosody.summaries) && prosody.summaries.length) {
        barsEl.classList.remove('hidden');
        prosody.summaries.forEach((feat) => {
          const row = document.createElement('div');
          row.className = 'feature-bar-row';

          const head = document.createElement('div');
          head.className = 'feature-bar-head';
          const lbl = document.createElement('span');
          lbl.textContent = feat.meta.label;
          const sc = document.createElement('span');
          sc.className = 'feature-bar-score';
          sc.textContent = feat.practiced > 0
            ? `${feat.avg}% avg (${feat.practiced}/${feat.total} clips)`
            : `Not tried yet (0/${feat.total})`;
          head.append(lbl, sc);

          const track = document.createElement('div');
          track.className = 'feature-bar-track';
          const fill = document.createElement('div');
          fill.className = 'feature-bar-fill ' + (
            feat.avg >= 82 ? 'is-strong' : (feat.avg >= 65 ? 'is-mid' : (feat.practiced > 0 ? 'is-weak' : ''))
          );
          fill.style.width = `${Math.max(feat.practiced > 0 ? 8 : 0, Math.min(100, feat.avg))}%`;
          track.appendChild(fill);

          row.append(head, track);
          barsEl.appendChild(row);
        });
      } else {
        barsEl.classList.add('hidden');
      }
    }

    if (replayBtn) {
      if (lastRecapWeakestItems.length > 0) {
        replayBtn.classList.remove('hidden');
        replayBtn.textContent = `🎯 Replay ${lastRecapWeakestItems.length} Weakest Clip${lastRecapWeakestItems.length === 1 ? '' : 's'}`;
      } else {
        replayBtn.classList.add('hidden');
      }
    }
  }

  function openRecapModal(mode) {
    const modal = $('recap-modal');
    if (!modal) return;
    recapReturnFocus = document.activeElement;
    activeRecapMode = mode;
    const stats = getRecapStats(mode);

    const heading = $('recap-heading');
    const summary = $('recap-summary');
    const verdictEl = $('recap-verdict');
    const listEl = $('recap-step-list');
    const copyDailyBtn = $('btn-copy-daily');
    const copyDuelBtn = $('btn-copy-duel');

    if (verdictEl) {
      verdictEl.classList.add('hidden');
      verdictEl.classList.remove('verdict-win', 'verdict-loss');
    }
    if (listEl) listEl.textContent = '';

    if (mode === 'daily') {
      if (!inSelfTest && state.lastDailyDate !== stats.seed) {
        state.dailyStreak += 1;
        state.lastDailyDate = stats.seed;
        state.lastDailyGrid = stats.grid;
        saveState();
      }
      if (heading) heading.textContent = '🎲 Daily 5 Prosody Report';
      if (summary) summary.textContent = `${stats.grid} · ${stats.score}/${stats.maxScore} Strong Contrast · Avg ${stats.avgPct}%`;
      if (copyDailyBtn) copyDailyBtn.classList.remove('hidden');
      if (copyDuelBtn) copyDuelBtn.classList.remove('hidden');
    } else if (mode === 'duel') {
      if (heading) heading.textContent = '⚔️ Rhythm Duel Prosody Report';
      if (summary) summary.textContent = `Average Match: ${stats.avgPct}% (${stats.score}/${stats.maxScore} Clean) in ${formatClock(stats.sec)}`;
      if (verdictEl && stats.verdict) {
        verdictEl.classList.remove('hidden');
        verdictEl.classList.add(stats.verdict.kind === 'win' ? 'verdict-win' : 'verdict-loss');
        verdictEl.textContent = stats.verdict.text;
      }
      if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
      if (copyDuelBtn) copyDuelBtn.classList.remove('hidden');
    } else if (mode === 'weakest') {
      if (heading) heading.textContent = '🎯 Weakest-Clips Focus Complete!';
      if (summary) summary.textContent = `${stats.score}/${stats.maxScore} Clean Passes · Average Match: ${stats.avgPct}%`;
      if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
      if (copyDuelBtn) copyDuelBtn.classList.add('hidden');
    } else if (mode === 'session') {
      if (heading) heading.textContent = '📊 Your Connected Speech Prosody Report';
      if (summary) {
        summary.textContent = stats.practicedCount > 0
          ? `${stats.score}/${stats.maxScore} Clips Mastered · ${stats.practicedCount} Practised · Average Match: ${stats.avgPct}%`
          : 'Shadow or tap rhythm on any clip to populate your live Weak Forms, Linking, and Stress Timing profile.';
      }
      if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
      if (copyDuelBtn) copyDuelBtn.classList.add('hidden');
    } else {
      if (heading) heading.textContent = `🏆 All ${D.allDrills.length} Connected Speech Clips Complete!`;
      if (summary) summary.textContent = `${stats.score}/${stats.maxScore} Clips Mastered · Average Match: ${stats.avgPct}%`;
      if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
      if (copyDuelBtn) copyDuelBtn.classList.add('hidden');
    }

    renderProsodyReportSections(stats.prosody);

    // Update persisted run best + log study habit day + render Personal Best Record Strip & Mastery Seal
    if ((mode === 'daily' || mode === 'duel' || mode === 'weakest' || mode === 'campaign') && stats.avgPct > 0) {
      updatePersonalBestFromRun(stats.avgPct);
    }
    if (mode === 'daily' || mode === 'duel' || mode === 'weakest' || mode === 'campaign' || (mode === 'session' && stats.practicedCount > 0)) {
      recordStudyDay(mode === 'daily' && stats.seed ? stats.seed : undefined);
    }

    const pbStrip = $('recap-personal-best');
    if (pbStrip) {
      pbStrip.textContent = '';
      const kicker = document.createElement('span');
      kicker.className = 'pr-kicker';
      kicker.textContent = 'Personal Best Record';

      const items = document.createElement('div');
      items.className = 'pr-items';

      const accChip = document.createElement('span');
      accChip.className = `pr-chip${sessionNewBest.accuracy ? ' is-new-record' : ''}`;
      accChip.textContent = `Best Clip: ${personalBest.bestAccuracy || 0}%${sessionNewBest.accuracy ? ' · NEW' : ''}`;

      const streakChip = document.createElement('span');
      streakChip.className = `pr-chip${sessionNewBest.streak ? ' is-new-record' : ''}`;
      streakChip.textContent = `Best Streak: 🔥 ${personalBest.bestStreak || 0}${sessionNewBest.streak ? ' · NEW' : ''}`;

      const actsDots = document.createElement('span');
      actsDots.className = 'pr-acts-dots';
      actsDots.setAttribute('aria-label', `${personalBest.completedActs.length} of ${D.acts.length} Acts cleared`);
      D.acts.forEach((a) => {
        const dot = document.createElement('span');
        const cleared = personalBest.completedActs.includes(a.act);
        dot.className = `pr-act-badge${cleared ? ' is-cleared' : ''}`;
        dot.textContent = ROMAN_ACTS[a.act - 1] || String(a.act);
        dot.title = `${a.title}: ${cleared ? 'Cleared cleanly' : 'In progress'}`;
        actsDots.appendChild(dot);
      });

      items.append(accChip, streakChip, actsDots);
      pbStrip.append(kicker, items);
    }

    const recapSeal = $('recap-mastery-seal');
    const cleanRun = (mode === 'daily' || mode === 'duel' || mode === 'weakest') && stats.maxScore > 0 && stats.score === stats.maxScore;
    const hasClearedAct = (mode === 'session' || mode === 'campaign') && personalBest.completedActs.length > 0;
    if (cleanRun) {
      renderMasterySeal(
        recapSeal,
        $('recap-mastery-eyebrow'),
        $('recap-mastery-title'),
        {
          show: true,
          eyebrow: `${stats.score}/${stats.maxScore} CLEAN CONTRAST · ${stats.avgPct}% AVG`,
          title: 'STUDIO MASTER · BBC BROADCAST READY'
        }
      );
    } else if (hasClearedAct) {
      const romanList = personalBest.completedActs.map((a) => ROMAN_ACTS[a - 1] || a).join(', ');
      renderMasterySeal(
        recapSeal,
        $('recap-mastery-eyebrow'),
        $('recap-mastery-title'),
        {
          show: true,
          eyebrow: personalBest.completedActs.length === D.acts.length
            ? `ALL ${D.acts.length} ACTS CLEARED · C2 COMPLETE`
            : `ACT${personalBest.completedActs.length > 1 ? 'S' : ''} ${romanList} CLEARED`,
          title: 'STUDIO MASTER · BBC BROADCAST READY'
        }
      );
    } else {
      renderMasterySeal(recapSeal, null, null, { show: false });
    }

    if (listEl) {
      const displaySteps = mode === 'session'
        ? stats.steps.slice().sort((a, b) => (b.pct > 0 ? 1 : 0) - (a.pct > 0 ? 1 : 0) || a.pct - b.pct)
        : stats.steps;
      displaySteps.forEach((st) => {
        const row = document.createElement('div');
        row.className = 'recap-step-row';
        const badge = document.createElement('span');
        badge.className = 'recap-step-badge';
        badge.textContent = `${st.emoji} ${st.cefr}`;
        const body = document.createElement('div');
        body.className = 'recap-step-body';
        const sent = document.createElement('span');
        sent.className = 'recap-step-sentence';
        sent.textContent = st.sentence;
        const note = document.createElement('span');
        note.className = 'recap-step-note';
        note.textContent = st.note;
        body.append(sent, note);
        row.append(badge, body);
        listEl.appendChild(row);
      });
    }

    modal.classList.add('open');
  }

  function closeRecapModal(restoreCampaign) {
    const modal = $('recap-modal');
    if (!modal) return;
    const closedMode = activeRecapMode;
    modal.classList.remove('open');
    activeRecapMode = null;
    if (restoreCampaign && (closedMode === 'daily' || closedMode === 'duel' || closedMode === 'weakest')) {
      exitSpecialModes();
      currentDrill = D.allDrills[state.currentIdx] || D.allDrills[0];
      renderCurrentDrill();
    }
    if (recapReturnFocus && document.contains(recapReturnFocus)) {
      try { recapReturnFocus.focus(); } catch (_) {}
    }
  }

  /* ---------------- URL ROUTING ---------------- */
  function applyUrlRoute() {
    const params = new URLSearchParams(location.search);
    if (params.get('selftest') === '1') return false;
    const duelRaw = params.get('duel');
    if (duelRaw !== null) {
      const spec = D.decodeDuel(duelRaw);
      if (spec && startDuelMode(spec)) return true;
    }
    if ((params.get('mode') || '').toLowerCase() === 'daily' || params.get('daily') === '1') {
      startDailyMode();
      return true;
    }
    const clipRaw = params.get('clip');
    if (clipRaw) {
      const idx = D.allDrills.findIndex((d) => d.id.toLowerCase() === clipRaw.trim().toLowerCase());
      if (idx >= 0) {
        state.currentIdx = idx;
        currentDrill = D.allDrills[idx];
        renderCurrentDrill();
        return true;
      }
    }
    if (params.has('act')) {
      const actNum = parseInt(params.get('act'), 10);
      if (actNum >= 1 && actNum <= D.acts.length) {
        jumpToAct(actNum);
        return true;
      }
    }
    return false;
  }

  /* ---------------- ?selftest=1 ---------------- */
  async function runSelfTest() {
    const checks = [];
    let pass = true;
    const record = (name, ok, detail) => {
      checks.push({ name, pass: Boolean(ok), detail: String(detail || '') });
      if (!ok) pass = false;
    };

    let savedRawStorage = null;
    let savedBestStorage = null;
    let savedStudyDaysStorage = null;
    try { savedRawStorage = localStorage.getItem(STORAGE_KEY); } catch (_) {}
    try { savedBestStorage = localStorage.getItem(BEST_STORAGE_KEY); } catch (_) {}
    try { savedStudyDaysStorage = localStorage.getItem(STUDY_DAYS_KEY); } catch (_) {}
    const savedStateJson = JSON.stringify(state);
    const savedBestJson = JSON.stringify(personalBest);
    const savedSessionEntries = Array.from(sessionHistory.entries());
    sessionHistory.clear();
    inSelfTest = true;
    exitSpecialModes();

    try {
      const dataRes = D.dataTests();
      record('dataTests', dataRes.pass, dataRes.lines.join(' | '));

      // Verify all audio buffers decode + STFT spectrogram + RMS envelope
      let decodedOk = 0;
      const decodeErrors = [];
      for (let i = 0; i < D.allDrills.length; i++) {
        const d = D.allDrills[i];
        const a = await ensureDrillAnalysis(d);
        const envMax = a && a.envelope ? Math.max(...a.envelope) : 0;
        const envMin = a && a.envelope ? Math.min(...a.envelope) : 1;
        const hasBuf = Boolean(a && a.buffer && a.buffer.duration > 0.5);
        const hasSpec = Boolean(a && a.spectrogram && a.spectrogram.cols === SPEC_COLS && a.spectrogram.bands === SPEC_BANDS);
        const hasEnv = Boolean(a && a.envelope && a.envelope.length === ENVELOPE_BUCKETS && envMax > envMin);
        if (hasBuf && hasSpec && hasEnv) {
          decodedOk++;
        } else {
          decodeErrors.push(`${d.id}(buf:${hasBuf},spec:${hasSpec},env:${hasEnv})`);
        }
      }
      record(
        'audioDecodeAndSpectrogram',
        decodedOk === D.allDrills.length,
        `${decodedOk}/${D.allDrills.length} decoded with ${SPEC_COLS}x${SPEC_BANDS} STFT (${window.location.protocol})${decodeErrors.length ? ' err=' + decodeErrors.join(',') : ''}`
      );

      // Verify Act jumping (1..6) walks 6 sequential clips per Act
      let actJumpOk = true;
      const actSummary = [];
      for (let aNum = 1; aNum <= D.acts.length; aNum++) {
        jumpToAct(aNum);
        const seenInAct = [];
        for (let step = 0; step < 6; step++) {
          if (!currentDrill || currentDrill.act !== aNum) actJumpOk = false;
          else seenInAct.push(currentDrill.id);
          if (step < 5) nextClip();
        }
        if (new Set(seenInAct).size !== 6) actJumpOk = false;
        actSummary.push(`A${aNum}:${seenInAct[0]}..${seenInAct[seenInAct.length - 1]}`);
      }
      record('actJumpNavigation', actJumpOk, actSummary.join(' '));

      // Verify drill rendering, speed toggle, blueprint toggle, simulation + scoring
      state.currentIdx = 0;
      currentDrill = D.allDrills[0];
      await renderCurrentDrill();

      const speedBtn08 = document.querySelector('.speed-btn[data-speed="0.8"]');
      if (speedBtn08) speedBtn08.click();
      const cs1Analysis = analysisCache.get('cs1');
      const cs25Analysis = analysisCache.get('cs25');
      const cs31Analysis = analysisCache.get('cs31');
      const beatNodeCount = document.querySelectorAll('#beat-pulse-nodes .beat-node').length;
      const stressNodeCount = document.querySelectorAll('#beat-pulse-nodes .beat-node.is-stress').length;
      const weakNodeCount = document.querySelectorAll('#beat-pulse-nodes .beat-node.is-weak').length;
      syncBeatPulseStrip(0.24);
      const pulsingCount = document.querySelectorAll('#beat-pulse-nodes .beat-node.is-pulsing').length;
      syncBeatPulseStrip(0);
      const speedAndBeatOk = Boolean(
        Math.abs(playbackSpeed - 0.8) < 0.01 &&
        cs1Analysis && cs1Analysis.buffer &&
        cs25Analysis && cs25Analysis.buffer && cs25Analysis.isSynth &&
        cs31Analysis && cs31Analysis.buffer && cs31Analysis.isSynth &&
        beatNodeCount >= 2 && stressNodeCount >= 1 && weakNodeCount >= 1 && pulsingCount === 1
      );
      record('speedToggle', speedAndBeatOk, `playbackSpeed=${playbackSpeed} mp3Media=${Boolean(cs1Analysis && cs1Analysis.mediaUrl)} act5Synth=${Boolean(cs25Analysis && cs25Analysis.mediaUrl)} act6Synth=${Boolean(cs31Analysis && cs31Analysis.mediaUrl)} beats=${stressNodeCount}S+${weakNodeCount}W`);
      const speedBtn10 = document.querySelector('.speed-btn[data-speed="1.0"]');
      if (speedBtn10) speedBtn10.click();

      toggleBlueprint(true);
      const bpOpen = !$('blueprint-panel').classList.contains('hidden') && $('bp-ipa').textContent.length > 0;
      record('phoneticBlueprintToggle', bpOpen, `ipa=${$('bp-ipa').textContent}`);
      toggleBlueprint(false);

      simulateC1Shadowing();
      const simOk = Boolean(
        lastScoreResult &&
        lastScoreResult.overallPct >= 75 &&
        !$('score-card').classList.contains('hidden') &&
        !$('btn-replay-mine').disabled &&
        !$('btn-compare').disabled
      );
      record(
        'simulatedShadowingAndScoring',
        simOk,
        `match=${lastScoreResult ? lastScoreResult.overallPct : 0}% contrast=${lastScoreResult ? lastScoreResult.contrast.toFixed(2) : 0}`
      );

      // Verify quiet-room tap rhythm pads across all 24 drills + single +1 streak per full take
      state.streak = 0;
      let tapAllOk = true;
      const tapScores = [];
      const tapFails = [];
      for (let i = 0; i < D.allDrills.length; i++) {
        state.currentIdx = i;
        currentDrill = D.allDrills[i];
        await renderCurrentDrill();
        const prevStreak = state.streak;
        const pads = Array.from(document.querySelectorAll('#rhythm-pads .rhythm-pad'));
        pads.forEach((p) => p.click());
        const okDrill = Boolean(
          pads.length >= 3 &&
          hasStudentTrace &&
          !$('score-card').classList.contains('hidden') &&
          lastScoreResult &&
          lastScoreResult.passed === true &&
          lastScoreResult.overallPct >= 75 &&
          state.streak === prevStreak + 1
        );
        if (!okDrill) {
          tapAllOk = false;
          tapFails.push(`${currentDrill.id}:${lastScoreResult ? lastScoreResult.overallPct : 0}%/s=${state.streak}`);
        }
        tapScores.push(`${currentDrill.id}:${lastScoreResult ? lastScoreResult.overallPct : 0}%`);
      }
      // Verify partial pad taps (only first 2 pads on last drill) stay < 75%
      resetStudentTraceOnly();
      const partialPads = Array.from(document.querySelectorAll('#rhythm-pads .rhythm-pad')).slice(0, 2);
      partialPads.forEach((p) => p.click());
      const partialRes = scoreStudentTrace(currentDrill, studentEnvelope);
      const partialRejected = !partialRes.passed && partialRes.overallPct < 75;
      if (!partialRejected) tapAllOk = false;
      record(
        'tapRhythmPads',
        tapAllOk && state.streak === D.allDrills.length,
        `${D.allDrills.length}/${D.allDrills.length} passed (${tapScores[0]}..${tapScores[tapScores.length - 1]}) streak=${state.streak} partial2=${partialRes.overallPct}%${tapFails.length ? ' fail=' + tapFails.join(',') : ''}`
      );

      // Verify Daily 5 + Share Result Card format (zero em-dashes, ?daily=1, squares)
      startDailyMode();
      const dailySharePreview = buildShareResultText('daily');
      const dailyShareOk = dailySharePreview.includes('?daily=1') &&
        /[🟩🟨🟥]/.test(dailySharePreview) &&
        !dailySharePreview.includes(String.fromCharCode(8212));
      record('daily5Mode', dailyActive && dailyData && dailyData.steps.length === 5 && dailyShareOk, `seed=${dailyData ? dailyData.seed : ''} shareCard=${dailyShareOk}`);

      // Verify Duel mode + recap modal + Prosody Report + Copy Study Notes + Replay Weakest Clips (including Act V & VI clips)
      const emChar = String.fromCharCode(8212);
      const tok = D.encodeDuel({ ids: ['cs1', 'cs13', 'cs19', 'cs25', 'cs36'], avgPct: 86, sec: 40, by: 'Challenger' });
      const spec = D.decodeDuel(tok);
      startDuelMode(spec);
      simulateC1Shadowing();
      const duelOk = duelActive && !$('duel-target-banner').classList.contains('hidden') && $('duel-target-banner').textContent.includes('Challenger');
      openRecapModal('duel');
      const copyNotesBtn = $('btn-copy-speech-notes');
      const duelNotesText = buildStudyNotesText('duel');
      const cleanSessionNotes = buildStudyNotesText('session');
      if (copyNotesBtn) copyNotesBtn.click();
      await new Promise((r) => setTimeout(r, 40));
      const notesToastOk = Boolean($('copy-study-toast') && $('copy-study-toast').textContent.includes('Copied!'));
      const notesValid = Boolean(
        copyNotesBtn &&
        !copyNotesBtn.classList.contains('hidden') &&
        duelNotesText.includes('Mode / Act:') &&
        duelNotesText.includes('Prosody Score:') &&
        duelNotesText.includes('Personal Best:') &&
        duelNotesText.includes('Missed or Tricky Clips') &&
        duelNotesText.includes('British Stress-Timing:') &&
        duelNotesText.includes('IPA Transcription:') &&
        duelNotesText.includes('Connected-Speech Mechanism:') &&
        !duelNotesText.includes(emChar) &&
        cleanSessionNotes.includes('Clean Sweep!') &&
        !cleanSessionNotes.includes(emChar) &&
        notesToastOk
      );
      const recapOk = $('recap-modal').classList.contains('open') &&
        !$('btn-copy-duel').classList.contains('hidden') &&
        !$('recap-feature-bars').classList.contains('hidden') &&
        !$('btn-replay-weakest').classList.contains('hidden') &&
        notesValid;
      const weakestStarted = startWeakestDrill(lastRecapWeakestItems);
      closeRecapModal(false);
      record('duelModeAndProsodyReport', duelOk && recapOk && weakestStarted && weakestActive, `banner="${$('duel-target-banner').textContent}" weakest=${weakestSteps.length} studyNotes=${duelNotesText.length}ch zeroEmDash=${!duelNotesText.includes(emChar)}`);

      // Verify British Connected Speech Field Guide Drawer + Copy Field Guide Summary + Personal Best & Mastery Seal
      toggleFieldGuide(true);
      const fgCards = document.querySelectorAll('#field-guide-list .fg-card').length;
      const fgSvgs = document.querySelectorAll('#field-guide-list .fg-diagram-svg').length;
      const fgCopyBtn = $('btn-copy-field-guide');
      const fgSummaryText = buildFieldGuideSummaryText();
      if (fgCopyBtn) fgCopyBtn.click();
      await new Promise((r) => setTimeout(r, 40));
      const fgToastOk = Boolean($('copy-study-toast') && $('copy-study-toast').textContent.includes('Copied!'));
      const fgSummaryOk = Boolean(
        fgCopyBtn &&
        fgSummaryText.includes('British Connected Speech Field Guide Summary') &&
        fgSummaryText.includes('Personal Best:') &&
        fgSummaryText.includes('Elision') &&
        fgSummaryText.includes('Assimilation') &&
        fgSummaryText.includes('Intrusion') &&
        fgSummaryText.includes('Catenation') &&
        fgSummaryText.includes('Schwa Weak Forms') &&
        fgSummaryText.includes('IPA:') &&
        !fgSummaryText.includes(emChar) &&
        fgToastOk
      );
      const fgOpenOk = isFieldGuideOpen() && fgCards === 5 && fgSvgs === 5 && fgSummaryOk;
      toggleFieldGuide(false);
      const fgClosedOk = !isFieldGuideOpen();
      const bestOk = personalBest.bestAccuracy >= 75 && personalBest.completedActs.includes(5) && personalBest.completedActs.includes(6) && Boolean($('hud-best-badge') && $('hud-best-badge').textContent.includes('%'));
      record('fieldGuideAndPersonalBest', fgOpenOk && fgClosedOk && bestOk, `fgCards=${fgCards} fgSvgs=${fgSvgs} fgCopy=${fgSummaryText.length}ch bestAcc=${personalBest.bestAccuracy}% acts=[${personalBest.completedActs.join(',')}]`);

      // Verify Retina DPR canvas & phonetic cues rendering
      resizeStudioCanvases();
      const refC = $('cs-ref-canvas');
      const cueCount = document.querySelectorAll('#active-cues-bar .cue-chip').length;
      record('retinaCanvasAndCues', Boolean(refC && refC.width >= canvasLogicalW && cueCount >= 1), `canvas=${refC ? refC.width + 'x' + refC.height : 'none'} dpr=${canvasDpr} cues=${cueCount}`);

      // Verify WL / Clean screenshare guard
      syncCleanModeUI(true);
      const wlOk = $('belfast-desk-strip').classList.contains('hidden');
      syncCleanModeUI(false);
      record('whiteLabelGuard', wlOk, 'belfast-desk-strip hidden under wl=1');
    } catch (err) {
      record('runtimeException', false, err.message);
    }

    // Restore clean initial state without modifying real localStorage
    exitSpecialModes();
    toggleFieldGuide(false);
    clearTimeout(copyToastTimer);
    if ($('copy-study-toast')) {
      $('copy-study-toast').classList.remove('is-visible');
      $('copy-study-toast').textContent = '';
    }
    ['btn-copy-speech-notes', 'btn-share-result', 'btn-copy-daily', 'btn-copy-field-guide'].forEach((btnId) => {
      const b = $(btnId);
      if (b) {
        if (b._copyTimer) clearTimeout(b._copyTimer);
        if (b.dataset.origLabel) b.textContent = b.dataset.origLabel;
        b.classList.remove('is-copied');
      }
    });
    inSelfTest = false;
    state = ensureState(JSON.parse(savedStateJson));
    personalBest = ensurePersonalBest(JSON.parse(savedBestJson));
    sessionHistory.clear();
    savedSessionEntries.forEach(([k, v]) => sessionHistory.set(k, v));
    sessionNewBest = { accuracy: false, streak: false };
    try {
      if (savedRawStorage === null) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, savedRawStorage);
      if (savedBestStorage === null) localStorage.removeItem(BEST_STORAGE_KEY);
      else localStorage.setItem(BEST_STORAGE_KEY, savedBestStorage);
      if (savedStudyDaysStorage === null) localStorage.removeItem(STUDY_DAYS_KEY);
      else localStorage.setItem(STUDY_DAYS_KEY, savedStudyDaysStorage);
    } catch (_) {}
    syncCleanModeUI();
    syncPersonalBestUI();
    currentDrill = D.allDrills[state.currentIdx] || D.allDrills[0];
    await renderCurrentDrill();

    window.__SELFTEST_RESULT__ = { pass, checks };

    const existing = $('selftest-banner');
    if (existing) existing.remove();
    const banner = document.createElement('pre');
    banner.id = 'selftest-banner';
    banner.dataset.pass = pass ? 'true' : 'false';
    banner.textContent = [
      `CONNECTED SPEECH LAB SELFTEST: ${pass ? 'PASS' : 'FAIL'}`,
      ...checks.map((c) => `${c.pass ? 'PASS' : 'FAIL'} [${c.name}] ${c.detail}`)
    ].join('\n');
    banner.style.cssText = `white-space:pre-wrap;background:#0f172a;color:${pass ? '#34d399' : '#fca5a5'};border:2px solid ${pass ? '#10b981' : '#ef4444'};padding:14px;border-radius:10px;font-family:monospace;font-size:12px;margin:16px auto;max-width:920px;`;
    document.body.appendChild(banner);
  }

  function isTypingTarget(el) {
    if (!el) return false;
    const tag = (el.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(el.isContentEditable);
  }

  /* ---------------- BOOT & EVENT WIRING ---------------- */
  document.addEventListener('DOMContentLoaded', async () => {
    loadState();
    loadPersonalBest();
    loadSfxPreference();
    syncSoundToggleUI();
    syncCleanModeUI();
    syncQuietModeUI();
    syncPersonalBestUI();
    initFieldGuideUI();

    resizeStudioCanvases();
    const canvasStackEl = $('canvas-stack') || document.querySelector('.canvas-stack');
    if (typeof ResizeObserver !== 'undefined' && canvasStackEl) {
      try {
        new ResizeObserver(() => resizeStudioCanvases()).observe(canvasStackEl);
      } catch (_) {}
    }
    window.addEventListener('resize', resizeStudioCanvases);

    try {
      new MutationObserver(() => syncCleanModeUI()).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    } catch (_) {}
    window.addEventListener('storage', (e) => {
      if (e.key === CLEAN_KEY) syncCleanModeUI();
    });

    initDuelForgeUI();

    if ($('player-name-input')) {
      $('player-name-input').value = state.playerName || '';
      $('player-name-input').addEventListener('input', () => {
        state.playerName = $('player-name-input').value.replace(/[^A-Za-z0-9 _.-]/g, '').trim().slice(0, 18);
        saveState();
      });
    }

    if ($('audio-toggle')) {
      $('audio-toggle').addEventListener('click', toggleStudioSound);
    }

    if ($('prosody-report-btn')) {
      $('prosody-report-btn').addEventListener('click', () => {
        sfx('switch');
        openRecapModal('session');
      });
    }

    if ($('hud-best-badge')) {
      $('hud-best-badge').addEventListener('click', () => {
        sfx('switch');
        openRecapModal('session');
      });
    }

    if ($('field-guide-btn')) {
      $('field-guide-btn').addEventListener('click', () => {
        sfx('switch');
        toggleFieldGuide();
      });
    }

    if ($('btn-close-field-guide')) {
      $('btn-close-field-guide').addEventListener('click', () => {
        sfx('switch');
        toggleFieldGuide(false);
      });
    }

    if ($('btn-done-field-guide')) {
      $('btn-done-field-guide').addEventListener('click', () => {
        sfx('switch');
        toggleFieldGuide(false);
      });
    }

    if ($('btn-copy-field-guide')) {
      $('btn-copy-field-guide').addEventListener('click', () => copyFieldGuideSummary('btn-copy-field-guide'));
    }

    if ($('field-guide-modal')) {
      $('field-guide-modal').addEventListener('click', (e) => {
        if (e.target === $('field-guide-modal')) {
          sfx('switch');
          toggleFieldGuide(false);
        }
      });
    }

    if ($('daily-seed-btn')) $('daily-seed-btn').addEventListener('click', () => { sfx('switch'); startDailyMode(); });
    if ($('duel-forge-btn')) $('duel-forge-btn').addEventListener('click', () => { sfx('switch'); toggleDuelDrawer(); });
    if ($('duel-forge-close')) $('duel-forge-close').addEventListener('click', () => { sfx('switch'); toggleDuelDrawer(false); });

    if ($('exit-mode-btn')) {
      $('exit-mode-btn').addEventListener('click', () => {
        sfx('switch');
        exitSpecialModes();
        currentDrill = D.allDrills[state.currentIdx] || D.allDrills[0];
        renderCurrentDrill();
      });
    }

    document.querySelectorAll('#act-jump-bar .act-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx('switch');
        const actNum = parseInt(btn.dataset.act || '', 10);
        if (!Number.isNaN(actNum)) jumpToAct(actNum);
        else if (btn.dataset.mode === 'daily') startDailyMode();
        else if (btn.dataset.mode === 'duel') toggleDuelDrawer();
      });
    });

    document.querySelectorAll('.speed-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx('switch');
        const wasPlaying = isPlayingRef || isPlayingMine || isComparing || isPlayRefPending;
        if (wasPlaying) stopAllAudioAndAnim();
        const spd = Number(btn.dataset.speed) || 1.0;
        playbackSpeed = spd;
        document.querySelectorAll('.speed-btn').forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle('is-active', isMatch);
          b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        });
        drawReferenceLayer();
        const cached = analysisCache.get(currentDrill.id);
        updateWellTimer(0, (cached ? cached.activeSpanSec : 2.1) / playbackSpeed);
        if (wasPlaying) {
          updateWellStatus(`Speed set to ${getSpeedLabel(spd)} · Click Listen to replay.`, 'ready');
        } else {
          updateWellStatus(`Studio speed: ${getSpeedLabel(spd)} · Click Listen to hear the British model.`, 'ready');
        }
      });
    });

    if ($('btn-play-ref')) $('btn-play-ref').addEventListener('click', () => playReferenceClip());
    if ($('btn-record-mic')) $('btn-record-mic').addEventListener('click', startMicShadowing);
    if ($('btn-replay-mine')) $('btn-replay-mine').addEventListener('click', () => playMyTake());
    if ($('btn-compare')) $('btn-compare').addEventListener('click', playCompareRefThenMine);
    if ($('btn-simulate')) $('btn-simulate').addEventListener('click', simulateC1Shadowing);

    if ($('btn-mode-toggle')) {
      $('btn-mode-toggle').addEventListener('click', () => {
        sfx('switch');
        stopAllAudioAndAnim();
        quietMode = !quietMode;
        syncQuietModeUI();
      });
    }

    if ($('btn-clear-trace')) {
      $('btn-clear-trace').addEventListener('click', () => {
        sfx('switch');
        stopAllAudioAndAnim();
        resetStudentTraceOnly();
        updateWellStatus('Trace cleared · Listen, shadow with your mic, or tap rhythm.', 'ready');
      });
    }

    if ($('btn-reset')) {
      $('btn-reset').addEventListener('click', () => {
        sfx('switch');
        stopAllAudioAndAnim();
        resetStudentTraceOnly();
        toggleBlueprint(false);
        updateWellStatus('Ready · Listen, shadow with your mic, or tap rhythm.', 'ready');
      });
    }

    if ($('btn-blueprint')) {
      $('btn-blueprint').addEventListener('click', () => {
        sfx('switch');
        toggleBlueprint();
      });
    }

    if ($('btn-next')) {
      $('btn-next').addEventListener('click', () => {
        sfx('switch');
        nextClip();
      });
    }

    document.querySelectorAll('[data-duel-preset]').forEach((btn) => {
      btn.addEventListener('click', () => applyDuelPreset(btn.dataset.duelPreset));
    });

    if ($('duel-preview-toggle')) {
      $('duel-preview-toggle').addEventListener('click', () => {
        const list = $('duel-preview-list');
        if (!list) return;
        const willShow = list.classList.contains('hidden');
        list.classList.toggle('hidden', !willShow);
        $('duel-preview-toggle').setAttribute('aria-pressed', willShow ? 'true' : 'false');
        $('duel-preview-toggle').textContent = willShow ? '🙈 Hide sentences' : '👁️ Show sentences';
        updateDuelPreview();
      });
    }

    if ($('btn-copy-instant-duel')) {
      $('btn-copy-instant-duel').addEventListener('click', () => {
        const uniqueIds = [...new Set(getSelectedDuelIds())];
        if (uniqueIds.length < 3) {
          if ($('duel-forge-status')) $('duel-forge-status').textContent = 'Choose at least 3 distinct clips.';
          return;
        }
        const tok = D.encodeDuel({ ids: uniqueIds, avgPct: 0, sec: 0, by: state.playerName });
        const url = buildDuelUrl(tok);
        copyTextWithFallback(url, () => {
          if ($('duel-forge-status')) $('duel-forge-status').textContent = `✓ ${uniqueIds.length}-clip instant duel link copied!`;
        });
      });
    }

    if ($('btn-start-duel')) {
      $('btn-start-duel').addEventListener('click', () => {
        const uniqueIds = [...new Set(getSelectedDuelIds())];
        if (uniqueIds.length < 3) {
          if ($('duel-forge-status')) $('duel-forge-status').textContent = 'Choose at least 3 distinct clips.';
          return;
        }
        const tok = D.encodeDuel({ ids: uniqueIds, avgPct: 0, sec: 0, by: state.playerName });
        const spec = D.decodeDuel(tok);
        if (spec) startDuelMode(spec);
      });
    }

    if ($('btn-copy-speech-notes')) {
      $('btn-copy-speech-notes').addEventListener('click', () => copyStudyNotes('btn-copy-speech-notes'));
    }

    if ($('btn-share-result')) {
      $('btn-share-result').addEventListener('click', () => shareResultCard('btn-share-result'));
    }

    if ($('btn-copy-daily')) {
      $('btn-copy-daily').addEventListener('click', () => shareResultCard('btn-copy-daily'));
    }

    if ($('btn-copy-duel')) {
      $('btn-copy-duel').addEventListener('click', () => {
        const mode = activeRecapMode === 'daily' ? 'daily' : 'duel';
        const stats = getRecapStats(mode);
        const tok = D.encodeDuel({ ids: stats.ids, avgPct: stats.avgPct, sec: stats.sec || 0, by: state.playerName });
        if (!tok) return;
        const url = buildDuelUrl(tok);
        copyTextWithFallback(`Connected Speech Duel · ${stats.avgPct}% average match\n${url}`, () => {
          $('btn-copy-duel').textContent = '✓ Duel Link Copied!';
          setTimeout(() => { if ($('btn-copy-duel')) $('btn-copy-duel').textContent = '⚔️ Copy Counter-Duel Link'; }, 2200);
        });
      });
    }

    if ($('btn-open-diagnostic')) {
      $('btn-open-diagnostic').addEventListener('click', () => {
        const mode = activeRecapMode || 'campaign';
        const stats = getRecapStats(mode);
        closeRecapModal(false);
        if (location.protocol.startsWith('http') && typeof window.showDiagnosticGate === 'function') {
          window.showDiagnosticGate({
            gameName: mode === 'daily' ? 'Connected Speech Lab (Daily 5)' : 'Connected Speech Lab',
            score: stats.score,
            maxScore: stats.maxScore,
            category: 'prosody_cadence',
            weakArea: 'Connected Speech Weak Forms & Stress-Timing',
            examImpact: 'In IELTS and Cambridge Speaking, giving full vowel weight to auxiliaries and prepositions breaks your natural flow and flattens sentence stress.',
            onReplay: () => {
              if (mode === 'daily') startDailyMode();
              else jumpToAct(1);
            }
          });
        } else {
          window.location.href = 'index.html?offer=free_diagnostic_15#cal-booking-box';
        }
      });
    }

    if ($('btn-replay-weakest')) {
      $('btn-replay-weakest').addEventListener('click', () => {
        const queue = lastRecapWeakestItems.slice();
        if (!queue.length) return;
        sfx('switch');
        closeRecapModal(false);
        startWeakestDrill(queue);
      });
    }

    if ($('btn-close-recap')) $('btn-close-recap').addEventListener('click', () => { sfx('switch'); closeRecapModal(true); });

    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const modal = $('recap-modal');
      const modalOpen = Boolean(modal && modal.classList.contains('open'));
      const guideOpen = isFieldGuideOpen();

      if (e.key === 'Escape') {
        if (guideOpen) {
          e.preventDefault();
          toggleFieldGuide(false);
          return;
        }
        if (modalOpen) {
          e.preventDefault();
          closeRecapModal(true);
          return;
        }
        const drawer = $('duel-forge-drawer');
        if (drawer && !drawer.classList.contains('hidden')) {
          e.preventDefault();
          toggleDuelDrawer(false);
        }
        return;
      }

      if (modalOpen || isTypingTarget(e.target)) return;

      const key = e.key;
      const lower = key.toLowerCase();

      if (lower === 'g') {
        e.preventDefault();
        sfx('switch');
        toggleFieldGuide();
        return;
      }

      if (guideOpen) return;

      if (e.code === 'Space' || key === ' ') {
        e.preventDefault();
        playReferenceClip();
        return;
      }

      if (lower === 't') {
        e.preventDefault();
        tapNextRhythmPad();
        return;
      }

      if (key >= '1' && key <= '4') {
        const idx = Number(key) - 1;
        const pads = document.querySelectorAll('#rhythm-pads .rhythm-pad');
        const chunk = (currentDrill.rhythmChunks || [])[idx];
        if (pads[idx] && chunk) {
          e.preventDefault();
          handleRhythmPadTap(chunk, pads[idx], idx);
        }
        return;
      }

      if (lower === 'm') {
        e.preventDefault();
        toggleStudioSound();
        return;
      }

      if (key === 'Enter') {
        const tag = (e.target && e.target.tagName || '').toUpperCase();
        if (tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        if (isRecording) {
          finishMicRecording(false);
        } else if (hasStudentTrace && !takeFinalized) {
          const res = scoreStudentTrace(currentDrill, studentEnvelope);
          applyScoreToUI(res, '✓ Tap-rhythm pattern scored', { finalizeTake: true });
          updateWellStatus(`Submitted · ${res.overallPct}% Match`, res.passed ? 'ok' : 'ready');
        } else {
          sfx('switch');
          nextClip();
        }
      }
    });

    /* ---------------- BELFAST DESK INLINE DRAWER ---------------- */
    function syncCsDeskContext() {
      const summaryEl = $('cs-desk-active-summary');
      const ctxHidden = $('cs-desk-context-hidden');
      const dossierEl = $('cs-desk-dossier');
      const d = currentDrill;
      const drillLabel = d ? `Act ${d.act} · ${d.title} (${d.phoneticRespelling})` : 'Connected Speech Lab';
      const scoreLabel = lastScoreResult
        ? `Match ${lastScoreResult.overallPct}% (Peaks ${lastScoreResult.peakPct}% / Weak ${lastScoreResult.valleyPct}%)`
        : `${state.completedIds.length}/${D.allDrills.length} Clips Mastered`;
      if (summaryEl) summaryEl.textContent = `${drillLabel} · ${scoreLabel}`;
      if (ctxHidden) ctxHidden.value = `${drillLabel} | IPA: ${d ? d.weakIpa : ''} | ${scoreLabel}`;
      if (dossierEl) {
        let dossierVal = '';
        try {
          if (window.CandidateDossier && typeof window.CandidateDossier.getSummary === 'function') {
            const ds = window.CandidateDossier.getSummary();
            if (ds && ds.playedCategories > 0) {
              dossierVal = `${ds.code} | ${ds.cefrBand} | Focus: ${ds.weakestSkill || 'Speaking Prosody'}`;
            }
          }
        } catch (_) {}
        dossierEl.value = dossierVal;
      }
    }

    const toggleCsDeskBtn = $('btn-toggle-cs-desk');
    const csDeskDrawer = $('cs-desk-drawer');
    if (toggleCsDeskBtn && csDeskDrawer) {
      toggleCsDeskBtn.addEventListener('click', () => {
        const willOpen = csDeskDrawer.classList.contains('hidden');
        csDeskDrawer.classList.toggle('hidden', !willOpen);
        toggleCsDeskBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (willOpen) {
          syncCsDeskContext();
          const msgEl = $('cs-desk-message');
          if (msgEl) msgEl.focus();
        }
      });
    }

    const csDeskForm = $('cs-desk-form');
    if (csDeskForm) {
      csDeskForm.addEventListener('submit', async (e) => {
        if (typeof window.fetch !== 'function' || typeof window.FormData !== 'function') return;
        e.preventDefault();
        if (csDeskForm.dataset.submitting === 'true') return;

        const gotcha = csDeskForm.querySelector('input[name="_gotcha"]');
        const statusEl = $('cs-desk-status');
        const submitBtn = $('cs-desk-submit');
        const origText = submitBtn ? submitBtn.textContent : 'Send to My Desk →';

        if (gotcha && gotcha.value.trim()) {
          if (statusEl) {
            statusEl.className = 'desk-form-status is-success';
            statusEl.textContent = 'Sent to my desk: thank you.';
          }
          return;
        }

        syncCsDeskContext();
        csDeskForm.dataset.submitting = 'true';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }
        if (statusEl) {
          statusEl.className = 'desk-form-status';
          statusEl.textContent = '';
        }

        try {
          const res = await fetch(csDeskForm.action || 'https://formspree.io/f/mvkgrwvj', {
            method: 'POST',
            body: new FormData(csDeskForm),
            headers: { Accept: 'application/json' }
          });
          if (!res.ok) throw new Error('Request failed');
          if (statusEl) {
            statusEl.className = 'desk-form-status is-success';
            statusEl.textContent = 'Received at my desk in Northern Ireland. I will reply within 24 hours with stressed beats, weak-form reductions, and natural rhythm notes.';
          }
          if (submitBtn) submitBtn.textContent = 'Sent to My Desk ✓';
          trackEvent('desk_dropbox_submitted', { tool: 'connected_speech_lab' });
        } catch (_) {
          if (statusEl) {
            statusEl.className = 'desk-form-status is-error';
            statusEl.innerHTML = 'Something stopped the form from sending. Please try again, or email me at <a href="mailto:gareth@garethenglish.com?subject=Connected%20Speech%20Lab%20Question" style="color:inherit;text-decoration:underline;font-weight:700;">gareth@garethenglish.com</a>.';
          }
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origText;
          }
        } finally {
          csDeskForm.dataset.submitting = 'false';
        }
      });
    }

    const routed = applyUrlRoute();
    if (!routed) {
      currentDrill = D.allDrills[state.currentIdx] || D.allDrills[0];
      await renderCurrentDrill();
    }

    if (/[?&]selftest=1\b/.test(location.search)) {
      await runSelfTest();
    }
  });
})();
