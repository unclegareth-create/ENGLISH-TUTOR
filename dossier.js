/**
 * GarethEnglish.com: Unified Candidate Dossier & Ebbinghaus Mistake Vault
 * Zero-dependency vanilla ES6+ runtime (window.CandidateDossier)
 * Backed by localStorage ('gm_candidate_dossier_v1')
 */
(function () {
  'use strict';

  if (window.CandidateDossier) return;

  const STORAGE_KEY = 'gm_candidate_dossier_v1';
  const SUMMARY_KEY = 'gm_active_dossier_summary';
  const STUDY_DAYS_KEY = 'gm_study_days_v1';
  const DAY_MS = 86400000;
  const HABIT_MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const HABIT_WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const HABIT_WEEKDAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const HABIT_COMPANION_KEYS = [
    'gc_personal_records_v1',
    'gm_red_pen_state_v1',
    'gm_subtext_state_v1',
    'gm_connected_speech_state_v1',
    'gm_part4_workbench_v1'
  ];

  const CATEGORIES = {
    inversion: {
      id: 'inversion',
      code: 'INV',
      label: 'Negative & Conditional Inversion',
      shortLabel: 'Inversion',
      axis: 0,
      defaultAttempts: 0,
      defaultCorrect: 0
    },
    cleft_clauses: {
      id: 'cleft_clauses',
      code: 'CLF',
      label: 'Cleft & Pseudo-Cleft Structures',
      shortLabel: 'Clefts & Syntax',
      axis: 1,
      defaultAttempts: 0,
      defaultCorrect: 0
    },
    nominalisation: {
      id: 'nominalisation',
      code: 'NOM',
      label: 'Nominalisation & Clause Density',
      shortLabel: 'Nominalisation',
      axis: 2,
      defaultAttempts: 0,
      defaultCorrect: 0
    },
    register_shift: {
      id: 'register_shift',
      code: 'REG',
      label: 'Academic & Executive Register Control',
      shortLabel: 'Register Control',
      axis: 2,
      defaultAttempts: 0,
      defaultCorrect: 0
    },
    phrasal_verbs: {
      id: 'phrasal_verbs',
      code: 'PHR',
      label: 'C1/C2 Phrasal Verbs & Collocations',
      shortLabel: 'Phrasal & Collocations',
      axis: 3,
      defaultAttempts: 0,
      defaultCorrect: 0
    },
    word_formation: {
      id: 'word_formation',
      code: 'WRD',
      label: 'Morphology & Affixation',
      shortLabel: 'Word Formation',
      axis: 3,
      defaultAttempts: 0,
      defaultCorrect: 0
    },
    prosody_cadence: {
      id: 'prosody_cadence',
      code: 'PRO',
      label: 'Spoken Prosody & Reformulation',
      shortLabel: 'Prosody & Cadence',
      axis: 1,
      defaultAttempts: 0,
      defaultCorrect: 0
    }
  };

  const RADAR_AXES = [
    { label: 'Inversion', short: 'Inversion', cats: ['inversion'] },
    { label: 'Clefts & Syntax', short: 'Clefts & Syntax', cats: ['cleft_clauses', 'prosody_cadence'] },
    { label: 'Nominalisation & Register', short: 'Nom. & Register', cats: ['nominalisation', 'register_shift'] },
    { label: 'Phrasal & Lexical Precision', short: 'Lexical Precision', cats: ['phrasal_verbs', 'word_formation'] }
  ];

  function getStarterMistakes() {
    const pastDue = Date.now() - 3600000;
    return [
      {
        id: 'starter-inv-1',
        starter: true,
        source: 'Cambridge C1/C2 Diagnostic Vault',
        category: 'inversion',
        prompt: 'The auditor only realised the scale of the discrepancy when the final ledger was unsealed.',
        frame: 'Not until the final ledger was unsealed ________________________ the scale of the discrepancy.',
        keyword: 'REALISE',
        targetAnswer: 'did the auditor realise',
        acceptedAnswers: ['did the auditor realise', 'did the auditor realize'],
        userAttempt: 'the auditor realised',
        explanation: 'When "Not until + time clause" opens a sentence, you invert the main clause, never the subordinate clause! Keep "was unsealed" in standard order and invert the main verb with the auxiliary: "did the auditor realise".',
        intervalMs: DAY_MS,
        nextReview: pastDue,
        repetitions: 0
      },
      {
        id: 'starter-clf-2',
        starter: true,
        source: 'Cambridge C1/C2 Diagnostic Vault',
        category: 'cleft_clauses',
        prompt: 'The committee was troubled less by the cost of the proposal than by its lack of transparency.',
        frame: 'What troubled the committee ________________________ the cost of the proposal as its lack of transparency.',
        keyword: 'MUCH',
        targetAnswer: 'was not so much',
        acceptedAnswers: ['was not so much', 'wasn\'t so much'],
        userAttempt: 'was less much',
        explanation: 'Examiners mark forty scripts before lunch; a clean Wh-cleft paired with the correlative pivot "not so much X as Y" wakes them right up. Anchor the cleft subject with singular "was", followed by "not so much".',
        intervalMs: DAY_MS,
        nextReview: pastDue,
        repetitions: 0
      },
      {
        id: 'starter-reg-3',
        starter: true,
        source: 'Cambridge C1/C2 Diagnostic Vault',
        category: 'register_shift',
        prompt: 'People widely believe that the manuscript was forged in the late nineteenth century.',
        frame: 'The manuscript is ________________________ forged in the late nineteenth century.',
        keyword: 'BELIEVED',
        targetAnswer: 'widely believed to have been',
        acceptedAnswers: ['widely believed to have been'],
        userAttempt: 'believed widely that it was',
        explanation: 'To shift from informal active rumour into impersonal academic register across time, pair the passive reporting verb ("is widely believed") with the perfect passive infinitive ("to have been forged").',
        intervalMs: DAY_MS,
        nextReview: pastDue,
        repetitions: 0
      }
    ];
  }

  function createDefaultState() {
    const skills = {};
    Object.keys(CATEGORIES).forEach((key) => {
      skills[key] = {
        attempts: 0,
        correct: 0,
        lastUpdated: null
      };
    });
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      gamesCompleted: 0,
      drillsCompleted: 0,
      savedEmail: '',
      skills: skills,
      mistakeVault: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      const mergedSkills = { ...def.skills };
      if (parsed && parsed.skills) {
        Object.keys(CATEGORIES).forEach((k) => {
          const rawSkill = parsed.skills[k];
          if (rawSkill && typeof rawSkill.attempts === 'number' && rawSkill.lastUpdated) {
            const att = Math.max(0, rawSkill.attempts);
            mergedSkills[k] = {
              attempts: att,
              correct: Math.max(0, Math.min(att, rawSkill.correct || 0)),
              lastUpdated: rawSkill.lastUpdated || null
            };
          } else {
            mergedSkills[k] = {
              attempts: 0,
              correct: 0,
              lastUpdated: null
            };
          }
        });
      }
      const gamesCompleted = Number(parsed && parsed.gamesCompleted) || 0;
      const drillsCompleted = Number(parsed && parsed.drillsCompleted) || 0;
      const anySkillUpdated = Object.keys(mergedSkills).some((k) => Boolean(mergedSkills[k] && mergedSkills[k].lastUpdated));
      if (gamesCompleted === 0 && drillsCompleted === 0 && !anySkillUpdated) {
        Object.keys(mergedSkills).forEach((k) => {
          mergedSkills[k] = { attempts: 0, correct: 0, lastUpdated: null };
        });
      }
      const vault = Array.isArray(parsed && parsed.mistakeVault)
        ? parsed.mistakeVault.filter((m) => m && m.starter !== true)
        : [];
      return {
        ...def,
        ...parsed,
        gamesCompleted,
        drillsCompleted,
        skills: mergedSkills,
        mistakeVault: vault
      };
    } catch (_) {
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const summary = getSummary();
      localStorage.setItem(SUMMARY_KEY, JSON.stringify(summary));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function sanitizeRelativeHref(raw) {
    const s = String(raw || '').trim();
    if (!s) return 'lab.html';
    if (/^[a-z0-9][a-z0-9/_-]*\.html(?:#[a-z0-9_-]+)?$/i.test(s) && !s.includes('..')) {
      return s;
    }
    return 'lab.html';
  }

  function resolveSiteHref(relPath) {
    const clean = sanitizeRelativeHref(relPath);
    try {
      const p = String(window.location.pathname || '');
      if (/\/lessons\//i.test(p)) {
        if (/^lessons\//i.test(clean)) return clean.slice(8);
        return '../' + clean;
      }
      if (/\/s\/[^/]+\//i.test(p)) {
        return '../../' + clean;
      }
    } catch (_) {}
    return clean;
  }

  function safeParseJson(raw) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function safeNum(val) {
    const n = Number(val);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function formatInt(val) {
    const n = Math.round(Number(val) || 0);
    return n.toLocaleString('en-GB');
  }

  function countTruthyMap(obj) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return 0;
    let count = 0;
    Object.keys(obj).forEach((k) => {
      if (obj[k]) count += 1;
    });
    return count;
  }

  const MDASH_ENTITY_RE = /&m[d]ash;|&#8212;/gi;

  function cleanDisplayText(str, maxLen) {
    return String(str || '')
      .replace(/\u2014/g, ':')
      .replace(MDASH_ENTITY_RE, ':')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLen || 140);
  }

  function readCompanionDailyStreak(stateKey) {
    if (!stateKey) return 0;
    try {
      const parsed = safeParseJson(localStorage.getItem(stateKey));
      return parsed && typeof parsed === 'object' ? safeNum(parsed.dailyStreak) : 0;
    } catch (_) {
      return 0;
    }
  }

  function readCompanionArrayCount(stateKey, propName) {
    if (!stateKey || !propName) return 0;
    try {
      const parsed = safeParseJson(localStorage.getItem(stateKey));
      return parsed && typeof parsed === 'object' && Array.isArray(parsed[propName]) ? parsed[propName].length : 0;
    } catch (_) {
      return 0;
    }
  }

  const GOTHIC_CANON_TOTAL_UNITS = 16;
  const GOTHIC_CANON_UNIT_ALIASES = {
    dracula_unit1: 'dracula-unit1-carpathian-threshold',
    dracula_unit2: 'dracula-unit2-counts-hospitality',
    dracula_unit3: 'dracula-unit3-log-of-the-demeter',
    frankenstein_unit1: 'frankenstein-unit1-spark-of-being',
    frankenstein_unit2: 'frankenstein-unit2-sea-of-ice',
    frankenstein_unit3: 'frankenstein-unit3-creatures-apologia',
    jekyll_unit1: 'jekyll-unit1-soho-threshold',
    jekyll_unit2: 'jekyll-unit2-lanyons-narrative',
    jekyll_unit3: 'jekyll-unit3-full-statement',
    baskerville_unit1: 'baskerville-unit1-curse-of-the-moors',
    baskerville_unit2: 'baskerville-unit2-grimpen-mire',
    baskerville_unit3: 'baskerville-unit3-moorland-vigil',
    alice_unit1: 'alice-unit13-down-the-rabbit-hole',
    alice_unit2: 'alice-unit14-mad-tea-party',
    alice_unit3: 'alice-unit15-queens-trial',
    poe_unit13: 'poe-unit13-tell-tale-heart'
  };

  function normalizeGothicUnitSlug(raw) {
    const clean = String(raw || '')
      .trim()
      .split(/[?#]/)[0]
      .split('/')
      .pop()
      .replace(/\.html$/i, '')
      .toLowerCase();
    if (!clean) return '';
    if (/^(version|totalunits|total|count|completedcount|completedslugs|updatedat|lastupdated|bestsolved|completed|timestamp|schema|units|items|_)/i.test(clean)) {
      return '';
    }
    return GOTHIC_CANON_UNIT_ALIASES[clean] || clean;
  }

  function collectGothicSlugs(parsed, slugSet) {
    if (!parsed) return;
    const consumeArray = (arr) => {
      arr.forEach((entry) => {
        if (typeof entry === 'string') {
          const slug = normalizeGothicUnitSlug(entry);
          if (slug) slugSet.add(slug);
        } else if (entry && typeof entry === 'object' && entry.completed !== false) {
          const candidate = entry.slug || entry.unitId || entry.id || entry.unit || entry.href;
          const slug = normalizeGothicUnitSlug(candidate);
          if (slug) slugSet.add(slug);
        }
      });
    };
    const consumeMap = (obj) => {
      Object.keys(obj).forEach((k) => {
        const v = obj[k];
        if (v === true || (typeof v === 'number' && v > 0)) {
          const slug = normalizeGothicUnitSlug(k);
          if (slug) slugSet.add(slug);
        } else if (v && typeof v === 'object' && !Array.isArray(v) && v.completed !== false) {
          const slug = normalizeGothicUnitSlug(v.slug || v.unitId || k);
          if (slug) slugSet.add(slug);
        }
      });
    };

    if (Array.isArray(parsed)) {
      consumeArray(parsed);
      return;
    }
    if (typeof parsed !== 'object') return;

    let handledStructured = false;
    ['completedSlugs', 'completedUnits', 'completed', 'items'].forEach((prop) => {
      if (Array.isArray(parsed[prop])) {
        consumeArray(parsed[prop]);
        handledStructured = true;
      }
    });
    if (parsed.units && typeof parsed.units === 'object') {
      if (Array.isArray(parsed.units)) consumeArray(parsed.units);
      else consumeMap(parsed.units);
      handledStructured = true;
    }
    if (!handledStructured) {
      consumeMap(parsed);
    }
  }

  function scanGothicCanonEntry() {
    let unitsParsed = null;
    let progressParsed = null;
    try {
      unitsParsed = safeParseJson(localStorage.getItem('gm_gothic_units_v1'));
    } catch (_) {}
    try {
      progressParsed = safeParseJson(localStorage.getItem('gm_gothic_canon_progress_v1'));
    } catch (_) {}

    if (!unitsParsed && !progressParsed) return null;

    const slugSet = new Set();
    collectGothicSlugs(unitsParsed, slugSet);
    collectGothicSlugs(progressParsed, slugSet);

    const unitsHint = (unitsParsed && typeof unitsParsed === 'object' && !Array.isArray(unitsParsed))
      ? safeNum(unitsParsed.completedCount)
      : 0;
    const mirrorHint = (progressParsed && typeof progressParsed === 'object' && !Array.isArray(progressParsed))
      ? Math.max(safeNum(progressParsed.bestSolved), safeNum(progressParsed.completedCount))
      : 0;
    const explicitComplete = Boolean(
      (progressParsed && typeof progressParsed === 'object' && progressParsed.completed === true) ||
      (unitsParsed && typeof unitsParsed === 'object' && !Array.isArray(unitsParsed) && unitsParsed.completed === true)
    );

    let count = Math.max(slugSet.size, unitsHint, mirrorHint);
    if (explicitComplete && count === 0) count = GOTHIC_CANON_TOTAL_UNITS;
    count = Math.min(GOTHIC_CANON_TOTAL_UNITS, Math.floor(count));
    if (count <= 0) return null;

    const mastered = count >= GOTHIC_CANON_TOTAL_UNITS;
    const pct = Math.round((count / GOTHIC_CANON_TOTAL_UNITS) * 100);
    return {
      id: 'gm_gothic_units_v1',
      title: `Gothic Canon \u00B7 ${count} / ${GOTHIC_CANON_TOTAL_UNITS} units`,
      href: 'dark-academia-index.html',
      metric: mastered
        ? 'All 16 Dark Academia C1/C2 units complete'
        : `Dark Academia C1/C2 Course \u00B7 ${pct}% complete`,
      shortBadge: `${count}/${GOTHIC_CANON_TOTAL_UNITS} units`,
      mastered
    };
  }

  function prettifySlug(rawSlug) {
    return String(rawSlug || '')
      .replace(/^gm_/i, '')
      .replace(/_(best|progress)_v1$/i, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\b([a-z])/g, (m) => m.toUpperCase())
      .slice(0, 64) || 'Study Desk';
  }

  const CAMBRIDGE_MODULE_META = {
    'business-english-meetings': { title: 'Business English for Meetings', href: 'business-english-meetings.html' },
    'c1-open-cloze-part2': { title: 'Part 2 Open Cloze Studio', href: 'c1-open-cloze-part2.html' },
    'cpe-inversion': { title: 'Mastering Negative Inversion', href: 'cpe-inversion.html' },
    'cpe-lexical-precision-part1': { title: 'CPE Part 1: Lexical Precision', href: 'cpe-lexical-precision-part1.html' },
    'cpe-part4-top-10-patterns': { title: 'CPE Part 4 Top 10 Patterns', href: 'cpe-part4-top-10-patterns.html' },
    'cpe-psychometrics-passives': { title: 'Psychometric Testing & Passives', href: 'cpe-psychometrics-passives.html' },
    'cpe-reading-gapped-text': { title: 'CPE Part 6: Gapped Text Cohesion', href: 'cpe-reading-gapped-text.html' },
    'cpe-writing-part1-synthesis': { title: 'CPE Writing Part 1 Synthesis', href: 'cpe-writing-part1-synthesis.html' },
    'cpe-writing-part2-genres': { title: 'CPE Part 2: Four-Genre Studio', href: 'cpe-writing-part2-genres.html' },
    'key-word-transformations': { title: 'Key Word Transformations Studio', href: 'key-word-transformations.html' },
    'word-formation': { title: 'Part 3 Word Formation Workbench', href: 'word-formation.html' }
  };

  const KNOWN_DESK_REGISTRY = [
    {
      key: 'gm_redpen_best_v1',
      title: 'Red-Pen Speedrun',
      href: 'red-pen-speedrun.html',
      parse: (d) => {
        const score = safeNum(d.bestScore);
        const prec = safeNum(d.bestPrecision);
        const sweeps = safeNum(d.cleanSweeps);
        const streak = safeNum(d.bestStreak);
        const dailyStreak = Math.max(safeNum(d.dailyStreak), readCompanionDailyStreak('gm_red_pen_state_v1'));
        if (!score && !prec && !sweeps && !streak && !dailyStreak) return null;
        const scoreLabel = score ? (score <= 90 ? `${formatInt(score)}/90 spans` : `${formatInt(score)} spans`) : '';
        const parts = [];
        if (scoreLabel) parts.push(scoreLabel);
        if (prec) parts.push(`${Math.round(prec)}% accuracy`);
        if (sweeps) parts.push(`${sweeps} clean ${sweeps === 1 ? 'sweep' : 'sweeps'}`);
        else if (streak && !prec) parts.push(`${streak} streak`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: scoreLabel || `${Math.round(prec)}%`,
          mastered: sweeps >= 1 || prec >= 90 || score >= 75 || dailyStreak >= 3
        };
      }
    },
    {
      key: 'gm_subtext_best_v1',
      title: 'Between the Lines: Subtext',
      href: 'between-the-lines.html',
      parse: (d) => {
        const acc = safeNum(d.bestAccuracy);
        const dec = safeNum(d.exchangesDecoded);
        const streak = safeNum(d.bestStreak);
        const dailyStreak = Math.max(safeNum(d.dailyStreak), readCompanionDailyStreak('gm_subtext_state_v1'));
        if (!acc && !dec && !streak && !dailyStreak) return null;
        const decLabel = dec ? `${dec <= 36 ? `${dec}/36` : dec} decoded` : '';
        const parts = [];
        if (acc) parts.push(`${Math.round(acc)}% accuracy`);
        if (decLabel) parts.push(decLabel);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        if (!parts.length && streak) parts.push(`${streak} streak`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: acc ? `${Math.round(acc)}%` : decLabel,
          mastered: acc >= 90 || dec >= 30 || dailyStreak >= 3
        };
      }
    },
    {
      key: 'gm_speech_best_v1',
      title: 'Connected Speech & Rhythm Lab',
      href: 'connected-speech-lab.html',
      parse: (d) => {
        const acc = safeNum(d.bestAccuracy) || safeNum(d.bestRunAvg);
        const acts = Array.isArray(d.completedActs) ? d.completedActs.length : 0;
        const clips = readCompanionArrayCount('gm_connected_speech_state_v1', 'completedIds');
        const streak = safeNum(d.bestStreak);
        const dailyStreak = Math.max(safeNum(d.dailyStreak), readCompanionDailyStreak('gm_connected_speech_state_v1'));
        if (!acc && !acts && !clips && !streak && !dailyStreak) return null;
        const parts = [];
        if (acc) parts.push(`${Math.round(acc)}% accuracy`);
        if (acts) parts.push(`${Math.min(6, acts)}/6 acts`);
        if (clips) parts.push(`${Math.min(36, clips)}/36 clips`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        if (!parts.length && streak) parts.push(`${streak} streak`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: acc ? `${Math.round(acc)}%` : (acts ? `${Math.min(6, acts)}/6 acts` : `${Math.min(36, clips)}/36 clips`),
          mastered: acts >= 6 || clips >= 30 || acc >= 90 || dailyStreak >= 3
        };
      }
    },
    {
      key: 'gm_boardroom_best_v1',
      title: 'The Boardroom Pitch',
      href: 'boardroom.html',
      parse: (d) => {
        const rep = safeNum(d.bestRep);
        const streak = safeNum(d.bestStreak);
        const dailyRep = safeNum(d.dailyBestRep) || safeNum(d.dailyTodayRep);
        const dailyScore = safeNum(d.dailyBestScore);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!rep && !streak && !dailyRep && !dailyScore && !dailyStreak) return null;
        const streakLabel = streak ? (streak <= 30 ? `${streak}/30 streak` : `${streak} streak`) : '';
        const parts = [];
        if (rep) parts.push(`${Math.round(rep)}% rep`);
        if (dailyRep) parts.push(`Daily Briefing: ${Math.round(dailyRep)}%`);
        else if (dailyScore) parts.push(`Daily Briefing: ${dailyScore}/5`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        if (streakLabel && parts.length < 4) parts.push(streakLabel);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: rep ? `${Math.round(rep)}% rep` : (dailyRep ? `Daily ${Math.round(dailyRep)}%` : streakLabel),
          mastered: rep >= 85 || streak >= 24 || dailyRep >= 85 || dailyStreak >= 3
        };
      }
    },
    {
      key: 'gm_reactor_best_v1',
      title: 'Phrasal Verb Reactor',
      href: 'reactor.html',
      parse: (d) => {
        const score = safeNum(d.bestScore);
        const streak = safeNum(d.bestStreak);
        const od = safeNum(d.bestOverdriveStreak);
        const dailyBest = safeNum(d.dailyBestScore) || safeNum(d.dailyTodayBest);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!score && !streak && !od && !dailyBest && !dailyStreak) return null;
        const verbLabel = score ? (score <= 60 ? `${formatInt(score)}/60 verbs` : `${formatInt(score)} verbs`) : '';
        const parts = [];
        if (verbLabel) parts.push(verbLabel);
        if (od) parts.push(`Endless Overdrive: ${od}`);
        if (dailyBest) parts.push(`Daily Best: ${formatInt(dailyBest)}/10`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        if (streak && parts.length < 4) parts.push(`${streak} streak`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: od ? `Overdrive ${od}` : (verbLabel || (dailyBest ? `Daily ${formatInt(dailyBest)}/10` : `${streak} streak`)),
          mastered: score >= 48 || streak >= 15 || od >= 15 || dailyStreak >= 3
        };
      }
    },
    {
      key: 'gm_factory_best_v1',
      title: 'Word Factory',
      href: 'factory.html',
      parse: (d) => {
        const forged = safeNum(d.bestForged);
        const endless = safeNum(d.bestEndlessForged);
        const streak = safeNum(d.bestStreak);
        const dailyForged = safeNum(d.dailyBestForged) || safeNum(d.dailyTodayBest);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!forged && !endless && !streak && !dailyForged && !dailyStreak) return null;
        const forgedLabel = forged ? (forged <= 66 ? `${forged}/66 forged` : `${forged} forged`) : '';
        const parts = [];
        if (forgedLabel) parts.push(forgedLabel);
        if (endless) parts.push(`Endless Shift: ${endless}`);
        if (dailyForged) parts.push(`Daily Shift: ${dailyForged}/10`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        if (streak && parts.length < 4) parts.push(`${streak} streak`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: endless ? `Endless ${endless}` : (forgedLabel || (dailyForged ? `Daily ${dailyForged}/10` : `${streak} streak`)),
          mastered: forged >= 53 || endless >= 20 || dailyForged >= 10 || dailyStreak >= 3
        };
      }
    },
    {
      key: 'gm_hacker_best_v1',
      title: 'Syntax Hacker (Part 4)',
      href: 'hacker.html',
      parse: (d) => {
        const rate = safeNum(d.bestBreachRate);
        const streak = safeNum(d.bestStreak);
        if (!rate && !streak) return null;
        const parts = [];
        if (rate) parts.push(`${Math.round(rate)}% breach rate`);
        if (streak) parts.push(`${streak} streak`);
        return {
          metric: parts.join(' · '),
          shortBadge: rate ? `${Math.round(rate)}%` : `${streak} streak`,
          mastered: rate >= 90
        };
      }
    },
    {
      key: 'gm_aetheric_best_v1',
      title: 'Article Arena: A / The / Zero',
      href: 'aetheric-lens-articles.html',
      parse: (d) => {
        const total = safeNum(d.bestTotal);
        const max = safeNum(d.totalChecks) || 24;
        const score = safeNum(d.bestScore);
        const streak = safeNum(d.bestStreak);
        if (!total && !score && !streak) return null;
        return {
          metric: total ? `${total}/${max} checks · ${formatInt(score)} pts` : `${formatInt(score)} pts`,
          shortBadge: total ? `${total}/${max}` : `${formatInt(score)} pts`,
          mastered: total >= max
        };
      }
    },
    {
      key: 'gm_orrery_best_v1',
      title: '3D Grammar Courtyard',
      href: 'brass-orrery-memory-palace.html',
      parse: (d) => {
        const pct = safeNum(d.bestPct);
        const rings = safeNum(d.ringsCompleted);
        const totalRings = safeNum(d.totalRings) || 7;
        const solved = safeNum(d.bestSolved);
        if (!pct && !rings && !solved) return null;
        const parts = [];
        if (pct) parts.push(`${Math.round(pct)}%`);
        if (rings) parts.push(`${rings}/${totalRings} rings`);
        else if (solved) parts.push(`${solved} solved`);
        return {
          metric: parts.join(' · '),
          shortBadge: pct ? `${Math.round(pct)}%` : `${rings}/${totalRings} rings`,
          mastered: rings >= totalRings || pct >= 90
        };
      }
    },
    {
      key: 'gm_diagnostic_best_v1',
      title: '5-Minute Writing & Speaking Diagnostic',
      href: 'c1-ielts-diagnostic.html',
      parse: (d) => {
        const score = safeNum(d.bestScore);
        const ans = safeNum(d.bestAnswered);
        const runs = safeNum(d.runsCompleted);
        if (!score && !ans && !runs) return null;
        const track = typeof d.bestTrack === 'string' && d.bestTrack.trim() ? ` (${d.bestTrack.trim().toUpperCase().slice(0, 12)})` : '';
        return {
          metric: (ans ? `${score}/${ans}` : `${score} pts`) + track,
          shortBadge: ans ? `${score}/${ans}` : `${score} pts`,
          mastered: ans > 0 && score / ans >= 0.85
        };
      }
    },
    {
      key: 'gm_part4dec_best_v1',
      title: 'C1 Part 4 Deconstructor',
      href: 'c1-part4-deconstructor.html',
      parse: (d) => {
        const marks = safeNum(d.bestMarks);
        const full = safeNum(d.bestFull);
        if (!marks && !full) return null;
        return {
          metric: `${marks}/100 marks${full ? ` \u00B7 ${full}/50 full` : ''}`,
          shortBadge: `${marks}/100 marks`,
          mastered: marks >= 80 || full >= 40
        };
      }
    },
    {
      key: 'gm_c1report_best_v1',
      title: 'C1 Report vs Proposal Builder',
      href: 'c1-report-proposal-builder.html',
      parse: (d) => {
        const cls = safeNum(d.bestClassifier);
        const p4 = safeNum(d.bestPart4);
        const rad = safeNum(d.bestRadar);
        if (!cls && !p4 && !rad) return null;
        const parts = [];
        if (cls) parts.push(`Classifier ${cls}`);
        if (p4) parts.push(`Part 4 ${p4}`);
        if (rad) parts.push(`Radar ${rad}`);
        return {
          metric: parts.join(' · '),
          shortBadge: cls ? `${cls} classified` : `Part 4 ${p4 || rad}`,
          mastered: cls >= 8 && p4 >= 4
        };
      }
    },
    {
      key: 'gm_caeessay_best_v1',
      title: 'Timed C1 Essay Builder',
      href: 'cae-essay-builder-v2.html',
      parse: (d) => {
        const c1 = safeNum(d.bestC1);
        const words = safeNum(d.bestWords);
        const rubric = safeNum(d.bestRubric);
        const sweet = Boolean(d.sweetSpotHit);
        if (!c1 && !words && !sweet) return null;
        const parts = [];
        if (rubric) parts.push(`${rubric}/20 rubric`);
        if (c1) parts.push(`${c1} C1 devices`);
        if (sweet) parts.push('Sweet spot hit');
        return {
          metric: parts.join(' · '),
          shortBadge: rubric ? `${rubric}/20` : `${c1} C1 devices`,
          mastered: sweet && rubric >= 17
        };
      }
    },
    {
      key: 'gm_caespeak_best_v1',
      title: 'CAE Speaking Parts 2 & 3 Studio',
      href: 'cae-speaking-parts-2-3.html',
      parse: (d) => {
        const phrases = safeNum(d.bestPhrases);
        const drills = safeNum(d.bestDrills);
        const stages = safeNum(d.bestStages);
        const drawer = safeNum(d.bestDrawer);
        if (!phrases && !drills && !stages && !drawer) return null;
        const parts = [];
        if (phrases) parts.push(`${phrases} phrases`);
        if (drills) parts.push(`${drills} drills`);
        if (stages) parts.push(`${stages} stages`);
        return {
          metric: parts.join(' · ') || `${drawer} saved`,
          shortBadge: phrases ? `${phrases} phrases` : `${drills || stages} done`,
          mastered: stages >= 4 && phrases >= 10
        };
      }
    },
    {
      key: 'gm_cond_best_v1',
      title: 'The Field Briefing: Conditionals Studio',
      href: 'conditionals-studio.html',
      parse: (d) => {
        const solved = safeNum(d.bestSolved);
        const goal = safeNum(d.totalGoal) || 34;
        const pct = safeNum(d.bestPct);
        const c2 = safeNum(d.c2Best);
        if (!solved && !pct && !c2) return null;
        return {
          metric: `${solved}/${goal} solved${pct ? ` (${Math.round(pct)}%)` : ''}`,
          shortBadge: pct ? `${Math.round(pct)}%` : `${solved}/${goal}`,
          mastered: pct >= 85 || solved >= goal
        };
      }
    },
    {
      key: 'gm_cpespeak_best_v1',
      title: 'CPE Speaking Studio (Parts 1 to 3)',
      href: 'cpe-speaking-studio.html',
      parse: (d) => {
        const phrases = safeNum(d.bestPhrases);
        const sections = safeNum(d.bestSections);
        const drawer = safeNum(d.bestDrawer);
        if (!phrases && !drawer && sections <= 1) return null;
        return {
          metric: `${phrases} C2 phrases${sections > 1 ? ` · ${sections} sections` : ''}`,
          shortBadge: `${phrases} C2 phrases`,
          mastered: phrases >= 12
        };
      }
    },
    {
      key: 'gm_placenames_best_v1',
      title: 'Reading England by Its Names',
      href: 'english-place-names-c1-studio.html',
      parse: (d) => {
        const total = safeNum(d.bestTotal);
        const etym = safeNum(d.bestEtymology);
        if (!total && !etym) return null;
        return {
          metric: `${total}/34 marks${etym ? ` · ${etym} roots` : ''}`,
          shortBadge: `${total}/34 marks`,
          mastered: total >= 28
        };
      }
    },
    {
      key: 'gm_fossiltraps_best_v1',
      title: '32 Fossilised C1 & IELTS Traps',
      href: 'fossilised-c1-traps-drill.html',
      parse: (d) => {
        const total = safeNum(d.bestTotal);
        if (!total) return null;
        return {
          metric: `${total}/32 traps fixed`,
          shortBadge: `${total}/32 traps`,
          mastered: total >= 27
        };
      }
    },
    {
      key: 'gm_gaslight_best_v1',
      title: 'The Gaslight Inquisitor',
      href: 'gaslight-inquisitor.html',
      parse: (d) => {
        const proofs = safeNum(d.bestProofs);
        const streak = safeNum(d.bestStreak);
        const dailyHits = safeNum(d.dailyBestHits);
        const dailyTotal = safeNum(d.dailyBestTotal) || 3;
        const dailyDone = Boolean(d.dailyCompleted);
        const dailyStreak = safeNum(d.dailyStreak);
        const rank = cleanDisplayText(d.bestRank, 32);
        if (!proofs && !streak && !dailyHits && !dailyDone && !dailyStreak) return null;
        const parts = [];
        if (proofs) parts.push(`${proofs} proofs`);
        if (rank && (proofs || rank.toLowerCase() !== 'constable')) parts.push(rank);
        if (dailyDone || dailyHits) parts.push(`Daily Sprint: ${dailyHits}/${dailyTotal}`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        if (streak && parts.length < 4) parts.push(`${streak} streak`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: proofs ? `${proofs} proofs` : `Daily ${dailyHits}/${dailyTotal}`,
          mastered: proofs >= 24 || (dailyDone && dailyHits >= dailyTotal) || dailyStreak >= 3
        };
      }
    },
    {
      key: 'gm_crypt3d_best_v1',
      title: 'Grammar Crypt 3D',
      href: 'grammar-crypt-3d.html',
      parse: (d) => {
        const score = safeNum(d.bestScore);
        const rooms = safeNum(d.roomsCleared);
        const floor = safeNum(d.deepestFloor);
        const streak = safeNum(d.bestStreak);
        if (!score && !rooms && !streak) return null;
        return {
          metric: `${formatInt(score)} pts${floor ? ` · Floor ${floor}` : ''}`,
          shortBadge: score ? `${formatInt(score)} pts` : `Floor ${floor}`,
          mastered: rooms >= 10
        };
      }
    },
    {
      key: 'gm_proofsniper_best_v1',
      title: '2-Minute Proofread Clinic',
      href: 'ielts-2-minute-proofread-sniper.html',
      parse: (d) => {
        const pct = safeNum(d.bestPct);
        const clean = safeNum(d.bestClean);
        const cleared = Array.isArray(d.paragraphsCleared) ? d.paragraphsCleared.length : 0;
        if (!pct && !clean && !cleared) return null;
        const parts = [];
        if (pct) parts.push(`${Math.round(pct)}% accuracy`);
        if (cleared) parts.push(`${Math.min(3, cleared)}/3 paragraphs`);
        else if (clean) parts.push(`${clean}/25 clean`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: pct ? `${Math.round(pct)}%` : (cleared ? `${Math.min(3, cleared)}/3 para` : `${clean}/25 clean`),
          mastered: pct >= 90 || cleared >= 3
        };
      }
    },
    {
      key: 'gm_syntaxwb_best_v1',
      title: 'IELTS & C1 Syntax Workbench',
      href: 'ielts-c1-syntax-workbench.html',
      parse: (d) => {
        const solved = safeNum(d.bestSolved);
        const frames = safeNum(d.bestScanFrames);
        if (!solved && !frames) return null;
        const parts = [];
        if (solved) parts.push(`${solved} drills`);
        if (frames) parts.push(`${frames} C1 frames`);
        return {
          metric: parts.join(' · '),
          shortBadge: solved ? `${solved} drills` : `${frames} frames`,
          mastered: solved >= 12
        };
      }
    },
    {
      key: 'gm_task1verbs_best_v1',
      title: 'IELTS Task 1 Verbs & Passives',
      href: 'ielts-task1-academic-verbs-drill.html',
      parse: (d) => {
        const total = safeNum(d.bestTotal);
        if (!total) return null;
        return {
          metric: `${total} verbs & prepositions mastered`,
          shortBadge: `${total} mastered`,
          mastered: total >= 18
        };
      }
    },
    {
      key: 'gm_jsw_best_v1',
      title: 'Jet Set Willy: C1 Mansion',
      href: 'jsw-c1-mansion.html',
      parse: (d) => {
        const relics = safeNum(d.bestRelics);
        const acc = safeNum(d.bestAccuracyPct);
        const runs = safeNum(d.completedRuns);
        const daily = safeNum(d.dailyBestScore);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!relics && !acc && !runs && !daily && !dailyStreak) return null;
        const parts = [];
        if (acc) parts.push(`${Math.round(acc)}%`);
        if (relics) parts.push(`${relics} relics`);
        if (daily) parts.push(`Daily Best: ${formatInt(daily)} pts`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: acc ? `${Math.round(acc)}%` : (relics ? `${relics} relics` : `Daily ${formatInt(daily)}`),
          mastered: runs >= 1 || relics >= 12 || dailyStreak >= 3
        };
      }
    },
    {
      key: 'gm_operation_nobody_best_v1',
      title: 'Operation Nobody: Spy Mission',
      href: 'operation-nobody.html',
      parse: (d) => {
        const xpVal = safeNum(d.bestXp) || safeNum(d.xp);
        const cleared = safeNum(d.bestClearedCount) || (Array.isArray(d.cleared) ? d.cleared.length : 0);
        const badge = Boolean(d.badgeClaimed);
        if (!xpVal && !cleared && !badge) return null;
        return {
          metric: `${formatInt(xpVal)} XP · ${cleared}/9 stages`,
          shortBadge: `${cleared}/9 stages`,
          mastered: badge || cleared >= 8
        };
      }
    },
    {
      key: 'gm_prototype_zero_best_v1',
      title: 'Operation: Prototype Zero',
      href: 'prototype-zero.html',
      parse: (d) => {
        const xpVal = safeNum(d.bestXp) || safeNum(d.xp);
        const cleared = safeNum(d.bestClearedCount) || (Array.isArray(d.cleared) ? d.cleared.length : 0);
        const badge = Boolean(d.badgeClaimed);
        if (!xpVal && !cleared && !badge) return null;
        return {
          metric: `${formatInt(xpVal)} XP · ${cleared}/9 stages`,
          shortBadge: `${cleared}/9 stages`,
          mastered: badge || cleared >= 8
        };
      }
    },
    {
      key: 'gm_arcana_best_v1',
      title: 'The Rhetorical Arcana',
      href: 'rhetorical-arcana.html',
      parse: (d) => {
        const score = safeNum(d.bestScore);
        const streak = safeNum(d.bestStreak);
        const dailyHits = safeNum(d.dailyBestHits);
        const dailyTotal = safeNum(d.dailyBestTotal) || 3;
        const dailyScore = safeNum(d.dailyBestScore);
        const dailyDone = Boolean(d.dailyCompleted);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!score && !streak && !dailyHits && !dailyScore && !dailyDone && !dailyStreak) return null;
        const parts = [];
        if (score) parts.push(`${formatInt(score)} pts`);
        if (streak) parts.push(`${streak} streak`);
        if (dailyDone || dailyHits || dailyScore) {
          parts.push(`Daily Trial: ${dailyHits}/${dailyTotal}${dailyScore ? ` (${formatInt(dailyScore)} pts)` : ''}`);
        }
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: score ? `${formatInt(score)} pts` : `Daily ${dailyHits}/${dailyTotal}`,
          mastered: score >= 12 || (dailyDone && dailyHits >= dailyTotal) || dailyStreak >= 3
        };
      }
    },
    {
      key: 'gm_part2arc_best_v1',
      title: 'Speaking Part 2 & 3 Arc Studio',
      href: 'speaking-part2-arc-trainer.html',
      parse: (d) => {
        const audit = safeNum(d.bestAuditScore);
        const cards = Array.isArray(d.completedCardIds) ? d.completedCardIds.length : 0;
        const turns = safeNum(d.totalTurns);
        if (!audit && !cards && !turns) return null;
        const parts = [];
        if (audit) parts.push(`${Math.round(audit)}% audit`);
        if (cards) parts.push(`${cards} ${cards === 1 ? 'card' : 'cards'}`);
        else if (turns) parts.push(`${turns} turns`);
        return {
          metric: parts.join(' · '),
          shortBadge: audit ? `${Math.round(audit)}%` : `${cards || turns} done`,
          mastered: audit >= 85 || cards >= 4
        };
      }
    },
    {
      key: 'gm_world_atlas_best_v1',
      title: 'World Atlas Flight GE-08',
      href: 'world-atlas-travel.html',
      parse: (d) => {
        const miles = safeNum(d.bestMiles) || safeNum(d.miles);
        const stages = safeNum(d.bestStages) || (Array.isArray(d.stages) ? d.stages.length : 0);
        const sealed = Boolean(d.passportSealed);
        if (!miles && !stages && !sealed) return null;
        return {
          metric: `${formatInt(miles)} mi · ${stages}/8 stages`,
          shortBadge: `${stages}/8 stages`,
          mastered: sealed || stages >= 7
        };
      }
    },
    {
      key: 'gm_satirical_best_v1',
      title: 'The Satirical Arcade',
      href: 'lessons/satirical-arcade-c1-mastery.html',
      parse: (d) => {
        const ms = safeNum(d.bestMilestones);
        const maxMs = safeNum(d.maxMilestones) || 6;
        const p4 = safeNum(d.bestPart4);
        const maxP4 = safeNum(d.maxPart4) || 4;
        if (!ms && !p4) return null;
        return {
          metric: `${ms}/${maxMs} milestones · ${p4}/${maxP4} Part 4`,
          shortBadge: `${ms}/${maxMs} stages`,
          mastered: ms >= maxMs && p4 >= maxP4
        };
      }
    },
    {
      key: 'gm_abyssal_best_v1',
      title: 'Abyssal Bathysphere',
      href: 'abyssal-bathysphere.html',
      parse: (d) => {
        const score = safeNum(d.bestScore);
        const max = safeNum(d.maxScore) || 26;
        const depth = safeNum(d.deepestDepth);
        if (!score && !depth) return null;
        return {
          metric: `${score}/${max} pts${depth ? ` · ${formatInt(depth)}m` : ''}`,
          shortBadge: `${score}/${max} pts`,
          mastered: score >= Math.round(max * 0.85)
        };
      }
    },
    {
      key: 'gm_blueprint_best_v1',
      title: 'The Blueprint Vault',
      href: 'blueprint-vault.html',
      parse: (d) => {
        const score = safeNum(d.bestScore);
        const max = safeNum(d.maxScore) || 42;
        if (!score && !safeNum(d.bestSolved)) return null;
        return {
          metric: `${score}/${max} pts`,
          shortBadge: `${score}/${max} pts`,
          mastered: score >= Math.round(max * 0.85)
        };
      }
    },
    {
      key: 'gm_darjeeling_best_v1',
      title: 'Darjeeling Signal Box',
      href: 'darjeeling-signal-box.html',
      parse: (d) => {
        const score = safeNum(d.bestScore);
        const max = safeNum(d.maxScore) || 26;
        const acc = safeNum(d.bestAccuracy);
        if (!score && !safeNum(d.bestDrills)) return null;
        return {
          metric: `${score}/${max} pts${acc ? ` (${Math.round(acc)}%)` : ''}`,
          shortBadge: `${score}/${max} pts`,
          mastered: score >= Math.round(max * 0.85)
        };
      }
    },
    {
      key: 'gm_midnight_best_v1',
      title: 'Midnight Study Desk',
      href: 'midnight-study-desk.html',
      parse: (d) => {
        const score = safeNum(d.bestScore);
        const max = safeNum(d.maxScore) || 32;
        if (!score && !safeNum(d.bestDrills)) return null;
        return {
          metric: `${score}/${max} pts`,
          shortBadge: `${score}/${max} pts`,
          mastered: score >= Math.round(max * 0.85)
        };
      }
    },
    {
      key: 'gm_fantasy_best_v1',
      title: 'Chronicles of Eldoria (C1 Quest)',
      href: 'fantasy.html',
      parse: (d) => {
        const marks = safeNum(d.bestMarks);
        const maxMarks = safeNum(d.maxMarks) || 30;
        const solved = safeNum(d.bestSolved);
        const total = safeNum(d.totalTrials) || 15;
        if (!marks && !solved) return null;
        return {
          metric: `${marks}/${maxMarks} marks · ${solved}/${total} trials`,
          shortBadge: `${solved}/${total} trials`,
          mastered: solved >= total
        };
      }
    },
    {
      key: 'gm_sounds_best_v1',
      title: 'British Vowel & Pronunciation Studio',
      href: 'sounds.html',
      parse: (d) => {
        const total = safeNum(d.bestTotal) || safeNum(d.bestQuizScore);
        const max = safeNum(d.maxTotal) || 16;
        if (!total) return null;
        return {
          metric: `${total}/${max} completed`,
          shortBadge: `${total}/${max}`,
          mastered: total >= Math.round(max * 0.85)
        };
      }
    },
    {
      key: 'gm_myst_progress_v1',
      title: 'Phraxos: The Bourani Godgame',
      href: 'myst-island.html',
      parse: (d) => {
        const clues = Array.isArray(d.discoveredClues) ? d.discoveredClues.length : 0;
        const visited = Array.isArray(d.visitedLandmarks) ? d.visitedLandmarks.length : 0;
        if (!clues && visited <= 0) return null;
        return {
          metric: `${clues}/5 C1 clues · ${visited}/5 landmarks`,
          shortBadge: `${clues}/5 clues`,
          mastered: clues >= 5
        };
      }
    },
    {
      key: 'gm_daworld_progress_v1',
      title: 'Dark Academia 3D Archive',
      href: 'dark-academia-world.html',
      parse: (d) => {
        const duels = Array.isArray(d.solvedDuels) ? d.solvedDuels.length : 0;
        const wings = Array.isArray(d.completedWings) ? d.completedWings.length : 0;
        const visited = Array.isArray(d.visited) ? d.visited.length : 0;
        if (!duels && !wings && visited <= 1) return null;
        return {
          metric: `${duels} duels · ${wings} wings cleared`,
          shortBadge: wings ? `${wings} wings` : `${duels} duels`,
          mastered: wings >= 5
        };
      }
    },
    {
      key: 'gareth_c1_50_kwt_mastery_v1',
      title: '50 C1/C2 Part 4 Patterns Checklist',
      href: 'c1-50-key-word-transformations-checklist.html',
      parse: (d) => {
        const n = countTruthyMap(d);
        if (!n) return null;
        return {
          metric: `${n}/50 patterns mastered`,
          shortBadge: `${n}/50`,
          mastered: n >= 50
        };
      }
    },
    {
      key: 'gm_redpen_checklist_v1',
      title: 'C1 Red-Pen Proofreading Checklist',
      href: 'c1-red-pen-checklist.html',
      parse: (d) => {
        const n = countTruthyMap(d);
        if (!n) return null;
        return {
          metric: `${n}/13 proofread checks ticked`,
          shortBadge: `${n}/13 checks`,
          mastered: n >= 13
        };
      }
    },
    {
      key: 'gm_common_mistakes_v1',
      title: 'C1/C2 Common Mistakes Clinic',
      href: 'c1-c2-common-mistakes.html',
      parse: (d) => {
        const n = countTruthyMap(d);
        if (!n) return null;
        return {
          metric: `${n}/10 traps mastered`,
          shortBadge: `${n}/10 traps`,
          mastered: n >= 10
        };
      }
    },
    {
      key: 'gm_crypt_best_v1',
      title: 'Grammar Crypt',
      href: 'grammar-crypt.html',
      parse: (d) => {
        const bossCleared = Boolean(d.bossRushCleared);
        const bossScore = safeNum(d.bossRushBestScore);
        const dailyScore = safeNum(d.dailyBestScore);
        const dailyStreak = safeNum(d.dailyStreak);
        const streak = safeNum(d.bestStreak);
        const fast = safeNum(d.fastestClearSec);
        if (!bossCleared && !bossScore && !dailyScore && !dailyStreak && !streak && !fast) return null;
        const parts = [];
        if (bossCleared) {
          parts.push('Boss Rush Sovereign');
          if (bossScore) parts.push(`Boss ${formatInt(bossScore)} pts`);
        } else if (bossScore) {
          parts.push(`Boss Rush ${formatInt(bossScore)} pts`);
        }
        if (dailyScore) parts.push(dailyScore <= 5 ? `Daily ${dailyScore}/5` : `Daily ${formatInt(dailyScore)} pts`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        if (streak && parts.length < 4) parts.push(`${streak} streak`);
        else if (fast && parts.length < 4) parts.push(`Fastest ${fast}s`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: bossCleared ? 'Boss Rush Sovereign' : (dailyStreak ? `Daily Streak: ${dailyStreak}` : (dailyScore ? `Daily ${dailyScore <= 5 ? `${dailyScore}/5` : formatInt(dailyScore)}` : `${streak} streak`)),
          mastered: bossCleared || dailyStreak >= 3 || fast > 0 || streak >= 10
        };
      }
    },
    {
      key: 'gc_personal_records_v1',
      title: 'Grammar Crypt',
      href: 'grammar-crypt.html',
      parse: (d) => {
        const streak = safeNum(d.bestStreak);
        const fast = safeNum(d.fastestClearSec);
        if (!streak && !fast) return null;
        const parts = [];
        if (streak) parts.push(`${streak} streak`);
        if (fast) parts.push(`Fastest ${fast}s`);
        return {
          metric: parts.join(' · '),
          shortBadge: streak ? `${streak} streak` : `${fast}s clear`,
          mastered: fast > 0 || streak >= 10
        };
      }
    },
    {
      key: 'gm_blog_bookmarks_v1',
      title: 'Study Guides Reading List',
      href: 'blog.html',
      parse: (d) => {
        const n = Array.isArray(d) ? d.filter(Boolean).length : countTruthyMap(d);
        if (!n) return null;
        return {
          metric: `${n} saved study ${n === 1 ? 'guide' : 'guides'}`,
          shortBadge: `${n} saved`,
          mastered: false
        };
      }
    },
    {
      key: 'chronicle88.v1',
      title: 'Chronicle \'88',
      href: 'chronicle-88.html',
      parse: (d) => {
        const tapes = Array.isArray(d.tapesCleared) ? d.tapesCleared.length : 0;
        const phrases = Array.isArray(d.collectedPhrases) ? d.collectedPhrases.length : 0;
        if (!tapes && !phrases) return null;
        return {
          metric: `${tapes}/5 tapes cleared${phrases ? ` · ${phrases} phrases` : ''}`,
          shortBadge: `${tapes}/5 tapes`,
          mastered: tapes >= 5
        };
      }
    },
    {
      key: 'gm_ielts_reading_tfng_v1',
      title: 'IELTS Reading: T/F/NG & Matching Headings',
      href: 'ielts-reading-tfng-headings.html',
      parse: (d) => {
        const tfng = countTruthyMap(d.tfng);
        const headings = countTruthyMap(d.headings);
        if (!tfng && !headings) return null;
        const total = tfng + headings;
        return {
          metric: `${total} reading items answered`,
          shortBadge: `${total} items`,
          mastered: Boolean(d.headingsChecked) && total >= 15
        };
      }
    },
    {
      key: 'ge_ielts_task1_static_overviews_v1',
      title: 'Task 1: Static Charts & Band 8.0 Overviews',
      href: 'ielts-task1-static-overviews.html',
      parse: (d) => {
        const solved = countTruthyMap(d.solved);
        if (!solved) return null;
        return {
          metric: `${solved} chart overviews solved`,
          shortBadge: `${solved} solved`,
          mastered: solved >= 6
        };
      }
    },
    {
      key: 'gm_part4wb_best_v1',
      title: '4-Step Part 4 Elimination Workbench',
      href: 'part4-elimination-workbench.html',
      parse: (d) => {
        const acc = safeNum(d.bestAccuracy);
        const score = safeNum(d.bestScore);
        const streak = safeNum(d.bestStreak);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!acc && !score && !streak && !dailyStreak) return null;
        const parts = [];
        if (acc) parts.push(`${Math.round(acc)}% accuracy`);
        if (score) parts.push(`${score} marks`);
        if (streak) parts.push(`${streak} streak`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: acc ? `${Math.round(acc)}%` : `${score} marks`,
          mastered: Boolean(d.mastered) || acc >= 85
        };
      }
    },
    {
      key: 'gm_task1sniper_best_v1',
      title: 'Task 1 Overview Sniper',
      href: 'task1-overview-sniper.html',
      parse: (d) => {
        const acc = safeNum(d.bestAccuracy);
        const score = safeNum(d.bestScore);
        const streak = safeNum(d.bestStreak);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!acc && !score && !streak && !dailyStreak) return null;
        const parts = [];
        if (acc) parts.push(`${Math.round(acc)}% accuracy`);
        if (score) parts.push(`${score} hits`);
        if (streak) parts.push(`${streak} streak`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: acc ? `${Math.round(acc)}%` : `${score} hits`,
          mastered: Boolean(d.mastered) || acc >= 85
        };
      }
    },
    {
      key: 'gm_redpenchal_best_v1',
      title: '2-Minute Red-Pen Challenge',
      href: 'red-pen-challenge.html',
      parse: (d) => {
        const acc = safeNum(d.bestAccuracy);
        const score = safeNum(d.bestScore);
        const streak = safeNum(d.bestStreak);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!acc && !score && !streak && !dailyStreak) return null;
        const parts = [];
        if (acc) parts.push(`${Math.round(acc)}% accuracy`);
        if (score) parts.push(`${formatInt(score)} pts`);
        if (streak) parts.push(`${streak} streak`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: acc ? `${Math.round(acc)}%` : `${formatInt(score)} pts`,
          mastered: Boolean(d.mastered) || acc >= 85
        };
      }
    },
    {
      key: 'gm_subeditor_best_v1',
      title: 'The Belfast Sub-Editor',
      href: 'belfast-sub-editor.html',
      parse: (d) => {
        const acc = safeNum(d.bestAccuracy);
        const score = safeNum(d.bestScore);
        const streak = safeNum(d.bestStreak);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!acc && !score && !streak && !dailyStreak) return null;
        const parts = [];
        if (acc) parts.push(`${Math.round(acc)}% accuracy`);
        if (score) parts.push(`${formatInt(score)} pts`);
        if (streak) parts.push(`${streak} streak`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: acc ? `${Math.round(acc)}%` : `${formatInt(score)} pts`,
          mastered: Boolean(d.mastered) || acc >= 85
        };
      }
    },
    {
      key: 'gm_spokenrepair_best_v1',
      title: 'The Spoken Repair Desk',
      href: 'spoken-repair-desk.html',
      parse: (d) => {
        const acc = safeNum(d.bestAccuracy);
        const score = safeNum(d.bestScore);
        const streak = safeNum(d.bestStreak);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!acc && !score && !streak && !dailyStreak) return null;
        const parts = [];
        if (acc) parts.push(`${Math.round(acc)}% accuracy`);
        if (score) parts.push(`${score} repairs`);
        if (streak) parts.push(`${streak} streak`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: acc ? `${Math.round(acc)}%` : `${score} repairs`,
          mastered: Boolean(d.mastered) || acc >= 85
        };
      }
    },
    {
      key: 'gm_offtherecord_best_v1',
      title: 'Off the Record: Press-Desk Cross-Examination',
      href: 'off-the-record.html',
      parse: (d) => {
        const acc = safeNum(d.bestAccuracy);
        const score = safeNum(d.bestScore);
        const streak = safeNum(d.bestStreak);
        const dailyStreak = safeNum(d.dailyStreak);
        if (!acc && !score && !streak && !dailyStreak) return null;
        const parts = [];
        if (acc) parts.push(`${Math.round(acc)}% accuracy`);
        if (score) parts.push(`${score} credits`);
        if (streak) parts.push(`${streak} streak`);
        if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
        return {
          metric: parts.join(' \u00B7 '),
          shortBadge: acc ? `${Math.round(acc)}%` : `${score} credits`,
          mastered: Boolean(d.mastered) || acc >= 85
        };
      }
    }
  ];

  function parseGenericDeskRecord(key, parsed) {
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const score = safeNum(parsed.bestScore) || safeNum(parsed.score);
    const acc = safeNum(parsed.bestAccuracy) || safeNum(parsed.bestPct) || safeNum(parsed.accuracy);
    const marks = safeNum(parsed.bestMarks) || safeNum(parsed.marks);
    const solved = safeNum(parsed.bestSolved) || safeNum(parsed.bestTotal) || (Array.isArray(parsed.solved) ? parsed.solved.length : 0);
    const streak = safeNum(parsed.bestStreak);
    const dailyStreak = safeNum(parsed.dailyStreak);
    const completed = Boolean(parsed.completed || parsed.mastered);
    if (!score && !acc && !marks && !solved && !streak && !dailyStreak && !completed) return null;

    const parts = [];
    if (acc) parts.push(`${Math.round(acc)}%`);
    if (score) parts.push(`${formatInt(score)} pts`);
    else if (marks) parts.push(`${marks} marks`);
    else if (solved) parts.push(`${solved} completed`);
    else if (streak) parts.push(`${streak} streak`);
    if (dailyStreak) parts.push(`Daily Streak: ${dailyStreak}`);
    if (!parts.length && completed) parts.push('Completed');

    return {
      id: key,
      title: cleanDisplayText(prettifySlug(key), 80),
      href: 'lab.html',
      metric: cleanDisplayText(parts.join(' \u00B7 '), 140),
      shortBadge: cleanDisplayText(parts[0] || 'Saved', 44),
      mastered: completed || acc >= 90 || dailyStreak >= 3
    };
  }

  function scanTrophyShelf() {
    const entries = [];
    const seenKeys = new Set();
    const seenHrefs = new Set();
    const recent = [];

    try {
      // 1. Scan known single-key desks
      KNOWN_DESK_REGISTRY.forEach((spec) => {
        seenKeys.add(spec.key);
        let raw = null;
        try {
          raw = localStorage.getItem(spec.key);
        } catch (_) {
          return;
        }
        const parsed = safeParseJson(raw);
        if (!parsed || typeof parsed !== 'object') return;
        const result = spec.parse(parsed);
        if (!result) return;
        const cleanHref = sanitizeRelativeHref(spec.href);
        if (seenHrefs.has(cleanHref)) return;
        seenHrefs.add(cleanHref);
        entries.push({
          id: spec.key,
          title: cleanDisplayText(spec.title, 80),
          href: cleanHref,
          metric: cleanDisplayText(result.metric, 140),
          shortBadge: cleanDisplayText(result.shortBadge, 44),
          mastered: Boolean(result.mastered)
        });
      });

      // 1b. Scan Gothic Canon Cross-Unit Tracker (deduplicating gm_gothic_units_v1 & gm_gothic_canon_progress_v1)
      seenKeys.add('gm_gothic_units_v1');
      seenKeys.add('gm_gothic_canon_progress_v1');
      try {
        const gothicEntry = scanGothicCanonEntry();
        if (gothicEntry && !seenHrefs.has(gothicEntry.href)) {
          seenHrefs.add(gothicEntry.href);
          entries.push({
            id: gothicEntry.id,
            title: cleanDisplayText(gothicEntry.title, 80),
            href: sanitizeRelativeHref(gothicEntry.href),
            metric: cleanDisplayText(gothicEntry.metric, 140),
            shortBadge: cleanDisplayText(gothicEntry.shortBadge, 44),
            mastered: Boolean(gothicEntry.mastered)
          });
        }
      } catch (_) {}

      // 2. Scan gm_cambridge_modules_v1 multi-module tracker
      seenKeys.add('gm_cambridge_modules_v1');
      try {
        const rawMod = localStorage.getItem('gm_cambridge_modules_v1');
        const parsedMod = safeParseJson(rawMod);
        if (parsedMod && parsedMod.modules && typeof parsedMod.modules === 'object') {
          Object.keys(parsedMod.modules).forEach((slug) => {
            const mod = parsedMod.modules[slug];
            if (!mod || typeof mod !== 'object') return;
            const checksCount = countTruthyMap(mod.checks);
            const completed = Boolean(mod.completed);
            if (!completed && checksCount <= 0) return;
            const meta = CAMBRIDGE_MODULE_META[slug];
            const safeSlug = String(slug || '').replace(/[^a-z0-9-]/gi, '');
            const title = meta ? meta.title : prettifySlug(safeSlug);
            const href = sanitizeRelativeHref(meta ? meta.href : (safeSlug ? `${safeSlug}.html` : 'lab.html'));
            seenHrefs.add(href);
            const mastered = completed || checksCount >= 4;
            entries.push({
              id: `gm_cambridge_modules_v1:${safeSlug}`,
              title,
              href,
              metric: mastered ? `Mastered (${checksCount}/4 checks)` : `${checksCount}/4 checks`,
              shortBadge: mastered ? 'Mastered' : `${checksCount}/4 checks`,
              mastered
            });
          });
        }
      } catch (_) {}

      // 3. Dynamically discover any additional gm_*_best_v1 or gm_*_progress_v1 keys
      try {
        const totalKeys = localStorage.length;
        for (let i = 0; i < totalKeys; i += 1) {
          const k = localStorage.key(i);
          if (!k || seenKeys.has(k)) continue;
          if (!/^gm_[a-z0-9_]+_(best|progress)_v1$/i.test(k)) continue;
          const parsed = safeParseJson(localStorage.getItem(k));
          const generic = parseGenericDeskRecord(k, parsed);
          if (generic) entries.push(generic);
        }
      } catch (_) {}

      // 4. Read gm_lab_recent_v1 for quick 1-click resume (excluding desks already in Trophy Shelf)
      try {
        const rawRecent = localStorage.getItem('gm_lab_recent_v1');
        const parsedRecent = safeParseJson(rawRecent);
        if (Array.isArray(parsedRecent)) {
          parsedRecent.slice(0, 6).forEach((item) => {
            if (!item || typeof item !== 'object') return;
            const title = cleanDisplayText(item.title, 80);
            const href = sanitizeRelativeHref(item.href);
            if (!title || !href || href === 'lab.html' || seenHrefs.has(href)) return;
            seenHrefs.add(href);
            recent.push({ title, href });
          });
        }
      } catch (_) {}
    } catch (_) {}

    entries.sort((a, b) => {
      if (a.mastered !== b.mastered) return a.mastered ? -1 : 1;
      return a.title.localeCompare(b.title);
    });

    const masteredCount = entries.filter((e) => e.mastered).length;
    return {
      entries,
      recent: recent.slice(0, 4),
      masteredCount,
      totalCount: entries.length
    };
  }

  function formatLocalDateKey(dt) {
    const d = dt instanceof Date ? dt : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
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
            return formatLocalDateKey(parsed);
          }
        }
        return '';
      }
      if (typeof rawValue === 'number' && Number.isFinite(rawValue) && rawValue > 1e11) {
        const parsed = new Date(rawValue);
        if (!Number.isNaN(parsed.getTime())) {
          return formatLocalDateKey(parsed);
        }
      }
    } catch (_) {}
    return '';
  }

  function collectRecordStudyDates(obj, targetSet, includeUpdatedAt) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
    ['dailyLastDate', 'lastDailyDate', 'dailyTodayDate', 'completedDate'].forEach((field) => {
      const k = extractLocalDateKey(obj[field]);
      if (k) targetSet.add(k);
    });
    if (obj.dailyDate) {
      const hasFlag = Object.prototype.hasOwnProperty.call(obj, 'dailyCompleted');
      const allowDailyDate = !hasFlag || Boolean(obj.dailyCompleted) || safeNum(obj.dailyBestHits) > 0 || safeNum(obj.dailyBestScore) > 0;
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

  function recordStudyDay(now) {
    const todayKey = formatLocalDateKey(now instanceof Date ? now : new Date());
    try {
      const parsed = safeParseJson(localStorage.getItem(STUDY_DAYS_KEY));
      const set = new Set();
      if (Array.isArray(parsed)) {
        parsed.forEach((entry) => {
          const k = extractLocalDateKey(entry);
          if (k) set.add(k);
        });
      }
      set.add(todayKey);
      const sorted = Array.from(set).sort().slice(-90);
      localStorage.setItem(STUDY_DAYS_KEY, JSON.stringify(sorted));
    } catch (_) {}
    return todayKey;
  }

  function scanStudyHabit(now) {
    const dt = now instanceof Date ? now : new Date();
    const baseYear = dt.getFullYear();
    const baseMonth = dt.getMonth();
    const baseDay = dt.getDate();
    const todayKey = formatLocalDateKey(dt);
    const daySet = new Set();

    try {
      const parsedDays = safeParseJson(localStorage.getItem(STUDY_DAYS_KEY));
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
          try { parsed = safeParseJson(localStorage.getItem(key)); } catch (_) {}
          collectRecordStudyDates(parsed, daySet, true);
        }
      }
    } catch (_) {}

    HABIT_COMPANION_KEYS.forEach((key) => {
      try {
        const parsed = safeParseJson(localStorage.getItem(key));
        collectRecordStudyDates(parsed, daySet, false);
      } catch (_) {}
    });

    try {
      const recentParsed = safeParseJson(localStorage.getItem('gm_lab_recent_v1'));
      if (Array.isArray(recentParsed)) {
        recentParsed.forEach((item) => {
          if (!item || typeof item !== 'object' || item.completed === false) return;
          collectRecordStudyDates(item, daySet, true);
        });
      }
    } catch (_) {}

    if (hasRealActivity() && state && state.skills) {
      Object.keys(state.skills).forEach((k) => {
        const sk = state.skills[k];
        if (sk && sk.lastUpdated) {
          const dk = extractLocalDateKey(sk.lastUpdated);
          if (dk) daySet.add(dk);
        }
      });
    }

    Array.from(daySet).forEach((k) => {
      if (k > todayKey) daySet.delete(k);
    });

    const days = [];
    for (let offset = 6; offset >= 0; offset -= 1) {
      const d = new Date(baseYear, baseMonth, baseDay - offset);
      const dateKey = formatLocalDateKey(d);
      const dow = d.getDay();
      days.push({
        dateKey,
        weekdayShort: HABIT_WEEKDAY_SHORT[dow] || '',
        weekdayLong: HABIT_WEEKDAY_LONG[dow] || '',
        readableDate: `${d.getDate()} ${HABIT_MONTH_NAMES[d.getMonth()] || ''}`,
        isToday: offset === 0,
        active: daySet.has(dateKey)
      });
    }

    const last7Count = days.reduce((sum, item) => sum + (item.active ? 1 : 0), 0);
    const yesterdayKey = formatLocalDateKey(new Date(baseYear, baseMonth, baseDay - 1));
    let activeStreak = 0;
    let startOffset = -1;
    if (daySet.has(todayKey)) startOffset = 0;
    else if (daySet.has(yesterdayKey)) startOffset = 1;

    if (startOffset >= 0) {
      for (let offset = startOffset; offset < 366; offset += 1) {
        const checkKey = formatLocalDateKey(new Date(baseYear, baseMonth, baseDay - offset));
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

  function buildProgressReport() {
    const shelf = scanTrophyShelf();
    const habit = scanStudyHabit();
    const summary = getSummary();
    const today = habit.todayKey || formatLocalDateKey(new Date());
    const lines = [
      'GarethEnglish.com Study Progress Report',
      `Date: ${today}`
    ];

    const streakDayWord = habit.activeStreak === 1 ? 'day' : 'days';
    lines.push(`Study Habit (Last 7 Days): ${habit.last7Count}/7 days active | Active Streak: ${habit.activeStreak} ${streakDayWord}`);

    if (hasRealActivity()) {
      const focusText = summary.weakestSkill && summary.weakestAccuracy !== null
        ? `${summary.weakestSkill} (${summary.weakestAccuracy}%)`
        : 'Not tested yet';
      const overallText = summary.overallAccuracy !== null ? `${summary.overallAccuracy}%` : 'Not tested yet';
      lines.push(`Dossier Code: ${summary.code} | ${summary.cefrShort} | Overall: ${overallText} | Focus: ${focusText}`);
    }

    if (shelf.entries.length > 0) {
      lines.push(`Study Desk Trophy Shelf: ${shelf.totalCount} played (${shelf.masteredCount} mastered)`);
      shelf.entries.forEach((entry) => {
        const statusTag = entry.mastered ? '[Mastered]' : '[Best]';
        lines.push(`- ${statusTag} ${entry.title}: ${entry.metric}`);
      });
    } else {
      lines.push('Study Desk Trophy Shelf: No personal bests saved yet.');
    }

    if (shelf.recent.length > 0) {
      lines.push(`Recently opened in Lab: ${shelf.recent.map((r) => r.title).join(', ')}`);
    }

    lines.push('Shared from my GarethEnglish.com Study Desk before our lesson.');
    return lines.join('\n').replace(/\u2014/g, ':').replace(MDASH_ENTITY_RE, ':');
  }

  function copyTextWithFallback(text, onDone) {
    const str = String(text || '');
    const finish = (ok) => {
      if (typeof onDone === 'function') onDone(ok);
    };
    const fallback = () => {
      let ok = false;
      try {
        const ta = document.createElement('textarea');
        ta.value = str;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '0';
        ta.style.left = '0';
        ta.style.width = '1px';
        ta.style.height = '1px';
        ta.style.padding = '0';
        ta.style.border = '0';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus({ preventScroll: true });
        ta.select();
        try { ta.setSelectionRange(0, str.length); } catch (_) {}
        ok = Boolean(document.execCommand && document.execCommand('copy'));
        ta.remove();
      } catch (_) {
        ok = false;
      }
      finish(ok);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(str).then(() => finish(true)).catch(() => fallback());
    } else {
      fallback();
    }
  }

  function hasRealActivity() {
    return Boolean(
      (state.gamesCompleted || 0) > 0 ||
      (state.drillsCompleted || 0) > 0 ||
      Object.keys(state.skills || {}).some((k) => Boolean(state.skills[k] && state.skills[k].lastUpdated))
    );
  }

  function resolveCategory(input) {
    if (!input) return 'inversion';
    const norm = String(input).toLowerCase().trim();
    if (CATEGORIES[norm]) return norm;
    if (norm.includes('inver') || norm.includes('crypt') || norm.includes('bathysphere') || norm.includes('baskerville')) return 'inversion';
    if (norm.includes('cleft') || norm.includes('syntax') || norm.includes('clause')) return 'cleft_clauses';
    if (norm.includes('nominal') || norm.includes('density') || norm.includes('cohesion')) return 'nominalisation';
    if (norm.includes('register') || norm.includes('executive') || norm.includes('tone') || norm.includes('passive') || norm.includes('audit')) return 'register_shift';
    if (norm.includes('phrasal') || norm.includes('collocat') || norm.includes('idiom') || norm.includes('lexi')) return 'phrasal_verbs';
    if (norm.includes('word') || norm.includes('morph') || norm.includes('affix') || norm.includes('prefix') || norm.includes('suffix')) return 'word_formation';
    if (norm.includes('prosod') || norm.includes('cadence') || norm.includes('speak') || norm.includes('shadow') || norm.includes('oral')) return 'prosody_cadence';
    return 'inversion';
  }

  function isPlayedSkill(s) {
    return Boolean(s && s.attempts > 0 && s.lastUpdated !== null);
  }

  function getCategoryAccuracy(catKey) {
    const s = state.skills[catKey];
    if (!isPlayedSkill(s)) return null;
    return Math.max(15, Math.min(100, Math.round((s.correct / s.attempts) * 100)));
  }

  function getAxisAccuracy(axisIndex) {
    const axis = RADAR_AXES[axisIndex];
    if (!axis) return null;
    let totalAtt = 0;
    let totalCor = 0;
    axis.cats.forEach((c) => {
      const s = state.skills[c];
      if (isPlayedSkill(s)) {
        totalAtt += s.attempts;
        totalCor += s.correct;
      }
    });
    if (totalAtt <= 0) return null;
    return Math.max(15, Math.min(100, Math.round((totalCor / totalAtt) * 100)));
  }

  function getOverallAccuracy() {
    let totalAtt = 0;
    let totalCor = 0;
    Object.keys(CATEGORIES).forEach((k) => {
      const s = state.skills[k];
      if (isPlayedSkill(s)) {
        totalAtt += s.attempts;
        totalCor += s.correct;
      }
    });
    if (totalAtt <= 0) return null;
    return Math.max(20, Math.min(100, Math.round((totalCor / totalAtt) * 100)));
  }

  function getEstimatedBand(overallPct) {
    const pct = typeof overallPct === 'number' ? overallPct : getOverallAccuracy();
    if (pct === null || typeof pct !== 'number') {
      return { cefr: 'No lab runs recorded yet', short: 'Not tested yet', code: 'NEW' };
    }
    if (pct >= 88) return { cefr: 'CEFR C1.8 · C2 Mastery', short: 'C1.8 / C2 Ready', code: 'C2' };
    if (pct >= 78) return { cefr: 'CEFR C1.4 · C1 Solid', short: 'C1.4 / C2 Track', code: 'C1' };
    if (pct >= 66) return { cefr: 'CEFR B2.8 · C1 Ready', short: 'CEFR B2.8 / C1 Ready', code: 'C1' };
    if (pct >= 54) return { cefr: 'CEFR B2.4 · Borderline C1', short: 'CEFR B2.4 / C1 Border', code: 'B2' };
    return { cefr: 'CEFR B2.1 · Foundation', short: 'CEFR B2.1 / Building', code: 'B2' };
  }

  function getWeakestSkill() {
    let weakestKey = '';
    let lowestPct = 101;
    Object.keys(CATEGORIES).forEach((k) => {
      const pct = getCategoryAccuracy(k);
      if (pct !== null && pct < lowestPct) {
        lowestPct = pct;
        weakestKey = k;
      }
    });
    if (!weakestKey) {
      return {
        key: '',
        id: '',
        code: 'NONE',
        label: '',
        shortLabel: '',
        accuracy: null
      };
    }
    return {
      key: weakestKey,
      ...CATEGORIES[weakestKey],
      accuracy: lowestPct
    };
  }

  function getStrongestSkill() {
    let strongestKey = '';
    let highestPct = -1;
    Object.keys(CATEGORIES).forEach((k) => {
      const pct = getCategoryAccuracy(k);
      if (pct !== null && pct > highestPct) {
        highestPct = pct;
        strongestKey = k;
      }
    });
    if (!strongestKey) {
      return {
        key: '',
        id: '',
        code: 'NONE',
        label: '',
        shortLabel: '',
        accuracy: null
      };
    }
    return {
      key: strongestKey,
      ...CATEGORIES[strongestKey],
      accuracy: highestPct
    };
  }

  function getDecayingMistakes() {
    const now = Date.now();
    return (state.mistakeVault || []).filter((item) => item && item.starter !== true && (!item.nextReview || item.nextReview <= now));
  }

  function getDossierCode() {
    const band = getEstimatedBand();
    const weakest = getWeakestSkill();
    const strongest = getStrongestSkill();
    if (!weakest.key || weakest.accuracy === null || !strongest.key || strongest.accuracy === null) {
      return 'GM-NEW';
    }
    return `GM-${band.code}-${weakest.code}${weakest.accuracy}-${strongest.code}${strongest.accuracy}`;
  }

  function getSummary() {
    const overall = getOverallAccuracy();
    const band = getEstimatedBand(overall);
    const weakest = getWeakestSkill();
    const strongest = getStrongestSkill();
    const decaying = getDecayingMistakes();
    const code = getDossierCode();
    const skillsSnapshot = {};
    let playedCategories = 0;
    Object.keys(CATEGORIES).forEach((k) => {
      const acc = getCategoryAccuracy(k);
      if (acc !== null) playedCategories += 1;
      skillsSnapshot[k] = {
        label: CATEGORIES[k].label,
        accuracy: acc,
        attempts: state.skills[k].attempts,
        correct: state.skills[k].correct,
        lastUpdated: state.skills[k].lastUpdated || null
      };
    });
    return {
      code,
      overallAccuracy: overall,
      cefrBand: band.cefr,
      cefrShort: band.short,
      weakestSkill: weakest.label,
      weakestShort: weakest.shortLabel,
      weakestAccuracy: weakest.accuracy,
      strongestSkill: strongest.label,
      strongestAccuracy: strongest.accuracy,
      playedCategories,
      decayingCount: decaying.length,
      gamesCompleted: state.gamesCompleted || 0,
      drillsCompleted: state.drillsCompleted || 0,
      skills: skillsSnapshot,
      updatedAt: state.updatedAt
    };
  }

  function addMistake(opts) {
    if (!opts || !opts.prompt || !opts.targetAnswer) return null;
    const cat = resolveCategory(opts.category || opts.game);
    const normPrompt = String(opts.prompt).trim();
    const existingIdx = state.mistakeVault.findIndex(
      (m) => String(m.prompt).trim().toLowerCase() === normPrompt.toLowerCase()
    );
    const entry = {
      id: existingIdx >= 0 ? state.mistakeVault[existingIdx].id : 'mv-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      starter: false,
      source: opts.game || opts.source || 'Interactive Lab Drill',
      category: cat,
      prompt: normPrompt,
      frame: opts.frame || normPrompt,
      keyword: (opts.keyword || 'STRUCTURE').toUpperCase(),
      targetAnswer: String(opts.targetAnswer).trim(),
      acceptedAnswers: Array.isArray(opts.acceptedAnswers) ? opts.acceptedAnswers : [String(opts.targetAnswer).trim()],
      userAttempt: opts.userAttempt ? String(opts.userAttempt).trim() : '',
      explanation: opts.explanation || 'Keep the keyword unchanged and inspect the clause inversion or register shift required by the prompt.',
      intervalMs: DAY_MS,
      nextReview: Date.now() - 60000, // Immediately eligible for recall drill
      repetitions: 0
    };
    if (existingIdx >= 0) {
      state.mistakeVault[existingIdx] = entry;
    } else {
      state.mistakeVault.unshift(entry);
      if (state.mistakeVault.length > 25) state.mistakeVault.pop();
    }
    saveState();
    return entry;
  }

  function recordAttempt(opts) {
    opts = opts || {};
    const cat = resolveCategory(opts.category || opts.game);
    const isCorrect = Boolean(opts.correct);
    if (!state.skills[cat]) {
      state.skills[cat] = { attempts: 0, correct: 0, lastUpdated: null };
    }
    state.skills[cat].attempts += 1;
    if (isCorrect) {
      state.skills[cat].correct += 1;
    }
    state.skills[cat].lastUpdated = new Date().toISOString();

    if (!isCorrect && opts.prompt && opts.targetAnswer) {
      addMistake(opts);
    }

    recordStudyDay();
    saveState();
    notifyAndRefresh();
    return getSummary();
  }

  function recordGameCompletion(opts) {
    opts = opts || {};
    const cat = resolveCategory(opts.category || opts.weakArea || opts.gameName);
    const score = typeof opts.score === 'number' ? opts.score : 0;
    const maxScore = typeof opts.maxScore === 'number' && opts.maxScore > 0 ? opts.maxScore : 10;
    const scaledAttempts = Math.min(10, Math.max(2, Math.round(maxScore)));
    const scaledCorrect = Math.min(scaledAttempts, Math.max(0, Math.round((score / maxScore) * scaledAttempts)));

    if (!state.skills[cat]) {
      state.skills[cat] = { attempts: 0, correct: 0, lastUpdated: null };
    }
    state.skills[cat].attempts += scaledAttempts;
    state.skills[cat].correct += scaledCorrect;
    state.skills[cat].lastUpdated = new Date().toISOString();
    state.gamesCompleted = (state.gamesCompleted || 0) + 1;

    recordStudyDay();
    saveState();
    notifyAndRefresh();
    return getSummary();
  }

  function isCleanScreenShareMode() {
    try {
      if (localStorage.getItem('gm_teacher_clean_mode') === '1') return true;
      const params = new URLSearchParams(window.location.search);
      if (params.get('wl') === '1' || params.get('clean') === '1') return true;
      return false;
    } catch (_) {
      return false;
    }
  }

  function rewriteBookingLinks() {
    try {
      if (!hasRealActivity()) return;

      const summary = getSummary();
      const code = summary.code;
      localStorage.setItem(SUMMARY_KEY, JSON.stringify(summary));

      const links = document.querySelectorAll('a[href*="#contact"], a[href*="#book-diagnostic"], a[href*="#cal-booking-box"], a[href*="#enquiry-card"]');
      links.forEach((link) => {
        const rawHref = link.getAttribute('href') || '';
        if (!rawHref || /^(mailto:|tel:|https?:\/\/(?!garethenglish\.com))/i.test(rawHref)) return;
        const hashIdx = rawHref.indexOf('#');
        const base = hashIdx >= 0 ? rawHref.slice(0, hashIdx) : rawHref;
        const hash = hashIdx >= 0 ? rawHref.slice(hashIdx) : '#contact';
        const qIdx = base.indexOf('?');
        const pathPart = qIdx >= 0 ? base.slice(0, qIdx) : base;
        const searchPart = qIdx >= 0 ? base.slice(qIdx + 1) : '';
        const params = new URLSearchParams(searchPart);
        params.set('dossier', code);
        const targetPath = pathPart || (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' ? '' : 'index.html');
        link.setAttribute('href', `${targetPath}?${params.toString()}${hash}`);
      });

      // Pre-populate booking message textarea on standalone pages if present and empty
      const params = new URLSearchParams(window.location.search);
      const urlDossier = params.get('dossier');
      if (!document.getElementById('dossier-booking-banner') && (urlDossier || window.location.hash === '#contact' || window.location.hash === '#book-diagnostic')) {
        const msgField = document.querySelector('#contact textarea, form textarea[name*="message" i], #diagnostic-notes');
        if (msgField && !msgField.value.trim()) {
          msgField.value = `[Lab code: ${summary.code} | ${summary.cefrShort} | Focus area: ${summary.weakestSkill} (${summary.weakestAccuracy}%)]\nHi Gareth, I'd like to book a free 15-minute diagnostic call to work on my ${summary.weakestShort} and C1/C2 exam readiness.`;
        }
      }
    } catch (_) {}
  }

  function buildRadarSvg() {
    // 4-Axis Diamond Radar (Top: Axis 0, Right: Axis 1, Bottom: Axis 2, Left: Axis 3)
    const cx = 130;
    const cy = 115;
    const maxR = 72;
    const rawAxes = [0, 1, 2, 3].map((i) => getAxisAccuracy(i));
    const vals = rawAxes.map((v) => (v === null ? 0.12 : v / 100));
    const fmtAxis = (i) => (rawAxes[i] === null ? 'Not tested' : `${rawAxes[i]}%`);

    const pt = (axisIdx, ratio) => {
      const r = maxR * Math.max(0.12, Math.min(1, ratio));
      if (axisIdx === 0) return [cx, cy - r];
      if (axisIdx === 1) return [cx + r, cy];
      if (axisIdx === 2) return [cx, cy + r];
      return [cx - r, cy];
    };

    const ringPolygon = (ratio) =>
      [0, 1, 2, 3].map((i) => pt(i, ratio).join(',')).join(' ');

    const dataPts = [0, 1, 2, 3].map((i) => pt(i, vals[i]));
    const dataPolygon = dataPts.map((p) => p.join(',')).join(' ');

    return `
      <svg viewBox="0 0 260 230" width="100%" height="210" role="img" aria-label="4-Axis Linguistic Readiness Radar" style="display:block;margin:0 auto;overflow:visible;">
        <!-- Grid Rings -->
        <polygon points="${ringPolygon(1)}" fill="rgba(212,175,55,0.03)" stroke="#334155" stroke-width="1"/>
        <polygon points="${ringPolygon(0.75)}" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="2,2"/>
        <polygon points="${ringPolygon(0.5)}" fill="none" stroke="#334155" stroke-width="1"/>
        <polygon points="${ringPolygon(0.25)}" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="2,2"/>
        <!-- Axes -->
        <line x1="${cx}" y1="${cy - maxR}" x2="${cx}" y2="${cy + maxR}" stroke="#334155" stroke-width="1"/>
        <line x1="${cx - maxR}" y1="${cy}" x2="${cx + maxR}" y2="${cy}" stroke="#334155" stroke-width="1"/>
        <!-- Candidate Polygon -->
        <polygon points="${dataPolygon}" fill="rgba(212,175,55,0.24)" stroke="#d4af37" stroke-width="2.2"/>
        ${dataPts
          .map(
            (p, idx) =>
              `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5"><title>${RADAR_AXES[idx].label}: ${fmtAxis(idx)}</title></circle>`
          )
          .join('')}
        <!-- Axis Labels -->
        <text x="${cx}" y="${cy - maxR - 12}" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Inversion (${fmtAxis(0)})</text>
        <text x="${cx + maxR + 8}" y="${cy + 4}" text-anchor="start" fill="#e2e8f0" font-size="10" font-weight="600">Clefts (${fmtAxis(1)})</text>
        <text x="${cx}" y="${cy + maxR + 18}" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Register &amp; Nom. (${fmtAxis(2)})</text>
        <text x="${cx - maxR - 8}" y="${cy + 4}" text-anchor="end" fill="#e2e8f0" font-size="10" font-weight="600">Lexis (${fmtAxis(3)})</text>
      </svg>
    `;
  }

  function injectStyles() {
    if (document.getElementById('gm-dossier-styles')) return;
    const style = document.createElement('style');
    style.id = 'gm-dossier-styles';
    style.textContent = `
      #gm-dossier-pill {
        position: fixed;
        left: 14px;
        right: auto;
        bottom: 14px;
        top: auto;
        width: fit-content !important;
        min-width: 0 !important;
        max-width: calc(100vw - 28px);
        height: auto !important;
        margin: 0;
        z-index: 9990;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        white-space: nowrap;
        background: rgba(15, 20, 32, 0.94);
        color: #f8fafc;
        border: 1px solid rgba(212, 175, 55, 0.45);
        border-radius: 999px;
        padding: 7px 12px !important;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-size: 11.5px !important;
        line-height: 1.2 !important;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.42);
        backdrop-filter: blur(8px);
        opacity: 0.92;
        transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;
      }
      #gm-dossier-pill:hover,
      #gm-dossier-pill:focus-visible {
        opacity: 1;
        transform: translateY(-2px);
        border-color: #d4af37;
        box-shadow: 0 12px 26px rgba(0, 0, 0, 0.62);
      }
      #gm-dossier-pill:focus-visible {
        outline: 2px solid #f5c84c;
        outline-offset: 2px;
      }
      #gm-dossier-pill .gm-pill-band {
        color: #f8fafc;
        letter-spacing: 0.02em;
      }
      #gm-dossier-pill .gm-pill-decay {
        background: rgba(245, 158, 11, 0.18);
        color: #fbbf24;
        border: 1px solid rgba(245, 158, 11, 0.45);
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
      }
      #gm-dossier-pill .gm-pill-clear {
        background: rgba(16, 185, 129, 0.16);
        color: #34d399;
        border: 1px solid rgba(16, 185, 129, 0.4);
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
      }
      #gm-dossier-pill .gm-pill-trophy {
        background: rgba(212, 175, 55, 0.18);
        color: #fde68a;
        border: 1px solid rgba(212, 175, 55, 0.45);
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
      }
      .gm-trophy-shelf {
        background: #162032;
        border: 1px solid #26354d;
        border-radius: 12px;
        padding: 13px;
        margin-bottom: 14px;
      }
      .gm-trophy-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 10px;
      }
      .gm-trophy-heading {
        margin: 0;
        font-size: 11.5px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #fbbf24;
        font-weight: 800;
      }
      .gm-trophy-summary-pill {
        font-size: 11px;
        font-weight: 700;
        color: #cbd5e1;
        background: #0f1624;
        border: 1px solid #334155;
        padding: 2px 8px;
        border-radius: 999px;
      }
      .gm-habit-strip {
        background: #0f1624;
        border: 1px solid #26354d;
        border-radius: 9px;
        padding: 9px 10px;
        margin-bottom: 10px;
      }
      .gm-habit-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 8px;
      }
      .gm-habit-label {
        font-size: 10.5px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #94a3b8;
        font-weight: 700;
      }
      .gm-habit-streak-pill {
        display: inline-flex;
        align-items: center;
        font-size: 11px;
        font-weight: 700;
        color: #cbd5e1;
        background: #162032;
        border: 1px solid #334155;
        padding: 2px 8px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .gm-habit-streak-pill--active {
        background: rgba(16, 185, 129, 0.16);
        border-color: rgba(16, 185, 129, 0.45);
        color: #6ee7b7;
      }
      .gm-habit-dots {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 4px;
      }
      .gm-habit-day {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 4px 2px;
        border-radius: 7px;
      }
      .gm-habit-day--today {
        background: rgba(212, 175, 55, 0.10);
      }
      .gm-habit-day--active.gm-habit-day--today {
        background: rgba(16, 185, 129, 0.14);
      }
      .gm-habit-wd {
        font-size: 10px;
        font-weight: 700;
        color: #94a3b8;
        line-height: 1.1;
      }
      .gm-habit-day--today .gm-habit-wd {
        color: #fde68a;
      }
      .gm-habit-day--active .gm-habit-wd {
        color: #6ee7b7;
      }
      .gm-habit-dot {
        width: 9px;
        height: 9px;
        border-radius: 999px;
        background: #1e293b;
        border: 1.5px solid #475569;
        box-sizing: border-box;
      }
      .gm-habit-day--today .gm-habit-dot {
        border-color: #d4af37;
      }
      .gm-habit-day--active .gm-habit-dot {
        background: #34d399;
        border-color: #34d399;
      }
      .gm-habit-day--active.gm-habit-day--today .gm-habit-dot {
        box-shadow: 0 0 0 2px #0f1624, 0 0 0 3.5px #34d399;
      }
      .gm-trophy-list {
        display: grid;
        gap: 8px;
        max-height: 250px;
        overflow-y: auto;
        padding-right: 2px;
        margin-bottom: 10px;
      }
      .gm-trophy-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        background: #0f1624;
        border: 1px solid #26354d;
        border-radius: 9px;
        padding: 9px 10px;
      }
      .gm-trophy-card.gm-trophy-card--mastered {
        border-color: rgba(16, 185, 129, 0.45);
      }
      .gm-trophy-info {
        min-width: 0;
        flex: 1;
      }
      .gm-trophy-title-row {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .gm-trophy-title {
        font-size: 12.5px;
        font-weight: 700;
        color: #f8fafc;
        line-height: 1.3;
      }
      .gm-trophy-badge {
        font-size: 10px;
        font-weight: 700;
        padding: 1px 6px;
        border-radius: 999px;
        background: rgba(16, 185, 129, 0.16);
        color: #6ee7b7;
        border: 1px solid rgba(16, 185, 129, 0.4);
        white-space: nowrap;
      }
      .gm-trophy-metric {
        font-size: 11.5px;
        color: #cbd5e1;
        margin-top: 2px;
        line-height: 1.35;
        overflow-wrap: break-word;
      }
      .gm-trophy-open {
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 32px;
        padding: 4px 10px;
        border-radius: 7px;
        background: #1e293b;
        border: 1px solid #334155;
        color: #fde68a;
        font-size: 11.5px;
        font-weight: 700;
        text-decoration: none;
        white-space: nowrap;
        transition: background-color 0.15s ease, border-color 0.15s ease;
      }
      .gm-trophy-open:hover,
      .gm-trophy-open:focus-visible {
        background: #d4af37;
        border-color: #d4af37;
        color: #0b0f19;
      }
      .gm-trophy-copy-btn {
        width: 100%;
        min-height: 38px;
        background: #1e293b;
        border: 1px solid rgba(212, 175, 55, 0.5);
        color: #fde68a;
        border-radius: 8px;
        padding: 8px 12px;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        transition: background-color 0.15s ease, color 0.15s ease;
      }
      .gm-trophy-copy-btn:hover,
      .gm-trophy-copy-btn:focus-visible {
        background: #d4af37;
        color: #0b0f19;
      }
      .gm-trophy-copy-status {
        margin-top: 6px;
        font-size: 11px;
        color: #6ee7b7;
        min-height: 14px;
      }
      .gm-trophy-fallback-ta {
        width: 100%;
        min-height: 92px;
        margin-top: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid #334155;
        background: #090d16;
        color: #e2e8f0;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        line-height: 1.45;
        box-sizing: border-box;
        resize: vertical;
      }
      .gm-trophy-empty {
        background: #0f1624;
        border: 1px dashed #334155;
        border-radius: 9px;
        padding: 12px;
      }
      .gm-trophy-empty-text {
        margin: 0 0 10px 0;
        font-size: 12px;
        line-height: 1.5;
        color: #cbd5e1;
      }
      .gm-trophy-empty-links {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .gm-trophy-recent {
        margin-top: 10px;
        padding-top: 9px;
        border-top: 1px solid #26354d;
      }
      .gm-trophy-recent-label {
        font-size: 10.5px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #94a3b8;
        font-weight: 700;
        margin-bottom: 6px;
      }
      .gm-trophy-recent-list {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .gm-trophy-recent-link {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 9px;
        border-radius: 999px;
        background: #0f1624;
        border: 1px solid #334155;
        color: #cbd5e1;
        font-size: 11px;
        font-weight: 600;
        text-decoration: none;
        max-width: 100%;
      }
      .gm-trophy-recent-link:hover,
      .gm-trophy-recent-link:focus-visible {
        border-color: #d4af37;
        color: #fde68a;
      }
      @keyframes gm-drawer-rise {
        from {
          opacity: 0;
          transform: scale(0.985);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
      #gm-dossier-drawer-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9995;
        background: rgba(8, 11, 19, 0.75);
        backdrop-filter: blur(5px);
        display: none;
        align-items: flex-end;
        justify-content: flex-start;
        padding: 14px;
        box-sizing: border-box;
        width: 100%;
        max-width: 100vw;
        overflow-x: hidden;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }
      #gm-dossier-drawer-backdrop.gm-open {
        display: flex;
      }
      #gm-dossier-drawer-backdrop.gm-align-right {
        justify-content: flex-end;
      }
      #gm-dossier-drawer-backdrop.gm-align-right #gm-dossier-drawer {
        transform-origin: bottom right;
      }
      #gm-dossier-drawer-backdrop.gm-align-left {
        justify-content: flex-start;
      }
      #gm-dossier-drawer-backdrop.gm-align-left #gm-dossier-drawer {
        transform-origin: bottom left;
      }
      #gm-dossier-drawer-backdrop.gm-align-center {
        justify-content: center;
      }
      #gm-dossier-drawer-backdrop.gm-align-center #gm-dossier-drawer {
        transform-origin: bottom center;
      }
      #gm-dossier-drawer {
        background: #0f1624;
        color: #f1f5f9;
        border: 1px solid rgba(212, 175, 55, 0.4);
        border-radius: 16px;
        width: 100%;
        max-width: min(520px, 100%);
        max-height: min(90vh, 100%);
        overflow-y: auto;
        padding: 22px;
        margin: 0;
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.85);
        box-sizing: border-box;
        animation: gm-drawer-rise 0.16s ease-out both;
      }
      @media (prefers-reduced-motion: reduce) {
        #gm-dossier-drawer {
          animation: none;
        }
      }
      .gm-dossier-bar-track {
        width: 100%;
        height: 7px;
        background: #1e293b;
        border-radius: 999px;
        overflow: hidden;
        margin-top: 4px;
      }
      .gm-dossier-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, #d4af37, #fbbf24);
        border-radius: 999px;
        transition: width 0.3s ease;
      }
      #gm-recall-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10000;
        background: rgba(7, 10, 18, 0.88);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }
      @media print {
        #gm-dossier-pill,
        #gm-dossier-drawer-backdrop,
        #gm-recall-modal-backdrop {
          display: none !important;
        }
      }
      @media (max-width: 600px) {
        #gm-dossier-pill {
          left: 10px;
          bottom: 10px;
          padding: 8px 12px;
          font-size: 11.5px;
        }
        #gm-dossier-drawer-backdrop {
          padding: 8px;
          justify-content: center;
        }
        #gm-dossier-drawer {
          padding: 16px;
          max-width: min(520px, 100%);
          max-height: min(92vh, 100%);
        }
      }
      @media (max-width: 767px) {
        body:has(#sticky-mobile-cta) #gm-dossier-pill {
          bottom: 84px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function renderFloatingPill() {
    if (!document.body) return;
    const dossierActive = hasRealActivity();
    const shelf = scanTrophyShelf();
    const habit = scanStudyHabit();
    if (isCleanScreenShareMode() || (!dossierActive && shelf.totalCount === 0 && habit.totalDays === 0)) {
      const existing = document.getElementById('gm-dossier-pill');
      if (existing) existing.remove();
      return;
    }

    injectStyles();
    let pill = document.getElementById('gm-dossier-pill');
    if (!pill) {
      pill = document.createElement('button');
      pill.id = 'gm-dossier-pill';
      pill.type = 'button';
      pill.setAttribute('aria-label', 'Open Candidate Linguistic Dossier and Study Desk Trophy Shelf');
      pill.addEventListener('click', () => openDrawer());
      document.body.appendChild(pill);
    }

    const summary = getSummary();
    const decayingCount = summary.decayingCount;

    pill.textContent = '';

    const iconSpan = document.createElement('span');
    iconSpan.style.color = '#d4af37';
    iconSpan.style.fontSize = '14px';
    iconSpan.textContent = '\u25C8';
    pill.appendChild(iconSpan);

    const bandSpan = document.createElement('span');
    bandSpan.className = 'gm-pill-band';
    bandSpan.textContent = dossierActive ? summary.cefrShort : 'Study Desk';
    pill.appendChild(bandSpan);

    const badgeSpan = document.createElement('span');
    if (dossierActive && decayingCount > 0) {
      badgeSpan.className = 'gm-pill-decay';
      badgeSpan.textContent = `\u26A1 ${decayingCount} Decaying`;
    } else if (shelf.totalCount > 0) {
      badgeSpan.className = 'gm-pill-trophy';
      badgeSpan.textContent = `\u2605 ${shelf.totalCount} ${shelf.totalCount === 1 ? 'Desk' : 'Desks'}`;
    } else if (habit.totalDays > 0) {
      badgeSpan.className = 'gm-pill-trophy';
      badgeSpan.textContent = habit.activeStreak > 0
        ? `\u2605 ${habit.activeStreak}-Day Streak`
        : `\u2605 ${habit.last7Count}/7 Days`;
    } else {
      badgeSpan.className = 'gm-pill-clear';
      badgeSpan.textContent = '\u2713 Vault Clear';
    }
    pill.appendChild(badgeSpan);
  }

  function renderTrophyShelfDom(container) {
    if (!container) return;
    container.textContent = '';

    const shelf = scanTrophyShelf();
    const habit = scanStudyHabit();
    const section = document.createElement('section');
    section.id = 'gm-trophy-shelf';
    section.className = 'gm-trophy-shelf';
    section.setAttribute('aria-labelledby', 'gm-trophy-heading');

    const head = document.createElement('div');
    head.className = 'gm-trophy-head';

    const heading = document.createElement('h4');
    heading.id = 'gm-trophy-heading';
    heading.className = 'gm-trophy-heading';
    heading.textContent = 'Study Desk Trophy Shelf & Personal Bests';
    head.appendChild(heading);

    const countPill = document.createElement('span');
    countPill.className = 'gm-trophy-summary-pill';
    if (shelf.totalCount > 0) {
      const deskWord = shelf.totalCount === 1 ? 'Desk' : 'Desks';
      countPill.textContent = shelf.masteredCount > 0
        ? `${shelf.totalCount} ${deskWord} \u00B7 ${shelf.masteredCount} Mastered`
        : `${shelf.totalCount} ${deskWord}`;
    } else {
      countPill.textContent = 'Ready to Track';
    }
    head.appendChild(countPill);
    section.appendChild(head);

    const habitWrap = document.createElement('div');
    habitWrap.id = 'gm-trophy-habit-strip';
    habitWrap.className = 'gm-habit-strip';
    habitWrap.setAttribute('aria-label', '7-day study habit and active streak');

    const habitTop = document.createElement('div');
    habitTop.className = 'gm-habit-top';

    const habitLabel = document.createElement('span');
    habitLabel.className = 'gm-habit-label';
    habitLabel.textContent = '7-Day Study Habit';
    habitTop.appendChild(habitLabel);

    const streakPill = document.createElement('span');
    streakPill.id = 'gm-trophy-streak-pill';
    streakPill.className = habit.activeStreak > 0
      ? 'gm-habit-streak-pill gm-habit-streak-pill--active'
      : 'gm-habit-streak-pill';
    streakPill.dataset.streak = String(habit.activeStreak);
    streakPill.dataset.last7 = String(habit.last7Count);
    const streakDayWord = habit.activeStreak === 1 ? 'day' : 'days';
    streakPill.textContent = habit.activeStreak > 0
      ? `Active Streak: ${habit.activeStreak} ${streakDayWord} \u00B7 ${habit.last7Count}/7 days`
      : `0-day streak \u00B7 ${habit.last7Count}/7 days`;
    habitTop.appendChild(streakPill);

    const dotsRow = document.createElement('div');
    dotsRow.className = 'gm-habit-dots';
    dotsRow.setAttribute('role', 'list');
    dotsRow.setAttribute('aria-label', `Last 7 days study activity: ${habit.last7Count} of 7 days active`);

    habit.days.forEach((day) => {
      const cell = document.createElement('div');
      cell.className = 'gm-habit-day'
        + (day.active ? ' gm-habit-day--active' : '')
        + (day.isToday ? ' gm-habit-day--today' : '');
      cell.setAttribute('role', 'listitem');
      cell.dataset.date = day.dateKey;
      cell.dataset.active = day.active ? '1' : '0';
      const statusPhrase = day.active
        ? 'Studied'
        : (day.isToday ? 'Not yet studied' : 'No study recorded');
      const dayLabel = `${day.weekdayLong} ${day.readableDate}${day.isToday ? ' (Today)' : ''}: ${statusPhrase}`;
      cell.setAttribute('aria-label', dayLabel);
      cell.setAttribute('title', dayLabel);

      const wd = document.createElement('span');
      wd.className = 'gm-habit-wd';
      wd.setAttribute('aria-hidden', 'true');
      wd.textContent = day.weekdayShort;
      cell.appendChild(wd);

      const dot = document.createElement('span');
      dot.className = 'gm-habit-dot';
      dot.setAttribute('aria-hidden', 'true');
      cell.appendChild(dot);

      dotsRow.appendChild(cell);
    });

    habitWrap.appendChild(habitTop);
    habitWrap.appendChild(dotsRow);
    section.appendChild(habitWrap);

    if (shelf.entries.length > 0) {
      const list = document.createElement('div');
      list.className = 'gm-trophy-list';

      shelf.entries.forEach((entry) => {
        const card = document.createElement('div');
        card.className = entry.mastered ? 'gm-trophy-card gm-trophy-card--mastered' : 'gm-trophy-card';

        const info = document.createElement('div');
        info.className = 'gm-trophy-info';

        const titleRow = document.createElement('div');
        titleRow.className = 'gm-trophy-title-row';

        const titleEl = document.createElement('span');
        titleEl.className = 'gm-trophy-title';
        titleEl.textContent = entry.title;
        titleRow.appendChild(titleEl);

        if (entry.mastered) {
          const badge = document.createElement('span');
          badge.className = 'gm-trophy-badge';
          badge.textContent = '\u2713 Mastered';
          titleRow.appendChild(badge);
        }

        const metricEl = document.createElement('div');
        metricEl.className = 'gm-trophy-metric';
        metricEl.textContent = entry.metric;

        info.appendChild(titleRow);
        info.appendChild(metricEl);

        const openLink = document.createElement('a');
        openLink.className = 'gm-trophy-open';
        openLink.setAttribute('href', resolveSiteHref(entry.href));
        openLink.textContent = 'Open \u2192';

        card.appendChild(info);
        card.appendChild(openLink);
        list.appendChild(card);
      });

      section.appendChild(list);
    } else {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'gm-trophy-empty';

      const emptyText = document.createElement('p');
      emptyText.className = 'gm-trophy-empty-text';
      emptyText.textContent = 'No personal bests saved on this browser yet. Launch any free workbench or grammar game in the Study Lab and your top scores, accuracy, and mastered checklists will collect here automatically.';
      emptyBox.appendChild(emptyText);

      const linksRow = document.createElement('div');
      linksRow.className = 'gm-trophy-empty-links';

      [
        { label: 'Open Free Study Lab \u2192', href: 'lab.html' },
        { label: 'Red-Pen Speedrun \u2192', href: 'red-pen-speedrun.html' },
        { label: 'IELTS & C1 Syntax \u2192', href: 'ielts-c1-syntax-workbench.html' }
      ].forEach((item) => {
        const a = document.createElement('a');
        a.className = 'gm-trophy-open';
        a.setAttribute('href', resolveSiteHref(item.href));
        a.textContent = item.label;
        linksRow.appendChild(a);
      });

      emptyBox.appendChild(linksRow);
      section.appendChild(emptyBox);
    }

    if (shelf.entries.length > 0 || habit.totalDays > 0) {
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.id = 'gm-trophy-copy-report';
      copyBtn.className = 'gm-trophy-copy-btn';
      if (shelf.entries.length === 0) copyBtn.style.marginTop = '10px';
      copyBtn.textContent = 'Copy Full Study Progress Report';

      const copyStatus = document.createElement('div');
      copyStatus.id = 'gm-trophy-copy-status';
      copyStatus.className = 'gm-trophy-copy-status';
      copyStatus.setAttribute('role', 'status');
      copyStatus.setAttribute('aria-live', 'polite');

      let resetTimer = null;
      copyBtn.addEventListener('click', () => {
        const report = buildProgressReport();
        copyTextWithFallback(report, (ok) => {
          const existingTa = section.querySelector('.gm-trophy-fallback-ta');
          if (ok) {
            if (existingTa) existingTa.remove();
            copyBtn.textContent = '\u2713 Copied!';
            copyStatus.textContent = 'Copied! Paste this into your Preply message or email before our lesson.';
          } else {
            copyBtn.textContent = 'Select & Copy Below';
            copyStatus.textContent = 'Clipboard permission blocked here. Press Ctrl+C (or tap Copy) on the selected report below.';
            const ta = existingTa || document.createElement('textarea');
            ta.className = 'gm-trophy-fallback-ta';
            ta.setAttribute('readonly', '');
            ta.setAttribute('aria-label', 'Full Study Progress Report');
            ta.value = report;
            if (!existingTa) section.appendChild(ta);
            ta.focus();
            ta.select();
          }
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            copyBtn.textContent = 'Copy Full Study Progress Report';
          }, 2400);
        });
      });

      section.appendChild(copyBtn);
      section.appendChild(copyStatus);
    }

    if (shelf.recent.length > 0) {
      const recentWrap = document.createElement('div');
      recentWrap.className = 'gm-trophy-recent';

      const recentLbl = document.createElement('div');
      recentLbl.className = 'gm-trophy-recent-label';
      recentLbl.textContent = 'Recently Opened in Study Lab';
      recentWrap.appendChild(recentLbl);

      const recentList = document.createElement('div');
      recentList.className = 'gm-trophy-recent-list';

      shelf.recent.forEach((item) => {
        const a = document.createElement('a');
        a.className = 'gm-trophy-recent-link';
        a.setAttribute('href', resolveSiteHref(item.href));
        a.textContent = `${item.title} \u2192`;
        recentList.appendChild(a);
      });

      recentWrap.appendChild(recentList);
      section.appendChild(recentWrap);
    }

    container.appendChild(section);
  }

  function renderDrawerContent() {
    const backdrop = document.getElementById('gm-dossier-drawer-backdrop');
    if (!backdrop) return;
    const summary = getSummary();
    const decayingCount = summary.decayingCount;

    const axisBarsHtml = RADAR_AXES.map((ax, idx) => {
      const pct = getAxisAccuracy(idx);
      const pctLabel = pct === null ? 'Not tested yet' : `${pct}%`;
      const barWidth = pct === null ? 0 : pct;
      return `
        <div style="margin-bottom:9px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;color:#cbd5e1;font-weight:600;">
            <span>${ax.label}</span>
            <span style="color:${pct === null ? '#94a3b8' : '#fbbf24'};">${pctLabel}</span>
          </div>
          <div class="gm-dossier-bar-track">
            <div class="gm-dossier-bar-fill" style="width:${barWidth}%;"></div>
          </div>
        </div>
      `;
    }).join('');

    const granularPillsHtml = Object.keys(CATEGORIES)
      .map((k) => {
        const cat = CATEGORIES[k];
        const pct = getCategoryAccuracy(k);
        const pctHtml =
          pct === null
            ? `<strong style="color:#94a3b8;">Not tested yet</strong>`
            : `<strong style="color:#fbbf24;">${pct}%</strong>`;
        return `<span style="font-size:11px;background:#1e293b;border:1px solid #334155;color:#cbd5e1;padding:3px 8px;border-radius:6px;">${cat.shortLabel}: ${pctHtml}</span>`;
      })
      .join('');

    const decayBanner =
      decayingCount > 0
        ? `<button type="button" id="gm-dossier-decay-banner" style="width:100%;text-align:left;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.45);color:#fde68a;padding:10px 12px;border-radius:10px;font-size:12.5px;font-weight:700;cursor:pointer;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;">
             <span>⚡ ${decayingCount} C2 Structure${decayingCount === 1 ? '' : 's'} Decaying: Run 90-Second Recall Drill</span>
             <span style="color:#fbbf24;">Start &rarr;</span>
           </button>`
        : `<div style="background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);color:#a7f3d0;padding:9px 12px;border-radius:10px;font-size:12px;margin-bottom:14px;">
             ✓ Ebbinghaus Mistake Vault stabilised. You can still run a 90-second speed review anytime.
           </div>`;

    const drawer = document.getElementById('gm-dossier-drawer');
    if (!drawer) return;

    drawer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;border-bottom:1px solid #1e293b;padding-bottom:10px;">
        <div>
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#d4af37;font-weight:700;">
            Candidate Linguistic Dossier &bull; ${summary.code}
          </div>
          <h3 style="margin:3px 0 0 0;font-size:18px;font-weight:800;color:#ffffff;">
            ${summary.cefrBand}
          </h3>
        </div>
        <button type="button" id="gm-dossier-close" aria-label="Close Dossier" style="background:none;border:none;color:#94a3b8;font-size:22px;line-height:1;cursor:pointer;padding:2px 6px;">&times;</button>
      </div>

      ${decayBanner}

      <div style="display:grid;grid-template-columns:1fr;gap:14px;margin-bottom:14px;">
        <div style="background:#162032;border:1px solid #1e293b;border-radius:12px;padding:12px;">
          ${buildRadarSvg()}
        </div>
        <div style="background:#162032;border:1px solid #1e293b;border-radius:12px;padding:12px;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#94a3b8;font-weight:700;margin-bottom:8px;">
            4-Axis Syntactic &amp; Lexical Readiness
          </div>
          ${axisBarsHtml}
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">
            ${granularPillsHtml}
          </div>
        </div>
      </div>

      <button type="button" id="gm-dossier-run-drill" style="width:100%;background:linear-gradient(135deg,#d4af37,#b48a1e);color:#0b0f19;border:none;padding:12px 14px;border-radius:10px;font-size:13.5px;font-weight:800;cursor:pointer;margin-bottom:12px;box-shadow:0 4px 14px rgba(212,175,55,0.28);">
        ⚡ Run 90-Second Recall Drill (Mistake Vault)
      </button>

      <div style="display:flex;gap:8px;margin-bottom:14px;">
        <button type="button" id="gm-dossier-copy-code" style="flex:1;background:#1e293b;border:1px solid #334155;color:#e2e8f0;padding:8px 10px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;">
          📋 Copy Dossier (${summary.code})
        </button>
        <button type="button" id="gm-dossier-export-json" style="background:#1e293b;border:1px solid #334155;color:#cbd5e1;padding:8px 12px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;">
          ⬇️ Export JSON
        </button>
      </div>

      <div id="gm-trophy-shelf-slot"></div>

      <div style="background:#162032;border:1px solid #26354d;border-radius:10px;padding:12px;margin-bottom:14px;">
        <div style="font-size:12px;font-weight:700;color:#f8fafc;margin-bottom:6px;">
          📩 Save CEFR Diagnostic Report &amp; Unlock C1/C2 Study Pack
        </div>
        <form id="gm-dossier-email-form" action="https://formspree.io/f/mvkgrwvj" method="POST" style="display:flex;gap:6px;">
          <input type="email" id="gm-dossier-email-input" name="email" required placeholder="Enter your email address..." value="${escapeHtml(state.savedEmail || '')}" style="flex:1;background:#0f1624;border:1px solid #334155;color:#f8fafc;padding:8px 10px;border-radius:7px;font-size:12.5px;" />
          <button type="submit" style="background:#2563eb;color:#ffffff;border:none;padding:8px 12px;border-radius:7px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;">
            Save &amp; Unlock
          </button>
        </form>
        <div id="gm-dossier-email-status" role="status" style="font-size:11.5px;color:#34d399;margin-top:6px;line-height:1.45;display:${state.savedEmail ? 'block' : 'none'};">
          ✓ Diagnostic linked to <strong>${escapeHtml(state.savedEmail)}</strong>. <a href="cpe-inversion.html" style="color:#fbbf24;text-decoration:underline;">Open C1/C2 Inversion Intensive Pack &rarr;</a>
        </div>
      </div>

      <div style="background:rgba(37,99,235,0.12);border:1px solid rgba(59,130,246,0.4);border-radius:12px;padding:14px;">
        <p style="margin:0 0 10px 0;font-size:12.5px;line-height:1.5;color:#e2e8f0;">
          ${summary.weakestSkill && summary.weakestAccuracy !== null
            ? `Your Lab results show a <strong style="color:#fbbf24;">${summary.weakestAccuracy}%</strong> accuracy rate on <strong style="color:#ffffff;">${escapeHtml(summary.weakestSkill)}</strong>. `
            : ''}Book a free 15-minute diagnostic call or send an essay for a 48-hour written audit (&pound;19):
        </p>
        <div style="display:grid;gap:8px;">
          <a href="index.html?offer=free_diagnostic_15&amp;dossier=${encodeURIComponent(summary.code)}#cal-booking-box"
             id="gm-dossier-book-cta"
             style="display:block;text-align:center;background:#2563eb;color:#ffffff;font-weight:700;padding:11px 14px;border-radius:9px;text-decoration:none;font-size:13.5px;">
            Book Free 15-Min Diagnostic Call (&pound;0) &rarr;
          </a>
          <a href="index.html?offer=async_essay_audit_19&amp;dossier=${encodeURIComponent(summary.code)}#enquiry-card"
             id="gm-dossier-audit-cta"
             style="display:block;text-align:center;background:#1e293b;border:1px solid #10b981;color:#a7f3d0;font-weight:700;padding:10px 14px;border-radius:9px;text-decoration:none;font-size:13px;">
            Order 48h Written Essay Audit (&pound;19) &rarr;
          </a>
          <a href="index.html?tier=waitlist_free&amp;dossier=${encodeURIComponent(summary.code)}#enquiry-card"
             id="gm-dossier-free-cta"
             style="display:block;text-align:center;color:#93c5fd;font-weight:600;padding:4px 8px;text-decoration:underline;font-size:12px;">
            Or send 1 short paragraph for a free 24h red-pen note &rarr;
          </a>
        </div>
      </div>
    `;

    const trophySlot = document.getElementById('gm-trophy-shelf-slot');
    if (trophySlot) renderTrophyShelfDom(trophySlot);

    const closeBtn = document.getElementById('gm-dossier-close');
    if (closeBtn) closeBtn.onclick = closeDrawer;

    const drillBtn = document.getElementById('gm-dossier-run-drill');
    if (drillBtn) {
      drillBtn.onclick = () => {
        closeDrawer();
        openRecallDrill();
      };
    }

    const bannerBtn = document.getElementById('gm-dossier-decay-banner');
    if (bannerBtn) {
      bannerBtn.onclick = () => {
        closeDrawer();
        openRecallDrill();
      };
    }

    const copyBtn = document.getElementById('gm-dossier-copy-code');
    if (copyBtn) {
      copyBtn.onclick = () => {
        const focusText = summary.weakestSkill && summary.weakestAccuracy !== null
          ? `${summary.weakestSkill} (${summary.weakestAccuracy}%)`
          : 'Not tested yet';
        const overallText = summary.overallAccuracy !== null ? `${summary.overallAccuracy}%` : 'Not tested yet';
        const text = `GarethEnglish Candidate Dossier: ${summary.code} | ${summary.cefrBand} | Focus Area: ${focusText} | Overall Accuracy: ${overallText}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
        copyBtn.textContent = `✓ Copied ${summary.code}`;
        setTimeout(() => {
          copyBtn.textContent = `📋 Copy Dossier (${summary.code})`;
        }, 2200);
      };
    }

    const exportBtn = document.getElementById('gm-dossier-export-json');
    if (exportBtn) {
      exportBtn.onclick = () => {
        const payload = JSON.stringify({ summary, state }, null, 2);
        try {
          const blob = new Blob([payload], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${summary.code.toLowerCase()}-dossier.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
        } catch (_) {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(payload).catch(() => {});
          }
        }
      };
    }

    const emailForm = document.getElementById('gm-dossier-email-form');
    if (emailForm) {
      emailForm.onsubmit = async (e) => {
        e.preventDefault();
        if (emailForm.dataset.submitting === 'true') return;
        const input = document.getElementById('gm-dossier-email-input');
        const submitBtn = emailForm.querySelector('button[type="submit"]');
        const statusEl = document.getElementById('gm-dossier-email-status');
        const email = input ? input.value.trim() : '';
        if (!email) return;

        emailForm.dataset.submitting = 'true';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Saving...';
        }

        let lastFreeTool = 'direct';
        let aiReferrer = '';
        try {
          lastFreeTool = localStorage.getItem('gm_last_free_tool') || 'direct';
          aiReferrer = sessionStorage.getItem('gm_ai_referrer') || localStorage.getItem('gm_ai_referrer') || '';
        } catch (_) {}

        const formData = typeof FormData === 'function' ? new FormData() : null;
        if (formData) {
          const overallVal = summary.overallAccuracy !== null ? `${summary.overallAccuracy}%` : 'Not tested yet';
          const weakestVal = summary.weakestSkill && summary.weakestAccuracy !== null
            ? `${summary.weakestSkill} (${summary.weakestAccuracy}%)`
            : 'Not tested yet';
          const strongestVal = summary.strongestSkill && summary.strongestAccuracy !== null
            ? `${summary.strongestSkill} (${summary.strongestAccuracy}%)`
            : 'Not tested yet';
          formData.append('email', email);
          formData.append('_subject', `Candidate Dossier Saved: ${summary.code} (${summary.cefrShort})`);
          formData.append('form_source', 'candidate_dossier_drawer');
          formData.append('dossier_code', summary.code);
          formData.append('cefr_band', summary.cefrBand);
          formData.append('overall_accuracy', overallVal);
          formData.append('weakest_skill', weakestVal);
          formData.append('strongest_skill', strongestVal);
          formData.append('games_completed', String(summary.gamesCompleted || 0));
          formData.append('drills_completed', String(summary.drillsCompleted || 0));
          formData.append('last_free_tool', lastFreeTool);
          if (aiReferrer) formData.append('ai_referrer', aiReferrer);
          formData.append('page_path', window.location.pathname || '');
        }

        try {
          if (typeof window.fetch !== 'function') throw new Error('Fetch unavailable');
          const response = await window.fetch('https://formspree.io/f/mvkgrwvj', {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: formData
          });
          if (!response || !response.ok) {
            throw new Error('Could not send dossier');
          }

          state.savedEmail = email;
          saveState();
          window.trackFunnelEvent?.('dossier_email_saved', {
            code: summary.code,
            cefrBand: summary.cefrBand,
            weakestSkill: summary.weakestSkill
          });
          if (statusEl) {
            statusEl.style.color = '#34d399';
            statusEl.style.display = 'block';
            statusEl.innerHTML = `✓ Diagnostic sent &amp; saved for <strong>${escapeHtml(email)}</strong>. <a href="cpe-inversion.html" style="color:#fbbf24;text-decoration:underline;">Access C1/C2 Inversion Intensive Pack &rarr;</a>`;
          }
        } catch (_) {
          if (statusEl) {
            const mailSubject = encodeURIComponent(`Candidate Dossier ${summary.code} (${summary.cefrShort})`);
            statusEl.style.color = '#fca5a5';
            statusEl.style.display = 'block';
            statusEl.innerHTML = `Could not send automatically: your email is still in the box above. Please try again, email <a href="mailto:gareth@garethenglish.com?subject=${mailSubject}" style="color:#fca5a5;text-decoration:underline;">gareth@garethenglish.com</a>, or <a href="cpe-inversion.html" style="color:#fbbf24;text-decoration:underline;">open the C1/C2 Inversion Pack &rarr;</a>`;
          }
        } finally {
          delete emailForm.dataset.submitting;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Save & Unlock';
          }
        }
      };
    }

    const bindDossierCta = (id, target) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.onclick = () => {
        window.trackFunnelEvent?.('dossier_cta_clicked', {
          code: summary.code,
          target,
          weakestSkill: summary.weakestSkill,
          weakestAccuracy: summary.weakestAccuracy
        });
      };
    };
    bindDossierCta('gm-dossier-book-cta', 'free_diagnostic_15');
    bindDossierCta('gm-dossier-audit-cta', 'async_essay_audit_19');
    bindDossierCta('gm-dossier-free-cta', 'waitlist_free');
  }

  function syncDrawerAlignment(backdrop) {
    const el = backdrop || document.getElementById('gm-dossier-drawer-backdrop');
    if (!el) return 'left';
    const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
    let align = 'left';
    if (vw <= 600) {
      align = 'center';
    } else {
      const pill = document.getElementById('gm-dossier-pill');
      if (pill) {
        const rect = pill.getBoundingClientRect();
        if (rect.width > 0 && rect.left > vw / 2) {
          align = 'right';
        }
      } else {
        try {
          const cs = window.getComputedStyle(el);
          if (cs && cs.justifyContent === 'flex-end') align = 'right';
        } catch (_) {}
      }
    }
    el.classList.toggle('gm-align-right', align === 'right');
    el.classList.toggle('gm-align-left', align === 'left');
    el.classList.toggle('gm-align-center', align === 'center');
    el.setAttribute('data-align', align);
    el.style.justifyContent = align === 'right' ? 'flex-end' : (align === 'center' ? 'center' : 'flex-start');
    return align;
  }

  function openDrawer() {
    injectStyles();
    let backdrop = document.getElementById('gm-dossier-drawer-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'gm-dossier-drawer-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-label', 'Candidate Linguistic Dossier');
      backdrop.innerHTML = `<div id="gm-dossier-drawer"></div>`;
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeDrawer();
      });
      document.body.appendChild(backdrop);
    }
    renderDrawerContent();
    syncDrawerAlignment(backdrop);
    backdrop.classList.add('gm-open');
    window.trackFunnelEvent?.('dossier_drawer_opened', { code: getDossierCode() });
  }

  function closeDrawer() {
    const backdrop = document.getElementById('gm-dossier-drawer-backdrop');
    if (backdrop) backdrop.classList.remove('gm-open');
  }

  function normalizeAnswer(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[.,!?;:"']/g, '')
      .replace(/\b(realize)\b/g, 'realise')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function openRecallDrill() {
    injectStyles();
    const existing = document.getElementById('gm-recall-modal-backdrop');
    if (existing) existing.remove();

    const decaying = getDecayingMistakes();
    const queue = (decaying.length > 0 ? decaying : state.mistakeVault.slice(0, 3)).map((item) => ({ ...item }));
    if (queue.length === 0) {
      queue.push(...getStarterMistakes().map((item) => ({ ...item })));
    }

    let currentIdx = 0;
    let stabilisedCount = 0;
    let remainingSec = 90;
    let timerId = null;

    const backdrop = document.createElement('div');
    backdrop.id = 'gm-recall-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', '90-Second Ebbinghaus Recall Drill');
    document.body.appendChild(backdrop);

    const stopTimer = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    };

    const closeDrill = () => {
      stopTimer();
      if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
      notifyAndRefresh();
    };

    const formatTime = (sec) => {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `0${m}:${s < 10 ? '0' + s : s}`;
    };

    const renderSummaryView = (timedOut) => {
      stopTimer();
      state.drillsCompleted = (state.drillsCompleted || 0) + 1;
      recordStudyDay();
      saveState();
      notifyAndRefresh();
      const summary = getSummary();

      backdrop.innerHTML = `
        <div style="background:#0f1624;border:1px solid #d4af37;border-radius:16px;max-width:540px;width:100%;padding:26px;color:#f8fafc;box-shadow:0 25px 60px rgba(0,0,0,0.85);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span style="background:rgba(212,175,55,0.18);color:#fbbf24;font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:999px;text-transform:uppercase;letter-spacing:0.06em;">
              ${timedOut ? '⏱️ 90s Recall Clock Complete' : '✓ Ebbinghaus Vault Updated'}
            </span>
            <button type="button" id="gm-drill-close-end" style="background:none;border:none;color:#94a3b8;font-size:24px;cursor:pointer;">&times;</button>
          </div>
          <h3 style="font-size:22px;font-weight:800;margin:0 0 8px 0;color:#ffffff;">
            ${stabilisedCount}/${queue.length} C1/C2 Structures Stabilised
          </h3>
          <p style="font-size:13.5px;color:#cbd5e1;margin:0 0 16px 0;line-height:1.5;">
            Updated Execution Band: <strong style="color:#fbbf24;">${summary.cefrBand}</strong> &bull; Dossier Code: <code style="color:#93c5fd;">${summary.code}</code>
          </p>
          <div style="background:#162032;border-left:4px solid #d4af37;padding:12px 14px;border-radius:8px;margin-bottom:18px;font-size:13px;line-height:1.5;color:#e2e8f0;">
            Spaced repetition locks syntactic frames into working memory; now let's make sure you deploy them naturally under live speaking and essay pressure.
          </div>
          <div style="display:grid;gap:10px;">
            <a href="index.html?offer=free_diagnostic_15&amp;dossier=${encodeURIComponent(summary.code)}#cal-booking-box"
               style="display:block;text-align:center;background:#2563eb;color:#ffffff;font-weight:700;padding:13px;border-radius:10px;text-decoration:none;font-size:14px;">
              Book Free 15-Min Diagnostic Call (&pound;0) &rarr;
            </a>
            <button type="button" id="gm-drill-open-dossier" style="background:#1e293b;border:1px solid #334155;color:#e2e8f0;font-weight:600;padding:11px;border-radius:10px;cursor:pointer;font-size:13px;">
              Inspect Full Radar Dossier
            </button>
          </div>
        </div>
      `;

      const closeEnd = document.getElementById('gm-drill-close-end');
      if (closeEnd) closeEnd.onclick = closeDrill;
      const openDosBtn = document.getElementById('gm-drill-open-dossier');
      if (openDosBtn) {
        openDosBtn.onclick = () => {
          closeDrill();
          openDrawer();
        };
      }
    };

    const renderCard = () => {
      if (currentIdx >= queue.length) {
        renderSummaryView(false);
        return;
      }
      const item = queue[currentIdx];
      const catInfo = CATEGORIES[item.category] || CATEGORIES.inversion;
      const words = item.targetAnswer.split(/\s+/);
      const distractors = ['having', 'been', 'had', 'would', 'much', 'little'].filter(
        (w) => !words.map((x) => x.toLowerCase()).includes(w)
      );
      const chipPool = [...words, ...distractors.slice(0, 2)].sort((a, b) => a.localeCompare(b));

      backdrop.innerHTML = `
        <div style="background:#0f1624;border:1px solid rgba(212,175,55,0.5);border-radius:16px;max-width:560px;width:100%;padding:24px;color:#f8fafc;box-shadow:0 25px 60px rgba(0,0,0,0.88);box-sizing:border-box;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span style="font-size:11.5px;font-weight:700;color:#d4af37;text-transform:uppercase;letter-spacing:0.06em;">
              Mistake Vault ${currentIdx + 1} of ${queue.length} &bull; ${catInfo.shortLabel}
            </span>
            <div style="display:flex;align-items:center;gap:10px;">
              <span id="gm-drill-timer" style="background:#1e293b;border:1px solid #475569;color:#fbbf24;font-family:monospace;font-size:13px;font-weight:700;padding:3px 9px;border-radius:6px;">
                ⏱️ ${formatTime(remainingSec)}
              </span>
              <button type="button" id="gm-drill-close" aria-label="Close Recall Drill" style="background:none;border:none;color:#94a3b8;font-size:22px;cursor:pointer;">&times;</button>
            </div>
          </div>

          <div style="background:#162032;border:1px solid #26354d;border-radius:10px;padding:13px;margin-bottom:12px;">
            <div style="font-size:11px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">Original Prompt</div>
            <div style="font-size:14px;color:#e2e8f0;line-height:1.45;">"${escapeHtml(item.prompt)}"</div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;gap:6px;">
            <span style="background:rgba(212,175,55,0.16);border:1px solid #d4af37;color:#fde68a;font-family:monospace;font-size:12px;font-weight:700;padding:4px 10px;border-radius:6px;">
              KEYWORD: ${escapeHtml(item.keyword)} (Unchanged &bull; 3–6 words)
            </span>
            <span style="font-size:11.5px;color:#94a3b8;">Tap chips or type below</span>
          </div>

          <div style="font-size:14.5px;color:#ffffff;font-weight:600;margin-bottom:12px;line-height:1.5;background:#111827;padding:12px;border-radius:8px;border:1px dashed #334155;">
            ${escapeHtml(item.frame || item.prompt)}
          </div>

          <div id="gm-drill-chips" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
            ${chipPool
              .map((w) => {
                const safeW = escapeHtml(w);
                return `<button type="button" class="gm-chip-btn" data-word="${safeW}" style="background:#1e293b;border:1px solid #475569;color:#f1f5f9;padding:5px 10px;border-radius:6px;font-size:12.5px;cursor:pointer;">${safeW}</button>`;
              })
              .join('')}
          </div>

          <div style="display:flex;gap:8px;margin-bottom:12px;">
            <input type="text" id="gm-drill-input" autocomplete="off" placeholder="Type the 3–6 word transformation..." style="flex:1;background:#090d16;border:1px solid #475569;color:#ffffff;padding:10px 12px;border-radius:8px;font-size:14px;" />
            <button type="button" id="gm-drill-check" style="background:#d4af37;color:#0b0f19;border:none;padding:10px 16px;border-radius:8px;font-weight:800;font-size:13px;cursor:pointer;">
              Check
            </button>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;">
            <button type="button" id="gm-drill-reveal" style="background:none;border:none;color:#93c5fd;font-size:12.5px;cursor:pointer;text-decoration:underline;padding:0;">
              👁️ Reveal Cambridge Model
            </button>
            <button type="button" id="gm-drill-clear" style="background:none;border:none;color:#94a3b8;font-size:12px;cursor:pointer;padding:0;">
              Clear Input
            </button>
          </div>

          <div id="gm-drill-feedback" style="display:none;margin-top:14px;padding:13px;border-radius:10px;font-size:13px;line-height:1.5;"></div>
        </div>
      `;

      const inputEl = document.getElementById('gm-drill-input');
      const checkBtn = document.getElementById('gm-drill-check');
      const revealBtn = document.getElementById('gm-drill-reveal');
      const clearBtn = document.getElementById('gm-drill-clear');
      const closeBtn = document.getElementById('gm-drill-close');
      const feedbackEl = document.getElementById('gm-drill-feedback');

      if (closeBtn) closeBtn.onclick = closeDrill;
      if (inputEl) inputEl.focus();

      backdrop.querySelectorAll('.gm-chip-btn').forEach((btn) => {
        btn.onclick = () => {
          const w = btn.getAttribute('data-word');
          if (!inputEl) return;
          inputEl.value = (inputEl.value.trim() ? inputEl.value.trim() + ' ' : '') + w;
          inputEl.focus();
        };
      });

      if (clearBtn) {
        clearBtn.onclick = () => {
          if (inputEl) {
            inputEl.value = '';
            inputEl.focus();
          }
        };
      }

      let resolved = false;
      const evaluate = (revealed) => {
        if (resolved) {
          currentIdx += 1;
          renderCard();
          return;
        }
        const rawUser = inputEl ? inputEl.value : '';
        const normUser = normalizeAnswer(rawUser);
        const accepted = (item.acceptedAnswers || [item.targetAnswer]).map(normalizeAnswer);
        const isCorrect = !revealed && accepted.includes(normUser);
        resolved = true;

        // Update Ebbinghaus schedule in state.mistakeVault
        const vaultItem = state.mistakeVault.find((m) => m.id === item.id);
        if (isCorrect) {
          stabilisedCount += 1;
          if (vaultItem) {
            vaultItem.repetitions = (vaultItem.repetitions || 0) + 1;
            vaultItem.intervalMs = DAY_MS * Math.pow(2.2, vaultItem.repetitions);
            vaultItem.nextReview = Date.now() + vaultItem.intervalMs;
          }
          if (state.skills[item.category]) {
            state.skills[item.category].attempts += 1;
            state.skills[item.category].correct += 1;
            state.skills[item.category].lastUpdated = new Date().toISOString();
          }
        } else {
          if (vaultItem) {
            vaultItem.repetitions = 1;
            vaultItem.intervalMs = DAY_MS * 0.5;
            vaultItem.nextReview = Date.now() + DAY_MS * 0.5;
          }
          if (state.skills[item.category]) {
            state.skills[item.category].attempts += 1;
            state.skills[item.category].lastUpdated = new Date().toISOString();
          }
        }
        saveState();

        if (feedbackEl) {
          feedbackEl.style.display = 'block';
          feedbackEl.style.background = isCorrect ? 'rgba(16,185,129,0.14)' : 'rgba(245,158,11,0.14)';
          feedbackEl.style.border = isCorrect ? '1px solid rgba(16,185,129,0.45)' : '1px solid rgba(245,158,11,0.45)';
          const nextDays = vaultItem ? Math.max(1, Math.round((vaultItem.intervalMs || DAY_MS) / DAY_MS)) : 2;
          feedbackEl.innerHTML = `
            <div style="font-weight:800;color:${isCorrect ? '#34d399' : '#fbbf24'};margin-bottom:4px;">
              ${isCorrect ? `✓ Spot on! Next Ebbinghaus review scheduled in ${nextDays} days.` : `Cambridge Model: "${escapeHtml(item.targetAnswer)}"`}
            </div>
            <div style="color:#e2e8f0;margin-bottom:10px;">${escapeHtml(item.explanation)}</div>
            <button type="button" id="gm-drill-next" style="background:#2563eb;color:#ffffff;border:none;padding:8px 14px;border-radius:7px;font-weight:700;font-size:12.5px;cursor:pointer;">
              ${currentIdx + 1 < queue.length ? 'Next Decaying Structure &rarr;' : 'Finish Recall Drill &rarr;'}
            </button>
          `;
          const nextBtn = document.getElementById('gm-drill-next');
          if (nextBtn) {
            nextBtn.onclick = () => {
              currentIdx += 1;
              renderCard();
            };
            nextBtn.focus();
          }
        }
        if (checkBtn) {
          checkBtn.textContent = currentIdx + 1 < queue.length ? 'Next →' : 'Finish →';
        }
      };

      if (checkBtn) checkBtn.onclick = () => evaluate(false);
      if (revealBtn) revealBtn.onclick = () => evaluate(true);
      if (inputEl) {
        inputEl.onkeydown = (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            evaluate(false);
          }
        };
      }
    };

    timerId = setInterval(() => {
      remainingSec -= 1;
      const timerEl = document.getElementById('gm-drill-timer');
      if (timerEl) timerEl.textContent = `⏱️ ${formatTime(Math.max(0, remainingSec))}`;
      if (remainingSec <= 0) {
        renderSummaryView(true);
      }
    }, 1000);

    renderCard();
    window.trackFunnelEvent?.('recall_drill_started', { decayingCount: decaying.length });
  }

  function notifyAndRefresh() {
    renderFloatingPill();
    const backdrop = document.getElementById('gm-dossier-drawer-backdrop');
    if (backdrop && backdrop.classList.contains('gm-open')) {
      renderDrawerContent();
      syncDrawerAlignment(backdrop);
    }
    rewriteBookingLinks();
    try {
      window.dispatchEvent(new CustomEvent('gm:dossier-updated', { detail: getSummary() }));
    } catch (_) {}
  }

  const api = {
    getState: () => state,
    getSummary,
    getDossierCode,
    getDecayingMistakes,
    getWeakestSkill,
    getTrophyShelf: scanTrophyShelf,
    getStudyHabit: scanStudyHabit,
    recordStudyDay,
    buildProgressReport,
    refresh: notifyAndRefresh,
    recordAttempt,
    recordGameCompletion,
    addMistake,
    openDrawer,
    closeDrawer,
    openRecallDrill,
    rewriteBookingLinks,
    saveEmail: (email) => {
      if (!email) return false;
      state.savedEmail = String(email).trim();
      saveState();
      notifyAndRefresh();
      return true;
    }
  };

  window.CandidateDossier = api;

  const init = () => {
    saveState();
    renderFloatingPill();
    rewriteBookingLinks();
    const refreshFromExternal = () => {
      renderFloatingPill();
      const backdrop = document.getElementById('gm-dossier-drawer-backdrop');
      if (backdrop && backdrop.classList.contains('gm-open')) {
        renderDrawerContent();
        syncDrawerAlignment(backdrop);
      }
    };
    window.addEventListener('storage', refreshFromExternal);
    window.addEventListener('gm:gothic-units-updated', refreshFromExternal);
    window.addEventListener('gm:study-days-updated', refreshFromExternal);
    window.addEventListener('resize', () => {
      const backdrop = document.getElementById('gm-dossier-drawer-backdrop');
      if (backdrop && backdrop.classList.contains('gm-open')) {
        syncDrawerAlignment(backdrop);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const backdrop = document.getElementById('gm-dossier-drawer-backdrop');
        if (backdrop && backdrop.classList.contains('gm-open')) {
          closeDrawer();
        }
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
