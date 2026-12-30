/* ==========================================================================
   Gareth English Interactive Lab: 4-Door Track Controller (lab.js)
   ========================================================================== */
const LabStudio = (() => {
  'use strict';

  const SFX_STORAGE_KEY = 'gm_lab_sfx';
  const RECENT_STORAGE_KEY = 'gm_lab_recent_v1';
  const DAILY_DESK_COLLAPSED_KEY = 'gm_lab_daily_desk_collapsed_v1';
  const STUDY_DAYS_STORAGE_KEY = 'gm_study_days_v1';
  const MAX_RECENT_TOOLS = 4;
  const VALID_TRACKS = ['overview', 'ielts', 'cae', 'c2', 'games'];

  const VALID_CODE_HASHES = [
    'df3a72ff4ff87f6d',
    '410a91742e314132',
    '36d29a47ba9eca49',
    'ba6766737503c529'
  ];

  const LEGACY_HASH_ROUTES = {
    '#exam-lab': { track: 'cae', scrollTarget: '#lab-panels' },
    '#arcade': { track: 'games', scrollTarget: '#lab-panels' },
    '#chronicle-88': { track: 'games', scrollTarget: '#lab-panels' },
    '#interactive-tools': { track: 'games', scrollTarget: '#lab-panels' },
    '#bespoke-samples': { track: 'games', scrollTarget: '#bespoke-samples' },
    '#professor-west': { track: 'games', scrollTarget: '#professor-west' },
    '#courses': { track: 'c2', scrollTarget: '#gothic-course' },
    '#gothic-course': { track: 'c2', scrollTarget: '#gothic-course' },
    '#study-guides': { track: 'overview', scrollTarget: '#study-guides-bridge' },
    '#classroom-research': { track: 'overview', scrollTarget: '#study-guides-bridge' },
    '#resources': { track: 'overview', scrollTarget: '#study-guides-bridge' },
    '#belfast-desk-dropbox': { openDesk: true, scrollTarget: '#belfast-desk-dropbox' }
  };

  const SAMPLE_QUIZZES = [
    {
      track: 'ielts',
      trackLabel: 'Open IELTS 7.0 to 8.5 track',
      tag: 'IELTS Syntax: Passive Reporting',
      toolTitle: 'IELTS & C1 Syntax Workbench',
      toolSummary: 'Replace memorised thesaurus padding with the five C1 sentence structures examiners actually credit at Band 7.5+.',
      toolUrl: 'ielts-c1-syntax-workbench.html',
      prompt: 'Rewrite without "People": "People widely believe that urban green spaces reduce stress." -> "Urban green spaces _______ reduce stress."',
      options: [
        {
          text: 'A) are widely believed to',
          correct: true,
          explain: 'Spot on. Subject + passive reporting verb ("are widely believed") + to-infinitive is a crisp Band 8.0+ / C1 academic shift.'
        },
        {
          text: 'B) widely believe to',
          correct: false,
          explain: 'Careful: "spaces" are the subject of the belief, not the thinker, so you need the passive form "are widely believed to".'
        }
      ]
    },
    {
      track: 'cae',
      trackLabel: 'Open Cambridge C1 (CAE) track',
      tag: 'CAE Part 4: Key Word Transformation (WORD: CHANCE)',
      toolTitle: '4-Step Part 4 Elimination Workbench',
      toolSummary: 'Practise my 4-Step Strike Out the Echoes method with strict 3 to 6 word guardrails and instant error hints.',
      toolUrl: 'part4-elimination-workbench.html',
      prompt: '"I happened to meet my old lecturer on the train." -> "I met my old lecturer _______ on the train." (Use CHANCE, unchanged)',
      options: [
        {
          text: 'A) purely by chance',
          correct: true,
          explain: 'Spot on (2/2 marks). "Purely by chance" keeps CHANCE unchanged, fits 3 to 6 words, and captures "happened to".'
        },
        {
          text: 'B) by a pure chance',
          correct: false,
          explain: 'Watch the article: the fixed Cambridge phrase is "by chance" (no "a"), so "purely by chance" or "entirely by chance" scores full marks.'
        }
      ]
    },
    {
      track: 'c2',
      trackLabel: 'Open Cambridge C2 (CPE) track',
      tag: 'CPE Subtext: British Understatement',
      toolTitle: 'Between the Lines: C1/C2 Subtext',
      toolSummary: 'Decode polite hedging, diplomatic pushback, and quiet irony across 36 C1/C2 reading, listening, and workplace exchanges.',
      toolUrl: 'between-the-lines.html',
      prompt: 'In a project review, a senior colleague says: "That is certainly an ambitious timeline." What are they actually signalling?',
      options: [
        {
          text: 'A) The deadline looks unrealistic and needs revision.',
          correct: true,
          explain: 'Spot on. In British professional English, "certainly ambitious" paired with steady tone is polite code for "this schedule will slip".'
        },
        {
          text: 'B) They are thrilled by the speed of the plan.',
          correct: false,
          explain: 'Watch the hedge: "certainly" softens a sceptical judgement rather than praising the deadline.'
        }
      ]
    },
    {
      track: 'games',
      trackLabel: 'Open Games & Bespoke Studio',
      tag: 'Chronicle \'88: Narrative Tenses',
      toolTitle: 'Chronicle \'88 (5 Playable Tapes)',
      toolSummary: 'Interrogate suspects, catch broken alibis, and roll the dice under pressure across five retro detective episodes (B1 to C2).',
      toolUrl: 'chronicle-88.html',
      prompt: 'Which suspect was ALREADY out of the vault when the 23:15 alarm went off?',
      options: [
        {
          text: 'A) "When the alarm went off, I left the vault."',
          correct: false,
          explain: 'Past Simple ("I left") puts their exit AFTER the alarm sounded. Caught red-handed.'
        },
        {
          text: 'B) "When the alarm went off, I had already left the vault."',
          correct: true,
          explain: 'Alibi confirmed. Past Perfect ("had already left") places the exit cleanly before the 23:15 alarm.'
        }
      ]
    }
  ];

  // Default SFX to OFF unless explicitly enabled by the visitor
  let sfxOn = false;
  try {
    sfxOn = localStorage.getItem(SFX_STORAGE_KEY) === 'on';
  } catch (_) {}

  let audioCtx = null;
  let activeTrack = 'overview';
  let activeQuizIdx = 0;

  /* ---------- Click-Only Web Audio Feedback ---------- */
  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq = 640, dur = 0.05, type = 'sine', vol = 0.03) {
    if (!sfxOn) return;
    try {
      ensureAudio();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.01);
    } catch (_) {}
  }

  function syncSFXButtons() {
    document.querySelectorAll('[data-sfx-toggle]').forEach((btn) => {
      btn.classList.toggle('sfx-on', sfxOn);
      btn.setAttribute('aria-pressed', String(sfxOn));
      const lbl = btn.querySelector('[data-sfx-label]');
      const icon = btn.querySelector('[data-sfx-icon]');
      if (lbl) lbl.textContent = sfxOn ? 'SFX: ON' : 'SFX: OFF';
      if (icon) icon.className = sfxOn ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    });
  }

  function toggleSFX() {
    sfxOn = !sfxOn;
    try {
      localStorage.setItem(SFX_STORAGE_KEY, sfxOn ? 'on' : 'off');
    } catch (_) {}
    syncSFXButtons();
    if (sfxOn) playTone(880, 0.06, 'triangle', 0.035);
  }

  /* ---------- Track Switcher & URL State Sync ---------- */
  function normalizeTrack(raw) {
    const clean = String(raw || '').trim().toLowerCase();
    return VALID_TRACKS.includes(clean) ? clean : 'overview';
  }

  function buildTrackUrl(track) {
    const url = new URL(window.location.href);
    url.searchParams.delete('wing');
    url.searchParams.delete('q');
    if (track === 'overview') {
      url.searchParams.delete('track');
    } else {
      url.searchParams.set('track', track);
    }
    url.hash = '';
    return url.pathname + (url.search ? url.search : '');
  }

  function selectTrack(track, options = {}) {
    const {
      updateHistory = true,
      replaceHistory = false,
      scrollToPanels = false,
      focusTab = false,
      silent = false
    } = options;

    const targetTrack = normalizeTrack(track);
    activeTrack = targetTrack;

    // Choosing a track always returns the visitor from search results to the tabbed view
    if (searchState.active && !options.keepSearch) {
      clearSearch({ focusInput: false, updateUrl: false });
    }

    if (!silent) {
      playTone(targetTrack === 'overview' ? 520 : 640, 0.05, 'triangle', 0.03);
    }

    // 1. Update single-row Track Tablist (ARIA + roving tabindex + scrollIntoView)
    const tablist = document.getElementById('lab-track-tablist');
    if (tablist) {
      tablist.querySelectorAll('[role="tab"]').forEach((tab) => {
        const isSelected = tab.dataset.track === targetTrack;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        if (isSelected) {
          try {
            tab.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
          } catch (_) {
            tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          }
          if (focusTab) tab.focus();
        }
      });
    }

    // 2. Sync the 4 Entry Door cards
    document.querySelectorAll('.lab-door[data-door]').forEach((door) => {
      const isSelected = door.dataset.door === targetTrack;
      door.classList.toggle('is-active', isSelected);
      door.setAttribute('aria-pressed', String(isSelected));
    });

    // 3. Toggle panels using hidden="until-found" for inactive panels
    document.querySelectorAll('#lab-panels > .track-panel').forEach((panel) => {
      if (panel.dataset.panel === targetTrack) {
        panel.removeAttribute('hidden');
      } else {
        panel.hidden = 'until-found';
      }
    });

    // 4. Sync URL query param (?track=)
    if (updateHistory && window.history && typeof window.history.pushState === 'function') {
      const nextUrl = buildTrackUrl(targetTrack);
      const currentUrl = window.location.pathname + window.location.search;
      if (nextUrl !== currentUrl) {
        if (replaceHistory) {
          window.history.replaceState({ track: targetTrack }, '', nextUrl);
        } else {
          window.history.pushState({ track: targetTrack }, '', nextUrl);
        }
      }
    }

    if (scrollToPanels) {
      const anchor = document.getElementById('lab-track-nav');
      if (anchor) {
        anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  /* ---------- Keyboard Roving Focus (Selection by Activation) ---------- */
  function initTrackTablist() {
    const tablist = document.getElementById('lab-track-tablist');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

    tablist.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (!tab || !tab.dataset.track) return;
      selectTrack(tab.dataset.track, { updateHistory: true, scrollToPanels: false });
    });

    tablist.addEventListener('keydown', (e) => {
      const current = e.target.closest('[role="tab"]');
      if (!current) return;
      const idx = tabs.indexOf(current);
      if (idx === -1) return;

      let nextIdx = null;
      if (e.key === 'ArrowRight') {
        nextIdx = (idx + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft') {
        nextIdx = (idx - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = tabs.length - 1;
      }

      if (nextIdx !== null) {
        e.preventDefault();
        tabs.forEach((t, i) => t.setAttribute('tabindex', i === nextIdx ? '0' : '-1'));
        tabs[nextIdx].focus();
      }
    });

    // Return roving tabindex to the selected tab when focus leaves the tablist
    tablist.addEventListener('focusout', (e) => {
      if (!tablist.contains(e.relatedTarget)) {
        tabs.forEach((t) => {
          const isSelected = t.getAttribute('aria-selected') === 'true';
          t.setAttribute('tabindex', isSelected ? '0' : '-1');
        });
      }
    });

    // IntersectionObserver fallback for edge scroll fades when scroll-driven animations are unsupported
    if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && !CSS.supports('animation-timeline', 'scroll()') && 'IntersectionObserver' in window) {
      const first = tablist.firstElementChild;
      const last = tablist.lastElementChild;
      if (first && last) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach(({ target, intersectionRatio }) => {
              tablist.classList.toggle(target === first ? 'more-start' : 'more-end', intersectionRatio < 1);
            });
          },
          { root: tablist, threshold: 1, rootMargin: '1px' }
        );
        observer.observe(first);
        observer.observe(last);
      }
    }
  }

  /* ---------- Find-in-Page beforematch Sync (search-hidden-content) ---------- */
  function initBeforeMatchSync() {
    const panelsRoot = document.getElementById('lab-panels');
    if (!panelsRoot) return;

    if ('onbeforematch' in HTMLElement.prototype) {
      panelsRoot.addEventListener('beforematch', (e) => {
        const matchedPanel = e.target && e.target.closest ? e.target.closest('.track-panel') : null;
        if (!matchedPanel || !matchedPanel.dataset.panel) return;
        selectTrack(matchedPanel.dataset.panel, {
          updateHistory: true,
          replaceHistory: true,
          scrollToPanels: false,
          focusTab: false,
          silent: true
        });
      });
    }
  }

  /* ---------- Overview Section B: 4-Track Live Sample Question ---------- */
  function renderSampleQuiz(idx, focusTab = false, silent = false) {
    const safeIdx = ((idx % SAMPLE_QUIZZES.length) + SAMPLE_QUIZZES.length) % SAMPLE_QUIZZES.length;
    activeQuizIdx = safeIdx;
    const item = SAMPLE_QUIZZES[safeIdx];

    if (!silent) {
      playTone(540 + safeIdx * 70, 0.05, 'triangle', 0.03);
    }

    const tabs = document.querySelectorAll('#sample-quiz-tablist [role="tab"]');
    tabs.forEach((tab, i) => {
      const selected = i === safeIdx;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      if (focusTab && selected) tab.focus();
    });

    const panel = document.getElementById('sample-quiz-panel');
    if (panel) panel.setAttribute('aria-labelledby', `sample-quiz-tab-${safeIdx}`);

    const tagEl = document.getElementById('sample-quiz-tag');
    const statusEl = document.getElementById('sample-quiz-status');
    const promptEl = document.getElementById('sample-quiz-prompt');
    const optionsEl = document.getElementById('sample-quiz-options');
    const feedbackEl = document.getElementById('sample-quiz-feedback');
    const asideTitle = document.getElementById('sample-quiz-tool-title');
    const asideDesc = document.getElementById('sample-quiz-tool-desc');
    const trackBtn = document.getElementById('sample-quiz-track-btn');
    const toolLink = document.getElementById('sample-quiz-tool-link');

    if (tagEl) tagEl.textContent = item.tag;
    if (statusEl) statusEl.textContent = 'Pick one option';
    if (promptEl) promptEl.textContent = item.prompt;
    if (asideTitle) asideTitle.textContent = item.toolTitle;
    if (asideDesc) asideDesc.textContent = item.toolSummary;
    if (trackBtn) {
      trackBtn.textContent = item.trackLabel;
      trackBtn.dataset.trackJump = item.track;
    }
    if (toolLink) toolLink.href = item.toolUrl;

    if (feedbackEl) {
      feedbackEl.classList.add('hidden');
      feedbackEl.textContent = '';
    }

    if (optionsEl) {
      optionsEl.innerHTML = '';
      item.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';
        btn.textContent = opt.text;
        btn.addEventListener('click', () => {
          optionsEl.querySelectorAll('.quiz-option-btn').forEach((b) => {
            b.classList.remove('is-correct', 'is-wrong');
          });
          btn.classList.add(opt.correct ? 'is-correct' : 'is-wrong');
          if (statusEl) statusEl.textContent = opt.correct ? 'Correct' : 'Try the other option';
          if (feedbackEl) {
            feedbackEl.textContent = opt.explain;
            feedbackEl.classList.remove('hidden');
          }
          if (opt.correct) {
            playTone(660, 0.08, 'triangle', 0.045);
            setTimeout(() => playTone(880, 0.1, 'triangle', 0.045), 70);
          } else {
            playTone(230, 0.1, 'sawtooth', 0.035);
          }
        });
        optionsEl.appendChild(btn);
      });
    }
  }

  function initSampleQuiz() {
    const tablist = document.getElementById('sample-quiz-tablist');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

    tablist.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (!tab) return;
      const idx = Number(tab.dataset.quiz);
      if (!Number.isNaN(idx)) renderSampleQuiz(idx, false, false);
    });

    // Selection follows focus on the instant micro-quiz (no URL side effects)
    tablist.addEventListener('keydown', (e) => {
      const current = e.target.closest('[role="tab"]');
      if (!current) return;
      const idx = tabs.indexOf(current);
      if (idx === -1) return;

      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        renderSampleQuiz(nextIdx, true, false);
      }
    });

    renderSampleQuiz(0, false, true);
  }

  /* ---------- Post-Stripe Safety Unlock Handler ---------- */
  function hashAccessCode(raw) {
    const clean = String(raw || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!clean) return '';
    let h1 = 0x811c9dc5;
    let h2 = 5381;
    for (let i = 0; i < clean.length; i++) {
      const c = clean.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = (Math.imul(h2, 33) ^ c) >>> 0;
    }
    return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
  }

  function handleStripeUnlock(params) {
    const unlockParam = params.get('unlock');
    const sessionId = params.get('session_id') || '';
    const isDirectUnlock =
      params.get('unlocked') === 'true' ||
      /^cs_(?:live|test)_[A-Za-z0-9_]{20,}$/.test(sessionId);

    if (isDirectUnlock || (unlockParam && VALID_CODE_HASHES.includes(hashAccessCode(unlockParam)))) {
      try {
        localStorage.setItem('da_archive_unlocked', 'true');
        localStorage.setItem('da_canon_unlocked', 'true');
        localStorage.setItem('da_course_unlocked_v1', 'true');
      } catch (_) {}

      const banner = document.getElementById('lab-unlock-banner');
      if (banner) banner.classList.remove('hidden');
    }
  }

  /* ---------- Belfast Desk Drop-Box (#belfast-desk-dropbox) ---------- */
  function openBelfastDesk(scrollIntoView = true) {
    const details = document.getElementById('belfast-desk-dropbox');
    if (!details) return;
    details.open = true;
    if (scrollIntoView) {
      setTimeout(() => {
        details.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }

  function readDeskDropboxTelemetry() {
    let lastFreeTool = 'lab';
    try {
      lastFreeTool = localStorage.getItem('gm_last_free_tool') || 'lab';
    } catch (_) {}

    let candidateDossier = '';
    try {
      const rawSummary = localStorage.getItem('gm_active_dossier_summary');
      const rawState = localStorage.getItem('gm_candidate_dossier_v1');
      let parsedState = null;
      if (rawState) {
        try { parsedState = JSON.parse(rawState); } catch (_) {}
      }
      const hasUpdatedSkill = Boolean(
        parsedState &&
        parsedState.skills &&
        Object.values(parsedState.skills).some((sk) => sk && sk.lastUpdated)
      );
      if (rawSummary) {
        let summary = null;
        try { summary = JSON.parse(rawSummary); } catch (_) {}
        const hasPlayed = Boolean(
          summary && (
            (summary.gamesCompleted || 0) > 0 ||
            (summary.drillsCompleted || 0) > 0 ||
            hasUpdatedSkill ||
            (summary.gamesCompleted === undefined && summary.drillsCompleted === undefined && summary.code)
          )
        );
        if (hasPlayed) {
          const parts = [];
          if (summary.code) parts.push(summary.code);
          if (summary.cefrShort || summary.cefrBand) parts.push(summary.cefrShort || summary.cefrBand);
          if (typeof summary.overallAccuracy === 'number') parts.push(`Overall ${summary.overallAccuracy}%`);
          if (summary.weakestSkill) {
            parts.push(
              `Focus: ${summary.weakestSkill}${typeof summary.weakestAccuracy === 'number' ? ` (${summary.weakestAccuracy}%)` : ''}`
            );
          }
          candidateDossier = parts.join(' | ') || rawSummary.slice(0, 400);
        }
      }
    } catch (_) {}

    return { lastFreeTool, candidateDossier };
  }

  function initBelfastDeskDropbox() {
    const deskForm = document.getElementById('belfast-desk-dropbox-form');
    if (!deskForm) return;

    const lastToolField = document.getElementById('dropbox-last-free-tool');
    const dossierField = document.getElementById('dropbox-candidate-dossier');
    const successBanner = document.getElementById('dropbox-success-banner');
    const resetBtn = document.getElementById('dropbox-reset-btn');
    const statusEl = document.getElementById('dropbox-form-status');
    const submitBtn = document.getElementById('dropbox-submit-btn');
    const emailInput = document.getElementById('dropbox-email');
    const messageInput = document.getElementById('dropbox-message');

    const syncTelemetryInputs = () => {
      const tel = readDeskDropboxTelemetry();
      if (lastToolField) lastToolField.value = tel.lastFreeTool;
      if (dossierField) dossierField.value = tel.candidateDossier;
    };

    syncTelemetryInputs();

    [emailInput, messageInput].forEach((field) => {
      if (!field) return;
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          field.removeAttribute('aria-invalid');
        }
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (successBanner) successBanner.classList.add('hidden');
        deskForm.classList.remove('hidden');
        if (statusEl) {
          statusEl.textContent = '';
          statusEl.className = 'desk-status';
        }
        if (messageInput) messageInput.focus();
      });
    }

    deskForm.addEventListener('submit', async (e) => {
      if (typeof window.fetch !== 'function' || typeof window.FormData !== 'function') return;
      if (deskForm.dataset.submitting === 'true') {
        e.preventDefault();
        return;
      }
      e.preventDefault();

      const emailVal = emailInput ? emailInput.value.trim() : '';
      const msgVal = messageInput ? messageInput.value.trim() : '';

      if (!emailVal || !emailVal.includes('@')) {
        if (emailInput) {
          emailInput.setAttribute('aria-invalid', 'true');
          emailInput.focus();
        }
        if (statusEl) {
          statusEl.className = 'desk-status desk-status--error';
          statusEl.textContent = 'Please enter a valid email address so I can send your 24h red-pen note.';
        }
        return;
      }

      if (!msgVal) {
        if (messageInput) {
          messageInput.setAttribute('aria-invalid', 'true');
          messageInput.focus();
        }
        if (statusEl) {
          statusEl.className = 'desk-status desk-status--error';
          statusEl.textContent = 'Please add your question, short paragraph, or Part 4 attempts first.';
        }
        return;
      }

      syncTelemetryInputs();
      const originalBtnText = submitBtn ? submitBtn.textContent : 'Send to My Belfast Desk (Free 24h Note)';
      deskForm.dataset.submitting = 'true';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending to Gareth...';
      }
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.className = 'desk-status';
      }

      try {
        const response = await fetch(deskForm.action || 'https://formspree.io/f/mvkgrwvj', {
          method: 'POST',
          body: new FormData(deskForm),
          headers: { Accept: 'application/json' }
        });

        if (!response.ok) {
          let errorMessage = 'Could not send your message right now.';
          try {
            const payload = await response.json();
            if (payload && Array.isArray(payload.errors) && payload.errors.length) {
              errorMessage = payload.errors.map((err) => err.message).filter(Boolean).join(' ');
            }
          } catch (_) {}
          throw new Error(errorMessage);
        }

        if (window.CandidateDossier && typeof window.CandidateDossier.saveEmail === 'function') {
          window.CandidateDossier.saveEmail(emailVal);
        }
        if (typeof window.trackFunnelEvent === 'function') {
          window.trackFunnelEvent('lab_desk_dropbox_succeeded', { source: 'lab_inline_desk_dropbox' });
        }

        deskForm.reset();
        syncTelemetryInputs();
        deskForm.classList.add('hidden');
        if (successBanner) successBanner.classList.remove('hidden');
      } catch (_) {
        if (statusEl) {
          statusEl.className = 'desk-status desk-status--error';
          statusEl.innerHTML =
            'Your message was not sent yet (your text above is still saved). Please try again in a moment, or email me directly at <a href="mailto:gareth@garethenglish.com?subject=Lab%20Free%2024h%20Red-Pen%20Note">gareth@garethenglish.com</a>.';
        }
      } finally {
        delete deskForm.dataset.submitting;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  /* ---------- Cross-Lab Instant Search & Quick Filters ---------- */
  const TRACK_LABELS = {
    overview: 'Start Here',
    ielts: 'IELTS track',
    cae: 'C1 Advanced track',
    c2: 'C2 Proficiency track',
    games: 'Games & Studio'
  };

  const SEARCH_CHIPS = {
    progress: { label: 'My Progress', test: (entry) => Boolean(entry.progress) },
    part4: { label: 'Part 4', terms: ['part 4', 'key word transformation', 'kwt'] },
    writing: { label: 'Writing', terms: ['writing', 'essay', 'task 1', 'task 2', 'red pen', 'letter'] },
    speaking: { label: 'Speaking', terms: ['speak', 'spoken'] },
    listening: { label: 'Listening', terms: ['listen', 'connected speech', 'pronunciation', 'audio'] },
    reading: { label: 'Reading', terms: ['reading', 'gapped text', 'matching headings', 't/f/ng', 'true/false'] },
    b2: { label: 'B2 First', terms: ['b2 first', 'fce', 'b2 essay', 'b2 / c1'] },
    digital: { label: 'Digital & Scale', terms: ['inspera', 'digital exam', 'scale calculator', 'no spellcheck', 'computer-delivered'] },
    games: { label: 'Games', test: (entry) => entry.isGames },
    spectacles: { label: 'Spectacles', terms: ['visual spectacle'] }
  };

  /* ---------- Cross-Site Personal Best & Mastery Scanner ---------- */
  function safeJsonParse(raw) {
    if (!raw || typeof raw !== 'string') return null;
    try { return JSON.parse(raw); } catch (_) { return null; }
  }

  function posNum(v) {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function fmtNum(v) {
    return Math.round(Number(v) || 0).toLocaleString('en-GB');
  }

  function countTrue(obj) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return 0;
    let n = 0;
    Object.keys(obj).forEach((k) => { if (obj[k]) n += 1; });
    return n;
  }

  function normalizeCardHref(rawHref) {
    return String(rawHref || '').trim().split('#')[0].split('?')[0].toLowerCase();
  }

  const LAB_PROGRESS_SPECS = [
    { key: 'gm_redpen_best_v1', href: 'red-pen-speedrun.html', parse: (d) => {
      const score = posNum(d.bestScore), prec = posNum(d.bestPrecision), sweeps = posNum(d.cleanSweeps), streak = posNum(d.bestStreak);
      if (!score && !prec && !sweeps && !streak) return null;
      const mastered = sweeps >= 1 || prec >= 90 || score >= 75;
      const val = score ? (score <= 90 ? `${fmtNum(score)}/90 spans` : `${fmtNum(score)} spans`) : `${Math.round(prec)}%`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_subtext_best_v1', href: 'between-the-lines.html', parse: (d) => {
      const acc = posNum(d.bestAccuracy), dec = posNum(d.exchangesDecoded), streak = posNum(d.bestStreak);
      if (!acc && !dec && !streak) return null;
      const mastered = acc >= 90 || dec >= 30;
      const val = acc ? `${Math.round(acc)}%` : (dec ? `${dec <= 36 ? `${dec}/36` : dec} decoded` : `${streak} streak`);
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_speech_best_v1', href: 'connected-speech-lab.html', parse: (d) => {
      const acc = posNum(d.bestAccuracy) || posNum(d.bestRunAvg);
      const acts = Array.isArray(d.completedActs) ? d.completedActs.length : 0;
      const streak = posNum(d.bestStreak);
      if (!acc && !acts && !streak) return null;
      const mastered = acts >= 6 || acc >= 90;
      const val = acc ? `${Math.round(acc)}%` : `${Math.min(6, acts)}/6 acts`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_boardroom_best_v1', href: 'boardroom.html', parse: (d) => {
      const rep = posNum(d.bestRep), streak = posNum(d.bestStreak);
      if (!rep && !streak) return null;
      const mastered = rep >= 85 || streak >= 24;
      const val = rep ? `${Math.round(rep)}% rep` : (streak <= 30 ? `${streak}/30 streak` : `${streak} streak`);
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_reactor_best_v1', href: 'reactor.html', parse: (d) => {
      const score = posNum(d.bestScore), streak = posNum(d.bestStreak), od = posNum(d.bestOverdriveStreak);
      if (!score && !streak && !od) return null;
      const mastered = score >= 48 || streak >= 15 || od >= 15;
      const val = score ? (score <= 60 ? `${fmtNum(score)}/60 verbs` : `${fmtNum(score)} verbs`) : (od ? `Overdrive ${od}` : `${streak} streak`);
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_factory_best_v1', href: 'factory.html', parse: (d) => {
      const forged = posNum(d.bestForged), endless = posNum(d.bestEndlessForged), streak = posNum(d.bestStreak);
      if (!forged && !endless && !streak) return null;
      const mastered = forged >= 53 || endless >= 20;
      const val = forged ? (forged <= 66 ? `${forged}/66 forged` : `${forged} forged`) : (endless ? `Endless ${endless}` : `${streak} streak`);
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_part4dec_best_v1', href: 'c1-part4-deconstructor.html', parse: (d) => {
      const marks = posNum(d.bestMarks), full = posNum(d.bestFull);
      if (!marks && !full) return null;
      const mastered = marks >= 80 || full >= 40;
      const val = `${marks}/100 marks`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_aetheric_best_v1', href: 'aetheric-lens-articles.html', parse: (d) => {
      const total = posNum(d.bestTotal), max = posNum(d.totalChecks) || 24, score = posNum(d.bestScore);
      if (!total && !score && !posNum(d.bestStreak)) return null;
      const mastered = total >= max;
      const val = total ? `${total}/${max}` : `${fmtNum(score)} pts`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_orrery_best_v1', href: 'brass-orrery-memory-palace.html', parse: (d) => {
      const pct = posNum(d.bestPct), rings = posNum(d.ringsCompleted), maxR = posNum(d.totalRings) || 7;
      if (!pct && !rings && !posNum(d.bestSolved)) return null;
      const mastered = rings >= maxR || pct >= 90;
      const val = pct ? `${Math.round(pct)}%` : `${rings}/${maxR} rings`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_diagnostic_best_v1', href: 'c1-ielts-diagnostic.html', parse: (d) => {
      const score = posNum(d.bestScore), ans = posNum(d.bestAnswered);
      if (!score && !ans && !posNum(d.runsCompleted)) return null;
      const mastered = ans > 0 && score / ans >= 0.85;
      const val = ans ? `${score}/${ans}` : `${score} pts`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_c1report_best_v1', href: 'c1-report-proposal-builder.html', parse: (d) => {
      const cls = posNum(d.bestClassifier), p4 = posNum(d.bestPart4), rad = posNum(d.bestRadar);
      if (!cls && !p4 && !rad) return null;
      const mastered = cls >= 8 && p4 >= 4;
      const val = cls ? `${cls} classified` : `Part 4 ${p4 || rad}`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_caeessay_best_v1', href: 'cae-essay-builder-v2.html', parse: (d) => {
      const c1 = posNum(d.bestC1), words = posNum(d.bestWords), rubric = posNum(d.bestRubric), sweet = Boolean(d.sweetSpotHit);
      if (!c1 && !words && !sweet) return null;
      const mastered = sweet && rubric >= 17;
      const val = rubric ? `${rubric}/20` : `${c1} C1 devices`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_caespeak_best_v1', href: 'cae-speaking-parts-2-3.html', parse: (d) => {
      const phrases = posNum(d.bestPhrases), drills = posNum(d.bestDrills), stages = posNum(d.bestStages), drawer = posNum(d.bestDrawer);
      if (!phrases && !drills && !stages && !drawer) return null;
      const mastered = stages >= 4 && phrases >= 10;
      const val = phrases ? `${phrases} phrases` : `${drills || stages || drawer} done`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_cond_best_v1', href: 'conditionals-studio.html', parse: (d) => {
      const solved = posNum(d.bestSolved), goal = posNum(d.totalGoal) || 34, pct = posNum(d.bestPct);
      if (!solved && !pct && !posNum(d.c2Best)) return null;
      const mastered = pct >= 85 || solved >= goal;
      const val = pct ? `${Math.round(pct)}%` : `${solved}/${goal}`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_cpespeak_best_v1', href: 'cpe-speaking-studio.html', parse: (d) => {
      const phrases = posNum(d.bestPhrases), sections = posNum(d.bestSections), drawer = posNum(d.bestDrawer);
      if (!phrases && !drawer && sections <= 1) return null;
      const mastered = phrases >= 12;
      const val = `${phrases} C2 phrases`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_placenames_best_v1', href: 'english-place-names-c1-studio.html', parse: (d) => {
      const total = posNum(d.bestTotal), etym = posNum(d.bestEtymology);
      if (!total && !etym) return null;
      const mastered = total >= 28;
      const val = total ? `${total}/34` : `${etym} roots`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_fossiltraps_best_v1', href: 'fossilised-c1-traps-drill.html', parse: (d) => {
      const total = posNum(d.bestTotal);
      if (!total) return null;
      const mastered = total >= 27;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${total}/32` : `\u2605 Best: ${total}/32` };
    }},
    { key: 'gm_gaslight_best_v1', href: 'gaslight-inquisitor.html', parse: (d) => {
      const proofs = posNum(d.bestProofs), streak = posNum(d.bestStreak);
      if (!proofs && !streak) return null;
      const mastered = proofs >= 24;
      const val = proofs ? `${proofs} proofs` : `${streak} streak`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_crypt3d_best_v1', href: 'grammar-crypt-3d.html', parse: (d) => {
      const score = posNum(d.bestScore), rooms = posNum(d.roomsCleared), floor = posNum(d.deepestFloor);
      if (!score && !rooms && !posNum(d.bestStreak)) return null;
      const mastered = rooms >= 10;
      const val = score ? `${fmtNum(score)} pts` : `Floor ${floor || 1}`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_proofsniper_best_v1', href: 'ielts-2-minute-proofread-sniper.html', parse: (d) => {
      const pct = posNum(d.bestPct), clean = posNum(d.bestClean), cleared = Array.isArray(d.paragraphsCleared) ? d.paragraphsCleared.length : 0;
      if (!pct && !clean && !cleared) return null;
      const mastered = pct >= 90 || cleared >= 3;
      const val = pct ? `${Math.round(pct)}%` : (cleared ? `${Math.min(3, cleared)}/3 para` : `${clean}/25 clean`);
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_syntaxwb_best_v1', href: 'ielts-c1-syntax-workbench.html', parse: (d) => {
      const solved = posNum(d.bestSolved), frames = posNum(d.bestScanFrames);
      if (!solved && !frames) return null;
      const mastered = solved >= 12;
      const val = solved ? `${solved} drills` : `${frames} frames`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_task1verbs_best_v1', href: 'ielts-task1-academic-verbs-drill.html', parse: (d) => {
      const total = posNum(d.bestTotal);
      if (!total) return null;
      const mastered = total >= 18;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${total}` : `\u2605 Best: ${total} verbs` };
    }},
    { key: 'gm_jsw_best_v1', href: 'jsw-c1-mansion.html', parse: (d) => {
      const relics = posNum(d.bestRelics), acc = posNum(d.bestAccuracyPct), runs = posNum(d.completedRuns), daily = posNum(d.dailyBestScore);
      if (!relics && !acc && !runs && !daily) return null;
      const mastered = runs >= 1 || relics >= 12;
      const val = acc ? `${Math.round(acc)}%` : (relics ? `${relics} relics` : `${fmtNum(daily)} pts`);
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_operation_nobody_best_v1', href: 'operation-nobody.html', parse: (d) => {
      const xpVal = posNum(d.bestXp) || posNum(d.xp), cleared = posNum(d.bestClearedCount) || (Array.isArray(d.cleared) ? d.cleared.length : 0);
      if (!xpVal && !cleared && !d.badgeClaimed) return null;
      const mastered = Boolean(d.badgeClaimed) || cleared >= 8;
      return { mastered, text: mastered ? '\u2713 Mastered' : `\u2605 Best: ${cleared}/9 stages` };
    }},
    { key: 'gm_prototype_zero_best_v1', href: 'prototype-zero.html', parse: (d) => {
      const xpVal = posNum(d.bestXp) || posNum(d.xp), cleared = posNum(d.bestClearedCount) || (Array.isArray(d.cleared) ? d.cleared.length : 0);
      if (!xpVal && !cleared && !d.badgeClaimed) return null;
      const mastered = Boolean(d.badgeClaimed) || cleared >= 8;
      return { mastered, text: mastered ? '\u2713 Mastered' : `\u2605 Best: ${cleared}/9 stages` };
    }},
    { key: 'gm_arcana_best_v1', href: 'rhetorical-arcana.html', parse: (d) => {
      const score = posNum(d.bestScore), streak = posNum(d.bestStreak);
      if (!score && !streak) return null;
      const mastered = score >= 12;
      const val = score ? `${fmtNum(score)} pts` : `${streak} streak`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_part2arc_best_v1', href: 'speaking-part2-arc-trainer.html', parse: (d) => {
      const audit = posNum(d.bestAuditScore), cards = Array.isArray(d.completedCardIds) ? d.completedCardIds.length : 0, turns = posNum(d.totalTurns);
      if (!audit && !cards && !turns) return null;
      const mastered = audit >= 85 || cards >= 4;
      const val = audit ? `${Math.round(audit)}%` : `${cards || turns} done`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_world_atlas_best_v1', href: 'world-atlas-travel.html', parse: (d) => {
      const miles = posNum(d.bestMiles) || posNum(d.miles), stages = posNum(d.bestStages) || (Array.isArray(d.stages) ? d.stages.length : 0);
      if (!miles && !stages && !d.passportSealed) return null;
      const mastered = Boolean(d.passportSealed) || stages >= 7;
      return { mastered, text: mastered ? '\u2713 Mastered' : `\u2605 Best: ${stages}/8 stages` };
    }},
    { key: 'gm_satirical_best_v1', href: 'lessons/satirical-arcade-c1-mastery.html', parse: (d) => {
      const ms = posNum(d.bestMilestones), maxMs = posNum(d.maxMilestones) || 6, p4 = posNum(d.bestPart4), maxP4 = posNum(d.maxPart4) || 4;
      if (!ms && !p4) return null;
      const mastered = ms >= maxMs && p4 >= maxP4;
      return { mastered, text: mastered ? '\u2713 Mastered' : `\u2605 Best: ${ms}/${maxMs} stages` };
    }},
    { key: 'gm_myst_progress_v1', href: 'myst-island.html', parse: (d) => {
      const clues = Array.isArray(d.discoveredClues) ? d.discoveredClues.length : 0;
      const visited = Array.isArray(d.visitedLandmarks) ? d.visitedLandmarks.length : 0;
      if (!clues && visited <= 0) return null;
      const mastered = clues >= 5;
      return { mastered, text: mastered ? '\u2713 Mastered \u00B7 5/5 clues' : `\u2605 Best: ${clues}/5 clues` };
    }},
    { key: 'gm_daworld_progress_v1', href: 'dark-academia-world.html', parse: (d) => {
      const duels = Array.isArray(d.solvedDuels) ? d.solvedDuels.length : 0;
      const wings = Array.isArray(d.completedWings) ? d.completedWings.length : 0;
      if (!duels && !wings) return null;
      const mastered = wings >= 5;
      return { mastered, text: mastered ? '\u2713 Mastered' : `\u2605 Best: ${duels} duels` };
    }},
    { key: 'gareth_c1_50_kwt_mastery_v1', href: 'c1-50-key-word-transformations-checklist.html', parse: (d) => {
      const n = countTrue(d);
      if (!n) return null;
      return { mastered: n >= 50, text: n >= 50 ? '\u2713 Mastered \u00B7 50/50' : `\u2605 Best: ${n}/50` };
    }},
    { key: 'gm_redpen_checklist_v1', href: 'c1-red-pen-checklist.html', parse: (d) => {
      const n = countTrue(d);
      if (!n) return null;
      return { mastered: n >= 13, text: n >= 13 ? '\u2713 Mastered \u00B7 13/13' : `\u2605 Best: ${n}/13` };
    }},
    { key: 'gm_common_mistakes_v1', href: 'c1-c2-common-mistakes.html', parse: (d) => {
      const n = countTrue(d);
      if (!n) return null;
      return { mastered: n >= 10, text: n >= 10 ? '\u2713 Mastered \u00B7 10/10' : `\u2605 Best: ${n}/10` };
    }},
    { key: 'gc_personal_records_v1', href: 'grammar-crypt.html', parse: (d) => {
      const streak = posNum(d.bestStreak), fast = posNum(d.fastestClearSec);
      if (!streak && !fast) return null;
      const mastered = fast > 0 || streak >= 10;
      const val = streak ? `${streak} streak` : `${fast}s clear`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_crypt_best_v1', href: 'grammar-crypt.html', parse: (d) => {
      const bossCleared = Boolean(d.bossRushCleared), bossScore = posNum(d.bossRushBestScore), dailyScore = posNum(d.dailyBestScore), dailyStreak = posNum(d.dailyStreak), streak = posNum(d.bestStreak);
      if (!bossCleared && !bossScore && !dailyScore && !dailyStreak && !streak) return null;
      const mastered = bossCleared || dailyStreak >= 3;
      const val = bossCleared ? 'Boss Rush' : (dailyScore ? `Daily ${fmtNum(dailyScore)}` : `${streak || dailyStreak} streak`);
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'chronicle88.v1', href: 'chronicle-88.html', parse: (d) => {
      const tapes = Array.isArray(d.tapesCleared) ? d.tapesCleared.length : 0;
      const phrases = Array.isArray(d.collectedPhrases) ? d.collectedPhrases.length : 0;
      if (!tapes && !phrases) return null;
      return { mastered: tapes >= 5, text: tapes >= 5 ? '\u2713 Mastered \u00B7 5/5 tapes' : `\u2605 Best: ${tapes}/5 tapes` };
    }},
    { key: 'gm_ielts_reading_tfng_v1', href: 'ielts-reading-tfng-headings.html', parse: (d) => {
      const total = countTrue(d.tfng) + countTrue(d.headings);
      if (!total) return null;
      const mastered = Boolean(d.headingsChecked) && total >= 15;
      return { mastered, text: mastered ? '\u2713 Mastered' : `\u2605 Best: ${total} items` };
    }},
    { key: 'ge_ielts_task1_static_overviews_v1', href: 'ielts-task1-static-overviews.html', parse: (d) => {
      const solved = countTrue(d.solved);
      if (!solved) return null;
      return { mastered: solved >= 6, text: solved >= 6 ? '\u2713 Mastered' : `\u2605 Best: ${solved} charts` };
    }},
    { key: 'gm_part4wb_best_v1', href: 'part4-elimination-workbench.html', parse: (d) => {
      const acc = posNum(d.bestAccuracy), score = posNum(d.bestScore), streak = posNum(d.bestStreak);
      if (!acc && !score && !streak) return null;
      const mastered = Boolean(d.mastered) || acc >= 85;
      const val = acc ? `${Math.round(acc)}%` : `${score} marks`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_task1sniper_best_v1', href: 'task1-overview-sniper.html', parse: (d) => {
      const acc = posNum(d.bestAccuracy), score = posNum(d.bestScore), streak = posNum(d.bestStreak);
      if (!acc && !score && !streak) return null;
      const mastered = Boolean(d.mastered) || acc >= 85;
      const val = acc ? `${Math.round(acc)}%` : `${score} hits`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_redpenchal_best_v1', href: 'red-pen-challenge.html', parse: (d) => {
      const acc = posNum(d.bestAccuracy), score = posNum(d.bestScore), streak = posNum(d.bestStreak);
      if (!acc && !score && !streak) return null;
      const mastered = Boolean(d.mastered) || acc >= 85;
      const val = acc ? `${Math.round(acc)}%` : `${score} pts`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_subeditor_best_v1', href: 'belfast-sub-editor.html', parse: (d) => {
      const acc = posNum(d.bestAccuracy), score = posNum(d.bestScore), streak = posNum(d.bestStreak);
      if (!acc && !score && !streak) return null;
      const mastered = Boolean(d.mastered) || acc >= 85;
      const val = acc ? `${Math.round(acc)}%` : `${score} pts`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_spokenrepair_best_v1', href: 'spoken-repair-desk.html', parse: (d) => {
      const acc = posNum(d.bestAccuracy), score = posNum(d.bestScore), streak = posNum(d.bestStreak);
      if (!acc && !score && !streak) return null;
      const mastered = Boolean(d.mastered) || acc >= 85;
      const val = acc ? `${Math.round(acc)}%` : `${score} repairs`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }},
    { key: 'gm_offtherecord_best_v1', href: 'off-the-record.html', parse: (d) => {
      const acc = posNum(d.bestAccuracy), score = posNum(d.bestScore), streak = posNum(d.bestStreak);
      if (!acc && !score && !streak) return null;
      const mastered = Boolean(d.mastered) || acc >= 85;
      const val = acc ? `${Math.round(acc)}%` : `${score} credits`;
      return { mastered, text: mastered ? `\u2713 Mastered \u00B7 ${val}` : `\u2605 Best: ${val}` };
    }}
  ];

  const GOTHIC_CANON_TOTAL_UNITS = 16;

  function parseGothicUnitsState(parsed) {
    const slugs = new Set();
    if (!parsed) return { count: 0, slugs: [] };
    const isMetaKey = (k) => /^(updatedat|lastupdated|version|total|count|timestamp|schema|_)/i.test(k);
    const addSlug = (raw) => {
      const clean = String(raw || '').trim().replace(/\.html$/i, '').toLowerCase();
      if (clean && !isMetaKey(clean)) slugs.add(clean);
    };
    const consumeArray = (arr) => {
      arr.forEach((entry) => {
        if (typeof entry === 'string') {
          addSlug(entry);
        } else if (entry && typeof entry === 'object') {
          const candidate = entry.slug || entry.id || entry.unit || entry.href;
          if (candidate && entry.completed !== false) addSlug(candidate);
        }
      });
    };
    const consumeMap = (obj) => {
      Object.keys(obj).forEach((k) => {
        if (isMetaKey(k)) return;
        const v = obj[k];
        if (v === true || (typeof v === 'number' && v > 0) || (v && typeof v === 'object' && v.completed !== false)) {
          addSlug(k);
        }
      });
    };

    if (Array.isArray(parsed)) {
      consumeArray(parsed);
    } else if (typeof parsed === 'object') {
      const nested = parsed.completedSlugs || parsed.completed || parsed.completedUnits || parsed.units || parsed.items;
      if (Array.isArray(nested)) {
        consumeArray(nested);
      } else if (nested && typeof nested === 'object') {
        consumeMap(nested);
      } else {
        consumeMap(parsed);
      }
    }
    return { count: slugs.size, slugs: Array.from(slugs) };
  }

  const STORY_WORLD_KEYS = [
    'gm_abyssal_best_v1',
    'gm_blueprint_best_v1',
    'gm_darjeeling_best_v1',
    'gm_midnight_best_v1'
  ];

  function readLabProgressMap() {
    const map = new Map();
    try {
      LAB_PROGRESS_SPECS.forEach((spec) => {
        let raw = null;
        try { raw = localStorage.getItem(spec.key); } catch (_) { return; }
        const parsed = safeJsonParse(raw);
        if (!parsed || typeof parsed !== 'object') return;
        const badge = spec.parse(parsed);
        if (badge && badge.text) {
          map.set(normalizeCardHref(spec.href), badge);
        }
      });

      // Multi-module Cambridge tracker (gm_cambridge_modules_v1)
      try {
        const modRaw = localStorage.getItem('gm_cambridge_modules_v1');
        const modParsed = safeJsonParse(modRaw);
        if (modParsed && modParsed.modules && typeof modParsed.modules === 'object') {
          Object.keys(modParsed.modules).forEach((slug) => {
            const mod = modParsed.modules[slug];
            if (!mod || typeof mod !== 'object') return;
            const checks = countTrue(mod.checks);
            const completed = Boolean(mod.completed);
            if (!completed && checks <= 0) return;
            const cleanSlug = String(slug || '').replace(/[^a-z0-9-]/gi, '').toLowerCase();
            if (!cleanSlug) return;
            const mastered = completed || checks >= 4;
            map.set(`${cleanSlug}.html`, {
              mastered,
              text: mastered ? '\u2713 Mastered' : `\u2605 Best: ${checks}/4 checks`
            });
          });
        }
      } catch (_) {}

      // Aggregate 4 C1 Story Worlds onto c1_arcade_showcase.html card
      let worldsPlayed = 0;
      STORY_WORLD_KEYS.forEach((k) => {
        try {
          const parsed = safeJsonParse(localStorage.getItem(k));
          if (parsed && (posNum(parsed.bestScore) > 0 || posNum(parsed.bestDrills) > 0 || posNum(parsed.bestSolved) > 0 || posNum(parsed.deepestDepth) > 0)) {
            worldsPlayed += 1;
          }
        } catch (_) {}
      });
      if (worldsPlayed > 0) {
        map.set('c1_arcade_showcase.html', {
          mastered: worldsPlayed >= 4,
          text: worldsPlayed >= 4 ? '\u2713 Mastered \u00B7 4/4 worlds' : `\u2605 Best: ${worldsPlayed}/4 worlds`
        });
      }

      // Gothic Canon Cross-Unit Progress Tracker (gm_gothic_units_v1)
      try {
        const gothicParsed = safeJsonParse(localStorage.getItem('gm_gothic_units_v1'));
        const gothic = parseGothicUnitsState(gothicParsed);
        if (gothic.count > 0) {
          const mastered = gothic.count >= GOTHIC_CANON_TOTAL_UNITS;
          const badge = {
            mastered,
            text: mastered
              ? `\u2713 Mastered \u00B7 ${GOTHIC_CANON_TOTAL_UNITS}/${GOTHIC_CANON_TOTAL_UNITS} units`
              : `\u2605 Best: ${gothic.count}/${GOTHIC_CANON_TOTAL_UNITS} units`
          };
          map.set('dark-academia-index.html', badge);
          map.set('dark-academia-sample.html', badge);
          gothic.slugs.forEach((slug) => {
            map.set(`${slug}.html`, { mastered: true, text: '\u2713 Completed' });
          });
        }
      } catch (_) {}
    } catch (_) {}
    return map;
  }

  function resolveCardProgress(card, progressMap) {
    if (!card || !progressMap || progressMap.size === 0) return null;
    const primary = card.querySelector('a.card-link');
    if (primary) {
      const hit = progressMap.get(normalizeCardHref(primary.getAttribute('href')));
      if (hit) return hit;
    }
    const pills = card.querySelectorAll('a.studio-pill-link');
    for (let i = 0; i < pills.length; i += 1) {
      const hit = progressMap.get(normalizeCardHref(pills[i].getAttribute('href')));
      if (hit) return hit;
    }
    const bannerLinks = card.querySelectorAll('.gothic-banner-actions a[href]');
    for (let i = 0; i < bannerLinks.length; i += 1) {
      const hit = progressMap.get(normalizeCardHref(bannerLinks[i].getAttribute('href')));
      if (hit) return hit;
    }
    return null;
  }

  function applyLabProgressBadges() {
    const progressMap = readLabProgressMap();
    const cards = document.querySelectorAll('#lab-panels .studio-card, #lab-panels .gothic-banner');
    cards.forEach((card) => {
      const existing = card.querySelector(':scope > .studio-card-progress-badge');
      const hit = resolveCardProgress(card, progressMap);
      if (!hit) {
        if (existing) existing.remove();
        card.removeAttribute('data-has-progress');
        return;
      }
      if (card.classList.contains('gothic-banner')) {
        card.style.position = 'relative';
      }
      let badge = existing;
      if (!badge) {
        badge = document.createElement('span');
        card.insertBefore(badge, card.firstChild);
      }
      badge.className = hit.mastered
        ? 'studio-card-progress-badge studio-card-progress-badge--mastered'
        : 'studio-card-progress-badge';
      badge.textContent = hit.text;
      card.setAttribute('data-has-progress', hit.mastered ? 'mastered' : 'played');
    });

    // Update searchIndex progress references and My Progress chip count
    const idx = buildSearchIndex();
    let playedTools = 0;
    idx.forEach((entry) => {
      const hit = resolveCardProgress(entry.card, progressMap);
      entry.progress = hit || null;
      if (hit) playedTools += 1;
    });

    const countEl = document.getElementById('lab-chip-progress-count');
    if (countEl) {
      countEl.textContent = String(playedTools);
      countEl.hidden = playedTools <= 0;
    }

    return playedTools;
  }

  const searchState = { active: false, chip: null, text: '' };
  let searchIndex = null;
  let searchEls = null;
  let liveTimer = null;
  let urlTimer = null;
  let suppressNextSlashUntil = 0;
  let lastRouletteHref = '';

  function normalizeSearch(raw) {
    let s = String(raw || '').toLowerCase();
    try {
      s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    } catch (_) {}
    return s
      .replace(/&/g, ' and ')
      .replace(/[\u2018\u2019']/g, '')
      .replace(/[^a-z0-9/+]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    const byHref = new Map();
    searchIndex = [];
    document.querySelectorAll('#lab-panels .studio-card').forEach((card) => {
      const link = card.querySelector('a.card-link');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (!href) return;
      const title = (link.textContent || '').replace(/\s+/g, ' ').trim();
      const descEl = card.querySelector('.studio-card-desc');
      const desc = descEl ? (descEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
      const panel = card.closest('.track-panel');
      const track = panel && panel.dataset.panel ? panel.dataset.panel : 'overview';
      const hay = ' ' + normalizeSearch(card.textContent + ' ' + href.replace(/\.html.*$/, '').replace(/[-_]/g, ' ')) + ' ';
      const isGames = track === 'games' || card.classList.contains('studio-card--games');
      const existing = byHref.get(href);
      if (existing) {
        existing.hay += hay;
        existing.isGames = existing.isGames || isGames;
        if (existing.track === 'overview' && track !== 'overview') existing.track = track;
        return;
      }
      const entry = { card, href, title, desc, track, hay, isGames };
      byHref.set(href, entry);
      searchIndex.push(entry);
    });
    const gothicBanner = document.getElementById('gothic-course');
    if (gothicBanner && !byHref.has('dark-academia-index.html')) {
      const h3 = gothicBanner.querySelector('h3');
      const p = gothicBanner.querySelector('p');
      const title = h3 ? (h3.textContent || '').replace(/\s+/g, ' ').trim() : 'Dark Academia Gothic Canon';
      const desc = p ? (p.textContent || '').replace(/\s+/g, ' ').trim() : '';
      const hay = ' ' + normalizeSearch(gothicBanner.textContent + ' dark academia gothic canon dracula frankenstein jekyll hyde baskervilles alice poe') + ' ';
      const entry = {
        card: gothicBanner,
        href: 'dark-academia-index.html',
        title,
        desc,
        track: 'c2',
        hay,
        isGames: false,
        isBanner: true
      };
      byHref.set(entry.href, entry);
      searchIndex.push(entry);
    }

    searchIndex.forEach((entry) => {
      entry.hay += normalizeSearch(TRACK_LABELS[entry.track] || '') + ' ';
    });
    return searchIndex;
  }

  function findSearchMatches() {
    const index = buildSearchIndex();
    if (searchState.chip && SEARCH_CHIPS[searchState.chip]) {
      const chip = SEARCH_CHIPS[searchState.chip];
      if (typeof chip.test === 'function') return index.filter(chip.test);
      const terms = chip.terms.map(normalizeSearch);
      return index.filter((entry) => terms.some((t) => entry.hay.includes(t)));
    }
    const q = normalizeSearch(searchState.text);
    if (!q) return [];
    const phrase = index.filter((entry) => entry.hay.includes(q));
    if (phrase.length) return phrase;
    const tokens = q.split(' ').filter(Boolean);
    return index.filter((entry) => tokens.every((t) => entry.hay.includes(t)));
  }

  function buildResultCard(entry) {
    if (entry.isBanner) {
      const card = document.createElement('article');
      card.className = 'studio-card studio-card--c2 lab-search-card';
      if (entry.progress) {
        const badge = document.createElement('span');
        badge.className = entry.progress.mastered
          ? 'studio-card-progress-badge studio-card-progress-badge--mastered'
          : 'studio-card-progress-badge';
        badge.textContent = entry.progress.text;
        card.appendChild(badge);
      }
      const srcImg = entry.card.querySelector('img');
      if (srcImg) {
        const img = document.createElement('img');
        img.className = 'studio-card-media';
        img.src = srcImg.getAttribute('src') || '';
        img.alt = srcImg.getAttribute('alt') || '';
        img.width = 640;
        img.height = 400;
        img.loading = 'lazy';
        img.decoding = 'async';
        card.appendChild(img);
      }
      const header = document.createElement('header');
      header.className = 'studio-card-header';
      const trackTag = document.createElement('span');
      trackTag.className = 'lab-search-track';
      trackTag.textContent = TRACK_LABELS[entry.track] || 'C2 Proficiency track';
      header.appendChild(trackTag);
      const kicker = document.createElement('span');
      kicker.className = 'studio-card-badge';
      kicker.textContent = 'Gothic Canon \u00B7 5 Lessons Free';
      header.appendChild(kicker);
      const h3 = document.createElement('h3');
      const a = document.createElement('a');
      a.className = 'card-link';
      a.href = entry.href;
      a.textContent = entry.title;
      h3.appendChild(a);
      header.appendChild(h3);
      card.appendChild(header);

      const desc = document.createElement('p');
      desc.className = 'studio-card-desc';
      desc.textContent = entry.desc;
      card.appendChild(desc);

      const footer = document.createElement('footer');
      footer.className = 'studio-card-footer';
      const footText = document.createElement('span');
      footText.textContent = 'Explore Course Hub';
      footer.appendChild(footText);
      const arrow = document.createElement('span');
      arrow.className = 'studio-card-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '\u2192';
      footer.appendChild(arrow);
      card.appendChild(footer);
      return card;
    }

    const clone = entry.card.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
    clone.classList.remove('studio-card--feature-wide');
    clone.classList.add('lab-search-card');
    clone.querySelectorAll('img').forEach((img) => {
      img.removeAttribute('fetchpriority');
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
    });
    const header = clone.querySelector('.studio-card-header');
    if (header) {
      const tag = document.createElement('span');
      tag.className = 'lab-search-track';
      tag.textContent = TRACK_LABELS[entry.track] || 'Lab';
      header.insertBefore(tag, header.firstChild);
    }
    return clone;
  }

  function announceSearch(message) {
    if (!searchEls || !searchEls.live) return;
    clearTimeout(liveTimer);
    liveTimer = setTimeout(() => {
      searchEls.live.textContent = message;
    }, 380);
  }

  function syncSearchUrl() {
    if (!window.history || typeof window.history.replaceState !== 'function') return;
    clearTimeout(urlTimer);
    urlTimer = setTimeout(() => {
      try {
        const url = new URL(window.location.href);
        const value = searchState.active ? (searchState.chip ? SEARCH_CHIPS[searchState.chip].label : searchState.text.trim()) : '';
        if (value) url.searchParams.set('q', value);
        else url.searchParams.delete('q');
        const next = url.pathname + url.search + url.hash;
        if (next !== window.location.pathname + window.location.search + window.location.hash) {
          window.history.replaceState(window.history.state, '', next);
        }
      } catch (_) {}
    }, 300);
  }

  function syncSearchChrome() {
    if (!searchEls) return;
    const hasValue = Boolean(searchEls.input.value);
    searchEls.clear.hidden = !hasValue && !searchState.active;
    searchEls.kbd.hidden = hasValue;
    searchEls.chips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.chip === searchState.chip));
    });
  }

  function renderSearch(updateUrl = true) {
    if (!searchEls) return;
    const label = searchState.chip ? SEARCH_CHIPS[searchState.chip].label : searchState.text.trim();
    const shouldShow = Boolean(label);

    searchState.active = shouldShow;
    searchEls.results.hidden = !shouldShow;
    searchEls.panels.hidden = shouldShow;
    document.documentElement.classList.toggle('lab-search-on', shouldShow);
    syncSearchChrome();

    if (!shouldShow) {
      searchEls.grid.textContent = '';
      searchEls.empty.hidden = true;
      if (searchEls.progressEmpty) searchEls.progressEmpty.hidden = true;
      announceSearch('Search cleared. Showing the track view.');
      if (updateUrl) syncSearchUrl();
      return;
    }

    if (searchState.chip === 'progress') {
      applyLabProgressBadges();
    }

    const matches = findSearchMatches();
    const frag = document.createDocumentFragment();
    matches.forEach((entry) => frag.appendChild(buildResultCard(entry)));
    searchEls.grid.textContent = '';
    searchEls.grid.appendChild(frag);
    const isProgressFilter = searchState.chip === 'progress';
    searchEls.empty.hidden = matches.length > 0 || isProgressFilter;
    if (searchEls.progressEmpty) {
      searchEls.progressEmpty.hidden = matches.length > 0 || !isProgressFilter;
    }
    searchEls.grid.hidden = matches.length === 0;

    let message;
    if (isProgressFilter) {
      const deskNoun = matches.length === 1 ? 'desk' : 'desks';
      message = matches.length > 0
        ? `My Progress: ${matches.length} played & mastered ${deskNoun}`
        : 'My Progress: 0 played desks yet';
    } else {
      const noun = matches.length === 1 ? 'match' : 'matches';
      message = `Showing ${matches.length} ${noun} for \u201c${label}\u201d`;
    }
    searchEls.count.textContent = message;
    announceSearch(message);
    if (updateUrl) syncSearchUrl();
  }

  function setSearchText(value, updateUrl = true) {
    if (!searchEls) return;
    const clean = String(value || '');
    const chipKey = Object.keys(SEARCH_CHIPS).find(
      (key) => SEARCH_CHIPS[key].label.toLowerCase() === clean.trim().toLowerCase()
    );
    searchState.chip = chipKey || null;
    searchState.text = clean;
    renderSearch(updateUrl);
  }

  function clearSearch(options = {}) {
    const { focusInput = true, updateUrl = true } = options;
    if (!searchEls) return;
    searchEls.input.value = '';
    searchState.chip = null;
    searchState.text = '';
    renderSearch(updateUrl);
    if (focusInput) searchEls.input.focus({ preventScroll: true });
  }

  function isTypingTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function initLabSearch() {
    const form = document.getElementById('lab-search-form');
    const input = document.getElementById('lab-search-input');
    const results = document.getElementById('lab-search-results');
    const panels = document.getElementById('lab-panels');
    if (!form || !input || !results || !panels) return;

    searchEls = {
      form,
      input,
      results,
      panels,
      grid: document.getElementById('lab-search-grid'),
      empty: document.getElementById('lab-search-empty'),
      progressEmpty: document.getElementById('lab-progress-empty'),
      count: document.getElementById('lab-search-count'),
      live: document.getElementById('lab-search-live'),
      clear: document.getElementById('lab-search-clear'),
      reset: document.getElementById('lab-search-reset'),
      kbd: form.querySelector('.lab-search-kbd'),
      chips: Array.from(document.querySelectorAll('.lab-search-chips [data-chip]'))
    };

    const progressSpinBtn = document.getElementById('lab-progress-spin-btn');
    if (progressSpinBtn) {
      progressSpinBtn.addEventListener('click', () => {
        clearSearch({ focusInput: false });
        spinRoulette();
        const banner = document.getElementById('lab-roulette-banner');
        if (banner) {
          banner.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
        }
      });
    }

    const total = buildSearchIndex().length;
    if (total) input.placeholder = `Search all ${total} interactive tools, games & spectacles...`;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      setSearchText(input.value);
      const first = searchEls.grid.querySelector('a.card-link');
      if (first && searchState.active) first.focus();
    });

    input.addEventListener('beforeinput', (e) => {
      if (Date.now() < suppressNextSlashUntil && e.data === '/') {
        e.preventDefault();
      }
    });

    input.addEventListener('input', () => {
      if (Date.now() < suppressNextSlashUntil && input.value === '/') {
        input.value = '';
        return;
      }
      setSearchText(input.value);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (input.value || searchState.active) clearSearch();
        else input.blur();
      }
    });

    searchEls.clear.addEventListener('click', () => clearSearch());

    searchEls.reset.addEventListener('click', () => {
      clearSearch({ focusInput: false });
      const nav = document.getElementById('lab-track-nav');
      if (nav) nav.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      input.focus({ preventScroll: true });
    });

    searchEls.chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.chip;
        if (!SEARCH_CHIPS[key]) return;
        playTone(600, 0.04, 'triangle', 0.025);
        if (searchState.chip === key) {
          clearSearch({ focusInput: false });
          return;
        }
        input.value = SEARCH_CHIPS[key].label;
        setSearchText(input.value);
        if (typeof window.trackFunnelEvent === 'function') {
          try { window.trackFunnelEvent('lab_search_chip', { chip: key }); } catch (_) {}
        }
      });
    });

    results.addEventListener('click', (e) => {
      const suggest = e.target.closest('[data-suggest]');
      if (!suggest) return;
      input.value = suggest.dataset.suggest;
      setSearchText(input.value);
      input.focus({ preventScroll: true });
    });

    // Global shortcuts: "/" focuses search, Esc clears active results
    document.addEventListener('keydown', (e) => {
      if (e.defaultPrevented) return;
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !isTypingTarget(e.target)) {
        e.preventDefault();
        e.stopPropagation();
        suppressNextSlashUntil = Date.now() + 120;
        const bar = document.getElementById('lab-search');
        if (bar) bar.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
        input.focus({ preventScroll: true });
        input.select();
        return;
      }
      if (e.key === 'Escape' && searchState.active && !isTypingTarget(e.target)) {
        clearSearch();
      }
    });

    syncSearchChrome();
  }

  /* ---------- Today's 5-Minute Daily Desk (#lab-daily-desk) ---------- */
  const DAILY_MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const HABIT_WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const HABIT_WEEKDAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const HABIT_COMPANION_KEYS = [
    'gc_personal_records_v1',
    'gm_red_pen_state_v1',
    'gm_subtext_state_v1',
    'gm_connected_speech_state_v1',
    'gm_part4_workbench_v1'
  ];

  const DAILY_DESK_SLOTS = [
    {
      slotId: 'grammar',
      category: 'Grammar & Use of English',
      accent: 'cae',
      tools: [
        {
          href: 'grammar-crypt.html?daily=1',
          title: 'Grammar Crypt',
          summary: 'Daily 5 gauntlet across inversion, clauses and Part 4.',
          storageKeys: ['gm_crypt_best_v1', 'gc_personal_records_v1']
        },
        {
          href: 'part4-elimination-workbench.html?daily=1',
          title: '4-Step Part 4 Elimination Workbench',
          summary: 'Strike out echoes across C1/C2 key word transforms.',
          storageKeys: ['gm_part4wb_best_v1', 'gm_part4_workbench_v1']
        },
        {
          href: 'jsw-c1-mansion.html?daily=1',
          title: 'Jet Set Willy: C1 Mansion',
          summary: 'Daily 5 C1 grammar riddles inside the Victorian rooms.',
          storageKeys: ['gm_jsw_best_v1']
        }
      ]
    },
    {
      slotId: 'vocabulary',
      category: 'Vocabulary & Register',
      accent: 'c2',
      tools: [
        {
          href: 'red-pen-speedrun.html?daily=1',
          title: 'Red-Pen Speedrun',
          summary: 'Daily 5 from 30 paragraphs (90 spans, 6 Acts): cut bloat, keep clean prose.',
          storageKeys: ['gm_redpen_best_v1', 'gm_red_pen_state_v1']
        },
        {
          href: 'between-the-lines.html?daily=1',
          title: 'Between the Lines: Subtext & Hedging',
          summary: 'Daily 5 from 36 exchanges (6 Acts): decode understatement and pushback.',
          storageKeys: ['gm_subtext_best_v1', 'gm_subtext_state_v1']
        },
        {
          href: 'reactor.html?daily=1',
          title: 'Phrasal Verb Reactor',
          summary: 'Daily precision sprint from 60 C1/C2 phrasal verbs.',
          storageKeys: ['gm_reactor_best_v1']
        },
        {
          href: 'factory.html?daily=1',
          title: 'Word Factory',
          summary: 'Daily Cambridge Part 3 word formation shift from 66 roots.',
          storageKeys: ['gm_factory_best_v1']
        },
        {
          href: 'boardroom.html?daily=1',
          title: 'The Boardroom Pitch',
          summary: 'Daily executive round from 30 scenarios across 6 Acts.',
          storageKeys: ['gm_boardroom_best_v1']
        }
      ]
    },
    {
      slotId: 'rhetoric',
      category: 'Listening, Speaking & Rhetoric',
      accent: 'ielts',
      tools: [
        {
          href: 'connected-speech-lab.html?daily=1',
          title: 'Connected Speech & Rhythm Lab',
          summary: 'Daily 5 audio clips from 36 across 6 Acts on weak forms, elision and linking.',
          storageKeys: ['gm_speech_best_v1', 'gm_connected_speech_state_v1']
        },
        {
          href: 'spoken-repair-desk.html?daily=1',
          title: 'The Spoken Repair Desk',
          summary: 'Daily 5 Part 3 spoken clips to polish and upgrade.',
          storageKeys: ['gm_spokenrepair_best_v1']
        },
        {
          href: 'rhetorical-arcana.html?daily=1',
          title: 'The Rhetorical Arcana',
          summary: 'Daily 3-duel rhetoric trial across classical devices.',
          storageKeys: ['gm_arcana_best_v1']
        },
        {
          href: 'gaslight-inquisitor.html?daily=1',
          title: 'The Gaslight Inquisitor',
          summary: 'Daily 3-round fallacy cross-examination in 1894 Belfast.',
          storageKeys: ['gm_gaslight_best_v1']
        }
      ]
    }
  ];

  function getLocalTodayKey(now) {
    const dt = now instanceof Date ? now : new Date();
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatDailyDeskDate(now) {
    const dt = now instanceof Date ? now : new Date();
    const month = DAILY_MONTH_NAMES[dt.getMonth()] || '';
    return `${dt.getDate()} ${month}`;
  }

  function extractLocalDateKey(rawValue) {
    try {
      if (typeof rawValue === 'string') {
        const s = rawValue.trim();
        if (!s) return '';
        const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
        if (ymd) {
          const y = Number(ymd[1]);
          const m = Number(ymd[2]);
          const d = Number(ymd[3]);
          const check = new Date(y, m - 1, d);
          if (check.getFullYear() === y && check.getMonth() === m - 1 && check.getDate() === d) {
            return s;
          }
          return '';
        }
        if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(s)) {
          const parsed = new Date(s);
          if (!Number.isNaN(parsed.getTime())) {
            return getLocalTodayKey(parsed);
          }
        }
        return '';
      }
      if (typeof rawValue === 'number' && Number.isFinite(rawValue) && rawValue > 1e11) {
        const parsed = new Date(rawValue);
        if (!Number.isNaN(parsed.getTime())) {
          return getLocalTodayKey(parsed);
        }
      }
    } catch (_) {}
    return '';
  }

  function collectRecordStudyDates(obj, targetSet, includeUpdatedAt) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
    const directFields = ['dailyLastDate', 'lastDailyDate', 'dailyTodayDate', 'completedDate'];
    directFields.forEach((field) => {
      const k = extractLocalDateKey(obj[field]);
      if (k) targetSet.add(k);
    });
    if (obj.dailyDate) {
      const hasFlag = Object.prototype.hasOwnProperty.call(obj, 'dailyCompleted');
      const allowDailyDate = !hasFlag || Boolean(obj.dailyCompleted) || posNum(obj.dailyBestHits) > 0 || posNum(obj.dailyBestScore) > 0;
      if (allowDailyDate) {
        const k = extractLocalDateKey(obj.dailyDate);
        if (k) targetSet.add(k);
      }
    }
    if (includeUpdatedAt && obj.updatedAt) {
      const k = extractLocalDateKey(obj.updatedAt);
      if (k) targetSet.add(k);
    }
  }

  function getStudyHabitSummary(now) {
    const dt = now instanceof Date ? now : new Date();
    const baseYear = dt.getFullYear();
    const baseMonth = dt.getMonth();
    const baseDay = dt.getDate();
    const todayKey = getLocalTodayKey(dt);
    const daySet = new Set();

    try {
      const rawDays = localStorage.getItem(STUDY_DAYS_STORAGE_KEY);
      const parsedDays = safeJsonParse(rawDays);
      if (Array.isArray(parsedDays)) {
        parsedDays.forEach((entry) => {
          const k = extractLocalDateKey(entry);
          if (k) daySet.add(k);
        });
      } else if (parsedDays && typeof parsedDays === 'object') {
        const list = Array.isArray(parsedDays.days)
          ? parsedDays.days
          : (Array.isArray(parsedDays.dates) ? parsedDays.dates : null);
        if (list) {
          list.forEach((entry) => {
            const k = extractLocalDateKey(entry);
            if (k) daySet.add(k);
          });
        } else {
          Object.keys(parsedDays).forEach((prop) => {
            if (parsedDays[prop]) {
              const k = extractLocalDateKey(prop);
              if (k) daySet.add(k);
            }
          });
        }
      }
    } catch (_) {}

    try {
      const len = localStorage.length;
      for (let i = 0; i < len; i += 1) {
        const key = localStorage.key(i);
        if (!key) continue;
        if (/^gm_[a-z0-9_]+_(best|progress)_v1$/i.test(key)) {
          let parsed = null;
          try { parsed = safeJsonParse(localStorage.getItem(key)); } catch (_) {}
          collectRecordStudyDates(parsed, daySet, true);
        }
      }
    } catch (_) {}

    HABIT_COMPANION_KEYS.forEach((key) => {
      try {
        const parsed = safeJsonParse(localStorage.getItem(key));
        collectRecordStudyDates(parsed, daySet, false);
      } catch (_) {}
    });

    try {
      const recentParsed = safeJsonParse(localStorage.getItem(RECENT_STORAGE_KEY));
      if (Array.isArray(recentParsed)) {
        recentParsed.forEach((item) => {
          if (!item || typeof item !== 'object' || item.completed === false) return;
          collectRecordStudyDates(item, daySet, true);
        });
      }
    } catch (_) {}

    // Ignore any future-dated entries relative to local today
    Array.from(daySet).forEach((k) => {
      if (k > todayKey) daySet.delete(k);
    });

    const days = [];
    for (let offset = 6; offset >= 0; offset -= 1) {
      const d = new Date(baseYear, baseMonth, baseDay - offset);
      const dateKey = getLocalTodayKey(d);
      const dow = d.getDay();
      days.push({
        dateKey,
        weekdayShort: HABIT_WEEKDAY_SHORT[dow] || '',
        weekdayLong: HABIT_WEEKDAY_LONG[dow] || '',
        readableDate: formatDailyDeskDate(d),
        isToday: offset === 0,
        active: daySet.has(dateKey)
      });
    }

    const last7Count = days.reduce((sum, item) => sum + (item.active ? 1 : 0), 0);
    const yesterdayKey = getLocalTodayKey(new Date(baseYear, baseMonth, baseDay - 1));
    let activeStreak = 0;
    let startOffset = -1;
    if (daySet.has(todayKey)) startOffset = 0;
    else if (daySet.has(yesterdayKey)) startOffset = 1;

    if (startOffset >= 0) {
      for (let offset = startOffset; offset < 366; offset += 1) {
        const checkKey = getLocalTodayKey(new Date(baseYear, baseMonth, baseDay - offset));
        if (daySet.has(checkKey)) {
          activeStreak += 1;
        } else {
          break;
        }
      }
    }

    return {
      todayKey,
      days,
      last7Count,
      activeStreak,
      totalDays: daySet.size,
      studiedToday: daySet.has(todayKey)
    };
  }

  function renderStudyHabitStrip(now) {
    const streakEl = document.getElementById('lab-habit-streak-pill');
    const dotsEl = document.getElementById('lab-habit-dots');
    const habit = getStudyHabitSummary(now);
    if (!streakEl && !dotsEl) return habit;

    if (streakEl) {
      streakEl.textContent = habit.activeStreak > 0
        ? `Active streak: ${habit.activeStreak} ${habit.activeStreak === 1 ? 'day' : 'days'} \u00B7 ${habit.last7Count}/7`
        : `0-day streak \u00B7 ${habit.last7Count}/7 days`;
      streakEl.dataset.streak = String(habit.activeStreak);
      streakEl.dataset.last7 = String(habit.last7Count);
      streakEl.classList.toggle('is-active', habit.activeStreak > 0 && habit.activeStreak < 3);
      streakEl.classList.toggle('is-strong', habit.activeStreak >= 3);
    }

    if (dotsEl) {
      dotsEl.setAttribute(
        'aria-label',
        `Last 7 days study activity: ${habit.last7Count} of 7 days active, ${habit.activeStreak}-day streak`
      );
      dotsEl.textContent = '';
      const frag = document.createDocumentFragment();
      habit.days.forEach((day) => {
        const cell = document.createElement('div');
        cell.className = 'lab-habit-day'
          + (day.active ? ' is-active' : '')
          + (day.isToday ? ' is-today' : '');
        cell.setAttribute('role', 'listitem');
        cell.dataset.date = day.dateKey;
        cell.dataset.active = day.active ? '1' : '0';
        const statusPhrase = day.active
          ? 'Studied'
          : (day.isToday ? 'Not yet studied' : 'No study recorded');
        const label = `${day.weekdayLong} ${day.readableDate}${day.isToday ? ' (Today)' : ''}: ${statusPhrase}`;
        cell.setAttribute('aria-label', label);
        cell.setAttribute('title', label);

        const wd = document.createElement('span');
        wd.className = 'lab-habit-wd';
        wd.setAttribute('aria-hidden', 'true');
        wd.textContent = day.weekdayShort;
        cell.appendChild(wd);

        const dot = document.createElement('span');
        dot.className = 'lab-habit-dot';
        dot.setAttribute('aria-hidden', 'true');
        cell.appendChild(dot);

        frag.appendChild(cell);
      });
      dotsEl.appendChild(frag);
    }

    return habit;
  }

  function hashDailySeed(raw) {
    const str = String(raw || '');
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i += 1) {
      h = Math.imul(h ^ str.charCodeAt(i), 0x01000193) >>> 0;
    }
    return h;
  }

  function matchesLocalDate(rawValue, todayKey) {
    if (!todayKey) return false;
    try {
      if (typeof rawValue === 'string') {
        const s = rawValue.trim();
        if (!s) return false;
        if (s === todayKey) return true;
        if (s.length >= 10 && s.slice(0, 10) === todayKey) return true;
        if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
          const parsed = new Date(s);
          if (!Number.isNaN(parsed.getTime()) && getLocalTodayKey(parsed) === todayKey) {
            return true;
          }
        }
        return false;
      }
      if (typeof rawValue === 'number' && Number.isFinite(rawValue) && rawValue > 1e11) {
        const parsed = new Date(rawValue);
        return !Number.isNaN(parsed.getTime()) && getLocalTodayKey(parsed) === todayKey;
      }
    } catch (_) {}
    return false;
  }

  function isRecordDoneToday(obj, todayKey) {
    if (!obj || typeof obj !== 'object') return false;
    if (
      matchesLocalDate(obj.dailyLastDate, todayKey) ||
      matchesLocalDate(obj.lastDailyDate, todayKey) ||
      matchesLocalDate(obj.dailyTodayDate, todayKey) ||
      matchesLocalDate(obj.completedDate, todayKey)
    ) {
      return true;
    }
    if (matchesLocalDate(obj.dailyDate, todayKey)) {
      if (Object.prototype.hasOwnProperty.call(obj, 'dailyCompleted')) {
        return Boolean(obj.dailyCompleted) || posNum(obj.dailyBestHits) > 0 || posNum(obj.dailyBestScore) > 0;
      }
      return true;
    }
    if (matchesLocalDate(obj.updatedAt, todayKey)) {
      return true;
    }
    return false;
  }

  function isRecentEntryDoneToday(href, todayKey) {
    try {
      const raw = localStorage.getItem(RECENT_STORAGE_KEY);
      const parsed = safeJsonParse(raw);
      if (!Array.isArray(parsed)) return false;
      const target = normalizeCardHref(href);
      return parsed.some((item) => {
        if (!item || typeof item !== 'object') return false;
        if (normalizeCardHref(item.href) !== target) return false;
        if (item.completed === false) return false;
        return isRecordDoneToday(item, todayKey);
      });
    } catch (_) {
      return false;
    }
  }

  function isDailyToolDoneToday(tool, todayKey) {
    if (!tool || !todayKey) return false;
    const keys = Array.isArray(tool.storageKeys) ? tool.storageKeys : [];
    for (let i = 0; i < keys.length; i += 1) {
      try {
        const raw = localStorage.getItem(keys[i]);
        const parsed = safeJsonParse(raw);
        if (parsed && isRecordDoneToday(parsed, todayKey)) {
          return true;
        }
      } catch (_) {}
    }
    return isRecentEntryDoneToday(tool.href, todayKey);
  }

  function getDailyDeskPicks(now) {
    const dt = now instanceof Date ? now : new Date();
    const todayKey = getLocalTodayKey(dt);
    return DAILY_DESK_SLOTS.map((slot, idx) => {
      const pool = slot.tools;
      const pickIndex = hashDailySeed(`gm_daily_desk_v1:${todayKey}:${slot.slotId}:${idx}`) % pool.length;
      const tool = pool[pickIndex];
      return {
        slotId: slot.slotId,
        category: slot.category,
        accent: slot.accent,
        href: tool.href,
        title: tool.title,
        summary: tool.summary,
        storageKeys: tool.storageKeys,
        dateKey: todayKey,
        done: isDailyToolDoneToday(tool, todayKey)
      };
    });
  }

  function readDailyDeskCollapsed() {
    try {
      return localStorage.getItem(DAILY_DESK_COLLAPSED_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function saveDailyDeskCollapsed(collapsed) {
    try {
      localStorage.setItem(DAILY_DESK_COLLAPSED_KEY, collapsed ? '1' : '0');
    } catch (_) {}
  }

  function applyDailyDeskFoldState(collapsed) {
    const frame = document.getElementById('lab-daily-desk-frame');
    const body = document.getElementById('lab-daily-desk-body');
    const toggleBtn = document.getElementById('lab-daily-desk-toggle');
    const toggleLabel = document.getElementById('lab-daily-desk-toggle-label');
    if (frame) frame.classList.toggle('is-collapsed', collapsed);
    if (body) body.hidden = collapsed;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(!collapsed));
    if (toggleLabel) toggleLabel.textContent = collapsed ? 'Show Daily Desk' : 'Hide Daily Desk';
  }

  function applyAllDailyDesksExpanded(expanded) {
    const panel = document.getElementById('lab-daily-all-panel');
    const btn = document.getElementById('lab-daily-all-toggle');
    if (panel) panel.hidden = !expanded;
    if (btn) {
      btn.setAttribute('aria-expanded', String(expanded));
      btn.classList.toggle('is-open', expanded);
    }
  }

  function getAllDailyDesksStatus(now, todayPicks) {
    const dt = now instanceof Date ? now : new Date();
    const todayKey = getLocalTodayKey(dt);
    const featuredList = Array.isArray(todayPicks) ? todayPicks : getDailyDeskPicks(dt);
    const featuredSet = new Set(featuredList.map((pick) => normalizeCardHref(pick.href)));
    let completedCount = 0;
    let totalCount = 0;

    const pillars = DAILY_DESK_SLOTS.map((slot) => {
      let pillarDone = 0;
      const items = slot.tools.map((tool) => {
        const done = isDailyToolDoneToday(tool, todayKey);
        totalCount += 1;
        if (done) {
          completedCount += 1;
          pillarDone += 1;
        }
        return {
          slotId: slot.slotId,
          category: slot.category,
          accent: slot.accent,
          href: tool.href,
          title: tool.title,
          summary: tool.summary,
          done,
          isTodayPick: featuredSet.has(normalizeCardHref(tool.href))
        };
      });
      return {
        slotId: slot.slotId,
        category: slot.category,
        accent: slot.accent,
        doneCount: pillarDone,
        totalCount: items.length,
        items
      };
    });

    return { dateKey: todayKey, completedCount, totalCount, pillars };
  }

  function renderAllDailyDesks(now, todayPicks) {
    const toggleBtn = document.getElementById('lab-daily-all-toggle');
    const toggleLabel = document.getElementById('lab-daily-all-toggle-label');
    const summaryEl = document.getElementById('lab-daily-all-summary');
    const pillarsEl = document.getElementById('lab-daily-all-pillars');
    const status = getAllDailyDesksStatus(now, todayPicks);

    if (toggleLabel) {
      toggleLabel.textContent = `All ${status.totalCount} Daily Desks (${status.completedCount}/${status.totalCount})`;
    }
    if (toggleBtn) {
      toggleBtn.dataset.completed = String(status.completedCount);
      toggleBtn.dataset.total = String(status.totalCount);
      toggleBtn.classList.toggle('is-has-done', status.completedCount > 0 && status.completedCount < status.totalCount);
      toggleBtn.classList.toggle('is-all-done', status.completedCount > 0 && status.completedCount === status.totalCount);
    }
    if (summaryEl) {
      summaryEl.textContent = `${status.completedCount} / ${status.totalCount} completed today`;
      summaryEl.classList.toggle('is-partial', status.completedCount > 0 && status.completedCount < status.totalCount);
      summaryEl.classList.toggle('is-complete', status.completedCount > 0 && status.completedCount === status.totalCount);
    }

    if (!pillarsEl) return status;

    pillarsEl.textContent = '';
    const frag = document.createDocumentFragment();
    status.pillars.forEach((pillar) => {
      const col = document.createElement('div');
      col.className = `lab-daily-pillar lab-daily-pillar--${pillar.accent}`;
      col.dataset.dailyPillar = pillar.slotId;

      const head = document.createElement('div');
      head.className = 'lab-daily-pillar-head';

      const heading = document.createElement('h3');
      heading.className = 'lab-daily-pillar-title';
      heading.textContent = pillar.category;
      head.appendChild(heading);

      const count = document.createElement('span');
      count.className = 'lab-daily-pillar-count'
        + (pillar.doneCount > 0 && pillar.doneCount === pillar.totalCount ? ' is-complete' : '');
      count.textContent = `${pillar.doneCount}/${pillar.totalCount}`;
      head.appendChild(count);

      col.appendChild(head);

      const list = document.createElement('div');
      list.className = 'lab-daily-pillar-list';

      pillar.items.forEach((item) => {
        const link = document.createElement('a');
        link.className = 'lab-daily-all-item' + (item.done ? ' is-done' : '');
        link.setAttribute('href', item.href);
        link.dataset.dailyAllHref = item.href;
        link.dataset.dailyDone = item.done ? '1' : '0';

        const main = document.createElement('span');
        main.className = 'lab-daily-all-item-main';

        const title = document.createElement('span');
        title.className = 'lab-daily-all-item-title';
        title.textContent = item.title;
        main.appendChild(title);

        if (item.isTodayPick) {
          const pickTag = document.createElement('span');
          pickTag.className = 'lab-daily-all-pick';
          pickTag.textContent = "Today's Pick";
          main.appendChild(pickTag);
        }

        link.appendChild(main);

        const right = document.createElement('span');
        right.className = 'lab-daily-all-item-status';

        const badge = document.createElement('span');
        badge.className = item.done
          ? 'lab-daily-all-badge lab-daily-all-badge--done'
          : 'lab-daily-all-badge';
        badge.textContent = item.done ? '\u2713 Done Today' : 'Daily';
        right.appendChild(badge);

        const arrow = document.createElement('span');
        arrow.className = 'lab-daily-all-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '\u2192';
        right.appendChild(arrow);

        link.appendChild(right);

        link.addEventListener('click', () => {
          recordRecentTool(item.title, normalizeCardHref(item.href));
        });

        list.appendChild(link);
      });

      col.appendChild(list);
      frag.appendChild(col);
    });
    pillarsEl.appendChild(frag);
    return status;
  }

  function renderDailyDesk(now) {
    const section = document.getElementById('lab-daily-desk');
    const titleEl = document.getElementById('lab-daily-desk-title');
    const progressEl = document.getElementById('lab-daily-desk-progress');
    const gridEl = document.getElementById('lab-daily-desk-grid');
    if (!section || !gridEl) return null;

    const dt = now instanceof Date ? now : new Date();
    const readableDate = formatDailyDeskDate(dt);
    const picks = getDailyDeskPicks(dt);
    const completedCount = picks.reduce((sum, item) => sum + (item.done ? 1 : 0), 0);

    if (titleEl) {
      titleEl.textContent = '';
      titleEl.appendChild(document.createTextNode("Today's 5-Min Study Routine "));
      const sep = document.createElement('span');
      sep.className = 'lab-daily-date-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '\u00B7';
      titleEl.appendChild(sep);
      titleEl.appendChild(document.createTextNode(' '));
      const dateSpan = document.createElement('span');
      dateSpan.className = 'lab-daily-date';
      dateSpan.textContent = readableDate;
      titleEl.appendChild(dateSpan);
    }

    if (progressEl) {
      progressEl.textContent = `${completedCount} / ${picks.length} completed today`;
      progressEl.classList.toggle('is-partial', completedCount > 0 && completedCount < picks.length);
      progressEl.classList.toggle('is-complete', completedCount === picks.length);
    }

    gridEl.textContent = '';
    const frag = document.createDocumentFragment();
    picks.forEach((pick, idx) => {
      const card = document.createElement('a');
      card.className = `lab-daily-card lab-daily-card--${pick.accent}${pick.done ? ' is-done' : ''}`;
      card.setAttribute('href', pick.href);
      card.dataset.dailySlot = pick.slotId;
      card.dataset.dailyHref = pick.href;

      const top = document.createElement('span');
      top.className = 'lab-daily-card-top';

      const cat = document.createElement('span');
      cat.className = 'lab-daily-category';
      cat.textContent = `${idx + 1}. ${pick.category}`;
      top.appendChild(cat);

      const status = document.createElement('span');
      status.className = pick.done
        ? 'lab-daily-status lab-daily-status--done'
        : 'lab-daily-status';
      status.textContent = pick.done ? '\u2713 Done Today' : '5-min drill';
      top.appendChild(status);

      card.appendChild(top);

      const name = document.createElement('span');
      name.className = 'lab-daily-card-title';
      name.textContent = pick.title;
      card.appendChild(name);

      const desc = document.createElement('span');
      desc.className = 'lab-daily-card-desc';
      desc.textContent = pick.summary;
      card.appendChild(desc);

      const foot = document.createElement('span');
      foot.className = 'lab-daily-card-foot';

      const actionText = document.createElement('span');
      actionText.textContent = pick.done ? 'Replay today\u2019s desk' : 'Start today\u2019s pick';
      foot.appendChild(actionText);

      const arrow = document.createElement('span');
      arrow.className = 'lab-daily-card-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '\u2192';
      foot.appendChild(arrow);

      card.appendChild(foot);

      card.addEventListener('click', () => {
        recordRecentTool(pick.title, normalizeCardHref(pick.href));
      });

      frag.appendChild(card);
    });
    gridEl.appendChild(frag);
    const allDaily = renderAllDailyDesks(dt, picks);
    const habit = renderStudyHabitStrip(dt);
    return { dateKey: picks[0] ? picks[0].dateKey : getLocalTodayKey(dt), completedCount, picks, allDaily, habit };
  }

  function initDailyDesk() {
    const toggleBtn = document.getElementById('lab-daily-desk-toggle');
    const allToggleBtn = document.getElementById('lab-daily-all-toggle');
    let collapsed = readDailyDeskCollapsed();
    let allExpanded = false;
    applyDailyDeskFoldState(collapsed);
    applyAllDailyDesksExpanded(allExpanded);
    renderDailyDesk();

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        collapsed = !collapsed;
        saveDailyDeskCollapsed(collapsed);
        applyDailyDeskFoldState(collapsed);
        playTone(collapsed ? 480 : 620, 0.045, 'triangle', 0.028);
      });
    }

    if (allToggleBtn) {
      allToggleBtn.addEventListener('click', () => {
        allExpanded = !allExpanded;
        applyAllDailyDesksExpanded(allExpanded);
        playTone(allExpanded ? 640 : 480, 0.045, 'triangle', 0.028);
      });
    }
  }

  /* ---------- Quick Warm-Up Roulette ("Surprise Me") ---------- */
  function spinRoulette() {
    const banner = document.getElementById('lab-roulette-banner');
    const trackEl = document.getElementById('lab-roulette-track');
    const titleEl = document.getElementById('lab-roulette-title-text');
    const descEl = document.getElementById('lab-roulette-desc');
    const launchEl = document.getElementById('lab-roulette-launch');
    if (!banner || !titleEl || !launchEl) return null;

    const index = buildSearchIndex().filter((entry) => entry.href && !entry.href.startsWith('#'));
    if (!index.length) return null;

    const pool = index.length > 1
      ? index.filter((entry) => entry.href !== lastRouletteHref)
      : index;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    lastRouletteHref = pick.href;

    if (trackEl) trackEl.textContent = `${TRACK_LABELS[pick.track] || 'Interactive Lab'} · 2-Min Warm-Up`;
    titleEl.textContent = pick.title || 'Interactive Lab Tool';
    if (descEl) {
      const snippet = pick.desc || '';
      descEl.textContent = snippet.length > 135 ? snippet.slice(0, 132).trimEnd() + '...' : snippet;
    }
    launchEl.setAttribute('href', pick.href);
    launchEl.dataset.recentTitle = pick.title || 'Interactive Lab Tool';
    banner.hidden = false;
    playTone(680, 0.055, 'triangle', 0.032);
    return pick;
  }

  function initWarmupRoulette() {
    const triggerBtn = document.getElementById('lab-roulette-btn');
    const spinBtn = document.getElementById('lab-roulette-spin');
    const closeBtn = document.getElementById('lab-roulette-close');
    const banner = document.getElementById('lab-roulette-banner');
    const launchEl = document.getElementById('lab-roulette-launch');

    if (triggerBtn) {
      triggerBtn.addEventListener('click', () => {
        spinRoulette();
      });
    }
    if (spinBtn) {
      spinBtn.addEventListener('click', () => {
        spinRoulette();
      });
    }
    if (closeBtn && banner) {
      closeBtn.addEventListener('click', () => {
        banner.hidden = true;
      });
    }
    if (launchEl) {
      launchEl.addEventListener('click', () => {
        const href = launchEl.getAttribute('href') || '';
        const title = launchEl.dataset.recentTitle || '';
        if (href && href !== '#' && title) {
          recordRecentTool(title, href);
        }
      });
    }
  }

  /* ---------- Continue Where You Left Off (#lab-recent-strip) ---------- */
  function isSafeRelativeToolHref(rawHref) {
    const s = String(rawHref || '').trim();
    return /^[a-z0-9][a-z0-9/_-]*\.html(?:#[a-z0-9_-]+)?$/i.test(s) && !s.includes('..');
  }

  function readRecentTools() {
    try {
      const raw = localStorage.getItem(RECENT_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((item) => item && typeof item.title === 'string' && typeof item.href === 'string' && item.title.trim() && isSafeRelativeToolHref(item.href))
        .slice(0, MAX_RECENT_TOOLS);
    } catch (_) {
      return [];
    }
  }

  function saveRecentTools(items) {
    try {
      if (!items.length) localStorage.removeItem(RECENT_STORAGE_KEY);
      else localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(items.slice(0, MAX_RECENT_TOOLS)));
    } catch (_) {}
  }

  function renderRecentStrip() {
    const strip = document.getElementById('lab-recent-strip');
    const list = document.getElementById('lab-recent-list');
    if (!strip || !list) return;

    const items = readRecentTools();
    if (!items.length) {
      strip.hidden = true;
      list.textContent = '';
      return;
    }

    list.textContent = '';
    const frag = document.createDocumentFragment();
    items.forEach((item) => {
      const a = document.createElement('a');
      a.className = 'lab-recent-link';
      a.setAttribute('href', item.href);

      const span = document.createElement('span');
      span.textContent = item.title;
      a.appendChild(span);

      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';
      a.appendChild(arrow);

      frag.appendChild(a);
    });
    list.appendChild(frag);
    strip.hidden = false;
  }

  function recordRecentTool(title, href) {
    const cleanTitle = String(title || '').replace(/\s+/g, ' ').trim();
    const cleanHref = String(href || '').trim();
    if (!cleanTitle || !cleanHref || cleanHref.startsWith('#')) return;
    const current = readRecentTools().filter((item) => item.href !== cleanHref);
    current.unshift({ title: cleanTitle, href: cleanHref });
    saveRecentTools(current.slice(0, MAX_RECENT_TOOLS));
    renderRecentStrip();
  }

  function initRecentStrip() {
    const clearBtn = document.getElementById('lab-recent-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        saveRecentTools([]);
        renderRecentStrip();
        playTone(460, 0.04, 'triangle', 0.025);
      });
    }

    document.addEventListener('click', (e) => {
      const cardLink = e.target.closest('#lab-panels a.card-link, #lab-search-results a.card-link');
      if (!cardLink) return;
      const href = cardLink.getAttribute('href') || '';
      const title = (cardLink.textContent || '').replace(/\s+/g, ' ').trim();
      if (href && title) {
        recordRecentTool(title, href);
      }
    });

    renderRecentStrip();
  }

  function applySearchFromUrl() {
    if (!searchEls) return;
    let q = '';
    try {
      q = new URLSearchParams(window.location.search).get('q') || '';
    } catch (_) {}
    q = q.slice(0, 80);
    if (!q && !searchState.active) return;
    searchEls.input.value = q;
    setSearchText(q, false);
  }

  /* ---------- Legacy Hash & Query Param Routing ---------- */
  function routeFromLocation(isInitial = false) {
    let params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (_) {
      params = new URLSearchParams('');
    }

    if (isInitial) {
      handleStripeUnlock(params);
    }

    const hash = window.location.hash;
    if (hash && LEGACY_HASH_ROUTES[hash]) {
      const route = LEGACY_HASH_ROUTES[hash];
      if (route.openDesk) {
        openBelfastDesk(true);
        return;
      }
      if (route.track) {
        selectTrack(route.track, {
          updateHistory: false,
          scrollToPanels: false,
          silent: true
        });
        if (route.scrollTarget) {
          const target = document.querySelector(route.scrollTarget);
          if (target) {
            setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 90);
          }
        }
        return;
      }
    }

    const trackParam = params.get('track');
    if (trackParam && VALID_TRACKS.includes(trackParam.toLowerCase())) {
      selectTrack(trackParam, { updateHistory: false, silent: true });
      return;
    }

    // Legacy ?wing= compatibility
    const wingParam = (params.get('wing') || '').toLowerCase();
    if (wingParam === 'adults') {
      selectTrack('cae', { updateHistory: true, replaceHistory: true, silent: true });
      return;
    }
    if (wingParam === 'teens') {
      selectTrack('games', { updateHistory: true, replaceHistory: true, silent: true });
      return;
    }

    selectTrack('overview', { updateHistory: false, silent: true });
  }

  /* ---------- Global Click Delegations ---------- */
  function initInteractions() {
    // 4 Entry Door Links (progressive enhancement over crawlable ?track= links)
    document.querySelectorAll('.lab-door[data-door]').forEach((door) => {
      door.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const target = door.dataset.door;
        if (!target) return;
        e.preventDefault();
        selectTrack(target, { updateHistory: true, scrollToPanels: true });
      });
    });

    // Track Back Buttons ("All Tracks") & Quiz Track Bridge Buttons
    document.addEventListener('click', (e) => {
      const jumpBtn = e.target.closest('[data-track-jump]');
      if (jumpBtn) {
        const target = jumpBtn.dataset.trackJump;
        if (target) {
          selectTrack(target, { updateHistory: true, scrollToPanels: true });
        }
        return;
      }

      const sfxBtn = e.target.closest('[data-sfx-toggle]');
      if (sfxBtn) {
        toggleSFX();
        return;
      }

      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (hash === '#belfast-desk-dropbox') {
        e.preventDefault();
        openBelfastDesk(true);
      } else if (hash && LEGACY_HASH_ROUTES[hash]) {
        e.preventDefault();
        const route = LEGACY_HASH_ROUTES[hash];
        if (route.track) {
          selectTrack(route.track, { updateHistory: true, scrollToPanels: false });
          const target = route.scrollTarget ? document.querySelector(route.scrollTarget) : null;
          if (target) {
            setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
          }
        }
      }
    });

    window.addEventListener('popstate', () => {
      routeFromLocation(false);
      applySearchFromUrl();
    });

    window.addEventListener('hashchange', () => {
      routeFromLocation(false);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncSFXButtons();
    initTrackTablist();
    initBeforeMatchSync();
    initSampleQuiz();
    initBelfastDeskDropbox();
    initLabSearch();
    applyLabProgressBadges();
    initDailyDesk();
    initWarmupRoulette();
    initRecentStrip();
    initInteractions();
    routeFromLocation(true);
    applySearchFromUrl();
    window.addEventListener('storage', () => {
      applyLabProgressBadges();
      renderDailyDesk();
      if (searchState.active && searchState.chip === 'progress') {
        renderSearch(false);
      }
    });
    window.addEventListener('gm:dossier-updated', () => {
      applyLabProgressBadges();
      renderDailyDesk();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        applyLabProgressBadges();
        renderDailyDesk();
      }
    });
  });

  return {
    selectTrack,
    toggleSFX,
    spinRoulette,
    refreshProgress: applyLabProgressBadges,
    refreshDailyDesk: renderDailyDesk,
    getDailyDeskPicks,
    getAllDailyDesksStatus,
    getStudyHabitSummary,
    search: (value) => {
      if (!searchEls) return;
      searchEls.input.value = String(value || '');
      setSearchText(searchEls.input.value);
    },
    clearSearch: () => clearSearch({ focusInput: false }),
    openBelfastDesk,
    getActiveTrack: () => activeTrack,
    getActiveQuizIdx: () => activeQuizIdx
  };
})();

window.LabStudio = LabStudio;
// Keep lightweight alias so any external snippet checking LabObservatory.toggleSFX stays safe
window.LabObservatory = LabStudio;
