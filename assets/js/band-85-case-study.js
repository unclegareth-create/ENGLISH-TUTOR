/**
 * GarethEnglish.com - Band 8.5 Case Study Interactive 4-Habit Red-Pen Clinic
 * Vanilla ES6+, zero dependencies, muteable Web Audio micro-clicks.
 */
(function () {
  'use strict';

  const CLINIC_ITEMS = [
    {
      id: 'H1',
      habitCode: 'Habit 01',
      habitName: 'Uncountable Nouns',
      badgeClass: 'bg-rose-100 text-rose-900 border-rose-200',
      context: 'IELTS Task 2 · Public Funding & Services',
      sentence:
        'Without steady municipal investment, public infrastructures deteriorate quickly and experienced staffs leave for better-funded private employers.',
      diffHtml:
        'Without steady municipal investment, public <del class="red-pen">infrastructures deteriorate</del> <ins class="green-pen">infrastructure deteriorates</ins> quickly and experienced <del class="red-pen">staffs</del> <ins class="green-pen">staff</ins> leave for better-funded private employers.',
      blueprint:
        '[Uncountable Noun: infrastructure / evidence / research] + [Singular Verb]  |  staff (no -s; takes plural verb when referring to people)',
      correctIndex: 0,
      choices: [
        'Uncountable noun pluralisation: "infrastructures" and "staffs" never take a plural -s here.',
        'Wrong preposition: "leave for" must be "leave to".',
        'Comma splice between the two halves of the sentence.',
        'Missing indefinite article before "steady municipal investment".'
      ],
      note:
        'Words such as infrastructure, evidence, equipment, research, and staff are uncountable in standard academic English. Dropping "-s" from infrastructure (with singular verb "deteriorates") and writing "staff" (never "staffs") removes two red-pen marks in three seconds.'
    },
    {
      id: 'H2',
      habitCode: 'Habit 02',
      habitName: 'Noun Adjunct vs. Adjective',
      badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
      context: 'IELTS Task 2 · Heritage & Public Institutions',
      sentence:
        'Local councils should protect culture institutions because they preserve shared history and widen public access to the arts.',
      diffHtml:
        'Local councils should protect <del class="red-pen">culture institutions</del> <ins class="green-pen">cultural institutions</ins> because they preserve shared history and widen public access to the arts.',
      blueprint:
        '[Adjective: cultural / environmental / economic / educational] + [Head Noun]',
      correctIndex: 1,
      choices: [
        'Modal verb error: "should protect" must be "must to protect".',
        'Noun adjunct slip: "culture" is a noun where standard academic English requires the adjective "cultural".',
        'Pronoun mismatch: "they" cannot refer back to "institutions".',
        'Missing article before "shared history".'
      ],
      note:
        'Although English allows some noun-noun compounds (such as "history teacher" or "city council"), broad abstract fields almost always take their adjective form before a head noun: cultural institutions, environmental damage, economic stability, educational opportunities.'
    },
    {
      id: 'H3',
      habitCode: 'Habit 03',
      habitName: 'Zero Article Before General Plurals',
      badgeClass: 'bg-sky-100 text-sky-900 border-sky-200',
      context: 'IELTS Task 2 · Urban Planning & Community',
      sentence:
        'In many regions, the public libraries and the museums remain the only civic spaces where residents can learn without paying an entry fee.',
      diffHtml:
        'In many regions, <del class="red-pen">the public libraries and the museums</del> <ins class="green-pen">public libraries and museums</ins> remain the only civic spaces where residents can learn without paying an entry fee.',
      blueprint:
        '[Zero Article (Ø)] + [General Plural Countable Noun]  (Use "the" only for specific, identified groups)',
      correctIndex: 2,
      choices: [
        'Wrong relative adverb: "where residents can learn" must be "which residents can learn".',
        'Subject-verb agreement slip: "remain" should be singular "remains".',
        'Over-used definite article: general plural nouns ("public libraries and museums") take zero article.',
        'Wrong article before "entry fee": "an" should be "a".'
      ],
      note:
        'When you make a broad claim about a whole category in English, plural countable nouns carry no article at all ("Public libraries and museums remain..."). Reserve "the" for a specific set already named or narrowed down ("the libraries in northern Belfast").'
    },
    {
      id: 'H4',
      habitCode: 'Habit 04',
      habitName: 'Indefinite Article (a / an) Before Adj + Singular Noun',
      badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
      context: 'IELTS Task 2 · Climate & Habitat Loss',
      sentence:
        'If governments delay coastal protection, future generations will inherit less habitable environment and face far higher adaptation costs.',
      diffHtml:
        'If governments delay coastal protection, future generations will inherit <del class="red-pen">less habitable environment</del> <ins class="green-pen">a less habitable environment</ins> and face far higher adaptation costs.',
      blueprint:
        '[a / an] + [Adverb/Adjective Modifier] + [Singular Countable Noun]  (e.g. a certain level, a less habitable environment, an appropriate climate)',
      correctIndex: 3,
      choices: [
        'First conditional tense error: "will inherit" should be "would inherit".',
        'Comparative error: "far higher" must be "much more higher".',
        'Uncountable noun slip: "costs" cannot be plural.',
        'Missing indefinite article "a" before the adjective + singular countable noun phrase ("a less habitable environment").'
      ],
      note:
        'When a singular countable noun is modified by an adjective (certain level, appropriate climate, less habitable environment), it cannot stand bare in English. Checking every "adjective + singular noun" pair in your final two-minute proofread catches this habit reliably.'
    }
  ];

  const state = {};
  let soundOn = false;
  let audioCtx = null;
  let telemetrySent = false;

  function playClick(isSuccess) {
    if (!soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isSuccess ? 660 : 280, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.045, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.085);
    } catch (e) {
      // Ignore audio errors on restricted devices
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateScoreboard() {
    let solved = 0;
    let attempted = 0;
    let firstTry = 0;

    CLINIC_ITEMS.forEach(function (item) {
      const st = state[item.id];
      if (!st) return;
      if (st.attempted) attempted++;
      if (st.solved) solved++;
      if (st.firstTryCorrect) firstTry++;
    });

    const solvedEl = document.getElementById('clinic-solved-count');
    const accEl = document.getElementById('clinic-accuracy-pct');
    if (solvedEl) solvedEl.textContent = String(solved);
    if (accEl) {
      const pct = attempted > 0 ? Math.round((firstTry / attempted) * 100) : 0;
      accEl.textContent = pct + '%';
    }
  }

  function renderClinic() {
    const grid = document.getElementById('four-habit-clinic-grid');
    if (!grid) return;

    const letters = ['A', 'B', 'C', 'D'];
    grid.innerHTML = CLINIC_ITEMS.map(function (item) {
      const st = state[item.id] || {
        attempted: false,
        solved: false,
        firstTryCorrect: false,
        selected: null,
        revealed: false
      };

      const cardSurface = st.solved
        ? 'border-emerald-300 bg-emerald-50/20'
        : 'border-slate-200 bg-slate-50/70';

      const choicesHtml = item.choices
        .map(function (label, idx) {
          let cls = 'clinic-choice';
          if (st.selected === idx) {
            cls += idx === item.correctIndex ? ' is-correct' : ' is-wrong';
          } else if (st.solved && idx === item.correctIndex) {
            cls += ' is-correct';
          }
          return (
            '<button type="button" class="' +
            cls +
            '" data-clinic-id="' +
            item.id +
            '" data-choice-idx="' +
            idx +
            '">' +
            '<span class="clinic-choice-letter">' +
            letters[idx] +
            '</span>' +
            '<span>' +
            escapeHtml(label) +
            '</span>' +
            '</button>'
          );
        })
        .join('');

      let verdictHtml = '';
      if (st.selected !== null) {
        if (st.selected === item.correctIndex) {
          verdictHtml =
            '<div class="rounded-xl p-3 text-xs font-semibold bg-emerald-50 border border-emerald-300 text-emerald-950">' +
            'Spot on. You caught <strong>' +
            escapeHtml(item.habitName) +
            '</strong> immediately. Inspect the red-pen repair below.' +
            '</div>';
        } else {
          verdictHtml =
            '<div class="rounded-xl p-3 text-xs font-semibold bg-rose-50 border border-rose-300 text-rose-950">' +
            'Not quite. That part of the sentence is fine. Try another option or click "👁️ Reveal Cambridge Model".' +
            '</div>';
        }
      }

      return (
        '<article class="rounded-2xl border ' +
        cardSurface +
        ' p-5 space-y-3.5 flex flex-col justify-between min-w-0">' +
        '<div class="space-y-3">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex flex-wrap items-center gap-1.5">' +
        '<span class="px-2.5 py-0.5 rounded-full border text-[11px] font-bold mono-font ' +
        item.badgeClass +
        '">' +
        escapeHtml(item.habitCode) +
        '</span>' +
        '<span class="px-2.5 py-0.5 rounded-full bg-white border border-slate-300 text-slate-700 text-[11px] font-bold mono-font">' +
        escapeHtml(item.habitName) +
        '</span>' +
        '</div>' +
        '<span class="text-[11px] text-slate-500 mono-font">' +
        escapeHtml(item.context) +
        '</span>' +
        '</div>' +
        '<div class="p-3.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 leading-relaxed">' +
        '<span class="text-[11px] font-bold uppercase text-slate-500 mono-font block mb-1">Anonymised Practice Sentence:</span>' +
        '&ldquo;' +
        escapeHtml(item.sentence) +
        '&rdquo;' +
        '</div>' +
        '<div class="space-y-2">' +
        '<div class="text-xs font-bold text-slate-700">Spot the recurring habit costing the error-free sentence:</div>' +
        choicesHtml +
        '</div>' +
        verdictHtml +
        '</div>' +
        '<div class="space-y-2.5 pt-2 border-t border-slate-200/80">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<button type="button" data-reveal-id="' +
        item.id +
        '" aria-expanded="' +
        (st.revealed ? 'true' : 'false') +
        '" class="px-3.5 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-emerald-700 text-slate-800 text-xs font-bold transition cursor-pointer">' +
        (st.revealed ? '🙈 Hide Cambridge Model' : '👁️ Reveal Cambridge Model') +
        '</button>' +
        '<span class="text-[11px] mono-font text-slate-500">' +
        (st.solved ? '✓ Diagnosed' : 'Awaiting diagnosis') +
        '</span>' +
        '</div>' +
        '<div class="reveal-box ' +
        (st.revealed ? 'open' : '') +
        ' bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs text-emerald-950 space-y-2">' +
        '<div class="leading-relaxed"><strong class="mono-font text-emerald-900">Belfast Desk Repair:</strong> ' +
        item.diffHtml +
        '</div>' +
        '<div class="bg-slate-900 text-amber-200 rounded-lg px-3 py-2 mono-font text-[11px] leading-relaxed"><strong class="text-white">Blueprint:</strong> ' +
        escapeHtml(item.blueprint) +
        '</div>' +
        '</div>' +
        '<details class="editorial-details bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700">' +
        '<summary class="font-bold text-slate-800 flex items-center justify-between gap-2">' +
        '<span>Why Examiners Flag ' +
        escapeHtml(item.habitName) +
        '</span>' +
        '<span class="mono-font text-[11px] text-amber-800"><span class="details-chevron">&#9660;</span> Read</span>' +
        '</summary>' +
        '<div class="mt-2 pt-2 border-t border-slate-100 leading-relaxed space-y-1.5">' +
        '<p>' +
        escapeHtml(item.note) +
        '</p>' +
        '</div>' +
        '</details>' +
        '</div>' +
        '</article>'
      );
    }).join('');
  }

  function handleChoice(itemId, idx) {
    const item = CLINIC_ITEMS.find(function (x) {
      return x.id === itemId;
    });
    if (!item) return;

    if (!telemetrySent) {
      telemetrySent = true;
      if (typeof window.trackFunnelEvent === 'function') {
        window.trackFunnelEvent('case_study_clinic_used', {
          tool: 'four_habit_red_pen_clinic',
          article: 'from-three-clean-sentences-to-band-8-5'
        });
      }
    }

    const prev = state[itemId] || {
      attempted: false,
      solved: false,
      firstTryCorrect: false,
      selected: null,
      revealed: false
    };

    const isRight = idx === item.correctIndex;
    if (!prev.attempted) {
      prev.attempted = true;
      prev.firstTryCorrect = isRight;
    }
    prev.selected = idx;
    if (isRight) {
      prev.solved = true;
      prev.revealed = true;
    }
    state[itemId] = prev;
    playClick(isRight);
    updateScoreboard();
    renderClinic();
  }

  function handleReveal(itemId) {
    const prev = state[itemId] || {
      attempted: false,
      solved: false,
      firstTryCorrect: false,
      selected: null,
      revealed: false
    };
    prev.revealed = !prev.revealed;
    state[itemId] = prev;
    playClick(true);
    renderClinic();
  }

  function toggleSound() {
    soundOn = !soundOn;
    const btn = document.getElementById('clinic-sound-btn');
    if (btn) {
      btn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      btn.textContent = soundOn ? 'Click Sound: ON' : 'Click Sound: OFF';
      btn.className = soundOn
        ? 'px-3 py-2 rounded-xl bg-amber-700 text-white text-xs font-bold mono-font transition cursor-pointer'
        : 'px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold mono-font transition cursor-pointer';
    }
    if (soundOn) playClick(true);
  }

  function resetClinic() {
    Object.keys(state).forEach(function (k) {
      delete state[k];
    });
    updateScoreboard();
    renderClinic();
  }

  window.toggleCaseStudyReveal = function (id, btn) {
    const el = document.getElementById(id);
    if (!el) return;
    const isOpen = el.classList.toggle('open');
    if (btn) {
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      btn.textContent = isOpen ? '🙈 Hide Cambridge Model' : '👁️ Reveal Cambridge Model';
    }
    playClick(true);
  };

  document.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('four-habit-clinic-grid');
    if (grid) {
      grid.addEventListener('click', function (e) {
        const choiceBtn = e.target.closest('[data-clinic-id][data-choice-idx]');
        if (choiceBtn) {
          handleChoice(
            choiceBtn.getAttribute('data-clinic-id'),
            parseInt(choiceBtn.getAttribute('data-choice-idx'), 10)
          );
          return;
        }
        const revealBtn = e.target.closest('[data-reveal-id]');
        if (revealBtn) {
          handleReveal(revealBtn.getAttribute('data-reveal-id'));
        }
      });
    }

    const soundBtn = document.getElementById('clinic-sound-btn');
    if (soundBtn) soundBtn.addEventListener('click', toggleSound);

    const resetBtn = document.getElementById('clinic-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetClinic);

    renderClinic();
    updateScoreboard();
  });
})();
