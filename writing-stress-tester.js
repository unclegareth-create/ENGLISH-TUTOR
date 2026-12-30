/* === GARETHENGLISH LIVE ESSAY SYNTAX STRESS-TESTER ===
   Deterministic client-side lexical & syntactic diagnostic engine for how-i-mark.html.
   Exposes window.SyntaxStressTester and mounts into #live-syntax-stress-tester.
   Zero external dependencies.
======================================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'gm_last_essay_scan';

  // 1. B1/B2 Crutch Words & Template Cliché Dictionary (Flagged in Amber)
  // Ordered longest-first during regex compilation to prevent partial sub-matches.
  const AMBER_RULES = [
    {
      id: 'cliche-rapid-dev',
      phrase: 'with the rapid development of',
      kind: 'cliche',
      label: 'Canned Factory Opener',
      replacement: 'The proliferation of [noun]... / As [sector] continues to accelerate,...',
      note: 'The classic template opener taught by test-prep factories. Examiners spot it in three seconds flat. Open with an abstract noun phrase ("The rapid proliferation of...") or a specific active clause.'
    },
    {
      id: 'cliche-coin',
      phrase: 'every coin has two sides',
      kind: 'cliche',
      label: 'Memorised Template Idiom',
      replacement: 'While this approach yields clear benefits, its systemic drawbacks warrant scrutiny.',
      note: 'This phrase puts Cambridge and IELTS examiners straight to sleep. It is the textbook hallmark of a memorised Band 6.0 template. Use a concessive "While..." clause instead.'
    },
    {
      id: 'cliche-undeniable',
      phrase: 'it is undeniable that',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'It is widely argued that... / Empirical evidence increasingly suggests that...',
      note: 'Under the May 2023 IELTS descriptors, sweeping claims like "it is undeniable that" trigger the Task Response Band 7 over-generalisation limit. Hedging calmly ("It is widely argued that...", "tend to", "in many cases") lifts precision to Band 8.'
    },
    {
      id: 'overgen-everyone-knows',
      phrase: 'everyone knows',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'It is widely recognised that... / In many cases, evidence shows...',
      note: 'Sweeping claims ("everyone knows") trigger the May 2023 IELTS Task Response Band 7 over-generalisation ceiling. Hedge with "tend to", "frequently", or "in many cases" for Band 8 precision.'
    },
    {
      id: 'overgen-all-people',
      phrase: 'all people',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'a substantial proportion of residents / many citizens / in many cases',
      note: 'Treating an entire population as uniform ("all people") caps Task Response at Band 7 over-generalisation under May 2023 IELTS criteria. Narrow the group and hedge with "frequently" or "tend to".'
    },
    {
      id: 'overgen-nobody',
      phrase: 'nobody',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'few residents / rarely do commentators / seldom',
      note: 'Blanket negatives like "nobody" over-generalise complex social issues (May 2023 Task Response Band 7 ceiling). Soften to "few", "rarely", or "in many cases".'
    },
    {
      id: 'overgen-always-leads',
      phrase: 'always leads to',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'frequently results in / tends to contribute to / in many cases triggers',
      note: 'Absolute causation ("always leads to") marks Band 7 over-generalisation under the May 2023 IELTS descriptors. Swap to "tend to", "frequently", or "in many cases" for Band 8 nuance.'
    },
    {
      id: 'overgen-never-works',
      phrase: 'never works',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'rarely succeeds in isolation / frequently falls short / tends to struggle',
      note: 'Dismissing a policy with "never works" is a May 2023 Task Response Band 7 over-generalisation. Qualify when and why it tends to fall short.'
    },
    {
      id: 'overgen-every-country',
      phrase: 'in every country',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'across many economies / in numerous urban centres / frequently',
      note: 'Claiming something holds "in every country" is an unverified universal generalisation (May 2023 TR Band 7 limit). Narrow to "in many cases" or "across numerous economies".'
    },
    {
      id: 'overgen-completely-eliminates',
      phrase: 'completely eliminates',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'markedly reduces / substantially curtails / tends to curb',
      note: 'Policies rarely "completely eliminate" a problem. Under May 2023 Task Response rules, absolute outcomes keep arguments stuck at Band 7 over-generalisation; hedge with "markedly reduces" or "frequently curbs".'
    },
    {
      id: 'overgen-definitely-proves',
      phrase: 'definitely proves',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'strongly suggests / frequently indicates / lends weight to',
      note: 'Over-confident phrasing ("definitely proves") signals Band 7 over-generalisation under May 2023 IELTS descriptors. Use cautious academic verbs ("strongly suggests", "tends to show").'
    },
    {
      id: 'overgen-guarantees-that',
      phrase: 'guarantees that',
      kind: 'overgen',
      label: 'May 2023 TR Band 7 Over-Generalisation',
      replacement: 'increases the likelihood that / tends to ensure that / in many cases helps',
      note: 'Saying a measure "guarantees that" an outcome will follow is a May 2023 Task Response Band 7 over-generalisation. Soften with "tends to", "frequently", or "in many cases".'
    },
    {
      id: 'cliche-last-least',
      phrase: 'last but not least',
      kind: 'cliche',
      label: 'Conversational Cliché',
      replacement: 'Finally, and perhaps most significantly,... / Equally worthy of consideration is...',
      note: 'A worn-out toastmaster\'s phrase. If your final argument matters, elevate it with "Finally, and perhaps most significantly," or an inverted structure.'
    },
    {
      id: 'cliche-sword',
      phrase: 'double-edged sword',
      kind: 'cliche',
      label: 'Overused Essay Metaphor',
      replacement: 'carries both distinct merits and systemic risks / a catalyst for both progress and friction',
      note: 'If I had a pound for every "double-edged sword" in an IELTS script, I could buy half of Belfast. Name the specific policy tension instead of hiding behind a stock cliché.'
    },
    {
      id: 'cliche-nutshell',
      phrase: 'in a nutshell',
      kind: 'cliche',
      label: 'Informal Spoken Idiom',
      replacement: 'Ultimately,... / Taken together, these factors suggest that...',
      note: '"In a nutshell" belongs in a pub chat, not a formal essay. Anchor your concluding paragraph with "Ultimately," or "Consequently,".'
    },
    {
      id: 'weak-a-lot-of',
      phrase: 'a lot of',
      kind: 'weak',
      label: 'Informal B1 Quantifier',
      replacement: 'a substantial proportion of / considerable / numerous',
      note: '"A lot of" drops your register straight into casual speech. Distinguish countable nouns ("numerous", "a wide array of") from uncountable nouns ("considerable", "extensive").'
    },
    {
      id: 'weak-lots-of',
      phrase: 'lots of',
      kind: 'weak',
      label: 'Informal B1 Quantifier',
      replacement: 'a significant number of / extensive / widespread',
      note: 'Far too conversational for IELTS Task 2 or Cambridge C1 Advanced. Upgrade to "a significant number of" or "extensive".'
    },
    {
      id: 'cliche-nowadays',
      phrase: 'nowadays',
      kind: 'cliche',
      label: 'Overused Template Opener',
      replacement: 'In contemporary urban/academic contexts,... (or open directly with a "Whether..." noun clause)',
      note: 'Examiners mark forty scripts before lunch, and thirty-five of them start with "Nowadays". Toss it out right off the bat and open with the core subject noun or a "Whether..." clause.'
    },
    {
      id: 'cliche-furthermore',
      phrase: 'furthermore',
      kind: 'cliche',
      label: 'Mechanical Linker Overuse',
      replacement: 'What further reinforces this view is... / Equally significant is...',
      note: 'Like "Moreover", "Furthermore" is often bolted onto sentences like a blunt brick. Stitch your clauses together using a cleft sentence ("What further complicates this is...") instead.'
    },
    {
      id: 'cliche-moreover',
      phrase: 'moreover',
      kind: 'cliche',
      label: 'Mechanical Linker Overuse',
      replacement: 'Not only [aux + subject + verb], but... also... / Compounding this issue,...',
      note: 'Starting every second sentence with "Moreover" makes your paragraph march like a robot. Replace mechanical linkers with a negative inversion ("Not only does...") or a participial link.'
    },
    {
      id: 'cliche-ubiquitous',
      phrase: 'ubiquitous',
      kind: 'cliche',
      label: 'May 2023 LR Band 6 "Risk-Taker" Trap',
      replacement: 'pervasive / deeply embedded in daily life / widespread',
      note: 'Under the May 2023 IELTS descriptors, forcing word-list items like "ubiquitous" triggers the LR Band 6 "risk-taker" trap: ambitious vocabulary that clashes with surrounding register or collocation. Try "pervasive" or "widespread".'
    },
    {
      id: 'cliche-paramount',
      phrase: 'paramount',
      kind: 'cliche',
      label: 'May 2023 LR Band 6 "Risk-Taker" Trap',
      replacement: 'of central importance / crucial / vital to long-term viability',
      note: 'Textbook May 2023 LR Band 6 "risk-taker" trap: candidates reach for "paramount" and trigger collocation or grammar errors ("is paramount important"). Keep your footing sure with "of central importance" or "crucial".'
    },
    {
      id: 'cliche-conundrum',
      phrase: 'conundrum',
      kind: 'cliche',
      label: 'May 2023 LR Band 6 "Risk-Taker" Trap',
      replacement: 'policy dilemma / systemic challenge / structural tension',
      note: 'Official May 2023 LR Band 6 descriptors explicitly warn against "risk-takers" who force rare words into unnatural contexts. A "conundrum" is a parlour riddle; in an essay, call it a "policy dilemma" or "systemic challenge".'
    },
    {
      id: 'cliche-plethora',
      phrase: 'plethora',
      kind: 'cliche',
      label: 'May 2023 LR Band 6 "Risk-Taker" Trap',
      replacement: 'a wide array of / a multitude of / numerous',
      note: 'A prime May 2023 LR Band 6 "risk-taker" trap: dropping memorised list words like "plethora" causes awkward register clashes and caps Lexical Resource at Band 6. Use "a wide array of" or "numerous".'
    },
    {
      id: 'weak-things',
      phrase: 'things',
      kind: 'weak',
      label: 'Vague Placeholder Noun (B1)',
      replacement: 'factors / measures / considerations / dimensions',
      note: '"Things" is an empty sack. Name the exact academic category: "socio-economic factors", "regulatory measures", or "practical considerations".'
    },
    {
      id: 'weak-really',
      phrase: 'really',
      kind: 'weak',
      label: 'Spoken Intensifier (B1)',
      replacement: 'considerably / demonstrably / markedly',
      note: 'Leave "really" at the door when sitting a formal writing paper. Use "considerably", "demonstrably", or "markedly".'
    },
    {
      id: 'weak-stuff',
      phrase: 'stuff',
      kind: 'weak',
      label: 'Colloquial Noun (B1)',
      replacement: 'materials / commodities / provisions / aspects',
      note: 'Never let "stuff" slip into an exam script: it triggers an immediate register penalty under Communicative Achievement and Lexical Resource.'
    },
    {
      id: 'weak-small',
      phrase: 'small',
      kind: 'weak',
      label: 'Basic B1 Adjective',
      replacement: 'negligible / marginal / modest',
      note: 'In academic evaluation, replace "small effect" or "small change" with precise collocations: "marginal gains", "negligible impact", or "modest reduction".'
    },
    {
      id: 'weak-very',
      phrase: 'very',
      kind: 'weak',
      label: 'Weak Intensifier (B1)',
      replacement: 'markedly / acutely / profoundly (or choose a stronger base adjective)',
      note: '"Very" is the lazy cousin of precise lexis. Instead of "very important", write "crucial"; instead of "very different", write "markedly distinct".'
    },
    {
      id: 'weak-good',
      phrase: 'good',
      kind: 'weak',
      label: 'Vague B1 Adjective',
      replacement: 'beneficial / constructive / advantageous / viable',
      note: '"Good" tells the examiner nothing about how or why a policy works. Is it "economically viable", "socially constructive", or "pedagogically sound"?'
    },
    {
      id: 'weak-make',
      phrase: 'make',
      kind: 'weak',
      label: 'Delexicalised B1 Verb',
      replacement: 'generate / foster / render / implement / establish',
      note: 'Relying on "make" ("make laws", "make people happy") starves your essay of topic collocations. Use "enact legislation", "foster well-being", or "render policies effective".'
    },
    {
      id: 'weak-bad',
      phrase: 'bad',
      kind: 'weak',
      label: 'Vague B1 Adjective',
      replacement: 'detrimental / counterproductive / adverse / corrosive',
      note: 'Swap blunt "bad" for precise academic impact: "detrimental to public health", "counterproductive", or "adverse outcomes".'
    },
    {
      id: 'weak-big',
      phrase: 'big',
      kind: 'weak',
      label: 'Vague B1 Adjective',
      replacement: 'substantial / far-reaching / profound / pronounced',
      note: '"Big problem" or "big impact" caps your Lexical Resource. Upgrade to "far-reaching implications", "pronounced disparity", or "substantial hurdle".'
    },
    {
      id: 'weak-get',
      phrase: 'get',
      kind: 'weak',
      label: 'Delexicalised B1 Verb',
      replacement: 'acquire / obtain / secure / attain',
      note: '"Get" is the Swiss Army knife of spoken English, which makes it poison for formal essays. Swap "get skills/jobs" for "acquire competencies" or "secure employment".'
    }
  ];

  // 2. C1/C2 High-Scoring Structural Marker Categories (Highlighted in Emerald Green)
  // Ordered with specific Introductory 'It' / Passive Reporting ahead of It-Clefts so
  // preparatory 'It' frames are never misclassified as clefts.
  const EMERALD_CATEGORIES = [
    {
      id: 'inversion',
      title: 'Negative & Restrictive Inversions',
      formula: 'Negative Adverbial + Auxiliary + Subject + Main Verb',
      tip: 'Try opening a key rebuttal sentence with "Not only do/does...", "Seldom has...", "On no account must...", or "Only by investing in... can authorities...".',
      patterns: [
        /\bNot only\s+(?:do|does|did|is|are|was|were|can|could|should|will|would|have|has|had)\b(?:\s+[a-zA-Z'-]+){1,4}/gi,
        /\b(?:Seldom|Rarely|Never before|Never)\s+(?:do|does|did|have|has|had|is|are|was|were|can|could|will|would)\b(?:\s+[a-zA-Z'-]+){1,3}/gi,
        /\bLittle\s+(?:did|do|does)\b(?:\s+[a-zA-Z'-]+){1,3}/gi,
        /\b(?:Under no circumstances|On no account|In no way|By no means)\s+(?:should|must|can|could|will|would|do|does|did|is|are)\b(?:\s+[a-zA-Z'-]+){1,3}/gi,
        /\b(?:At no time|At no point)\s+(?:did|do|does|was|were|have|has|had|should|must)\b(?:\s+[a-zA-Z'-]+){1,3}/gi,
        /\b(?:Hardly|Scarcely|No sooner)\s+had\b(?:\s+[a-zA-Z'-]+){1,4}/gi,
        /\bNot until\b[^.?!;]{3,60}?\b(?:did|was|were|could|would|can|will|do|does|have|has|had)\s+(?:the\s+|a\s+|an\s+|this\s+|these\s+)?[a-zA-Z'-]+/gi,
        /\bOnly\s+(?:by|when|after|through|once|if)\b[^.?!;]{3,65}?\b(?:can|could|will|would|do|does|did|is|are|was|were|should|may|might|have|has)\s+(?:the\s+|a\s+|an\s+|this\s+|these\s+)?[a-zA-Z'-]+/gi,
        /\b(?:Had|Were)\s+it\s+not\s+been\s+for\b(?:\s+[a-zA-Z'-]+){1,3}/gi,
        /\bWere\s+it\s+not\s+for\b(?:\s+[a-zA-Z'-]+){1,3}/gi,
        /\bWere\s+(?:the\s+|a\s+|an\s+)?(?:[a-zA-Z'-]+\s+){1,3}to\s+[a-z]{3,}\b/gi
      ]
    },
    {
      id: 'hedging',
      title: 'Introductory "It" & Passive Reporting',
      formula: 'It is widely argued that... | ...is/are believed to... | tend(s) to be',
      tip: 'Replace sweeping personal claims ("I think everyone knows") with introductory "It" or passive reporting ("It is widely argued that...", "...are believed to...").',
      patterns: [
        /\bIt\s+(?:is|was|has\s+been)\s+(?:widely|often|generally|commonly|frequently|increasingly|broadly|universally|frequently)?\s*(?:argued|believed|thought|suggested|acknowledged|recognised|recognized|assumed|claimed|held|accepted|reported|estimated|contended|maintained|understood|noted|observed)\s+that\b/gi,
        /\bIt\s+(?:could|might|may|can|should)\s+(?:well\s+)?be\s+(?:argued|contended|suggested|claimed|observed|noted|maintained)\s+that\b/gi,
        /\bIt\s+is\s+(?:worth\s+noting|imperative|vital|essential|crucial|increasingly\s+evident|abundantly\s+clear)\s+that\b/gi,
        /\b(?:is|are|was|were|has\s+been|have\s+been)\s+(?:widely|often|generally|commonly|increasingly|once|frequently|broadly|largely)?\s*(?:believed|thought|argued|considered|assumed|claimed|reported|alleged|estimated|expected|known|recognised|recognized|understood|held|seen|deemed|found|shown)\s+to\b(?:\s+(?:be|have(?:\s+been)?))?/gi,
        /\b(?:is|are|was|were)\s+(?:widely|generally|commonly|broadly|increasingly)\s+regarded\s+as\b/gi,
        /\bappear(?:s|ed)?\s+to\s+(?:have\s+been|be)\b/gi,
        /\bseem(?:s|ed)?\s+to\s+(?:have\s+been|be)\b/gi,
        /\btend(?:s|ed)?\s+to\s+be\b/gi
      ]
    },
    {
      id: 'cleft',
      title: 'Cleft Sentences (Syntactic Focusing)',
      formula: 'What + Clause + is/was... | It is/was + [Focused Noun/Phrase] + that/who...',
      tip: 'Spotlight your core thesis claim with a Wh-cleft ("What distinguishes sustainable policy is...") or It-cleft ("It is precisely this imbalance that...").',
      patterns: [
        /\bWhat\s+(?!is\b|was\b|are\b|were\b|kind\b|type\b|sort\b|percentage\b|proportion\b|time\b|year\b|reason\b)(?:[a-zA-Z'-]+\s+){1,7}(?:is|was|remains)\b/gi,
        /\bIt\s+(?:is|was)\s+not\s+until\b[^.?!;]{2,60}?\bthat\b/gi,
        /\bIt\s+(?:is|was)\s+(?:precisely|largely|primarily|ultimately|solely|chiefly|only|not\s+only|not\s+merely|above\s+all|specifically)\s+(?:[a-zA-Z'-]+\s+){1,6}(?:that|who)\b/gi,
        /\bIt\s+(?:is|was)\s+(?:the|this|that|these|those|our|their|such|through|by)\s+(?:[a-zA-Z'-]+\s+){1,6}(?:that|who)\b/gi
      ]
    },
    {
      id: 'participle',
      title: 'Participle Clauses (Cause & Consequence)',
      formula: '..., thereby/thus + [verb]ing | Having + [past participle], ... | Faced with...',
      tip: 'Convert clunky "and this causes..." clauses into crisp consequential participle clauses (", thereby fostering...", "Faced with rising costs,...").',
      patterns: [
        /,\s*(?:thereby|thus|consequently)\s+[a-z]{3,}ing\b(?:\s+[a-zA-Z'-]+){0,3}/gi,
        /\bHaving\s+(?:(?:never|already|just|long|once|recently|repeatedly)\s+)?(?:been\s+)?(?:(?!even\b|open\b|then\b|when\b|been\b|need\b|speed\b|seed\b|shed\b|red\b|bed\b|own\b|town\b|down\b|ten\b|men\b)[a-z]{2,}(?:ed|en|wn)|spent|built|felt|kept|left|lost|made|met|paid|read|run|said|seen|sent|set|shown|sought|spoken|stood|struck|taken|taught|thought|told|understood|undergone|withstood|won|written|begun|become|brought|bought|caught|chosen|dealt|done|drawn|driven|fallen|found|given|gone|grown|had|heard|held|known|laid|led)\b(?:\s+(?!is\b|are\b|was\b|were\b)[a-zA-Z'-]+){0,3}/gi,
        /\b(?:Faced\s+with|Driven\s+by|Equipped\s+with|Left\s+unchecked|Viewed\s+from|Compared\s+with|Coupled\s+with)\b(?:\s+[a-zA-Z'-]+){0,4}/gi
      ]
    },
    {
      id: 'nominalisation',
      title: 'Nominalisations & Abstract Noun Phrases',
      formula: 'the proliferation/erosion/implementation/viability of... | a shift towards...',
      tip: 'Pack verb-heavy B2 clauses into dense academic noun phrases ("the implementation of congestion tariffs", "the discrepancy between...").',
      patterns: [
        /\bthe\s+(?:proliferation|erosion|implementation|viability|expansion|adoption|emergence|allocation|decline)\s+of\b(?:\s+(?!is\b|are\b|was\b|were\b|has\b|have\b|had\b|can\b|could\b|will\b|would\b|may\b|might\b|should\b|must\b|forces\b|depends\b|means\b|creates\b|leads\b|results\b|requires\b|remains\b|makes\b|causes\b|reduces\b|increases\b|allows\b|enables\b|suggests\b|shows\b|demonstrates\b|proves\b|highlights\b|reflects\b|reveals\b)[a-zA-Z'-]+){1,3}/gi,
        /\ba\s+shift\s+towards\b(?:\s+(?!is\b|are\b|was\b|were\b|has\b|have\b|had\b|can\b|could\b|will\b|would\b|backed\b)[a-zA-Z'-]+){1,3}/gi,
        /\bthe\s+discrepancy\s+between\b(?:\s+(?!is\b|are\b|was\b|were\b|means\b|has\b|have\b)[a-zA-Z'-]+){1,3}/gi,
        /\bthe\s+reliance\s+on\b(?:\s+(?!is\b|are\b|was\b|were\b|has\b|have\b)[a-zA-Z'-]+){1,3}/gi
      ]
    },
    {
      id: 'cohesion_t2',
      title: 'Cambridge Tier 2 Referencing & Substitution',
      formula: 'this shift / such measures / the former... the latter / these findings / doing so',
      tip: 'Climb Cambridge\'s 3-tier cohesion ladder past blunt linking words ("Moreover") by linking ideas through anaphoric referencing ("this shift", "such measures", "the former", "doing so").',
      patterns: [
        /\b(?:this\s+(?:shift|approach|trend|policy|measure|imbalance|tension|strategy|pattern|development)|such\s+(?:measures|tariffs|policies|incentives|initiatives|reforms|approaches|shifts|steps)|the\s+(?:former|latter)|these\s+(?:findings|measures|factors|pressures|reforms|trends|issues|outcomes)|doing\s+so)\b/gi
      ]
    }
  ];

  // 3. Three One-Click Sample Draft Presets
  const SAMPLE_PRESETS = {
    trap: {
      id: 'trap',
      badge: 'Sample 1',
      title: 'The Band 6.5 Template Trap',
      subtitle: 'Full of "Nowadays", "Moreover", memorised clichés & flat rhythm',
      text: `Nowadays, with the rapid development of modern technology, working from home has become ubiquitous in many countries. It is undeniable that remote work changes how companies operate every day. Every coin has two sides, and telecommuting is a double-edged sword for workers and bosses.

On the one hand, working from home has a plethora of good benefits for employees. People can save a lot of time because they do not need to get on crowded trains every morning. Moreover, workers can make a very comfortable schedule for their family things. Furthermore, companies do not need to rent big offices in the city centre, which is paramount for saving money.

On the other hand, remote work also has some bad effects on team spirit. When staff stay at home all week, they really miss talking to colleagues face to face. Moreover, new workers cannot get help quickly when they face a difficult conundrum at work. Last but not least, some people find it very hard to separate office stuff from home life.

In a nutshell, remote work has both good and bad points for modern society. Companies should make a balanced plan so employees can get the best results.`
    },
    borderline: {
      id: 'borderline',
      badge: 'Sample 2',
      title: 'Borderline B2/C1 Essay',
      subtitle: 'Sensible ideas & clear flow, but zero inversions or clefts',
      text: `Should universities admit only top-scoring school-leavers? Across higher education, whether institutions ought to restrict admission to academically elite applicants or widen access to adult learners remains a central policy question. Selective entry protects rigorous standards, yet broader inclusion strengthens long-term social mobility.

Advocates of strict selection argue that demanding degrees require strong foundational knowledge. When lecture halls are filled with well-prepared candidates who have mastered core theory at secondary school, professors can cover complex material at an advanced pace without repeating basic concepts. If universities lower entry requirements too far, dropout rates inevitably climb. For specialist fields like medicine, high thresholds are essential.

However, restricting university places solely to teenagers with top examination grades overlooks the considerable potential of mature students who return to education later in life. Many adults develop practical discipline and analytical maturity through years of employment. Opening degree pathways to diverse age groups enriches seminar discussions.

In conclusion, universities do not need to choose between excellence and inclusion. By combining rigorous graduation standards with flexible foundation programmes, higher education can serve both gifted school-leavers and ambitious adult learners.`
    },
    benchmark: {
      id: 'benchmark',
      badge: 'Sample 3',
      title: 'Band 8.0 / C1+ Benchmark',
      subtitle: 'Restrained inversions, clefts, participle clauses & rhythmic variance',
      text: `Urban gridlock defies simple fixes. While expanding motorway capacity was once thought to relieve congestion, it is widely argued that building additional lanes merely induces further private car dependency across metropolitan regions. What distinguishes genuinely sustainable transport policy is a shift towards integrated public transit backed by targeted fiscal disincentives.

On the one hand, the implementation of congestion pricing forces motorists to confront the true environmental cost of solo commuting. Faced with daily tolls, drivers reconsider routine journeys. Not only do such tariffs reduce peak-hour emissions in historic city centres, but they also generate ring-fenced revenue for municipal authorities, thereby funding high-frequency rail and bus corridors.

Nevertheless, financial penalties alone appear to have been insufficient where suburban transit remains fragmented. The discrepancy between affluent central zones and underserved commuter towns means that flat-rate charges can disproportionately burden lower-income shift workers who lack viable rail links. Having analysed transport reforms across European capitals, urban planners increasingly emphasise that the viability of road pricing depends on prior investment in reliable alternatives. Only by guaranteeing affordable, punctual rail links can governments legitimately penalise car use.

Ultimately, infrastructural investment must precede taxation. When rapid transit expansion comes first, cities achieve lasting reductions in congestion.`
    }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Sentence opener classifier (aligned with Study 3: opener variety separates real C1 prose from templates)
  function classifySentenceOpener(sentence) {
    const s = sentence.trim().replace(/^["'“‘(]+/, '');
    const lower = s.toLowerCase();
    const firstWord = (lower.match(/^[a-z]+(?:['’-][a-z]+)?/) || [''])[0];

    const isCanned =
      /^(nowadays|moreover|furthermore|firstly|secondly|thirdly|last but not least|in a nutshell|in conclusion|to sum up|needless to say|on the one hand|on the other hand|it is undeniable|every coin has two sides|in today's|with the rapid development)\b/i.test(lower);

    if (/\?$/.test(s)) {
      return { code: 'QUESTION', label: 'Question / Direct', salient: false, canned: false, firstWord };
    }
    if (/^(not only|seldom|rarely|never before|at no time|under no circumstances|little did|little do|little does|no sooner|hardly had|scarcely had|not until|only by|only when|only after|only if|nor do|nor does|nor did|nor should|nor can|were [a-z-]+ to|had [a-z-]+ (?:not )?[a-z-]+ed)\b/i.test(lower)) {
      return { code: 'INVERSION', label: 'Inversion', salient: true, canned: false, firstWord };
    }
    if (/^(what\s+[a-z-]+(?:\s+[a-z-]+){1,4}\s+(?:is|was|are|were)\b|what\s+(?:is|was|makes|distinguishes)\b|it\s+(?:is|was)\s+(?:widely|often|generally|commonly|sometimes|clear|evident|worth|not until)|it\s+(?:is|was)\s+[^,]{2,35}\s+(?:that|who)\b)/i.test(lower)) {
      return { code: 'CLEFT', label: 'Cleft / Preparatory It', salient: true, canned: isCanned, firstWord };
    }
    if (isCanned || /^(however|nevertheless|nonetheless|consequently|therefore|meanwhile|finally|additionally|similarly|conversely|undoubtedly|admittedly|unfortunately|ultimately|by contrast|in contrast|as a result|for example|for instance)\s*,/i.test(lower)) {
      return { code: 'LINKER', label: isCanned ? 'Canned Linker' : 'Discourse Linker', salient: false, canned: isCanned, firstWord };
    }
    if (/^(although|though|even though|while|whilst|whereas|because|since|if|unless|once|when|whenever|wherever|provided that|given that|whether)\b/i.test(lower)) {
      return { code: 'SUBORDINATE', label: 'Subordinate Clause', salient: false, canned: false, firstWord };
    }
    const gerundSubject = /^([a-z-]+ing)\s+(?:[a-z-]+\s+){0,3}(?:is|are|was|were|has|can|may|will|would|requires|remains|creates|reduces|helps|enriches)\b/i.test(lower);
    if (!gerundSubject && /^(having\s+[a-z-]+|being\s+[a-z-]+|faced\s+with|driven\s+by|equipped\s+with|left\s+unchecked|viewed\s+from|compared\s+with|coupled\s+with|stripped\s+of|designed\s+to|backed\s+by|supported\s+by|[a-z]{4,}ing\s+[^,]{2,60},)/i.test(lower)) {
      return { code: 'PARTICIPLE', label: 'Participle Clause', salient: true, canned: false, firstWord };
    }
    if (/^(in|on|at|across|within|beyond|despite|in spite of|throughout|during|over|under|without|through|amid|behind|between|among|from|after|before|unlike|rather than|owing to|due to|following|with|for|by)\b[^.!?]{2,60},/i.test(lower)) {
      return { code: 'PREPOSITIONAL', label: 'Prepositional Phrase', salient: false, canned: false, firstWord };
    }
    return { code: 'PLAIN_SVO', label: 'Plain Subject-Verb', salient: false, canned: isCanned, firstWord };
  }

  // Sentence splitter & opener-variety analyzer
  function analyzeSentenceRhythm(text) {
    const cleaned = text
      .replace(/\b(e\.g|i\.e|mr|mrs|ms|dr|prof|vs|etc|st|uk|u\.k|u\.s)\./gi, '$1\u0000')
      .trim();

    if (!cleaned) {
      return {
        sentences: [],
        sentenceCount: 0,
        wordCount: 0,
        meanLength: 0,
        uniqueOpenerTypes: 0,
        cannedOpenerCount: 0,
        repeatedStarterCount: 0,
        openerVarietyPct: 0,
        openerSummary: '0 types',
        cadenceCode: 'empty',
        cadenceLabel: 'Awaiting Text',
        cadenceBadgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
        cadenceAdvice: 'Paste a paragraph or full essay to inspect your sentence-opener variety and check for canned template linkers.'
      };
    }

    const rawParts = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [cleaned];
    const sentences = [];

    rawParts.forEach((part) => {
      const restored = part.replace(/\u0000/g, '.').trim();
      const words = restored.split(/\s+/).filter((w) => /[a-zA-Z0-9]/.test(w));
      if (words.length >= 2) {
        const opener = classifySentenceOpener(restored);
        sentences.push({
          text: restored,
          wordCount: words.length,
          openerCode: opener.code,
          openerLabel: opener.label,
          openerSalient: opener.salient,
          openerCanned: opener.canned,
          firstWord: opener.firstWord
        });
      }
    });

    const totalWords = text.trim().split(/\s+/).filter((w) => /[a-zA-Z0-9]/.test(w)).length;
    const count = sentences.length;

    if (count === 0) {
      return {
        sentences: [],
        sentenceCount: 0,
        wordCount: totalWords,
        meanLength: totalWords,
        uniqueOpenerTypes: 0,
        cannedOpenerCount: 0,
        repeatedStarterCount: 0,
        openerVarietyPct: 0,
        openerSummary: '0 types',
        cadenceCode: 'short',
        cadenceLabel: 'Too Few Sentences',
        cadenceBadgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
        cadenceAdvice: 'Write at least 3-4 full sentences so I can evaluate your sentence-opener variety and clause rhythm.'
      };
    }

    const mean = sentences.reduce((acc, s) => acc + s.wordCount, 0) / count;
    const roundedMean = Math.round(mean * 10) / 10;

    // Count distinct opener archetypes, canned openers, starter repeats, and streaks
    const typeCounts = {};
    const starterCounts = {};
    const cannedExamples = [];
    let cannedOpenerCount = 0;
    let salientCount = 0;
    let maxStreak = 1;
    let currStreak = 1;

    sentences.forEach((s, idx) => {
      typeCounts[s.openerCode] = (typeCounts[s.openerCode] || 0) + 1;
      if (s.firstWord) {
        starterCounts[s.firstWord] = (starterCounts[s.firstWord] || 0) + 1;
      }
      if (s.openerCanned) {
        cannedOpenerCount++;
        const leadPhrase = s.text.split(/[,.;:]/)[0].trim().split(/\s+/).slice(0, 4).join(' ');
        if (cannedExamples.length < 3 && !cannedExamples.includes(leadPhrase)) {
          cannedExamples.push(leadPhrase);
        }
      }
      if (s.openerSalient) {
        salientCount++;
      }
      if (idx > 0 && s.openerCode === sentences[idx - 1].openerCode) {
        currStreak++;
        if (currStreak > maxStreak) maxStreak = currStreak;
      } else {
        currStreak = 1;
      }
    });

    const uniqueOpenerTypes = Object.keys(typeCounts).length;
    const repeatedStarters = Object.entries(starterCounts)
      .filter(([, n]) => n >= 2)
      .sort((a, b) => b[1] - a[1]);
    const repeatedStarterCount = repeatedStarters.reduce((acc, [, n]) => acc + (n - 1), 0);
    const maxStarterRepeat = repeatedStarters.length > 0 ? repeatedStarters[0][1] : 1;

    const plainSvoRatio = (typeCounts.PLAIN_SVO || 0) / count;
    const cannedRatio = cannedOpenerCount / count;
    const salientRatio = salientCount / count;
    const uniqueStarterRatio = Object.keys(starterCounts).length / count;

    // Composite opener variety percentage (0-100) rewarding distinct clause frames and penalising canned/repeated starts
    const targetTypes = Math.min(5, Math.max(3, count));
    const typeScore = Math.min(1, uniqueOpenerTypes / targetTypes);
    const rawVariety = (typeScore * 0.55 + uniqueStarterRatio * 0.45) * (1 - Math.min(0.65, cannedRatio * 0.9));
    const openerVarietyPct = Math.max(0, Math.min(100, Math.round(rawVariety * 100)));
    const openerSummary = `${uniqueOpenerTypes} type${uniqueOpenerTypes === 1 ? '' : 's'} (${openerVarietyPct}%)`;

    let cadenceCode = 'balanced';
    let cadenceLabel = 'Varied Opener Rhythm';
    let cadenceBadgeClass = 'bg-emerald-50 text-emerald-800 border-emerald-300';
    let cadenceAdvice = `Spot on (${uniqueOpenerTypes} distinct opener types across ${count} sentences, ${openerVarietyPct}% variety). Your openings shift cleanly between direct statements and subordinate, prepositional, or C1 clause frames.`;

    if (count < 3) {
      cadenceCode = 'short';
      cadenceLabel = 'Short Sample';
      cadenceBadgeClass = 'bg-amber-50 text-amber-800 border-amber-200';
      cadenceAdvice = `Only ${count} sentence${count === 1 ? '' : 's'} scanned (${uniqueOpenerTypes} opener type${uniqueOpenerTypes === 1 ? '' : 's'}). Paste a full 150-300 word paragraph or essay for a reliable opener-variety check.`;
    } else if (cannedRatio >= 0.28 || cannedOpenerCount >= 4) {
      cadenceCode = 'monotonous';
      cadenceLabel = 'Canned Template Openers';
      cadenceBadgeClass = 'bg-amber-50 text-amber-900 border-amber-300';
      cadenceAdvice = `${cannedOpenerCount} of ${count} sentences open with memorised linkers (${cannedExamples.map((e) => `"${e}"`).join(', ')}). Replace mechanical signposts with subordinate clauses ("While..."), prepositional frames ("Across..."), or participle openers.`;
    } else if (uniqueOpenerTypes <= 2 || plainSvoRatio > 0.72 || maxStreak >= 3 || (count >= 6 && maxStarterRepeat >= 3)) {
      cadenceCode = 'monotonous';
      cadenceLabel = 'Repetitive Sentence Openers';
      cadenceBadgeClass = 'bg-amber-50 text-amber-900 border-amber-300';
      const repeatHint = repeatedStarters.length > 0
        ? ` Repeated starter word: "${repeatedStarters[0][0]}" (${repeatedStarters[0][1]}x).`
        : '';
      cadenceAdvice = `Narrow opener range (${uniqueOpenerTypes} type${uniqueOpenerTypes === 1 ? '' : 's'} across ${count} sentences).${repeatHint} Break up repeated subject-first streaks by opening two sentences with a subordinate clause, prepositional phrase, or participle.`;
    } else if (count >= 5 && salientRatio > 0.45) {
      cadenceCode = 'overworked';
      cadenceLabel = 'Overworked C1 Openers';
      cadenceBadgeClass = 'bg-rose-50 text-rose-800 border-rose-300';
      cadenceAdvice = `${Math.round(salientRatio * 100)}% of your sentences open with showy C1 frames (inversions, clefts, or participles). Ground your paragraphs with calm subject-verb anchors so your C1 pivots sound natural.`;
    }

    return {
      sentences,
      sentenceCount: count,
      wordCount: totalWords,
      meanLength: roundedMean,
      uniqueOpenerTypes,
      cannedOpenerCount,
      repeatedStarterCount,
      openerVarietyPct,
      openerSummary,
      cadenceCode,
      cadenceLabel,
      cadenceBadgeClass,
      cadenceAdvice
    };
  }

  // Deterministic lexical & syntactic scanner
  function scanEssay(rawText) {
    const text = String(rawText || '');

    // Pre-normalisation bullet-point / note-form format check (May 2023 IELTS Band 4 format risk)
    const rawLines = text.replace(/\r\n?/g, '\n').split('\n');
    const bulletLineCount = rawLines.filter((line) => /^\s*(?:[-*•]|\d+[.)])\s+\S/.test(line)).length;
    const hasBulletFormat = bulletLineCount >= 1;
    const severeBulletFormat = bulletLineCount >= 2;

    const rhythm = analyzeSentenceRhythm(text);

    // Collect all candidate spans (Emerald C1/C2 markers + Amber B1/B2 crutches)
    const candidateSpans = [];

    // 1. Scan Emerald C1/C2 Structural Markers
    const c1Counts = {};
    EMERALD_CATEGORIES.forEach((cat) => {
      c1Counts[cat.id] = {
        id: cat.id,
        title: cat.title,
        formula: cat.formula,
        tip: cat.tip,
        count: 0,
        examples: []
      };

      cat.patterns.forEach((regex) => {
        const re = new RegExp(regex.source, regex.flags);
        let match;
        while ((match = re.exec(text)) !== null) {
          candidateSpans.push({
            start: match.index,
            end: match.index + match[0].length,
            matchedText: match[0],
            type: 'emerald',
            categoryId: cat.id,
            label: cat.title,
            formula: cat.formula,
            note: cat.id === 'cohesion_t2'
              ? 'Cambridge Tier 2 cohesion marker (referencing / substitution). Climbing past basic linkers into anaphoric referencing lifts Organisation and Coherence & Cohesion.'
              : `High-scoring C1/C2 syntactic pivot (${cat.title}). Cambridge and IELTS examiners actively reward ambitious complex structures even when minor non-systematic slips occur.`
          });
        }
      });
    });

    // 2. Scan Amber B1/B2 Crutches, Clichés & Over-Generalisations
    AMBER_RULES.forEach((rule) => {
      const pattern = new RegExp(`\\b${escapeRegex(rule.phrase)}\\b`, 'gi');
      let match;
      while ((match = pattern.exec(text)) !== null) {
        candidateSpans.push({
          start: match.index,
          end: match.index + match[0].length,
          matchedText: match[0],
          type: 'amber',
          ruleId: rule.id,
          phraseKey: rule.phrase,
          kind: rule.kind,
          label: rule.label,
          replacement: rule.replacement,
          note: rule.note
        });
      }
    });

    // Sort spans by start index ascending; if tied, prefer Amber clichés/overgens over generic spans,
    // then prefer specific Introductory 'It' / Passive Reporting over Clefts, then longer spans.
    candidateSpans.sort((a, b) => {
      if (a.start !== b.start) return a.start - b.start;
      const aPri = a.type === 'amber' && (a.kind === 'cliche' || a.kind === 'overgen') ? 3 : (a.categoryId === 'hedging' ? 2 : 1);
      const bPri = b.type === 'amber' && (b.kind === 'cliche' || b.kind === 'overgen') ? 3 : (b.categoryId === 'hedging' ? 2 : 1);
      if (aPri !== bPri) return bPri - aPri;
      return (b.end - b.start) - (a.end - a.start);
    });

    // Filter out overlapping spans
    const acceptedSpans = [];
    let lastEnd = -1;
    candidateSpans.forEach((span) => {
      if (span.start >= lastEnd) {
        acceptedSpans.push(span);
        lastEnd = span.end;
      }
    });

    // Tally accepted spans
    const amberMatches = [];
    const emeraldMatches = [];

    acceptedSpans.forEach((span, idx) => {
      span.spanIndex = idx + 1;
      if (span.type === 'amber') {
        amberMatches.push(span);
      } else {
        emeraldMatches.push(span);
        const catBucket = c1Counts[span.categoryId];
        if (catBucket) {
          catBucket.count += 1;
          if (catBucket.examples.length < 3) {
            catBucket.examples.push(span.matchedText.trim());
          }
        }
      }
    });

    const totalPillars = EMERALD_CATEGORIES.length;
    const clicheCount = amberMatches.filter((m) => m.kind === 'cliche').length;
    const overgenCount = amberMatches.filter((m) => m.kind === 'overgen').length;
    const weakWordCount = amberMatches.filter((m) => m.kind === 'weak').length;
    const c1CategoriesHit = Object.values(c1Counts).filter((c) => c.count > 0).length;
    const missingCategories = Object.values(c1Counts)
      .filter((c) => c.count === 0)
      .map((c) => c.title);

    // Format & length alerts (May 2023 IELTS rules)
    const formatAlerts = [];
    if (rhythm.wordCount > 0 && rhythm.wordCount <= 20) {
      formatAlerts.push({
        severity: 'critical',
        title: 'May 2023 IELTS Band 1 Hard Cap (<=20 Words)',
        detail: 'Responses of 20 words or fewer are capped at Band 1 across all 4 IELTS criteria under May 2023 rules; copied prompt words are discounted.'
      });
    } else if (rhythm.wordCount >= 21 && rhythm.wordCount <= 149) {
      formatAlerts.push({
        severity: 'amber',
        title: `Under-Length Draft (${rhythm.wordCount} words)`,
        detail: 'Below the 150-word IELTS Task 1 and 140-word B2 First minimums, and far short of a 220w CAE or 250w IELTS Task 2 essay. Short excerpts cannot sustain a Band 7+ ceiling.'
      });
    } else if (rhythm.wordCount >= 150 && rhythm.wordCount <= 219) {
      formatAlerts.push({
        severity: 'amber',
        title: `Length Advisory (${rhythm.wordCount} words)`,
        detail: 'Within IELTS Task 1 (150w+) and B2 First (140 to 190w) range, but below the 220 to 260w Cambridge C1 Advanced and 250w+ IELTS Task 2 targets.'
      });
    }
    if (hasBulletFormat) {
      formatAlerts.push({
        severity: severeBulletFormat ? 'critical' : 'amber',
        title: `Bullet-Point / Note-Form Format Warning (${bulletLineCount} line${bulletLineCount === 1 ? '' : 's'})`,
        detail: 'Under May 2023 IELTS rules, essays written in bullet points or note form instead of connected prose risk a Band 4 inappropriate-format cap. Convert all list items into full paragraphs.'
      });
    }

    // Compute Instant "Structural Ceiling Score"
    let ceilingScore = 'B2.4 (IELTS 6.5)';
    let cefrCode = 'B2.4';
    let ieltsBand = '6.5';
    let ceilingBadgeColor = 'from-amber-500 to-amber-600 text-slate-950';
    let ceilingHeadline = 'Capped at the B2 / Band 6.5 Threshold';

    if (rhythm.wordCount === 0) {
      ceilingScore = 'Pending (Paste Draft)';
      cefrCode = 'N/A';
      ieltsBand = 'N/A';
      ceilingHeadline = 'Paste a paragraph or full essay to unlock your ceiling score';
    } else if (rhythm.wordCount <= 20) {
      ceilingScore = 'Band 1.0 Hard Cap (<=20w)';
      cefrCode = 'A1';
      ieltsBand = '1.0';
      ceilingBadgeColor = 'from-rose-600 to-rose-700 text-white';
      ceilingHeadline = 'Responses of 20 words or fewer are capped at Band 1 across all 4 IELTS criteria';
    } else if (severeBulletFormat) {
      ceilingScore = 'Band 4.0 Format Cap Risk (B1)';
      cefrCode = 'B1.0';
      ieltsBand = '4.0';
      ceilingBadgeColor = 'from-rose-600 to-amber-600 text-white';
      ceilingHeadline = 'Bullet lists / note form risk an IELTS Band 4 inappropriate-format cap';
    } else if (rhythm.wordCount < 40) {
      ceilingScore = 'Pending (Need 40+ Words)';
      cefrCode = 'N/A';
      ieltsBand = 'N/A';
      ceilingHeadline = 'Paste a longer paragraph or full essay (150 to 300w) to unlock your ceiling score';
    } else if (hasBulletFormat) {
      ceilingScore = 'B2.0 (IELTS 6.0 Format Risk)';
      cefrCode = 'B2.0';
      ieltsBand = '6.0';
      ceilingBadgeColor = 'from-rose-500 to-amber-500 text-white';
      ceilingHeadline = 'Bullet or numbered formatting lowers format marks; switch to connected prose';
    } else if (clicheCount >= 3 || amberMatches.length >= 7 || (amberMatches.length >= 4 && emeraldMatches.length === 0)) {
      ceilingScore = 'B1.8 (IELTS 6.0)';
      cefrCode = 'B1.8';
      ieltsBand = '6.0';
      ceilingBadgeColor = 'from-rose-500 to-amber-500 text-white';
      ceilingHeadline = 'Template Clichés, Risk-Taker Lexis & B1 Crutches Cap Your Score at 6.0';
    } else if (c1CategoriesHit >= 4 && clicheCount === 0 && overgenCount === 0 && weakWordCount <= 1 && rhythm.cadenceCode === 'balanced' && rhythm.wordCount >= 150) {
      ceilingScore = 'C2.0 (IELTS 8.0+)';
      cefrCode = 'C2.0';
      ieltsBand = '8.0+';
      ceilingBadgeColor = 'from-emerald-400 to-teal-500 text-slate-950';
      ceilingHeadline = 'Authoritative C1/C2 Syntactic Range & Restrained Academic Register';
    } else if (c1CategoriesHit >= 2 && clicheCount <= 1 && overgenCount <= 1 && amberMatches.length <= 3 && rhythm.wordCount >= 100) {
      ceilingScore = 'C1.2 (IELTS 7.5)';
      cefrCode = 'C1.2';
      ieltsBand = '7.5';
      ceilingBadgeColor = 'from-emerald-500 to-indigo-500 text-white';
      ceilingHeadline = 'Strong C1 / Band 7.5 Structural Control Confirmed';
    } else {
      ceilingScore = 'B2.4 (IELTS 6.5)';
      cefrCode = 'B2.4';
      ieltsBand = '6.5';
      ceilingBadgeColor = 'from-amber-400 to-amber-500 text-slate-950';
      ceilingHeadline = 'The Classic "6.5 Plateau": Sensible Ideas, Zero C1 Syntactic Pivots';
    }

    // Build specific, actionable ceiling reasons
    const ceilingReasons = [];
    formatAlerts.forEach((alert) => {
      ceilingReasons.push(`${alert.title}: ${alert.detail}`);
    });

    if (clicheCount > 0) {
      ceilingReasons.push(
        `Flagged ${clicheCount} template cliché or LR Band 6 "risk-taker" item${clicheCount === 1 ? '' : 's'} (${amberMatches.filter((m) => m.kind === 'cliche').slice(0, 3).map((m) => `"${m.matchedText}"`).join(', ')}). May 2023 examiners discount memorised openers and forced word-list stuffing.`
      );
    } else {
      ceilingReasons.push('Zero canned template openers or May 2023 LR Band 6 "risk-taker" thesaurus clichés detected.');
    }

    if (overgenCount > 0) {
      ceilingReasons.push(
        `Flagged ${overgenCount} May 2023 TR Band 7 over-generalisation${overgenCount === 1 ? '' : 's'} (${amberMatches.filter((m) => m.kind === 'overgen').slice(0, 3).map((m) => `"${m.matchedText}"`).join(', ')}). Soften sweeping claims with "tend to", "frequently", or "in many cases".`
      );
    }

    if (weakWordCount > 0) {
      ceilingReasons.push(
        `Detected ${weakWordCount} B1/B2 crutch word${weakWordCount === 1 ? '' : 's'} (${amberMatches.filter((m) => m.kind === 'weak').slice(0, 4).map((m) => `"${m.matchedText}"`).join(', ')}) where precise academic collocations are required.`
      );
    } else {
      ceilingReasons.push('Clean lexical register: no vague B1 crutch verbs ("make", "get") or weak intensifiers ("very", "really").');
    }

    if (c1CategoriesHit < 3) {
      ceilingReasons.push(
        `Only ${c1CategoriesHit} of ${totalPillars} C1/C2 structural & cohesion pillars present (${emeraldMatches.length} total marker${emeraldMatches.length === 1 ? '' : 's'}). Missing: ${missingCategories.slice(0, 3).join(', ')}. Without inversions, clefts, participle clauses, or Tier 2 referencing, GRA stays capped at Band 6.`
      );
    } else {
      ceilingReasons.push(
        `Strong syntactic & cohesion variety: ${emeraldMatches.length} C1/C2 marker${emeraldMatches.length === 1 ? '' : 's'} across ${c1CategoriesHit}/${totalPillars} rubric pillars. Cambridge Marking Note: examiners separate systematic errors from isolated slips and explicitly credit ambitious complex structures when meaning stays clear.`
      );
    }

    ceilingReasons.push(
      `Sentence-Opener Variety: ${rhythm.uniqueOpenerTypes} opener type${rhythm.uniqueOpenerTypes === 1 ? '' : 's'} across ${rhythm.sentenceCount} sentences, ${rhythm.openerVarietyPct}% variety (${rhythm.cadenceLabel}).`
    );

    return {
      rawText: text,
      wordCount: rhythm.wordCount,
      sentenceCount: rhythm.sentenceCount,
      sentences: rhythm.sentences,
      meanLength: rhythm.meanLength,
      uniqueOpenerTypes: rhythm.uniqueOpenerTypes,
      cannedOpenerCount: rhythm.cannedOpenerCount,
      repeatedStarterCount: rhythm.repeatedStarterCount,
      openerVarietyPct: rhythm.openerVarietyPct,
      openerSummary: rhythm.openerSummary,
      cadenceCode: rhythm.cadenceCode,
      cadenceLabel: rhythm.cadenceLabel,
      cadenceBadgeClass: rhythm.cadenceBadgeClass,
      cadenceAdvice: rhythm.cadenceAdvice,
      hasBulletFormat,
      bulletLineCount,
      formatAlerts,
      acceptedSpans,
      amberMatches,
      emeraldMatches,
      clicheCount,
      overgenCount,
      weakWordCount,
      c1Counts,
      c1CategoriesHit,
      totalPillars,
      missingCategories,
      ceilingScore,
      cefrCode,
      ieltsBand,
      ceilingBadgeColor,
      ceilingHeadline,
      ceilingReasons
    };
  }

  // Render annotated HTML with paragraphs preserved
  function buildAnnotatedHtml(rawText, acceptedSpans, activeSpanIndex) {
    if (!rawText.trim()) {
      return '<p class="text-slate-400 italic">Your annotated red-pen &amp; emerald markup will appear here as soon as you scan an essay...</p>';
    }

    let cursor = 0;
    let html = '';

    acceptedSpans.forEach((span) => {
      if (span.start > cursor) {
        html += formatPlainSegment(rawText.slice(cursor, span.start));
      }

      const isSelected = activeSpanIndex === span.spanIndex;
      if (span.type === 'amber') {
        const ringClass = isSelected ? 'ring-2 ring-amber-600 bg-amber-200/90' : 'bg-amber-100 hover:bg-amber-200/80';
        html += `<button type="button" data-stress-span="${span.spanIndex}" class="stress-token stress-token-amber inline items-baseline gap-1 px-1.5 py-0.5 mx-0.5 rounded border border-amber-400 text-amber-950 font-semibold text-left transition cursor-pointer ${ringClass}" title="${escapeHtml(span.label + ': Click for Gareth\'s Belfast Desk replacement')}">` +
          `<span class="underline decoration-amber-600 decoration-wavy underline-offset-2">${escapeHtml(span.matchedText)}</span>` +
          `<span class="ml-1 inline-flex items-center justify-center px-1 rounded bg-amber-600 text-white text-[10px] font-bold uppercase tracking-tighter">Fix</span>` +
          `</button>`;
      } else {
        const ringClass = isSelected ? 'ring-2 ring-emerald-700 bg-emerald-200/90' : 'bg-emerald-100/90 hover:bg-emerald-200/80';
        html += `<button type="button" data-stress-span="${span.spanIndex}" class="stress-token stress-token-emerald inline items-baseline gap-1 px-1.5 py-0.5 mx-0.5 rounded border border-emerald-400 text-emerald-950 font-semibold text-left transition cursor-pointer ${ringClass}" title="${escapeHtml(span.label + ': Verified C1/C2 Structural Pivot')}">` +
          `<span>${escapeHtml(span.matchedText)}</span>` +
          `<span class="ml-1 inline-flex items-center justify-center px-1 rounded bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-tighter">C1+</span>` +
          `</button>`;
      }

      cursor = span.end;
    });

    if (cursor < rawText.length) {
      html += formatPlainSegment(rawText.slice(cursor));
    }

    return `<div class="leading-relaxed text-sm sm:text-base text-slate-800 space-y-3">${html}</div>`;
  }

  function formatPlainSegment(segment) {
    return escapeHtml(segment).replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, '<br>');
  }

  function isSamplePresetText(rawText) {
    const trimmed = String(rawText || '').trim();
    if (!trimmed) return false;
    return Object.keys(SAMPLE_PRESETS).some((k) => SAMPLE_PRESETS[k].text.trim() === trimmed);
  }

  // Persist scan to localStorage and CandidateDossier
  function persistScanResult(result, triggerSource) {
    if (!result || result.wordCount === 0) return;

    const isSample = isSamplePresetText(result.rawText);
    const isExplicitTrigger = triggerSource === 'manual_scan' || triggerSource === 'conversion_cta_click';

    if (!isSample || isExplicitTrigger) {
      const payload = {
        timestamp: new Date().toISOString(),
        trigger: triggerSource || 'manual',
        ceilingScore: result.ceilingScore,
        cefrLevel: result.cefrCode,
        ieltsBand: result.ieltsBand,
        wordCount: result.wordCount,
        sentenceCount: result.sentenceCount,
        meanSentenceLength: result.meanLength,
        openerTypes: result.uniqueOpenerTypes,
        openerVarietyPct: result.openerVarietyPct,
        cannedOpenerCount: result.cannedOpenerCount,
        cadenceDiagnosis: result.cadenceLabel,
        amberCount: result.amberMatches.length,
        clicheCount: result.clicheCount,
        weakWordCount: result.weakWordCount,
        emeraldCount: result.emeraldMatches.length,
        c1CategoriesHit: result.c1CategoriesHit,
        missingCategories: result.missingCategories,
        ceilingReasons: result.ceilingReasons,
        draftText: isSample ? '' : result.rawText
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch (err) {
        // Ignore storage quota errors in private browsing
      }
    }

    // Feed into CandidateDossier and funnel telemetry only on explicit user actions
    if (isExplicitTrigger) {
      try {
        if (window.CandidateDossier && typeof window.CandidateDossier.recordGameCompletion === 'function') {
          window.CandidateDossier.recordGameCompletion({
            gameName: 'Essay Syntax Stress-Tester',
            score: result.c1CategoriesHit,
            maxScore: result.totalPillars || EMERALD_CATEGORIES.length,
            weakArea: (result.missingCategories && result.missingCategories[0]) || 'C1 Writing Syntax & Register',
            category: 'C1 Writing Syntax & Register'
          });
        }
      } catch (err) {
        // Non-blocking
      }

      try {
        if (typeof window.trackFunnelEvent === 'function') {
          window.trackFunnelEvent('essay_stress_test_run', {
            ceilingScore: result.ceilingScore,
            cefrLevel: result.cefrCode,
            amberCount: result.amberMatches.length,
            emeraldCount: result.emeraldMatches.length,
            openerTypes: result.uniqueOpenerTypes,
            openerVarietyPct: result.openerVarietyPct,
            trigger: triggerSource
          });
        }
      } catch (err) {
        // Non-blocking
      }
    }
  }

  function injectScopedStyles() {
    if (document.getElementById('gm-stress-tester-styles')) return;
    const style = document.createElement('style');
    style.id = 'gm-stress-tester-styles';
    style.textContent = `
      .gm-sparkline-grid {
        display: flex;
        align-items: flex-end;
        gap: 6px;
        height: 112px;
        padding: 12px 8px 4px;
        overflow-x: auto;
      }
      .gm-spark-col {
        flex: 1 1 0%;
        min-width: 28px;
        max-width: 56px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        height: 100%;
      }
      .gm-spark-bar {
        width: 100%;
        border-radius: 6px 6px 2px 2px;
        transition: height 0.25s ease, background-color 0.2s ease;
        min-height: 8px;
      }
      .gm-spark-bar:hover {
        filter: brightness(1.1);
      }
      .gm-scanner-desk-card {
        margin-top: 1.5rem;
        padding: 1.25rem;
        border-radius: 1rem;
        background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(52, 211, 153, 0.3);
        scroll-margin-top: 6rem;
      }
      .gm-desk-form-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.75rem;
        margin-top: 0.875rem;
      }
      @media (min-width: 640px) {
        .gm-desk-form-grid {
          grid-template-columns: 1fr 1fr;
        }
      }
      .gm-desk-label {
        display: block;
        font-size: 0.75rem;
        font-weight: 700;
        color: #cbd5e1;
        margin-bottom: 0.3rem;
      }
      .gm-desk-input,
      .gm-desk-textarea {
        width: 100%;
        border-radius: 0.75rem;
        border: 1px solid #334155;
        background: #020617;
        color: #f8fafc;
        padding: 0.65rem 0.85rem;
        font-size: 0.875rem;
        line-height: 1.5;
      }
      .gm-desk-input:focus,
      .gm-desk-textarea:focus {
        outline: 2px solid #34d399;
        outline-offset: 1px;
        border-color: #34d399;
      }
      .gm-desk-textarea {
        resize: vertical;
        min-height: 6rem;
      }
      .gm-desk-footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        margin-top: 0.85rem;
      }
      .gm-desk-submit {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.75rem 1.25rem;
        border-radius: 0.75rem;
        background: #10b981;
        color: #020617;
        font-weight: 800;
        font-size: 0.875rem;
        border: none;
        cursor: pointer;
        transition: background-color 0.15s ease;
      }
      .gm-desk-submit:hover:not(:disabled) {
        background: #34d399;
      }
      .gm-desk-submit:disabled {
        opacity: 0.65;
        cursor: wait;
      }
      .gm-desk-status {
        margin-top: 0.75rem;
        padding: 0.75rem 0.9rem;
        border-radius: 0.75rem;
        font-size: 0.8125rem;
        line-height: 1.45;
      }
      .gm-desk-status-ok {
        background: rgba(16, 185, 129, 0.16);
        border: 1px solid rgba(52, 211, 153, 0.45);
        color: #a7f3d0;
      }
      .gm-desk-status-err {
        background: rgba(244, 63, 94, 0.16);
        border: 1px solid rgba(251, 113, 133, 0.45);
        color: #fecdd3;
      }
      #live-syntax-stress-tester .preset-btn.is-active,
      #live-syntax-stress-tester .preset-btn[aria-pressed="true"] {
        background-color: #f59e0b;
        border-color: #fbbf24;
        color: #0f172a;
      }
      #live-syntax-stress-tester .preset-btn.is-active *,
      #live-syntax-stress-tester .preset-btn[aria-pressed="true"] * {
        color: #0f172a !important;
        opacity: 1 !important;
      }
    `;
    document.head.appendChild(style);
  }

  function mountStressTester(containerSelector = '#live-syntax-stress-tester') {
    const root = typeof containerSelector === 'string'
      ? document.querySelector(containerSelector)
      : containerSelector;

    if (!root) return null;
    injectScopedStyles();

    let activePresetId = 'trap';
    let currentText = SAMPLE_PRESETS.trap.text;
    let currentResult = scanEssay(currentText);
    let activeSpanIndex = currentResult.acceptedSpans.length > 0 ? currentResult.acceptedSpans[0].spanIndex : null;

    root.innerHTML = `
      <div class="bg-white rounded-3xl shadow-xl border border-slate-200/90 overflow-hidden">
        <!-- Top Header Bar -->
        <div class="bg-slate-900 text-white px-5 sm:px-8 py-5 border-b border-slate-800">
          <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div class="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
                <i class="fa-solid fa-bolt" aria-hidden="true"></i>
                <span>Interactive Red-Pen Diagnostic Engine</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-black tracking-tight text-white">
                Test Your Own Essay: Live Syntax &amp; Cliché Stress-Tester
              </h3>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">
                Paste a 150-350 word IELTS Task 2 or Cambridge C1 essay below, or test one of my 3 calibrated benchmark drafts with a single click.
              </p>
            </div>

            <!-- 3 One-Click Sample Draft Presets -->
            <div class="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 shrink-0" role="group" aria-label="Load Sample Essay Preset">
              <button type="button" data-preset-btn="trap" aria-pressed="true" class="preset-btn is-active px-3.5 py-2 rounded-xl text-xs font-bold transition text-left border bg-amber-500 text-slate-950 border-amber-400 shadow-sm">
                <span class="block text-[10px] uppercase tracking-wider text-amber-300">Sample 1 &bull; Band 6.0-6.5</span>
                <span>The Template Trap</span>
              </button>
              <button type="button" data-preset-btn="borderline" aria-pressed="false" class="preset-btn px-3.5 py-2 rounded-xl text-xs font-bold transition text-left border bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700">
                <span class="block text-[10px] uppercase tracking-wider text-amber-300">Sample 2 &bull; Borderline B2/C1</span>
                <span>Good Ideas, Zero Clefts</span>
              </button>
              <button type="button" data-preset-btn="benchmark" aria-pressed="false" class="preset-btn px-3.5 py-2 rounded-xl text-xs font-bold transition text-left border bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700">
                <span class="block text-[10px] uppercase tracking-wider text-emerald-300">Sample 3 &bull; Band 8.0 / C1+</span>
                <span>Belfast Desk Benchmark</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Input & Instant Score Banner Row -->
        <div class="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200">
          <!-- Left: Textarea Input (7 cols) -->
          <div class="lg:col-span-7 p-5 sm:p-6 bg-slate-50/60 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <label for="gm-stress-textarea" class="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <i class="fa-solid fa-keyboard text-indigo-600" aria-hidden="true"></i>
                  <span>Your Essay Draft (Paste or Edit Live)</span>
                </label>
                <div class="flex items-center gap-3 text-xs font-mono text-slate-500">
                  <span id="gm-live-word-count">0 words</span>
                  <span>&bull;</span>
                  <span id="gm-live-sentence-count">0 sentences</span>
                  <button type="button" id="gm-clear-essay-btn" class="text-rose-600 hover:text-rose-700 font-sans font-semibold underline ml-1">
                    Clear
                  </button>
                </div>
              </div>

              <textarea
                id="gm-stress-textarea"
                rows="10"
                placeholder="Paste your IELTS Task 2 or Cambridge C1 essay here (e.g., 150 to 350 words)..."
                class="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm sm:text-base text-slate-800 leading-relaxed shadow-inner focus:outline-none focus:border-indigo-600 transition resize-y"
              ></textarea>
            </div>

            <div class="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p class="text-xs text-slate-500">
                <i class="fa-solid fa-lock text-emerald-600 mr-1" aria-hidden="true"></i>
                100% browser-local analysis. Your draft stays on your device.
              </p>
              <button
                type="button"
                id="gm-run-scan-btn"
                class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition"
              >
                <i class="fa-solid fa-magnifying-glass-chart" aria-hidden="true"></i>
                <span>Run Red-Pen Syntax Audit</span>
              </button>
            </div>
          </div>

          <!-- Right: Instant Structural Ceiling Score Card (5 cols) -->
          <div class="lg:col-span-5 p-5 sm:p-6 bg-slate-950 text-white flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-bold uppercase tracking-widest text-indigo-400">
                  Estimated Structural Ceiling
                </span>
                <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  GRA + LR Rubric
                </span>
              </div>

              <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 mb-4">
                <div class="text-xs text-slate-400 mb-1">Projected Grammar &amp; Lexis Ceiling:</div>
                <div id="gm-ceiling-score-pill" class="inline-block px-3.5 py-1.5 rounded-xl font-black text-xl sm:text-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-sm mb-2">
                  B2.4 (IELTS 6.5)
                </div>
                <p id="gm-ceiling-headline" class="text-xs sm:text-sm font-bold text-white leading-snug">
                  Loading diagnostic...
                </p>
              </div>

              <!-- Quick 3-Metric Strip -->
              <div class="grid grid-cols-3 gap-2 mb-4 text-center">
                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-amber-500/30">
                  <div id="gm-stat-amber" class="text-lg sm:text-xl font-black text-amber-400">0</div>
                  <div class="text-[11px] text-slate-400 leading-tight">Amber Crutches &amp; Clichés</div>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-emerald-500/30">
                  <div id="gm-stat-emerald" class="text-lg sm:text-xl font-black text-emerald-400">0</div>
                  <div class="text-[11px] text-slate-400 leading-tight">C1/C2 Structural Pivots</div>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-indigo-400/30">
                  <div id="gm-stat-sigma" class="text-lg sm:text-xl font-black text-indigo-300">0%</div>
                  <div class="text-[11px] text-slate-400 leading-tight">Opener Variety</div>
                </div>
              </div>

              <!-- Why Your Ceiling Is Capped -->
              <div>
                <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Why Your Score Ceiling Lands Here:
                </h4>
                <ul id="gm-ceiling-reasons-list" class="space-y-2 text-xs text-slate-300 leading-relaxed">
                </ul>
              </div>
            </div>

            <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span>Synced to your Candidate Dossier</span>
              <span class="text-emerald-400 font-semibold"><i class="fa-solid fa-check mr-1" aria-hidden="true"></i>Ready for Live Diagnostic</span>
            </div>
          </div>
        </div>

        <!-- Annotated Essay Output & Red-Pen Inspector Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200">
          <!-- Annotated Draft Canvas (7 cols) -->
          <div class="lg:col-span-7 p-5 sm:p-7 bg-white border-b lg:border-b-0 lg:border-r border-slate-200">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
                <h4 class="text-sm sm:text-base font-bold text-slate-900">
                  Live Annotated Script (Click Any Highlighted Phrase)
                </h4>
              </div>
              <div class="flex flex-wrap items-center gap-3 text-xs">
                <span class="inline-flex items-center gap-1.5 text-amber-900 font-semibold">
                  <span class="w-3 h-3 rounded-sm bg-amber-200 border border-amber-500"></span>
                  Amber = B1/B2 Crutch / Cliché
                </span>
                <span class="inline-flex items-center gap-1.5 text-emerald-900 font-semibold">
                  <span class="w-3 h-3 rounded-sm bg-emerald-200 border border-emerald-500"></span>
                  Emerald = C1/C2 Structural Pivot
                </span>
              </div>
            </div>

            <div id="gm-annotated-essay-box" class="p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/90 min-h-[220px]">
            </div>
          </div>

          <!-- Right Column: Red-Pen Replacement Inspector & C1 Checklist (5 cols) -->
          <div class="lg:col-span-5 p-5 sm:p-7 bg-slate-50/80 flex flex-col justify-between space-y-6">
            <!-- Active Token Red-Pen Inspector Card -->
            <div>
              <div class="flex items-center justify-between mb-2.5">
                <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <i class="fa-solid fa-pen-nib text-rose-600" aria-hidden="true"></i>
                  <span>Belfast Desk Red-Pen Inspector</span>
                </h4>
                <span id="gm-inspector-counter" class="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                  Click a highlight
                </span>
              </div>

              <div id="gm-redpen-inspector-card" class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
              </div>

              <!-- Quick Flagged Crutch Pills List -->
              <div id="gm-amber-pills-wrap" class="mt-3">
              </div>
            </div>

            <!-- C1/C2 6-Pillar Structural & Cohesion Audit -->
            <div class="pt-4 border-t border-slate-200">
              <div class="flex items-center justify-between mb-2.5">
                <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700">
                  6-Pillar C1/C2 Syntax &amp; Cohesion Audit
                </h4>
                <span id="gm-c1-pillar-score" class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  0 / 6 Pillars Hit
                </span>
              </div>
              <div id="gm-c1-checklist" class="space-y-2">
              </div>
            </div>
          </div>
        </div>

        <!-- Sentence-Opener Variety & Clause Rhythm Sparkline Bar -->
        <div class="p-5 sm:p-7 bg-slate-50 border-b border-slate-200">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div>
              <div class="flex flex-wrap items-center gap-2.5">
                <h4 class="text-sm sm:text-base font-bold text-slate-900">
                  Sentence-Opener Variety &amp; Clause Rhythm Analyser
                </h4>
                <span id="gm-cadence-badge" class="px-2.5 py-0.5 rounded-full text-xs font-bold border">
                  Varied Opener Rhythm
                </span>
              </div>
              <p id="gm-cadence-advice" class="text-xs sm:text-sm text-slate-600 mt-1">
              </p>
            </div>
            <div class="flex items-center gap-4 shrink-0 text-xs font-mono bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-sm">
              <div>
                <span class="text-slate-400 block text-[10px] uppercase">Mean Length</span>
                <span id="gm-rhythm-mean" class="font-bold text-slate-900">0.0 words</span>
              </div>
              <div class="h-6 w-px bg-slate-200"></div>
              <div>
                <span class="text-slate-400 block text-[10px] uppercase">Opener Mix</span>
                <span id="gm-rhythm-sigma" class="font-bold text-indigo-600">0 types (0%)</span>
              </div>
              <div class="h-6 w-px bg-slate-200"></div>
              <div>
                <span class="text-slate-400 block text-[10px] uppercase">Target Zone</span>
                <span class="font-bold text-emerald-700">4+ types &middot; &le;2 canned</span>
              </div>
            </div>
          </div>

          <!-- Visual Bar-Chart Sparkline -->
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-inner">
            <div id="gm-sparkline-bars" class="gm-sparkline-grid" aria-label="Sentence opener and length sparkline chart">
            </div>
            <div class="mt-2 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span>Each bar = 1 sentence (hover a bar to inspect its opener type &amp; word count)</span>
              <div class="flex flex-wrap items-center gap-3">
                <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-sm bg-indigo-500"></span> Direct / Subordinate / Prepositional</span>
                <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-sm bg-emerald-600"></span> C1 Opener (Inversion / Cleft / Participle)</span>
                <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-sm bg-amber-500"></span> Canned / Repeated Linker</span>
              </div>
            </div>
          </div>
        </div>

        <!-- High-Converting Diagnostic Prescription Card (The Conversion Hook) -->
        <div class="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 text-white p-6 sm:p-8">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="max-w-2xl space-y-2.5">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                <i class="fa-solid fa-user-check" aria-hidden="true"></i>
                <span>Next Step: Real Examiner Red-Pen Feedback</span>
              </div>
              <h4 class="text-xl sm:text-2xl font-black tracking-tight text-white">
                Want My Real Red Pen on This Exact Draft?
              </h4>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Automated scanners can spot surface patterns, but they cannot judge your argument logic or natural collocations. Send me this draft for a 48-hour written Google Doc audit (£19, credited towards any pack), or book a free 15-minute diagnostic call to map out your target score and study plan live.
              </p>
              <p id="gm-conversion-copy-feedback" class="text-xs text-emerald-400 font-semibold hidden">
                <i class="fa-solid fa-circle-check mr-1" aria-hidden="true"></i>
                Draft &amp; diagnostic report copied to your clipboard and attached to your request form!
              </p>
            </div>

            <div class="flex flex-col items-stretch lg:items-end gap-2.5 shrink-0">
              <a
                href="index.html?source=essay_scanner&amp;offer=async_essay_audit_19#enquiry-card"
                id="gm-send-draft-audit-btn"
                data-scanner-cta="async_audit_19"
                class="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl font-black text-sm sm:text-base bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg transition text-center"
              >
                <span>Order £19 Written Essay Audit &rarr;</span>
              </a>
              <a
                href="index.html?source=essay_scanner&amp;offer=free_diagnostic_15#cal-booking-box"
                id="gm-send-draft-book-btn"
                data-scanner-cta="free_diagnostic_15"
                class="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 shadow-md transition text-center"
              >
                <span>Book Free 15-Min Diagnostic Call &rarr;</span>
              </a>
              <span class="text-[11px] text-slate-400 text-center">
                Auto-attaches your scan summary to both forms &bull; £19 audit credited towards any pack
              </span>
            </div>
          </div>

          <form
            id="gm-scanner-inline-desk-form"
            action="https://formspree.io/f/mvkgrwvj"
            method="POST"
            class="gm-scanner-desk-card"
          >
            <input type="hidden" name="form_source" value="how_i_mark_inline_scanner">
            <input type="hidden" name="_subject" value="Free 1-Paragraph Red-Pen Check (How I Mark Scanner)">
            <input type="hidden" name="scanner_metrics" id="gm-desk-metrics" value="">
            <input type="hidden" name="candidate_dossier" id="gm-desk-dossier" value="">
            <input type="text" name="_gotcha" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true">

            <div class="flex flex-wrap items-center justify-between gap-2">
              <h5 class="text-sm sm:text-base font-bold text-white">
                Or Send 1 Short Paragraph Free (24h Belfast Desk Note)
              </h5>
              <span class="text-[11px] font-semibold text-emerald-300">
                No page redirect required
              </span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed mt-1">
              Paste 1 short paragraph (80 to 150 words) or ask me 1 question below. If you already typed your own draft in the box above, it carries down automatically.
            </p>

            <div class="gm-desk-form-grid">
              <div>
                <label for="gm-desk-email" class="gm-desk-label">Your email address *</label>
                <input
                  type="email"
                  id="gm-desk-email"
                  name="email"
                  required
                  autocomplete="email"
                  placeholder="you@example.com"
                  class="gm-desk-input"
                >
              </div>
              <div>
                <label for="gm-desk-name" class="gm-desk-label">First name (optional)</label>
                <input
                  type="text"
                  id="gm-desk-name"
                  name="name"
                  autocomplete="given-name"
                  placeholder="e.g. Alex"
                  class="gm-desk-input"
                >
              </div>
            </div>

            <div class="mt-3">
              <label for="gm-desk-message" class="gm-desk-label">Your paragraph or question *</label>
              <textarea
                id="gm-desk-message"
                name="message"
                required
                rows="4"
                placeholder="Paste 1 short paragraph or write 1 question about your essay. If you typed your own draft above, it carries across automatically."
                class="gm-desk-textarea"
              ></textarea>
            </div>

            <div class="gm-desk-footer">
              <span class="text-xs text-slate-400">
                Personal reply from my desk within 24 hours. No mailing list.
              </span>
              <button type="submit" id="gm-desk-submit-btn" class="gm-desk-submit">
                Send 1 Paragraph Free (24h Note) &rarr;
              </button>
            </div>

            <div id="gm-desk-success" role="status" aria-live="polite" class="gm-desk-status gm-desk-status-ok hidden">
              Sent to my desk. Watch your inbox within 24 hours for my written notes on your paragraph.
            </div>
            <div id="gm-desk-error" role="alert" class="gm-desk-status gm-desk-status-err hidden">
              That submission did not go through, and your draft is still safe above. Please email it directly to
              <a href="mailto:gareth@garethenglish.com?subject=Free%201-Paragraph%20Red-Pen%20Check" class="underline font-bold text-white">gareth@garethenglish.com</a>.
            </div>
          </form>
        </div>
      </div>
    `;

    const textarea = root.querySelector('#gm-stress-textarea');
    const wordCountEl = root.querySelector('#gm-live-word-count');
    const sentenceCountEl = root.querySelector('#gm-live-sentence-count');
    const clearBtn = root.querySelector('#gm-clear-essay-btn');
    const runScanBtn = root.querySelector('#gm-run-scan-btn');
    const presetBtns = root.querySelectorAll('[data-preset-btn]');
    const ceilingPill = root.querySelector('#gm-ceiling-score-pill');
    const ceilingHeadline = root.querySelector('#gm-ceiling-headline');
    const statAmber = root.querySelector('#gm-stat-amber');
    const statEmerald = root.querySelector('#gm-stat-emerald');
    const statSigma = root.querySelector('#gm-stat-sigma');
    const ceilingReasonsList = root.querySelector('#gm-ceiling-reasons-list');
    const annotatedBox = root.querySelector('#gm-annotated-essay-box');
    const inspectorCounter = root.querySelector('#gm-inspector-counter');
    const inspectorCard = root.querySelector('#gm-redpen-inspector-card');
    const amberPillsWrap = root.querySelector('#gm-amber-pills-wrap');
    const c1PillarScore = root.querySelector('#gm-c1-pillar-score');
    const c1Checklist = root.querySelector('#gm-c1-checklist');
    const cadenceBadge = root.querySelector('#gm-cadence-badge');
    const cadenceAdvice = root.querySelector('#gm-cadence-advice');
    const rhythmMean = root.querySelector('#gm-rhythm-mean');
    const rhythmSigma = root.querySelector('#gm-rhythm-sigma');
    const sparklineBars = root.querySelector('#gm-sparkline-bars');
    const scannerCtaBtns = root.querySelectorAll('[data-scanner-cta]');
    const copyFeedbackEl = root.querySelector('#gm-conversion-copy-feedback');
    const deskForm = root.querySelector('#gm-scanner-inline-desk-form');
    const deskEmailInput = root.querySelector('#gm-desk-email');
    const deskMessageInput = root.querySelector('#gm-desk-message');
    const deskMetricsInput = root.querySelector('#gm-desk-metrics');
    const deskDossierInput = root.querySelector('#gm-desk-dossier');
    const deskSubmitBtn = root.querySelector('#gm-desk-submit-btn');
    const deskSuccessEl = root.querySelector('#gm-desk-success');
    const deskErrorEl = root.querySelector('#gm-desk-error');
    let deskMessageEdited = false;

    try {
      const savedState = window.CandidateDossier && typeof window.CandidateDossier.getState === 'function'
        ? window.CandidateDossier.getState()
        : null;
      if (savedState && savedState.savedEmail && deskEmailInput && !deskEmailInput.value) {
        deskEmailInput.value = savedState.savedEmail;
      }
    } catch (_) {}

    textarea.value = currentText;

    function renderInspector() {
      const spans = currentResult.acceptedSpans;
      if (spans.length === 0) {
        inspectorCounter.textContent = '0 highlights';
        inspectorCard.innerHTML = `
          <div class="text-xs text-slate-500 leading-relaxed">
            No highlighted phrases selected yet. Run a scan or click any <span class="text-amber-800 font-semibold">Amber flag</span> or <span class="text-emerald-800 font-semibold">Emerald C1 pivot</span> in the script on the left.
          </div>
        `;
        amberPillsWrap.innerHTML = '';
        return;
      }

      const activeSpan = spans.find((s) => s.spanIndex === activeSpanIndex) || spans[0];
      activeSpanIndex = activeSpan.spanIndex;
      const pos = spans.indexOf(activeSpan) + 1;
      inspectorCounter.textContent = `Highlight #${pos} of ${spans.length}`;

      if (activeSpan.type === 'amber') {
        inspectorCard.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
              <i class="fa-solid fa-triangle-exclamation mr-1" aria-hidden="true"></i>${escapeHtml(activeSpan.label)}
            </span>
            <span class="text-[11px] font-mono text-slate-400">Amber Flag</span>
          </div>
          <div class="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs">
            <span class="text-rose-700 font-bold uppercase text-[10px] block mb-0.5">Flagged in Draft:</span>
            <span class="line-through text-rose-900 font-semibold">"${escapeHtml(activeSpan.matchedText)}"</span>
          </div>
          <div class="p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs">
            <span class="text-emerald-800 font-bold uppercase text-[10px] block mb-0.5">Gareth's C1 Red-Pen Upgrade:</span>
            <span class="text-emerald-950 font-bold">${escapeHtml(activeSpan.replacement)}</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed pt-1">
            <strong class="text-slate-900">Belfast Desk Note:</strong> ${escapeHtml(activeSpan.note)}
          </p>
        `;
      } else {
        inspectorCard.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
              <i class="fa-solid fa-circle-check mr-1" aria-hidden="true"></i>${escapeHtml(activeSpan.label)}
            </span>
            <span class="text-[11px] font-mono text-emerald-700 font-semibold">C1/C2 Pivot</span>
          </div>
          <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
            <span class="text-emerald-800 font-bold uppercase text-[10px] block mb-0.5">Detected in Your Draft:</span>
            <span class="text-emerald-950 font-bold">"${escapeHtml(activeSpan.matchedText)}"</span>
          </div>
          <div class="p-2 rounded-lg bg-slate-100 text-[11px] font-mono text-slate-700">
            Blueprint: ${escapeHtml(activeSpan.formula)}
          </div>
          <p class="text-xs text-slate-600 leading-relaxed pt-1">
            <strong class="text-slate-900">Examiner Impact:</strong> ${escapeHtml(activeSpan.note)}
          </p>
        `;
      }

      // Render clickable quick-jump pills for all Amber flags so visitor can cycle through every replacement
      if (currentResult.amberMatches.length > 0) {
        const pillsHtml = currentResult.amberMatches
          .map((m) => {
            const isCurr = m.spanIndex === activeSpanIndex;
            const cls = isCurr
              ? 'bg-amber-500 text-slate-950 border-amber-600 font-bold shadow-sm'
              : 'bg-white text-amber-900 border-amber-300 hover:bg-amber-50 font-medium';
            return `<button type="button" data-stress-span="${m.spanIndex}" class="px-2.5 py-1 rounded-lg text-xs border transition ${cls}">"${escapeHtml(m.matchedText)}"</button>`;
          })
          .join('');
        amberPillsWrap.innerHTML = `
          <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            Flagged Crutches &amp; Clichés (${currentResult.amberMatches.length}): Click to Inspect Upgrade:
          </div>
          <div class="flex flex-wrap gap-1.5">${pillsHtml}</div>
        `;
      } else {
        amberPillsWrap.innerHTML = `
          <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium">
            <i class="fa-solid fa-check-double mr-1 text-emerald-600" aria-hidden="true"></i>
            Zero B1/B2 crutch words or memorised clichés flagged in this draft!
          </div>
        `;
      }
    }

    function syncDeskFields() {
      if (deskMetricsInput) {
        const isSample = isSamplePresetText(currentText);
        deskMetricsInput.value = [
          `source=${isSample ? 'sample_preset' : 'visitor_draft'}`,
          `words=${currentResult.wordCount}`,
          `sentences=${currentResult.sentenceCount}`,
          `ceiling=${currentResult.ceilingScore}`,
          `cefr=${currentResult.cefrCode}`,
          `amber=${currentResult.amberMatches.length}`,
          `emerald=${currentResult.emeraldMatches.length}`,
          `c1_pillars=${currentResult.c1CategoriesHit}/${currentResult.totalPillars || EMERALD_CATEGORIES.length}`,
          `mean=${currentResult.meanLength}`,
          `openers=${currentResult.uniqueOpenerTypes}types(${currentResult.openerVarietyPct}%)`
        ].join(' | ');
      }
      if (deskDossierInput) {
        try {
          const summary = window.CandidateDossier && typeof window.CandidateDossier.getSummary === 'function'
            ? window.CandidateDossier.getSummary()
            : null;
          if (summary && summary.code && summary.code !== 'GM-NEW' && (summary.playedCategories > 0 || summary.gamesCompleted > 0 || summary.drillsCompleted > 0)) {
            deskDossierInput.value = [
              `code=${summary.code}`,
              `band=${summary.estimatedBand || 'unscored'}`,
              `accuracy=${summary.overallAccuracy !== null ? summary.overallAccuracy + '%' : 'untested'}`,
              `weakest=${summary.weakestSkill || 'none'}`,
              `played=${summary.playedCategories || 0}`
            ].join(' | ');
          } else {
            deskDossierInput.value = '';
          }
        } catch (_) {
          deskDossierInput.value = '';
        }
      }
      if (deskMessageInput && !deskMessageEdited) {
        const trimmed = (currentText || '').trim();
        deskMessageInput.value = (!isSamplePresetText(trimmed) && trimmed) ? trimmed : '';
      }
    }

    function renderAll() {
      syncDeskFields();
      wordCountEl.textContent = `${currentResult.wordCount} words`;
      sentenceCountEl.textContent = `${currentResult.sentenceCount} sentences`;

      // Update preset buttons active styling
      presetBtns.forEach((btn) => {
        const id = btn.getAttribute('data-preset-btn');
        const isActive = id === activePresetId;
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        if (isActive) {
          btn.className = 'preset-btn is-active px-3.5 py-2 rounded-xl text-xs font-bold transition text-left border bg-amber-500 text-slate-950 border-amber-400 shadow-sm';
        } else {
          btn.className = 'preset-btn px-3.5 py-2 rounded-xl text-xs font-bold transition text-left border bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700';
        }
      });

      // Ceiling score pill & reasons
      ceilingPill.className = `inline-block px-3.5 py-1.5 rounded-xl font-black text-xl sm:text-2xl bg-gradient-to-r ${currentResult.ceilingBadgeColor} shadow-sm mb-2`;
      ceilingPill.textContent = currentResult.ceilingScore;
      ceilingHeadline.textContent = currentResult.ceilingHeadline;

      statAmber.textContent = String(currentResult.amberMatches.length);
      statEmerald.textContent = String(currentResult.emeraldMatches.length);
      statSigma.textContent = `${currentResult.openerVarietyPct}%`;

      ceilingReasonsList.innerHTML = currentResult.ceilingReasons
        .map(
          (reason) => `
          <li class="flex items-start gap-2">
            <span class="text-indigo-400 mt-0.5">&bull;</span>
            <span>${escapeHtml(reason)}</span>
          </li>`
        )
        .join('');

      // Annotated essay HTML (prepend format/length warnings if active)
      const formatAlertHtml = (currentResult.formatAlerts && currentResult.formatAlerts.length > 0)
        ? currentResult.formatAlerts.map((a) => {
            const cls = a.severity === 'critical'
              ? 'bg-rose-50 border-rose-300 text-rose-900'
              : 'bg-amber-50 border-amber-300 text-amber-950';
            return `<div class="mb-3 p-3 rounded-xl border ${cls} text-xs leading-relaxed"><strong>${escapeHtml(a.title)}:</strong> ${escapeHtml(a.detail)}</div>`;
          }).join('')
        : '';
      annotatedBox.innerHTML = formatAlertHtml + buildAnnotatedHtml(
        currentResult.rawText,
        currentResult.acceptedSpans,
        activeSpanIndex
      );

      // Red-Pen Inspector
      renderInspector();

      // C1 6-Pillar Checklist
      const pillarTotal = currentResult.totalPillars || EMERALD_CATEGORIES.length;
      c1PillarScore.textContent = `${currentResult.c1CategoriesHit} / ${pillarTotal} Pillars Hit`;
      c1Checklist.innerHTML = Object.values(currentResult.c1Counts)
        .map((cat) => {
          const hit = cat.count > 0;
          const badge = hit
            ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">${cat.count} detected</span>`
            : `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-500 border border-slate-200">0 found</span>`;
          const subtext = hit
            ? `<div class="text-[11px] text-emerald-800 font-medium mt-1">Matched: ${cat.examples.map((ex) => `"${escapeHtml(ex)}"`).join(', ')}</div>`
            : `<div class="text-[11px] text-slate-500 mt-1">${escapeHtml(cat.tip)}</div>`;
          return `
            <div class="p-3 rounded-xl bg-white border ${hit ? 'border-emerald-300' : 'border-slate-200'} shadow-sm">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <i class="fa-solid ${hit ? 'fa-circle-check text-emerald-600' : 'fa-circle-dot text-slate-400'}" aria-hidden="true"></i>
                  <span>${escapeHtml(cat.title)}</span>
                </span>
                ${badge}
              </div>
              ${subtext}
            </div>
          `;
        })
        .join('');

      // Opener Variety & Sparkline
      cadenceBadge.className = `px-2.5 py-0.5 rounded-full text-xs font-bold border ${currentResult.cadenceBadgeClass}`;
      cadenceBadge.textContent = currentResult.cadenceLabel;
      cadenceAdvice.textContent = currentResult.cadenceAdvice;
      rhythmMean.textContent = `${currentResult.meanLength} words`;
      rhythmSigma.textContent = currentResult.openerSummary;

      if (currentResult.sentences.length === 0) {
        sparklineBars.innerHTML = `<div class="text-xs text-slate-400 italic py-6 mx-auto">Add at least two sentences to inspect your sentence-opener sparkline.</div>`;
      } else {
        const maxWords = Math.max(34, ...currentResult.sentences.map((s) => s.wordCount));
        sparklineBars.innerHTML = currentResult.sentences
          .map((s, idx) => {
            const pct = Math.max(12, Math.min(100, Math.round((s.wordCount / maxWords) * 100)));
            const barColor = s.openerCanned
              ? 'bg-amber-500'
              : (s.openerSalient ? 'bg-emerald-600' : 'bg-indigo-600');
            const preview = s.text.length > 90 ? s.text.slice(0, 87) + '...' : s.text;
            return `
              <div class="gm-spark-col" title="Sentence ${idx + 1} (${s.wordCount} words · ${escapeHtml(s.openerLabel)}): ${escapeHtml(preview)}">
                <span class="text-[10px] font-mono font-bold text-slate-600 mb-1">${s.wordCount}w</span>
                <div class="gm-spark-bar ${barColor}" style="height: ${pct}%"></div>
                <span class="text-[10px] font-mono text-slate-400 mt-1">S${idx + 1}</span>
              </div>
            `;
          })
          .join('');
      }
    }

    // Event Delegation for clicking or hovering highlighted spans
    root.addEventListener('click', (e) => {
      const spanBtn = e.target.closest('[data-stress-span]');
      if (spanBtn) {
        activeSpanIndex = Number(spanBtn.getAttribute('data-stress-span'));
        annotatedBox.innerHTML = buildAnnotatedHtml(
          currentResult.rawText,
          currentResult.acceptedSpans,
          activeSpanIndex
        );
        renderInspector();
        return;
      }

      const presetBtn = e.target.closest('[data-preset-btn]');
      if (presetBtn) {
        const presetKey = presetBtn.getAttribute('data-preset-btn');
        const preset = SAMPLE_PRESETS[presetKey];
        if (preset) {
          activePresetId = presetKey;
          currentText = preset.text;
          textarea.value = currentText;
          currentResult = scanEssay(currentText);
          activeSpanIndex = currentResult.acceptedSpans.length > 0 ? currentResult.acceptedSpans[0].spanIndex : null;
          renderAll();
        }
      }
    });

    // Also allow hovering over any highlighted phrase in the annotated essay box to preview its red-pen replacement
    annotatedBox.addEventListener('mouseover', (e) => {
      const spanBtn = e.target.closest('[data-stress-span]');
      if (!spanBtn) return;
      const hoveredIdx = Number(spanBtn.getAttribute('data-stress-span'));
      if (hoveredIdx && hoveredIdx !== activeSpanIndex) {
        activeSpanIndex = hoveredIdx;
        renderInspector();
      }
    });

    // Run Scan button
    runScanBtn.addEventListener('click', () => {
      activePresetId = null;
      currentText = textarea.value;
      currentResult = scanEssay(currentText);
      activeSpanIndex = currentResult.acceptedSpans.length > 0 ? currentResult.acceptedSpans[0].spanIndex : null;
      persistScanResult(currentResult, 'manual_scan');
      renderAll();
    });

    // Live typing updates (debounced so typing feels instantaneous)
    let debounceTimer = null;
    textarea.addEventListener('input', () => {
      activePresetId = null;
      currentText = textarea.value;
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        currentResult = scanEssay(currentText);
        if (!currentResult.acceptedSpans.some((s) => s.spanIndex === activeSpanIndex)) {
          activeSpanIndex = currentResult.acceptedSpans.length > 0 ? currentResult.acceptedSpans[0].spanIndex : null;
        }
        persistScanResult(currentResult, 'live_input');
        renderAll();
      }, 180);
    });

    // Clear button
    clearBtn.addEventListener('click', () => {
      activePresetId = null;
      currentText = '';
      textarea.value = '';
      currentResult = scanEssay('');
      activeSpanIndex = null;
      renderAll();
      textarea.focus();
    });

    // Conversion Hook CTAs: Copy student draft & diagnostic summary to clipboard + localStorage, then navigate
    scannerCtaBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        currentText = textarea.value || currentText;
        currentResult = scanEssay(currentText);
        const target = btn.getAttribute('data-scanner-cta') || 'unknown';
        const isSample = isSamplePresetText(currentText);

        if (currentResult.wordCount > 0) {
          persistScanResult(currentResult, 'conversion_cta_click');
        }
        try {
          if (typeof window.trackFunnelEvent === 'function') {
            window.trackFunnelEvent('essay_scanner_cta_clicked', {
              target,
              ceilingScore: currentResult.ceilingScore,
              wordCount: currentResult.wordCount
            });
          }
        } catch (_) {}

        if (isSample || currentResult.wordCount === 0) {
          return;
        }

        const clipboardSummary = [
          '=== GARETH MONTGOMERY ESSAY DIAGNOSTIC REPORT ===',
          `Estimated Structural Ceiling: ${currentResult.ceilingScore}`,
          `Word Count: ${currentResult.wordCount} words (${currentResult.sentenceCount} sentences)`,
          `Sentence-Opener Variety: ${currentResult.openerSummary} | Mean ${currentResult.meanLength}w (${currentResult.cadenceLabel})`,
          `Amber Flags (Clichés / B1 Crutches): ${currentResult.amberMatches.length}`,
          `Emerald C1/C2 Structural Pivots: ${currentResult.emeraldMatches.length} (${currentResult.c1CategoriesHit}/${currentResult.totalPillars || EMERALD_CATEGORIES.length} pillars)`,
          '',
          '--- STUDENT DRAFT ---',
          currentResult.rawText.trim()
        ].join('\n');

        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0 && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          e.preventDefault();
          const targetHref = btn.getAttribute('href') || 'index.html?source=essay_scanner#contact';
          navigator.clipboard.writeText(clipboardSummary).catch(() => {}).finally(() => {
            if (copyFeedbackEl) copyFeedbackEl.classList.remove('hidden');
            setTimeout(() => {
              window.location.href = targetHref;
            }, 180);
          });
        }
      });
    });

    if (deskMessageInput) {
      deskMessageInput.addEventListener('input', () => {
        deskMessageEdited = deskMessageInput.value.trim().length > 0;
      });
    }

    if (deskForm) {
      deskForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (deskForm.dataset.submitting === 'true') return;

        currentText = textarea.value || currentText;
        currentResult = scanEssay(currentText);
        syncDeskFields();

        const emailVal = (deskEmailInput ? deskEmailInput.value : '').trim();
        const msgVal = (deskMessageInput ? deskMessageInput.value : '').trim();
        if (!emailVal || !msgVal) {
          if (typeof deskForm.reportValidity === 'function') deskForm.reportValidity();
          return;
        }

        deskForm.dataset.submitting = 'true';
        if (deskSuccessEl) deskSuccessEl.classList.add('hidden');
        if (deskErrorEl) deskErrorEl.classList.add('hidden');
        if (deskSubmitBtn) {
          deskSubmitBtn.disabled = true;
          deskSubmitBtn.textContent = "Sending to Gareth's Desk...";
        }

        try {
          if (window.CandidateDossier && typeof window.CandidateDossier.saveEmail === 'function') {
            window.CandidateDossier.saveEmail(emailVal);
          }
        } catch (_) {}

        try {
          const response = await fetch(deskForm.getAttribute('action') || 'https://formspree.io/f/mvkgrwvj', {
            method: 'POST',
            body: new FormData(deskForm),
            headers: { Accept: 'application/json' }
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          if (deskSuccessEl) deskSuccessEl.classList.remove('hidden');
          if (deskSubmitBtn) {
            deskSubmitBtn.disabled = false;
            deskSubmitBtn.textContent = 'Sent! Send Another Note \u2192';
          }
          try {
            if (typeof window.trackFunnelEvent === 'function') {
              window.trackFunnelEvent('how_i_mark_inline_redpen_succeeded', {
                wordCount: currentResult.wordCount,
                hasDraft: !isSamplePresetText(currentText)
              });
            }
          } catch (_) {}
        } catch (err) {
          if (deskErrorEl) deskErrorEl.classList.remove('hidden');
          if (deskSubmitBtn) {
            deskSubmitBtn.disabled = false;
            deskSubmitBtn.textContent = 'Send 1 Paragraph Free (24h Note) \u2192';
          }
          try {
            if (typeof window.trackFunnelEvent === 'function') {
              window.trackFunnelEvent('how_i_mark_inline_redpen_failed', {});
            }
          } catch (_) {}
        } finally {
          deskForm.dataset.submitting = 'false';
        }
      });
    }

    renderAll();

    return {
      scanEssay,
      getCurrentResult: () => currentResult,
      loadPreset: (presetKey) => {
        if (SAMPLE_PRESETS[presetKey]) {
          activePresetId = presetKey;
          currentText = SAMPLE_PRESETS[presetKey].text;
          textarea.value = currentText;
          currentResult = scanEssay(currentText);
          activeSpanIndex = currentResult.acceptedSpans.length > 0 ? currentResult.acceptedSpans[0].spanIndex : null;
          renderAll();
        }
      }
    };
  }

  window.SyntaxStressTester = {
    mount: mountStressTester,
    scan: scanEssay,
    presets: SAMPLE_PRESETS,
    amberRules: AMBER_RULES,
    emeraldCategories: EMERALD_CATEGORIES
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountStressTester('#live-syntax-stress-tester');
    });
  } else {
    mountStressTester('#live-syntax-stress-tester');
  }
})();
