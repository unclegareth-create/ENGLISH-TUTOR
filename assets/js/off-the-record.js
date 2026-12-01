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
      }
    }
  ];

  const PRESS_CLOCK_SECONDS = 45;

  const state = {
    activeIdx: 0,
    sfxEnabled: true,
    timedMode: true,
    clockRunning: false,
    clockRemaining: PRESS_CLOCK_SECONDS,
    clockTimerId: null,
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
        [392.0, 523.25, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.055);
          gain.gain.setValueAtTime(0.055, now + i * 0.055);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.18);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.055);
          osc.stop(now + i * 0.055 + 0.2);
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
    if (completedCases === 0) {
      return {
        rank: 'Briefing Pending',
        note: 'Complete any press briefing above to build your C1/C2 pragmatics dossier. Each case awards 1 Press Credit for pinning the slippery phrase and 1 Press Credit for firing the surgical follow-up.'
      };
    }
    if (totalCredits >= 11) {
      return {
        rank: 'Belfast Bureau Chief',
        note: 'Razor-sharp pragmatic ear. You spotted passive agency deletion, non-denials, hedge stacks, and loaded premises on the fly, and pinned officials down using calm C1/C2 structures rather than noisy rants.'
      };
    }
    if (totalCredits >= 8) {
      return {
        rank: 'Senior Political Correspondent',
        note: 'Strong command of subtext and register. You caught most evasions cleanly; tighten up the one or two devices where polite framing or abstract nouns slipped past on first listening.'
      };
    }
    if (totalCredits >= 5) {
      return {
        rank: 'Desk Reporter',
        note: 'Solid instincts, especially once the wording sits in front of you. Practise dismantling presuppositions and nominalisations aloud in IELTS Part 3 or boardroom Q&A so calm C1 pushback becomes automatic.'
      };
    }
    return {
      rank: 'Junior Press Trainee',
      note: 'Good warm-up round. Official PR English is designed to sound polite while committing to nothing. Open the Pragmatics Field Guide to review the six blueprints, then run the press desk a second time.'
    };
  }

  function updateAllScoresAndVerdict() {
    const totals = computeTotals();

    if (scoreReadoutEl) {
      scoreReadoutEl.textContent = `${totals.totalCredits} / 12`;
    }
    if (progressReadoutEl) {
      progressReadoutEl.textContent = `${totals.completedCases} / 6`;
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

      if (cState.stage2Done) {
        statusEl.textContent = `${caseCredits} / 2 Credits`;
      } else if (cState.stage1Done) {
        statusEl.textContent = 'Stage 2 Ready';
      } else {
        statusEl.textContent = 'Unread';
      }
    });

    // Update Verdict Card
    const profile = getVerdictProfile(totals.totalCredits, totals.completedCases);
    if (verdictRankEl) verdictRankEl.textContent = profile.rank;
    if (verdictScoreEl) verdictScoreEl.textContent = `${totals.totalCredits} / 12`;
    if (verdictDodgeEl) verdictDodgeEl.textContent = `${totals.dodgesPinned} / 6 (${Math.round((totals.dodgesPinned / 6) * 100)}%)`;
    if (verdictFollowEl) verdictFollowEl.textContent = `${totals.followupsPinned} / 6`;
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
        `Press Credits: ${totals.totalCredits} / 12 (${totals.completedCases} of 6 cases filed)`,
        `Dodge Detection: ${totals.dodgesPinned} / 6 (${Math.round((totals.dodgesPinned / 6) * 100)}%)`,
        `Surgical C1/C2 Follow-Ups: ${totals.followupsPinned} / 6`,
        `Mode: ${state.timedMode ? '45s Timed Press Clock' : 'Untimed Study Mode'}`,
        missedDevices.length
          ? `Focus Next: ${missedDevices.join(', ')}`
          : totals.completedCases === 6
            ? 'Focus Next: Clean sweep across all 6 C1/C2 pragmatics devices.'
            : 'Focus Next: Complete all 6 press briefings to log full profile.',
        'Source: https://garethenglish.com/off-the-record.html'
      ];
      verdictCopyPreEl.textContent = lines.join('\n');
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
      fbEl.hidden = false;
      fbEl.className = `otr-feedback-banner ${cState.stage2Hit ? 'is-ok' : 'is-wrong'}`;
      fbEl.innerHTML =
        `<div class="otr-feedback-head">${cState.stage2Hit ? 'Surgical Pin-Down (+1 Press Credit)' : 'Official Escaped (0 Credits)'}</div>` +
        `<p class="otr-feedback-text">${cfg.optionFeedback[optKey]}</p>`;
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
    if (totals.completedCases === CASES.length) {
      playSfx('stamp');
      announce(`All 6 press briefings filed. Final score: ${totals.totalCredits} out of 12 Press Credits.`);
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
  function resetBriefing() {
    pauseAllAudio();
    stopClock();

    CASES.forEach((cfg, idx) => {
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
    });

    showCase(0, { autoStartClock: false, scroll: true });
    updateAllScoresAndVerdict();
    playSfx('stamp');
    announce('All six press briefings reset to the beginning.');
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
  if (sfxToggleBtn) {
    sfxToggleBtn.addEventListener('click', () => {
      state.sfxEnabled = !state.sfxEnabled;
      sfxToggleBtn.setAttribute('aria-pressed', state.sfxEnabled ? 'true' : 'false');
      sfxToggleBtn.classList.toggle('is-muted', !state.sfxEnabled);
      sfxToggleBtn.textContent = state.sfxEnabled ? 'Desk SFX: On' : 'Desk SFX: Muted';
      if (state.sfxEnabled) playSfx('click');
    });
  }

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

  /* ------------------------------------------------------------------------
     Initialise
     ------------------------------------------------------------------------ */
  initLazyAudioFallback();
  CASES.forEach((_, idx) => updateSelectionHint(idx));
  showCase(0, { autoStartClock: false, scroll: false });
  updateAllScoresAndVerdict();
})();
