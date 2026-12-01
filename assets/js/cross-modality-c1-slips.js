'use strict';

(function () {
  const CROSS_MODALITY_CLINIC_ITEMS = [
    {
      id: 'SPN-09',
      modality: 'spoken',
      modalityLabel: 'Audio Spoken Slip',
      pairedTag: 'Paired With W9 (100% Written C1 Frames)',
      categoryLabel: 'Verb Patterns & Embedded Order',
      meta: 'SP-N2 · Slavic L1 · Live Speaking Session',
      audioSrc: 'assets/audio/tts/s08_clip_01.mp3',
      original: "I've always wondered how do computers work.",
      diffHtml: "I've always wondered <del class=\"red-pen\">how do computers work</del> <ins class=\"green-pen\">how computers work</ins>.",
      blueprint: 'I wonder / wondered + [wh-word] + [Subject] + [Verb] (drop do/does/did inside embedded clauses)',
      correctIndex: 1,
      choices: [
        'Present Perfect ("I\'ve always wondered") cannot be used with "always".',
        'Embedded question inversion ("how do computers work"): drop "do" and keep calm statement word order.',
        'Missing definite article before "computers" ("the computers").',
        'Spotless spoken English (no grammar slip).'
      ],
      explanation: 'This comes from the exact same CAE candidate (W9 / SP-N2) who wrote 5/5 spotless C1 negative inversions and passive reporting frames on paper. Out loud, real-time clause assembly triggers direct-question order right after "how". Verb patterns and embedded clause order were the #1 live spoken slip in November (34.1% of spoken slips vs 14.6% of all written tags, Fisher p = 0.0060).'
    },
    {
      id: 'SPN-15',
      modality: 'spoken',
      modalityLabel: 'Audio Spoken Slip',
      pairedTag: 'Paired With W3 (German / DACH L1)',
      categoryLabel: 'Verb Patterns & Embedded Order',
      meta: 'SP-N3 · German L1 · Live Speaking Session',
      audioSrc: 'assets/audio/tts/s08_clip_02.mp3',
      original: 'I wonder what is the main activity of sloths.',
      diffHtml: 'I wonder <del class="red-pen">what is the main activity of sloths</del> <ins class="green-pen">what the main activity of sloths is</ins>.',
      blueprint: 'I wonder + [what / where / how] + [Full Subject Noun Phrase] + [be / Verb]',
      correctIndex: 0,
      choices: [
        'Indirect question inversion ("what is the main activity"): move "is" to the end after the subject noun phrase.',
        'Missing plural marker on "activity" ("the main activities").',
        'Wrong preposition: "activity of sloths" must be "activity for sloths".',
        'Spotless spoken English (no grammar slip).'
      ],
      explanation: 'Across three November speaking sessions, SP-N3 (paired with W3) produced three separate indirect-question inversions ("where will we go", "what is the main activity", "how was my drive"), making clause order 5/9 (55.6%) of her spoken slips. Yet in her 41 written November sentences, her #1 sink was articles and determiners (15 tags), not indirect questions.'
    },
    {
      id: 'SPN-17',
      modality: 'spoken',
      modalityLabel: 'Audio Spoken Slip',
      pairedTag: 'Paired With W3 (German / DACH L1)',
      categoryLabel: 'Tense & Aspect Timing',
      meta: 'SP-N3 · German L1 · Live Speaking Session',
      audioSrc: 'assets/audio/tts/s08_clip_03.mp3',
      original: "I didn't see her for 10 years.",
      diffHtml: "I <del class=\"red-pen\">didn't see</del> <ins class=\"green-pen\">haven't seen</ins> her for 10 years.",
      blueprint: 'Unfinished period up to now (for 10 years / since 2016) -> Present Perfect (haven\'t / hasn\'t + V3)',
      correctIndex: 2,
      choices: [
        'Wrong preposition: "for 10 years" should be "since 10 years".',
        'Missing article before "10 years".',
        'Tense-aspect clash: "for 10 years" continuing up to the present moment requires Present Perfect ("haven\'t seen"), not Past Simple.',
        'Spotless spoken English for someone you still have not seen.'
      ],
      explanation: 'Tense, aspect, and conditional timing more than doubles in share out loud (19.5% of spoken slips vs 8.9% of all November written tags, OR = 2.475, Fisher p = 0.0541). When you mean "from ten years ago right up to today", English locks the verb to Present Perfect ("haven\'t seen"). Past Simple only works if that ten-year gap is completely finished in the past.'
    },
    {
      id: 'SPN-21',
      modality: 'spoken',
      modalityLabel: 'Audio Spoken Slip',
      pairedTag: 'Paired With W3 (German / DACH L1)',
      categoryLabel: 'Dependent Prepositions',
      meta: 'SP-N3 · German L1 · Live Speaking Session',
      audioSrc: 'assets/audio/tts/s08_clip_04.mp3',
      original: 'I reflected about our conversation over the weekend.',
      diffHtml: 'I reflected <del class="red-pen">about</del> <ins class="green-pen">on</ins> our conversation over the weekend.',
      blueprint: 'reflect ON [something]   (compare: think ABOUT [something])',
      correctIndex: 1,
      choices: [
        'Wrong time phrase: "over the weekend" must be "during the weekend".',
        'Dependent preposition calque: "reflect" takes "on" ("reflected on"), not "about".',
        'Verb tense error: must be "I was reflecting".',
        'Spotless spoken English (no grammar slip).'
      ],
      explanation: 'Dependent prepositions are the great cross-modality bridge in the v3.0.0 corpus: 19.5% (8/41) in live speech and 15.7% (24/153) of grammar-only written tags (Fisher p = 0.6357, no significant drop in either channel). Because "think about" is automatic, speakers transfer "about" onto "reflect". Always lock "reflect on" as one paired chunk.'
    },
    {
      id: 'SPN-23',
      modality: 'spoken',
      modalityLabel: 'Audio Spoken Slip',
      pairedTag: 'Paired With W1 (Mandarin L1)',
      categoryLabel: 'Tense & Conditional Timing',
      meta: 'SP-N4 · Mandarin L1 · Live Speaking Session',
      audioSrc: 'assets/audio/tts/s08_clip_05.mp3',
      original: 'If I can choose among those options, I will say the quieter one.',
      diffHtml: 'If I <del class="red-pen">can</del> <ins class="green-pen">had to</ins> choose among those options, I <del class="red-pen">will</del> <ins class="green-pen">would</ins> say the quieter one.',
      blueprint: 'Hypothetical IELTS Part 3 preference: If + [Past Simple: had to / could] ..., [Subject] + would + [Base Verb]',
      correctIndex: 3,
      choices: [
        'Wrong preposition: "among those options" must be "between those options".',
        'Comparative error: "the quieter one" must be "the most quiet one".',
        'Word-order slip in the main clause.',
        'Hypothetical conditional timing slip: an imagined preference takes Second Conditional ("If I had to / could choose..., I would say..."), not First Conditional ("can / will").'
      ],
      explanation: 'In 123 November written sentences, W1 kept 92.5% of C1 macro-frames intact while losing written marks mainly to fast-draft typos (48 tags) and articles (24 tags). Out loud as SP-N4, the keyboard tax disappears completely; instead, a fast IELTS Part 3 hypothetical question pulls the speaker into First Conditional ("can / will") where Second Conditional ("had to / would") signals natural C1 distance.'
    },
    {
      id: 'SPN-01',
      modality: 'spoken',
      modalityLabel: 'Audio Spoken Slip',
      pairedTag: 'Live Clinic Cohort (Romance L1)',
      categoryLabel: 'Dependent Prepositions & Valency',
      meta: 'SP-N1 · Romance L1 · Live Speaking Session',
      audioSrc: 'assets/audio/tts/s08_clip_06.mp3',
      original: 'He tried to explain me the situation before the meeting started.',
      diffHtml: 'He tried to explain <del class="red-pen">me the situation</del> <ins class="green-pen">the situation to me</ins> before the meeting started.',
      blueprint: 'explain + [THING] + to + [PERSON]   (NEVER "explain + person + thing")',
      correctIndex: 0,
      choices: [
        'Verb-valency slip ("explain me the situation"): "explain" never takes a bare indirect object; say "explain the situation to me".',
        'Tense error: "before the meeting started" must be "before the meeting had started".',
        'Missing "that" after "explain".',
        'Spotless spoken English (no grammar slip).'
      ],
      explanation: 'A classic C1 spoken fossil across Romance, Slavic, and Germanic speakers alike. Because "tell me" and "show me" allow an immediate person object, live speech drags "explain", "suggest", and "describe" into the same slot. Drill the rhythm as a single spoken chunk: "explain it to me", "suggest a plan to us".'
    },
    {
      id: 'W9-E1-S12',
      modality: 'written',
      modalityLabel: 'Paired Written Contrast',
      pairedTag: 'Same Learner as SPN-09 (W9 / SP-N2)',
      categoryLabel: 'Dependent Prepositions',
      meta: 'W9 · Slavic L1 · CAE Part 1 Essay',
      audioSrc: null,
      original: 'The best way of teaching children is by patterns like colours, shapes or music.',
      diffHtml: 'The best way of teaching children is <del class="red-pen">by</del> <ins class="green-pen">through</ins> patterns like colours, shapes or music.',
      blueprint: 'teach / learn + THROUGH + [means / patterns / experience]   (reserve "by" for -ing: "by using patterns")',
      correctIndex: 2,
      choices: [
        'Wrong gerund construction: "way of teaching" is ungrammatical and must be "way for teach".',
        'Missing Oxford comma before "or music" breaks Cambridge C1 rules.',
        'Dependent preposition calque ("by patterns"): use "through patterns" (or "by using patterns").',
        'Spotless written CAE sentence (no grammar edit needed).'
      ],
      explanation: 'Compare this with SPN-09 above from the exact same person (W9 / SP-N2). In writing, W9 achieved 73.7% raw EFSR and 5/5 intact C1 frames, with 3 of all 6 written error tags (50.0%) landing in Dependent Prepositions ("key factor for", "by patterns"). Prepositions followed this learner straight from paper into speech ("related algorithmic", "waiting the next").'
    },
    {
      id: 'W3-R1-S10',
      modality: 'written',
      modalityLabel: 'Paired Written Contrast',
      pairedTag: 'Same Learner as SPN-15/17/21 (W3 / SP-N3)',
      categoryLabel: 'Articles, Prepositions & Word Form',
      meta: 'W3 · German L1 · Travel & Retreat Review',
      audioSrc: null,
      original: 'On my arrival to this rustic but full of charm historical chateaux, I was very warm welcomed, especially by dogs, because I had some dog treats in my pocket.',
      diffHtml: 'On my arrival <del class="red-pen">to</del> <ins class="green-pen">at</ins> this rustic <del class="red-pen">but full of charm historical chateaux</del> <ins class="green-pen">yet charming historic chateau</ins>, I was very <del class="red-pen">warm</del> <ins class="green-pen">warmly</ins> welcomed, especially by <ins class="green-pen">the</ins> dogs, because I had some dog treats in my pocket.',
      blueprint: 'arrival AT [a building/place]  |  adverb + past participle (warmly welcomed)  |  "the" + specific context nouns',
      correctIndex: 1,
      choices: [
        'Broken subordinate clause in "because I had some dog treats in my pocket".',
        'A classic written micro-cluster: preposition ("arrival at"), singular countability ("chateau"), adverb form ("warmly welcomed"), and specific definite article ("the dogs").',
        'Wrong passive auxiliary: "I was welcomed" must be "I got been welcomed".',
        'Spotless written C1 review sentence.'
      ],
      explanation: 'Look at the contrast inside W3 / SP-N3. Out loud, 55.6% (5/9) of her slips were embedded clause order and verb patterns, with zero logged article slips. On paper, articles and determiners shot to #1 (15 of 59 written tags), clustered right alongside prepositions ("arrival at") and adverb forms ("warmly welcomed"). Different channel, different pressure point.'
    }
  ];

  const state = {};
  let activeFilter = 'all';
  let soundOn = false;
  let audioCtx = null;
  let telemetrySent = false;

  function playMicroClick(isSuccess) {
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
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.085);
    } catch (e) {}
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
    let firstTry = 0;
    let attempted = 0;
    CROSS_MODALITY_CLINIC_ITEMS.forEach(function (item) {
      const st = state[item.id];
      if (!st) return;
      if (st.attempted) attempted++;
      if (st.solved) solved++;
      if (st.firstTryCorrect) firstTry++;
    });
    const countEl = document.getElementById('s08-solved-count');
    const accEl = document.getElementById('s08-accuracy-pct');
    if (countEl) countEl.textContent = String(solved);
    if (accEl) {
      const pct = attempted > 0 ? Math.round((firstTry / attempted) * 100) : 0;
      accEl.textContent = pct + '%';
    }
  }

  function renderClinic() {
    const grid = document.getElementById('s08-clinic-grid');
    const statusEl = document.getElementById('s08-filter-status');
    if (!grid) return;

    const filtered = CROSS_MODALITY_CLINIC_ITEMS.filter(function (item) {
      return activeFilter === 'all' || item.modality === activeFilter;
    });

    if (statusEl) {
      statusEl.textContent =
        'Showing ' + filtered.length + ' of ' + CROSS_MODALITY_CLINIC_ITEMS.length +
        ' anonymised corpus items (6 studio-mastered British neural audio clips + 2 paired written contrasts).';
    }

    const letters = ['A', 'B', 'C', 'D'];
    grid.innerHTML = filtered.map(function (item) {
      const st = state[item.id] || { attempted: false, solved: false, firstTryCorrect: false, selected: null, revealed: false };
      const borderClass = st.solved ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200 bg-slate-50/70';
      const badgeClass = item.modality === 'spoken'
        ? 'bg-amber-100 text-amber-900 border-amber-200'
        : 'bg-sky-100 text-sky-900 border-sky-200';

      const audioBlock = item.audioSrc
        ? '<div class="rounded-xl bg-slate-900 text-white p-3 space-y-2">' +
            '<div class="flex items-center justify-between gap-2 text-[11px] mono-font text-amber-300">' +
              '<span>British Neural Audio Clip</span>' +
              '<span>Listen first, then diagnose</span>' +
            '</div>' +
            '<audio controls preload="none" class="slips-audio" src="' + escapeHtml(item.audioSrc) + '">Your browser does not support HTML audio.</audio>' +
          '</div>'
        : '';

      const choicesHtml = item.choices.map(function (text, idx) {
        let cls = 'clinic-choice';
        if (st.selected === idx) {
          cls += (idx === item.correctIndex) ? ' is-correct' : ' is-wrong';
        } else if (st.solved && idx === item.correctIndex) {
          cls += ' is-correct';
        }
        return '<button type="button" class="' + cls + '" data-item-id="' + item.id + '" data-choice-idx="' + idx + '">' +
          '<span class="clinic-choice-letter">' + letters[idx] + '</span>' +
          '<span>' + escapeHtml(text) + '</span>' +
        '</button>';
      }).join('');

      let verdictHtml = '';
      if (st.selected !== null) {
        if (st.selected === item.correctIndex) {
          verdictHtml = '<div class="rounded-xl p-3 text-xs font-semibold bg-emerald-50 border border-emerald-300 text-emerald-950">Spot on. You caught the exact slip on <code>' + escapeHtml(item.id) + '</code>. Inspect the red-pen repair and rule note below.</div>';
        } else {
          verdictHtml = '<div class="rounded-xl p-3 text-xs font-semibold bg-rose-50 border border-rose-300 text-rose-950">Not quite. Listen or read again closely, or click "Reveal Cambridge Model" below.</div>';
        }
      }

      return '<article class="rounded-2xl border ' + borderClass + ' p-5 space-y-3.5 flex flex-col justify-between min-w-0">' +
        '<div class="space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div class="flex flex-wrap items-center gap-1.5">' +
              '<span class="px-2.5 py-0.5 rounded-full border text-[11px] font-bold mono-font ' + badgeClass + '">' + escapeHtml(item.modalityLabel) + '</span>' +
              '<span class="px-2 py-0.5 rounded-full bg-white border border-slate-300 text-slate-700 text-[11px] font-bold mono-font">' + escapeHtml(item.categoryLabel) + '</span>' +
            '</div>' +
            '<span class="text-[11px] text-slate-500 mono-font">' + escapeHtml(item.id) + ' &middot; ' + escapeHtml(item.meta) + '</span>' +
          '</div>' +

          '<div class="text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200/80 rounded-lg px-2.5 py-1 inline-block mono-font">' +
            escapeHtml(item.pairedTag) +
          '</div>' +

          audioBlock +

          '<div class="p-3.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 leading-relaxed">' +
            '<span class="text-[11px] font-bold uppercase text-slate-500 mono-font block mb-1">Verbatim Corpus Line:</span>' +
            '&ldquo;' + escapeHtml(item.original) + '&rdquo;' +
          '</div>' +

          '<div class="space-y-2">' +
            '<div class="text-xs font-bold text-slate-700">Spot the real slip:</div>' +
            choicesHtml +
          '</div>' +

          verdictHtml +
        '</div>' +

        '<div class="space-y-2.5 pt-2 border-t border-slate-200/80">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<button type="button" data-reveal-id="' + item.id + '" aria-expanded="' + (st.revealed ? 'true' : 'false') + '" class="px-3.5 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-emerald-700 text-slate-800 text-xs font-bold transition cursor-pointer">' +
              (st.revealed ? 'Hide Cambridge Model' : 'Reveal Cambridge Model') +
            '</button>' +
            '<span class="text-[11px] mono-font text-slate-500">' + (st.solved ? 'Diagnosed' : 'Awaiting diagnosis') + '</span>' +
          '</div>' +

          '<div class="reveal-box ' + (st.revealed ? 'open' : '') + ' bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs text-emerald-950 space-y-2">' +
            '<div class="leading-relaxed"><strong class="mono-font text-emerald-900">Red-Pen Repair:</strong> ' + item.diffHtml + '</div>' +
            '<div class="bg-slate-900 text-amber-200 rounded-lg px-3 py-2 mono-font text-[11px] leading-relaxed"><strong class="text-white">Blueprint:</strong> ' + escapeHtml(item.blueprint) + '</div>' +
          '</div>' +

          '<details class="editorial-details bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700">' +
            '<summary class="font-bold text-slate-800 flex items-center justify-between gap-2">' +
              '<span>Examiner Rule &amp; Cross-Modality Note (' + escapeHtml(item.id) + ')</span>' +
              '<span class="mono-font text-[11px] text-amber-800"><span class="details-chevron">&#9660;</span> Read</span>' +
            '</summary>' +
            '<div class="mt-2 pt-2 border-t border-slate-100 leading-relaxed space-y-1.5">' +
              '<p>' + escapeHtml(item.explanation) + '</p>' +
              '<p class="mono-font text-[11px] text-slate-600"><strong>Rule Formula:</strong> ' + escapeHtml(item.blueprint) + '</p>' +
            '</div>' +
          '</details>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function handleSelect(itemId, choiceIdx) {
    const item = CROSS_MODALITY_CLINIC_ITEMS.find(function (x) { return x.id === itemId; });
    if (!item) return;
    if (!telemetrySent) {
      telemetrySent = true;
      window.trackFunnelEvent?.('research_tool_used', {
        tool: 'cross_modality_clinic_8',
        article: 'cross-modality-c1-slips'
      });
    }
    const prev = state[itemId] || { attempted: false, solved: false, firstTryCorrect: false, selected: null, revealed: false };
    const isRight = choiceIdx === item.correctIndex;
    if (!prev.attempted) {
      prev.attempted = true;
      prev.firstTryCorrect = isRight;
    }
    prev.selected = choiceIdx;
    if (isRight) {
      prev.solved = true;
      prev.revealed = true;
    }
    state[itemId] = prev;
    playMicroClick(isRight);
    updateScoreboard();
    renderClinic();
  }

  function handleReveal(itemId) {
    const prev = state[itemId] || { attempted: false, solved: false, firstTryCorrect: false, selected: null, revealed: false };
    prev.revealed = !prev.revealed;
    state[itemId] = prev;
    renderClinic();
  }

  function setFilter(mode) {
    activeFilter = mode;
    document.querySelectorAll('.s08-mode-pill').forEach(function (btn) {
      const active = btn.getAttribute('data-s08-filter') === mode;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.className = active
        ? 's08-mode-pill px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold transition cursor-pointer'
        : 's08-mode-pill px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold transition cursor-pointer';
    });
    renderClinic();
  }

  function toggleSound() {
    soundOn = !soundOn;
    const btn = document.getElementById('s08-sound-btn');
    if (btn) {
      btn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      btn.textContent = soundOn ? 'Click Sound: ON' : 'Click Sound: OFF';
      btn.className = soundOn
        ? 'px-3 py-2 rounded-xl bg-amber-700 text-white text-xs font-bold mono-font transition cursor-pointer'
        : 'px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold mono-font transition cursor-pointer';
    }
    if (soundOn) playMicroClick(true);
  }

  function resetClinic() {
    Object.keys(state).forEach(function (k) { delete state[k]; });
    updateScoreboard();
    renderClinic();
  }

  async function verifyCorpusSync() {
    const syncEl = document.getElementById('s08-corpus-sync');
    if (!syncEl || typeof window.fetch !== 'function' || window.location.protocol === 'file:') return;
    try {
      const res = await fetch('assets/data/red-pen-corpus.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const data = await res.json();
      const s = data && data.summary;
      const paired = data && data.spoken_vs_written_november_summary && data.spoken_vs_written_november_summary.cross_modality_paired_learners;
      if (!s || !paired) return;
      syncEl.textContent =
        'Live-verified against assets/data/red-pen-corpus.json (v' + data.schema_version + ': ' +
        s.total_sentences + ' wr / ' + s.november_2026_spoken_slips + ' sp / ' + paired.length + ' paired learners)';
    } catch (e) {}
  }

  window.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('s08-clinic-grid');
    if (grid) {
      grid.addEventListener('click', function (ev) {
        const choiceBtn = ev.target.closest('button[data-item-id]');
        if (choiceBtn) {
          handleSelect(choiceBtn.getAttribute('data-item-id'), Number(choiceBtn.getAttribute('data-choice-idx')));
          return;
        }
        const revealBtn = ev.target.closest('button[data-reveal-id]');
        if (revealBtn) {
          handleReveal(revealBtn.getAttribute('data-reveal-id'));
        }
      });
    }

    document.querySelectorAll('.s08-mode-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setFilter(btn.getAttribute('data-s08-filter') || 'all');
      });
    });

    const soundBtn = document.getElementById('s08-sound-btn');
    if (soundBtn) soundBtn.addEventListener('click', toggleSound);

    const resetBtn = document.getElementById('s08-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetClinic);

    renderClinic();
    updateScoreboard();
    verifyCorpusSync();
  });
})();
