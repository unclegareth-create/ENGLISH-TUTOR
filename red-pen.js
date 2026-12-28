/* ==========================================================
   Red-Pen Speed-Run: C1 Error, Register & Restraint Clinic
   Runtime Controller: 90s Speed-Run, Desk Audit, Daily 5,
   Timed Duel Mode, Proof Retry Loop, Belfast Desk Web Audio
   SFX & ?selftest=1
   ========================================================== */
(() => {
    'use strict';

    const D = window.RED_PEN_DATA;
    if (!D) {
        console.error('red-pen-data.js must be loaded before red-pen.js');
        return;
    }

    const STORAGE_KEY = 'gm_red_pen_state_v1';
    const BEST_STORAGE_KEY = 'gm_redpen_best_v1';
    const STUDY_DAYS_KEY = 'gm_study_days_v1';
    const CLEAN_KEY = 'gm_teacher_clean_screenshare';
    const SHARE_BASE_URL = 'https://garethenglish.com/red-pen-speedrun.html';
    const SPRINT_DURATION_MS = 90000;
    const ACT_ROMANS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

    const RED_PEN_FIELD_GUIDE = [
        {
            code: '01',
            verdictKey: 'error',
            name: 'Genuine Grammar Error',
            stampLabel: 'Stamp 1 / E · Red Pen',
            deskTest: 'Breaks the structural rules of English in every register, spoken or written. Leaving it unfixed directly costs Grammatical Accuracy in IELTS and Cambridge C1/C2.',
            examples: [
                {
                    wrong: 'despite of rising costs',
                    right: 'despite rising costs',
                    rule: "Concessive preposition: 'despite' never takes 'of'. Write 'despite + noun' or 'in spite of + noun'."
                },
                {
                    wrong: 'countless damages to reefs',
                    right: 'widespread damage to reefs',
                    rule: "Uncountable abstract noun: 'damage' is uncountable harm; plural 'damages' means court compensation."
                },
                {
                    wrong: 'suggest us to wait',
                    right: 'suggest that staff wait',
                    rule: "Verb valency: 'suggest' takes 'that + clause' or '-ing', never 'person + to-infinitive'."
                }
            ]
        },
        {
            code: '02',
            verdictKey: 'spoken',
            name: 'Spoken / Register Slip',
            stampLabel: 'Stamp 2 / S · Tighten Tone',
            deskTest: 'Grammatically fine in everyday speech, yet too chatty, vague, or colloquial for an IELTS essay, Cambridge report, or executive memo. Upgrade to crisp, plain academic English rather than heavy thesaurus words.',
            examples: [
                {
                    wrong: 'kids nowadays',
                    right: 'young people today',
                    rule: 'Academic noun phrase: plain, neutral wording reads far more naturally than either slang or inflated jargon.'
                },
                {
                    wrong: 'loads of money',
                    right: 'substantial public funds',
                    rule: "Formal quantifier: replace spoken bulk quantifiers ('loads of', 'a lot of stuff') with concrete nouns."
                },
                {
                    wrong: 'a pretty big problem',
                    right: 'a serious structural risk',
                    rule: "Formal evaluation: tighten conversational intensifiers ('pretty', 'really') into precise academic phrasing."
                }
            ]
        },
        {
            code: '03',
            verdictKey: 'natural',
            name: 'Natural C1 Restraint',
            stampLabel: 'Stamp 3 / N · Leave It Alone',
            deskTest: 'Accurate, idiomatic, high-scoring C1/C2 English that automated grammar checkers or nervous writers frequently over-edit. Protecting your Restraint Score means trusting clean prose.',
            examples: [
                {
                    keep: 'It is widely argued that',
                    rule: 'Preparatory passive reporting: strong academic framing, even when automated style tools complain about passive voice.'
                },
                {
                    keep: 'What makes this shift notable is',
                    rule: 'Wh-cleft focus clause: natural C1 structural variety that guides the reader straight to your main point.'
                },
                {
                    keep: 'to genuinely understand',
                    rule: 'Focusing adverb in an infinitive: natural emphasis in modern British prose; the old split-infinitive myth does not cost marks.'
                }
            ]
        }
    ];

    const $ = (id) => document.getElementById(id);

    /* ---------------- STATE ---------------- */
    let state = {
        currentIdx: 0,
        dailyStreak: 0,
        lastDailyDate: '',
        lastDailyGrid: '',
        bestSprintCorrect: 0,
        playerName: ''
    };

    let bestRecords = {
        bestScore: 0,
        bestStreak: 0,
        cleanSweeps: 0,
        bestPrecision: 0,
        bestFastestSec: 0
    };

    let playMode = 'speedrun'; // 'speedrun' | 'audit'
    let currentParagraph = D.allParagraphs[0];
    let activeSpanIdx = 0;

    // Run telemetry (per active session: speedrun, audit, daily, duel, or retry)
    let judgmentsBySpanId = Object.create(null);
    let ledgerEntries = [];
    let lastMissedEntries = [];
    let comboStreak = 0;
    let maxStreak = 0;
    let lastNotedSpanId = null;
    let modelRevealed = false;
    let blueprintOpen = false;
    let runRecordedInBest = false;

    // Sprint timer (Speed-Run & Daily 5)
    let sprintStarted = false;
    let sprintFinished = false;
    let sprintStartedAt = null;
    let remainingMs = SPRINT_DURATION_MS;
    let sprintTimerInterval = null;
    let autoAdvanceTimeout = null;

    // Daily 5 state
    let dailyActive = false;
    let dailyData = null;
    let dailyStep = 0;

    // Duel state
    let duelActive = false;
    let duelSpec = null;
    let duelStep = 0;
    let duelElapsedMs = 0;
    let duelTurnStartedAt = null;
    let duelTimerInterval = null;

    // Missed-span Proof Retry state
    let retryActive = false;
    let retrySteps = []; // Array<{ paragraph, targetIds: Set<string> }>
    let retryStep = 0;

    // Modal & audio
    let activeRecapMode = null;
    let recapReturnFocus = null;
    let fieldGuideReturnFocus = null;
    let lastFlowTierKey = '';
    let inSelfTest = false;
    let soundEnabled = false;
    let audioCtx = null;
    let noiseBuffer = null;

    function announceSR(msg) {
        const el = $('sr-live-announcer');
        if (!el || !msg) return;
        el.textContent = '';
        setTimeout(() => {
            if (el) el.textContent = msg;
        }, 20);
    }

    /* ---------------- DEFAULT-OFF BELFAST DESK WEB AUDIO SFX ---------------- */
    function getAudioContext() {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    }

    function getNoiseBuffer(ctx) {
        if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
        const len = Math.floor(ctx.sampleRate * 0.25);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0;
        for (let i = 0; i < len; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.65 * b0 + 0.35 * white;
            data[i] = b0;
        }
        noiseBuffer = buf;
        return buf;
    }

    function playTone(freq, dur, vol, type = 'sine', delay = 0, freqEnd = null) {
        if (!soundEnabled || inSelfTest) return;
        try {
            const ctx = getAudioContext();
            if (!ctx) return;
            const t = ctx.currentTime + delay;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, t);
            if (typeof freqEnd === 'number') {
                osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + dur);
            }
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(vol, t + 0.005);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + dur + 0.02);
        } catch (_) {}
    }

    function playFilteredNoise(freqStart, freqEnd, q, dur, vol, delay = 0, filterType = 'bandpass') {
        if (!soundEnabled || inSelfTest) return;
        try {
            const ctx = getAudioContext();
            if (!ctx) return;
            const t = ctx.currentTime + delay;
            const src = ctx.createBufferSource();
            src.buffer = getNoiseBuffer(ctx);

            const filter = ctx.createBiquadFilter();
            filter.type = filterType;
            filter.Q.setValueAtTime(q, t);
            filter.frequency.setValueAtTime(freqStart, t);
            filter.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), t + dur);

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(vol, t + Math.min(0.012, dur * 0.25));
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

            src.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            src.start(t);
            src.stop(t + dur + 0.02);
        } catch (_) {}
    }

    function sfx(kind, meta) {
        if (!soundEnabled || inSelfTest) return;
        if (kind === 'penTick') {
            playTone(880, 0.02, 0.018, 'triangle', 0, 710);
        } else if (kind === 'penStrike') {
            const isSpoken = Boolean(meta && meta.verdict === 'spoken');
            // Fountain-pen stroke across cotton rag paper: nib touch, brisk diagonal ink glide, lift-off
            playFilteredNoise(isSpoken ? 1650 : 2100, isSpoken ? 2650 : 3550, 2.8, 0.056, 0.052, 0, 'bandpass');
            playFilteredNoise(isSpoken ? 2300 : 2850, isSpoken ? 1550 : 1900, 2.4, 0.044, 0.036, 0.042, 'bandpass');
            playTone(isSpoken ? 345 : 300, 0.024, 0.018, 'triangle', 0.005, 205);
        } else if (kind === 'naturalStamp') {
            // Brass press-stamp on Belfast copy desk: warm wooden thud + paper contact + subtle brass ring
            playTone(162, 0.072, 0.048, 'sine', 0, 58);
            playFilteredNoise(420, 190, 1.3, 0.048, 0.032, 0, 'bandpass');
            playTone(1318.51, 0.14, 0.018, 'sine', 0.014);
            playTone(2637.02, 0.09, 0.009, 'sine', 0.018);
        } else if (kind === 'tierUp') {
            const tier = (meta && meta.tier) || 'sharp';
            const root = tier === 'chief' ? 659.25 : (tier === 'press' ? 587.33 : 523.25);
            // Brass desk stamp plus ascending editorial chord
            playTone(152, 0.07, 0.042, 'sine', 0, 62);
            playTone(root, 0.11, 0.024, 'triangle', 0.028);
            playTone(root * 1.25, 0.13, 0.022, 'sine', 0.08);
            playTone(root * 1.5, 0.18, 0.02, 'sine', 0.135);
        } else if (kind === 'streakHit') {
            // Ascending harmonic chime scaling gently with combo streak
            const streak = Math.max(1, Number(meta && meta.streak) || 1);
            const ladder = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5];
            const base = ladder[Math.min(streak - 1, ladder.length - 1)];
            playTone(base, 0.065, 0.024, 'triangle', 0.042);
            if (streak >= 3) {
                playTone(base * 1.25, 0.095, 0.02, 'sine', 0.078);
            }
            if (streak >= 5) {
                playTone(base * 1.5, 0.12, 0.016, 'sine', 0.108);
            }
        } else if (kind === 'miss') {
            // Gentle dull ink-blot thud on miss or restraint penalty
            playTone(158, 0.11, 0.042, 'sine', 0, 88);
            playFilteredNoise(360, 180, 1.1, 0.085, 0.04, 0, 'lowpass');
        } else if (kind === 'paperRustle' || kind === 'drawerOpen') {
            // Soft cotton proof-sheet slide
            playFilteredNoise(920, 1950, 1.25, 0.085, 0.026, 0, 'bandpass');
        } else if (kind === 'drawerClose') {
            playFilteredNoise(1750, 860, 1.3, 0.065, 0.022, 0, 'bandpass');
        } else if (kind === 'finish') {
            playTone(523.25, 0.11, 0.026, 'sine', 0);
            playTone(659.25, 0.13, 0.026, 'sine', 0.07);
            playTone(783.99, 0.17, 0.024, 'sine', 0.14);
            playTone(987.77, 0.22, 0.018, 'triangle', 0.21);
        } else if (kind === 'cleanSweep') {
            playTone(150, 0.07, 0.042, 'sine', 0, 60);
            playTone(523.25, 0.1, 0.026, 'sine', 0.02);
            playTone(659.25, 0.12, 0.026, 'sine', 0.08);
            playTone(783.99, 0.14, 0.026, 'sine', 0.14);
            playTone(1046.5, 0.28, 0.024, 'triangle', 0.2);
        }
    }

    function toggleAudio(announce) {
        soundEnabled = !soundEnabled;
        const btn = $('audio-toggle');
        if (btn) {
            btn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
            btn.textContent = soundEnabled ? '🔊 Sound On' : '🔇 Sound Off';
        }
        if (soundEnabled) sfx('penTick');
        if (announce && !inSelfTest) {
            const fb = $('verdict-feedback');
            if (fb && !fb.children.length) {
                setFeedback(fb, soundEnabled ? 'Desk audio enabled (press M anytime to mute).' : 'Desk audio muted.', 'hint');
            }
        }
    }

    /* ---------------- TELEMETRY & STORAGE ---------------- */
    function trackRedPenEvent(eventName, params) {
        if (inSelfTest) return;
        try {
            if (typeof window.trackFunnelEvent === 'function') {
                window.trackFunnelEvent(eventName, { tool: 'red-pen-speedrun', ...(params || {}) });
            }
        } catch (_) {}
    }

    function ensureState(raw) {
        const out = {
            currentIdx: 0,
            dailyStreak: 0,
            lastDailyDate: '',
            lastDailyGrid: '',
            bestSprintCorrect: 0,
            playerName: ''
        };
        if (raw && typeof raw === 'object') {
            const idx = parseInt(raw.currentIdx, 10);
            if (!Number.isNaN(idx) && idx >= 0 && idx < D.allParagraphs.length) out.currentIdx = idx;
            out.dailyStreak = Math.max(0, parseInt(raw.dailyStreak, 10) || 0);
            out.lastDailyDate = typeof raw.lastDailyDate === 'string' ? raw.lastDailyDate : '';
            out.lastDailyGrid = typeof raw.lastDailyGrid === 'string' ? raw.lastDailyGrid : '';
            out.bestSprintCorrect = Math.max(0, parseInt(raw.bestSprintCorrect, 10) || 0);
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

    function ensureBestRecords(raw) {
        const out = {
            bestScore: 0,
            bestStreak: 0,
            cleanSweeps: 0,
            bestPrecision: 0,
            bestFastestSec: 0
        };
        if (raw && typeof raw === 'object') {
            out.bestScore = Math.max(0, parseInt(raw.bestScore, 10) || 0);
            out.bestStreak = Math.max(0, parseInt(raw.bestStreak, 10) || 0);
            out.cleanSweeps = Math.max(0, parseInt(raw.cleanSweeps, 10) || 0);
            out.bestPrecision = Math.max(0, Math.min(100, parseInt(raw.bestPrecision, 10) || 0));
            out.bestFastestSec = Math.max(0, parseInt(raw.bestFastestSec, 10) || 0);
        }
        return out;
    }

    function loadBestRecords() {
        try {
            const raw = localStorage.getItem(BEST_STORAGE_KEY);
            bestRecords = ensureBestRecords(raw ? JSON.parse(raw) : null);
        } catch (_) {
            bestRecords = ensureBestRecords(null);
        }
        if (state.bestSprintCorrect > bestRecords.bestScore) {
            bestRecords.bestScore = state.bestSprintCorrect;
        }
    }

    function saveBestRecords(forceWrite) {
        if (inSelfTest && !forceWrite) return;
        try {
            localStorage.setItem(BEST_STORAGE_KEY, JSON.stringify({
                bestScore: bestRecords.bestScore,
                bestStreak: bestRecords.bestStreak,
                cleanSweeps: bestRecords.cleanSweeps,
                bestPrecision: bestRecords.bestPrecision,
                bestFastestSec: bestRecords.bestFastestSec
            }));
        } catch (_) {}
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
        if (inSelfTest) return;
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

    /* ---------------- CLEAN SCREENSHARE GUARD ---------------- */
    function isCleanMode(forceClean) {
        if (forceClean === true) return true;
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

    /* ---------------- SCORE, STREAK & DECK HELPERS ---------------- */
    function streakTier(streak) {
        if (streak >= 10) {
            return { label: '3x', rank: '10x Chief Sub-Editor', shortRank: 'Chief Sub-Editor', tierKey: 'chief', cls: 'streak-blazing' };
        }
        if (streak >= 5) {
            return { label: '2x', rank: '5x Press Desk Flow', shortRank: 'Press Desk Flow', tierKey: 'press', cls: 'streak-hot' };
        }
        if (streak >= 3) {
            return { label: '1.5x', rank: '3x Sharp Eye', shortRank: 'Sharp Eye', tierKey: 'sharp', cls: 'streak-warm' };
        }
        return { label: '', rank: '', shortRank: '', tierKey: '', cls: '' };
    }

    function computeMetrics() {
        const totalJudged = ledgerEntries.length;
        const totalCorrect = ledgerEntries.filter((e) => e.correct).length;
        const precisionPct = totalJudged === 0 ? 100 : Math.round((totalCorrect / totalJudged) * 100);

        const naturalEntries = ledgerEntries.filter((e) => e.verdict === 'natural');
        const naturalSpared = naturalEntries.filter((e) => e.choice === 'natural').length;
        const falseAlarms = naturalEntries.length - naturalSpared;
        const restraintPct = naturalEntries.length === 0 ? 100 : Math.round((naturalSpared / naturalEntries.length) * 100);

        return {
            totalJudged,
            totalCorrect,
            precisionPct,
            naturalTotal: naturalEntries.length,
            naturalSpared,
            falseAlarms,
            restraintPct
        };
    }

    function currentRetrySpec() {
        return (retryActive && retrySteps[retryStep]) ? retrySteps[retryStep] : null;
    }

    function isSpanPreCleared(spanId) {
        const spec = currentRetrySpec();
        if (!spec) return false;
        return !spec.targetIds.has(spanId);
    }

    function selectableSpanIndices(p) {
        if (!p || !Array.isArray(p.spans)) return [];
        const indices = [];
        p.spans.forEach((sp, idx) => {
            if (!isSpanPreCleared(sp.id)) indices.push(idx);
        });
        return indices;
    }

    function activeDeckParagraphs() {
        if (retryActive && retrySteps.length > 0) return retrySteps.map((s) => s.paragraph);
        if (duelActive && duelSpec) return duelSpec.steps.map((s) => s.paragraph);
        if (dailyActive && dailyData) return dailyData.steps.map((s) => s.paragraph);
        return D.allParagraphs;
    }

    function totalDeckTargetSpans() {
        if (retryActive && retrySteps.length > 0) {
            return retrySteps.reduce((acc, st) => acc + st.targetIds.size, 0);
        }
        return activeDeckParagraphs().length * 3;
    }

    function currentDeckIndex() {
        if (retryActive) return retryStep;
        if (duelActive) return duelStep;
        if (dailyActive) return dailyStep;
        return state.currentIdx;
    }

    function formatClock(sec) {
        const s = Math.max(0, Math.floor(Number(sec) || 0));
        const m = Math.floor(s / 60);
        const rem = String(s % 60).padStart(2, '0');
        return `${m}:${rem}`;
    }

    function previousDaySeed(seedStr) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(seedStr || ''))) return '';
        const [y, m, d] = seedStr.split('-').map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d));
        dt.setUTCDate(dt.getUTCDate() - 1);
        return dt.toISOString().slice(0, 10);
    }

    function currentDuelSeconds() {
        let totalMs = duelElapsedMs;
        if (duelTurnStartedAt !== null) {
            totalMs += Math.max(0, Date.now() - duelTurnStartedAt);
        }
        return Math.round(totalMs / 1000);
    }

    /* ---------------- TIMERS ---------------- */
    function clearAutoAdvance() {
        if (autoAdvanceTimeout) {
            clearTimeout(autoAdvanceTimeout);
            autoAdvanceTimeout = null;
        }
    }

    function stopSprintTimer() {
        if (sprintTimerInterval) {
            clearInterval(sprintTimerInterval);
            sprintTimerInterval = null;
        }
    }

    function updateTimerPill() {
        const timerEl = $('hud-timer');
        if (!timerEl) return;

        if (retryActive) {
            timerEl.className = 'hud-pill hud-timer is-retry';
            timerEl.textContent = '✍️ Proof Retry';
            return;
        }
        if (duelActive && duelSpec) {
            timerEl.className = 'hud-pill hud-timer';
            timerEl.textContent = `⚔️ ${formatClock(currentDuelSeconds())}`;
            return;
        }
        if (playMode === 'audit' && !dailyActive) {
            timerEl.className = 'hud-pill hud-timer is-untimed';
            timerEl.textContent = '📖 Untimed';
            return;
        }

        const secs = (Math.max(0, remainingMs) / 1000).toFixed(1);
        timerEl.className = 'hud-pill hud-timer' + (remainingMs <= 15000 && sprintStarted && !sprintFinished ? ' is-urgent' : '');
        timerEl.textContent = `⏱️ ${secs}s`;
    }

    function startSprintTimer() {
        if (retryActive || duelActive) return;
        if (playMode !== 'speedrun' && !dailyActive) return;
        if (sprintStarted || sprintFinished) return;
        sprintStarted = true;
        sprintStartedAt = Date.now();
        remainingMs = SPRINT_DURATION_MS;
        if ($('btn-start-sprint')) $('btn-start-sprint').classList.add('hidden');

        if (!inSelfTest && !sprintTimerInterval) {
            sprintTimerInterval = setInterval(() => {
                if (!sprintStarted || sprintFinished) return;
                remainingMs = Math.max(0, SPRINT_DURATION_MS - (Date.now() - sprintStartedAt));
                updateTimerPill();
                if (remainingMs <= 0) {
                    finishSprintNow();
                }
            }, 100);
        }
        updateTimerPill();
    }

    function finishSprintNow() {
        clearAutoAdvance();
        stopSprintTimer();
        sprintFinished = true;
        remainingMs = Math.max(0, remainingMs);
        updateTimerPill();
        sfx('finish');

        const m = computeMetrics();
        if (!inSelfTest && !retryActive && m.totalCorrect > state.bestSprintCorrect) {
            state.bestSprintCorrect = m.totalCorrect;
            saveState();
        }
        openRecapModal(retryActive ? 'retry' : (dailyActive ? 'daily' : 'speedrun'));
    }

    function resumeDuelTimer() {
        if (!duelActive || sprintFinished) return;
        if (duelTurnStartedAt === null) {
            duelTurnStartedAt = Date.now();
        }
        if (!duelTimerInterval && !inSelfTest) {
            duelTimerInterval = setInterval(() => {
                updateModeBadge();
                updateTimerPill();
            }, 250);
        }
        updateModeBadge();
        updateTimerPill();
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
        updateTimerPill();
    }

    function stopDuelTimer() {
        duelTurnStartedAt = null;
        if (duelTimerInterval) {
            clearInterval(duelTimerInterval);
            duelTimerInterval = null;
        }
    }

    function resetRunSession() {
        clearAutoAdvance();
        stopSprintTimer();
        stopDuelTimer();
        judgmentsBySpanId = Object.create(null);
        ledgerEntries = [];
        comboStreak = 0;
        maxStreak = 0;
        lastFlowTierKey = '';
        lastNotedSpanId = null;
        sprintStarted = false;
        sprintFinished = false;
        sprintStartedAt = null;
        remainingMs = SPRINT_DURATION_MS;
        duelElapsedMs = 0;
        duelTurnStartedAt = null;
        runRecordedInBest = false;
    }

    /* ---------------- HUD, PROGRESS RIBBON & MARGIN TOAST ---------------- */
    function setFeedback(el, text, kind) {
        if (!el) return;
        el.textContent = text || '';
        const baseCls = el.id === 'verdict-feedback' ? 'feedback-line verdict-toast' : 'feedback-line';
        el.className = baseCls + (kind ? ` is-${kind}` : '');
    }

    function renderVerdictToast(sp, entry) {
        const fb = $('verdict-feedback');
        if (!fb || !sp || !entry) return;

        let kind = 'success';
        let statusText = '';
        if (entry.restraintPenalty) {
            kind = 'error';
            statusText = 'RESTRAINT PENALTY · CLEAN C1 SPARED';
        } else if (entry.correct) {
            kind = 'success';
            if (sp.verdict === 'natural') statusText = 'SPOT ON · CLEAN PROSE SPARED';
            else if (sp.verdict === 'error') statusText = 'CAUGHT · ACTUAL GRAMMAR ERROR';
            else statusText = 'TIGHTENED · SPOKEN-REGISTER SLIP';
        } else {
            kind = 'hint';
            statusText = sp.verdict === 'error'
                ? 'MISSED · ACTUAL GRAMMAR ERROR'
                : (sp.verdict === 'spoken' ? 'MISSED · SPOKEN-REGISTER SLIP' : 'MISSED · NATURAL C1');
        }

        fb.textContent = '';
        fb.className = `feedback-line verdict-toast is-${kind}`;
        void fb.offsetWidth;
        fb.classList.add('is-toast-animate');

        const head = document.createElement('div');
        head.className = 'verdict-toast-head';

        const st = document.createElement('span');
        st.className = 'verdict-toast-status';
        st.textContent = statusText;

        const gr = document.createElement('span');
        gr.className = 'verdict-toast-grammar';
        gr.textContent = sp.grammarLabel;

        head.append(st, gr);

        const diff = document.createElement('div');
        diff.className = 'verdict-toast-diff';
        if (sp.verdict === 'natural') {
            const keep = document.createElement('span');
            keep.className = 'rp-keep';
            keep.textContent = `✓ Leave unchanged: "${sp.text}"`;
            diff.appendChild(keep);
        } else {
            const del = document.createElement('del');
            del.className = sp.verdict === 'error' ? 'rp-del' : 'rp-del-spoken';
            del.textContent = sp.text;
            const arrow = document.createTextNode(' → ');
            const ins = document.createElement('ins');
            ins.className = sp.verdict === 'error' ? 'rp-ins' : 'rp-ins-spoken';
            ins.textContent = sp.correction;
            diff.append(del, arrow, ins);
        }

        const why = document.createElement('p');
        why.className = 'verdict-toast-why';
        why.textContent = sp.explanation;

        fb.append(head, diff, why);
    }

    function updateModeBadge() {
        const badge = $('mode-badge');
        const exitBtn = $('exit-mode-btn');
        if (!badge || !exitBtn) return;

        if (retryActive && retrySteps.length > 0) {
            badge.classList.remove('hidden', 'daily-active');
            badge.classList.add('retry-active');
            exitBtn.classList.remove('hidden');
            badge.textContent = `✍️ Re-Edit ${retryStep + 1}/${retrySteps.length}`;
        } else if (duelActive && duelSpec) {
            badge.classList.remove('hidden', 'daily-active', 'retry-active');
            exitBtn.classList.remove('hidden');
            badge.textContent = `⚔️ Duel ${duelStep + 1}/${duelSpec.steps.length} · ${formatClock(currentDuelSeconds())}`;
        } else if (dailyActive && dailyData) {
            badge.classList.remove('hidden', 'retry-active');
            badge.classList.add('daily-active');
            exitBtn.classList.remove('hidden');
            badge.textContent = `🎲 Daily ${dailyStep + 1}/${dailyData.steps.length}`;
        } else {
            badge.classList.add('hidden');
            badge.classList.remove('daily-active', 'retry-active');
            exitBtn.classList.add('hidden');
            badge.textContent = '';
        }
    }

    function updateProgressRibbon(m, deckLen, pos, maxSpans) {
        const lblEl = $('progress-ribbon-label');
        const tallyEl = $('progress-ribbon-tally');
        const trackEl = $('progress-ribbon-track');
        const fillEl = $('progress-ribbon-fill');

        if (lblEl) {
            const p = currentParagraph;
            const actRoman = p ? (ACT_ROMANS[p.act - 1] || 'I') : 'I';
            if (retryActive) {
                lblEl.textContent = `Proof Retry · Paragraph ${pos} of ${deckLen}`;
            } else if (duelActive) {
                lblEl.textContent = `Timed Duel · Paragraph ${pos} of ${deckLen}`;
            } else if (dailyActive) {
                lblEl.textContent = `Daily 5 Gauntlet · Paragraph ${pos} of ${deckLen}`;
            } else {
                lblEl.textContent = `Act ${actRoman} · Paragraph ${pos} of ${deckLen}`;
            }
        }
        if (tallyEl) {
            tallyEl.textContent = `${m.totalJudged} / ${maxSpans} spans stamped`;
        }
        const pct = maxSpans > 0 ? Math.min(100, Math.round((m.totalJudged / maxSpans) * 100)) : 0;
        if (trackEl) {
            trackEl.setAttribute('aria-valuemax', String(maxSpans));
            trackEl.setAttribute('aria-valuenow', String(m.totalJudged));
            trackEl.classList.toggle('is-audit-track', !retryActive && !duelActive && !dailyActive && playMode === 'audit');
            trackEl.classList.toggle('is-retry-track', retryActive);
        }
        if (fillEl) {
            fillEl.style.width = `${pct}%`;
        }

        const sheetCountEl = $('sheet-stamp-count');
        if (sheetCountEl && currentParagraph) {
            const targets = selectableSpanIndices(currentParagraph);
            const stampedHere = targets.filter((idx) => Boolean(judgmentsBySpanId[currentParagraph.spans[idx].id])).length;
            sheetCountEl.textContent = `${stampedHere} / ${targets.length} stamped`;
        }
    }

    function refreshHud(restraintPenaltyHit, streakHit) {
        const m = computeMetrics();
        const deck = activeDeckParagraphs();
        const pos = currentDeckIndex() + 1;
        const maxSpans = totalDeckTargetSpans();

        if ($('hud-progress')) {
            if (retryActive) {
                $('hud-progress').textContent = `Retry ${pos}/${deck.length} · ${m.totalJudged}/${maxSpans}`;
            } else if (duelActive && duelSpec) {
                $('hud-progress').textContent = `Duel ${pos}/${deck.length} · ${m.totalJudged}/${maxSpans}`;
            } else if (dailyActive && dailyData) {
                $('hud-progress').textContent = `Daily ${pos}/${deck.length} · ${m.totalJudged}/${maxSpans}`;
            } else {
                $('hud-progress').textContent = `Para ${pos}/${deck.length} · ${m.totalJudged}/${maxSpans}`;
            }
        }

        const streakEl = $('streak-display');
        const tier = streakTier(comboStreak);
        if (streakEl) {
            streakEl.textContent = tier.label ? `🔥 ${comboStreak} · ${tier.label}` : `🔥 ${comboStreak}`;
            streakEl.title = tier.rank ? `Sub-Editor Flow: ${tier.rank}` : 'Combo streak and multiplier';
            streakEl.className = 'hud-pill hud-streak' + (tier.cls ? ` ${tier.cls}` : '');
            if (streakHit && comboStreak > 0) {
                void streakEl.offsetWidth;
                streakEl.classList.add('pulse-streak');
            }
        }

        const flowBadgeEl = $('flow-streak-badge');
        if (flowBadgeEl) {
            if (tier.rank) {
                const crossedNewTier = Boolean(streakHit && tier.tierKey !== lastFlowTierKey);
                const prefix = tier.tierKey === 'chief' ? '★' : '✦';
                flowBadgeEl.textContent = `${prefix} ${tier.rank}`;
                flowBadgeEl.dataset.tier = tier.tierKey;
                flowBadgeEl.className = `flow-streak-badge tier-${tier.tierKey}`;
                if (crossedNewTier && !inSelfTest) {
                    void flowBadgeEl.offsetWidth;
                    flowBadgeEl.classList.add('is-tier-pop');
                    sfx('tierUp', { tier: tier.tierKey });
                    announceSR(`Sub-Editor Flow tier reached: ${tier.rank}`);
                }
                lastFlowTierKey = tier.tierKey;
            } else {
                flowBadgeEl.textContent = '';
                delete flowBadgeEl.dataset.tier;
                flowBadgeEl.className = 'flow-streak-badge hidden';
                lastFlowTierKey = '';
            }
        }

        if ($('precision-display')) {
            $('precision-display').textContent = `🎯 Precision ${m.precisionPct}%`;
        }
        const restEl = $('restraint-display');
        if (restEl) {
            restEl.textContent = `🛡️ Restraint ${m.restraintPct}%`;
            restEl.classList.remove('is-warn', 'is-danger', 'pulse-penalty');
            if (m.restraintPct < 70) restEl.classList.add('is-danger');
            else if (m.restraintPct < 100) restEl.classList.add('is-warn');
            if (restraintPenaltyHit) {
                void restEl.offsetWidth;
                restEl.classList.add('pulse-penalty');
            }
        }

        document.querySelectorAll('#act-jump-bar .act-pill').forEach((btn) => {
            const btnAct = parseInt(btn.dataset.act || '', 10);
            const btnMode = btn.dataset.mode || '';
            const btnPlay = btn.dataset.playmode || '';
            let isActive = false;

            if (btnPlay) {
                isActive = !duelActive && !dailyActive && !retryActive && playMode === btnPlay;
            } else if (duelActive) {
                isActive = btnMode === 'duel';
            } else if (dailyActive) {
                isActive = btnMode === 'daily';
            } else if (!retryActive && !Number.isNaN(btnAct)) {
                isActive = currentParagraph && currentParagraph.act === btnAct;
            }
            btn.classList.toggle('active', isActive);
        });

        updateProgressRibbon(m, deck.length, pos, maxSpans);
        updateTimerPill();
        updateModeBadge();
    }

    /* ---------------- BLUEPRINT & CAMBRIDGE MODEL ---------------- */
    function updateBlueprintCard(revealModelNow) {
        const p = currentParagraph;
        if (!p) return;
        if ($('blueprint-device')) $('blueprint-device').textContent = p.blueprint.device;
        if ($('blueprint-cefr')) $('blueprint-cefr').textContent = p.cefr;
        if ($('blueprint-formula')) $('blueprint-formula').textContent = p.blueprint.formula;
        if ($('blueprint-note')) $('blueprint-note').textContent = p.blueprint.note;

        if (revealModelNow === true) modelRevealed = true;
        const modelOut = $('blueprint-model-output');
        const revealBtn = $('btn-reveal-model');
        if (modelOut) {
            if (modelRevealed) {
                modelOut.textContent = `✔ Cambridge Model: ${D.renderCleanModel(p)}`;
                modelOut.classList.remove('hidden');
            } else {
                modelOut.textContent = '';
                modelOut.classList.add('hidden');
            }
        }
        if (revealBtn) {
            revealBtn.classList.toggle('hidden', modelRevealed);
        }
    }

    function toggleBlueprint(forceOpen, revealModelNow) {
        const panel = $('blueprint-panel');
        const btn = $('btn-blueprint');
        if (!panel) return;
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : panel.classList.contains('hidden');
        blueprintOpen = willOpen;
        panel.classList.toggle('hidden', !willOpen);
        if (btn) {
            btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            btn.textContent = willOpen ? '🙈 Hide Structural Blueprint' : '👁️ Reveal Structural Blueprint';
        }
        if (willOpen || revealModelNow) {
            updateBlueprintCard(revealModelNow);
        }
    }

    /* ---------------- DESK DIAGNOSTIC NOTE ---------------- */
    function verdictMeta(verdict) {
        if (verdict === 'error') {
            return { label: '🔴 Actual Grammar Error', short: 'ERROR', badgeCls: 'badge-error', cardCls: 'note-error' };
        }
        if (verdict === 'spoken') {
            return { label: '🟡 Spoken-Register Slip', short: 'SPOKEN', badgeCls: 'badge-spoken', cardCls: 'note-spoken' };
        }
        return { label: '🟢 Leave It Alone (Natural C1)', short: 'NATURAL', badgeCls: 'badge-natural', cardCls: 'note-natural' };
    }

    function renderDeskNote(span, entry) {
        const card = $('desk-note-card');
        if (!card) return;
        const showDeskNote = ((playMode === 'audit' && !dailyActive && !duelActive) || retryActive) && Boolean(span && entry);
        if (!showDeskNote) {
            card.classList.add('hidden');
            return;
        }

        const meta = verdictMeta(span.verdict);
        card.className = `desk-note-card ${meta.cardCls}`;
        if ($('desk-verdict-badge')) {
            $('desk-verdict-badge').className = `desk-verdict-badge ${meta.badgeCls}`;
            $('desk-verdict-badge').textContent = entry.correct
                ? `${meta.label} · Accurate`
                : `${meta.label} · You chose ${verdictMeta(entry.choice).label}`;
        }
        if ($('desk-grammar-tag')) {
            $('desk-grammar-tag').textContent = span.grammarLabel;
        }
        const diffEl = $('desk-diff-line');
        if (diffEl) {
            diffEl.textContent = '';
            if (span.verdict === 'natural') {
                const keep = document.createElement('span');
                keep.className = 'rp-keep';
                keep.textContent = `✓ Leave unchanged: "${span.text}"`;
                diffEl.appendChild(keep);
            } else {
                const del = document.createElement('del');
                del.className = span.verdict === 'error' ? 'rp-del' : 'rp-del-spoken';
                del.textContent = span.text;
                const arrow = document.createTextNode(' → ');
                const ins = document.createElement('ins');
                ins.className = span.verdict === 'error' ? 'rp-ins' : 'rp-ins-spoken';
                ins.textContent = span.correction;
                diffEl.append(del, arrow, ins);
            }
        }
        if ($('desk-formula-code')) $('desk-formula-code').textContent = span.formula;
        if ($('desk-explanation')) $('desk-explanation').textContent = span.explanation;
    }

    /* ---------------- PARAGRAPH & SPAN RENDERING ---------------- */
    function updateSpanSelectionUI() {
        const p = currentParagraph;
        if (!p) return;
        const spans = p.spans;
        const activeSpan = spans[activeSpanIdx] || spans[0];
        const entry = activeSpan ? judgmentsBySpanId[activeSpan.id] : null;
        const preCleared = activeSpan ? isSpanPreCleared(activeSpan.id) : false;

        document.querySelectorAll('#prose-sheet .rp-span').forEach((btn, idx) => {
            btn.classList.toggle('is-active-span', idx === activeSpanIdx && !isSpanPreCleared(spans[idx].id));
        });

        const pillsEl = $('span-nav-pills');
        if (pillsEl) {
            pillsEl.textContent = '';
            spans.forEach((sp, idx) => {
                const pb = document.createElement('button');
                pb.type = 'button';
                pb.className = 'span-pill-btn';
                const spCleared = isSpanPreCleared(sp.id);
                pb.textContent = spCleared ? `✓${idx + 1}` : `[${idx + 1}]`;
                pb.setAttribute('aria-label', spCleared ? `Span ${idx + 1} already cleared` : `Select target span ${idx + 1}`);
                if (spCleared) {
                    pb.classList.add('is-precleared');
                    pb.disabled = true;
                } else {
                    if (idx === activeSpanIdx) pb.classList.add('is-active');
                    const j = judgmentsBySpanId[sp.id];
                    if (j) pb.classList.add(j.correct ? 'is-judged-right' : 'is-judged-wrong');
                    pb.addEventListener('click', () => selectSpan(idx, true));
                }
                pillsEl.appendChild(pb);
            });
        }

        if ($('active-span-label')) {
            $('active-span-label').textContent = retryActive
                ? `Re-Edit Target (Span ${activeSpanIdx + 1} of ${spans.length}):`
                : `Active Target (Span ${activeSpanIdx + 1} of ${spans.length}):`;
        }
        if ($('active-span-quote') && activeSpan) {
            $('active-span-quote').textContent = entry
                ? (activeSpan.verdict === 'natural' ? `${activeSpan.text} (✓ Spared)` : `${activeSpan.text} → ${activeSpan.correction}`)
                : activeSpan.text;
        }

        const alreadyJudged = Boolean(entry) || preCleared;
        const disableVerdicts = sprintFinished || alreadyJudged;
        document.querySelectorAll('.verdict-btn').forEach((vb) => {
            vb.disabled = disableVerdicts;
        });

        const showDetailed = (playMode === 'audit' && !dailyActive && !duelActive) || retryActive;
        if (showDetailed && lastNotedSpanId) {
            const notedSpan = spans.find((s) => s.id === lastNotedSpanId) || activeSpan;
            const notedEntry = notedSpan ? judgmentsBySpanId[notedSpan.id] : null;
            renderDeskNote(notedSpan, notedEntry);
        } else if (showDetailed && entry) {
            renderDeskNote(activeSpan, entry);
        } else if (!showDetailed) {
            if ($('desk-note-card')) $('desk-note-card').classList.add('hidden');
        }
    }

    function selectSpan(idx, focusBtn) {
        const p = currentParagraph;
        if (!p || !p.spans[idx] || isSpanPreCleared(p.spans[idx].id)) return;
        activeSpanIdx = idx;
        const j = judgmentsBySpanId[p.spans[idx].id];
        if (j && (playMode === 'audit' || retryActive)) {
            lastNotedSpanId = p.spans[idx].id;
        }
        updateSpanSelectionUI();
        if (focusBtn) {
            const btn = document.querySelector(`#prose-sheet .rp-span[data-span-idx="${idx}"]`);
            if (btn) btn.focus();
        }
    }

    function renderSpanContents(btn, sp, idx, entry, opts) {
        const justStamped = Boolean(opts && opts.justStamped);
        const preCleared = Boolean(opts && opts.preCleared);

        btn.textContent = '';
        btn.className = 'rp-span';
        btn.disabled = preCleared;

        if (preCleared) {
            btn.classList.add('is-precleared');
            const num = document.createElement('span');
            num.className = 'rp-span-num';
            num.textContent = '✓';
            btn.append(num, document.createTextNode(sp.correction));
            btn.setAttribute('aria-label', `Span ${idx + 1} already mastered: ${sp.correction}`);
            return;
        }

        if (idx === activeSpanIdx && !entry) btn.classList.add('is-active-span');

        const num = document.createElement('span');
        num.className = 'rp-span-num';
        num.textContent = String(idx + 1);
        btn.appendChild(num);

        if (!entry) {
            btn.appendChild(document.createTextNode(sp.text));
            btn.setAttribute('aria-label', `Target ${idx + 1}: ${sp.text}`);
            return;
        }

        btn.classList.add(`is-verdict-${sp.verdict}`);
        if (!entry.correct) btn.classList.add('is-miss');
        if (justStamped) btn.classList.add('is-just-stamped');

        if (sp.verdict === 'natural') {
            const keep = document.createElement('span');
            keep.className = 'rp-keep';
            keep.appendChild(document.createTextNode(sp.text));
            const chk = document.createElement('span');
            chk.className = 'rp-check-mark';
            chk.setAttribute('aria-hidden', 'true');
            chk.textContent = '✓';
            keep.appendChild(chk);
            btn.appendChild(keep);
        } else {
            const del = document.createElement('del');
            del.className = sp.verdict === 'error' ? 'rp-del' : 'rp-del-spoken';
            del.textContent = sp.text;
            const spc = document.createTextNode(' ');
            const ins = document.createElement('ins');
            ins.className = sp.verdict === 'error' ? 'rp-ins' : 'rp-ins-spoken';
            ins.textContent = sp.correction;
            btn.append(del, spc, ins);
        }

        const badge = document.createElement('span');
        badge.className = `rp-margin-badge badge-${sp.verdict}`;
        badge.textContent = verdictMeta(sp.verdict).short;
        btn.appendChild(badge);

        btn.setAttribute('aria-label', `Target ${idx + 1} (${sp.verdict}): ${sp.text}`);
    }

    function renderParagraph(animateTurn) {
        const p = currentParagraph;
        if (!p) return;

        modelRevealed = false;
        const selectable = selectableSpanIndices(p);
        const firstUnjudged = selectable.find((idx) => !judgmentsBySpanId[p.spans[idx].id]);
        activeSpanIdx = typeof firstUnjudged === 'number' ? firstUnjudged : (selectable[0] ?? 0);
        lastNotedSpanId = null;

        // Duel target banner
        const banner = $('duel-target-banner');
        if (banner) {
            if (duelActive && duelSpec) {
                banner.classList.remove('hidden');
                if (duelSpec.sec > 0) {
                    const who = duelSpec.by || 'Challenger';
                    banner.textContent = `🎯 Target to beat: ${who} scored ${duelSpec.correct}/${duelSpec.steps.length * 3} · ${duelSpec.restraint}% Restraint in ${formatClock(duelSpec.sec)}`;
                } else {
                    banner.textContent = `⚔️ Custom ${duelSpec.steps.length}-Paragraph Duel: set the benchmark!`;
                }
            } else {
                banner.classList.add('hidden');
                banner.textContent = '';
            }
        }

        const actInfo = D.acts.find((a) => a.act === p.act) || D.acts[0];
        if ($('para-meta-tag')) {
            const globalNum = D.allParagraphs.findIndex((item) => item.id === p.id) + 1;
            const actRoman = ACT_ROMANS[p.act - 1] || 'I';
            $('para-meta-tag').textContent = `ACT ${actRoman} · ${p.cefr} · ${p.genre.toUpperCase()} (${globalNum}/${D.allParagraphs.length})`;
        }

        if ($('galley-desk-label')) {
            $('galley-desk-label').textContent = retryActive
                ? `PROOF RETRY · ${p.genre.toUpperCase()}`
                : `PROOF GALLEY · ${p.genre.toUpperCase()}`;
        }

        const modePill = $('mode-pill');
        if (modePill) {
            modePill.classList.remove('audit-active', 'retry-active');
            if (retryActive) {
                modePill.textContent = '✍️ Re-Edit Missed Spans · Untimed';
                modePill.classList.add('retry-active');
            } else if (duelActive) {
                modePill.textContent = '⚔️ Timed Duel · Press 1/E, 2/S, 3/N';
            } else if (dailyActive) {
                modePill.textContent = '🎲 Daily 5 · 90s Clock';
            } else if (playMode === 'audit') {
                modePill.textContent = '📖 Untimed Desk Audit';
                modePill.classList.add('audit-active');
            } else {
                modePill.textContent = '⏱️ 90s Speed-Run · Press 1/E, 2/S, 3/N';
            }
        }

        const startBtn = $('btn-start-sprint');
        if (startBtn) {
            const showStart = (playMode === 'speedrun' || dailyActive) && !duelActive && !retryActive && !sprintStarted && !sprintFinished;
            startBtn.classList.toggle('hidden', !showStart);
            startBtn.textContent = dailyActive ? '▶ Start Daily 90.0s' : '▶ Start 90.0s Sprint';
        }

        if ($('para-title')) $('para-title').textContent = `${p.title} (${actInfo.shortTitle})`;
        if ($('scene-context')) $('scene-context').textContent = p.context;

        const sheet = $('prose-sheet');
        if (sheet) {
            sheet.textContent = '';
            sheet.classList.remove('is-sheet-turn');
            if (animateTurn && !inSelfTest) {
                void sheet.offsetWidth;
                sheet.classList.add('is-sheet-turn');
            }
            let spanCounter = 0;
            p.parts.forEach((part) => {
                if (!part.id) {
                    sheet.appendChild(document.createTextNode(part.text));
                    return;
                }
                const sIdx = spanCounter++;
                const preCleared = isSpanPreCleared(part.id);
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.dataset.spanIdx = String(sIdx);
                btn.dataset.spanId = part.id;
                renderSpanContents(btn, part, sIdx, judgmentsBySpanId[part.id], { preCleared });
                if (!preCleared) {
                    btn.addEventListener('click', () => selectSpan(sIdx, false));
                    btn.addEventListener('focus', () => {
                        if (activeSpanIdx !== sIdx) {
                            activeSpanIdx = sIdx;
                            updateSpanSelectionUI();
                        }
                    });
                }
                sheet.appendChild(btn);
            });
        }

        setFeedback($('verdict-feedback'), '', '');
        if ($('desk-note-card')) $('desk-note-card').classList.add('hidden');
        toggleBlueprint(false, false);

        if ($('btn-prev')) $('btn-prev').disabled = currentDeckIndex() <= 0;
        updateNextButtonState();
        updateSpanSelectionUI();
        refreshHud(false, false);

        if (duelActive && !sprintFinished) {
            resumeDuelTimer();
        }
    }

    function updateNextButtonState() {
        const nextBtn = $('btn-next');
        if (!nextBtn) return;
        const deck = activeDeckParagraphs();
        const pos = currentDeckIndex();
        const targets = selectableSpanIndices(currentParagraph);
        const allTargetsJudged = targets.every((idx) => Boolean(judgmentsBySpanId[currentParagraph.spans[idx].id]));

        if (retryActive) {
            nextBtn.disabled = false;
            nextBtn.textContent = pos >= deck.length - 1 ? 'Finish Proof Retry ✔' : `Next Missed Para (${pos + 2}/${deck.length}) →`;
        } else if (duelActive && duelSpec) {
            nextBtn.disabled = !allTargetsJudged;
            nextBtn.textContent = pos >= deck.length - 1 ? 'Finish Duel ⚔️' : `Next Duel (${pos + 2}/${deck.length}) →`;
        } else if (dailyActive && dailyData) {
            nextBtn.disabled = false;
            nextBtn.textContent = pos >= deck.length - 1 ? 'Finish Daily 5 ✔' : `Next Seed (${pos + 2}/${deck.length}) →`;
        } else if (playMode === 'audit') {
            nextBtn.disabled = false;
            nextBtn.textContent = pos >= deck.length - 1 ? 'Finish Desk Audit 🏆' : 'Next Paragraph →';
        } else {
            nextBtn.disabled = false;
            nextBtn.textContent = pos >= deck.length - 1 ? 'Finish Run 🏆' : 'Next Paragraph →';
        }
    }

    /* ---------------- VERDICT SUBMISSION ---------------- */
    function flashVerdictKey(btnId) {
        const btn = $(btnId);
        if (!btn || btn.disabled) return;
        btn.classList.add('is-key-press');
        setTimeout(() => btn.classList.remove('is-key-press'), 130);
    }

    function judgeActiveSpan(choice) {
        if (sprintFinished) return false;
        const p = currentParagraph;
        const sp = p && p.spans[activeSpanIdx];
        if (!p || !sp || isSpanPreCleared(sp.id) || judgmentsBySpanId[sp.id]) return false;

        if ((playMode === 'speedrun' || dailyActive) && !duelActive && !retryActive && !sprintStarted) {
            startSprintTimer();
        }

        const isCorrect = choice === sp.verdict;
        const isRestraintPenalty = sp.verdict === 'natural' && choice !== 'natural';

        const entry = {
            paraId: p.id,
            paraTitle: p.title,
            cefr: p.cefr,
            spanId: sp.id,
            spanText: sp.text,
            correction: sp.correction,
            verdict: sp.verdict,
            choice,
            correct: isCorrect,
            restraintPenalty: isRestraintPenalty,
            grammarLabel: sp.grammarLabel,
            formula: sp.formula,
            explanation: sp.explanation
        };

        judgmentsBySpanId[sp.id] = entry;
        ledgerEntries.push(entry);
        lastNotedSpanId = sp.id;

        if (isCorrect) {
            comboStreak++;
            if (comboStreak > maxStreak) maxStreak = comboStreak;
            if (sp.verdict === 'natural') {
                sfx('naturalStamp');
            } else {
                sfx('penStrike', { verdict: sp.verdict });
            }
            sfx('streakHit', { streak: comboStreak });
        } else {
            comboStreak = 0;
            sfx('miss');
        }

        // Update inline span button with strike animation and marginalia badge
        const spanBtn = document.querySelector(`#prose-sheet .rp-span[data-span-idx="${activeSpanIdx}"]`);
        if (spanBtn) {
            renderSpanContents(spanBtn, sp, activeSpanIdx, entry, { justStamped: true });
        }

        // Crisp Belfast-desk margin toast explaining WHY in every mode
        renderVerdictToast(sp, entry);

        if (!inSelfTest && !retryActive) {
            if (!isCorrect && sp.verdict !== 'natural') {
                const rawParts = p.parts.map((part) => (part.id === sp.id ? '___GAP___' : part.text)).join('');
                const sentenceHit = rawParts.split(/(?<=[.!?])\s+/).find((s) => s.includes('___GAP___')) || rawParts;
                const spanSentenceFrame = sentenceHit.replace('___GAP___', '________');
                window.CandidateDossier?.recordAttempt({
                    category: p.dossierCategory,
                    correct: false,
                    game: 'Red-Pen Speed-Run',
                    prompt: `${p.genre}: Replace "${sp.text}" (${sp.verdict === 'error' ? 'grammar error' : 'spoken slip'})`,
                    frame: spanSentenceFrame,
                    keyword: sp.grammarLabel,
                    targetAnswer: sp.correction,
                    acceptedAnswers: [sp.correction],
                    userAttempt: sp.text,
                    explanation: `${sp.formula}: ${sp.explanation}`
                });
            } else {
                window.CandidateDossier?.recordAttempt({
                    category: p.dossierCategory,
                    correct: isCorrect,
                    game: 'Red-Pen Speed-Run'
                });
            }
        }

        refreshHud(isRestraintPenalty, isCorrect);
        if ((playMode === 'audit' && !dailyActive && !duelActive) || retryActive) {
            renderDeskNote(sp, entry);
        }

        // Move to next unjudged target span cyclically forward in current paragraph
        const selectable = selectableSpanIndices(p);
        const posInSelectable = selectable.indexOf(activeSpanIdx);
        let nextUnjudged;
        for (let offset = 1; offset <= selectable.length; offset++) {
            const candidateIdx = selectable[(Math.max(0, posInSelectable) + offset) % selectable.length];
            if (!judgmentsBySpanId[p.spans[candidateIdx].id]) {
                nextUnjudged = candidateIdx;
                break;
            }
        }
        if (typeof nextUnjudged === 'number') {
            activeSpanIdx = nextUnjudged;
            updateSpanSelectionUI();
            if (!inSelfTest) {
                const nextBtn = document.querySelector(`#prose-sheet .rp-span[data-span-idx="${nextUnjudged}"]`);
                if (nextBtn) nextBtn.focus();
            }
        } else {
            updateSpanSelectionUI();
            updateNextButtonState();
            handleParagraphCompleted();
        }

        trackRedPenEvent('redpen_span_judged', {
            id: sp.id,
            verdict: sp.verdict,
            correct: isCorrect,
            mode: retryActive ? 'retry' : (duelActive ? 'duel' : (dailyActive ? 'daily' : playMode))
        });
        return true;
    }

    function handleParagraphCompleted() {
        const deck = activeDeckParagraphs();
        const pos = currentDeckIndex();
        const isLast = pos >= deck.length - 1;

        if (retryActive) {
            toggleBlueprint(true, false);
            return;
        }

        if (duelActive && duelSpec) {
            if (isLast) {
                pauseDuelTimer();
                sprintFinished = true;
                sfx('finish');
                openRecapModal('duel');
            } else if (!inSelfTest) {
                clearAutoAdvance();
                autoAdvanceTimeout = setTimeout(() => {
                    nextParagraph();
                }, 460);
            }
            return;
        }

        if (dailyActive && dailyData) {
            if (isLast) {
                finishSprintNow();
            } else if (!inSelfTest) {
                clearAutoAdvance();
                autoAdvanceTimeout = setTimeout(() => {
                    nextParagraph();
                }, 460);
            }
            return;
        }

        if (playMode === 'speedrun') {
            if (isLast) {
                finishSprintNow();
            } else if (!inSelfTest) {
                clearAutoAdvance();
                autoAdvanceTimeout = setTimeout(() => {
                    nextParagraph();
                }, 420);
            }
        } else {
            // Untimed Desk Audit: auto-open Structural Blueprint when all 3 spans done
            if (findCompletedActs().length > 0) recordStudyDay();
            toggleBlueprint(true, false);
        }
    }

    /* ---------------- NAVIGATION & MODES ---------------- */
    function exitSpecialModes() {
        clearAutoAdvance();
        stopSprintTimer();
        stopDuelTimer();
        dailyActive = false;
        dailyData = null;
        dailyStep = 0;
        duelActive = false;
        duelSpec = null;
        duelStep = 0;
        retryActive = false;
        retrySteps = [];
        retryStep = 0;
        updateModeBadge();
    }

    function setPlayMode(mode) {
        if (mode !== 'speedrun' && mode !== 'audit') return;
        exitSpecialModes();
        playMode = mode;
        resetRunSession();
        currentParagraph = D.allParagraphs[state.currentIdx] || D.allParagraphs[0];
        renderParagraph(false);
        trackRedPenEvent('redpen_mode_selected', { mode });
    }

    function jumpToAct(actNum) {
        const idx = D.allParagraphs.findIndex((p) => p.act === actNum);
        if (idx < 0) return;

        if (dailyActive || duelActive || retryActive) {
            exitSpecialModes();
            resetRunSession();
        }
        clearAutoAdvance();
        state.currentIdx = idx;
        currentParagraph = D.allParagraphs[idx];
        saveState();
        sfx('paperRustle');
        renderParagraph(true);
        trackRedPenEvent('redpen_act_jump', { act: actNum });
    }

    function prevParagraph() {
        clearAutoAdvance();
        const pos = currentDeckIndex();
        if (pos <= 0) return;
        if (retryActive && retrySteps.length > 0) {
            retryStep--;
            currentParagraph = retrySteps[retryStep].paragraph;
        } else if (duelActive && duelSpec) {
            duelStep--;
            currentParagraph = duelSpec.steps[duelStep].paragraph;
        } else if (dailyActive && dailyData) {
            dailyStep--;
            currentParagraph = dailyData.steps[dailyStep].paragraph;
        } else {
            state.currentIdx--;
            currentParagraph = D.allParagraphs[state.currentIdx];
            saveState();
        }
        sfx('paperRustle');
        renderParagraph(true);
    }

    function nextParagraph() {
        clearAutoAdvance();
        const deck = activeDeckParagraphs();
        const pos = currentDeckIndex();

        if (pos < deck.length - 1) {
            if (retryActive && retrySteps.length > 0) {
                retryStep++;
                currentParagraph = retrySteps[retryStep].paragraph;
            } else if (duelActive && duelSpec) {
                duelStep++;
                currentParagraph = duelSpec.steps[duelStep].paragraph;
            } else if (dailyActive && dailyData) {
                dailyStep++;
                currentParagraph = dailyData.steps[dailyStep].paragraph;
            } else {
                state.currentIdx++;
                currentParagraph = D.allParagraphs[state.currentIdx];
                saveState();
            }
            sfx('paperRustle');
            renderParagraph(true);
        } else {
            if (retryActive) {
                sprintFinished = true;
                sfx('finish');
                openRecapModal('retry');
            } else if (duelActive) {
                pauseDuelTimer();
                sprintFinished = true;
                openRecapModal('duel');
            } else if (dailyActive || playMode === 'speedrun') {
                finishSprintNow();
            } else {
                openRecapModal('audit');
            }
        }
    }

    function startDailyMode() {
        exitSpecialModes();
        playMode = 'speedrun';
        resetRunSession();
        dailyData = D.dailyGauntlet();
        dailyActive = true;
        dailyStep = 0;
        currentParagraph = dailyData.steps[0].paragraph;
        toggleDuelDrawer(false);
        renderParagraph(true);
        trackRedPenEvent('redpen_mode_started', { mode: 'daily', seed: dailyData.seed });
    }

    function startDuelMode(spec) {
        if (!spec || !Array.isArray(spec.steps) || spec.steps.length < 3) return false;
        exitSpecialModes();
        playMode = 'speedrun';
        resetRunSession();
        duelSpec = spec;
        duelActive = true;
        duelStep = 0;
        currentParagraph = duelSpec.steps[0].paragraph;
        toggleDuelDrawer(false);
        renderParagraph(true);
        trackRedPenEvent('redpen_mode_started', { mode: 'duel', count: duelSpec.steps.length });
        return true;
    }

    function startRetryMissedMode(missedList) {
        const list = Array.isArray(missedList) ? missedList : [];
        if (list.length === 0) return false;

        const byPara = new Map();
        list.forEach((entry) => {
            const para = D.findById(entry.paraId);
            if (!para) return;
            if (!byPara.has(para.id)) {
                byPara.set(para.id, { paragraph: para, targetIds: new Set() });
            }
            byPara.get(para.id).targetIds.add(entry.spanId);
        });

        const built = Array.from(byPara.values());
        if (built.length === 0) return false;

        closeRecapModal(false);
        exitSpecialModes();
        resetRunSession();
        retryActive = true;
        retrySteps = built;
        retryStep = 0;
        currentParagraph = retrySteps[0].paragraph;
        toggleDuelDrawer(false);
        sfx('paperRustle');
        renderParagraph(true);
        trackRedPenEvent('redpen_retry_missed_started', { spans: list.length, paragraphs: built.length });
        return true;
    }

    function restartCurrentRun() {
        if (retryActive && retrySteps.length > 0) {
            const retrySnapshot = [];
            retrySteps.forEach((st) => {
                st.targetIds.forEach((spanId) => {
                    retrySnapshot.push({ paraId: st.paragraph.id, spanId });
                });
            });
            startRetryMissedMode(retrySnapshot);
            return;
        }
        if (duelActive && duelSpec) {
            startDuelMode(duelSpec);
            return;
        }
        if (dailyActive) {
            startDailyMode();
            return;
        }
        resetRunSession();
        currentParagraph = D.allParagraphs[state.currentIdx] || D.allParagraphs[0];
        renderParagraph(true);
    }

    /* ---------------- SUB-EDITOR'S PROOF SHEET RECAP MODAL ---------------- */
    function computeDuelVerdict(correctCount, restraintPct, totalSec, spec) {
        if (!spec || spec.sec <= 0) return { kind: '', text: '' };
        const opp = spec.by || 'Challenger';
        const maxSpans = spec.steps.length * 3;
        if (correctCount > spec.correct) {
            return { kind: 'win', text: `🏆 Victory over ${opp}: ${correctCount}/${maxSpans} Precision beats ${spec.correct}/${maxSpans}!` };
        }
        if (correctCount < spec.correct) {
            return { kind: 'loss', text: `⚔️ Narrow Defeat to ${opp}: ${correctCount}/${maxSpans} Precision vs ${spec.correct}/${maxSpans}.` };
        }
        if (restraintPct > spec.restraint) {
            return { kind: 'win', text: `🏆 Victory on Restraint over ${opp}: both ${correctCount}/${maxSpans}, Restraint ${restraintPct}% vs ${spec.restraint}%.` };
        }
        if (restraintPct < spec.restraint) {
            return { kind: 'loss', text: `⚔️ Narrow Defeat on Restraint to ${opp}: both ${correctCount}/${maxSpans}, Restraint ${restraintPct}% vs ${spec.restraint}%.` };
        }
        if (totalSec < spec.sec) {
            return { kind: 'win', text: `🏆 Victory on time over ${opp}: ${correctCount}/${maxSpans} · ${restraintPct}% Restraint (${formatClock(totalSec)} vs ${formatClock(spec.sec)}).` };
        }
        if (totalSec > spec.sec) {
            return { kind: 'loss', text: `⚔️ Narrow Defeat on time to ${opp}: ${correctCount}/${maxSpans} · ${restraintPct}% Restraint (${formatClock(totalSec)} vs ${formatClock(spec.sec)}).` };
        }
        return { kind: '', text: `🤝 Dead Heat with ${opp}: ${correctCount}/${maxSpans} · ${restraintPct}% Restraint in ${formatClock(totalSec)}.` };
    }

    function getRecapStats(mode) {
        const m = computeMetrics();
        const elapsedSec = duelActive
            ? currentDuelSeconds()
            : Math.max(0, Math.round((SPRINT_DURATION_MS - remainingMs) / 1000));

        if (mode === 'retry' && retrySteps.length > 0) {
            return {
                ...m,
                maxSpans: totalDeckTargetSpans(),
                grid: '',
                sec: elapsedSec
            };
        }
        if (mode === 'daily' && dailyData) {
            const paraEmojis = dailyData.steps.map((st) => {
                const entries = st.paragraph.spans.map((sp) => judgmentsBySpanId[sp.id]).filter(Boolean);
                if (entries.length < 3) return '⬜';
                const rightCount = entries.filter((e) => e.correct).length;
                return rightCount === 3 ? '🟩' : (rightCount >= 2 ? '🟨' : '🟥');
            }).join('');
            return {
                ...m,
                maxSpans: dailyData.steps.length * 3,
                grid: paraEmojis,
                seed: dailyData.seed,
                ids: dailyData.steps.map((s) => s.id),
                sec: elapsedSec
            };
        }
        if (mode === 'duel' && duelSpec) {
            const paraEmojis = duelSpec.steps.map((st) => {
                const entries = st.paragraph.spans.map((sp) => judgmentsBySpanId[sp.id]).filter(Boolean);
                const rightCount = entries.filter((e) => e.correct).length;
                return rightCount === 3 ? '🟩' : (rightCount >= 2 ? '🟨' : '🟥');
            }).join('');
            return {
                ...m,
                maxSpans: duelSpec.steps.length * 3,
                grid: paraEmojis,
                ids: duelSpec.ids,
                sec: currentDuelSeconds(),
                verdict: computeDuelVerdict(m.totalCorrect, m.restraintPct, currentDuelSeconds(), duelSpec)
            };
        }
        return {
            ...m,
            maxSpans: D.allParagraphs.length * 3,
            grid: '',
            sec: elapsedSec
        };
    }

    function buildProofRow(entry, isMissed) {
        const row = document.createElement('div');
        row.className = 'recap-step-row ' + (isMissed ? 'is-missed-row' : 'is-accurate-row');

        const badge = document.createElement('span');
        badge.className = 'recap-step-badge';
        badge.textContent = `${entry.correct ? '✅' : '❌'} ${entry.verdict.toUpperCase()}`;

        const body = document.createElement('div');
        body.className = 'recap-step-body';

        const sent = document.createElement('div');
        sent.className = 'recap-step-sentence';
        if (entry.verdict === 'natural') {
            const keep = document.createElement('span');
            keep.className = 'rp-keep';
            keep.textContent = `✓ Keep: "${entry.spanText}"`;
            sent.appendChild(keep);
        } else {
            const del = document.createElement('del');
            del.className = entry.verdict === 'error' ? 'rp-del' : 'rp-del-spoken';
            del.textContent = entry.spanText;
            const arrow = document.createTextNode(' → ');
            const ins = document.createElement('ins');
            ins.className = entry.verdict === 'error' ? 'rp-ins' : 'rp-ins-spoken';
            ins.textContent = entry.correction;
            sent.append(del, arrow, ins);
        }

        const meta = document.createElement('span');
        meta.className = 'recap-step-meta';
        meta.appendChild(document.createTextNode(`${entry.paraTitle} · ${entry.grammarLabel}`));
        if (isMissed) {
            const chip = document.createElement('span');
            chip.className = 'proof-choice-chip';
            chip.textContent = `You stamped: ${entry.choice.toUpperCase()}`;
            meta.appendChild(chip);
        }

        body.append(sent, meta);

        if (isMissed && entry.formula) {
            const formulaRow = document.createElement('div');
            formulaRow.className = 'proof-formula-row';
            const fTag = document.createElement('span');
            fTag.className = 'proof-formula-tag';
            fTag.textContent = 'C1 Rule';
            const fCode = document.createElement('code');
            fCode.className = 'proof-formula';
            fCode.textContent = entry.formula;
            formulaRow.append(fTag, fCode);
            body.appendChild(formulaRow);
        }

        const note = document.createElement('span');
        note.className = 'recap-step-note';
        note.textContent = entry.explanation;
        body.appendChild(note);

        row.append(badge, body);
        return row;
    }

    function findCompletedActs() {
        const completed = [];
        D.acts.forEach((actMeta) => {
            const paras = D.allParagraphs.filter((p) => p.act === actMeta.act);
            const actSpans = [];
            paras.forEach((p) => {
                p.spans.forEach((sp) => actSpans.push(sp));
            });
            if (actSpans.length === 0) return;
            const allJudged = actSpans.every((sp) => Boolean(judgmentsBySpanId[sp.id]));
            if (allJudged) completed.push(actMeta);
        });
        return completed;
    }

    function findCleanSweptActs() {
        const swept = [];
        D.acts.forEach((actMeta) => {
            const paras = D.allParagraphs.filter((p) => p.act === actMeta.act);
            const actSpans = [];
            paras.forEach((p) => {
                p.spans.forEach((sp) => actSpans.push(sp));
            });
            if (actSpans.length === 0) return;
            const allClean = actSpans.every((sp) => {
                const j = judgmentsBySpanId[sp.id];
                return Boolean(j && j.correct);
            });
            if (allClean) swept.push(actMeta);
        });
        return swept;
    }

    function evaluateCleanSweep(mode, stats) {
        if (mode === 'retry' || stats.totalJudged === 0) {
            return { earned: false, scopeLabel: '' };
        }
        if (stats.precisionPct !== 100 || stats.restraintPct !== 100) {
            return { earned: false, scopeLabel: '' };
        }
        if (mode === 'daily') {
            if (stats.maxSpans >= 15 && stats.totalJudged >= stats.maxSpans) {
                return { earned: true, scopeLabel: 'Daily 5' };
            }
            return { earned: false, scopeLabel: '' };
        }
        if (mode === 'duel') {
            if (stats.maxSpans >= 15 && stats.totalJudged >= stats.maxSpans) {
                return { earned: true, scopeLabel: '5-Para Duel' };
            }
            return { earned: false, scopeLabel: '' };
        }
        const sweptActs = findCleanSweptActs();
        if (sweptActs.length > 0) {
            const scopeLabel = sweptActs.length === D.acts.length
                ? `All ${D.acts.length} Acts`
                : (sweptActs.length === 1
                    ? `Act ${ACT_ROMANS[sweptActs[0].act - 1] || sweptActs[0].act}`
                    : `${sweptActs.length} Full Acts`);
            return { earned: true, scopeLabel };
        }
        return { earned: false, scopeLabel: '' };
    }

    function recordPersonalBest(mode, stats, cleanSweepInfo) {
        const flags = {
            newScore: false,
            newStreak: false,
            newSpeed: false,
            newCleanSweep: false
        };
        if (mode === 'retry' || stats.totalJudged === 0 || runRecordedInBest) {
            return flags;
        }
        runRecordedInBest = true;
        if (stats.totalCorrect > bestRecords.bestScore) {
            bestRecords.bestScore = stats.totalCorrect;
            flags.newScore = true;
        }
        if (maxStreak > bestRecords.bestStreak) {
            bestRecords.bestStreak = maxStreak;
            flags.newStreak = true;
        }
        if (stats.totalJudged >= 3 && stats.precisionPct > bestRecords.bestPrecision) {
            bestRecords.bestPrecision = stats.precisionPct;
        }
        if (cleanSweepInfo.earned) {
            bestRecords.cleanSweeps += 1;
            flags.newCleanSweep = true;
            if (stats.sec > 0 && (mode === 'daily' || mode === 'speedrun' || mode === 'duel')) {
                if (bestRecords.bestFastestSec === 0 || stats.sec < bestRecords.bestFastestSec) {
                    bestRecords.bestFastestSec = stats.sec;
                    flags.newSpeed = true;
                }
            }
        }
        saveBestRecords();
        return flags;
    }

    function renderPersonalRecordStrip(flags) {
        const strip = $('recap-personal-record');
        if (!strip) return;
        strip.textContent = '';

        const kicker = document.createElement('span');
        kicker.className = 'pr-kicker';
        kicker.textContent = 'Personal Desk Record';
        strip.appendChild(kicker);

        const items = [
            { label: 'Best Score', value: String(bestRecords.bestScore), isNew: flags.newScore },
            { label: 'Best Streak', value: `🔥 ${bestRecords.bestStreak}`, isNew: flags.newStreak },
            { label: 'Clean Sweeps', value: String(bestRecords.cleanSweeps), isNew: flags.newCleanSweep }
        ];
        if (bestRecords.bestFastestSec > 0) {
            items.push({ label: 'Fastest Sweep', value: `${bestRecords.bestFastestSec}s`, isNew: flags.newSpeed });
        } else if (bestRecords.bestPrecision > 0) {
            items.push({ label: 'Top Precision', value: `${bestRecords.bestPrecision}%`, isNew: false });
        }

        const list = document.createElement('div');
        list.className = 'pr-items';
        items.forEach((it) => {
            const chip = document.createElement('span');
            chip.className = 'pr-chip' + (it.isNew ? ' is-new-record' : '');
            const lbl = document.createElement('span');
            lbl.className = 'pr-chip-label';
            lbl.textContent = `${it.label}:`;
            const val = document.createElement('strong');
            val.className = 'pr-chip-val';
            val.textContent = it.value;
            chip.append(lbl, val);
            if (it.isNew) {
                const badge = document.createElement('span');
                badge.className = 'pr-new-tag';
                badge.textContent = 'NEW';
                chip.appendChild(badge);
            }
            list.appendChild(chip);
        });
        strip.appendChild(list);
    }

    function openRecapModal(mode) {
        const modal = $('recap-modal');
        if (!modal) return;
        activeRecapMode = mode;
        recapReturnFocus = document.activeElement;

        const heading = $('recap-heading');
        const summary = $('recap-summary');
        const metricsGrid = $('recap-metrics-grid');
        const verdictEl = $('recap-verdict');
        const sealEl = $('recap-clean-sweep-seal');
        const sealEyebrow = $('clean-sweep-eyebrow');
        const listEl = $('recap-step-list');
        const retryBtn = $('btn-retry-missed');
        const copyDailyBtn = $('btn-copy-daily');
        const copyDuelBtn = $('btn-copy-duel');

        const stats = getRecapStats(mode);
        const missedEntries = ledgerEntries.filter((e) => !e.correct);
        const accurateEntries = ledgerEntries.filter((e) => e.correct);
        lastMissedEntries = missedEntries.slice();

        const cleanSweepInfo = evaluateCleanSweep(mode, stats);
        const completedActs = findCompletedActs();
        const recordFlags = recordPersonalBest(mode, stats, cleanSweepInfo);
        if (stats.totalJudged > 0) recordStudyDay();
        const hasNewBest = recordFlags.newScore || recordFlags.newStreak || recordFlags.newSpeed || recordFlags.newCleanSweep;
        const panelEl = modal.querySelector('.recap-panel');

        if (sealEl) {
            const sealTitle = sealEl.querySelector('.clean-sweep-title');
            sealEl.classList.remove('is-stamped', 'seal-clean-sweep', 'seal-personal-best', 'seal-act-clear', 'is-shimmer');
            if (panelEl) panelEl.classList.remove('is-celebration');

            if (cleanSweepInfo.earned) {
                if (sealEyebrow) {
                    sealEyebrow.textContent = `100% Accuracy · 100% Restraint · ${cleanSweepInfo.scopeLabel}`;
                }
                if (sealTitle) sealTitle.textContent = 'CLEAN SWEEP · PRESS APPROVED';
                sealEl.classList.remove('hidden');
                void sealEl.offsetWidth;
                sealEl.classList.add('seal-clean-sweep', 'is-stamped', 'is-shimmer');
                if (panelEl) panelEl.classList.add('is-celebration');
                if (recordFlags.newCleanSweep) {
                    sfx('cleanSweep');
                }
            } else if (hasNewBest && stats.totalJudged >= 3) {
                if (sealEyebrow) {
                    const highlights = [];
                    if (recordFlags.newScore) highlights.push(`Score ${stats.totalCorrect}`);
                    if (recordFlags.newStreak) highlights.push(`Streak ${maxStreak}`);
                    if (recordFlags.newSpeed) highlights.push(`${stats.sec}s Speed`);
                    sealEyebrow.textContent = highlights.length > 0 ? `Desk Record · ${highlights.join(' · ')}` : 'Belfast Desk Benchmark';
                }
                if (sealTitle) sealTitle.textContent = 'NEW PERSONAL BEST · PRESS RECORD';
                sealEl.classList.remove('hidden');
                void sealEl.offsetWidth;
                sealEl.classList.add('seal-personal-best', 'is-stamped', 'is-shimmer');
                if (panelEl) panelEl.classList.add('is-celebration');
                sfx('cleanSweep');
            } else if (completedActs.length > 0 && mode !== 'retry') {
                const actLabel = completedActs.length === D.acts.length
                    ? `All ${D.acts.length} Acts`
                    : (completedActs.length === 1
                        ? `Act ${ACT_ROMANS[completedActs[0].act - 1] || completedActs[0].act}`
                        : `${completedActs.length} Acts`);
                if (sealEyebrow) {
                    sealEyebrow.textContent = `${actLabel} · ${stats.precisionPct}% Precision`;
                }
                if (sealTitle) sealTitle.textContent = 'ACT CLEARED · EDITION FILED';
                sealEl.classList.remove('hidden');
                void sealEl.offsetWidth;
                sealEl.classList.add('seal-act-clear', 'is-stamped', 'is-shimmer');
                if (panelEl) panelEl.classList.add('is-celebration');
            } else {
                sealEl.classList.add('hidden');
            }
        }
        renderPersonalRecordStrip(recordFlags);

        if (listEl) listEl.textContent = '';
        if (metricsGrid) metricsGrid.textContent = '';
        if (verdictEl) {
            verdictEl.className = 'recap-verdict hidden';
            verdictEl.textContent = '';
        }

        const bestTier = streakTier(maxStreak);
        const tiles = [
            { label: 'Correct', value: `${stats.totalCorrect}/${stats.totalJudged || 0}` },
            { label: 'Precision', value: `${stats.precisionPct}%` },
            { label: 'Restraint', value: `${stats.restraintPct}%` },
            { label: 'Max Streak', value: bestTier.shortRank ? `🔥 ${maxStreak} · ${bestTier.shortRank}` : `🔥 ${maxStreak}` }
        ];
        if (metricsGrid) {
            tiles.forEach((t) => {
                const tile = document.createElement('div');
                tile.className = 'recap-metric-tile';
                const lbl = document.createElement('span');
                lbl.className = 'recap-metric-label';
                lbl.textContent = t.label;
                const val = document.createElement('span');
                val.className = 'recap-metric-value';
                val.textContent = t.value;
                tile.append(lbl, val);
                metricsGrid.appendChild(tile);
            });
        }

        const replayBtn = $('btn-replay-sprint');
        if (retryBtn) {
            if (missedEntries.length > 0) {
                retryBtn.classList.remove('hidden');
                retryBtn.textContent = `✍️ Re-Edit Missed Spans (${missedEntries.length})`;
                if (replayBtn) {
                    replayBtn.classList.remove('btn-crimson');
                    replayBtn.classList.add('btn-secondary');
                }
            } else {
                retryBtn.classList.add('hidden');
                if (replayBtn) {
                    replayBtn.classList.remove('btn-secondary');
                    replayBtn.classList.add('btn-crimson');
                }
            }
        }

        if (mode === 'retry') {
            if (heading) heading.textContent = missedEntries.length === 0 ? '✍️ Proof Sheet Cleared!' : '✍️ Proof Retry Summary';
            if (summary) {
                summary.textContent = missedEntries.length === 0
                    ? `All ${stats.totalCorrect} missed span${stats.totalCorrect === 1 ? '' : 's'} corrected cleanly (${stats.precisionPct}% Precision · ${stats.restraintPct}% Restraint).`
                    : `${stats.totalCorrect}/${stats.totalJudged} locked in: ${missedEntries.length} span${missedEntries.length === 1 ? '' : 's'} still need another pass.`;
            }
            if (verdictEl && missedEntries.length === 0 && stats.totalJudged > 0) {
                verdictEl.classList.remove('hidden');
                verdictEl.classList.add('verdict-win');
                verdictEl.textContent = '✓ Every missed rule is now locked in cleanly. Ready for a fresh 90s Sprint!';
            }
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) copyDuelBtn.classList.add('hidden');
        } else if (mode === 'daily') {
            if (!inSelfTest && state.lastDailyDate !== stats.seed) {
                state.dailyStreak = state.lastDailyDate === previousDaySeed(stats.seed)
                    ? (state.dailyStreak || 0) + 1
                    : 1;
                state.lastDailyDate = stats.seed;
                state.lastDailyGrid = stats.grid;
                saveState();
            }
            if (heading) heading.textContent = `🎲 Daily 5 Proof Sheet (${stats.seed})`;
            if (summary) summary.textContent = `${stats.grid} · ${stats.totalCorrect}/${stats.maxSpans} right (${stats.precisionPct}% Precision · ${stats.restraintPct}% Restraint) · Daily Streak: 🔥 ${state.dailyStreak || 1}`;
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) {
                copyDuelBtn.classList.remove('hidden');
                copyDuelBtn.textContent = '⚔️ Challenge a Friend on These 5';
            }
        } else if (mode === 'duel') {
            if (heading) heading.textContent = '⚔️ Red-Pen Duel Proof Sheet';
            if (summary) summary.textContent = `${stats.totalCorrect}/${stats.maxSpans} Precision (${stats.precisionPct}%) · ${stats.restraintPct}% Restraint in ${formatClock(stats.sec)} · ${stats.grid}`;
            if (verdictEl && stats.verdict && stats.verdict.text) {
                verdictEl.classList.remove('hidden');
                if (stats.verdict.kind === 'win') verdictEl.classList.add('verdict-win');
                else if (stats.verdict.kind === 'loss') verdictEl.classList.add('verdict-loss');
                verdictEl.textContent = stats.verdict.text;
            }
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) {
                copyDuelBtn.classList.remove('hidden');
                copyDuelBtn.textContent = '⚔️ Copy Counter-Duel Link';
            }
        } else if (mode === 'audit') {
            if (heading) heading.textContent = '📖 Desk Audit Proof Sheet';
            if (summary) summary.textContent = `${stats.totalCorrect}/${stats.totalJudged} accurate · ${stats.precisionPct}% Precision · ${stats.restraintPct}% Restraint (${stats.naturalSpared}/${stats.naturalTotal} clean phrases spared).`;
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) copyDuelBtn.classList.add('hidden');
        } else {
            if (heading) heading.textContent = '⏱️ 90-Second Proof Sheet';
            if (summary) summary.textContent = `${stats.totalCorrect}/${stats.totalJudged} accurate in ${stats.sec}s · ${stats.precisionPct}% Precision · ${stats.restraintPct}% Restraint (${stats.falseAlarms} false alarm${stats.falseAlarms === 1 ? '' : 's'}).`;
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) copyDuelBtn.classList.add('hidden');
        }

        // Populate grouped Sub-Editor's Proof Sheet (<del>/<ins> + C1 rules)
        if (listEl) {
            if (ledgerEntries.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'recap-step-row';
                empty.textContent = 'No phrases judged yet: mark an underlined span with 1/E, 2/S, or 3/N to populate your proof sheet.';
                listEl.appendChild(empty);
            } else {
                if (missedEntries.length > 0) {
                    const missHead = document.createElement('div');
                    missHead.className = 'proof-group-head is-missed';
                    missHead.textContent = `Needs Re-Editing · ${missedEntries.length} Missed Span${missedEntries.length === 1 ? '' : 's'}`;
                    listEl.appendChild(missHead);
                    missedEntries.forEach((entry) => listEl.appendChild(buildProofRow(entry, true)));
                }
                if (accurateEntries.length > 0) {
                    const accHead = document.createElement('div');
                    accHead.className = 'proof-group-head is-accurate';
                    accHead.textContent = `Cleanly Marked · ${accurateEntries.length} Accurate`;
                    listEl.appendChild(accHead);
                    accurateEntries.forEach((entry) => listEl.appendChild(buildProofRow(entry, false)));
                }
            }
        }

        trackRedPenEvent('redpen_mode_completed', {
            mode,
            correct: stats.totalCorrect,
            judged: stats.totalJudged,
            precision: stats.precisionPct,
            restraint: stats.restraintPct
        });

        modal.classList.add('open');
        const panel = modal.querySelector('.recap-panel');
        if (panel) panel.scrollTop = 0;
        const firstFocus = (retryBtn && !retryBtn.classList.contains('hidden'))
            ? retryBtn
            : ((copyDuelBtn && !copyDuelBtn.classList.contains('hidden'))
                ? copyDuelBtn
                : ($('btn-replay-sprint') || $('btn-close-recap')));
        if (firstFocus && !inSelfTest) {
            try { firstFocus.focus({ preventScroll: true }); } catch (_) { firstFocus.focus(); }
        }
        if (panel) panel.scrollTop = 0;
    }

    function closeRecapModal(restoreMode) {
        const modal = $('recap-modal');
        if (!modal) return;
        const closedMode = activeRecapMode;
        modal.classList.remove('open');
        activeRecapMode = null;

        if (restoreMode && (closedMode === 'daily' || closedMode === 'duel' || closedMode === 'retry')) {
            exitSpecialModes();
            resetRunSession();
            currentParagraph = D.allParagraphs[state.currentIdx] || D.allParagraphs[0];
            renderParagraph(false);
        }
        if (recapReturnFocus && document.contains(recapReturnFocus)) {
            try { recapReturnFocus.focus(); } catch (_) {}
        }
    }

    function copyTextWithFallback(text, onDone) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
        } else {
            fallbackCopy(text, onDone);
        }
    }

    function fallbackCopy(text, onDone) {
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            if (onDone) onDone();
        } catch (_) {}
    }

    let copyToastTimer = null;
    function showCopyToast(message) {
        const toast = $('copy-study-toast');
        if (!toast) return;
        clearTimeout(copyToastTimer);
        toast.textContent = message || 'Copied!';
        toast.classList.add('is-visible');
        copyToastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 2300);
    }

    function stripEmDashes(str) {
        return String(str || '').replace(new RegExp(String.fromCharCode(8212), 'g'), ' - ');
    }

    function buildStudyNotesText(modeOverride) {
        const mode = modeOverride || activeRecapMode || (retryActive ? 'retry' : (duelActive ? 'duel' : (dailyActive ? 'daily' : playMode)));
        const stats = getRecapStats(mode);
        const today = new Date().toISOString().slice(0, 10);
        const actNum = currentParagraph ? currentParagraph.act : 1;
        const actMeta = D.acts.find((a) => a.act === actNum);
        const actDesc = actMeta ? `Act ${ACT_ROMANS[actNum - 1] || actNum}: ${actMeta.shortTitle || actMeta.title}` : `Act ${actNum}`;

        const modeLabel = mode === 'daily'
            ? `Daily 5 (${stats.seed || today})`
            : (mode === 'duel'
                ? '5-Paragraph Duel'
                : (mode === 'retry'
                    ? 'Proof Retry (Missed Spans)'
                    : (mode === 'audit' ? `Desk Audit (${actDesc})` : `90s Speed-Run (${actDesc})`)));

        const missed = ledgerEntries.filter((e) => !e.correct);
        const lines = [
            'Red-Pen Speed-Run | C1 Editing Study Notes',
            `Mode: ${modeLabel} | Date: ${today}`,
            `Score: ${stats.totalCorrect}/${stats.totalJudged} accurate | Precision: ${stats.precisionPct}% | Restraint: ${stats.restraintPct}% | Max Streak: ${maxStreak}`,
            `Personal Best: Best Score ${bestRecords.bestScore} | Best Streak ${bestRecords.bestStreak} | Clean Sweeps ${bestRecords.cleanSweeps}${bestRecords.bestFastestSec > 0 ? ` | Fastest Sweep ${bestRecords.bestFastestSec}s` : ''}`,
            ''
        ];

        if (missed.length > 0) {
            lines.push(`Missed Spans to Re-Edit (${missed.length}):`);
            missed.forEach((entry, idx) => {
                const targetLine = entry.verdict === 'natural'
                    ? `KEEP AS WRITTEN ("${entry.spanText}" is natural C1)`
                    : `"${entry.spanText}" -> "${entry.correction}"`;
                lines.push(`${idx + 1}. [${entry.paraTitle} | ${entry.grammarLabel}]`);
                lines.push(`   Target: ${targetLine}`);
                lines.push(`   Your Stamp: ${entry.choice.toUpperCase()} | Actual: ${entry.verdict.toUpperCase()}`);
                if (entry.formula) lines.push(`   C1 Formula: ${entry.formula}`);
                lines.push(`   Note: ${entry.explanation}`);
            });
        } else if (ledgerEntries.length > 0) {
            lines.push('Missed Spans: None (Clean Sweep!)');
            lines.push('');
            lines.push(`Key C1/C2 Models Stamped (${Math.min(8, ledgerEntries.length)} of ${ledgerEntries.length}):`);
            ledgerEntries.slice(0, 8).forEach((entry, idx) => {
                const targetLine = entry.verdict === 'natural'
                    ? `KEEP AS WRITTEN ("${entry.spanText}")`
                    : `"${entry.spanText}" -> "${entry.correction}"`;
                lines.push(`${idx + 1}. [${entry.grammarLabel}] ${targetLine}`);
                if (entry.formula) lines.push(`   Formula: ${entry.formula}`);
            });
        } else if (currentParagraph) {
            const bp = currentParagraph.blueprint || {};
            lines.push(`Active Paragraph Blueprint: ${currentParagraph.title} (${currentParagraph.cefr})`);
            if (bp.device) lines.push(`Device: ${bp.device}`);
            if (bp.formula) lines.push(`Formula: ${bp.formula}`);
            lines.push(`Cambridge Model: ${D.renderCleanModel(currentParagraph)}`);
        }

        lines.push('');
        lines.push('Practice Desk: https://garethenglish.com/red-pen-speedrun.html');
        return stripEmDashes(lines.join('\n'));
    }

    function copyStudyNotes(btnId) {
        const mode = activeRecapMode || (retryActive ? 'retry' : (duelActive ? 'duel' : (dailyActive ? 'daily' : playMode)));
        const notesText = buildStudyNotesText(mode);
        const btn = $(btnId);
        const origLabel = btn ? btn.dataset.origLabel || btn.textContent : '📋 Copy Study Notes';
        if (btn && !btn.dataset.origLabel) btn.dataset.origLabel = origLabel;

        copyTextWithFallback(notesText, () => {
            if (btn) {
                btn.textContent = '✓ Copied!';
                btn.classList.add('is-copied');
                setTimeout(() => {
                    if (btn) {
                        btn.textContent = origLabel;
                        btn.classList.remove('is-copied');
                    }
                }, 2200);
            }
            showCopyToast('Copied! Study notes ready to paste.');
            trackRedPenEvent('redpen_study_notes_copied', {
                mode,
                missed: ledgerEntries.filter((e) => !e.correct).length
            });
        });
    }

    function chunkEmojiGrid(emojis, perRow = 10) {
        if (!Array.isArray(emojis) || emojis.length === 0) return '⬜';
        const rows = [];
        for (let i = 0; i < emojis.length; i += perRow) {
            rows.push(emojis.slice(i, i + perRow).join(''));
        }
        return rows.join('\n');
    }

    function buildShareResultText(modeOverride) {
        const mode = modeOverride || activeRecapMode || (retryActive ? 'retry' : (duelActive ? 'duel' : (dailyActive ? 'daily' : playMode)));
        const stats = getRecapStats(mode);
        const today = getLocalIsoDate();
        const actNum = currentParagraph ? currentParagraph.act : 1;
        const actRoman = ACT_ROMANS[actNum - 1] || String(actNum);

        let squares = [];
        if (mode === 'daily' && dailyData) {
            squares = dailyData.steps.map((st) => {
                const entries = st.paragraph.spans.map((sp) => judgmentsBySpanId[sp.id]).filter(Boolean);
                if (entries.length === 0) return '🟥';
                const rightCount = entries.filter((e) => e.correct).length;
                return rightCount === entries.length && entries.length >= 3 ? '🟩' : (rightCount >= 2 ? '🟨' : '🟥');
            });
        } else if (mode === 'duel' && duelSpec) {
            squares = duelSpec.steps.map((st) => {
                const entries = st.paragraph.spans.map((sp) => judgmentsBySpanId[sp.id]).filter(Boolean);
                if (entries.length === 0) return '🟥';
                const rightCount = entries.filter((e) => e.correct).length;
                return rightCount === entries.length && entries.length >= 3 ? '🟩' : (rightCount >= 2 ? '🟨' : '🟥');
            });
        } else {
            const byPara = new Map();
            ledgerEntries.forEach((entry) => {
                if (!byPara.has(entry.paraId)) byPara.set(entry.paraId, []);
                byPara.get(entry.paraId).push(entry);
            });
            byPara.forEach((entries) => {
                const rightCount = entries.filter((e) => e.correct).length;
                if (rightCount === entries.length) squares.push('🟩');
                else if (rightCount > 0) squares.push('🟨');
                else squares.push('🟥');
            });
        }

        const header = mode === 'daily'
            ? `Red-Pen Speed-Run | Daily 5 (${stats.seed || today})`
            : (mode === 'duel'
                ? `Red-Pen Speed-Run | Timed Duel (${today})`
                : (mode === 'retry'
                    ? `Red-Pen Speed-Run | Proof Retry (${today})`
                    : (mode === 'audit'
                        ? `Red-Pen Speed-Run | Act ${actRoman} Audit (${today})`
                        : `Red-Pen Speed-Run | Act ${actRoman} Sprint (${today})`)));

        const denom = (mode === 'daily' || mode === 'duel') ? stats.maxSpans : Math.max(stats.totalJudged, 1);
        const tailMetric = mode === 'daily'
            ? `🔥 ${state.dailyStreak || 1}d Streak`
            : (mode === 'duel'
                ? formatClock(stats.sec)
                : `Max Streak ${maxStreak}`);

        const lines = [
            header,
            chunkEmojiGrid(squares, 10),
            `${stats.totalCorrect}/${denom} · ${stats.precisionPct}% Precision · ${stats.restraintPct}% Restraint · ${tailMetric}`,
            `${SHARE_BASE_URL}?daily=1`
        ];
        return stripEmDashes(lines.join('\n'));
    }

    function shareResultCard(btnId) {
        const mode = activeRecapMode || (retryActive ? 'retry' : (duelActive ? 'duel' : (dailyActive ? 'daily' : playMode)));
        const shareText = buildShareResultText(mode);
        const btn = $(btnId || 'btn-share-result');
        const origLabel = btn ? (btn.dataset.origLabel || btn.textContent) : '📤 Share Result';
        if (btn && !btn.dataset.origLabel) btn.dataset.origLabel = origLabel;

        copyTextWithFallback(shareText, () => {
            if (btn) {
                btn.textContent = '✓ Copied!';
                btn.classList.add('is-copied');
                setTimeout(() => {
                    if (btn) {
                        btn.textContent = origLabel;
                        btn.classList.remove('is-copied');
                    }
                }, 2200);
            }
            showCopyToast('Result copied!');
            trackRedPenEvent('redpen_share_copied', { kind: mode });
        });
        return shareText;
    }

    function copyDailyResult() {
        shareResultCard('btn-copy-daily');
    }

    function buildDuelUrl(token) {
        if (location.protocol.startsWith('http')) {
            return `${location.origin}${location.pathname}?duel=${encodeURIComponent(token)}`;
        }
        return `${SHARE_BASE_URL}?duel=${encodeURIComponent(token)}`;
    }

    function copyCounterDuelLink() {
        const mode = activeRecapMode === 'daily' ? 'daily' : 'duel';
        const stats = getRecapStats(mode);
        const token = D.encodeDuel({
            ids: stats.ids,
            correct: stats.totalCorrect,
            restraint: stats.restraintPct,
            sec: stats.sec || 0,
            by: state.playerName
        });
        if (!token) return;
        const url = buildDuelUrl(token);
        const shareText = mode === 'duel'
            ? `Red-Pen Speed-Run Duel · ${stats.totalCorrect}/${stats.maxSpans} · ${stats.restraintPct}% Restraint in ${formatClock(stats.sec)}\nCan you beat my score?\n${url}`
            : `Red-Pen Speed-Run 5-Paragraph Challenge · ${stats.totalCorrect}/${stats.maxSpans} · ${stats.restraintPct}% Restraint\n${url}`;
        const btn = $('btn-copy-duel');
        copyTextWithFallback(shareText, () => {
            if (btn) {
                btn.textContent = '✓ Duel Link Copied!';
                setTimeout(() => { if (btn) btn.textContent = mode === 'duel' ? '⚔️ Copy Counter-Duel Link' : '⚔️ Challenge a Friend on These 5'; }, 2200);
            }
            trackRedPenEvent('redpen_share_copied', { kind: 'duel' });
        });
    }

    function openDiagnosticFromRecap() {
        const mode = activeRecapMode || playMode;
        const stats = getRecapStats(mode);
        closeRecapModal(false);

        if (location.protocol.startsWith('http') && typeof window.showDiagnosticGate === 'function') {
            window.showDiagnosticGate({
                gameName: mode === 'daily'
                    ? 'Red-Pen Speed-Run (Daily 5)'
                    : (mode === 'duel' ? 'Red-Pen Speed-Run (Duel)' : 'Red-Pen Speed-Run (C1 Clinic)'),
                score: stats.totalCorrect,
                maxScore: Math.max(1, stats.totalJudged || stats.maxSpans),
                category: 'register_shift',
                weakArea: 'Distinguishing Actual Grammar Errors from Register & Clean C1 Style',
                examImpact: 'In IELTS and Cambridge C1 writing, over-correcting clean prose lowers natural fluency while uncountable nouns and preposition slips cost Grammatical Accuracy.',
                onReplay: () => {
                    if (mode === 'daily') startDailyMode();
                    else {
                        setPlayMode('speedrun');
                    }
                }
            });
        } else {
            window.location.href = 'index.html?offer=free_diagnostic_15#cal-booking-box';
        }
    }

    /* ---------------- RED-PEN DIAGNOSTIC FIELD GUIDE DRAWER ---------------- */
    function renderFieldGuideSessionStrip() {
        const strip = $('field-guide-session-strip');
        if (!strip) return;
        strip.textContent = '';

        const cats = [
            { key: 'error', label: 'Genuine Error', cls: 'cal-error' },
            { key: 'spoken', label: 'Spoken Slip', cls: 'cal-spoken' },
            { key: 'natural', label: 'Natural C1', cls: 'cal-natural' }
        ];

        cats.forEach((cat) => {
            const items = ledgerEntries.filter((e) => e.verdict === cat.key);
            const right = items.filter((e) => e.correct).length;
            const tile = document.createElement('div');
            tile.className = `fg-cal-tile ${cat.cls}`;

            const lbl = document.createElement('span');
            lbl.className = 'fg-cal-label';
            lbl.textContent = cat.label;

            const val = document.createElement('strong');
            val.className = 'fg-cal-val';
            val.textContent = items.length > 0 ? `${Math.round((right / items.length) * 100)}%` : 'Ready';

            const sub = document.createElement('span');
            sub.className = 'fg-cal-sub';
            sub.textContent = items.length > 0 ? `${right}/${items.length} stamped` : '0 stamped yet';

            tile.append(lbl, val, sub);
            strip.appendChild(tile);
        });
    }

    function initFieldGuideUI() {
        const list = $('field-guide-list');
        if (!list) return;
        list.textContent = '';

        RED_PEN_FIELD_GUIDE.forEach((entry) => {
            const card = document.createElement('article');
            card.className = `fg-card fg-card-${entry.verdictKey}`;
            card.dataset.verdictCategory = entry.verdictKey;

            const top = document.createElement('div');
            top.className = 'fg-card-top';

            const titleGroup = document.createElement('div');
            titleGroup.className = 'fg-title-group';
            const code = document.createElement('span');
            code.className = 'fg-code';
            code.textContent = entry.code;
            const name = document.createElement('h3');
            name.className = 'fg-name';
            name.textContent = entry.name;
            titleGroup.append(code, name);

            const pill = document.createElement('span');
            pill.className = 'fg-stamp-pill';
            pill.textContent = entry.stampLabel;

            top.append(titleGroup, pill);

            const testLine = document.createElement('p');
            testLine.className = 'fg-test-line';
            testLine.textContent = entry.deskTest;

            const exWrap = document.createElement('div');
            exWrap.className = 'fg-examples';

            entry.examples.forEach((ex) => {
                const row = document.createElement('div');
                row.className = 'fg-example-row';

                const diff = document.createElement('div');
                diff.className = 'fg-example-diff';
                if (entry.verdictKey === 'natural') {
                    const keep = document.createElement('span');
                    keep.className = 'rp-keep';
                    keep.textContent = `✓ Keep: "${ex.keep}"`;
                    diff.appendChild(keep);
                } else {
                    const del = document.createElement('del');
                    del.className = entry.verdictKey === 'error' ? 'rp-del' : 'rp-del-spoken';
                    del.textContent = ex.wrong;
                    const arrow = document.createTextNode(' -> ');
                    const ins = document.createElement('ins');
                    ins.className = entry.verdictKey === 'error' ? 'rp-ins' : 'rp-ins-spoken';
                    ins.textContent = ex.right;
                    diff.append(del, arrow, ins);
                }

                const note = document.createElement('p');
                note.className = 'fg-example-note';
                note.textContent = ex.rule;

                row.append(diff, note);
                exWrap.appendChild(row);
            });

            card.append(top, testLine, exWrap);
            list.appendChild(card);
        });
        renderFieldGuideSessionStrip();
    }

    function isFieldGuideOpen() {
        const modal = $('field-guide-modal');
        return Boolean(modal && modal.classList.contains('open'));
    }

    function openFieldGuide() {
        const modal = $('field-guide-modal');
        const btn = $('field-guide-btn');
        if (!modal || modal.classList.contains('open')) return;
        renderFieldGuideSessionStrip();
        fieldGuideReturnFocus = document.activeElement;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        if (!inSelfTest) {
            sfx('drawerOpen');
            const closeBtn = $('btn-close-field-guide');
            if (closeBtn) closeBtn.focus();
        }
        announceSR('Red-Pen Diagnostic Field Guide opened');
        trackRedPenEvent('redpen_field_guide_opened');
    }

    function closeFieldGuide() {
        const modal = $('field-guide-modal');
        const btn = $('field-guide-btn');
        if (!modal || !modal.classList.contains('open')) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (!inSelfTest) {
            sfx('drawerClose');
            if (fieldGuideReturnFocus && document.contains(fieldGuideReturnFocus)) {
                try { fieldGuideReturnFocus.focus(); } catch (_) {}
            }
        }
        announceSR('Red-Pen Diagnostic Field Guide closed');
    }

    function toggleFieldGuide(forceOpen) {
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !isFieldGuideOpen();
        if (willOpen) openFieldGuide();
        else closeFieldGuide();
    }

    function buildFieldGuideCopyText() {
        const lines = [
            'Red-Pen Speed-Run | Belfast Desk Diagnostic Field Guide',
            'Error vs Spoken Slip vs Natural C1 Restraint',
            ''
        ];
        RED_PEN_FIELD_GUIDE.forEach((entry) => {
            lines.push(`${entry.code}. ${entry.name} (${entry.stampLabel})`);
            lines.push(`   Desk Test: ${entry.deskTest}`);
            entry.examples.forEach((ex) => {
                if (entry.verdictKey === 'natural') {
                    lines.push(`   - Keep: "${ex.keep}" (${ex.rule})`);
                } else {
                    lines.push(`   - "${ex.wrong}" -> "${ex.right}" (${ex.rule})`);
                }
            });
            lines.push('');
        });
        lines.push('3-Second Belfast Desk Test:');
        lines.push('1. Broken in every register? -> Genuine Grammar Error (1 / E)');
        lines.push('2. Fine in speech, chatty on the page? -> Spoken / Register Slip (2 / S)');
        lines.push('3. Clear, accurate C1 prose? -> Natural C1 Restraint (3 / N: leave it alone)');
        lines.push('');
        lines.push('Practice Desk: https://garethenglish.com/red-pen-speedrun.html');
        return stripEmDashes(lines.join('\n'));
    }

    function copyFieldGuide() {
        const guideText = buildFieldGuideCopyText();
        const btn = $('btn-copy-field-guide');
        const origLabel = btn ? (btn.dataset.origLabel || btn.textContent) : '📋 Copy Field Guide';
        if (btn && !btn.dataset.origLabel) btn.dataset.origLabel = origLabel;

        copyTextWithFallback(guideText, () => {
            if (btn) {
                btn.textContent = '✓ Copied!';
                btn.classList.add('is-copied');
                setTimeout(() => {
                    if (btn) {
                        btn.textContent = origLabel;
                        btn.classList.remove('is-copied');
                    }
                }, 2200);
            }
            showCopyToast('Copied! Red-Pen Field Guide ready to paste.');
            trackRedPenEvent('redpen_field_guide_copied');
        });
    }

    /* ---------------- DUEL FORGE DRAWER ---------------- */
    function initDuelForgeUI() {
        const grid = $('duel-slots-grid');
        if (!grid) return;
        grid.textContent = '';

        const initial = D.duelPreset('c1_mix').ids;
        for (let slot = 0; slot < 5; slot++) {
            const field = document.createElement('div');
            field.className = 'duel-slot-field';
            const lbl = document.createElement('label');
            lbl.setAttribute('for', `duel-slot-${slot}`);
            lbl.textContent = `Paragraph ${slot + 1}`;
            const sel = document.createElement('select');
            sel.id = `duel-slot-${slot}`;
            sel.className = 'duel-slot-select';

            D.acts.forEach((actMeta) => {
                const grp = document.createElement('optgroup');
                grp.label = actMeta.title;
                D.allParagraphs.filter((p) => p.act === actMeta.act).forEach((para) => {
                    const opt = document.createElement('option');
                    opt.value = para.id;
                    opt.textContent = `${para.id.toUpperCase()} · ${para.title} (${para.cefr})`;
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
        const sels = Array.from(document.querySelectorAll('#duel-slots-grid .duel-slot-select'));
        return sels.map((s) => s.value);
    }

    function applyDuelPreset(presetKey) {
        const preset = D.duelPreset(presetKey);
        const sels = Array.from(document.querySelectorAll('#duel-slots-grid .duel-slot-select'));
        preset.ids.forEach((id, idx) => {
            if (sels[idx]) sels[idx].value = id;
        });
        setFeedback($('duel-forge-status'), '', '');
        updateDuelPreview();
    }

    function updateDuelPreview() {
        const preview = $('duel-preview-list');
        if (!preview || preview.classList.contains('hidden')) return;
        preview.textContent = '';
        const ids = getSelectedDuelIds();
        ids.forEach((id, idx) => {
            const p = D.findById(id);
            if (!p) return;
            const line = document.createElement('div');
            line.textContent = `${idx + 1}. [${p.cefr}] ${p.title} → ${D.renderCleanModel(p)}`;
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

    /* ---------------- URL ROUTE HANDLING ---------------- */
    function applyUrlRoute() {
        const params = new URLSearchParams(location.search);

        const duelRaw = params.get('duel');
        if (duelRaw !== null) {
            const decoded = D.decodeDuel(duelRaw);
            if (decoded && startDuelMode(decoded)) {
                trackRedPenEvent('redpen_entry', { entry: 'duel' });
                return true;
            }
            currentParagraph = D.allParagraphs[state.currentIdx] || D.allParagraphs[0];
            renderParagraph(false);
            setFeedback($('verdict-feedback'), 'That duel link could not be read: loaded Act I instead.', 'error');
            return true;
        }

        const isSelfTest = params.get('selftest') === '1';
        const mode = (params.get('mode') || '').toLowerCase();
        if (!isSelfTest && (params.get('daily') === '1' || mode === 'daily')) {
            startDailyMode();
            trackRedPenEvent('redpen_entry', { entry: 'daily' });
            return true;
        }
        if (mode === 'audit') {
            setPlayMode('audit');
            trackRedPenEvent('redpen_entry', { entry: 'audit' });
            return true;
        }

        if (params.has('act')) {
            const actNum = parseInt(params.get('act'), 10);
            if (actNum >= 1 && actNum <= D.acts.length) {
                jumpToAct(actNum);
                trackRedPenEvent('redpen_entry', { entry: `act_${actNum}` });
                return true;
            }
        }

        return false;
    }

    /* ---------------- ?selftest=1 ---------------- */
    function runSelfTest() {
        const out = document.createElement('pre');
        out.id = 'selftest';
        const checks = [];
        const recordCheck = (name, ok, detail) => {
            checks.push({ name, pass: Boolean(ok), detail });
        };

        const dataRes = D.dataTests();
        recordCheck('data_tests', dataRes.pass, dataRes.lines.join(' | '));
        let pass = dataRes.pass;
        const lines = ['RED-PEN SPEED-RUN SELFTEST'].concat(dataRes.lines);

        let savedRawStorage = null;
        let savedBestStorage = null;
        let savedStudyDaysStorage = null;
        try { savedRawStorage = localStorage.getItem(STORAGE_KEY); } catch (_) {}
        try { savedBestStorage = localStorage.getItem(BEST_STORAGE_KEY); } catch (_) {}
        try { savedStudyDaysStorage = localStorage.getItem(STUDY_DAYS_KEY); } catch (_) {}
        const savedStateJson = JSON.stringify(state);
        const savedBestJson = JSON.stringify(bestRecords);

        inSelfTest = true;
        exitSpecialModes();
        bestRecords = ensureBestRecords(null);

        try {
            // 1. Default 90s Speed-Run UI check
            playMode = 'speedrun';
            resetRunSession();
            state.currentIdx = 0;
            currentParagraph = D.allParagraphs[0];
            renderParagraph(false);

            const defaultUiOk = $('hud-timer').textContent.includes('90.0s') &&
                document.querySelectorAll('#prose-sheet .rp-span').length === 3 &&
                document.querySelectorAll('.verdict-btn').length === 3 &&
                Boolean($('progress-ribbon-fill'));
            recordCheck('speedrun_default_ui', defaultUiOk, $('hud-timer').textContent);
            if (!defaultUiOk) {
                pass = false;
                lines.push('FAIL default 90.0s Speed-Run UI check');
            }

            // 2. Untimed Desk Audit across ALL 30 paragraphs (90 spans)
            setPlayMode('audit');
            let solvedAllSpans = 0;
            let modelMatches = 0;

            for (let idx = 0; idx < D.allParagraphs.length; idx++) {
                const p = D.allParagraphs[idx];
                state.currentIdx = idx;
                currentParagraph = p;
                renderParagraph(false);

                for (let s = 0; s < p.spans.length; s++) {
                    selectSpan(s, false);
                    const sp = p.spans[s];
                    const ok = judgeActiveSpan(sp.verdict);
                    if (ok) solvedAllSpans++;
                    if ($('desk-note-card').classList.contains('hidden') ||
                        $('desk-grammar-tag').textContent !== sp.grammarLabel) {
                        pass = false;
                        lines.push(`FAIL ${sp.id}: Desk Audit note card mismatch`);
                    }
                }

                // Reveal Structural Blueprint + Cambridge Model
                toggleBlueprint(true, true);
                const expectedModel = `✔ Cambridge Model: ${D.renderCleanModel(p)}`;
                if (!$('blueprint-model-output').classList.contains('hidden') &&
                    $('blueprint-model-output').textContent === expectedModel) {
                    modelMatches++;
                } else {
                    pass = false;
                    lines.push(`FAIL ${p.id}: Cambridge Model output mismatch`);
                }
            }
            const audit90Ok = solvedAllSpans === 90 && modelMatches === 30;
            recordCheck('desk_audit_all_90', audit90Ok, `${solvedAllSpans}/90 spans, ${modelMatches}/30 models`);
            lines.push(`(e2e) Desk Audit solved ${solvedAllSpans}/90 spans and matched ${modelMatches}/30 Cambridge Models`);

            // 2b. Act V direct jump, stamping, Clean Sweep Seal & Personal Best persistence
            setPlayMode('audit');
            jumpToAct(5);
            const act5LoadedOk = currentParagraph && currentParagraph.act === 5 && currentParagraph.id === 'p5a' &&
                $('para-meta-tag').textContent.includes('ACT V');
            const act5Paras = D.allParagraphs.filter((p) => p.act === 5);
            let act5Stamped = 0;
            for (let i = 0; i < act5Paras.length; i++) {
                const p5 = act5Paras[i];
                state.currentIdx = D.allParagraphs.findIndex((item) => item.id === p5.id);
                currentParagraph = p5;
                renderParagraph(false);
                for (let s = 0; s < p5.spans.length; s++) {
                    selectSpan(s, false);
                    if (judgeActiveSpan(p5.spans[s].verdict)) act5Stamped++;
                }
            }
            openRecapModal('audit');
            saveBestRecords(true);
            let storedBestParsed = null;
            try { storedBestParsed = JSON.parse(localStorage.getItem(BEST_STORAGE_KEY) || 'null'); } catch (_) {}
            const sealVisible = !$('recap-clean-sweep-seal').classList.contains('hidden') &&
                $('recap-clean-sweep-seal').textContent.includes('CLEAN SWEEP');
            const prStripVisible = Boolean($('recap-personal-record') && $('recap-personal-record').textContent.includes('Best Score'));
            const bestPersistedOk = Boolean(storedBestParsed && storedBestParsed.bestScore === 15 &&
                storedBestParsed.bestStreak === 15 && storedBestParsed.cleanSweeps === 1);
            const act5AndSealOk = act5LoadedOk && act5Stamped === 15 && sealVisible && prStripVisible && bestPersistedOk;
            recordCheck('act5_clean_sweep_and_best', act5AndSealOk, `loaded=${act5LoadedOk}, stamped=${act5Stamped}/15, seal=${sealVisible}, best=${JSON.stringify(storedBestParsed)}`);
            if (!act5AndSealOk) {
                pass = false;
                lines.push(`FAIL Act V / Clean Sweep Seal / gm_redpen_best_v1 check`);
            }
            closeRecapModal(false);

            // 2c. Act VI direct jump, 15-span sweep & Clean Sweep Seal scope
            setPlayMode('audit');
            jumpToAct(6);
            const act6LoadedOk = currentParagraph && currentParagraph.act === 6 && currentParagraph.id === 'p6a' &&
                $('para-meta-tag').textContent.includes('ACT VI');
            const act6Paras = D.allParagraphs.filter((p) => p.act === 6);
            let act6Stamped = 0;
            for (let i = 0; i < act6Paras.length; i++) {
                const p6 = act6Paras[i];
                state.currentIdx = D.allParagraphs.findIndex((item) => item.id === p6.id);
                currentParagraph = p6;
                renderParagraph(false);
                for (let s = 0; s < p6.spans.length; s++) {
                    selectSpan(s, false);
                    if (judgeActiveSpan(p6.spans[s].verdict)) act6Stamped++;
                }
            }
            openRecapModal('audit');
            const act6SealOk = !$('recap-clean-sweep-seal').classList.contains('hidden') &&
                $('clean-sweep-eyebrow').textContent.includes('Act VI');
            const act6Ok = act6LoadedOk && act6Stamped === 15 && act6SealOk;
            recordCheck('act6_policy_sweep', act6Ok, `loaded=${act6LoadedOk}, stamped=${act6Stamped}/15, seal=${act6SealOk}`);
            if (!act6Ok) {
                pass = false;
                lines.push('FAIL Act VI direct jump / 15-span sweep / Clean Sweep check');
            }
            closeRecapModal(false);

            // 3. Restraint Penalty check: flagging a 'natural' span as 'error' drops Restraint below 100%
            setPlayMode('speedrun');
            state.currentIdx = 0;
            currentParagraph = D.allParagraphs[0]; // p1a-1 is 'natural'
            renderParagraph(false);
            selectSpan(0, false);
            judgeActiveSpan('error');
            const mAfterPenalty = computeMetrics();
            const restraintOk = mAfterPenalty.falseAlarms === 1 && mAfterPenalty.restraintPct === 0 &&
                $('restraint-display').textContent.includes('0%');
            recordCheck('restraint_penalty', restraintOk, `restraintPct=${mAfterPenalty.restraintPct}, falseAlarms=${mAfterPenalty.falseAlarms}`);
            if (!restraintOk) {
                pass = false;
                lines.push(`FAIL restraint penalty check: ${JSON.stringify(mAfterPenalty)}`);
            }

            // 4. Keyboard navigation (ArrowRight/ArrowLeft + keys '1','2','3' and 'e','s','n')
            setPlayMode('speedrun');
            state.currentIdx = 0;
            currentParagraph = D.allParagraphs[0];
            renderParagraph(false);
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
            const movedRight = activeSpanIdx === 1;
            document.dispatchEvent(new KeyboardEvent('keydown', { key: '2', bubbles: true })); // p1a-2 is 'spoken'
            const kbJudged = Boolean(judgmentsBySpanId['p1a-2'] && judgmentsBySpanId['p1a-2'].correct);
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'e', bubbles: true })); // p1a-3 is 'error'
            const letterJudged = Boolean(judgmentsBySpanId['p1a-3'] && judgmentsBySpanId['p1a-3'].correct);
            recordCheck('keyboard_nav_and_verdicts', movedRight && kbJudged && letterJudged, `movedRight=${movedRight}, kbJudged=${kbJudged}, letterJudged=${letterJudged}`);
            if (!movedRight || !kbJudged || !letterJudged) {
                pass = false;
                lines.push(`FAIL keyboard nav/verdict check (movedRight=${movedRight}, kbJudged=${kbJudged}, letterJudged=${letterJudged})`);
            }

            // 5. Speed-Run Finish, <del>/<ins> Proof Sheet Modal & Re-Edit Missed Spans Loop
            selectSpan(0, false);
            judgeActiveSpan('error'); // deliberate miss on p1a-1 ('natural')
            finishSprintNow();
            const ledgerRows = document.querySelectorAll('#recap-step-list .recap-step-row');
            const ledgerHasDelIns = document.querySelectorAll('#recap-step-list del, #recap-step-list ins').length >= 2;
            const retryBtnReady = !$('btn-retry-missed').classList.contains('hidden');
            const modalOk = $('recap-modal').classList.contains('open') && ledgerRows.length >= 1 && ledgerHasDelIns && retryBtnReady;
            recordCheck('speedrun_recap_ledger', modalOk, `rows=${ledgerRows.length}, delIns=${ledgerHasDelIns}, retryBtn=${retryBtnReady}`);
            if (!modalOk) {
                pass = false;
                lines.push('FAIL Speed-Run proof sheet modal / <del><ins> / retry button check');
            }
            const startedRetry = startRetryMissedMode(lastMissedEntries);
            const retrySolved = startedRetry && retryActive && judgeActiveSpan('natural');
            recordCheck('retry_missed_loop', retrySolved, `started=${startedRetry}, solved=${retrySolved}`);
            if (!retrySolved) {
                pass = false;
                lines.push('FAIL Re-Edit Missed Spans retry loop check');
            }
            closeRecapModal(false);

            // 6. Daily 5 Mode & Share Result Card check
            startDailyMode();
            const shareCardSample = buildShareResultText('daily');
            const shareCardOk = shareCardSample.includes('Red-Pen Speed-Run') &&
                shareCardSample.includes('?daily=1') &&
                !shareCardSample.includes(String.fromCharCode(8212)) &&
                /[🟩🟨🟥]/.test(shareCardSample);
            const dailyOk = dailyActive && dailyData && dailyData.steps.length === 5 &&
                $('mode-badge').textContent.includes('Daily 1/5') && shareCardOk;
            recordCheck('daily_5_mode', dailyOk, dailyData ? dailyData.seed : 'none');
            if (!dailyOk) {
                pass = false;
                lines.push('FAIL Daily 5 mode / Share Result Card check');
            }

            // 7. Timed Duel Mode + Encode/Decode + Verdict check (anonymised name 'Tester')
            const tok = D.encodeDuel({ ids: ['p1a', 'p2b', 'p3d', 'p5e', 'p6a'], correct: 14, restraint: 100, sec: 58, by: 'Tester' });
            const parsedDuel = D.decodeDuel(tok);
            startDuelMode(parsedDuel);
            const duelBannerOk = duelActive && !$('duel-target-banner').classList.contains('hidden') &&
                $('duel-target-banner').textContent.includes('Tester');
            for (let stepIdx = 0; stepIdx < duelSpec.steps.length; stepIdx++) {
                const dp = duelSpec.steps[stepIdx].paragraph;
                duelStep = stepIdx;
                currentParagraph = dp;
                renderParagraph(false);
                for (let s = 0; s < 3; s++) {
                    selectSpan(s, false);
                    judgeActiveSpan(dp.spans[s].verdict);
                }
            }
            const duelDoneOk = duelBannerOk && sprintFinished && duelTurnStartedAt === null &&
                $('recap-modal').classList.contains('open') &&
                !$('btn-copy-duel').classList.contains('hidden');
            recordCheck('duel_mode_and_verdict', duelDoneOk, $('recap-verdict').textContent);
            if (!duelDoneOk) {
                pass = false;
                lines.push('FAIL Timed Duel mode / verdict / recap modal check');
            }
            closeRecapModal(false);

            // 8. Field Guide Drawer (G/Esc + text input guard + Copy Field Guide) & Flow Streak Tiers
            setPlayMode('speedrun');
            state.currentIdx = 0;
            currentParagraph = D.allParagraphs[0];
            renderParagraph(false);

            // Verify G is ignored while typing inside text input
            const nameInput = $('player-name-input');
            let inputGuardOk = true;
            if (nameInput) {
                nameInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'g', bubbles: true }));
                inputGuardOk = !isFieldGuideOpen();
            }
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'g', bubbles: true }));
            const fgOpenedByKey = isFieldGuideOpen() &&
                document.querySelectorAll('#field-guide-list .fg-card').length === 3;
            const fgCopyText = buildFieldGuideCopyText();
            const fgZeroEmDash = !fgCopyText.includes(String.fromCharCode(8212)) &&
                fgCopyText.includes('Genuine Grammar Error') &&
                fgCopyText.includes('Spoken / Register Slip') &&
                fgCopyText.includes('Natural C1 Restraint');
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            const fgClosedByEsc = !isFieldGuideOpen();
            const fieldGuideOk = inputGuardOk && fgOpenedByKey && fgZeroEmDash && fgClosedByEsc;
            recordCheck('field_guide_drawer', fieldGuideOk, `guard=${inputGuardOk}, open=${fgOpenedByKey}, zeroEmDash=${fgZeroEmDash}, esc=${fgClosedByEsc}`);
            if (!fieldGuideOk) {
                pass = false;
                lines.push('FAIL Red-Pen Diagnostic Field Guide drawer / G-Esc / input guard check');
            }

            // Flow Streak Badge tier check (3x Sharp Eye, 5x Press Desk Flow, 10x Chief Sub-Editor)
            comboStreak = 3;
            refreshHud(false, true);
            const t3Ok = $('flow-streak-badge') && !$('flow-streak-badge').classList.contains('hidden') &&
                $('flow-streak-badge').textContent.includes('3x Sharp Eye');
            comboStreak = 5;
            refreshHud(false, true);
            const t5Ok = $('flow-streak-badge') && $('flow-streak-badge').textContent.includes('5x Press Desk Flow');
            comboStreak = 10;
            refreshHud(false, true);
            const t10Ok = $('flow-streak-badge') && $('flow-streak-badge').textContent.includes('10x Chief Sub-Editor');
            const flowBadgeOk = Boolean(t3Ok && t5Ok && t10Ok);
            recordCheck('flow_streak_tiers', flowBadgeOk, `t3=${t3Ok}, t5=${t5Ok}, t10=${t10Ok}`);
            if (!flowBadgeOk) {
                pass = false;
                lines.push('FAIL Sub-Editor Flow Streak Badge tier check');
            }

            // 9. Clean screen-share guard (?wl=1)
            syncCleanModeUI(true);
            const wlHidden = $('belfast-desk-strip').classList.contains('hidden');
            syncCleanModeUI(false);
            recordCheck('wl_screenshare_guard', wlHidden, `hidden=${wlHidden}`);
            if (!wlHidden) {
                pass = false;
                lines.push('FAIL clean screenshare guard did not hide #belfast-desk-strip');
            }
        } catch (err) {
            pass = false;
            lines.push('FAIL runtime error: ' + err.message);
            recordCheck('runtime_exception', false, err.message);
        }

        // Restore clean state without touching real localStorage
        exitSpecialModes();
        playMode = 'speedrun';
        resetRunSession();
        inSelfTest = false;
        state = ensureState(JSON.parse(savedStateJson));
        bestRecords = ensureBestRecords(JSON.parse(savedBestJson));
        try {
            if (savedRawStorage === null) localStorage.removeItem(STORAGE_KEY);
            else localStorage.setItem(STORAGE_KEY, savedRawStorage);
            if (savedBestStorage === null) localStorage.removeItem(BEST_STORAGE_KEY);
            else localStorage.setItem(BEST_STORAGE_KEY, savedBestStorage);
            if (savedStudyDaysStorage === null) localStorage.removeItem(STUDY_DAYS_KEY);
            else localStorage.setItem(STUDY_DAYS_KEY, savedStudyDaysStorage);
        } catch (_) {}
        syncCleanModeUI();
        currentParagraph = D.allParagraphs[state.currentIdx] || D.allParagraphs[0];
        renderParagraph(false);

        lines.push(pass ? 'RESULT: PASS' : 'RESULT: FAIL');
        window.__SELFTEST_RESULT__ = { pass, checks };

        out.textContent = lines.join('\n');
        out.dataset.pass = pass ? 'true' : 'false';
        out.style.cssText = `white-space:pre-wrap;background:#1c1917;color:${pass ? '#34d399' : '#fda4af'};padding:14px;border-radius:10px;font-family:monospace;font-size:12px;margin:16px auto;max-width:920px;border:2px solid ${pass ? '#047857' : '#b91c34'};`;
        document.body.appendChild(out);
    }

    /* ---------------- BOOT & EVENT WIRING ---------------- */
    document.addEventListener('DOMContentLoaded', () => {
        loadState();
        loadBestRecords();
        syncCleanModeUI();

        try {
            new MutationObserver(() => syncCleanModeUI()).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        } catch (_) {}
        window.addEventListener('storage', (e) => {
            if (e.key === CLEAN_KEY) syncCleanModeUI();
        });

        initDuelForgeUI();
        initFieldGuideUI();

        if ($('field-guide-btn')) {
            $('field-guide-btn').addEventListener('click', () => toggleFieldGuide());
        }
        if ($('btn-close-field-guide')) {
            $('btn-close-field-guide').addEventListener('click', closeFieldGuide);
        }
        if ($('btn-done-field-guide')) {
            $('btn-done-field-guide').addEventListener('click', closeFieldGuide);
        }
        if ($('btn-copy-field-guide')) {
            $('btn-copy-field-guide').addEventListener('click', copyFieldGuide);
        }
        if ($('field-guide-modal')) {
            $('field-guide-modal').addEventListener('click', (e) => {
                if (e.target === $('field-guide-modal')) {
                    closeFieldGuide();
                }
            });
        }

        if ($('player-name-input')) {
            $('player-name-input').value = state.playerName || '';
            $('player-name-input').addEventListener('input', () => {
                state.playerName = $('player-name-input').value.replace(/[^A-Za-z0-9 _.-]/g, '').trim().slice(0, 18);
                saveState();
            });
        }

        if ($('audio-toggle')) {
            $('audio-toggle').addEventListener('click', () => toggleAudio(false));
        }

        if ($('daily-seed-btn')) $('daily-seed-btn').addEventListener('click', startDailyMode);
        if ($('duel-forge-btn')) $('duel-forge-btn').addEventListener('click', () => toggleDuelDrawer());
        if ($('duel-forge-close')) $('duel-forge-close').addEventListener('click', () => toggleDuelDrawer(false));

        if ($('exit-mode-btn')) {
            $('exit-mode-btn').addEventListener('click', () => {
                exitSpecialModes();
                playMode = 'speedrun';
                resetRunSession();
                currentParagraph = D.allParagraphs[state.currentIdx] || D.allParagraphs[0];
                renderParagraph(false);
            });
        }

        document.querySelectorAll('#act-jump-bar .act-pill').forEach((btn) => {
            btn.addEventListener('click', () => {
                const playAttr = btn.dataset.playmode || '';
                const actNum = parseInt(btn.dataset.act || '', 10);
                if (playAttr) {
                    setPlayMode(playAttr);
                } else if (!Number.isNaN(actNum)) {
                    jumpToAct(actNum);
                } else if (btn.dataset.mode === 'daily') {
                    startDailyMode();
                } else if (btn.dataset.mode === 'duel') {
                    toggleDuelDrawer();
                }
            });
        });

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
                $('duel-preview-toggle').textContent = willShow ? '🙈 Hide clean models' : '👁️ Show clean models';
                updateDuelPreview();
            });
        }

        if ($('btn-copy-instant-duel')) {
            $('btn-copy-instant-duel').addEventListener('click', () => {
                const uniqueIds = [...new Set(getSelectedDuelIds())];
                if (uniqueIds.length < 3) {
                    setFeedback($('duel-forge-status'), 'Choose at least 3 distinct paragraphs for a duel.', 'error');
                    return;
                }
                const tok = D.encodeDuel({ ids: uniqueIds, correct: 0, restraint: 100, sec: 0, by: state.playerName });
                if (!tok) {
                    setFeedback($('duel-forge-status'), 'Select 3 to 5 distinct paragraphs.', 'error');
                    return;
                }
                const url = buildDuelUrl(tok);
                copyTextWithFallback(url, () => {
                    setFeedback($('duel-forge-status'), '✓ Instant duel link copied!', 'success');
                });
            });
        }

        if ($('btn-start-duel')) {
            $('btn-start-duel').addEventListener('click', () => {
                const uniqueIds = [...new Set(getSelectedDuelIds())];
                if (uniqueIds.length < 3) {
                    setFeedback($('duel-forge-status'), 'Choose at least 3 distinct paragraphs to start.', 'error');
                    return;
                }
                const tok = D.encodeDuel({ ids: uniqueIds, correct: 0, restraint: 100, sec: 0, by: state.playerName });
                const spec = D.decodeDuel(tok);
                if (spec) startDuelMode(spec);
            });
        }

        if ($('btn-start-sprint')) $('btn-start-sprint').addEventListener('click', startSprintTimer);
        if ($('btn-verdict-error')) $('btn-verdict-error').addEventListener('click', () => judgeActiveSpan('error'));
        if ($('btn-verdict-spoken')) $('btn-verdict-spoken').addEventListener('click', () => judgeActiveSpan('spoken'));
        if ($('btn-verdict-natural')) $('btn-verdict-natural').addEventListener('click', () => judgeActiveSpan('natural'));

        if ($('btn-prev')) $('btn-prev').addEventListener('click', prevParagraph);
        if ($('btn-next')) $('btn-next').addEventListener('click', nextParagraph);
        if ($('btn-restart')) $('btn-restart').addEventListener('click', restartCurrentRun);
        if ($('btn-finish-early')) {
            $('btn-finish-early').addEventListener('click', () => {
                if (retryActive) {
                    sprintFinished = true;
                    openRecapModal('retry');
                } else if (duelActive) {
                    pauseDuelTimer();
                    sprintFinished = true;
                    openRecapModal('duel');
                } else if (dailyActive || playMode === 'speedrun') {
                    finishSprintNow();
                } else {
                    openRecapModal('audit');
                }
            });
        }

        if ($('btn-blueprint')) $('btn-blueprint').addEventListener('click', () => toggleBlueprint());
        if ($('btn-reveal-model')) {
            $('btn-reveal-model').addEventListener('click', () => {
                updateBlueprintCard(true);
                sfx('penTick');
            });
        }

        if ($('btn-retry-missed')) {
            $('btn-retry-missed').addEventListener('click', () => {
                startRetryMissedMode(lastMissedEntries);
            });
        }

        if ($('btn-replay-sprint')) {
            $('btn-replay-sprint').addEventListener('click', () => {
                closeRecapModal(false);
                if (duelActive && duelSpec) startDuelMode(duelSpec);
                else if (dailyActive) startDailyMode();
                else setPlayMode('speedrun');
            });
        }
        if ($('btn-switch-audit')) {
            $('btn-switch-audit').addEventListener('click', () => {
                closeRecapModal(false);
                setPlayMode('audit');
            });
        }
        if ($('btn-copy-study-notes')) $('btn-copy-study-notes').addEventListener('click', () => copyStudyNotes('btn-copy-study-notes'));
        if ($('btn-share-result')) $('btn-share-result').addEventListener('click', () => shareResultCard('btn-share-result'));
        if ($('btn-copy-desk-notes')) $('btn-copy-desk-notes').addEventListener('click', () => copyStudyNotes('btn-copy-desk-notes'));
        if ($('btn-copy-daily')) $('btn-copy-daily').addEventListener('click', copyDailyResult);
        if ($('btn-copy-duel')) $('btn-copy-duel').addEventListener('click', copyCounterDuelLink);
        if ($('btn-open-diagnostic')) $('btn-open-diagnostic').addEventListener('click', openDiagnosticFromRecap);
        if ($('btn-close-recap')) $('btn-close-recap').addEventListener('click', () => closeRecapModal(true));

        /* ---------------- BELFAST DESK INLINE DRAWER ---------------- */
        function syncRedPenDeskContext() {
            const summaryEl = $('redpen-desk-active-summary');
            const ctxHidden = $('redpen-desk-context-hidden');
            const dossierEl = $('redpen-desk-dossier');
            const p = currentParagraph;
            const m = computeMetrics();
            const paraLabel = p ? `${p.genre} · ${p.title}` : 'Red-Pen Speed-Run';
            const scoreLabel = `Judged ${m.totalJudged} · Restraint ${m.restraintPct}% · Precision ${m.precisionPct}%`;
            if (summaryEl) summaryEl.textContent = `${paraLabel} · ${scoreLabel}`;
            if (ctxHidden) ctxHidden.value = `${paraLabel} | ${scoreLabel}`;
            if (dossierEl) {
                let dossierVal = '';
                try {
                    if (window.CandidateDossier && typeof window.CandidateDossier.getSummary === 'function') {
                        const ds = window.CandidateDossier.getSummary();
                        if (ds && ds.playedCategories > 0) {
                            dossierVal = `${ds.code} | ${ds.cefrBand} | Focus: ${ds.weakestSkill || 'Register Control'}`;
                        }
                    }
                } catch (_) {}
                dossierEl.value = dossierVal;
            }
        }

        const toggleDeskBtn = $('btn-toggle-redpen-desk');
        const deskDrawer = $('redpen-desk-drawer');
        if (toggleDeskBtn && deskDrawer) {
            toggleDeskBtn.addEventListener('click', () => {
                const willOpen = deskDrawer.classList.contains('hidden');
                deskDrawer.classList.toggle('hidden', !willOpen);
                toggleDeskBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
                if (willOpen) {
                    syncRedPenDeskContext();
                    const msgEl = $('redpen-desk-message');
                    if (msgEl) msgEl.focus();
                }
            });
        }

        const redPenDeskForm = $('redpen-desk-form');
        if (redPenDeskForm) {
            redPenDeskForm.addEventListener('submit', async (e) => {
                if (typeof window.fetch !== 'function' || typeof window.FormData !== 'function') return;
                e.preventDefault();
                if (redPenDeskForm.dataset.submitting === 'true') return;

                const gotcha = redPenDeskForm.querySelector('input[name="_gotcha"]');
                const statusEl = $('redpen-desk-status');
                const submitBtn = $('redpen-desk-submit');
                const origText = submitBtn ? submitBtn.textContent : 'Send to My Desk →';

                if (gotcha && gotcha.value.trim()) {
                    if (statusEl) {
                        statusEl.className = 'desk-form-status is-success';
                        statusEl.textContent = 'Sent to my desk: thank you.';
                    }
                    return;
                }

                syncRedPenDeskContext();
                redPenDeskForm.dataset.submitting = 'true';
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Sending...';
                }
                if (statusEl) {
                    statusEl.className = 'desk-form-status';
                    statusEl.textContent = '';
                }

                try {
                    const res = await fetch(redPenDeskForm.action || 'https://formspree.io/f/mvkgrwvj', {
                        method: 'POST',
                        body: new FormData(redPenDeskForm),
                        headers: { Accept: 'application/json' }
                    });
                    if (!res.ok) throw new Error('Request failed');
                    if (statusEl) {
                        statusEl.className = 'desk-form-status is-success';
                        statusEl.textContent = 'Received at my desk in Northern Ireland. I will send a sentence-level Error vs Style note back within 24 hours.';
                    }
                    if (submitBtn) submitBtn.textContent = 'Sent to My Desk ✓';
                    trackRedPenEvent('desk_dropbox_submitted', { tool: 'red_pen_speedrun' });
                } catch (_) {
                    if (statusEl) {
                        statusEl.className = 'desk-form-status is-error';
                        statusEl.innerHTML = 'Something stopped the form from sending. Please try again, or email me at <a href="mailto:gareth@garethenglish.com?subject=Red-Pen%20Error%20vs%20Style%20Check" style="color:inherit;text-decoration:underline;font-weight:700;">gareth@garethenglish.com</a>.';
                    }
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = origText;
                    }
                } finally {
                    redPenDeskForm.dataset.submitting = 'false';
                }
            });
        }

        // Keyboard shortcuts: 1/E=Error, 2/S=Spoken, 3/N=Natural, ArrowLeft/Right & Tab, Enter/Space next, G guide, M mute
        document.addEventListener('keydown', (e) => {
            if (isFieldGuideOpen()) {
                const fgModal = $('field-guide-modal');
                if (e.key === 'Escape' || (!e.ctrlKey && !e.altKey && !e.metaKey && (e.key === 'g' || e.key === 'G'))) {
                    e.preventDefault();
                    closeFieldGuide();
                    return;
                }
                if (e.key === 'Tab' && fgModal) {
                    const focusables = Array.from(fgModal.querySelectorAll('button:not(.hidden):not([disabled]), a[href]:not(.hidden)'));
                    if (focusables.length > 0) {
                        const first = focusables[0];
                        const last = focusables[focusables.length - 1];
                        if (e.shiftKey && document.activeElement === first) {
                            e.preventDefault();
                            last.focus();
                        } else if (!e.shiftKey && document.activeElement === last) {
                            e.preventDefault();
                            first.focus();
                        }
                    }
                }
                return;
            }
            const modal = $('recap-modal');
            if (modal && modal.classList.contains('open')) {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    closeRecapModal(true);
                    return;
                }
                if (e.key === 'Tab') {
                    const focusables = Array.from(modal.querySelectorAll('button:not(.hidden):not([disabled]), a[href]:not(.hidden)'));
                    if (focusables.length > 0) {
                        const first = focusables[0];
                        const last = focusables[focusables.length - 1];
                        if (e.shiftKey && document.activeElement === first) {
                            e.preventDefault();
                            last.focus();
                        } else if (!e.shiftKey && document.activeElement === last) {
                            e.preventDefault();
                            first.focus();
                        }
                    }
                }
                return;
            }
            if (e.ctrlKey || e.altKey || e.metaKey) return;
            const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;

            const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;

            if (k === 'g') {
                e.preventDefault();
                toggleFieldGuide();
                return;
            }

            if (k === '1' || k === 'e') {
                e.preventDefault();
                flashVerdictKey('btn-verdict-error');
                judgeActiveSpan('error');
                return;
            }
            if (k === '2' || k === 's') {
                e.preventDefault();
                flashVerdictKey('btn-verdict-spoken');
                judgeActiveSpan('spoken');
                return;
            }
            if (k === '3' || k === 'n') {
                e.preventDefault();
                flashVerdictKey('btn-verdict-natural');
                judgeActiveSpan('natural');
                return;
            }
            if (k === 'm') {
                e.preventDefault();
                toggleAudio(true);
                return;
            }
            if (k === 'ArrowRight' || k === 'ArrowDown') {
                e.preventDefault();
                const selectable = selectableSpanIndices(currentParagraph);
                if (selectable.length > 0) {
                    const pos = selectable.indexOf(activeSpanIdx);
                    const nextIdx = selectable[(pos + 1 + selectable.length) % selectable.length];
                    selectSpan(nextIdx, true);
                    sfx('penTick');
                }
                return;
            }
            if (k === 'ArrowLeft' || k === 'ArrowUp') {
                e.preventDefault();
                const selectable = selectableSpanIndices(currentParagraph);
                if (selectable.length > 0) {
                    const pos = selectable.indexOf(activeSpanIdx);
                    const prevIdx = selectable[(pos - 1 + selectable.length) % selectable.length];
                    selectSpan(prevIdx, true);
                    sfx('penTick');
                }
                return;
            }
            if (k === 'Tab') {
                const isOnSpan = Boolean(e.target && e.target.classList && e.target.classList.contains('rp-span'));
                if (isOnSpan) {
                    const selectable = selectableSpanIndices(currentParagraph);
                    const pos = selectable.indexOf(activeSpanIdx);
                    if (!e.shiftKey && pos >= 0 && pos < selectable.length - 1) {
                        e.preventDefault();
                        selectSpan(selectable[pos + 1], true);
                        sfx('penTick');
                        return;
                    }
                    if (!e.shiftKey && pos === selectable.length - 1) {
                        const firstUnjudged = selectable.find((idx) => !judgmentsBySpanId[currentParagraph.spans[idx].id]);
                        if (typeof firstUnjudged === 'number' && firstUnjudged !== activeSpanIdx) {
                            e.preventDefault();
                            selectSpan(firstUnjudged, true);
                            sfx('penTick');
                            return;
                        }
                    }
                    if (e.shiftKey && pos > 0) {
                        e.preventDefault();
                        selectSpan(selectable[pos - 1], true);
                        sfx('penTick');
                        return;
                    }
                }
                return;
            }
            if ((k === 'Enter' || k === ' ') && !sprintFinished) {
                const isOnSpan = Boolean(e.target && e.target.classList && e.target.classList.contains('rp-span'));
                const targets = selectableSpanIndices(currentParagraph);
                const allTargetsJudged = targets.every((idx) => Boolean(judgmentsBySpanId[currentParagraph.spans[idx].id]));
                const canAdvance = (tag !== 'BUTTON' && tag !== 'A') || (isOnSpan && allTargetsJudged);
                if (canAdvance && $('btn-next') && !$('btn-next').disabled) {
                    e.preventDefault();
                    nextParagraph();
                }
            }
        });

        const routed = applyUrlRoute();
        if (!routed) {
            currentParagraph = D.allParagraphs[state.currentIdx] || D.allParagraphs[0];
            renderParagraph(false);
            trackRedPenEvent('redpen_entry', { entry: 'direct', mode: playMode });
        }

        if (/[?&]selftest=1\b/.test(location.search)) {
            runSelfTest();
        }
    });
})();
