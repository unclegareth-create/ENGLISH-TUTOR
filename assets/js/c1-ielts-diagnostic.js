/* ==========================================================================
   GarethEnglish.com: 5-Minute Belfast-Desk Writing & Speaking Diagnostic
   Deterministic client-side logic for c1-ielts-diagnostic.html.
   Zero external dependencies. Zero browser TTS. Strict UTF-8.
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- Track Profiles ---------- */
  const TRACKS = {
    ielts: {
      id: 'ielts',
      label: 'IELTS Academic (7.0 to 8.0)',
      shortLabel: 'IELTS Academic',
      targetHint: 'Crossing the Band 6.5/7.0 ceiling in Writing and Speaking.',
      deskNote:
        'For IELTS 7.0 to 8.0, examiners rarely reward rare vocabulary when basic agreement, Task 1 overviews, or past-tense speaking control keep slipping. Clean accuracy plus three or four well-placed C1 frames does the heavy lifting.'
    },
    cae: {
      id: 'cae',
      label: 'Cambridge C1 Advanced (CAE)',
      shortLabel: 'Cambridge C1 (CAE)',
      targetHint: 'Securing steady Grade B/A control across Writing, Speaking, and Use of English.',
      deskNote:
        'At Cambridge C1 Advanced, your register and sentence control are judged together. Tightening indirect questions, cleft structures, and small accuracy slips turns a borderline 180 pass into a comfortable 195+ score.'
    },
    cpe: {
      id: 'cpe',
      label: 'Cambridge C2 Proficiency (CPE)',
      shortLabel: 'Cambridge C2 (CPE)',
      targetHint: 'Economy of phrasing, subtle register control, and effortless spoken accuracy.',
      deskNote:
        'At C2 Proficiency, ornate textbook phrases usually work against you. Examiners look for crisp, economical sentences where every clause earns its place and spoken fluency stays steady under follow-up questioning.'
    },
    exec: {
      id: 'exec',
      label: 'Executive C1 Fluency',
      shortLabel: 'Executive Fluency',
      targetHint: 'Clear, decisive emails, client briefings, and calm spoken precision.',
      deskNote:
        'In senior meetings and written updates, authority comes from plain, accurate phrasing rather than stiff exam linkers. Fixing indirect question order, spoken tense drift, and bloated wording makes you sound noticeably calmer and sharper.'
    }
  };

  /* ---------- 6-Item Authentic Red-Pen Triage Clinic ---------- */
  const CLINIC_ITEMS = [
    {
      id: 'gerund-subject',
      num: 1,
      axis: 'accuracy',
      category: 'Accuracy & Agreement',
      context: 'IELTS Task 2 / CAE Essay',
      title: 'The Singular Gerund Subject Trap',
      prompt: 'Inspect the highlighted verb in this candidate sentence:',
      excerptBefore: 'Reducing private car journeys across major European cities ',
      excerptFocus: 'have lowered',
      excerptAfter: ' inner-city emissions over the past decade.',
      options: [
        {
          id: 'a',
          label: 'Change "have lowered" to "has lowered" because the real subject is the single activity "Reducing...".',
          correct: true
        },
        {
          id: 'b',
          label: 'Change "cities" to "city" so the noun closest to the verb matches "have".',
          correct: false
        },
        {
          id: 'c',
          label: 'Leave it as written: "journeys" and "cities" are plural, so "have lowered" is accurate.',
          correct: false
        }
      ],
      delText: 'Reducing private car journeys across major European cities have lowered',
      insText: 'Reducing private car journeys across major European cities has lowered',
      tailText: ' inner-city emissions over the past decade.',
      blueprint: '[Gerund (-ing) + Plural Object / Prepositional Phrase] + Singular Verb (is / has / leads to)',
      verdictRight: 'Spot on. You ignored the plural decoy ("cities") and matched the verb to the single action ("Reducing").',
      verdictWrong: 'Close, but the plural words "journeys" and "cities" are inside the phrase. The head subject is one single action ("Reducing..."), so the verb must be singular ("has lowered").',
      deepNote:
        'Examiners see proximity attraction on almost every second Band 6.5 script. When two plural nouns sit right before the verb, your eye reaches for "have" or "are". Quick desk check: swap the whole opening phrase for "It". You would say "It has lowered", never "It have lowered".',
      drillKey: 'proofread-sniper'
    },
    {
      id: 'task1-overview',
      num: 2,
      axis: 'structure',
      category: 'Task Framing & Overview',
      context: 'IELTS Academic Task 1',
      title: 'The Task 1 Overview Raw-Figure Trap',
      prompt: 'A candidate writes this sentence as their Task 1 Overview paragraph:',
      excerptBefore: '"',
      excerptFocus: 'Overall, solar power rose from 12.4% in 2010 to 38.7% in 2024, while coal dropped from 41.2% to 14.9% over the same period.',
      excerptAfter: '"',
      options: [
        {
          id: 'a',
          label: 'Strong overview: quoting exact percentages early proves you read the chart carefully.',
          correct: false
        },
        {
          id: 'b',
          label: 'Cut the raw numbers from the Overview and state only the broad trend; save exact figures for body paragraphs.',
          correct: true
        },
        {
          id: 'c',
          label: 'Add a short reason explaining why governments subsidised solar energy to boost Task Achievement.',
          correct: false
        }
      ],
      delText: 'Overall, solar power rose from 12.4% in 2010 to 38.7% in 2024, while coal dropped from 41.2% to 14.9% over the same period.',
      insText: 'Overall, solar generation expanded sharply over the period to overtake coal, which experienced the steepest steady decline of all energy sources.',
      tailText: '',
      blueprint: 'Overall, [Broad Dominant Trend], whereas [Clear Contrasting Trend] (zero raw figures in Overview)',
      verdictRight: 'Spot on. Keeping raw figures out of the Overview separates clear Band 7.5+ synthesis from mechanical data listing.',
      verdictWrong: 'In IELTS Task 1, a genuine Overview steps back to summarise main trends without listing exact numbers. Save exact figures for the body paragraphs, and never invent outside causes that are not on the chart.',
      deepNote:
        'A Task 1 Overview answers one simple question: if the chart disappeared from the table, what two headline patterns would you remember? Putting decimal figures in the Overview blurs it into a detail paragraph, and guessing outside reasons ("government subsidies") breaks the Task 1 brief.',
      drillKey: 'task1-verbs'
    },
    {
      id: 'indirect-question',
      num: 3,
      axis: 'accuracy',
      category: 'Clause Control',
      context: 'CAE Formal Email / Executive Speaking',
      title: 'Indirect Question Word Order',
      prompt: 'Inspect the highlighted clause in this polite workplace email:',
      excerptBefore: 'Could you let me know ',
      excerptFocus: 'what time does the regional briefing start',
      excerptAfter: ' on Thursday morning?',
      options: [
        {
          id: 'a',
          label: 'Leave it as written: any sentence ending with a question mark needs auxiliary inversion ("does ... start").',
          correct: false
        },
        {
          id: 'b',
          label: 'Drop "does" and switch to normal statement word order: "what time the regional briefing starts".',
          correct: true
        },
        {
          id: 'c',
          label: 'Keep "does" for emphasis and move it to the end: "what time the regional briefing start does".',
          correct: false
        }
      ],
      delText: 'what time does the regional briefing start',
      insText: 'what time the regional briefing starts',
      tailText: ' on Thursday morning?',
      blueprint: '[Polite Frame: Could you tell me / I wonder] + [Wh-Word] + [Subject] + [Normal Statement Verb]',
      verdictRight: 'Clean catch. One inversion in "Could you" is enough; the embedded clause returns to normal statement order.',
      verdictWrong: 'You already inverted the verb in "Could you...". Inside an indirect question, English returns to normal Subject + Verb order: "what time the regional briefing starts".',
      deepNote:
        'Double inversion ("Could you tell me where is the office?") is one of the most common slips among otherwise fluent C1 professionals. The polite opening frame carries the question grammar, so the clause inside it acts like a plain statement.',
      drillKey: 'common-mistakes'
    },
    {
      id: 'wh-cleft',
      num: 4,
      axis: 'structure',
      category: 'C1 Structural Variety',
      context: 'IELTS Task 2 / Cambridge C1',
      title: 'Wh-Cleft Focus Repair',
      prompt: 'Spot the structural slip inside this attempted C1 cleft sentence:',
      excerptBefore: 'What holds back many small regional towns ',
      excerptFocus: 'it is',
      excerptAfter: ' the lack of reliable train links and broadband.',
      options: [
        {
          id: 'a',
          label: 'Delete "it" so the opening "What"-clause feeds straight into "is": "What holds back ... towns is...".',
          correct: true
        },
        {
          id: 'b',
          label: 'Change "What" to "That" at the start and keep "it is".',
          correct: false
        },
        {
          id: 'c',
          label: 'Insert a comma after "towns" and keep "it is" to add rhetorical punch.',
          correct: false
        }
      ],
      delText: 'What holds back many small regional towns it is',
      insText: 'What holds back many small regional towns is',
      tailText: ' the lack of reliable train links and broadband.',
      blueprint: '[What + Clause] + is / was + [Focused Noun Phrase or that-Clause] (no extra "it")',
      verdictRight: 'Exactly right. The "What"-clause is already the subject, so cutting the extra "it" turns a slip into a crisp C1 structure.',
      verdictWrong: 'The entire opening phrase ("What holds back many small regional towns") already serves as the subject of "is". Adding "it" creates a double subject and turns a strong C1 frame into an accuracy error.',
      deepNote:
        'Wh-clefts are one of the highest-value tools in IELTS and CAE writing because they spotlight a cause naturally without stiff transition words. Just remember the link stays tight: "What matters is...", never "What matters, it is...".',
      drillKey: 'structural-shifts'
    },
    {
      id: 'spoken-tense',
      num: 5,
      axis: 'speaking',
      category: 'Spoken Retrieval',
      context: 'IELTS Speaking Part 2 / Live Interview',
      title: 'Spoken Past-Tense Anchor Slip',
      prompt: 'A fluent C1 candidate tells a story about moving house last year:',
      excerptBefore: '"Last autumn I moved to a quieter town near the coast, and during the first month I really ',
      excerptFocus: "struggle to find a decent coffee shop because I don't know",
      excerptAfter: ' anyone yet."',
      options: [
        {
          id: 'a',
          label: 'Fine in Speaking Part 2: drifting into present tense makes a personal anecdote feel livelier.',
          correct: false
        },
        {
          id: 'b',
          label: 'Anchor the verbs back in past simple ("struggled", "didn\'t know") so the past timeline holds steady.',
          correct: true
        },
        {
          id: 'c',
          label: 'Shift every verb into past perfect ("had moved", "had struggled", "had not known") for C1 range.',
          correct: false
        }
      ],
      delText: "during the first month I really struggle to find a decent coffee shop because I don't know anyone yet.",
      insText: "during the first month I really struggled to find a decent coffee shop because I didn't know anyone yet.",
      tailText: '',
      blueprint: '[Past Time Anchor: Last autumn / Two years ago] -> Hold narrative verbs in Past Simple (struggled / didn\'t know)',
      verdictRight: 'Spot on. Holding simple past accuracy across a 2-minute spoken turn protects your Grammar score far more than forcing complex tenses.',
      verdictWrong: 'Drifting back into present tense ("struggle", "don\'t know") mid-story is a classic spoken slip that holds strong speakers back at Band 6.5. Keep the core narrative steady in past simple ("struggled", "didn\'t know").',
      deepNote:
        'In my live 1-to-1 speaking clinics, tense and conditional slips jump sharply out loud compared with untimed essays. When you picture a memory vividly, your mouth drops past-tense endings. Over-correcting into wall-to-wall past perfect sounds artificial; calm, consistent past simple wins.',
      drillKey: 'spoken-slips'
    },
    {
      id: 'template-bloat',
      num: 6,
      axis: 'register',
      category: 'Register & Lexis',
      context: 'IELTS Task 2 / C1 & C2 Writing',
      title: 'Bloated Template Lexis vs Plain English',
      prompt: 'Compare how an examiner reads this common opening sentence:',
      excerptBefore: '"',
      excerptFocus: 'Nowadays, in this fast-paced modern world, a plethora of citizens face a paramount conundrum regarding urban housing, as every coin has two sides.',
      excerptAfter: '"',
      options: [
        {
          id: 'a',
          label: 'Keep "plethora" and "paramount conundrum": rare words push Lexical Resource above Band 7.0.',
          correct: false
        },
        {
          id: 'b',
          label: 'Swap "citizens" for "denizens" and "regarding" for "vis-a-vis" to keep the tone elevated.',
          correct: false
        },
        {
          id: 'c',
          label: 'Cut the stock clichés and state the real tension plainly with a clean concessive clause ("While...").',
          correct: true
        }
      ],
      delText: 'Nowadays, in this fast-paced modern world, a plethora of citizens face a paramount conundrum regarding urban housing, as every coin has two sides.',
      insText: 'While growing cities offer broader job prospects, rising rents now price many residents out of central neighbourhoods.',
      tailText: '',
      blueprint: 'While [Concrete Advantage], [Specific Counter-Pressure] (exact nouns + verbs over stock clichés)',
      verdictRight: 'Right off the bat. Plain, accurate phrasing inside a clean concessive clause beats memorised templates every single time.',
      verdictWrong: 'Stacking "Nowadays", "plethora", "paramount conundrum", and "every coin has two sides" screams memorised template to any examiner. Replace stock fillers with exact, everyday nouns and a controlled "While..." concession.',
      deepNote:
        'Examiners read forty essays before lunch, and most of them open with "Nowadays" or "every coin has two sides". Forced thesaurus words ("plethora", "conundrum") rarely collocate naturally and often drag Lexical Resource down rather than lifting it.',
      drillKey: 'templates-backfire'
    }
  ];

  /* ---------- Drill Catalogue (All verified allowlisted pages on GarethEnglish.com) ---------- */
  const DRILL_CATALOG = {
    'structural-shifts': {
      key: 'structural-shifts',
      title: '5 C1 Structural Shifts (Band 6.5 to 7.5+)',
      url: 'ielts-c1-structural-shifts.html',
      tag: 'Grammar Range',
      summary: 'Master cleft sentences, negative inversions, passive reporting, and participle clauses with live sentence drills.'
    },
    'proofread-sniper': {
      key: 'proofread-sniper',
      title: 'The 2-Minute IELTS Proofread Sniper',
      url: 'ielts-2-minute-proofread-sniper.html',
      tag: 'Accuracy Drill',
      summary: 'Timed 2-minute workout targeting agreement, uncountables, prepositions, articles, and tense consistency.'
    },
    'spoken-slips': {
      key: 'spoken-slips',
      title: 'Why C1 Readers Make Basic Slips Out Loud',
      url: 'spoken-vs-written-c1-slips.html',
      tag: 'Speaking Clinic',
      summary: 'Classroom data from live speaking clinics plus a self-repair workout for tense and conditional timing.'
    },
    'templates-backfire': {
      key: 'templates-backfire',
      title: 'Why Memorised Essay Templates Backfire',
      url: 'why-exam-templates-backfire.html',
      tag: 'Register & Rhythm',
      summary: 'Empirical look at how examiners spot canned openings in 20 seconds, with a live sentence-rhythm check.'
    },
    'red-pen-checklist': {
      key: 'red-pen-checklist',
      title: '1-Page C1/C2 Red-Pen Desk Checklist',
      url: 'c1-red-pen-checklist.html',
      tag: 'Printable Reference',
      summary: 'My one-page printable reference covering the 5 C1 shifts, genuine error vs style, and Part 4 checks.'
    },
    'task1-verbs': {
      key: 'task1-verbs',
      title: 'IELTS Task 1 Academic Verbs & Overview Drill',
      url: 'ielts-task1-academic-verbs-drill.html',
      tag: 'IELTS Task 1',
      summary: 'Build clean, data-free overviews and exact verb collocations for charts, tables, and trend comparisons.'
    },
    'red-pen-challenge': {
      key: 'red-pen-challenge',
      title: 'The 2-Minute Red-Pen Editing Challenge',
      url: 'red-pen-challenge.html',
      tag: 'Red-Pen Accuracy',
      summary: 'Timed proofreading clinic drawn from Study 07 (372 real classroom sentences): spot real exam slips without over-editing clean C1 prose.'
    },
    'part4-workbench': {
      key: 'part4-workbench',
      title: '4-Step Part 4 Elimination Workbench (24 Items)',
      url: 'part4-elimination-workbench.html',
      tag: 'Use of English Part 4',
      summary: 'Strike out echoed words, check tense harmony and voice shifts, and practise Cambridge 1 + 1 split marking across 12 C1 and 12 C2 items.'
    },
    'common-mistakes': {
      key: 'common-mistakes',
      title: '10 Common C1/C2 Mistakes (and How to Fix Them)',
      url: 'c1-c2-common-mistakes.html',
      tag: 'Clause Control',
      summary: 'Targeted fixes for indirect questions, preposition slips, uncountable nouns, and register mismatches.'
    }
  };

  /* ---------- Step 3 Scanner Rules ---------- */
  const HABIT_RULES = [
    /* Memorised clichés */
    {
      id: 'cliche-nutshell',
      group: 'cliche',
      axis: 'register',
      label: 'Spoken cliché ("in a nutshell")',
      regex: /\bin a nutshell\b/gi,
      fix: 'Use "Ultimately," or "Taken together," in formal essays.',
      drillKey: 'templates-backfire'
    },
    {
      id: 'cliche-coin',
      group: 'cliche',
      axis: 'register',
      label: 'Memorised template ("every coin has two sides")',
      regex: /\bevery coin has two sides\b/gi,
      fix: 'Open with a real concession instead: "While [benefit], [drawback]...".',
      drillKey: 'templates-backfire'
    },
    {
      id: 'cliche-fast-paced',
      group: 'cliche',
      axis: 'register',
      label: 'Canned opener ("fast-paced world")',
      regex: /\b(?:in today'?s |in this )?fast[- ]paced(?: modern)? world\b/gi,
      fix: 'Cut the filler and open straight with your actual topic.',
      drillKey: 'templates-backfire'
    },
    {
      id: 'cliche-rapid-dev',
      group: 'cliche',
      axis: 'register',
      label: 'Factory opener ("with the rapid development of")',
      regex: /\bwith the rapid development of\b/gi,
      fix: 'Try a sharper noun phrase: "As [sector] expands..." or "The rapid growth of...".',
      drillKey: 'templates-backfire'
    },
    {
      id: 'cliche-double-edged',
      group: 'cliche',
      axis: 'register',
      label: 'Overused metaphor ("double-edged sword")',
      regex: /\bdouble[- ]edged sword\b/gi,
      fix: 'Name the actual trade-off directly instead of reaching for a stock metaphor.',
      drillKey: 'templates-backfire'
    },
    {
      id: 'cliche-nowadays',
      group: 'cliche',
      axis: 'register',
      label: 'Overused opener ("Nowadays")',
      regex: /\bnowadays\b/gi,
      fix: 'Start directly with the subject ("Many urban commuters...") rather than "Nowadays".',
      drillKey: 'templates-backfire'
    },
    {
      id: 'cliche-last-least',
      group: 'cliche',
      axis: 'register',
      label: 'Conversational filler ("last but not least")',
      regex: /\blast but not least\b/gi,
      fix: 'Use "Finally, and perhaps most significantly," or an inverted clause.',
      drillKey: 'templates-backfire'
    },
    {
      id: 'cliche-undeniable',
      group: 'overgen',
      axis: 'register',
      label: 'May 2023 TR Band 7 over-generalisation ("it is undeniable that")',
      regex: /\bit is undeniable that\b/gi,
      fix: 'Hedge calmly to clear Band 7 over-generalisation: "It is widely argued that..." or "Evidence suggests that...".',
      drillKey: 'templates-backfire'
    },
    /* May 2023 TR Band 7 Over-Generalisation Sweepers */
    {
      id: 'overgen-everyone-knows',
      group: 'overgen',
      axis: 'register',
      label: 'May 2023 TR Band 7 over-generalisation ("everyone knows")',
      regex: /\beveryone knows\b/gi,
      fix: 'Replace sweeping consensus claims with "It is widely recognised that..." or "In many cases...".',
      drillKey: 'templates-backfire'
    },
    {
      id: 'overgen-all-people',
      group: 'overgen',
      axis: 'register',
      label: 'May 2023 TR Band 7 over-generalisation ("all people")',
      regex: /\ball people\b/gi,
      fix: 'Narrow the claim for Band 8 precision: "many residents", "a large share of commuters", or "in many cases".',
      drillKey: 'templates-backfire'
    },
    {
      id: 'overgen-nobody',
      group: 'overgen',
      axis: 'register',
      label: 'May 2023 TR Band 7 over-generalisation ("nobody")',
      regex: /\bnobody\b/gi,
      fix: 'Avoid blanket absolutes ("nobody"): soften to "few", "rarely", or "seldom".',
      drillKey: 'templates-backfire'
    },
    {
      id: 'overgen-always-never',
      group: 'overgen',
      axis: 'register',
      label: 'May 2023 TR Band 7 over-generalisation ("always leads to / never works")',
      regex: /\b(?:always\s+leads?\s+to|never\s+works?|in\s+every\s+country|completely\s+eliminates?|definitely\s+proves?|guarantees?\s+that)\b/gi,
      fix: 'May 2023 Task Response Band 7 caps over-generalised claims. Hedge with "tend to", "frequently", "in many cases", or "rarely".',
      drillKey: 'templates-backfire'
    },
    /* Bloated thesaurus lexis (May 2023 LR Band 6 "Risk-Taker" Trap) */
    {
      id: 'bloat-plethora',
      group: 'bloat',
      axis: 'register',
      label: 'May 2023 LR Band 6 "risk-taker" trap ("plethora")',
      regex: /\bplethora\b/gi,
      fix: 'Under May 2023 IELTS rules, forced ambitious words trigger the LR Band 6 "risk-taker" cap. Use "a wide range of" or "numerous".',
      drillKey: 'templates-backfire'
    },
    {
      id: 'bloat-ubiquitous',
      group: 'bloat',
      axis: 'register',
      label: 'May 2023 LR Band 6 "risk-taker" trap ("ubiquitous")',
      regex: /\bubiquitous\b/gi,
      fix: 'Avoid the LR Band 6 "risk-taker" trap of bolted-on list words: use "widespread", "pervasive", or "deeply embedded in daily life".',
      drillKey: 'templates-backfire'
    },
    {
      id: 'bloat-paramount',
      group: 'bloat',
      axis: 'register',
      label: 'May 2023 LR Band 6 "risk-taker" trap ("paramount")',
      regex: /\bparamount\b/gi,
      fix: 'Avoid forced "risk-taker" register clashes: use "crucial", "central", or "of primary importance".',
      drillKey: 'templates-backfire'
    },
    {
      id: 'bloat-conundrum',
      group: 'bloat',
      axis: 'register',
      label: 'May 2023 LR Band 6 "risk-taker" trap ("conundrum")',
      regex: /\bconundrum\b/gi,
      fix: 'Under May 2023 LR Band 6 descriptors, forced thesaurus swaps hurt collocation. Use "dilemma", "policy challenge", or name the problem plainly.',
      drillKey: 'templates-backfire'
    },
    {
      id: 'bloat-delve',
      group: 'bloat',
      axis: 'register',
      label: 'May 2023 LR Band 6 "risk-taker" verb ("delve into")',
      regex: /\bdelv(?:e|es|ing|ed)\s+into\b/gi,
      fix: 'Use plain, accurate academic verbs ("examine", "look closely at", "explore") instead of overused "risk-taker" phrasing.',
      drillKey: 'templates-backfire'
    },
    /* Uncountable plurals */
    {
      id: 'uncountable-info',
      group: 'uncountable',
      axis: 'accuracy',
      label: 'Uncountable plural ("informations")',
      regex: /\binformations\b/gi,
      fix: 'Always uncountable: use "information" or "pieces of information".',
      drillKey: 'proofread-sniper'
    },
    {
      id: 'uncountable-advice',
      group: 'uncountable',
      axis: 'accuracy',
      label: 'Uncountable plural ("advices")',
      regex: /\badvices\b/gi,
      fix: 'Always uncountable: use "advice" or "practical guidance".',
      drillKey: 'proofread-sniper'
    },
    {
      id: 'uncountable-equipment',
      group: 'uncountable',
      axis: 'accuracy',
      label: 'Uncountable plural ("equipments")',
      regex: /\bequipments\b/gi,
      fix: 'Always uncountable: use "equipment" or "pieces of equipment".',
      drillKey: 'proofread-sniper'
    },
    {
      id: 'uncountable-research',
      group: 'uncountable',
      axis: 'accuracy',
      label: 'Uncountable plural ("researches")',
      regex: /\bresearches\b/gi,
      fix: 'In academic English use "research" (uncountable) or "studies".',
      drillKey: 'proofread-sniper'
    },
    {
      id: 'uncountable-furniture',
      group: 'uncountable',
      axis: 'accuracy',
      label: 'Uncountable plural ("furnitures")',
      regex: /\bfurnitures\b/gi,
      fix: 'Always uncountable: use "furniture" or "items of furniture".',
      drillKey: 'proofread-sniper'
    },
    {
      id: 'uncountable-evidence',
      group: 'uncountable',
      axis: 'accuracy',
      label: 'Uncountable plural ("evidences")',
      regex: /\bevidences\b/gi,
      fix: 'Always uncountable: use "evidence" or "findings".',
      drillKey: 'proofread-sniper'
    },
    {
      id: 'uncountable-feedback',
      group: 'uncountable',
      axis: 'accuracy',
      label: 'Uncountable plural ("feedbacks")',
      regex: /\bfeedbacks\b/gi,
      fix: 'Always uncountable: use "feedback" or "comments".',
      drillKey: 'proofread-sniper'
    },
    {
      id: 'uncountable-knowledge',
      group: 'uncountable',
      axis: 'accuracy',
      label: 'Uncountable plural ("knowledges")',
      regex: /\bknowledges\b/gi,
      fix: 'Always uncountable: use "knowledge" or "understanding".',
      drillKey: 'proofread-sniper'
    },
    /* Preposition traps */
    {
      id: 'prep-discuss-about',
      group: 'preposition',
      axis: 'accuracy',
      label: 'Preposition trap ("discuss about")',
      regex: /\bdiscuss(?:es|ed|ing)?\s+about\b/gi,
      fix: '"Discuss" takes a direct object with no "about": "discuss the policy".',
      drillKey: 'common-mistakes'
    },
    {
      id: 'prep-depend-of',
      group: 'preposition',
      axis: 'accuracy',
      label: 'Preposition trap ("depend of")',
      regex: /\bdepend(?:s|ed|ing)?\s+of\b/gi,
      fix: 'In English it is always "depend on" (or "rely on").',
      drillKey: 'common-mistakes'
    },
    {
      id: 'prep-despite-of',
      group: 'preposition',
      axis: 'accuracy',
      label: 'Preposition trap ("despite of")',
      regex: /\bdespite\s+of\b/gi,
      fix: 'Use "despite [noun/-ing]" or "in spite of [noun/-ing]", never both mixed.',
      drillKey: 'common-mistakes'
    },
    {
      id: 'prep-explain-me',
      group: 'preposition',
      axis: 'accuracy',
      label: 'Missing "to" ("explain me")',
      regex: /\bexplain(?:s|ed|ing)?\s+(?:me|him|her|us|them)\b/gi,
      fix: 'Always "explain [something] to [someone]" or "explain to me...".',
      drillKey: 'common-mistakes'
    },
    {
      id: 'prep-emphasise-on',
      group: 'preposition',
      axis: 'accuracy',
      label: 'Preposition trap ("emphasise on")',
      regex: /\bempha(?:sise|size)(?:s|d|ing)?\s+on\b/gi,
      fix: 'Use "emphasise [noun]" directly, or "place emphasis on [noun]".',
      drillKey: 'common-mistakes'
    },
    {
      id: 'prep-consist-on',
      group: 'preposition',
      axis: 'accuracy',
      label: 'Preposition trap ("consist on")',
      regex: /\bconsist(?:s|ed|ing)?\s+on\b/gi,
      fix: 'Use "consist of" (for parts) or "consist in" (for essence).',
      drillKey: 'common-mistakes'
    },
    {
      id: 'prep-according-with',
      group: 'preposition',
      axis: 'accuracy',
      label: 'Preposition trap ("according with")',
      regex: /\baccording\s+with\b/gi,
      fix: 'Use "according to [source]" or "in accordance with [rule]".',
      drillKey: 'common-mistakes'
    },
    {
      id: 'prep-interested-on',
      group: 'preposition',
      axis: 'accuracy',
      label: 'Preposition trap ("interested on")',
      regex: /\binterested\s+on\b/gi,
      fix: 'Use "interested in [noun/-ing]".',
      drillKey: 'common-mistakes'
    }
  ];

  const POSITIVE_C1_RULES = [
    {
      id: 'c1-wh-cleft',
      label: 'Wh-Cleft Focus',
      regex: /\bWhat\s+(?!is\b|are\b|was\b|were\b)[a-z][a-z\s,'-]{3,60}\s+(?:is|was)\b/i,
      note: 'Clean Wh-cleft spotlighting your main point.'
    },
    {
      id: 'c1-it-cleft',
      label: 'It-Cleft Emphasis',
      regex: /\bIt\s+(?:is|was)\s+(?:not\s+)?(?:the\s+|this\s+|these\s+|our\s+|their\s+|a\s+|an\s+|precisely\s+)?[a-z][a-z\s'-]{2,45}\s+(?:that|who)\b/i,
      note: 'Controlled It-cleft focusing attention on a specific factor.'
    },
    {
      id: 'c1-neg-inversion',
      label: 'Negative Inversion',
      regex: /\b(?:Not only|Rarely|Seldom|Little|Never before|At no time|Under no circumstances|Only by\s+[a-z\s]{2,25}|Only when\s+[a-z\s]{2,30})\s+(?:do|does|did|has|have|had|is|are|was|were|can|could|will|would|should)\b/i,
      note: 'Authentic C1 negative inversion with auxiliary shift.'
    },
    {
      id: 'c1-participle',
      label: 'Resultative / Fronted Participle Clause',
      regex: /(?:,\s*(?:thereby\s+|thus\s+)?[a-z]{4,}ing\b|(?:^|[.!?]\s+)Having\s+[a-z]{3,}(?:ed|en|t)\b)/i,
      note: 'Compact participle clause linking cause and result cleanly.'
    },
    {
      id: 'c1-passive-reporting',
      label: 'Impersonal Passive Reporting',
      regex: /\b(?:It\s+is\s+(?:widely|commonly|often|frequently|generally|increasingly)\s+(?:argued|believed|assumed|recognised|recognized|acknowledged|suggested|held)\s+that|(?:is|are|was|were)\s+(?:widely\s+|generally\s+|often\s+)?(?:believed|thought|considered|known|expected|estimated|argued)\s+to)\b/i,
      note: 'Measured academic hedging without personal bias.'
    },
    {
      id: 'c1-inv-conditional',
      label: 'Inverted Conditional',
      regex: /\b(?:Were|Had|Should)\s+(?:governments?|authorities|policymakers|schools|universities|employers|companies|cities|firms|we|they|it|one|the\s+[a-z]+)\s+(?:to\s+[a-z]+|[a-z]{3,}(?:ed|en|t)|not\s+)/i,
      note: 'High-value C1 conditional without "if".'
    },
    {
      id: 'c1-concessive',
      label: 'Balanced Concessive Clause',
      regex: /(?:^|[.!?]\s+)(?:While|Whereas|Although|Even though)\s+[^.!?]{10,},\s+[a-z]/i,
      note: 'Mature concessive framing balancing two ideas in one sentence.'
    },
    {
      id: 'c1-tier2-reference',
      label: 'Cambridge Tier 2 Anaphoric Referencing',
      regex: /\b(?:this\s+(?:trend|shift|approach|policy|measure|imbalance)|such\s+(?:measures|policies|shifts|incentives|reforms|approaches)|the\s+(?:former|latter)|these\s+(?:findings|measures|factors|pressures)|doing\s+so)\b/i,
      note: 'Climbs Cambridge\'s 3-tier cohesion ladder past blunt linkers into natural referencing and substitution.'
    }
  ];

  const SAMPLES = {
    weak:
      'Nowadays, every coin has two sides when we discuss about remote work, and managers receive a plethora of advices from online articles. In a nutshell, flexible schedules save commuting time, however productivity can depend of team habits.',
    strong:
      'While remote schedules reduce daily commuting stress, what sustains long-term team performance is clear communication rather than constant surveillance. Not only do structured check-ins keep priorities visible, but they also prevent burnout, thereby improving staff retention.'
  };

  /* ---------- Subtle Muteable Web Audio Micro-Clicks ---------- */
  const SoundEngine = (() => {
    let ctx = null;
    let muted = false;

    try {
      muted = sessionStorage.getItem('gm_diag_muted') === '1';
    } catch (_) {
      muted = false;
    }

    function ensureContext() {
      if (muted) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) {
        try {
          ctx = new AudioCtx();
        } catch (_) {
          return null;
        }
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration, peakGain, type) {
      const audio = ensureContext();
      if (!audio) return;
      try {
        const now = audio.currentTime;
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = type || 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(now);
        osc.stop(now + duration + 0.015);
      } catch (_) {}
    }

    return {
      isMuted: () => muted,
      toggleMute: () => {
        muted = !muted;
        try {
          sessionStorage.setItem('gm_diag_muted', muted ? '1' : '0');
        } catch (_) {}
        if (!muted) playTone(520, 0.045, 0.03, 'sine');
        return muted;
      },
      tick: () => playTone(440, 0.035, 0.024, 'triangle'),
      correct: () => {
        playTone(587, 0.055, 0.032, 'sine');
        setTimeout(() => playTone(784, 0.08, 0.032, 'sine'), 55);
      },
      wrong: () => playTone(240, 0.09, 0.03, 'triangle'),
      complete: () => {
        playTone(523, 0.06, 0.028, 'sine');
        setTimeout(() => playTone(659, 0.06, 0.028, 'sine'), 65);
        setTimeout(() => playTone(784, 0.11, 0.032, 'sine'), 130);
      }
    };
  })();

  /* ---------- State ---------- */
  const state = {
    track: 'ielts',
    answers: {}, // itemId -> { optionId, correct }
    scanResult: null,
    textareaTouched: false
  };

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function countWords(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }

  function announce(msg) {
    const region = document.getElementById('diag-live-region');
    if (!region) return;
    region.textContent = '';
    requestAnimationFrame(() => {
      region.textContent = msg;
    });
  }

  function detectCommaSplices(text) {
    const findings = [];
    const sentences = String(text || '')
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const subordinatorStart =
      /^(?:although|though|even though|while|whereas|because|since|if|unless|when|whenever|once|before|after|until|as soon as|as long as|given that|despite|in spite of|assuming|provided|whether)\b/i;

    sentences.forEach((sentence) => {
      const advMatch = sentence.match(
        /,\s*(however|therefore|moreover|furthermore|nevertheless|consequently|otherwise|instead|thus)\b/i
      );
      if (advMatch) {
        findings.push({
          id: 'comma-splice-adv',
          group: 'comma-splice',
          axis: 'accuracy',
          label: 'Comma splice before "' + advMatch[1] + '"',
          matchText: advMatch[0].trim(),
          fix: 'Use a semicolon or full stop before "' + advMatch[1] + '," (for example: "; ' + advMatch[1].toLowerCase() + ', ...").',
          drillKey: 'proofread-sniper'
        });
        return;
      }

      if (!subordinatorStart.test(sentence)) {
        const pronMatch = sentence.match(
          /,\s*(it|they|this|these|he|she|we)\s+(is|are|was|were|has|have|can|will|would|makes?|leads?|causes?|creates?|means?|remains?|allows?)\b/i
        );
        if (pronMatch) {
          findings.push({
            id: 'comma-splice-pronoun',
            group: 'comma-splice',
            axis: 'accuracy',
            label: 'Likely comma splice (", ' + pronMatch[1] + ' ' + pronMatch[2] + '")',
            matchText: pronMatch[0].trim(),
            fix: 'Join two full clauses with a full stop, semicolon, or linking word ("which", "and", or a participle clause like ", thereby ...ing").',
            drillKey: 'proofread-sniper'
          });
        }
      }
    });

    return findings;
  }

  function scanWritingSample(text) {
    const rawStr = String(text || '');
    const words = countWords(rawStr);
    const habits = [];
    const seenHabitIds = new Set();

    // Pre-normalisation bullet-point / note-form format warning (May 2023 IELTS Band 4 cap)
    const bulletMatch = rawStr.match(/(?:^|\n)\s*(?:[-*•]|\d+[.)])\s+[^\n]+/);
    if (bulletMatch) {
      seenHabitIds.add('format-bullet-notes');
      habits.push({
        id: 'format-bullet-notes',
        group: 'format',
        axis: 'structure',
        label: 'Bullet points / note form (May 2023 IELTS Band 4 format cap risk)',
        matchText: bulletMatch[0].trim().slice(0, 48),
        fix: 'Under May 2023 IELTS rules, bulleted lists or note form risk a Band 4 inappropriate-format cap. Write connected prose sentences instead.',
        drillKey: 'templates-backfire'
      });
    }

    HABIT_RULES.forEach((rule) => {
      rule.regex.lastIndex = 0;
      const matches = rawStr.match(rule.regex);
      if (matches && matches.length > 0 && !seenHabitIds.has(rule.id)) {
        seenHabitIds.add(rule.id);
        habits.push({
          id: rule.id,
          group: rule.group,
          axis: rule.axis,
          label: rule.label,
          matchText: matches[0],
          fix: rule.fix,
          drillKey: rule.drillKey
        });
      }
    });

    const splices = detectCommaSplices(rawStr);
    splices.forEach((sp) => {
      if (!seenHabitIds.has(sp.id)) {
        seenHabitIds.add(sp.id);
        habits.push(sp);
      }
    });

    const strengths = [];
    POSITIVE_C1_RULES.forEach((rule) => {
      const m = rawStr.match(rule.regex);
      if (m) {
        strengths.push({
          id: rule.id,
          label: rule.label,
          snippet: m[0].trim(),
          note: rule.note
        });
      }
    });

    return {
      text: rawStr.trim(),
      words,
      habits,
      strengths
    };
  }

  /* ---------- Validation Helper (validate-input-after-interaction) ---------- */
  function setFieldErrorState(textarea, errorEl, message) {
    const errorId = textarea.getAttribute('data-error');
    const describedByTokens = (textarea.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter(Boolean);

    if (message) {
      textarea.setCustomValidity(message);
      textarea.setAttribute('aria-invalid', 'true');
      textarea.classList.add('user-invalid-fallback');
      textarea.classList.remove('user-valid-fallback');
      if (errorId && !describedByTokens.includes(errorId)) {
        describedByTokens.push(errorId);
        textarea.setAttribute('aria-describedby', describedByTokens.join(' '));
      }
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
    } else {
      textarea.setCustomValidity('');
      textarea.setAttribute('aria-invalid', 'false');
      textarea.classList.remove('user-invalid-fallback');
      if (state.textareaTouched && textarea.value.trim().length > 0) {
        textarea.classList.add('user-valid-fallback');
      } else {
        textarea.classList.remove('user-valid-fallback');
      }
      if (errorId) {
        const cleaned = describedByTokens.filter((id) => id !== errorId);
        textarea.setAttribute('aria-describedby', cleaned.join(' '));
      }
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.hidden = true;
      }
    }
  }

  function validateSelfCheckInput(textarea, errorEl, opts) {
    const options = opts || {};
    const raw = textarea.value.trim();
    const words = countWords(raw);
    let msg = '';

    if (!raw) {
      msg = 'Write or paste 2 short sentences (at least 12 words) before running the check.';
    } else if (words < 12) {
      msg =
        'Add a little more text: aim for 2 full sentences (at least 12 words; you currently have ' +
        words +
        ').';
    } else if (words > 180) {
      msg =
        'Keep this quick check under 180 words (you currently have ' +
        words +
        '). For a full essay, use the £19 Written Essay Audit option below.';
    }

    setFieldErrorState(textarea, errorEl, msg);
    if (msg && options.announceError) {
      announce(msg);
    }
    return !msg;
  }

  /* ---------- Renderers ---------- */
  function renderClinic() {
    const container = document.getElementById('clinic-list');
    if (!container) return;

    container.innerHTML = CLINIC_ITEMS.map((item) => {
      const optionsHtml = item.options
        .map(
          (opt, idx) =>
            '<button type="button" class="clinic-opt-btn" data-item-id="' +
            escapeHtml(item.id) +
            '" data-opt-id="' +
            escapeHtml(opt.id) +
            '" aria-pressed="false">' +
            '<span class="clinic-opt-letter" aria-hidden="true">' +
            String.fromCharCode(65 + idx) +
            '</span>' +
            '<span class="clinic-opt-text">' +
            escapeHtml(opt.label) +
            '</span>' +
            '<kbd class="kbd-cap clinic-opt-kbd" aria-hidden="true">' +
            (idx + 1) +
            '</kbd>' +
            '</button>'
        )
        .join('');

      return (
        '<article class="clinic-card" id="clinic-card-' +
        escapeHtml(item.id) +
        '" data-item-id="' +
        escapeHtml(item.id) +
        '">' +
        '<div class="clinic-card-top">' +
        '<span class="clinic-num">Item ' +
        item.num +
        ' of ' +
        CLINIC_ITEMS.length +
        '</span>' +
        '<span class="clinic-cat">' +
        escapeHtml(item.category) +
        '</span>' +
        '<span class="clinic-ctx">' +
        escapeHtml(item.context) +
        '</span>' +
        '</div>' +
        '<h3 class="clinic-title">' +
        escapeHtml(item.title) +
        '</h3>' +
        '<p class="clinic-prompt">' +
        escapeHtml(item.prompt) +
        '</p>' +
        '<blockquote class="desk-excerpt">' +
        escapeHtml(item.excerptBefore) +
        '<mark class="excerpt-focus">' +
        escapeHtml(item.excerptFocus) +
        '</mark>' +
        escapeHtml(item.excerptAfter) +
        '</blockquote>' +
        '<div class="clinic-options" role="group" aria-label="Verdict options for item ' +
        item.num +
        '">' +
        optionsHtml +
        '</div>' +
        '<div class="clinic-verdict" id="verdict-' +
        escapeHtml(item.id) +
        '" hidden></div>' +
        '<details class="desk-details" id="details-' +
        escapeHtml(item.id) +
        '">' +
        '<summary class="desk-summary">' +
        '<span>Reveal Belfast-Desk Grammar Note &amp; Structural Blueprint</span>' +
        '<svg class="desk-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 7.5L10 12.5L15 7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</summary>' +
        '<div class="desk-details-body">' +
        '<div class="red-pen-correction">' +
        '<span class="red-pen-label">Red-Pen Correction:</span> ' +
        '<del class="red-pen">' +
        escapeHtml(item.delText) +
        '</del> ' +
        '<ins class="green-pen">' +
        escapeHtml(item.insText) +
        '</ins>' +
        escapeHtml(item.tailText) +
        '</div>' +
        '<div class="blueprint-box">' +
        '<span class="blueprint-label">Structural Blueprint</span>' +
        '<code>' +
        escapeHtml(item.blueprint) +
        '</code>' +
        '</div>' +
        '<p class="deep-note-text">' +
        escapeHtml(item.deepNote) +
        '</p>' +
        '</div>' +
        '</details>' +
        '</article>'
      );
    }).join('');
  }

  function handleClinicChoice(itemId, optId) {
    const item = CLINIC_ITEMS.find((x) => x.id === itemId);
    if (!item) return;
    const chosen = item.options.find((o) => o.id === optId);
    if (!chosen) return;

    state.answers[itemId] = {
      optionId: optId,
      correct: chosen.correct
    };

    if (chosen.correct) {
      SoundEngine.correct();
    } else {
      SoundEngine.wrong();
    }

    const card = document.getElementById('clinic-card-' + itemId);
    if (card) {
      card.classList.toggle('is-correct', chosen.correct);
      card.classList.toggle('is-wrong', !chosen.correct);

      card.querySelectorAll('.clinic-opt-btn').forEach((btn) => {
        const bOpt = btn.getAttribute('data-opt-id');
        const optObj = item.options.find((o) => o.id === bOpt);
        const isSelected = bOpt === optId;
        btn.setAttribute('aria-pressed', String(isSelected));
        btn.classList.remove('opt-selected-correct', 'opt-selected-wrong', 'opt-correct-reveal');
        if (isSelected && chosen.correct) {
          btn.classList.add('opt-selected-correct');
        } else if (isSelected && !chosen.correct) {
          btn.classList.add('opt-selected-wrong');
        } else if (!chosen.correct && optObj && optObj.correct) {
          btn.classList.add('opt-correct-reveal');
        }
      });
    }

    const verdictEl = document.getElementById('verdict-' + itemId);
    if (verdictEl) {
      verdictEl.hidden = false;
      verdictEl.className = 'clinic-verdict ' + (chosen.correct ? 'verdict-ok' : 'verdict-fix');
      verdictEl.innerHTML =
        '<div class="verdict-head">' +
        (chosen.correct ? 'Caught cleanly' : 'Red-pen flag') +
        '</div>' +
        '<p class="verdict-copy">' +
        escapeHtml(chosen.correct ? item.verdictRight : item.verdictWrong) +
        '</p>' +
        '<div class="red-pen-correction compact">' +
        '<del class="red-pen">' +
        escapeHtml(item.delText) +
        '</del> ' +
        '<ins class="green-pen">' +
        escapeHtml(item.insText) +
        '</ins>' +
        escapeHtml(item.tailText) +
        '</div>';
    }

    const detailsEl = document.getElementById('details-' + itemId);
    if (detailsEl && !chosen.correct) {
      detailsEl.open = true;
    }

    const answeredCount = Object.keys(state.answers).length;
    if (answeredCount === CLINIC_ITEMS.length) {
      SoundEngine.complete();
      announce('All 6 triage items completed. Your diagnostic summary below has been updated.');
      if (typeof window.trackFunnelEvent === 'function') {
        const right = Object.values(state.answers).filter((a) => a.correct).length;
        window.trackFunnelEvent('diagnostic_clinic_completed', {
          track: state.track,
          score: right + '/' + CLINIC_ITEMS.length
        });
      }
    } else {
      announce(
        'Item ' +
          item.num +
          ': ' +
          (chosen.correct ? 'Caught cleanly.' : 'Red-pen flag.') +
          ' ' +
          answeredCount +
          ' of ' +
          CLINIC_ITEMS.length +
          ' completed.'
      );
    }

    updateProgressAndSummary();
  }

  function renderScanOutput(result) {
    const out = document.getElementById('scan-output');
    if (!out) return;

    if (!result) {
      out.hidden = true;
      out.innerHTML = '';
      return;
    }

    out.hidden = false;

    const habitsHtml =
      result.habits.length === 0
        ? '<div class="scan-clean-box"><strong>Zero stock clichés or recurring red-pen traps spotted.</strong> Your 2-sentence sample reads cleanly on the first automated pass. A human read still checks nuance, logic, and task relevance.</div>'
        : '<ul class="scan-list">' +
          result.habits
            .map(
              (h) =>
                '<li class="scan-item scan-item-flag">' +
                '<div class="scan-item-top">' +
                '<span class="scan-badge scan-badge-red">Red-Pen Flag</span>' +
                '<strong>' +
                escapeHtml(h.label) +
                '</strong>' +
                '<code class="scan-snippet">' +
                escapeHtml(h.matchText) +
                '</code>' +
                '</div>' +
                '<p class="scan-item-note">' +
                escapeHtml(h.fix) +
                '</p>' +
                '</li>'
            )
            .join('') +
          '</ul>';

    const strengthsHtml =
      result.strengths.length === 0
        ? '<p class="scan-muted-note">No explicit C1 structural shift (cleft, inversion, passive reporting, or participle clause) detected in this short sample yet. Aim for one clean structural shift when you revise.</p>'
        : '<ul class="scan-list">' +
          result.strengths
            .map(
              (s) =>
                '<li class="scan-item scan-item-good">' +
                '<div class="scan-item-top">' +
                '<span class="scan-badge scan-badge-green">C1 Structure Spotted</span>' +
                '<strong>' +
                escapeHtml(s.label) +
                '</strong>' +
                '<code class="scan-snippet">' +
                escapeHtml(s.snippet) +
                '</code>' +
                '</div>' +
                '<p class="scan-item-note">' +
                escapeHtml(s.note) +
                '</p>' +
                '</li>'
            )
            .join('') +
          '</ul>';

    out.innerHTML =
      '<div class="scan-metrics-bar">' +
      '<span><strong>' +
      result.words +
      '</strong> words scanned</span>' +
      '<span><strong>' +
      result.habits.length +
      '</strong> habit flag' +
      (result.habits.length === 1 ? '' : 's') +
      '</span>' +
      '<span><strong>' +
      result.strengths.length +
      '</strong> C1 structure' +
      (result.strengths.length === 1 ? '' : 's') +
      ' spotted</span>' +
      '</div>' +
      '<div class="scan-block">' +
      '<h4 class="scan-subheading">Red-Pen Habit Scan</h4>' +
      habitsHtml +
      '</div>' +
      '<div class="scan-block">' +
      '<h4 class="scan-subheading">Positive C1 Structural Signals</h4>' +
      strengthsHtml +
      '</div>';
  }

  /* ---------- Diagnostic Summary Computation ---------- */
  function computeDiagnosticData() {
    const track = TRACKS[state.track] || TRACKS.ielts;
    const answeredIds = Object.keys(state.answers);
    const answeredCount = answeredIds.length;
    const correctCount = answeredIds.filter((id) => state.answers[id].correct).length;

    const axes = {
      accuracy: {
        label: 'Accuracy & Clause Control',
        detail: 'Gerund agreement, indirect questions, uncountables, prepositions, comma splices',
        hits: 0,
        checks: 0,
        flags: 0
      },
      structure: {
        label: 'Task Framing & C1 Structure',
        detail: 'Task 1 overviews, Wh-clefts, inversions, participle clauses',
        hits: 0,
        checks: 0,
        flags: 0
      },
      speaking: {
        label: 'Spoken Tense Stability',
        detail: 'Holding past-tense anchors under live speaking pressure',
        hits: 0,
        checks: 0,
        flags: 0
      },
      register: {
        label: 'Register & Anti-Template Restraint',
        detail: 'Plain, exact phrasing instead of memorised clichés or thesaurus bloat',
        hits: 0,
        checks: 0,
        flags: 0
      }
    };

    const missedItems = [];
    const clearedItems = [];

    CLINIC_ITEMS.forEach((item) => {
      const ans = state.answers[item.id];
      if (!ans) return;
      axes[item.axis].checks += 1;
      if (ans.correct) {
        axes[item.axis].hits += 1;
        clearedItems.push(item);
      } else {
        axes[item.axis].flags += 1;
        missedItems.push(item);
      }
    });

    if (state.scanResult) {
      state.scanResult.habits.forEach((h) => {
        if (axes[h.axis]) {
          axes[h.axis].checks += 1;
          axes[h.axis].flags += 1;
        }
      });
      if (state.scanResult.habits.filter((h) => h.axis === 'accuracy').length === 0) {
        axes.accuracy.checks += 1;
        axes.accuracy.hits += 1;
      }
      if (state.scanResult.habits.filter((h) => h.axis === 'register').length === 0) {
        axes.register.checks += 1;
        axes.register.hits += 1;
      }
      if (state.scanResult.strengths.length > 0) {
        axes.structure.checks += 1;
        axes.structure.hits += 1;
      }
    }

    // Build top 3 concrete drills prioritized by missed items + writing flags + track defaults
    const drillPriority = [];
    const pushDrill = (key) => {
      if (key && DRILL_CATALOG[key] && !drillPriority.includes(key)) {
        drillPriority.push(key);
      }
    };

    missedItems.forEach((item) => pushDrill(item.drillKey));
    if (state.scanResult) {
      state.scanResult.habits.forEach((h) => pushDrill(h.drillKey));
      if (state.scanResult.strengths.length === 0) {
        pushDrill('structural-shifts');
      }
    }

    const trackFallbacks = {
      ielts: ['red-pen-challenge', 'structural-shifts', 'proofread-sniper', 'templates-backfire', 'spoken-slips', 'task1-verbs'],
      cae: ['part4-workbench', 'red-pen-challenge', 'red-pen-checklist', 'structural-shifts', 'common-mistakes', 'spoken-slips'],
      cpe: ['part4-workbench', 'templates-backfire', 'red-pen-checklist', 'spoken-slips', 'common-mistakes'],
      exec: ['spoken-slips', 'common-mistakes', 'templates-backfire', 'red-pen-checklist']
    };
    (trackFallbacks[track.id] || trackFallbacks.ielts).forEach(pushDrill);

    const topDrills = drillPriority.slice(0, 3).map((k) => DRILL_CATALOG[k]);

    // Honest headline pattern (zero fake band scores)
    let headline = 'Complete the 6-item triage clinic or 2-sentence check above to build your personal pattern note.';
    if (answeredCount > 0 || state.scanResult) {
      const totalFlags = missedItems.length + (state.scanResult ? state.scanResult.habits.length : 0);
      if (answeredCount === CLINIC_ITEMS.length && totalFlags === 0) {
        headline =
          'Sharp red-pen eye: you cleared all 6 clinic traps with zero flagged habits. Next focus is live timed execution and subtle argument depth.';
      } else if (totalFlags <= 2) {
        headline =
          'Solid core awareness with ' +
          totalFlags +
          ' clear leak' +
          (totalFlags === 1 ? '' : 's') +
          ' worth tightening before exam day or client work.';
      } else {
        headline =
          'Clear diagnostic signal: ' +
          totalFlags +
          ' repeatable exam habits surfaced. Fixing these 3 patterns first will give you a faster return than memorising new word lists.';
      }
    }

    return {
      track,
      answeredCount,
      correctCount,
      axes,
      missedItems,
      clearedItems,
      topDrills,
      headline
    };
  }

  function buildPlainTextSummary(data) {
    const lines = [
      'GarethEnglish 5-Minute Belfast-Desk Diagnostic Summary',
      'Track: ' + data.track.label,
      '6-Item Red-Pen Clinic: ' + data.answeredCount + '/6 completed (' + data.correctCount + ' caught cleanly)'
    ];

    if (data.missedItems.length > 0) {
      lines.push('Clinic patterns to tighten: ' + data.missedItems.map((i) => i.title).join(', '));
    } else if (data.answeredCount === CLINIC_ITEMS.length) {
      lines.push('Clinic patterns to tighten: None missed in the 6-item clinic');
    }

    if (state.scanResult) {
      lines.push(
        '2-Sentence Writing Check (' +
          state.scanResult.words +
          ' words): ' +
          state.scanResult.habits.length +
          ' red-pen flag(s), ' +
          state.scanResult.strengths.length +
          ' C1 structure(s) spotted'
      );
      if (state.scanResult.habits.length > 0) {
        lines.push('Writing flags: ' + state.scanResult.habits.map((h) => h.label).join('; '));
      }
      if (state.scanResult.strengths.length > 0) {
        lines.push('C1 signals spotted: ' + state.scanResult.strengths.map((s) => s.label).join(', '));
      }
    } else {
      lines.push('2-Sentence Writing Check: Not run yet');
    }

    lines.push('Top 3 next drills:');
    data.topDrills.forEach((d, idx) => {
      lines.push('  ' + (idx + 1) + '. ' + d.title + ' (https://garethenglish.com/' + d.url + ')');
    });

    lines.push('Note: Pattern diagnostic only (not an official IELTS band or Cambridge grade).');
    return lines.join('\n');
  }

  function updateProgressAndSummary() {
    const data = computeDiagnosticData();

    // Update progress strip
    const trackPill = document.getElementById('prog-track-label');
    if (trackPill) trackPill.textContent = data.track.shortLabel;

    const clinicPill = document.getElementById('prog-clinic-count');
    if (clinicPill) clinicPill.textContent = data.answeredCount + ' / ' + CLINIC_ITEMS.length;

    const scanPill = document.getElementById('prog-scan-status');
    if (scanPill) scanPill.textContent = state.scanResult ? 'Scanned' : 'Optional';

    const clinicBar = document.getElementById('clinic-progress-fill');
    if (clinicBar) {
      const pct = Math.round((data.answeredCount / CLINIC_ITEMS.length) * 100);
      clinicBar.style.width = pct + '%';
    }

    // Smooth 4-step segmented progress bar
    const overallPct = Math.min(
      100,
      15 + Math.round((data.answeredCount / CLINIC_ITEMS.length) * 65) + (state.scanResult ? 20 : 0)
    );
    const overallFill = document.getElementById('overall-progress-fill');
    const overallBar = document.getElementById('overall-progress-bar');
    const overallPctEl = document.getElementById('overall-progress-pct');
    if (overallFill) overallFill.style.width = overallPct + '%';
    if (overallBar) overallBar.setAttribute('aria-valuenow', String(overallPct));
    if (overallPctEl) {
      overallPctEl.textContent = overallPct >= 100 ? '100% complete' : overallPct + '% complete';
    }
    const dot2 = document.getElementById('dot-step-2');
    const dot3 = document.getElementById('dot-step-3');
    const dot4 = document.getElementById('dot-step-4');
    if (dot2) {
      dot2.classList.toggle('is-done', data.answeredCount === CLINIC_ITEMS.length);
      dot2.classList.toggle('is-current', data.answeredCount < CLINIC_ITEMS.length);
    }
    if (dot3) {
      dot3.classList.toggle('is-done', Boolean(state.scanResult));
      dot3.classList.toggle('is-current', data.answeredCount === CLINIC_ITEMS.length && !state.scanResult);
    }
    if (dot4) {
      dot4.classList.toggle('is-done', data.answeredCount === CLINIC_ITEMS.length);
    }

    // Refined Visual Readiness Profile Card (warm, honest, zero guarantee hype)
    const profileBadge = document.getElementById('profile-signal-badge');
    const profileTitle = document.getElementById('profile-signal-title');
    const profileNote = document.getElementById('profile-signal-note');
    const profileStrip = document.getElementById('profile-seg-strip');
    const reviewMissedBtn = document.getElementById('review-missed-clinic-btn');
    if (profileBadge && profileTitle && profileNote) {
      const totalFlags = data.missedItems.length + (state.scanResult ? state.scanResult.habits.length : 0);
      profileBadge.className = 'profile-signal-badge';
      if (data.answeredCount === 0 && !state.scanResult) {
        profileBadge.textContent = 'Awaiting Check';
        profileTitle.textContent = 'Complete the 6-item clinic or 2-sentence check above';
        profileNote.textContent =
          'Your honest readiness snapshot across Accuracy, C1 Structure, Spoken Tense, and Register updates here live as you answer.';
      } else if (data.answeredCount === CLINIC_ITEMS.length && totalFlags === 0) {
        profileBadge.classList.add('is-strong');
        profileBadge.textContent = data.track.shortLabel + ' · Sharp Red-Pen Eye';
        profileTitle.textContent = 'All 6 core habits spotted cleanly (zero surface flags)';
        profileNote.textContent =
          'You caught every repeating agreement, clause, tense, and register slip in the clinic. Next high-leverage step is timed writing execution and nuanced task development rather than basic grammar drills.';
      } else if (totalFlags <= 2) {
        profileBadge.classList.add('is-mixed');
        profileBadge.textContent = data.track.shortLabel + ' · Solid Core, Minor Leaks';
        profileTitle.textContent =
          data.correctCount +
          ' / ' +
          Math.max(data.answeredCount, 1) +
          ' clinic items clean (' +
          totalFlags +
          ' pattern' +
          (totalFlags === 1 ? '' : 's') +
          ' to tighten)';
        profileNote.textContent =
          'Your underlying C1 instincts are steady, with just ' +
          totalFlags +
          ' repeatable leak' +
          (totalFlags === 1 ? '' : 's') +
          ' worth tidying up before exam day or client work. Focus on the top drills below first.';
      } else {
        profileBadge.classList.add('is-focus');
        profileBadge.textContent = data.track.shortLabel + ' · Priority Cleanup';
        profileTitle.textContent =
          totalFlags + ' repeatable habits surfaced across your check';
        profileNote.textContent =
          'Good news: these are mechanical, fixable habits rather than vocabulary gaps. Tidying up the specific red-pen flags below will lift your writing accuracy far faster than memorising word lists.';
      }
    }
    if (profileStrip) {
      profileStrip.innerHTML = Object.keys(data.axes)
        .map((key) => {
          const ax = data.axes[key];
          let pct = 0;
          let tone = 'axis-pending';
          if (ax.checks > 0) {
            pct = Math.max(15, Math.round((ax.hits / ax.checks) * 100));
            tone = ax.flags === 0 ? 'axis-strong' : pct >= 50 ? 'axis-mixed' : 'axis-focus';
          }
          const shortName = ax.label.split('&')[0].trim();
          return (
            '<div class="profile-seg ' +
            tone +
            '">' +
            '<span class="profile-seg-name">' +
            escapeHtml(shortName) +
            '</span>' +
            '<div class="profile-seg-bar"><div class="profile-seg-fill" style="width:' +
            pct +
            '%"></div></div>' +
            '</div>'
          );
        })
        .join('');
    }
    if (reviewMissedBtn) {
      reviewMissedBtn.hidden = data.missedItems.length === 0;
      if (data.missedItems.length > 0) {
        reviewMissedBtn.textContent =
          'Review ' +
          data.missedItems.length +
          ' Missed Clinic Item' +
          (data.missedItems.length === 1 ? '' : 's') +
          ' ↑';
      }
    }

    // Update Step 4 headline, track desk note, axis meters, drills, and mailto link
    const headlineEl = document.getElementById('summary-headline');
    if (headlineEl) headlineEl.textContent = data.headline;

    const trackBadgeEl = document.getElementById('summary-track-badge');
    if (trackBadgeEl) trackBadgeEl.textContent = data.track.label;

    const deskNoteEl = document.getElementById('summary-desk-note');
    if (deskNoteEl) deskNoteEl.textContent = data.track.deskNote;

    const clinicStatEl = document.getElementById('summary-clinic-stat');
    if (clinicStatEl) {
      clinicStatEl.textContent =
        data.answeredCount === 0
          ? 'Not started'
          : data.correctCount + ' / ' + data.answeredCount + ' caught cleanly';
    }

    const scanStatEl = document.getElementById('summary-scan-stat');
    if (scanStatEl) {
      scanStatEl.textContent = state.scanResult
        ? state.scanResult.habits.length +
          ' flag' +
          (state.scanResult.habits.length === 1 ? '' : 's') +
          ' | ' +
          state.scanResult.strengths.length +
          ' C1 signal' +
          (state.scanResult.strengths.length === 1 ? '' : 's')
        : 'Not run yet';
    }

    const axesContainer = document.getElementById('summary-axes');
    if (axesContainer) {
      axesContainer.innerHTML = Object.keys(data.axes)
        .map((key) => {
          const ax = data.axes[key];
          let statusLabel = 'Pending';
          let barPct = 0;
          let toneClass = 'axis-pending';

          if (ax.checks > 0) {
            barPct = Math.round((ax.hits / ax.checks) * 100);
            if (ax.flags === 0) {
              statusLabel = 'Steady (' + ax.hits + '/' + ax.checks + ')';
              toneClass = 'axis-strong';
            } else if (barPct >= 50) {
              statusLabel = 'Worth tightening (' + ax.flags + ' flag' + (ax.flags === 1 ? '' : 's') + ')';
              toneClass = 'axis-mixed';
            } else {
              statusLabel = 'Priority focus (' + ax.flags + ' flag' + (ax.flags === 1 ? '' : 's') + ')';
              toneClass = 'axis-focus';
            }
          }

          return (
            '<div class="axis-row ' +
            toneClass +
            '">' +
            '<div class="axis-row-head">' +
            '<span class="axis-name">' +
            escapeHtml(ax.label) +
            '</span>' +
            '<span class="axis-status">' +
            escapeHtml(statusLabel) +
            '</span>' +
            '</div>' +
            '<div class="axis-track" aria-hidden="true">' +
            '<div class="axis-fill" style="width:' +
            (ax.checks > 0 ? Math.max(barPct, 12) : 0) +
            '%"></div>' +
            '</div>' +
            '<p class="axis-detail">' +
            escapeHtml(ax.detail) +
            '</p>' +
            '</div>'
          );
        })
        .join('');
    }

    const drillsContainer = document.getElementById('summary-drills');
    if (drillsContainer) {
      drillsContainer.innerHTML = data.topDrills
        .map(
          (drill, index) =>
            '<a class="drill-rec-card" href="' +
            escapeHtml(drill.url) +
            '">' +
            '<div class="drill-rec-top">' +
            '<span class="drill-rec-rank">Priority ' +
            (index + 1) +
            '</span>' +
            '<span class="drill-rec-tag">' +
            escapeHtml(drill.tag) +
            '</span>' +
            '</div>' +
            '<h4 class="drill-rec-title">' +
            escapeHtml(drill.title) +
            '</h4>' +
            '<p class="drill-rec-copy">' +
            escapeHtml(drill.summary) +
            '</p>' +
            '<span class="drill-rec-link">Open free guide &rarr;</span>' +
            '</a>'
        )
        .join('');
    }

    const plainText = buildPlainTextSummary(data);
    const previewEl = document.getElementById('summary-copy-preview');
    if (previewEl) previewEl.textContent = plainText;

    const emailLink = document.getElementById('summary-email-link');
    if (emailLink) {
      const subject = encodeURIComponent('5-Minute Diagnostic Summary (' + data.track.shortLabel + ')');
      const body = encodeURIComponent(
        'Hi Gareth,\n\nHere is my 5-minute diagnostic summary from GarethEnglish.com:\n\n' +
          plainText +
          '\n\nI would like to ask about booking a starter session or written essay feedback.'
      );
      emailLink.setAttribute('href', 'mailto:gareth@garethenglish.com?subject=' + subject + '&body=' + body);
    }
  }

  /* ---------- Copy to Clipboard ---------- */
  function copyDiagnosticSummary(btn) {
    const data = computeDiagnosticData();
    const text = buildPlainTextSummary(data);

    const onSuccess = () => {
      SoundEngine.tick();
      const orig = btn.getAttribute('data-label') || 'Copy Diagnostic Summary';
      btn.textContent = 'Copied to clipboard';
      btn.classList.add('is-copied');
      announce('Diagnostic summary copied to clipboard. You can paste it into your booking note or email.');
      setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('is-copied');
      }, 2400);
      if (typeof window.trackFunnelEvent === 'function') {
        window.trackFunnelEvent('diagnostic_summary_copied', { track: state.track });
      }
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(text)
        .then(onSuccess)
        .catch(() => fallbackCopy(text, onSuccess));
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    try {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      onSuccess();
    } catch (_) {
      announce('Could not access clipboard automatically. You can select the plain-text summary below.');
    }
  }

  /* ---------- Bootstrap & Event Wiring ---------- */
  function init() {
    const existingList = document.getElementById('clinic-list');
    if (existingList && !existingList.querySelector('.clinic-card')) {
      renderClinic();
    } else if (existingList) {
      // Ensure subtle keycap badges (1-3) are present on pre-rendered HTML cards too
      existingList.querySelectorAll('.clinic-card').forEach((card) => {
        card.querySelectorAll('.clinic-opt-btn').forEach((btn, idx) => {
          if (!btn.querySelector('.clinic-opt-kbd')) {
            const kbd = document.createElement('kbd');
            kbd.className = 'kbd-cap clinic-opt-kbd';
            kbd.setAttribute('aria-hidden', 'true');
            kbd.textContent = String(idx + 1);
            btn.appendChild(kbd);
          }
        });
      });
    }

    let activeClinicIdx = 0;
    function setActiveClinicCard(index, scrollIntoView) {
      const cards = Array.from(document.querySelectorAll('#clinic-list .clinic-card'));
      if (!cards.length) return;
      activeClinicIdx = Math.max(0, Math.min(cards.length - 1, index));
      cards.forEach((c, i) => {
        const isActive = i === activeClinicIdx;
        c.classList.toggle('is-kb-active', isActive);
        if (isActive && !c.hasAttribute('tabindex')) c.setAttribute('tabindex', '-1');
      });
      if (scrollIntoView) {
        try {
          cards[activeClinicIdx].focus({ preventScroll: true });
        } catch (_) {}
        cards[activeClinicIdx].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    setActiveClinicCard(0, false);

    updateProgressAndSummary();

    // Sound mute toggle
    const soundBtn = document.getElementById('sound-toggle-btn');
    const syncSoundBtn = () => {
      if (!soundBtn) return;
      const isMuted = SoundEngine.isMuted();
      soundBtn.setAttribute('aria-pressed', String(!isMuted));
      const labelEl = soundBtn.querySelector('.sound-label');
      if (labelEl) labelEl.textContent = isMuted ? 'Sound: Muted (M)' : 'Sound: On (M)';
      soundBtn.classList.toggle('is-muted', isMuted);
    };
    syncSoundBtn();
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        SoundEngine.toggleMute();
        syncSoundBtn();
        announce(SoundEngine.isMuted() ? 'Click sounds muted.' : 'Click sounds enabled.');
      });
    }

    // Step 1: Track selector
    const trackOrder = ['ielts', 'cae', 'cpe', 'exec'];
    function selectTrackById(val) {
      if (!TRACKS[val]) return;
      state.track = val;
      SoundEngine.tick();
      document.querySelectorAll('input[name="candidate_track"]').forEach((r) => {
        r.checked = r.value === val;
      });
      document.querySelectorAll('.track-card').forEach((card) => {
        card.classList.toggle('is-active', card.getAttribute('data-track-card') === val);
      });
      updateProgressAndSummary();
      announce('Candidate track set to ' + TRACKS[val].label + '.');
    }

    document.querySelectorAll('input[name="candidate_track"]').forEach((radio) => {
      radio.addEventListener('change', (e) => selectTrackById(e.target.value));
    });

    // Optional Step 1 Digital / Inspera tips checkbox -> Step 4 tip strip
    const digitalCheckbox = document.getElementById('digital-exam-opt');
    const digitalStrip = document.getElementById('digital-exam-tips-strip');
    if (digitalCheckbox && digitalStrip) {
      const syncDigitalStrip = () => {
        digitalStrip.hidden = !digitalCheckbox.checked;
      };
      syncDigitalStrip();
      digitalCheckbox.addEventListener('change', () => {
        SoundEngine.tick();
        syncDigitalStrip();
        announce(
          digitalCheckbox.checked
            ? 'Computer-delivered and Inspera no-spellcheck tips added to Step 4.'
            : 'Computer-delivered exam tips hidden from Step 4.'
        );
      });
    }

    // Step 2: Clinic delegation
    const clinicList = document.getElementById('clinic-list');
    if (clinicList) {
      clinicList.addEventListener('click', (e) => {
        const card = e.target.closest('.clinic-card');
        if (card) {
          const cards = Array.from(clinicList.querySelectorAll('.clinic-card'));
          const idx = cards.indexOf(card);
          if (idx >= 0) setActiveClinicCard(idx, false);
        }
        const btn = e.target.closest('.clinic-opt-btn');
        if (!btn) return;
        handleClinicChoice(btn.getAttribute('data-item-id'), btn.getAttribute('data-opt-id'));
      });
    }

    const resetBtn = document.getElementById('clinic-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.answers = {};
        SoundEngine.tick();
        renderClinic();
        setActiveClinicCard(0, false);
        updateProgressAndSummary();
        announce('6-item triage clinic reset.');
      });
    }

    const reviewMissedBtn = document.getElementById('review-missed-clinic-btn');
    if (reviewMissedBtn) {
      reviewMissedBtn.addEventListener('click', () => {
        const firstMissedIdx = CLINIC_ITEMS.findIndex(
          (item) => state.answers[item.id] && !state.answers[item.id].correct
        );
        if (firstMissedIdx >= 0) {
          setActiveClinicCard(firstMissedIdx, true);
        }
      });
    }

    // Global Keyboard Navigation: 1-4 (Track in Step 1, Verdict 1-3 in Step 2), Enter next, M mute
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      const activeEl = document.activeElement;
      const tag = ((activeEl && activeEl.tagName) || '').toLowerCase();
      const inputType = ((activeEl && activeEl.type) || '').toLowerCase();
      if (
        tag === 'textarea' ||
        tag === 'select' ||
        (tag === 'input' && inputType !== 'radio' && inputType !== 'checkbox') ||
        (activeEl && activeEl.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        SoundEngine.toggleMute();
        syncSoundBtn();
        announce(SoundEngine.isMuted() ? 'Click sounds muted.' : 'Click sounds enabled.');
        return;
      }

      if (/^[1-4]$/.test(e.key)) {
        const keyNum = Number(e.key);
        const step1 = document.getElementById('step-1');
        const inStep1Focus = Boolean(activeEl && step1 && step1.contains(activeEl));
        if (inStep1Focus) {
          e.preventDefault();
          selectTrackById(trackOrder[keyNum - 1]);
          return;
        }
        const cards = Array.from(document.querySelectorAll('#clinic-list .clinic-card'));
        const activeCard = cards[activeClinicIdx];
        if (activeCard && keyNum <= 3) {
          const opts = activeCard.querySelectorAll('.clinic-opt-btn');
          if (opts[keyNum - 1]) {
            e.preventDefault();
            opts[keyNum - 1].click();
          }
        }
        return;
      }

      if (e.key === 'Enter') {
        const isAnsweredOptBtn =
          activeEl &&
          activeEl.classList &&
          activeEl.classList.contains('clinic-opt-btn') &&
          activeEl.getAttribute('aria-pressed') === 'true';
        if ((tag === 'button' && !isAnsweredOptBtn) || tag === 'a' || tag === 'summary') {
          return;
        }
        const cards = Array.from(document.querySelectorAll('#clinic-list .clinic-card'));
        if (!cards.length) return;
        const step1 = document.getElementById('step-1');
        if (activeEl && step1 && step1.contains(activeEl)) {
          e.preventDefault();
          setActiveClinicCard(0, true);
          return;
        }
        const answeredCount = Object.keys(state.answers).length;
        if (answeredCount < CLINIC_ITEMS.length) {
          let nextIdx = -1;
          for (let offset = 1; offset <= CLINIC_ITEMS.length; offset++) {
            const candidate = (activeClinicIdx + offset) % CLINIC_ITEMS.length;
            if (!state.answers[CLINIC_ITEMS[candidate].id]) {
              nextIdx = candidate;
              break;
            }
          }
          if (nextIdx >= 0) {
            e.preventDefault();
            setActiveClinicCard(nextIdx, true);
          }
        } else {
          const step3 = document.getElementById('step-3');
          if (step3) {
            e.preventDefault();
            step3.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    });

    // Step 3: Live 2-Sentence Self-Check Form (validate-input-after-interaction)
    const form = document.getElementById('self-check-form');
    const textarea = document.getElementById('self-check-input');
    const errorEl = document.getElementById('self-check-error');
    const wordCounterEl = document.getElementById('self-check-word-count');

    const updateWordCount = () => {
      if (!textarea || !wordCounterEl) return;
      const count = countWords(textarea.value);
      wordCounterEl.textContent = count + ' word' + (count === 1 ? '' : 's');
    };

    if (textarea) {
      updateWordCount();

      textarea.addEventListener('blur', () => {
        if (textarea.value.trim().length > 0 || state.textareaTouched) {
          state.textareaTouched = true;
          validateSelfCheckInput(textarea, errorEl, { announceError: true });
        }
      });

      textarea.addEventListener('input', () => {
        updateWordCount();
        if (state.textareaTouched) {
          validateSelfCheckInput(textarea, errorEl, { announceError: false });
        }
      });
    }

    if (form && textarea) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.textareaTouched = true;
        const ok = validateSelfCheckInput(textarea, errorEl, { announceError: true });
        if (!ok) {
          SoundEngine.wrong();
          textarea.focus();
          return;
        }
        state.scanResult = scanWritingSample(textarea.value);
        SoundEngine.complete();
        renderScanOutput(state.scanResult);
        updateProgressAndSummary();
        announce(
          'Scan complete: ' +
            state.scanResult.habits.length +
            ' red-pen habit flag' +
            (state.scanResult.habits.length === 1 ? '' : 's') +
            ' and ' +
            state.scanResult.strengths.length +
            ' C1 structure signal' +
            (state.scanResult.strengths.length === 1 ? '' : 's') +
            ' found.'
        );
        if (typeof window.trackFunnelEvent === 'function') {
          window.trackFunnelEvent('diagnostic_writing_scanned', {
            track: state.track,
            flags: state.scanResult.habits.length,
            strengths: state.scanResult.strengths.length
          });
        }
      });
    }

    // Sample loader chips
    document.querySelectorAll('[data-load-sample]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!textarea) return;
        const sampleKey = btn.getAttribute('data-load-sample');
        if (sampleKey === 'clear') {
          textarea.value = '';
          state.textareaTouched = false;
          state.scanResult = null;
          setFieldErrorState(textarea, errorEl, '');
          updateWordCount();
          renderScanOutput(null);
          updateProgressAndSummary();
          SoundEngine.tick();
          announce('Writing box cleared.');
          return;
        }
        if (SAMPLES[sampleKey]) {
          textarea.value = SAMPLES[sampleKey];
          state.textareaTouched = true;
          updateWordCount();
          validateSelfCheckInput(textarea, errorEl, { announceError: false });
          state.scanResult = scanWritingSample(textarea.value);
          SoundEngine.tick();
          renderScanOutput(state.scanResult);
          updateProgressAndSummary();
          announce('Loaded sample text and ran red-pen scan.');
        }
      });
    });

    // Step 4: Copy button
    const copyBtn = document.getElementById('copy-summary-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => copyDiagnosticSummary(copyBtn));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
