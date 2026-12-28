(function () {
  'use strict';

  /**
   * Off the Record: The Belfast Press-Desk Cross-Examination
   * Client-side C1/C2 Pragmatics & Subtext engine for GarethEnglish.com
   */

  const CASES = [
    {
      id: 'case-01',
      num: 1,
      beat: 'Transport Ministry · Rail Cuts',
      device: 'Agent-Deleting Passive',
      targetIndices: [1, 2],
      stage1Hit: 'Spot on. "Scheduling adjustments" softens outright train cancellations into tidy admin, while "were implemented" strips the minister and board out of the sentence altogether.',
      stage1Miss: 'Look closely at the two highlighted phrases: "scheduling adjustments" disguises cancelled services as a routine tweak, and "were implemented" deletes the human decision-maker.',
      correctOpt: 'b',
      optionFeedback: {
        a: 'Softball. Asking for a leaflet date accepts "scheduling adjustments" at face value and lets the spokesperson dodge accountability.',
        b: 'Surgical C1 pin-down. Using an explicit cleft ("What passengers need to know is who signed off...") restores the missing agent and replaces the euphemism with plain reality.',
        c: 'Aggressive rant. Accusing the minister of "destroying towns" hands them an easy PR exit ("I reject that emotive language") without answering who cut the trains.'
      },
      optionMeta: {
        a: { stamp: 'SOFTBALL \u00B7 SPIN ACCEPTED', tone: 'Too Deferential', evasion: 'Agency Still Hidden', move: 'Timetable Follow-Up' },
        b: { stamp: 'ON THE RECORD \u00B7 PINNED', tone: 'Calm Authority', evasion: 'Agent Restored', move: 'Wh-Cleft Restoration' },
        c: { stamp: 'PR EXIT HANDED', tone: 'Over-Emotive', evasion: 'Pivot Triggered', move: 'Loaded Accusation' }
      }
    },
    {
      id: 'case-02',
      num: 2,
      beat: 'Tech Firm · Data Retention',
      device: 'Non-Denial Denial',
      targetIndices: [1, 4, 6],
      stage1Hit: 'Sharp catch. "Have seen no credible evidence" claims personal ignorance rather than denying the breach; "currently" leaves past leaks untouched; "unauthorised parties" leaves commercial data sales wide open.',
      stage1Miss: 'Check all three escape hatches highlighted above: "have seen no credible evidence" avoids a flat denial, "currently" hides past behaviour, and "unauthorised parties" skirts legal third-party brokers.',
      correctOpt: 'a',
      optionFeedback: {
        a: 'Surgical C2 pin-down. Closing both the timeline gap ("at any point over the past twelve months") and the legal loophole ("whether authorised or not") forces a genuine yes-or-no record.',
        b: 'Softball. Taking "currently" on trust leaves last quarter\'s data transfers and paid partner access completely unexamined.',
        c: 'Aggressive rant. Throwing out "lying to every user" lets the executive pivot to defending their personal integrity instead of answering on data logs.'
      },
      optionMeta: {
        a: { stamp: 'ON THE RECORD \u00B7 PINNED', tone: 'Forensic & Calm', evasion: 'Loophole Sealed', move: 'Present Perfect Scope' },
        b: { stamp: 'SOFTBALL \u00B7 SPIN ACCEPTED', tone: 'Too Deferential', evasion: 'Past Leaks Missed', move: 'Present-Tense Acceptance' },
        c: { stamp: 'PR EXIT HANDED', tone: 'Over-Emotive', evasion: 'Integrity Pivot', move: 'Personal Accusation' }
      }
    },
    {
      id: 'case-03',
      num: 3,
      beat: 'Pharmaceutical · Pricing Inquiry',
      device: 'Strategic Hedging & Weasel Modals',
      targetIndices: [1, 4, 6],
      stage1Hit: 'Cleanly dismantled. Stacking "would generally anticipate", "could conceivably", and "in due course" produces a polished sentence that makes zero binding commitment.',
      stage1Miss: 'Notice the triple hedge stack marked above: "would generally anticipate", "could conceivably", and "in due course" strip away every firm promise, even before the bonus escape clause "all being well".',
      correctOpt: 'c',
      optionFeedback: {
        a: 'Softball. Praising the company\'s "flexibility" rewards a three-layer hedge that promises nothing in writing.',
        b: 'Aggressive rant. Calling the board "greedy" triggers a rehearsed speech on R&D investment rather than pinning down a price ceiling or review date.',
        c: 'Surgical C1 pin-down. Deploying negative inversion ("Not only have you avoided... but you have also...") calmly exposes the triple hedge and demands a concrete date and figure.'
      },
      optionMeta: {
        a: { stamp: 'SOFTBALL \u00B7 SPIN ACCEPTED', tone: 'Too Deferential', evasion: 'Hedge Rewarded', move: 'Polite Concession' },
        b: { stamp: 'PR EXIT HANDED', tone: 'Over-Emotive', evasion: 'R&D Deflection', move: 'Moral Attack' },
        c: { stamp: 'ON THE RECORD \u00B7 PINNED', tone: 'Senior & Firm', evasion: 'Hedge Dismantled', move: 'Negative Inversion' }
      }
    },
    {
      id: 'case-04',
      num: 4,
      beat: 'City Council · Housing Consultation',
      device: 'Loaded Presupposition',
      targetIndices: [0, 2],
      stage1Hit: 'Right on the money. "Given that" acts as a presupposition trigger, smuggling "have already welcomed" into the sentence as settled public consent when no ballot has taken place.',
      stage1Miss: 'Look at the opening clause: "Given that" frames the statement as an agreed premise, sneaking "have already welcomed" past listeners as though residents had already voted yes.',
      correctOpt: 'b',
      optionFeedback: {
        a: 'Softball. Asking when the bulldozers start swallows the council\'s false premise that residents already endorsed demolition.',
        b: 'Surgical C1/C2 pin-down. Directly challenging the smuggled premise ("Before we discuss demolition, on what evidence do you claim...") forces the spokesperson to produce proof they do not have.',
        c: 'Aggressive rant. Shouting "nobody wants your concrete blocks" lets the spokesperson cite two supportive letters and paint you as partisan.'
      },
      optionMeta: {
        a: { stamp: 'SOFTBALL \u00B7 SPIN ACCEPTED', tone: 'Too Deferential', evasion: 'False Premise Bought', move: 'Timeline Question' },
        b: { stamp: 'ON THE RECORD \u00B7 PINNED', tone: 'Measured & Direct', evasion: 'Premise Detached', move: 'Evidence Check' },
        c: { stamp: 'PR EXIT HANDED', tone: 'Over-Emotive', evasion: 'Partisan Label', move: 'Sweeping Claim' }
      }
    },
    {
      id: 'case-05',
      num: 5,
      beat: 'Banking · Compliance Hearing',
      device: 'Scope-Shifting Deflection',
      targetIndices: [0, 3, 5],
      stage1Hit: 'Textbook spot. "What really matters here is" hijacks the focus with a Wh-cleft, "rather than" dismisses scrutiny, and "isolated historical anomalies" shrinks systemic failures into tiny ancient footnotes.',
      stage1Miss: 'Trace the pivot across all three highlighted parts: the cleft "What really matters here is" shifts the spotlight, "rather than" brushes off the audit, and "isolated historical anomalies" minimises repeated breaches.',
      correctOpt: 'a',
      optionFeedback: {
        a: 'Surgical C1/C2 pin-down. Granting the harmless premise briefly ("Nobody is questioning branch staff...") removes their shield, then locks the hearing back onto the systemic compliance breach.',
        b: 'Softball. Following the spokesperson into a tribute to front-line tellers lets the executive skip the audit findings completely.',
        c: 'Aggressive rant. Calling branch staff "part of a rotten culture" plays right into the executive\'s trap, allowing them to posture as the defender of hardworking employees.'
      },
      optionMeta: {
        a: { stamp: 'ON THE RECORD \u00B7 PINNED', tone: 'Fair & Forensic', evasion: 'Agenda Reclaimed', move: 'Concession + Wh-Cleft' },
        b: { stamp: 'SOFTBALL \u00B7 SPIN ACCEPTED', tone: 'Too Deferential', evasion: 'Audit Skipped', move: 'Followed the Pivot' },
        c: { stamp: 'PR EXIT HANDED', tone: 'Over-Emotive', evasion: 'Shield Trap Triggered', move: 'Broadside on Staff' }
      }
    },
    {
      id: 'case-06',
      num: 6,
      beat: 'Energy Utility · Winter Tariff',
      device: 'Euphemistic Nominalisation',
      targetIndices: [0],
      stage1Hit: 'Spot on. "The recalibration of standing charges" freezes an active executive price hike into a bloodless technical noun phrase, turning a bill increase into something that merely "reflects" commitment.',
      stage1Miss: 'Look at the opening noun phrase: "The recalibration of standing charges" turns an active decision ("we are raising household bills") into an abstract noun so nobody appears responsible for the hike.',
      correctOpt: 'c',
      optionFeedback: {
        a: 'Softball. Asking about "grid resilience" lets the spokesperson read out an engineering brochure while households absorb higher standing charges.',
        b: 'Aggressive rant. Accusing the utility of "freezing pensioners out" invites an instant corporate script about hardship funds instead of transparent tariff figures.',
        c: 'Surgical C2 pin-down. Unpacking the nominalisation back into plain active verbs ("In plain English, by how many pounds a year are you raising...") strips away the jargon on the record.'
      },
      optionMeta: {
        a: { stamp: 'SOFTBALL \u00B7 SPIN ACCEPTED', tone: 'Too Deferential', evasion: 'Jargon Unchallenged', move: 'Brochure Follow-Up' },
        b: { stamp: 'PR EXIT HANDED', tone: 'Over-Emotive', evasion: 'PR Script Triggered', move: 'Emotive Rhetoric' },
        c: { stamp: 'ON THE RECORD \u00B7 PINNED', tone: 'Plain & Crisp', evasion: 'Jargon Unpacked', move: 'Active Verb Reset' }
      }
    },
    {
      id: 'case-07',
      num: 7,
      beat: 'Boardroom Finance · Budget Pushback',
      device: 'Blunt & Defensive Register',
      targetIndices: [1, 4],
      stage1Hit: 'Spot on. "You guys clearly have no idea" mixes over-casual address with an irritable dig, while "there is zero chance we are doing this" turns a legitimate resource limit into a rigid ultimatum.',
      stage1Miss: 'Look at the two highlighted register slips: "you guys clearly have no idea" sounds patronising and informal in a finance review, and "there is zero chance we are doing this" closes down negotiation instead of framing a trade-off.',
      correctOpt: 'c',
      optionFeedback: {
        a: 'Over-deferential capitulation. Quietly absorbing unfunded work burns out your team and trains senior stakeholders to ignore capacity limits.',
        b: 'Escalatory threat. Telling Finance to explain a programme collapse to the board turns a resourcing discussion into a turf war.',
        c: 'Restrained C1/C2 executive authority. Grounding the refusal in current commitments ("Given current staffing commitments, we would not be able to...") and offering two structured trade-offs keeps you calm and firmly in control.'
      },
      optionMeta: {
        a: { stamp: 'SCOPE SURRENDERED', tone: 'Too Deferential', evasion: 'Boundary Lost', move: 'Silent Capitulation' },
        b: { stamp: 'TURF WAR TRIGGERED', tone: 'Over-Combative', evasion: 'Bridge Burned', move: 'Threatening Ultimatum' },
        c: { stamp: 'EXECUTIVE AUTHORITY \u00B7 CALIBRATED', tone: 'Restrained & Firm', evasion: 'Boundary Held', move: 'Conditional Trade-Off' }
      }
    },
    {
      id: 'case-08',
      num: 8,
      beat: 'Client Delivery · Missed Deadline',
      device: 'Blame-Shifting & Casual Minimising',
      targetIndices: [0, 2, 4],
      stage1Hit: 'Cleanly flagged. "To be totally honest" raises suspicion before you begin, "a tiny bit" trivialises a six-day contractual breach, and "Legal dragged their feet" looks unprofessional in front of clients.',
      stage1Miss: 'Check all three highlighted register failures: "To be totally honest" is a weak filler, "a tiny bit" downplays a real six-day miss, and "Legal dragged their feet" passes internal blame onto colleagues.',
      correctOpt: 'a',
      optionFeedback: {
        a: 'Calibrated C1/C2 accountability. Owning the missed date in one crisp clause, naming the escalation gap without blaming colleagues, and committing to a timed checkpoint restores executive trust.',
        b: 'Defensive finger-pointing. Throwing the legal desk under the bus in a steering call makes leadership look fragmented and evasive.',
        c: 'Over-casual shrug. Brushing off a six-day contractual slippage with "let us not sweat six days" signals poor governance to senior clients.'
      },
      optionMeta: {
        a: { stamp: 'ACCOUNTABILITY \u00B7 RESTORED', tone: 'Owned & Measured', evasion: 'Trust Rebuilt', move: 'Direct Ownership + Remedy' },
        b: { stamp: 'BLAME SHIFTED', tone: 'Defensive', evasion: 'Credibility Eroded', move: 'Internal Finger-Pointing' },
        c: { stamp: 'RISK TRIVIALISED', tone: 'Over-Casual', evasion: 'Governance Doubt', move: 'Colloquial Brush-Off' }
      }
    },
    {
      id: 'case-09',
      num: 9,
      beat: 'Editorial Board · Peer Review',
      device: 'Personalised Dismissal',
      targetIndices: [1, 4],
      stage1Hit: 'Sharp register catch. "Makes zero sense" is a sweeping, blunt dismissal, and "you clearly skipped" attacks the colleague personally rather than interrogating the sampling design.',
      stage1Miss: 'Notice the two abrasive spots highlighted above: "makes zero sense" dismisses the work outright, and "you clearly skipped" turns a methodological gap into an accusation of carelessness.',
      correctOpt: 'b',
      optionFeedback: {
        a: 'Too soft. Offering vague praise and asking to "glance at" a major sampling flaw hides a serious methodological problem until publication.',
        b: 'Surgical British academic register. Acknowledging a genuine strength first ("While the core research question is well framed...") and expressing "reservations about whether..." delivers a rigorous challenge without personalising it.',
        c: 'Abrasive pile-on. Questioning a peer\'s basic competence guarantees a defensive stalemate instead of a stronger paper.'
      },
      optionMeta: {
        a: { stamp: 'FLAW BURIED', tone: 'Over-Polite', evasion: 'Standards Softened', move: 'Vague Hedge' },
        b: { stamp: 'COLLEGIAL RIGOUR \u00B7 CALIBRATED', tone: 'Measured & Exact', evasion: 'Method Challenged', move: 'Concession + Reservations' },
        c: { stamp: 'ROOM ALIENATED', tone: 'Abrasive', evasion: 'Stalemate Triggered', move: 'Ad Hominem Critique' }
      }
    },
    {
      id: 'case-10',
      num: 10,
      beat: 'Broadcast Interview · Crisis Q&A',
      device: 'Combative Deflection & Slang',
      targetIndices: [0, 2, 4],
      stage1Hit: 'Spot on. Calling a reasonable question a "totally unfair gotcha question" sounds rattled on air, "stuff happens" trivialises customer loss, and "blowing this way out of proportion" alienates listeners instantly.',
      stage1Miss: 'Trace all three broadcast errors highlighted above: attacking the interviewer ("totally unfair gotcha question"), shrugging off an outage with slang ("stuff happens"), and scolding affected customers ("blowing this way out of proportion").',
      correctOpt: 'c',
      optionFeedback: {
        a: 'Evasive PR pivot. Ignoring an overnight outage to plug an autumn product launch sounds robotic and invites an immediate follow-up sting from the presenter.',
        b: 'Hostile studio clash. Arguing with the presenter over headlines turns a fixable technical fault into a damaging personality clip.',
        c: 'Textbook C2 broadcast poise. Validating the presenter\'s scrutiny ("It is entirely fair to press us on..."), stating a clear standard plainly, and naming an automatic customer credit closes the crisis cleanly.'
      },
      optionMeta: {
        a: { stamp: 'PR PIVOT EXPOSED', tone: 'Evasive', evasion: 'Presenter Provoked', move: 'Brand Talking Point' },
        b: { stamp: 'STUDIO CLASH', tone: 'Combative', evasion: 'Headline Worsened', move: 'Hostile Counter-Attack' },
        c: { stamp: 'BROADCAST POISE \u00B7 CALIBRATED', tone: 'Calm & Direct', evasion: 'Crisis Contained', move: 'Validation + Automatic Remedy' }
      }
    }
  ];

  const PRESS_CLOCK_SECONDS = 45;
  const SFX_STORAGE_KEY = 'gm_otr_sfx_muted_v1';
  const BEST_STORAGE_KEY = 'gm_offtherecord_best_v1';
  const STUDY_DAYS_KEY = 'gm_study_days_v1';

  let savedMuted = false;
  try {
    savedMuted = localStorage.getItem(SFX_STORAGE_KEY) === '1';
  } catch (_) {
    savedMuted = false;
  }

  const state = {
    activeIdx: 0,
    sfxEnabled: !savedMuted,
    timedMode: true,
    clockRunning: false,
    clockRemaining: PRESS_CLOCK_SECONDS,
    clockTimerId: null,
    streak: 0,
    bestStreak: 0,
    sessionNewBest: false,
    isRecoveryPass: false,
    recoveryQueue: [],
    cases: CASES.map(() => ({
      selectedTokens: new Set(),
      stage1Done: false,
      stage1Hit: false,
      stage2Done: false,
      stage2Pick: null,
      stage2Hit: false,
      timedBeat: null
    }))
  };

  /* ------------------------------------------------------------------------
     Web Audio Micro-SFX (Synthesized Clicks, Muteable Press-Desk Sounds)
     ------------------------------------------------------------------------ */
  let audioCtx = null;

  function getAudioContext() {
    if (!state.sfxEnabled) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSfx(kind) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    try {
      if (kind === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.035);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.045);
      } else if (kind === 'hit') {
        [523.25, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.065);
          gain.gain.setValueAtTime(0.06, now + i * 0.065);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.14);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.065);
          osc.stop(now + i * 0.065 + 0.15);
        });
      } else if (kind === 'miss') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(145, now + 0.14);
        gain.gain.setValueAtTime(0.065, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (kind === 'stamp') {
        const thud = ctx.createOscillator();
        const thudGain = ctx.createGain();
        thud.type = 'triangle';
        thud.frequency.setValueAtTime(145, now);
        thud.frequency.exponentialRampToValueAtTime(52, now + 0.085);
        thudGain.gain.setValueAtTime(0.095, now);
        thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
        thud.connect(thudGain);
        thudGain.connect(ctx.destination);
        thud.start(now);
        thud.stop(now + 0.1);

        [392.0, 523.25, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + 0.05 + i * 0.055);
          gain.gain.setValueAtTime(0.05, now + 0.05 + i * 0.055);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05 + i * 0.055 + 0.18);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + 0.05 + i * 0.055);
          osc.stop(now + 0.05 + i * 0.055 + 0.2);
        });
      }
    } catch (_) {
      // Ignore audio scheduling errors in restricted contexts
    }
  }

  /* ------------------------------------------------------------------------
     Live Region Announcements
     ------------------------------------------------------------------------ */
  const liveRegion = document.getElementById('otr-live-region');

  function announce(msg) {
    if (!liveRegion) return;
    liveRegion.textContent = '';
    requestAnimationFrame(() => {
      liveRegion.textContent = msg;
    });
  }

  /* ------------------------------------------------------------------------
     Modern Web Guidance: lazy-load-video-and-audio
     Single-track coordination + IntersectionObserver fallback
     ------------------------------------------------------------------------ */
  document.addEventListener('play', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLAudioElement)) return;
    document.querySelectorAll('audio.otr-audio-player').forEach((player) => {
      if (player !== target && !player.paused) {
        player.pause();
      }
    });
    if (state.timedMode && !state.clockRunning && !state.cases[state.activeIdx].stage2Done) {
      startClock();
    }
  }, true);

  function initLazyAudioFallback() {
    const supportsLazyMedia = Object.hasOwn(HTMLMediaElement.prototype, 'loading');
    if (supportsLazyMedia) return;

    const lazyAudioElements = document.querySelectorAll('audio[loading="lazy"][controls]');
    if (!lazyAudioElements.length) return;

    if (!('IntersectionObserver' in window)) return;

    const mediaObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const media = entry.target;

          if (media.dataset.preload) {
            media.preload = media.dataset.preload;
            delete media.dataset.preload;
          }
          if (media.dataset.src) {
            media.src = media.dataset.src;
            delete media.dataset.src;
          }
          media.load();
          observer.unobserve(media);
        }
      },
      { rootMargin: '200px 0px' }
    );

    for (const media of lazyAudioElements) {
      const origSrc = media.getAttribute('src');
      if (origSrc) {
        media.dataset.src = origSrc;
        media.removeAttribute('src');
      }
      if (media.hasAttribute('preload') && media.getAttribute('preload') !== 'none') {
        media.dataset.preload = media.getAttribute('preload');
      }
      media.preload = 'none';
      mediaObserver.observe(media);
    }
  }

  function ensureCaseAudioReady(panel) {
    if (!panel) return;
    const media = panel.querySelector('audio.otr-audio-player');
    if (media && media.dataset.src) {
      media.src = media.dataset.src;
      delete media.dataset.src;
      media.load();
    }
  }

  function pauseAllAudio() {
    document.querySelectorAll('audio.otr-audio-player').forEach((player) => {
      if (!player.paused) player.pause();
    });
  }

  /* ------------------------------------------------------------------------
     Press Clock (45s Timed Briefing default, toggleable to Untimed Study)
     ------------------------------------------------------------------------ */
  const clockPillEl = document.getElementById('otr-clock-pill');
  const clockReadoutEl = document.getElementById('otr-clock-readout');
  const clockModeBtn = document.getElementById('otr-clock-mode-btn');
  const livePipEl = document.getElementById('otr-live-pip');

  function formatClock(secs) {
    const safe = Math.max(0, Math.floor(secs));
    const mm = String(Math.floor(safe / 60)).padStart(2, '0');
    const ss = String(safe % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function stopClock() {
    if (state.clockTimerId !== null) {
      clearInterval(state.clockTimerId);
      state.clockTimerId = null;
    }
    state.clockRunning = false;
    if (livePipEl) livePipEl.classList.remove('is-active');
  }

  function renderClock() {
    if (!clockReadoutEl || !clockPillEl) return;
    if (!state.timedMode) {
      clockReadoutEl.textContent = 'Untimed';
      clockPillEl.classList.remove('is-clock-low');
      clockPillEl.classList.add('is-clock-untimed');
      return;
    }

    clockPillEl.classList.remove('is-clock-untimed');
    const current = state.cases[state.activeIdx];
    if (current.stage2Done) {
      clockReadoutEl.textContent = current.timedBeat ? 'Beat Clock' : 'Logged';
      clockPillEl.classList.remove('is-clock-low');
      return;
    }

    clockReadoutEl.textContent = formatClock(state.clockRemaining);
    clockPillEl.classList.toggle('is-clock-low', state.clockRemaining <= 10 && state.clockRunning);
  }

  function startClock() {
    if (!state.timedMode) return;
    if (state.cases[state.activeIdx].stage2Done) return;
    if (state.clockRunning) return;
    if (state.clockRemaining <= 0) return;

    state.clockRunning = true;
    if (livePipEl) livePipEl.classList.add('is-active');
    renderClock();

    state.clockTimerId = setInterval(() => {
      state.clockRemaining -= 1;
      if (state.clockRemaining <= 0) {
        state.clockRemaining = 0;
        stopClock();
        renderClock();
        playSfx('miss');
        announce('45-second press clock elapsed. You can still finish flagging and answering this briefing.');
        return;
      }
      renderClock();
    }, 1000);
  }

  function resetClockForCase(autoStart) {
    stopClock();
    state.clockRemaining = PRESS_CLOCK_SECONDS;
    renderClock();
    if (autoStart && state.timedMode && !state.cases[state.activeIdx].stage2Done) {
      startClock();
    }
  }

  /* ------------------------------------------------------------------------
     Score & Verdict Rendering
     ------------------------------------------------------------------------ */
  const scoreReadoutEl = document.getElementById('otr-score-readout');
  const progressReadoutEl = document.getElementById('otr-progress-readout');
  const verdictRankEl = document.getElementById('otr-verdict-rank');
  const verdictScoreEl = document.getElementById('otr-verdict-score');
  const verdictDodgeEl = document.getElementById('otr-verdict-dodge');
  const verdictFollowEl = document.getElementById('otr-verdict-followup');
  const verdictNoteEl = document.getElementById('otr-verdict-note');
  const verdictBreakdownEl = document.getElementById('otr-verdict-breakdown');
  const verdictCopyPreEl = document.getElementById('otr-verdict-copy');

  function getTodayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadPersonalBest() {
    try {
      const raw = localStorage.getItem(BEST_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function savePersonalBest(rec) {
    try {
      localStorage.setItem(BEST_STORAGE_KEY, JSON.stringify(rec));
    } catch (_) {}
  }

  function recordStudyDay(dateStr) {
    const day = /^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || '')) ? String(dateStr) : getTodayIso();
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

  function buildShareResultText() {
    const totals = computeTotals();
    const filedCases = state.cases.filter((c) => c.stage2Done);
    const squares = filedCases.map((c) => {
      if (c.stage1Hit && c.stage2Hit) return '\uD83D\uDFE9';
      if (c.stage1Hit || c.stage2Hit) return '\uD83D\uDFE8';
      return '\uD83D\uDFE5';
    });
    const maxForFiled = Math.max(1, totals.completedCases * 2);
    const pct = totals.completedCases > 0 ? Math.round((totals.totalCredits / maxForFiled) * 100) : 0;
    const modeLabel = state.isRecoveryPass
      ? 'Recovery Loop'
      : (state.timedMode ? '45s Timed Press Desk' : 'Untimed Study Desk');
    const scoreDenom = totals.completedCases === CASES.length ? (CASES.length * 2) : (totals.completedCases * 2);
    const statLine = totals.completedCases === CASES.length
      ? `Score: ${totals.totalCredits}/${scoreDenom} (${pct}%) | Dodges: ${totals.dodgesPinned}/${CASES.length} | Follow-Ups: ${totals.followupsPinned}/${CASES.length} | Best Streak: ${state.bestStreak}`
      : `Score: ${totals.totalCredits}/${scoreDenom} (${pct}%) | Cases: ${totals.completedCases}/${CASES.length} | Best Streak: ${state.bestStreak}`;

    const lines = [
      `Off the Record: Press-Desk Cross-Examination | ${modeLabel} (${getTodayIso()})`,
      squares.join(''),
      statLine,
      'https://garethenglish.com/off-the-record.html'
    ];
    return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
  }

  const shareTimers = new WeakMap();
  async function handleShareResult(buttonEl, statusEl) {
    const totals = computeTotals();
    if (totals.completedCases === 0) {
      if (statusEl) {
        statusEl.classList.add('is-error');
        statusEl.textContent = 'Complete at least 1 briefing first.';
      }
      return;
    }
    const text = buildShareResultText();
    if (buttonEl) buttonEl.dataset.lastShareText = text;

    let ok = false;
    try {
      if (window.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = legacyCopy(text);
      }
    } catch (_) {
      try {
        ok = legacyCopy(text);
      } catch (_ignored) {
        ok = false;
      }
    }

    if (buttonEl) {
      clearTimeout(shareTimers.get(buttonEl));
      buttonEl.classList.toggle('is-copied', ok);
    }
    if (statusEl) {
      statusEl.classList.toggle('is-error', !ok);
      statusEl.textContent = ok ? 'Result copied!' : 'Copy blocked by browser.';
    }
    if (ok) {
      playSfx('hit');
      announce('Result copied!');
    } else {
      announce('Could not copy result automatically.');
    }

    if (buttonEl) {
      shareTimers.set(buttonEl, setTimeout(() => {
        buttonEl.classList.remove('is-copied');
        if (statusEl && ok) statusEl.textContent = '';
      }, 2400));
    }
  }

  function recordPersonalBest(totals) {
    if (totals.completedCases === 0) return;
    const maxCredits = CASES.length * 2;
    const accuracyPct = Math.round((totals.totalCredits / (totals.completedCases * 2)) * 100);
    const fullPct = Math.round((totals.totalCredits / maxCredits) * 100);
    const prev = loadPersonalBest();
    const isMasteredNow = totals.completedCases === CASES.length && fullPct >= 85;
    let isNewBest = false;

    if (!prev) {
      isNewBest = totals.totalCredits > 0;
    } else if (
      totals.totalCredits > (prev.bestScore || 0) ||
      (totals.completedCases === CASES.length && fullPct > (prev.bestAccuracy || 0)) ||
      state.bestStreak > (prev.bestStreak || 0)
    ) {
      isNewBest = totals.totalCredits > 0;
    }
    if (isNewBest) state.sessionNewBest = true;

    savePersonalBest({
      bestScore: Math.max(totals.totalCredits, prev ? (prev.bestScore || 0) : 0),
      bestMax: maxCredits,
      bestAccuracy: Math.max(totals.completedCases === CASES.length ? fullPct : accuracyPct, prev ? (prev.bestAccuracy || 0) : 0),
      bestStreak: Math.max(state.bestStreak, prev ? (prev.bestStreak || 0) : 0),
      mastered: Boolean(isMasteredNow || (prev && prev.mastered)),
      roundsCompleted: (prev ? (prev.roundsCompleted || 0) : 0) + (totals.completedCases === CASES.length ? 1 : 0),
      updatedAt: getTodayIso()
    });
  }

  function extractCaseText(caseId, selector) {
    const panel = document.getElementById(`otr-panel-${caseId}`);
    const node = panel ? panel.querySelector(selector) : null;
    return node ? node.textContent.replace(/\s+/g, ' ').trim() : '';
  }

  function buildStudyNotesText() {
    const totals = computeTotals();
    const maxCredits = CASES.length * 2;
    const pct = totals.completedCases > 0 ? Math.round((totals.totalCredits / (totals.completedCases * 2)) * 100) : 0;
    const rec = loadPersonalBest();
    const filedCases = CASES.map((cfg, idx) => ({ cfg, cState: state.cases[idx] })).filter((x) => x.cState.stage2Done);
    const missedCases = filedCases.filter((x) => !x.cState.stage1Hit || !x.cState.stage2Hit);

    const lines = [
      'GARETHENGLISH.COM | OFF THE RECORD: PRESS-DESK STUDY NOTES',
      `Date: ${getTodayIso()} | Cases Filed: ${totals.completedCases} / ${CASES.length}`,
      `Session Score: ${totals.totalCredits} / ${totals.completedCases * 2} Press Credits (${pct}%) | Dodges: ${totals.dodgesPinned}/${totals.completedCases} | Follow-Ups: ${totals.followupsPinned}/${totals.completedCases} | Best Streak: ${state.bestStreak}`,
      rec
        ? `Personal Best: ${rec.bestScore}/${rec.bestMax || maxCredits} (${rec.bestAccuracy}% accuracy, Best Streak ${rec.bestStreak || 0})${rec.mastered ? ' | Press Standard Mastered' : ''}`
        : 'Personal Best: First recorded session',
      ''
    ];

    lines.push(`MISSED / TRICKY BRIEFINGS TO REVIEW (${missedCases.length}):`);
    if (missedCases.length === 0) {
      lines.push('None. Clean sweep across every filed press briefing.');
    } else {
      missedCases.forEach((entry, idx) => {
        const cfg = entry.cfg;
        const pts = (entry.cState.stage1Hit ? 1 : 0) + (entry.cState.stage2Hit ? 1 : 0);
        const quote = extractCaseText(cfg.id, '.otr-transcript-quote');
        const formula = extractCaseText(cfg.id, '.otr-formula-code');
        const model = extractCaseText(cfg.id, '.otr-model-quote');
        const plain = extractCaseText(cfg.id, '.otr-plain-translation');
        const numLabel = String(cfg.num).padStart(2, '0');
        lines.push(`${idx + 1}. Case ${numLabel}: ${cfg.device} (${cfg.beat}) [${pts}/2 Credits]`);
        if (quote) lines.push(`   Statement: ${quote}`);
        if (formula) lines.push(`   C1/C2 Formula: ${formula}`);
        if (model) lines.push(`   Cambridge Model Follow-Up: ${model}`);
        if (plain) lines.push(`   ${plain}`);
      });
    }

    lines.push('');
    lines.push(`TARGET C1/C2 PRAGMATICS MODELS (${filedCases.length}):`);
    filedCases.forEach((entry, idx) => {
      const cfg = entry.cfg;
      const formula = extractCaseText(cfg.id, '.otr-formula-code');
      const model = extractCaseText(cfg.id, '.otr-model-quote');
      const numLabel = String(cfg.num).padStart(2, '0');
      lines.push(`${idx + 1}. Case ${numLabel} [${cfg.device}]`);
      if (model) lines.push(`   Model Follow-Up: ${model}`);
      if (formula) lines.push(`   Formula: ${formula}`);
    });

    lines.push('');
    lines.push('Practice desk: https://garethenglish.com/off-the-record.html');
    return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
  }

  const notesTimers = new WeakMap();
  async function handleCopyStudyNotes(buttonEl, statusEl) {
    const totals = computeTotals();
    if (totals.completedCases === 0) {
      if (statusEl) {
        statusEl.classList.add('is-error');
        statusEl.textContent = 'Complete at least 1 briefing first.';
      }
      return;
    }
    const text = buildStudyNotesText();
    const pre = document.getElementById('otr-study-notes-pre');
    if (pre) pre.textContent = text;

    let ok = false;
    try {
      if (window.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = legacyCopy(text);
      }
    } catch (_) {
      try {
        ok = legacyCopy(text);
      } catch (_ignored) {
        ok = false;
      }
    }

    if (buttonEl) {
      clearTimeout(notesTimers.get(buttonEl));
      buttonEl.classList.toggle('is-copied', ok);
    }
    if (statusEl) {
      statusEl.classList.toggle('is-error', !ok);
      statusEl.textContent = ok ? 'Copied to clipboard!' : 'Preview opened below to copy manually.';
    }
    if (ok) {
      playSfx('hit');
      announce('Press-desk study notes copied to clipboard.');
    } else {
      const details = document.getElementById('otr-notes-details');
      if (details) details.open = true;
      if (pre) pre.focus();
      announce('Clipboard blocked. Study notes preview opened below.');
    }

    if (buttonEl) {
      notesTimers.set(buttonEl, setTimeout(() => {
        buttonEl.classList.remove('is-copied');
        if (statusEl && ok) statusEl.textContent = '';
      }, 2400));
    }
  }

  function computeTotals() {
    let totalCredits = 0;
    let dodgesPinned = 0;
    let followupsPinned = 0;
    let completedCases = 0;
    let clockWins = 0;

    state.cases.forEach((c) => {
      if (c.stage1Hit) {
        totalCredits += 1;
        dodgesPinned += 1;
      }
      if (c.stage2Hit) {
        totalCredits += 1;
        followupsPinned += 1;
      }
      if (c.stage2Done) {
        completedCases += 1;
        if (c.timedBeat) clockWins += 1;
      }
    });

    return { totalCredits, dodgesPinned, followupsPinned, completedCases, clockWins };
  }

  function getVerdictProfile(totalCredits, completedCases) {
    const maxCredits = CASES.length * 2;
    const pct = maxCredits > 0 ? Math.round((totalCredits / maxCredits) * 100) : 0;
    if (completedCases === 0) {
      return {
        rank: 'Briefing Pending',
        note: 'Complete any press briefing or executive dossier above to build your C1/C2 pragmatics profile. Each case awards 1 Press Credit for pinning the slippery or blunt phrasing and 1 Press Credit for firing the calibrated C1/C2 response.'
      };
    }
    if (pct >= 85) {
      return {
        rank: 'Belfast Bureau Chief',
        note: 'Razor-sharp pragmatic ear and executive register control. You spotted passive agency deletion, non-denials, hedge stacks, and blunt boardroom phrasing on the fly, and answered with calm C1/C2 authority.'
      };
    }
    if (pct >= 65) {
      return {
        rank: 'Senior Political Correspondent',
        note: 'Strong command of subtext and register. You caught most evasions and defensive slips cleanly; tighten up the one or two devices where polite spin or abrupt phrasing slipped past on first pass.'
      };
    }
    if (pct >= 40) {
      return {
        rank: 'Desk Reporter',
        note: 'Solid instincts, especially once the wording sits in front of you. Practise dismantling presuppositions, nominalisations, and defensive refusals aloud so calm C1 pushback becomes automatic.'
      };
    }
    return {
      rank: 'Junior Press Trainee',
      note: 'Good warm-up round. Official spin hides behind politeness, while defensive executives lose authority through blunt phrasing. Open the Pragmatics Field Guide to review all ten blueprints, then run the desk a second time.'
    };
  }

  function updateAllScoresAndVerdict() {
    const totals = computeTotals();
    const totalCases = CASES.length;
    const maxCredits = totalCases * 2;

    if (scoreReadoutEl) {
      scoreReadoutEl.textContent = `${totals.totalCredits} / ${maxCredits}`;
    }
    if (progressReadoutEl) {
      progressReadoutEl.textContent = `${totals.completedCases} / ${totalCases}`;
    }

    const dossierMeter = document.getElementById('otr-dossier-meter');
    const dossierFill = document.getElementById('otr-dossier-fill');
    const streakPill = document.getElementById('otr-streak-pill');
    if (dossierMeter) {
      dossierMeter.setAttribute('aria-valuemax', String(totalCases));
      dossierMeter.setAttribute('aria-valuenow', String(totals.completedCases));
    }
    if (dossierFill) dossierFill.style.width = `${Math.round((totals.completedCases / totalCases) * 100)}%`;
    if (streakPill) {
      streakPill.classList.toggle('is-hot', state.streak >= 2);
      streakPill.textContent = state.bestStreak >= 2 && state.bestStreak > state.streak
        ? `Streak: ${state.streak} (Best ${state.bestStreak})`
        : `Streak: ${state.streak}`;
    }

    const missedIndices = CASES.map((_, idx) => idx).filter((idx) => {
      const c = state.cases[idx];
      return c.stage2Done && (!c.stage1Hit || !c.stage2Hit);
    });

    const retryBtn = document.getElementById('otr-retry-missed-btn');
    const cleanSweepPill = document.getElementById('otr-clean-sweep-pill');
    if (retryBtn) {
      if (missedIndices.length > 0) {
        retryBtn.hidden = false;
        retryBtn.textContent = `Replay Missed Briefings (${missedIndices.length})`;
      } else {
        retryBtn.hidden = true;
      }
    }
    if (cleanSweepPill) {
      cleanSweepPill.hidden = !(totals.completedCases === CASES.length && missedIndices.length === 0);
    }

    const recoveryBanner = document.getElementById('otr-recovery-banner');
    const recoveryText = document.getElementById('otr-recovery-text');
    if (recoveryBanner) {
      const remainingRecovery = state.recoveryQueue.filter((idx) => !state.cases[idx].stage2Done);
      if (state.isRecoveryPass && remainingRecovery.length > 0) {
        recoveryBanner.hidden = false;
        if (recoveryText) {
          recoveryText.innerHTML = `<strong>Recovery Loop</strong> ${remainingRecovery.length} missed ${remainingRecovery.length === 1 ? 'briefing' : 'briefings'} left to clear.`;
        }
      } else {
        recoveryBanner.hidden = true;
        if (state.isRecoveryPass && remainingRecovery.length === 0) {
          state.isRecoveryPass = false;
          state.recoveryQueue = [];
        }
      }
    }

    // Update case strip tabs
    CASES.forEach((cfg, idx) => {
      const tab = document.getElementById(`otr-tab-${cfg.id}`);
      const statusEl = document.getElementById(`otr-tab-status-${cfg.id}`);
      const cState = state.cases[idx];
      if (!tab || !statusEl) return;

      const caseCredits = (cState.stage1Hit ? 1 : 0) + (cState.stage2Hit ? 1 : 0);
      tab.classList.toggle('is-scored-full', cState.stage2Done && caseCredits === 2);
      tab.classList.toggle('is-scored-partial', cState.stage2Done && caseCredits === 1);
      tab.classList.toggle('is-recovery-target', state.isRecoveryPass && state.recoveryQueue.includes(idx) && !cState.stage2Done);

      if (cState.stage2Done) {
        statusEl.textContent = `${caseCredits} / 2 Credits`;
      } else if (cState.stage1Done) {
        statusEl.textContent = 'Stage 2 Ready';
      } else {
        statusEl.textContent = state.isRecoveryPass && state.recoveryQueue.includes(idx) ? 'Retry Target' : 'Unread';
      }
    });

    // Update Verdict Card
    const profile = getVerdictProfile(totals.totalCredits, totals.completedCases);
    if (verdictRankEl) verdictRankEl.textContent = profile.rank;
    if (verdictScoreEl) verdictScoreEl.textContent = `${totals.totalCredits} / ${maxCredits}`;
    if (verdictDodgeEl) verdictDodgeEl.textContent = `${totals.dodgesPinned} / ${totalCases} (${Math.round((totals.dodgesPinned / totalCases) * 100)}%)`;
    if (verdictFollowEl) verdictFollowEl.textContent = `${totals.followupsPinned} / ${totalCases}`;
    if (verdictNoteEl) verdictNoteEl.textContent = profile.note;

    if (verdictBreakdownEl) {
      verdictBreakdownEl.innerHTML = CASES.map((cfg, idx) => {
        const cState = state.cases[idx];
        const pts = (cState.stage1Hit ? 1 : 0) + (cState.stage2Hit ? 1 : 0);
        const cls = !cState.stage2Done ? '' : pts === 2 ? 'is-perfect' : pts === 1 ? 'is-half' : '';
        const label = cState.stage2Done ? `${pts} / 2` : cState.stage1Done ? 'Stage 1 done' : 'Pending';
        return (
          `<div class="otr-breakdown-item">` +
          `<div><span class="otr-breakdown-name">${cfg.num}. ${cfg.device}</span>` +
          `<span class="otr-breakdown-beat">${cfg.beat}</span></div>` +
          `<span class="otr-breakdown-score ${cls}">${label}</span>` +
          `</div>`
        );
      }).join('');
    }

    if (verdictCopyPreEl) {
      const missedDevices = CASES.filter((_, idx) => {
        const c = state.cases[idx];
        return c.stage2Done && (!c.stage1Hit || !c.stage2Hit);
      }).map((cfg) => cfg.device);

      const lines = [
        'OFF THE RECORD: BELFAST PRESS-DESK VERDICT',
        `Rank: ${profile.rank}`,
        `Press Credits: ${totals.totalCredits} / ${maxCredits} (${totals.completedCases} of ${totalCases} cases filed)`,
        `Dodge Detection: ${totals.dodgesPinned} / ${totalCases} (${Math.round((totals.dodgesPinned / totalCases) * 100)}%)`,
        `Surgical C1/C2 Follow-Ups: ${totals.followupsPinned} / ${totalCases}`,
        `Mode: ${state.timedMode ? '45s Timed Press Clock' : 'Untimed Study Mode'}`,
        missedDevices.length
          ? `Focus Next: ${missedDevices.join(', ')}`
          : totals.completedCases === totalCases
            ? `Focus Next: Clean sweep across all ${totalCases} C1/C2 pragmatics and executive diplomacy dossiers.`
            : `Focus Next: Complete all ${totalCases} dossiers to log full profile.`,
        'Source: https://garethenglish.com/off-the-record.html'
      ];
      verdictCopyPreEl.textContent = lines.join('\n');
    }

    /* Update Personal Best Pill, Mastery Badges & Study Notes Preview */
    const bestPill = document.getElementById('otr-best-pill');
    const savedBest = loadPersonalBest();
    if (bestPill) {
      if (!savedBest) {
        bestPill.classList.remove('is-mastered');
        bestPill.textContent = 'Best: None yet';
      } else {
        bestPill.classList.toggle('is-mastered', Boolean(savedBest.mastered));
        bestPill.textContent = `Best: ${savedBest.bestScore}/${savedBest.bestMax || maxCredits} (${savedBest.bestAccuracy}%) | Streak ${savedBest.bestStreak || 0}${savedBest.mastered ? ' | Mastered' : ''}`;
      }
    }

    const badgesEl = document.getElementById('otr-verdict-badges');
    if (badgesEl) {
      const fullPct = Math.round((totals.totalCredits / maxCredits) * 100);
      const isMastered = (totals.completedCases === totalCases && fullPct >= 85) || Boolean(savedBest && savedBest.mastered);
      const badges = [];
      if (state.sessionNewBest) {
        badges.push('<span class="otr-mastery-badge is-new-best">New Personal Best!</span>');
      }
      if (isMastered) {
        badges.push('<span class="otr-mastery-badge is-mastered">Press Standard Mastered</span>');
      }
      if (savedBest) {
        badges.push(`<span class="otr-mastery-badge is-record">Personal Best: ${savedBest.bestScore}/${savedBest.bestMax || maxCredits} (${savedBest.bestAccuracy}%) &middot; Streak ${savedBest.bestStreak || 0}</span>`);
      }
      badgesEl.innerHTML = badges.join('');
      badgesEl.hidden = badges.length === 0;
    }

    const midBar = document.getElementById('otr-mid-notes-bar');
    const midLabel = document.getElementById('otr-mid-notes-label');
    const notesPre = document.getElementById('otr-study-notes-pre');
    if (midBar) midBar.hidden = totals.completedCases === 0;
    if (midLabel) midLabel.textContent = `Study notes ready (${totals.completedCases} ${totals.completedCases === 1 ? 'briefing filed' : 'briefings filed'})`;
    if (notesPre) {
      notesPre.textContent = totals.completedCases > 0
        ? buildStudyNotesText()
        : 'Complete at least one press briefing above to generate your plain-text C1/C2 pragmatics study notes.';
    }
  }

  /* ------------------------------------------------------------------------
     Case Switching
     ------------------------------------------------------------------------ */
  function showCase(idx, options = {}) {
    if (idx < 0 || idx >= CASES.length) return;
    pauseAllAudio();
    state.activeIdx = idx;

    CASES.forEach((cfg, i) => {
      const panel = document.getElementById(`otr-panel-${cfg.id}`);
      const tab = document.getElementById(`otr-tab-${cfg.id}`);
      const isCurrent = i === idx;
      if (panel) {
        panel.hidden = !isCurrent;
        if (isCurrent && !('IntersectionObserver' in window)) {
          ensureCaseAudioReady(panel);
        }
      }
      if (tab) {
        if (isCurrent) {
          tab.setAttribute('aria-current', 'step');
        } else {
          tab.removeAttribute('aria-current');
        }
      }
    });

    resetClockForCase(Boolean(options.autoStartClock));

    if (options.scroll) {
      const stageAnchor = document.getElementById('otr-stage-section');
      if (stageAnchor) {
        stageAnchor.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Stage 1: Token Toggle & Flag Submission
     ------------------------------------------------------------------------ */
  function updateSelectionHint(caseIdx) {
    const cfg = CASES[caseIdx];
    const cState = state.cases[caseIdx];
    const hintEl = document.getElementById(`otr-sel-hint-${cfg.id}`);
    const flagBtn = document.getElementById(`otr-flag-btn-${cfg.id}`);
    const count = cState.selectedTokens.size;
    const needed = cfg.targetIndices.length;

    if (hintEl) {
      hintEl.textContent = `Selected: ${count} (Target: ${needed} ${needed === 1 ? 'phrase' : 'phrases'})`;
    }
    if (flagBtn && !cState.stage1Done) {
      flagBtn.disabled = count === 0;
    }
  }

  function handleTokenClick(button) {
    const caseIdx = Number(button.dataset.caseIdx);
    const tokenIdx = Number(button.dataset.tokenIdx);
    const cState = state.cases[caseIdx];
    if (!cState || cState.stage1Done) return;

    if (state.timedMode && !state.clockRunning) {
      startClock();
    }

    if (cState.selectedTokens.has(tokenIdx)) {
      cState.selectedTokens.delete(tokenIdx);
      button.setAttribute('aria-pressed', 'false');
    } else {
      cState.selectedTokens.add(tokenIdx);
      button.setAttribute('aria-pressed', 'true');
    }

    playSfx('click');
    updateSelectionHint(caseIdx);
  }

  function handleFlagSubmit(caseIdx) {
    const cfg = CASES[caseIdx];
    const cState = state.cases[caseIdx];
    if (!cfg || !cState || cState.stage1Done) return;
    if (cState.selectedTokens.size === 0) return;

    cState.stage1Done = true;
    const targetSet = new Set(cfg.targetIndices);
    let exactMatch = cState.selectedTokens.size === targetSet.size;
    if (exactMatch) {
      for (const t of targetSet) {
        if (!cState.selectedTokens.has(t)) {
          exactMatch = false;
          break;
        }
      }
    }
    cState.stage1Hit = exactMatch;

    // Style tokens & lock Stage 1
    const panel = document.getElementById(`otr-panel-${cfg.id}`);
    if (panel) {
      panel.querySelectorAll('.otr-token').forEach((tokBtn) => {
        const tIdx = Number(tokBtn.dataset.tokenIdx);
        const isTarget = targetSet.has(tIdx);
        const wasSelected = cState.selectedTokens.has(tIdx);
        tokBtn.disabled = true;

        if (isTarget && wasSelected) {
          tokBtn.classList.add('is-hit');
        } else if (isTarget && !wasSelected) {
          tokBtn.classList.add('is-missed-target');
        } else if (!isTarget && wasSelected) {
          tokBtn.classList.add('is-false-alarm');
        }
      });

      const deviceBadge = panel.querySelector('.otr-badge-device');
      if (deviceBadge) {
        deviceBadge.textContent = cfg.device;
        deviceBadge.classList.add('is-revealed');
      }
    }

    const flagBtn = document.getElementById(`otr-flag-btn-${cfg.id}`);
    const clearBtn = document.getElementById(`otr-clear-btn-${cfg.id}`);
    if (flagBtn) flagBtn.disabled = true;
    if (clearBtn) clearBtn.disabled = true;

    const fbEl = document.getElementById(`otr-s1-feedback-${cfg.id}`);
    if (fbEl) {
      fbEl.hidden = false;
      fbEl.className = `otr-feedback-banner ${exactMatch ? 'is-ok' : 'is-miss'}`;
      fbEl.innerHTML =
        `<div class="otr-feedback-head">${exactMatch ? 'Dodge Pinned (+1 Press Credit) · ' + cfg.device : 'Dodge Revealed (0 Credits) · ' + cfg.device}</div>` +
        `<p class="otr-feedback-text">${exactMatch ? cfg.stage1Hit : cfg.stage1Miss}</p>`;
    }

    // Unlock Stage 2
    const stage2El = document.getElementById(`otr-stage2-${cfg.id}`);
    if (stage2El) {
      stage2El.hidden = false;
    }

    const stampEl = document.getElementById(`otr-stamp-${cfg.id}`);
    if (stampEl) {
      stampEl.textContent = `Stage 1: ${exactMatch ? '1/1' : '0/1'} · Fire Follow-Up`;
    }

    playSfx(exactMatch ? 'hit' : 'miss');
    announce(exactMatch ? `Dodge pinned: ${cfg.device}. Stage 2 follow-up unlocked.` : `Dodge revealed: ${cfg.device}. Stage 2 follow-up unlocked.`);
    updateAllScoresAndVerdict();
  }

  function handleClearSelection(caseIdx) {
    const cfg = CASES[caseIdx];
    const cState = state.cases[caseIdx];
    if (!cState || cState.stage1Done) return;
    cState.selectedTokens.clear();
    const panel = document.getElementById(`otr-panel-${cfg.id}`);
    if (panel) {
      panel.querySelectorAll('.otr-token').forEach((btn) => {
        btn.setAttribute('aria-pressed', 'false');
      });
    }
    playSfx('click');
    updateSelectionHint(caseIdx);
  }

  /* ------------------------------------------------------------------------
     Stage 2: Fire the Follow-Up
     ------------------------------------------------------------------------ */
  function handleFollowUpClick(button) {
    const caseIdx = Number(button.dataset.caseIdx);
    const optKey = button.dataset.opt;
    const cfg = CASES[caseIdx];
    const cState = state.cases[caseIdx];
    if (!cfg || !cState || !cState.stage1Done || cState.stage2Done) return;

    cState.stage2Done = true;
    cState.stage2Pick = optKey;
    cState.stage2Hit = optKey === cfg.correctOpt;
    cState.timedBeat = state.timedMode ? state.clockRemaining > 0 : false;
    stopClock();
    renderClock();

    const panel = document.getElementById(`otr-panel-${cfg.id}`);
    if (panel) {
      panel.querySelectorAll('.otr-followup-btn').forEach((btn) => {
        const key = btn.dataset.opt;
        btn.disabled = true;
        btn.setAttribute('aria-pressed', key === optKey ? 'true' : 'false');
        if (key === optKey && cState.stage2Hit) {
          btn.classList.add('is-correct-pick');
        } else if (key === optKey && !cState.stage2Hit) {
          btn.classList.add('is-wrong-pick');
        } else if (key === cfg.correctOpt) {
          btn.classList.add('is-correct-reveal');
        }
      });
    }

    const fbEl = document.getElementById(`otr-s2-feedback-${cfg.id}`);
    if (fbEl) {
      const meta = (cfg.optionMeta && cfg.optionMeta[optKey]) || {
        stamp: cState.stage2Hit ? 'ON THE RECORD \u00B7 PINNED' : 'OFFICIAL ESCAPED',
        tone: cState.stage2Hit ? 'Calm Authority' : 'Off-Balance',
        evasion: cState.stage2Hit ? 'Dodge Closed' : 'Spin Unchecked',
        move: cfg.device
      };
      fbEl.hidden = false;
      fbEl.className = `otr-feedback-banner ${cState.stage2Hit ? 'is-ok' : 'is-wrong'}`;
      fbEl.innerHTML =
        `<div class="otr-nuance-head">` +
          `<span class="otr-verdict-stamp is-animating${cState.stage2Hit ? '' : ' is-miss'}">${meta.stamp}</span>` +
          `<span class="otr-feedback-head" style="margin:0;">${cState.stage2Hit ? '+1 Press Credit' : '0 Press Credits'}</span>` +
        `</div>` +
        `<div class="otr-nuance-grid">` +
          `<div class="otr-nuance-pill"><span class="otr-nuance-label">Tone Control</span><span class="otr-nuance-val">${meta.tone}</span></div>` +
          `<div class="otr-nuance-pill"><span class="otr-nuance-label">Evasion Status</span><span class="otr-nuance-val">${meta.evasion}</span></div>` +
          `<div class="otr-nuance-pill"><span class="otr-nuance-label">Pragmatic Move</span><span class="otr-nuance-val">${meta.move}</span></div>` +
        `</div>` +
        `<p class="otr-feedback-text">${cfg.optionFeedback[optKey]}</p>`;
    }

    if (cState.stage2Hit) {
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    } else {
      state.streak = 0;
    }

    const debriefEl = document.getElementById(`otr-debrief-${cfg.id}`);
    if (debriefEl) {
      debriefEl.hidden = false;
    }

    const caseCredits = (cState.stage1Hit ? 1 : 0) + (cState.stage2Hit ? 1 : 0);
    const stampEl = document.getElementById(`otr-stamp-${cfg.id}`);
    if (stampEl) {
      stampEl.textContent = `Filed: ${caseCredits} / 2 Press Credits`;
    }

    const totals = computeTotals();
    const maxCredits = CASES.length * 2;
    recordPersonalBest(totals);
    recordStudyDay(getTodayIso());
    if (totals.completedCases === CASES.length) {
      playSfx('stamp');
      announce(`All ${CASES.length} press briefings filed. Final score: ${totals.totalCredits} out of ${maxCredits} Press Credits.`);
      try {
        if (window.CandidateDossier && typeof window.CandidateDossier.recordGameCompletion === 'function') {
          window.CandidateDossier.recordGameCompletion({
            gameName: 'Off the Record: Press-Desk Cross-Examination',
            score: totals.totalCredits,
            total: maxCredits,
            pct: Math.round((totals.totalCredits / maxCredits) * 100),
            category: 'register_shift'
          });
        }
      } catch (_) {}
    } else {
      playSfx(cState.stage2Hit ? 'hit' : 'miss');
      announce(cState.stage2Hit ? 'Surgical follow-up landed. Review the C1/C2 pragmatics formula below.' : 'Official deflected that follow-up. Review the surgical model below.');
    }

    if (typeof window.gmTrack === 'function') {
      try {
        window.gmTrack('otr_case_completed', { case_id: cfg.id, credits: caseCredits });
      } catch (_) {}
    }

    updateAllScoresAndVerdict();
  }

  /* ------------------------------------------------------------------------
     Full Briefing Reset
     ------------------------------------------------------------------------ */
  function resetSingleCase(idx) {
    const cfg = CASES[idx];
    if (!cfg) return;
    state.cases[idx] = {
      selectedTokens: new Set(),
      stage1Done: false,
      stage1Hit: false,
      stage2Done: false,
      stage2Pick: null,
      stage2Hit: false,
      timedBeat: null
    };

    const panel = document.getElementById(`otr-panel-${cfg.id}`);
    if (!panel) return;

    panel.querySelectorAll('.otr-token').forEach((btn) => {
      btn.disabled = false;
      btn.setAttribute('aria-pressed', 'false');
      btn.classList.remove('is-hit', 'is-missed-target', 'is-false-alarm');
    });

    const deviceBadge = panel.querySelector('.otr-badge-device');
    if (deviceBadge) {
      deviceBadge.textContent = 'Device: Unclassified';
      deviceBadge.classList.remove('is-revealed');
    }

    const stampEl = document.getElementById(`otr-stamp-${cfg.id}`);
    if (stampEl) stampEl.textContent = '0 / 2 Press Credits';

    const flagBtn = document.getElementById(`otr-flag-btn-${cfg.id}`);
    const clearBtn = document.getElementById(`otr-clear-btn-${cfg.id}`);
    if (flagBtn) flagBtn.disabled = true;
    if (clearBtn) clearBtn.disabled = false;

    const s1Fb = document.getElementById(`otr-s1-feedback-${cfg.id}`);
    const s2Block = document.getElementById(`otr-stage2-${cfg.id}`);
    const s2Fb = document.getElementById(`otr-s2-feedback-${cfg.id}`);
    const debrief = document.getElementById(`otr-debrief-${cfg.id}`);

    if (s1Fb) {
      s1Fb.hidden = true;
      s1Fb.innerHTML = '';
    }
    if (s2Block) s2Block.hidden = true;
    if (s2Fb) {
      s2Fb.hidden = true;
      s2Fb.innerHTML = '';
    }
    if (debrief) {
      debrief.hidden = true;
      const details = debrief.querySelector('details');
      if (details) details.open = false;
    }

    panel.querySelectorAll('.otr-followup-btn').forEach((btn) => {
      btn.disabled = false;
      btn.setAttribute('aria-pressed', 'false');
      btn.classList.remove('is-correct-pick', 'is-wrong-pick', 'is-correct-reveal');
    });

    updateSelectionHint(idx);
  }

  function resetBriefing() {
    pauseAllAudio();
    stopClock();
    state.streak = 0;
    state.bestStreak = 0;
    state.sessionNewBest = false;
    state.isRecoveryPass = false;
    state.recoveryQueue = [];

    CASES.forEach((_, idx) => resetSingleCase(idx));

    showCase(0, { autoStartClock: false, scroll: true });
    updateAllScoresAndVerdict();
    playSfx('stamp');
    announce(`All ${CASES.length} press briefings reset to the beginning.`);
  }

  function startReplayMissedBriefings() {
    const missedIndices = CASES.map((_, idx) => idx).filter((idx) => {
      const c = state.cases[idx];
      return c.stage2Done && (!c.stage1Hit || !c.stage2Hit);
    });
    if (!missedIndices.length) return;

    pauseAllAudio();
    stopClock();
    state.isRecoveryPass = true;
    state.recoveryQueue = missedIndices.slice();
    state.streak = 0;
    missedIndices.forEach((idx) => resetSingleCase(idx));

    showCase(missedIndices[0], { autoStartClock: false, scroll: true });
    updateAllScoresAndVerdict();
    playSfx('stamp');
    announce(`Recovery loop ready: replaying ${missedIndices.length} missed ${missedIndices.length === 1 ? 'briefing' : 'briefings'}.`);
  }

  function advanceToNextCase() {
    if (state.isRecoveryPass && state.recoveryQueue.length > 0) {
      const nextRecovery = state.recoveryQueue.find((idx) => idx !== state.activeIdx && !state.cases[idx].stage2Done);
      if (typeof nextRecovery === 'number') {
        playSfx('click');
        showCase(nextRecovery, { autoStartClock: false, scroll: true });
        return;
      }
      pauseAllAudio();
      stopClock();
      const verdictSec = document.getElementById('otr-verdict-section');
      if (verdictSec) {
        verdictSec.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }

    if (state.activeIdx + 1 < CASES.length) {
      playSfx('click');
      showCase(state.activeIdx + 1, { autoStartClock: true, scroll: true });
    } else {
      pauseAllAudio();
      stopClock();
      const verdictSec = document.getElementById('otr-verdict-section');
      if (verdictSec) {
        verdictSec.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Modern Web Guidance: light-dismiss-a-dialog
     Native <dialog closedby="any"> + mandatory Safari backdrop fallback
     ------------------------------------------------------------------------ */
  const dossierDialog = document.getElementById('otr-dossier-dialog');

  function openDossierDialog() {
    if (!dossierDialog || typeof dossierDialog.showModal !== 'function') return;
    if (!dossierDialog.open) {
      dossierDialog.showModal();
      playSfx('click');
    }
  }

  if (dossierDialog && !('closedBy' in HTMLDialogElement.prototype)) {
    dossierDialog.addEventListener('click', (event) => {
      if (event.target !== dossierDialog) return;
      const rect = dossierDialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (isDialogContent) return;
      dossierDialog.close();
    });
  }

  /* ------------------------------------------------------------------------
     Modern Web Guidance: copy-button
     Invoker Commands (command="--copy" commandfor="otr-verdict-copy")
     + exclusive !('CommandEvent' in window) fallback
     + external role="status" bubble + VoiceOver \u00A0 repeat guard
     ------------------------------------------------------------------------ */
  const copyTimers = new WeakMap();
  let lastCopyMessage = '';

  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement('textarea'), { value: text });
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } finally {
      field.remove();
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  function reportCopy(button, ok) {
    const tip = button.nextElementSibling;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');

    let message = ok ? 'Copied' : 'Copy failed';
    if (message === lastCopyMessage) {
      message += '\u00A0';
    }
    lastCopyMessage = message;

    if (tip) tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    if (tip) {
      requestAnimationFrame(() => {
        tip.textContent = message;
      });
    }

    copyTimers.set(
      button,
      setTimeout(() => {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        if (tip) tip.textContent = '';
      }, 2200)
    );
  }

  async function copyFromTarget(button, target) {
    if (!button || !target) return;
    const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
    if (!text) return;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else if (!legacyCopy(text)) {
        throw new Error('Clipboard unavailable');
      }
      playSfx('hit');
      reportCopy(button, true);
    } catch (_) {
      if (legacyCopy(text)) {
        playSfx('hit');
        reportCopy(button, true);
      } else {
        playSfx('miss');
        reportCopy(button, false);
      }
    }
  }

  if ('CommandEvent' in window) {
    document.addEventListener('command', (event) => {
      if (event.command && event.command.startsWith('--copy')) {
        copyFromTarget(event.source, event.target);
      }
    }, true);
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command^="--copy"]');
      if (!button) return;
      const targetId = button.getAttribute('commandfor');
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) copyFromTarget(button, target);
    });
  }

  /* ------------------------------------------------------------------------
     Event Delegation & Controls Wiring
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (event) => {
    const tokenBtn = event.target.closest('.otr-token');
    if (tokenBtn) {
      handleTokenClick(tokenBtn);
      return;
    }

    const flagBtn = event.target.closest('[data-action="flag-dodge"]');
    if (flagBtn) {
      handleFlagSubmit(Number(flagBtn.dataset.caseIdx));
      return;
    }

    const clearBtn = event.target.closest('[data-action="clear-tokens"]');
    if (clearBtn) {
      handleClearSelection(Number(clearBtn.dataset.caseIdx));
      return;
    }

    const followBtn = event.target.closest('.otr-followup-btn');
    if (followBtn) {
      handleFollowUpClick(followBtn);
      return;
    }

    const tabBtn = event.target.closest('.otr-case-tab');
    if (tabBtn) {
      playSfx('click');
      showCase(Number(tabBtn.dataset.caseIdx), { autoStartClock: false, scroll: false });
      return;
    }

    const navBtn = event.target.closest('[data-nav-case]');
    if (navBtn) {
      const targetVal = navBtn.dataset.navCase;
      playSfx('click');
      if (targetVal === 'verdict') {
        pauseAllAudio();
        stopClock();
        const verdictSec = document.getElementById('otr-verdict-section');
        if (verdictSec) {
          verdictSec.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        }
      } else if (state.isRecoveryPass && Number(targetVal) > state.activeIdx) {
        advanceToNextCase();
      } else {
        showCase(Number(targetVal), { autoStartClock: true, scroll: true });
      }
      return;
    }

    const dossierTrigger = event.target.closest('[data-open-dossier]');
    if (dossierTrigger) {
      openDossierDialog();
      return;
    }
  });

  if (clockModeBtn) {
    clockModeBtn.addEventListener('click', () => {
      state.timedMode = !state.timedMode;
      clockModeBtn.setAttribute('aria-pressed', state.timedMode ? 'true' : 'false');
      clockModeBtn.textContent = state.timedMode ? 'Clock: 45s Timed' : 'Clock: Untimed Study';
      if (!state.timedMode) {
        stopClock();
      } else if (!state.cases[state.activeIdx].stage2Done) {
        state.clockRemaining = PRESS_CLOCK_SECONDS;
      }
      renderClock();
      updateAllScoresAndVerdict();
      playSfx('click');
      announce(state.timedMode ? '45-second press clock enabled.' : 'Untimed study mode enabled.');
    });
  }

  const sfxToggleBtn = document.getElementById('otr-sfx-toggle');
  function renderSfxToggle() {
    if (!sfxToggleBtn) return;
    sfxToggleBtn.setAttribute('aria-pressed', state.sfxEnabled ? 'true' : 'false');
    sfxToggleBtn.classList.toggle('is-muted', !state.sfxEnabled);
    sfxToggleBtn.textContent = state.sfxEnabled ? 'Desk SFX: On' : 'Desk SFX: Muted';
  }
  function toggleSfx() {
    state.sfxEnabled = !state.sfxEnabled;
    try {
      localStorage.setItem(SFX_STORAGE_KEY, state.sfxEnabled ? '0' : '1');
    } catch (_) {}
    renderSfxToggle();
    if (state.sfxEnabled) playSfx('click');
    announce(state.sfxEnabled ? 'Press desk sound effects on.' : 'Press desk sound effects muted.');
  }
  if (sfxToggleBtn) {
    renderSfxToggle();
    sfxToggleBtn.addEventListener('click', toggleSfx);
  }

  const retryMissedBtn = document.getElementById('otr-retry-missed-btn');
  if (retryMissedBtn) {
    retryMissedBtn.addEventListener('click', startReplayMissedBriefings);
  }

  const exitRecoveryBtn = document.getElementById('otr-exit-recovery-btn');
  if (exitRecoveryBtn) {
    exitRecoveryBtn.addEventListener('click', () => {
      state.isRecoveryPass = false;
      state.recoveryQueue = [];
      updateAllScoresAndVerdict();
      playSfx('click');
      announce(`Exited recovery loop; all ${CASES.length} press briefings visible.`);
    });
  }

  const copyNotesBtn = document.getElementById('otr-copy-notes-btn');
  if (copyNotesBtn) {
    copyNotesBtn.addEventListener('click', () => {
      handleCopyStudyNotes(copyNotesBtn, document.getElementById('otr-notes-status'));
    });
  }

  const shareResultBtn = document.getElementById('otr-share-result-btn');
  if (shareResultBtn) {
    shareResultBtn.addEventListener('click', () => {
      handleShareResult(shareResultBtn, document.getElementById('otr-share-status'));
    });
  }

  const midCopyNotesBtn = document.getElementById('otr-mid-copy-notes-btn');
  if (midCopyNotesBtn) {
    midCopyNotesBtn.addEventListener('click', () => {
      handleCopyStudyNotes(midCopyNotesBtn, document.getElementById('otr-mid-notes-status'));
    });
  }

  /* Keyboard ergonomics: 1-4 follow-up, Enter flag/next, N/ArrowRight next, M mute, Left/Right across tokens */
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) {
      return;
    }

    if (dossierDialog && dossierDialog.open) return;

    const key = event.key;
    if (key === 'm' || key === 'M') {
      event.preventDefault();
      toggleSfx();
      return;
    }

    const activeCfg = CASES[state.activeIdx];
    const activeState = state.cases[state.activeIdx];
    if (!activeCfg || !activeState) return;

    if (key === 'n' || key === 'N') {
      event.preventDefault();
      advanceToNextCase();
      return;
    }

    if (key === 'ArrowRight' || key === 'ArrowLeft') {
      const tokBtn = target && target.closest ? target.closest('.otr-token') : null;
      if (tokBtn) {
        const board = tokBtn.closest('.otr-statement-board');
        if (board) {
          const all = Array.from(board.querySelectorAll('.otr-token'));
          const pos = all.indexOf(tokBtn);
          const nextPos = key === 'ArrowRight'
            ? Math.min(all.length - 1, pos + 1)
            : Math.max(0, pos - 1);
          if (nextPos !== pos && all[nextPos]) {
            event.preventDefault();
            all[nextPos].focus();
          }
        }
        return;
      }
      if (tag !== 'audio') {
        if (key === 'ArrowRight') {
          event.preventDefault();
          advanceToNextCase();
        } else if (key === 'ArrowLeft' && state.activeIdx > 0) {
          event.preventDefault();
          playSfx('click');
          showCase(state.activeIdx - 1, { autoStartClock: false, scroll: true });
        }
      }
      return;
    }

    if (activeState.stage1Done && !activeState.stage2Done && /^[1-4]$/.test(key)) {
      const optLetters = ['a', 'b', 'c', 'd'];
      const optKey = optLetters[Number(key) - 1];
      const panel = document.getElementById(`otr-panel-${activeCfg.id}`);
      const btn = panel ? panel.querySelector(`.otr-followup-btn[data-opt="${optKey}"]`) : null;
      if (btn && !btn.disabled) {
        event.preventDefault();
        handleFollowUpClick(btn);
      }
      return;
    }

    if (key === 'Enter') {
      const isInteractive = Boolean(target && target.closest && target.closest('button, a, summary, audio, [tabindex="0"]'));
      if (!activeState.stage1Done) {
        if (!isInteractive && activeState.selectedTokens.size > 0) {
          event.preventDefault();
          handleFlagSubmit(state.activeIdx);
        }
      } else if (activeState.stage2Done) {
        if (!isInteractive) {
          event.preventDefault();
          advanceToNextCase();
        }
      }
    }
  });

  const startBriefingBtn = document.getElementById('otr-start-btn');
  if (startBriefingBtn) {
    startBriefingBtn.addEventListener('click', () => {
      showCase(0, { autoStartClock: true, scroll: true });
      playSfx('click');
    });
  }

  const resetBtn = document.getElementById('otr-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetBriefing);
  }

  /* Expose deterministic helpers for automated checks */
  window.__gmOffTheRecordEngine = {
    CASES,
    getState: () => state,
    startReplayMissedBriefings,
    buildStudyNotesText,
    buildShareResultText,
    recordStudyDay,
    loadPersonalBest
  };

  /* ------------------------------------------------------------------------
     Initialise
     ------------------------------------------------------------------------ */
  initLazyAudioFallback();
  CASES.forEach((_, idx) => updateSelectionHint(idx));
  showCase(0, { autoStartClock: false, scroll: false });
  updateAllScoresAndVerdict();
})();
