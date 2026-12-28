/* ==========================================================================
   The Spoken Repair Desk (GarethEnglish.com)
   Audio-First C1 Speaking Slip Detector powered by Study 07 Spoken Corpus
   Zero dependencies, zero em-dashes, Web Audio SFX, Invoker Commands copy.
   ========================================================================== */
(function () {
  'use strict';

  const DAILY_CLOCK_SECONDS = 90;
  const SFX_STORAGE_KEY = 'gm_srd_sfx_muted_v1';
  const BEST_STORAGE_KEY = 'gm_spokenrepair_best_v1';
  const STUDY_DAYS_KEY = 'gm_study_days_v1';
  const SHARE_DAILY_URL = 'https://garethenglish.com/spoken-repair-desk.html?daily=1';

  const CATEGORIES = [
    { id: 'all', label: 'All 18 Clips' },
    { id: 'part3_fluency', label: 'Part 3 Self-Repair & Fluency' },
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
      rule: 'Indirect and embedded questions use statement word order (Subject + Verb) with no auxiliary "do" inversion.',
      repairBadge: 'Drop Auxiliary "do"',
      spokenSelfCorrection: "I've always wondered, sorry, how computers work.",
      formalWritten: 'How computers operate has long remained a subject of curiosity.',
      modalityNote: 'Natural British speech keeps contractions ("I\'ve") and fixes embedded word order on the fly; formal writing drops contractions and tightens the subject.'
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
      rule: 'Pair "because" with a full clause (Subject + Verb). Reserve "due to" for noun phrases or gerunds.',
      repairBadge: 'Clause Connector: "because"',
      spokenSelfCorrection: 'Many people struggle to focus, I mean, because more tools are competing for their attention.',
      formalWritten: 'Many people struggle to focus due to the growing number of tools competing for their attention.',
      modalityNote: 'In live speech, swapping "due to" for "because" is the cleanest repair; in formal writing, you can keep "due to" by reshaping the clause into a noun phrase.'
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
      rule: 'Use the passive gerund ("hates being interrupted") when the subject receives the action rather than causing it.',
      repairBadge: 'Passive Gerund: "being + -ed"',
      spokenSelfCorrection: "My daughter hates, sorry, being interrupted when she's studying.",
      formalWritten: 'Frequent interruptions during study periods can significantly hinder concentration.',
      modalityNote: 'Spoken self-repair inserts "being" right before the past participle; formal prose often shifts to a concise noun subject ("Frequent interruptions").'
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
      rule: 'An unfinished duration extending up to the present ("for 10 years") requires Present Perfect, not Past Simple.',
      repairBadge: 'Duration Aspect: Present Perfect',
      spokenSelfCorrection: "I haven't seen her for ten years now.",
      formalWritten: 'We have not met for over a decade.',
      modalityNote: 'British speech pairs contracted "haven\'t seen" with "for ten years"; formal written prose avoids contractions and replaces "see" with "meet" or "have contact".'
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
      rule: 'In Present Perfect, negate the auxiliary "have" directly ("haven\'t / hasn\'t + past participle"), never "don\'t have + past participle".',
      repairBadge: 'Direct Auxiliary Negation',
      spokenSelfCorrection: "They haven't found a genuine sense of purpose yet.",
      formalWritten: 'They have yet to establish a clear sense of purpose.',
      modalityNote: 'Natural British speech negates "have" directly ("haven\'t found"); formal academic prose often replaces "have not ... yet" with "have yet to + verb".'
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
      rule: 'Present Perfect Continuous requires the auxiliary "been" between "have" and the -ing verb ("I\'ve been working").',
      repairBadge: 'Restore Auxiliary "been"',
      spokenSelfCorrection: "Recently, I've been working and cleaning flat out.",
      formalWritten: 'In recent weeks, I have been balancing work commitments with household tasks.',
      modalityNote: 'Fast spoken rhythm often swallows unstressed "been"; formal writing spells out both auxiliaries ("have been") and widens the lexical framing.'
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
      rule: '"Explain" cannot take a personal direct object without "to": always use "explain something to someone".',
      repairBadge: 'Valency: "explain X to Y"',
      spokenSelfCorrection: 'He tried to explain the situation to me before the meeting started.',
      formalWritten: 'He attempted to clarify the situation for me prior to the meeting.',
      modalityNote: 'Both spoken and written British English require "explain + thing + to + person"; formal writing can also pivot to "clarify + thing + for + person".'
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
      rule: 'Always pair the verb "reflect" with "on" (or "upon"), never "about".',
      repairBadge: 'Dependent Preposition: "on"',
      spokenSelfCorrection: 'I reflected on our conversation over the weekend.',
      formalWritten: 'Having reflected on our discussion over the weekend, I revised my position.',
      modalityNote: 'Speech repairs the preposition from "about" to "on" immediately; C1 written prose often wraps the same collocation into a participle clause ("Having reflected on...").'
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
      rule: '"Information" is strictly uncountable (no -s), and "media" is already plural (never "medias").',
      repairBadge: 'Uncountable & Plural Control',
      spokenSelfCorrection: 'We get useful information from the media.',
      formalWritten: 'News outlets provide the public with reliable information.',
      modalityNote: 'Speech drops the stray "-s" endings on "information" and "media"; formal prose replaces casual "get" with a sharper verb like "provide" or "obtain".'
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
      rule: 'Use "many" with plural countable nouns ("meetings"); reserve "much" for uncountable nouns.',
      repairBadge: 'Countable Quantifier: "many"',
      spokenSelfCorrection: "I don't have many meetings this week.",
      formalWritten: 'Only a limited number of meetings are scheduled this week.',
      modalityNote: 'Everyday British speech uses "don\'t have many" with plural nouns; formal reports often use "a limited number of" or "few" with passive scheduling verbs.'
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
      rule: 'Near-twin pronunciation confusion: "bravery" (courage) vs "brevity" (shortness of speech).',
      repairBadge: 'Near-Twin Pair: bravery vs brevity',
      spokenSelfCorrection: 'It took real bravery to speak up in front of management.',
      formalWritten: 'Challenging senior management directly requires considerable courage.',
      modalityNote: 'Live speech confuses look-alike sounds ("brevity" vs "bravery"); formal writing replaces "speak up" with "challenge" and pairs it with "courage" or "resolve".'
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
      rule: 'Use the past-participle adjective "exaggerated" for a resulting overdone quality, not active "-ing" ("exaggerating").',
      repairBadge: 'Participle Form: "-ed" vs "-ing"',
      spokenSelfCorrection: 'The building had a slightly exaggerated look and feel.',
      formalWritten: "The building's exterior appeared somewhat overstated in scale.",
      modalityNote: 'Spoken British English hedges gently ("slightly exaggerated") while fixing "-ing" to "-ed"; formal architectural prose uses crisp adjectives like "overstated".'
    },
    {
      id: 'P3-01',
      clipNum: 13,
      audio: null,
      category: 'part3_fluency',
      l1Family: 'Part 3 Clinic',
      original: 'Public libraries have became, wait no, essential community hubs for people working remotely.',
      corrected: 'Public libraries have become, or rather have evolved into, essential community hubs for people working remotely.',
      slipPhrase: 'have became, wait no,',
      targetTokens: [2, 3, 4, 5],
      repairs: [
        { text: 'have become, or rather have evolved into,', correct: true },
        { text: 'have became, I mean they are now', correct: false },
        { text: 'became, sorry my grammar, into', correct: false }
      ],
      rule: 'When a wrong past participle ("have became") slips out live, repair it smoothly in flight with "have become, or rather..." instead of stalling or apologising for grammar.',
      repairBadge: 'Mid-Sentence Self-Repair',
      spokenSelfCorrection: 'Public libraries have become, or rather have evolved into, essential community hubs for people working remotely.',
      formalWritten: 'Public libraries have evolved from book repositories into vital community workspaces for remote workers.',
      modalityNote: 'Examiners treat calm in-flight self-correction ("or rather...") as high monitoring control; stopping to apologise draws unwanted attention to the slip.'
    },
    {
      id: 'P3-02',
      clipNum: 14,
      audio: null,
      category: 'part3_fluency',
      l1Family: 'Part 3 Clinic',
      original: 'Nowadays everybody always prefers buying groceries online instead of visiting local markets.',
      corrected: 'Nowadays many urban shoppers tend to prefer buying groceries online instead of visiting local markets.',
      slipPhrase: 'everybody always prefers',
      targetTokens: [1, 2, 3],
      repairs: [
        { text: 'many urban shoppers tend to prefer', correct: true },
        { text: 'all citizens strictly prefer', correct: false },
        { text: 'definitely everyone is preferring', correct: false }
      ],
      rule: 'Sweeping absolutes ("everybody always") weaken IELTS Part 3 answers. Narrow the group ("many urban shoppers") and soften the generalisation with "tend to".',
      repairBadge: 'Hedge Sweeping Claim',
      spokenSelfCorrection: 'Nowadays, well, many urban shoppers tend to prefer buying groceries online instead of visiting local markets.',
      formalWritten: 'A growing proportion of urban consumers now favour online grocery delivery over traditional local markets.',
      modalityNote: 'Natural British speech hedges with "tend to" and a concrete subgroup; formal writing shifts to measured noun phrases ("a growing proportion of").'
    },
    {
      id: 'P3-03',
      clipNum: 15,
      audio: null,
      category: 'part3_fluency',
      l1Family: 'Part 3 Clinic',
      original: 'Working from home definitely ruins informal mentoring for newly hired staff.',
      corrected: 'Working from home can gradually weaken informal mentoring for newly hired staff.',
      slipPhrase: 'definitely ruins',
      targetTokens: [3, 4],
      repairs: [
        { text: 'can gradually weaken', correct: true },
        { text: 'totally destroys every bit of', correct: false },
        { text: 'must completely ruin', correct: false }
      ],
      rule: 'Swap dogmatic certainty ("definitely ruins") for a calibrated modal plus verb ("can gradually weaken") to signal balanced C1 evaluation.',
      repairBadge: 'Calibrated Modal Hedge',
      spokenSelfCorrection: 'Working from home can gradually weaken, or at least complicate, informal mentoring for newly hired staff.',
      formalWritten: 'Remote working arrangements may inadvertently diminish informal mentoring opportunities for recent recruits.',
      modalityNote: 'In live Part 3 discussion, "can gradually weaken" sounds measured and credible; formal essays pair cautious modals ("may") with crisp verbs ("diminish").'
    },
    {
      id: 'P3-04',
      clipNum: 16,
      audio: null,
      category: 'part3_fluency',
      l1Family: 'Part 3 Clinic',
      original: 'Having a very good thing like free museums in city centres helps young families.',
      corrected: 'Having a genuine civic asset like free museums in city centres helps young families.',
      slipPhrase: 'a very good thing',
      targetTokens: [1, 2, 3, 4],
      repairs: [
        { text: 'a genuine civic asset', correct: true },
        { text: 'a super nice positive thing', correct: false },
        { text: 'a paramount ubiquitous benefit', correct: false }
      ],
      rule: 'Replace flat filler phrases ("a very good thing") with one exact, grounded C1 noun phrase ("a genuine civic asset") instead of empty intensifiers or memorised word lists.',
      repairBadge: 'Upgrade "very good thing"',
      spokenSelfCorrection: 'Having a genuine civic asset like free museums in city centres really helps young families.',
      formalWritten: 'Free admission to urban museums represents a valuable civic amenity for low-income families.',
      modalityNote: 'Spoken British English swaps "very good thing" for concrete everyday collocations ("a genuine civic asset") rather than stiff thesaurus strings.'
    },
    {
      id: 'P3-05',
      clipNum: 17,
      audio: null,
      category: 'part3_fluency',
      l1Family: 'Part 3 Clinic',
      original: 'Short-term tourism rentals can be a very bad thing for long-term local tenants.',
      corrected: 'Short-term tourism rentals can place real strain on long-term local tenants.',
      slipPhrase: 'be a very bad thing for',
      targetTokens: [4, 5, 6, 7, 8, 9],
      repairs: [
        { text: 'place real strain on', correct: true },
        { text: 'be a really terrible thing for', correct: false },
        { text: 'make very bad problems to', correct: false }
      ],
      rule: 'Instead of leaning on "be a very bad thing for", use a natural verb-noun collocation ("place real strain on") that names the exact impact cleanly.',
      repairBadge: 'Collocation over "very bad thing"',
      spokenSelfCorrection: 'Short-term tourism rentals can place real strain on long-term local tenants.',
      formalWritten: 'The rapid expansion of short-term holiday lets places considerable financial strain on long-term residents.',
      modalityNote: 'Replacing weak "be + very bad thing" with a live verb collocation ("place real strain on") lifts lexical precision without sounding scripted.'
    },
    {
      id: 'P3-06',
      clipNum: 18,
      audio: null,
      category: 'part3_fluency',
      l1Family: 'Part 3 Clinic',
      original: 'Funding youth sports reduces health bills later, anyway, I forgot my word, it pays off over time.',
      corrected: 'Funding youth sports reduces health bills later, or to put it another way, it pays off over time.',
      slipPhrase: 'anyway, I forgot my word,',
      targetTokens: [7, 8, 9, 10, 11],
      repairs: [
        { text: 'or to put it another way,', correct: true },
        { text: 'basically like you know,', correct: false },
        { text: 'in a nutshell whatever,', correct: false }
      ],
      rule: 'When an exact term slips your mind mid-answer, pivot straight into a clean paraphrase with a natural discourse marker ("or to put it another way,") rather than announcing a memory lapse.',
      repairBadge: 'Discourse-Marker Recovery',
      spokenSelfCorrection: 'Funding youth sports reduces health bills later, or to put it another way, it pays off over time.',
      formalWritten: 'Early investment in youth sport lowers long-term healthcare expenditure, yielding measurable fiscal returns.',
      modalityNote: 'Skilled speakers reframe smoothly using "or to put it another way" and "what I mean is"; formal prose condenses that spoken bridge into a participle clause.'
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

  function playBroadcastSwitch() {
    playStudioClick(680, 0.045, 0.055);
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
    const voicedCats = ['verb_clause', 'tense_aspect', 'prepositions', 'articles_count', 'lexical_pron'];
    for (let i = voicedCats.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = voicedCats[i];
      voicedCats[i] = voicedCats[j];
      voicedCats[j] = tmp;
    }
    const selectedCats = voicedCats.slice(0, 4).concat(['part3_fluency']);
    const chosen = selectedCats.map(function (cat) {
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
    streak: 0,
    bestStreak: 0,
    isRetryPass: false,
    lastMissedClips: [],
    currentShuffledRepairs: [],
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
     Personal Best Persistence & Plain-Text Study Notes Export
     ------------------------------------------------------------------------ */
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

  function isSelfTestUrl() {
    try {
      return /[?&]selftest=1\b/.test(window.location.search);
    } catch (_) {
      return false;
    }
  }

  function recordStudyDay(dateStr) {
    if (isSelfTestUrl()) return;
    const day = /^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || '')) ? String(dateStr) : getTodayKey();
    try {
      const raw = localStorage.getItem(STUDY_DAYS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(parsed)
        ? parsed.filter(function (item) { return typeof item === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item); })
        : [];
      if (list.indexOf(day) === -1) list.push(day);
      list.sort();
      localStorage.setItem(STUDY_DAYS_KEY, JSON.stringify(list.slice(-30)));
    } catch (_) {}
  }

  let srdToastTimer = null;
  function showCopyToast(message) {
    const toast = el('srd-copy-toast');
    if (!toast) return;
    clearTimeout(srdToastTimer);
    toast.textContent = String(message || 'Result copied!').split(String.fromCharCode(8212)).join(' - ');
    toast.classList.add('is-visible');
    srdToastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2300);
  }

  function buildShareResultText() {
    const total = state.results.length;
    const correctCount = state.results.filter(function (r) { return r.repairCorrect; }).length;
    const cleanFirst = state.results.filter(function (r) { return r.repairCorrect && r.firstTapClean; }).length;
    const precisionPct = total > 0 ? Math.round((cleanFirst / total) * 100) : 0;
    const squares = state.results.map(function (res) {
      return res.repairCorrect && res.firstTapClean ? '🟩' : (res.repairCorrect ? '🟨' : '🟥');
    });
    const rows = [];
    for (let i = 0; i < squares.length; i += 10) {
      rows.push(squares.slice(i, i + 10).join(''));
    }
    const modeTitle = state.isRetryPass
      ? 'Recovery Loop (' + state.dateKey + ')'
      : (state.mode === 'daily'
        ? 'Daily 5 Repair Sprint (' + state.dateKey + ')'
        : 'Full Clinic: ' + CATEGORY_MAP[state.category] + ' (' + state.dateKey + ')');
    const lines = [
      'The Spoken Repair Desk | ' + modeTitle,
      rows.length ? rows.join('\n') : '🟥',
      'Score: ' + correctCount + '/' + total + ' | First-Tap Precision: ' + precisionPct + '% | Clock: ' + (state.timerEnabled ? formatClock(state.secondsLeft) : 'Untimed'),
      SHARE_DAILY_URL
    ];
    return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
  }

  async function shareResultCard(buttonEl, statusEl) {
    const text = buildShareResultText();
    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = legacyCopyText(text);
      }
    } catch (_) {
      try {
        ok = legacyCopyText(text);
      } catch (_ignored) {
        ok = false;
      }
    }
    if (buttonEl) {
      clearTimeout(notesTimers.get(buttonEl));
      if (!buttonEl.dataset.origHtml) buttonEl.dataset.origHtml = buttonEl.innerHTML;
      buttonEl.classList.toggle('is-copied', ok);
      if (ok) buttonEl.textContent = '✓ Copied!';
    }
    if (statusEl) {
      statusEl.classList.toggle('is-error', !ok);
      statusEl.textContent = ok ? 'Result copied!' : 'Copy unavailable. Use the verdict box below.';
    }
    if (ok) {
      playSpotCue();
      showCopyToast('Result copied!');
      announce('Result copied!');
    }
    if (buttonEl) {
      notesTimers.set(buttonEl, setTimeout(function () {
        buttonEl.classList.remove('is-copied');
        if (buttonEl.dataset.origHtml) buttonEl.innerHTML = buttonEl.dataset.origHtml;
        if (statusEl && ok) statusEl.textContent = '';
      }, 2200));
    }
    return text;
  }

  function savePersonalBest(rec) {
    try {
      localStorage.setItem(BEST_STORAGE_KEY, JSON.stringify(rec));
    } catch (_) {}
  }

  function recordPersonalBest(correctCount, total, scorePct, bestStreak) {
    const prev = loadPersonalBest();
    const isMasteredNow = scorePct >= 85;
    let isNewBest = false;

    if (!prev) {
      isNewBest = correctCount > 0;
    } else if (
      scorePct > (prev.bestAccuracy || 0) ||
      (scorePct === (prev.bestAccuracy || 0) && correctCount > (prev.bestScore || 0)) ||
      bestStreak > (prev.bestStreak || 0)
    ) {
      isNewBest = correctCount > 0;
    }

    const beatScore = !prev || scorePct > (prev.bestAccuracy || 0) || (scorePct === (prev.bestAccuracy || 0) && correctCount >= (prev.bestScore || 0));
    const nextRec = {
      bestScore: beatScore ? correctCount : (prev ? prev.bestScore : correctCount),
      bestMax: beatScore ? total : (prev ? prev.bestMax : total),
      bestAccuracy: Math.max(scorePct, prev ? (prev.bestAccuracy || 0) : 0),
      bestStreak: Math.max(bestStreak, prev ? (prev.bestStreak || 0) : 0),
      mastered: Boolean(isMasteredNow || (prev && prev.mastered)),
      roundsCompleted: (prev ? (prev.roundsCompleted || 0) : 0) + 1,
      updatedAt: state.dateKey
    };
    savePersonalBest(nextRec);
    renderPersonalBestPill();
    return { record: nextRec, isNewBest: isNewBest, isMasteredNow: isMasteredNow };
  }

  function renderPersonalBestPill() {
    const pill = el('srd-best-pill');
    if (!pill) return;
    const rec = loadPersonalBest();
    if (!rec) {
      pill.classList.remove('is-mastered');
      pill.textContent = 'Best: None yet';
      return;
    }
    pill.classList.toggle('is-mastered', Boolean(rec.mastered));
    pill.textContent = 'Best: ' + rec.bestAccuracy + '% | Streak ' + (rec.bestStreak || 0) + (rec.mastered ? ' | Mastered' : '');
  }

  function legacyCopyText(text) {
    const previousFocus = document.activeElement;
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    try {
      return document.execCommand('copy');
    } finally {
      document.body.removeChild(ta);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  function buildStudyNotesText() {
    const total = state.results.length;
    const correctCount = state.results.filter(function (r) { return r.repairCorrect; }).length;
    const cleanFirst = state.results.filter(function (r) { return r.repairCorrect && r.firstTapClean; }).length;
    const scorePct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const precisionPct = total > 0 ? Math.round((cleanFirst / total) * 100) : 0;
    const rec = loadPersonalBest();

    const modeLabel = state.isRetryPass
      ? 'Recovery Loop (' + total + ' clips)'
      : (state.mode === 'daily' ? 'Daily 5 Repair Sprint (' + state.dateKey + ')' : 'Full Clinic (' + CATEGORY_MAP[state.category] + ')');

    const missed = state.results.filter(function (r) { return !r.repairCorrect || !r.firstTapClean; });
    const lines = [
      'GARETHENGLISH.COM | THE SPOKEN REPAIR DESK: STUDY NOTES',
      'Date: ' + state.dateKey + ' | Mode: ' + modeLabel,
      'Session Score: ' + correctCount + ' / ' + total + ' (' + scorePct + '%) | First-Tap Ear Precision: ' + precisionPct + '% | Best Streak: ' + state.bestStreak,
      rec
        ? 'Personal Best: ' + rec.bestAccuracy + '% (' + rec.bestScore + '/' + rec.bestMax + ') | Best Streak: ' + (rec.bestStreak || 0) + (rec.mastered ? ' | Press Standard Mastered' : '')
        : 'Personal Best: First recorded session',
      ''
    ];

    lines.push('MISSED / TRICKY SPOKEN CLIPS TO REVIEW (' + missed.length + '):');
    if (missed.length === 0) {
      lines.push('None. Every spoken slip was spotted and repaired cleanly.');
    } else {
      missed.forEach(function (res, idx) {
        const c = res.clip;
        lines.push((idx + 1) + '. Clip ' + c.id + ' [' + CATEGORY_MAP[c.category] + '] (' + (res.repairCorrect ? 'Slip spot retry' : 'Missed repair') + ')');
        lines.push('   Spoken Slip: ' + c.original);
        lines.push('   Faulty Phrase: ' + c.slipPhrase);
        lines.push('   Spoken Self-Correction: ' + (c.spokenSelfCorrection || c.corrected));
        lines.push('   Formal Written C1: ' + (c.formalWritten || c.corrected));
        lines.push('   Rule: ' + c.rule);
      });
    }

    lines.push('');
    lines.push('TARGET C1 SPOKEN & WRITTEN REPAIRS (' + total + '):');
    state.results.forEach(function (res, idx) {
      const c = res.clip;
      lines.push((idx + 1) + '. [' + (c.repairBadge || CATEGORY_MAP[c.category]) + '] ' + (c.spokenSelfCorrection || c.corrected));
      lines.push('   Formal Written C1: ' + (c.formalWritten || c.corrected));
    });

    lines.push('');
    lines.push('Practice desk: https://garethenglish.com/spoken-repair-desk.html');
    return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
  }

  function updateMidNotesBar() {
    const bar = el('srd-mid-notes-bar');
    const lbl = el('srd-mid-notes-label');
    const pre = el('srd-study-notes-pre');
    const count = state.results.length;
    if (bar) bar.hidden = count === 0;
    if (lbl) lbl.textContent = 'Study notes ready (' + count + (count === 1 ? ' clip repaired)' : ' clips repaired)');
    if (pre && count > 0) pre.textContent = buildStudyNotesText();
  }

  const notesTimers = new WeakMap();
  async function copyStudyNotes(buttonEl, statusEl) {
    if (state.results.length === 0) return;
    const text = buildStudyNotesText();
    const pre = el('srd-study-notes-pre');
    if (pre) pre.textContent = text;

    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = legacyCopyText(text);
      }
    } catch (_) {
      try {
        ok = legacyCopyText(text);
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
      playSpotCue();
      announce('Study notes copied to clipboard.');
    } else {
      const details = el('srd-notes-details');
      if (details) details.open = true;
      if (pre) pre.focus();
      announce('Clipboard blocked. Study notes preview opened below.');
    }

    if (buttonEl) {
      notesTimers.set(buttonEl, setTimeout(function () {
        buttonEl.classList.remove('is-copied');
        if (statusEl && ok) statusEl.textContent = '';
      }, 2400));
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
    const deck = el('srd-audio-deck');
    const playBtn = el('srd-play-btn');
    const playLabel = el('srd-play-label');
    const speedBtn = el('srd-speed-btn');
    const replayBtn = el('srd-replay-clip-btn');
    const deckLabel = el('srd-deck-label');
    const fill = el('srd-progress-fill');
    const tc = el('srd-timecode');
    const countEl = el('srd-play-count');

    state.listensOnCurrent = 0;
    if (fill) fill.style.width = '0%';
    setAudioPlayingUi(false);

    const hasAudio = Boolean(clip && clip.audio);
    if (deck) deck.classList.toggle('is-transcript-only', !hasAudio);
    if (playBtn) playBtn.disabled = !hasAudio;
    if (speedBtn) speedBtn.disabled = !hasAudio;
    if (replayBtn) replayBtn.hidden = !hasAudio;

    if (hasAudio) {
      if (countEl) countEl.textContent = 'Listens: 0';
      if (tc) tc.textContent = '0:00 / 0:00';
      if (deckLabel) deckLabel.textContent = 'Studio Feed Ready';
      if (playLabel) playLabel.textContent = 'Play Clip';
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
        audio.preload = 'none';
        audio.dataset.audioSrc = clip.audio;
        audio.dataset.loadedSrc = '';
        audio.playbackRate = state.playbackRate;
      }
    } else {
      if (countEl) countEl.textContent = 'Read-Aloud Drill';
      if (tc) tc.textContent = 'Part 3 Script';
      if (deckLabel) deckLabel.textContent = 'Part 3 Live Transcript Mode (Read Aloud)';
      if (playLabel) playLabel.textContent = 'Read Aloud';
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
        delete audio.dataset.audioSrc;
        audio.dataset.loadedSrc = '';
      }
    }
  }

  function toggleAudioPlayback(forceRestart) {
    const clip = state.roundClips[state.currentIndex];
    const audio = el('srd-audio-el');
    if (!audio || !clip || !clip.audio) return;

    if (state.timerEnabled && !state.timerRunning && !state.timerExpired) {
      startTimer();
    }

    const targetSrc = audio.dataset.audioSrc || clip.audio;
    const needsLoad = !audio.getAttribute('src') || audio.dataset.loadedSrc !== targetSrc;
    if (needsLoad) {
      audio.src = targetSrc;
      audio.dataset.loadedSrc = targetSrc;
      audio.playbackRate = state.playbackRate;
      audio.play().catch(function () {});
      return;
    }

    if (forceRestart) {
      if (audio.readyState > 0) audio.currentTime = 0;
      audio.playbackRate = state.playbackRate;
      audio.play().catch(function () {});
      return;
    }

    if (audio.paused || audio.ended) {
      if (audio.ended && audio.readyState > 0) audio.currentTime = 0;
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
    state.streak = 0;
    state.bestStreak = 0;
    state.isRetryPass = false;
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
    renderPersonalBestPill();
    renderTimerUi();
    updateMidNotesBar();
    renderCurrentClip();
    announce(mode === 'daily'
      ? 'Daily 5 Repair Sprint ready: 5 clips seeded for ' + state.dateKey + ' on a 90-second studio clock.'
      : 'Full Clinic Mode ready: ' + state.roundClips.length + ' clips loaded.');
  }

  function startRetryMissedRound() {
    if (!state.lastMissedClips || state.lastMissedClips.length === 0) return;
    stopTimer();
    state.isRetryPass = true;
    state.roundClips = state.lastMissedClips.slice();
    state.currentIndex = 0;
    state.results = [];
    state.streak = 0;
    state.bestStreak = 0;
    state.timerEnabled = false;
    state.timerExpired = false;

    const arena = el('srd-arena-section');
    const verdict = el('srd-verdict-section');
    if (arena) arena.hidden = false;
    if (verdict) verdict.hidden = true;

    renderPersonalBestPill();
    renderTimerUi();
    updateMidNotesBar();
    renderCurrentClip();
    if (arena) {
      arena.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
    announce('Recovery loop loaded with ' + state.roundClips.length + ' missed spoken ' + (state.roundClips.length === 1 ? 'repair' : 'repairs') + '.');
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

  function renderStudioMeter() {
    const meter = el('srd-desk-meter');
    const slug = el('srd-meter-slug');
    const track = el('srd-meter-track');
    const fill = el('srd-meter-fill');
    const count = el('srd-meter-count');
    const streakPill = el('srd-streak-pill');
    const total = state.roundClips.length || 1;
    const done = state.results.length;
    const pct = Math.round((done / total) * 100);

    if (meter) meter.classList.toggle('is-recovery', Boolean(state.isRetryPass));
    if (slug) {
      const text = state.isRetryPass
        ? 'Recovery Loop \u00B7 ' + total + ' Missed ' + (total === 1 ? 'Repair' : 'Repairs')
        : (state.mode === 'daily' ? 'Studio Desk \u00B7 Daily 5 Sprint' : 'Studio Desk \u00B7 ' + CATEGORY_MAP[state.category]);
      slug.innerHTML = '<span class="srd-meter-dot" aria-hidden="true"></span><span>' + escapeHtml(text) + '</span>';
    }
    if (track) {
      track.setAttribute('aria-valuemax', String(total));
      track.setAttribute('aria-valuenow', String(done));
    }
    if (fill) fill.style.width = pct + '%';
    if (count) count.textContent = done + ' / ' + total + ' repaired';
    if (streakPill) {
      streakPill.classList.toggle('is-hot', state.streak >= 2);
      streakPill.textContent = state.bestStreak >= 2 && state.bestStreak > state.streak
        ? 'Streak: ' + state.streak + ' (Best ' + state.bestStreak + ')'
        : 'Streak: ' + state.streak;
    }
  }

  function renderPips() {
    renderStudioMeter();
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
      stepEl.textContent = (state.isRetryPass ? 'Recovery ' : 'Clip ') + (state.currentIndex + 1) + ' of ' + state.roundClips.length;
    }

    const pills = el('srd-meta-pills');
    if (pills) {
      pills.innerHTML =
        '<span class="srd-meta-pill">' + CATEGORY_MAP[clip.category] + '</span>' +
        '<span class="srd-meta-pill is-navy">Corpus ' + clip.id + '</span>';
    }

    renderPips();
    loadCurrentAudio(clip);

    /* Collapse transcript by default on voiced clips; unfold on read-aloud Part 3 transcripts */
    const hasAudio = Boolean(clip.audio);
    const revealBtn = el('srd-reveal-btn');
    const tokenPanel = el('srd-token-panel');
    const earNote = el('srd-ear-note');
    const spotStatus = el('srd-spot-status');

    state.transcriptOpen = !hasAudio;
    if (revealBtn) {
      revealBtn.setAttribute('aria-expanded', hasAudio ? 'false' : 'true');
      revealBtn.textContent = hasAudio ? 'Reveal Transcript' : 'Fold Transcript';
    }
    if (tokenPanel) tokenPanel.hidden = hasAudio;
    if (earNote) {
      earNote.textContent = hasAudio
        ? 'Listen first with the transcript folded, then open it to tap the exact slip word or phrase.'
        : 'Part 3 transcript unfolded: read the answer aloud, tap the weak phrase, and stamp the natural C1 self-repair.';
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
      const shuffled = shuffleRepairs(clip, state.mode === 'daily' ? state.dateKey : (state.isRetryPass ? 'retry' : 'clinic'));
      state.currentShuffledRepairs = shuffled;
      const labels = ['Stamp A', 'Stamp B', 'Stamp C'];
      shuffled.forEach(function (opt, idx) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'srd-stamp-card';
        card.setAttribute('data-correct', opt.correct ? '1' : '0');
        card.setAttribute('data-repair-idx', String(idx));
        card.innerHTML =
          '<span class="srd-stamp-head">' +
            '<span class="srd-stamp-key">' + labels[idx] + '</span>' +
            '<kbd class="srd-stamp-kbd" aria-hidden="true">' + (idx + 1) + '</kbd>' +
          '</span>' +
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
    playBroadcastSwitch();
  }

  function renderSlipHighlight(clip) {
    const words = clip.original.split(' ');
    return words.map(function (w, idx) {
      if (clip.targetTokens.indexOf(idx) !== -1) {
        return '<del class="srd-slip-strike">' + escapeHtml(w) + '</del>';
      }
      return escapeHtml(w);
    }).join(' ');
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
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      playStampSuccess();
    } else {
      state.streak = 0;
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
    updateMidNotesBar();

    const fb = el('srd-feedback-panel');
    if (fb) {
      fb.hidden = false;
      fb.className = 'srd-feedback-panel ' + (repairCorrect ? 'is-success' : 'is-review');
      const stampText = repairCorrect
        ? (earOnlyCatch ? 'ON AIR \u00B7 EAR-ONLY REPAIR' : 'ON AIR \u00B7 CLEAN C1 REPAIR')
        : 'TAPE HOLD \u00B7 REVIEW C1 FRAME';
      const headline = repairCorrect
        ? (earOnlyCatch ? 'Spot-On Ear Catch (Zero Transcript Needed)' : 'Clean C1 Repair Stamped')
        : 'Close: Check the Natural Spoken & Written Frames';
      fb.innerHTML =
        '<div class="srd-feedback-head-row">' +
          '<span class="srd-verdict-stamp is-animating' + (repairCorrect ? '' : ' is-review') + '">' + stampText + '</span>' +
          '<div class="srd-repair-badge-row">' +
            '<span class="srd-repair-badge">' + escapeHtml(clip.repairBadge || CATEGORY_MAP[clip.category]) + '</span>' +
            (earOnlyCatch ? '<span class="srd-repair-badge is-ear">Zero Transcript</span>' : '') +
          '</div>' +
        '</div>' +
        '<h3 class="srd-feedback-title">' + headline + '</h3>' +
        '<div class="srd-contrast-grid">' +
          '<div class="srd-contrast-card is-slip">' +
            '<span class="srd-contrast-pill">Live Spoken Slip (' + escapeHtml(clip.id) + ')</span>' +
            '<p class="srd-contrast-text">' + renderSlipHighlight(clip) + '</p>' +
          '</div>' +
          '<div class="srd-contrast-card is-spoken">' +
            '<span class="srd-contrast-pill">Spoken Self-Correction</span>' +
            '<p class="srd-contrast-text"><strong>' + escapeHtml(clip.spokenSelfCorrection || clip.corrected) + '</strong></p>' +
          '</div>' +
          '<div class="srd-contrast-card is-written">' +
            '<span class="srd-contrast-pill">Formal Written Prose</span>' +
            '<p class="srd-contrast-text">' + escapeHtml(clip.formalWritten || clip.corrected) + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="srd-rule-note"><strong>Belfast Desk Note:</strong> ' + escapeHtml(clip.rule) + '</p>' +
        (clip.modalityNote
          ? '<p class="srd-modality-note"><strong>Spoken vs Written Shift:</strong> ' + escapeHtml(clip.modalityNote) + '</p>'
          : '');
    }

    const nextBtn = el('srd-next-btn');
    if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.textContent = state.currentIndex + 1 === state.roundClips.length
        ? 'View Desk Verdict (Enter)'
        : 'Next Clip (Enter) \u2192';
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
      el('srd-verdict-kicker').textContent = state.isRetryPass
        ? 'Recovery Loop Verdict (' + total + ' Missed ' + (total === 1 ? 'Repair' : 'Repairs') + ')'
        : (state.mode === 'daily'
          ? 'Daily 5 Repair Sprint (' + state.dateKey + ')'
          : 'Full Clinic Verdict (' + CATEGORY_MAP[state.category] + ')');
    }

    /* Replay Missed Repairs loop state */
    const missedRepairs = state.results.filter(function (r) { return !r.repairCorrect; }).map(function (r) { return r.clip; });
    const shakySpots = state.results.filter(function (r) { return r.repairCorrect && !r.firstTapClean; }).map(function (r) { return r.clip; });
    state.lastMissedClips = missedRepairs.length > 0 ? missedRepairs : shakySpots;

    const retryMissedBtn = el('srd-retry-missed-btn');
    const cleanSweepPill = el('srd-clean-sweep-pill');
    if (retryMissedBtn) {
      if (missedRepairs.length > 0) {
        retryMissedBtn.hidden = false;
        retryMissedBtn.textContent = 'Replay Missed Repairs (' + missedRepairs.length + ')';
      } else if (shakySpots.length > 0) {
        retryMissedBtn.hidden = false;
        retryMissedBtn.textContent = 'Replay Slip-Spot Misses (' + shakySpots.length + ')';
      } else {
        retryMissedBtn.hidden = true;
      }
    }
    if (cleanSweepPill) {
      cleanSweepPill.hidden = state.lastMissedClips.length > 0;
      cleanSweepPill.textContent = state.isRetryPass
        ? 'Recovery Cleared: All Repairs Clean'
        : 'Broadcast Clean Sweep: 0 Missed';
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
          '<div style="font-size:0.88rem;color:#065f46;"><strong>Spoken Self-Repair:</strong> ' + escapeHtml(res.clip.spokenSelfCorrection || res.clip.corrected) + '</div>' +
          '<div style="font-size:0.86rem;color:#151614;"><strong>Formal Written C1:</strong> ' + escapeHtml(res.clip.formalWritten || res.clip.corrected) + '</div>' +
          '<div style="font-size:0.82rem;color:#334155;">' + escapeHtml(res.clip.rule) + '</div>';
        ledgerWrap.appendChild(item);
      });
    }

    /* Shareable verdict text */
    const shareText = buildShareResultText();

    const copyPre = el('srd-verdict-copy-text');
    if (copyPre) copyPre.textContent = shareText;

    if (total > 0) {
      recordStudyDay(state.dateKey);
    }

    const scorePct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const bestOutcome = recordPersonalBest(correctCount, total, scorePct, state.bestStreak);
    const badgesEl = el('srd-verdict-badges');
    if (badgesEl) {
      const badges = [];
      if (bestOutcome.isNewBest) {
        badges.push('<span class="srd-mastery-badge is-new-best">New Personal Best!</span>');
      }
      if (bestOutcome.isMasteredNow) {
        badges.push('<span class="srd-mastery-badge is-mastered">Press Standard Mastered</span>');
      }
      if (bestOutcome.record) {
        badges.push('<span class="srd-mastery-badge is-record">Best: ' + bestOutcome.record.bestAccuracy + '% &middot; Streak ' + (bestOutcome.record.bestStreak || 0) + '</span>');
      }
      badgesEl.innerHTML = badges.join('');
      badgesEl.hidden = badges.length === 0;
    }

    const notesPre = el('srd-study-notes-pre');
    if (notesPre) notesPre.textContent = buildStudyNotesText();

    trackEvent('srd_round_complete', {
      mode: state.isRetryPass ? 'retry_missed' : state.mode,
      score: correctCount,
      total: total,
      precision_pct: precisionPct
    });

    try {
      if (window.CandidateDossier && typeof window.CandidateDossier.recordGameCompletion === 'function') {
        window.CandidateDossier.recordGameCompletion({
          gameName: 'The Spoken Repair Desk',
          score: correctCount,
          total: total,
          pct: total > 0 ? Math.round((correctCount / total) * 100) : 0,
          category: 'prosody_cadence'
        });
      }
    } catch (_) {}

    verdict.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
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
        const verdictEl = el('srd-verdict-section');
        if (state.mode === 'daily' && !state.isRetryPass && verdictEl && verdictEl.hidden) return;
        playSpotCue();
        startRound('daily', 'all');
      });
    }

    const modeClinic = el('srd-mode-clinic');
    if (modeClinic) {
      modeClinic.addEventListener('click', function () {
        const verdictEl = el('srd-verdict-section');
        if (state.mode === 'clinic' && !state.isRetryPass && verdictEl && verdictEl.hidden) return;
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
    function toggleSfxMute() {
      sfxMuted = !sfxMuted;
      try {
        localStorage.setItem(SFX_STORAGE_KEY, sfxMuted ? '1' : '0');
      } catch (_) {}
      renderSfxToggle();
      if (!sfxMuted) playSpotCue();
      announce(sfxMuted ? 'Studio sound effects muted.' : 'Studio sound effects on.');
    }
    if (sfxBtn) {
      sfxBtn.addEventListener('click', toggleSfxMute);
    }

    const retryMissedBtn = el('srd-retry-missed-btn');
    if (retryMissedBtn) {
      retryMissedBtn.addEventListener('click', startRetryMissedRound);
    }

    const copyNotesBtn = el('srd-copy-notes-btn');
    if (copyNotesBtn) {
      copyNotesBtn.addEventListener('click', function () {
        copyStudyNotes(copyNotesBtn, el('srd-notes-status'));
      });
    }

    const shareResultBtn = el('srd-share-result-btn');
    if (shareResultBtn) {
      shareResultBtn.addEventListener('click', function () {
        shareResultCard(shareResultBtn, el('srd-share-status'));
      });
    }

    const midCopyNotesBtn = el('srd-mid-copy-notes-btn');
    if (midCopyNotesBtn) {
      midCopyNotesBtn.addEventListener('click', function () {
        copyStudyNotes(midCopyNotesBtn, el('srd-mid-notes-status'));
      });
    }

    /* Keyboard play: 1-4 stamp repair, Enter/N/ArrowRight next, M mute SFX, P audio, T transcript */
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) {
        return;
      }

      const key = e.key;
      if (key === 'm' || key === 'M') {
        e.preventDefault();
        toggleSfxMute();
        return;
      }

      const arena = el('srd-arena-section');
      if (!arena || arena.hidden) return;

      if ((key === 'n' || key === 'N' || key === 'ArrowRight') && state.repaired) {
        e.preventDefault();
        advanceClip();
        return;
      }

      if (key === 'p' || key === 'P') {
        e.preventDefault();
        toggleAudioPlayback(false);
        return;
      }

      if (key === 't' || key === 'T') {
        e.preventDefault();
        toggleTranscript();
        return;
      }

      if (!state.repaired && /^[1-4]$/.test(key)) {
        const idx = Number(key) - 1;
        const opt = state.currentShuffledRepairs[idx];
        const card = el('srd-repair-grid')
          ? el('srd-repair-grid').querySelector('button.srd-stamp-card[data-repair-idx="' + idx + '"]')
          : null;
        if (opt && card && !card.disabled) {
          e.preventDefault();
          handleRepairStamp(card, opt);
        }
        return;
      }

      if (key === 'Enter' && state.repaired) {
        const isOtherInteractive = Boolean(
          target && target.closest &&
          target.closest('button, a, summary, [tabindex="0"]') &&
          !target.closest('#srd-next-btn')
        );
        if (!isOtherInteractive) {
          e.preventDefault();
          advanceClip();
        }
      }
    });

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
        playBroadcastSwitch();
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
          e.stopPropagation();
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
    buildDailySet: buildDailySet,
    buildStudyNotesText: buildStudyNotesText,
    buildShareResultText: buildShareResultText,
    recordStudyDay: recordStudyDay,
    loadPersonalBest: loadPersonalBest
  };

  document.addEventListener('DOMContentLoaded', function () {
    initInvokerCopy();
    renderSfxToggle();
    wireEvents();
    let initialMode = 'daily';
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('selftest') !== '1') {
        if (params.get('daily') === '1') {
          initialMode = 'daily';
        } else if ((params.get('mode') || '').toLowerCase() === 'clinic') {
          initialMode = 'clinic';
          state.timerEnabled = false;
        }
      }
    } catch (_) {}
    startRound(initialMode, 'all');
  });
})();
