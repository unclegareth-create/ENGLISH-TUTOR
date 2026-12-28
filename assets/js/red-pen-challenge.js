/* ==========================================================================
   The 2-Minute Red-Pen Challenge (GarethEnglish.com)
   Powered by Study 07 Anonymised Learner Corpus (assets/data/red-pen-corpus.json)
   Zero dependencies, zero em-dashes, modern Invoker Commands copy support.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Verified Study 07 Empirical Constants & 15-Item Offline Fallback
     ------------------------------------------------------------------------ */
  const STUDY_07 = {
    totalSentences: 372,
    totalWords: 6898,
    coreC1AccuracyPct: 97.8,
    longDistanceAccuracyPct: 28.6,
    timedTypoLiftPp: 16.2,
    timedRawEfsrPct: 32.6,
    timedPostTypoEfsrPct: 48.8,
    overallRawEfsrPct: 35.2,
    overallPostScrubEfsrPct: 88.7,
    overallLiftPp: 53.5
  };

  /* +6 curated Band 6.5 -> Band 8.5 red-pen repair sentences (merged into both offline fallback and live corpus) */
  const CURATED_BAND85_SENTENCES = [
    {
      id: 'RP-B85-01',
      writer_label: 'C1 Desk Upgrade',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'C1 Clinic',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'Participle Clause',
      has_micro_error: true,
      micro_error_tags: ['dangling_modifier'],
      style_only_upgrade: false,
      band85_curated: true,
      original: 'Having analysed twelve months of commute logs, the final report recommended two new express bus routes.',
      corrected: 'Having analysed twelve months of commute logs, the transport planners recommended two new express bus routes.'
    },
    {
      id: 'RP-B85-02',
      writer_label: 'C1 Desk Upgrade',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'C1 Clinic',
      is_timed: true,
      has_c1_macro_frame: true,
      macro_frame_type: 'Concessive Contrast',
      has_micro_error: true,
      micro_error_tags: ['comma_splice_coordination'],
      style_only_upgrade: false,
      band85_curated: true,
      original: 'Urban cycle lanes cut peak traffic emissions, however they require steady winter maintenance to remain safe.',
      corrected: 'Urban cycle lanes cut peak traffic emissions; however, they require steady winter maintenance to remain safe.'
    },
    {
      id: 'RP-B85-03',
      writer_label: 'C1 Desk Upgrade',
      genre: 'Cambridge C1 Essay',
      l1_family: 'C1 Clinic',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'Concessive Prepositional Frame',
      has_micro_error: true,
      micro_error_tags: ['preposition_calque'],
      style_only_upgrade: false,
      band85_curated: true,
      original: 'Despite of rising urban congestion, municipal planners rarely discuss about expanding late-night rail links.',
      corrected: 'Despite rising urban congestion, municipal planners rarely discuss expanding late-night rail links.'
    },
    {
      id: 'RP-B85-04',
      writer_label: 'C1 Desk Upgrade',
      genre: 'Cambridge C1 Essay',
      l1_family: 'C1 Clinic',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'Preparatory It',
      has_micro_error: true,
      micro_error_tags: ['preparatory_it_structure'],
      style_only_upgrade: false,
      band85_curated: true,
      original: 'Many economists consider essential that regional universities fund practical apprenticeships alongside traditional degrees.',
      corrected: 'Many economists consider it essential that regional universities fund practical apprenticeships alongside traditional degrees.'
    },
    {
      id: 'RP-B85-05',
      writer_label: 'C1 Desk Upgrade',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'C1 Clinic',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'It-Cleft Emphasis',
      has_micro_error: true,
      micro_error_tags: ['cleft_emphasis_frame'],
      style_only_upgrade: false,
      band85_curated: true,
      original: 'It is consistent weekly feedback, rather than occasional mock exams, what builds lasting writing accuracy.',
      corrected: 'It is consistent weekly feedback, rather than occasional mock exams, that builds lasting writing accuracy.'
    },
    {
      id: 'RP-B85-06',
      writer_label: 'C1 Desk Upgrade',
      genre: 'Cambridge C2 Proposal',
      l1_family: 'C1 Clinic',
      is_timed: true,
      has_c1_macro_frame: true,
      macro_frame_type: 'Negative Inversion',
      has_micro_error: true,
      micro_error_tags: ['negative_inversion_frame'],
      style_only_upgrade: false,
      band85_curated: true,
      original: 'Not only does flexible scheduling lowers staff turnover, but it also strengthens long-term retention.',
      corrected: 'Not only does flexible scheduling lower staff turnover, but it also strengthens long-term retention.'
    }
  ];

  /* 15 verbatim records from assets/data/red-pen-corpus.json + 6 curated Band 6.5 -> 8.5 frames */
  const FALLBACK_SENTENCES = [
    {
      id: 'W3-A1-S01',
      writer_label: 'W3 (German L1)',
      genre: 'C1 Magazine Article',
      l1_family: 'German',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'Gerund Clausal Subject',
      has_micro_error: true,
      micro_error_tags: ['gerund_subject_agreement'],
      style_only_upgrade: false,
      original: 'Often chasing success to be professional and earn money, especially when you have made a decision to be successful, rather than to be excited and happy about what you are doing, somehow turn your everyday life into a treadmill of pressure.',
      corrected: 'Often chasing success to be professional and earn money, especially when you have made a decision to be successful, rather than to be excited and happy about what you are doing, somehow turns your everyday life into a treadmill of pressure.'
    },
    {
      id: 'W3-A1-S08',
      writer_label: 'W3 (German L1)',
      genre: 'C1 Magazine Article',
      l1_family: 'German',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'Gerund Clausal Subject',
      has_micro_error: true,
      micro_error_tags: ['gerund_subject_agreement', 'missing_definite_article'],
      style_only_upgrade: false,
      original: 'But it is scientifically confirmed that noticing glimmers, these micro moments of joy in our usual mundane life, help us to calm our nervous system and lower stress response.',
      corrected: 'But it is scientifically confirmed that noticing glimmers, these micro moments of joy in our usual mundane life, helps us to calm our nervous system and lower our stress response.'
    },
    {
      id: 'W1-E1-S01',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'Mandarin',
      is_timed: false,
      has_c1_macro_frame: false,
      macro_frame_type: null,
      has_micro_error: true,
      micro_error_tags: ['orthography_typo', 'register_redundancy'],
      style_only_upgrade: false,
      original: 'With the help of technology, it is becoming increasinly common for people to work from home or study online nowadays.',
      corrected: 'With the help of technology, it is becoming increasingly common for people to work from home or study online.'
    },
    {
      id: 'W1-E1-S03',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'Mandarin',
      is_timed: false,
      has_c1_macro_frame: false,
      macro_frame_type: null,
      has_micro_error: true,
      micro_error_tags: ['word_class_confusion'],
      style_only_upgrade: false,
      original: 'More people are willing to believe that, at least for some jobs or degrees, it is possible to be productive from remote.',
      corrected: 'More people are willing to believe that, at least for some jobs or degrees, it is possible to be productive remotely.'
    },
    {
      id: 'W1-E1-S06',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'Mandarin',
      is_timed: false,
      has_c1_macro_frame: false,
      macro_frame_type: null,
      has_micro_error: true,
      micro_error_tags: ['preposition_calque'],
      style_only_upgrade: false,
      original: 'After getting married to my partner, I faced the decision of either relocating to his city or staying in where I was.',
      corrected: 'After getting married to my partner, I faced the decision of either relocating to his city or staying where I was.'
    },
    {
      id: 'W1-E1-S15',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'Mandarin',
      is_timed: false,
      has_c1_macro_frame: false,
      macro_frame_type: null,
      has_micro_error: true,
      micro_error_tags: ['missing_preposition', 'orthography_typo'],
      style_only_upgrade: false,
      original: 'To compensate that loss, one needs to make a concious effort.',
      corrected: 'To compensate for that loss, one needs to make a conscious effort.'
    },
    {
      id: 'W1-E2-S01',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'Mandarin',
      is_timed: false,
      has_c1_macro_frame: false,
      macro_frame_type: null,
      has_micro_error: true,
      micro_error_tags: ['rogue_generic_the'],
      style_only_upgrade: false,
      original: 'Globalisation has changed how people work and live compared to the past generations.',
      corrected: 'Globalisation has changed how people work and live compared to past generations.'
    },
    {
      id: 'W1-T1E-S05',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 1 Report',
      l1_family: 'Mandarin',
      is_timed: true,
      has_c1_macro_frame: false,
      macro_frame_type: null,
      has_micro_error: true,
      micro_error_tags: ['subject_verb_agreement'],
      style_only_upgrade: false,
      original: 'Areas like Africa, Central Asia and South East Asia uses over 80% of the water for agriculture.',
      corrected: 'Areas like Africa, Central Asia and South East Asia use over 80% of the water for agriculture.'
    },
    {
      id: 'W8-C1-S10',
      writer_label: 'W8 (Slavic L1)',
      genre: 'Executive Clinic Sentence',
      l1_family: 'Slavic',
      is_timed: false,
      has_c1_macro_frame: false,
      macro_frame_type: null,
      has_micro_error: true,
      micro_error_tags: ['embedded_question_inversion'],
      style_only_upgrade: false,
      original: 'On this slide, you can see how does the new architecture handle requests.',
      corrected: 'On this slide, you can see how the new architecture handles requests.'
    },
    {
      id: 'W1-E7-S02',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'Mandarin',
      is_timed: true,
      has_c1_macro_frame: false,
      macro_frame_type: null,
      has_micro_error: true,
      micro_error_tags: ['comma_splice_coordination', 'orthography_typo'],
      style_only_upgrade: false,
      original: 'Some argue that it is the only way to increase recycling, others believe that it is beyond the resonsibility of governments.',
      corrected: 'Some argue that it is the only way to increase recycling, while others believe that it is beyond the responsibility of governments.'
    },
    {
      id: 'W1-T1C-S02',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 1 Report',
      l1_family: 'Mandarin',
      is_timed: true,
      has_c1_macro_frame: true,
      macro_frame_type: 'Passive Gerund Complement',
      has_micro_error: true,
      micro_error_tags: ['punctuation_capitalisation', 'orthography_typo'],
      style_only_upgrade: false,
      original: 'Overall, The process is a cyclical five stage sequence that begins with water intake from the river during the day and culminates in water being pumped back up to the reservoir during the night.',
      corrected: 'Overall, the process is a cyclical five-stage sequence that begins with water intake from the river during the day and culminates in water being pumped back up to the reservoir during the night.'
    },
    {
      id: 'W8-C1-S09',
      writer_label: 'W8 (Slavic L1)',
      genre: 'Executive Clinic Sentence',
      l1_family: 'Slavic',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'Gerund Clausal Subject',
      has_micro_error: true,
      micro_error_tags: ['missing_indefinite_article'],
      style_only_upgrade: false,
      original: 'Working in open-plan office makes it very hard to focus on deep tasks.',
      corrected: 'Working in an open-plan office makes it very hard to focus on deep tasks.'
    },
    {
      id: 'W4-R1-S14',
      writer_label: 'W4 (Armenian L1)',
      genre: 'C1 Film & Music Review',
      l1_family: 'Armenian',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'Wh-Cleft',
      has_micro_error: false,
      micro_error_tags: [],
      style_only_upgrade: false,
      original: "What fascinated me wasn't any particular instrument or melody, but the way the music made me feel.",
      corrected: "What fascinated me wasn't any particular instrument or melody, but the way the music made me feel."
    },
    {
      id: 'W1-E4-S03',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'Mandarin',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'Participle Clause',
      has_micro_error: false,
      micro_error_tags: [],
      style_only_upgrade: false,
      original: 'In my opinion, having public cultural institutions brings advantages to both the current and future generations of citizens, thereby outweighing its disadvantages such as reduced efficiency and autonomy.',
      corrected: 'In my opinion, having public cultural institutions brings advantages to both the current and future generations of citizens, thereby outweighing its disadvantages such as reduced efficiency and autonomy.'
    },
    {
      id: 'W1-E5-S15',
      writer_label: 'W1 (Mandarin L1)',
      genre: 'IELTS Task 2 Essay',
      l1_family: 'Mandarin',
      is_timed: false,
      has_c1_macro_frame: true,
      macro_frame_type: 'Preparatory It',
      has_micro_error: false,
      micro_error_tags: [],
      style_only_upgrade: false,
      original: 'It is not only an ethical preference, but also a mandate for our current generation to provide a habitable environment for our future generations.',
      corrected: 'It is not only an ethical preference, but also a mandate for our current generation to provide a habitable environment for our future generations.'
    }
  ].concat(CURATED_BAND85_SENTENCES);

  /* ------------------------------------------------------------------------
     2. Clinic Categories & Pattern Explanations (All Corpus + Band 8.5 Tags Mapped)
     ------------------------------------------------------------------------ */
  const CLINIC_CATEGORIES = [
    { id: 'all', label: 'All Faults', shortLabel: 'All Faults' },
    { id: 'band85_upgrades', label: 'Band 6.5 -> 8.5 Frames', shortLabel: 'Band 8.5 Frames' },
    { id: 'typos_mechanics', label: 'Typos & Mechanics', shortLabel: 'Typos & Mechanics' },
    { id: 'gerund_agreement', label: 'Gerund & Agreement', shortLabel: 'Gerund & Agreement' },
    { id: 'articles_prepositions', label: 'Articles & Prepositions', shortLabel: 'Articles & Prepositions' },
    { id: 'punctuation_clauses', label: 'Punctuation & Clauses', shortLabel: 'Punctuation & Clauses' },
    { id: 'lexis_wordforms', label: 'Word Forms & Collocations', shortLabel: 'Word Forms & Lexis' }
  ];

  const CATEGORY_TAGS = {
    typos_mechanics: [
      'orthography_typo',
      'orthography_consistency',
      'german_noun_capitalisation',
      'register_notation_shorthand',
      'informal_contraction',
      'possessive_apostrophe'
    ],
    gerund_agreement: [
      'gerund_subject_agreement',
      'subject_verb_agreement',
      'collective_agreement_slip',
      'pronoun_number_shift',
      'aspect_tense_slip',
      'verb_complementation',
      'verb_voice_slip',
      'clause_subject_omission'
    ],
    articles_prepositions: [
      'missing_definite_article',
      'missing_indefinite_article',
      'rogue_generic_the',
      'rogue_indefinite_article',
      'hypercorrect_indefinite_a',
      'article_form_a_an',
      'countable_number_slip',
      'uncountable_plural',
      'quantifier_countability',
      'preposition_calque',
      'missing_preposition'
    ],
    punctuation_clauses: [
      'punctuation_capitalisation',
      'comma_splice_coordination',
      'embedded_question_inversion',
      'missing_correlative_word',
      'correlative_subject_drop',
      'parallel_comparison_syntax',
      'dangling_modifier',
      'preparatory_it_structure',
      'cleft_emphasis_frame',
      'negative_inversion_frame',
      'word_order_adverb',
      'word_order_syntax',
      'german_syntactic_calque'
    ],
    lexis_wordforms: [
      'lexical_false_friend',
      'collocation_calque',
      'word_class_confusion',
      'noun_for_adjective_modifier',
      'morphological_derivation',
      'german_lexical_transfer',
      'data_accuracy_slip',
      'lexical_precision_data',
      'register_redundancy',
      'missing_noun_head'
    ]
  };

  const TAG_META = {
    orthography_typo: {
      label: 'Fast-Draft Keyboard Typo',
      note: 'A single dropped or swapped letter spoils an otherwise clean sentence. A slow backwards-pass check in the final two minutes catches almost all of these.',
      blueprint: 'Final 2-Minute Pass: scan key nouns, adverbs, and hyphenated compounds before checking big ideas.',
      studyType: 'typo'
    },
    orthography_consistency: {
      label: 'Spelling Consistency',
      note: 'Keep British or American spelling steady and watch compound spacing across the same essay.',
      blueprint: 'Pick one spelling standard (e.g. UK -ise / -our) and stick to it from opening line to conclusion.',
      studyType: 'typo'
    },
    german_noun_capitalisation: {
      label: 'Mid-Sentence Noun Capitalisation',
      note: 'Common nouns in English stay lowercase in the middle of a sentence, even when they feel important or sit after a comma.',
      blueprint: 'Only sentence openings, proper names, days, months, and languages take capital letters.',
      studyType: 'typo'
    },
    register_notation_shorthand: {
      label: 'Informal Shorthand in Formal Prose',
      note: 'Exam essays and reports expect full written words rather than text-message or slide-deck shorthand.',
      blueprint: 'Replace symbols or abbreviations (&, e.g. in prose, slash shorthand) with full academic phrasing.',
      studyType: 'typo'
    },
    informal_contraction: {
      label: 'Informal Contraction',
      note: 'Keep formal academic essays contraction-free unless the genre explicitly invites an informal magazine or review voice.',
      blueprint: 'Formal Task 1 / Task 2: write out "cannot", "do not", and "it is" in full.',
      studyType: 'typo'
    },
    possessive_apostrophe: {
      label: 'Possessive Apostrophe',
      note: 'Check singular versus plural possession carefully so the apostrophe lands on the right side of the "s".',
      blueprint: "Singular owner: the student's draft | Plural owner: the students' drafts",
      studyType: 'typo'
    },
    gerund_subject_agreement: {
      label: 'Long-Distance Gerund Subject Agreement',
      note: 'When a gerund opens a long subject phrase ("Chasing success...", "Noticing glimmers..."), the head subject is still one singular action, no matter how many plural nouns sit in between.',
      blueprint: '[Gerund Head: Doing / Noticing + long modifier] + Singular Verb (turns / helps / changes)',
      studyType: 'long_distance'
    },
    subject_verb_agreement: {
      label: 'Subject-Verb Agreement',
      note: 'Find the true head noun of the subject before any "of" or "like" phrase, then lock your main verb to its number.',
      blueprint: '[Plural Head: Areas / Emissions] + [Modifier] + Plural Verb (use / have)',
      studyType: 'long_distance'
    },
    collective_agreement_slip: {
      label: 'Quantifier & Fraction Agreement',
      note: 'Expressions like "a number of + plural noun" and "a third of the students" take a plural verb because the verb tracks the plural people or items.',
      blueprint: 'A number of / A third of + [Plural Noun] + Plural Verb (have / are)',
      studyType: 'long_distance'
    },
    pronoun_number_shift: {
      label: 'Pronoun Number Consistency',
      note: 'Make sure pronouns ("it / its" vs "they / their") match the exact noun you introduced earlier in the sentence.',
      blueprint: 'Singular antecedent -> it / its | Plural antecedent -> they / their',
      studyType: 'long_distance'
    },
    aspect_tense_slip: {
      label: 'Tense & Aspect Harmony',
      note: 'Anchor every clause to a consistent timeline. Watch passive participles ("can be seen", never "can been seen") and finished past markers.',
      blueprint: '[Time Anchor / Modal] + Exact Verb Form (modal + be + past participle)',
      studyType: 'micro_scrub'
    },
    verb_complementation: {
      label: 'Verb Pattern & Complementation',
      note: 'Check whether the main verb requires an infinitive ("to do"), a gerund ("-ing"), or an explicit object ("tolerate it when...").',
      blueprint: 'Pair each high-frequency verb with its exact complement pattern rather than translating word for word.',
      studyType: 'micro_scrub'
    },
    verb_voice_slip: {
      label: 'Active vs Passive Voice',
      note: 'Check whether the grammatical subject performs the action or receives it, and form the passive cleanly with "be + past participle".',
      blueprint: 'Receiver as Subject -> [be (matched to tense & number)] + [Past Participle]',
      studyType: 'micro_scrub'
    },
    clause_subject_omission: {
      label: 'Missing Clause Subject',
      note: 'Every finite English clause needs an explicit grammatical subject ("it", "there", or a noun phrase), even after a connector.',
      blueprint: '[Connector] + [Explicit Subject: it / they] + [Finite Verb]',
      studyType: 'long_distance'
    },
    missing_definite_article: {
      label: 'Missing Definite Article ("the")',
      note: 'When a noun is narrowed down by a following phrase or shared context, English expects "the" (or a clear possessive determiner) in front of it.',
      blueprint: '[the / possessive] + [Specific Noun Phrase identified by context]',
      studyType: 'micro_scrub'
    },
    missing_indefinite_article: {
      label: 'Missing Indefinite Article ("a / an")',
      note: 'A singular countable noun cannot stand bare in English. Before typing the noun, check whether "a" or "an" belongs in front of its adjective.',
      blueprint: '[a / an] + [(Optional Adjective)] + [Singular Countable Noun]',
      studyType: 'micro_scrub'
    },
    rogue_generic_the: {
      label: 'Unneeded Generic "the"',
      note: 'Plural and uncountable nouns used in a general sense ("past generations", "remote workers") do not take "the" in English.',
      blueprint: 'General plural or abstract statement -> zero article ("past generations", not "the past generations")',
      studyType: 'micro_scrub'
    },
    rogue_indefinite_article: {
      label: 'Unneeded Indefinite Article',
      note: 'Uncountable nouns and plural phrases reject "a / an". Check countability before adding an indefinite article.',
      blueprint: 'Uncountable / plural noun -> drop "a / an" or use a unit phrase ("a piece of...")',
      studyType: 'micro_scrub'
    },
    hypercorrect_indefinite_a: {
      label: 'Over-Inserted Article',
      note: 'Avoid inserting "a / an" where the noun is plural, uncountable, or already paired with another determiner.',
      blueprint: 'One determiner slot per noun phrase: do not stack articles onto uncountable nouns.',
      studyType: 'micro_scrub'
    },
    article_form_a_an: {
      label: 'Article Form ("a" vs "an")',
      note: 'Match "a" or "an" to the opening sound (not just the spelling) of the very next word.',
      blueprint: 'Consonant sound -> "a" (a university) | Vowel sound -> "an" (an hour, an open-plan office)',
      studyType: 'micro_scrub'
    },
    countable_number_slip: {
      label: 'Singular vs Plural Countable Noun',
      note: 'Watch nouns that carry plural meaning in academic English ("my studies", "exports", "emissions", "earnings").',
      blueprint: 'Check whether the noun refers to a general category (plural -s) or one single instance.',
      studyType: 'micro_scrub'
    },
    uncountable_plural: {
      label: 'Uncountable Noun Pluralised',
      note: 'Nouns like "information", "advice", "research", "evidence", and "equipment" stay singular and never take "-s".',
      blueprint: 'Uncountable noun -> singular verb, no "-s" ("evidence suggests", not "evidences suggest")',
      studyType: 'micro_scrub'
    },
    quantifier_countability: {
      label: 'Quantifier & Countability Match',
      note: 'Match quantifiers to noun type: "many / fewer / a number of" for countables, "much / less / an amount of" for uncountables.',
      blueprint: 'Countable: fewer people, many jobs | Uncountable: less pollution, much evidence',
      studyType: 'micro_scrub'
    },
    preposition_calque: {
      label: 'Dependent Preposition Slip',
      note: 'English verbs, nouns, and adverbs lock onto specific prepositions ("stay where I was", "between 2015 and 2016", "from... to...").',
      blueprint: 'Learn the full chunk (verb + preposition) as one unit rather than translating a preposition directly.',
      studyType: 'micro_scrub'
    },
    missing_preposition: {
      label: 'Missing Required Preposition',
      note: 'Verbs like "compensate for", "explain to me", and "connected to" require their preposition to complete the structure.',
      blueprint: 'compensate FOR + [loss] | explain [something] TO [someone] | connected TO [someone]',
      studyType: 'micro_scrub'
    },
    punctuation_capitalisation: {
      label: 'Punctuation & Capitalisation Slip',
      note: 'Watch stray capital letters after commas, missing full stops, and floating spaces before punctuation marks.',
      blueprint: 'Comma + lowercase continuation | End every complete sentence cleanly with a full stop.',
      studyType: 'typo'
    },
    comma_splice_coordination: {
      label: 'Comma Splice',
      note: 'Two full independent sentences cannot be glued together with a bare comma. Join them with a conjunction ("while", "and", "yet") or split them with a full stop or semicolon.',
      blueprint: '[Clause 1], while / whereas [Clause 2]. OR [Clause 1]. [Clause 2].',
      studyType: 'long_distance'
    },
    embedded_question_inversion: {
      label: 'Indirect Question Word Order',
      note: 'Once a question sits inside a statement or polite opening ("you can see how...", "I wondered how..."), drop auxiliary "do/does/did" and use plain statement word order.',
      blueprint: '[Lead-in: see / wonder / ask] + [Wh-word] + [Subject] + [Normal Verb]',
      studyType: 'long_distance'
    },
    missing_correlative_word: {
      label: 'Incomplete Correlative Frame',
      note: 'Paired structures ("as well as", "not only ... but also", "both ... and") lose their crispness the moment one partner word drops out.',
      blueprint: 'as well AS | not only [X] but also [Y] | both [X] and [Y]',
      studyType: 'long_distance'
    },
    correlative_subject_drop: {
      label: 'Correlative Clause Subject Drop',
      note: 'After "Not only + auxiliary + subject...", keep the second half balanced with an explicit subject before the verb.',
      blueprint: 'Not only can [Subject] [Verb], but it can also [Verb].',
      studyType: 'long_distance'
    },
    parallel_comparison_syntax: {
      label: 'Parallel Comparison Structure',
      note: 'Compare like with like. Use "that of" or "those of" when comparing a measure against another group so the comparison stays exact.',
      blueprint: 'The scale of [A] is larger than THAT OF [B].',
      studyType: 'long_distance'
    },
    dangling_modifier: {
      label: 'Dangling Opening Modifier',
      note: 'The grammatical subject placed straight after an opening participle clause ("Having analysed...") must be the actual human actor who performed that action, never an inanimate object like "the report".',
      blueprint: 'Having [Past Participle]..., [Actual Actor Subject] + [Main Verb]...',
      studyType: 'long_distance'
    },
    preparatory_it_structure: {
      label: 'Missing Preparatory "It"',
      note: 'Verbs like "consider", "find", and "make" require preparatory "it" before an adjective plus a "that"-clause or infinitive ("consider it essential that..."), never a bare adjective.',
      blueprint: '[Verb: consider / find / make] + IT + [Adjective] + [that-clause / to-infinitive]',
      studyType: 'long_distance'
    },
    cleft_emphasis_frame: {
      label: 'It-Cleft Relative Pronouns ("that", not "what")',
      note: 'An It-cleft highlights a focused noun phrase with "It is [X] that...", never "It is [X] what...". Reserve "what" for the opening of a Wh-cleft ("What builds accuracy is...").',
      blueprint: 'It is [Focused Noun / Phrase] + THAT + [Verb]... (never "what")',
      studyType: 'long_distance'
    },
    negative_inversion_frame: {
      label: 'Negative Inversion Base Verb Control',
      note: 'After fronting "Not only does [Subject]...", the inverted auxiliary "does" already carries the tense and third-person "-s", so the main verb must return to its bare infinitive ("lower", never "lowers").',
      blueprint: 'Not only + [does / did / can] + [Subject] + [Base Verb], but [Subject] + also...',
      studyType: 'long_distance'
    },
    word_order_adverb: {
      label: 'Adverb Placement',
      note: 'Place frequency and manner adverbs cleanly before the main verb (or after "be") rather than splitting a verb from its direct object.',
      blueprint: '[Subject] + [Adverb] + [Verb] + [Direct Object]',
      studyType: 'long_distance'
    },
    word_order_syntax: {
      label: 'Clause Word Order',
      note: 'Keep standard English subject-verb-object order intact unless you are intentionally using a formal negative inversion.',
      blueprint: '[Subject] + [Verb] + [Object] + [Place / Time]',
      studyType: 'long_distance'
    },
    german_syntactic_calque: {
      label: 'L1 Clause-Order Transfer',
      note: 'Avoid carrying over verb-second or clause-final ordering from another language into English subordinate clauses.',
      blueprint: 'Keep English clause order steady: [Connector] + [Subject] + [Verb] + [Complement].',
      studyType: 'long_distance'
    },
    lexical_false_friend: {
      label: 'False Friend / Imprecise Word Choice',
      note: 'A lookalike word from another language often shifts the exact meaning in English. Swap in the plain, idiomatic English equivalent.',
      blueprint: 'Choose the natural English collocation rather than the closest cognate.',
      studyType: 'micro_scrub'
    },
    collocation_calque: {
      label: 'Unnatural Collocation',
      note: 'Strong C1 writing relies on natural verb-noun partnerships ("be fined", "recognised as", "make full use of") rather than literal word-by-word translations.',
      blueprint: 'Pair nouns with their standard English partner verbs.',
      studyType: 'micro_scrub'
    },
    word_class_confusion: {
      label: 'Wrong Word Form / Part of Speech',
      note: 'Check whether the slot needs a verb, noun, adjective, or adverb ("work remotely", not "from remote"; "grieved", not "griefed").',
      blueprint: 'Verb modifier -> Adverb (remotely) | Action slot -> Verb (grieved) | Object slot -> Noun (industry)',
      studyType: 'micro_scrub'
    },
    noun_for_adjective_modifier: {
      label: 'Noun Used Instead of Adjective',
      note: 'Where English expects a standard adjective before a noun, switch out the bare noun form for the proper adjective.',
      blueprint: '[Adjective] + [Head Noun]',
      studyType: 'micro_scrub'
    },
    morphological_derivation: {
      label: 'Word-Building / Suffix Slip',
      note: 'Double-check negative prefixes and noun/adjective endings so the derived word is real standard English.',
      blueprint: 'Verify prefix + root + suffix form for the exact slot in the clause.',
      studyType: 'micro_scrub'
    },
    german_lexical_transfer: {
      label: 'Direct L1 Lexical Transfer',
      note: 'Expressions that sound natural in another European language can sound awkward when translated literally into English.',
      blueprint: 'Replace direct word-for-word phrasing with crisp everyday English.',
      studyType: 'micro_scrub'
    },
    data_accuracy_slip: {
      label: 'Task 1 Data Phrasing Slip',
      note: 'In IELTS Task 1 reports, make sure comparative wording matches the exact unit (percentage, total, or change).',
      blueprint: 'Anchor every figure to its exact unit and time span.',
      studyType: 'micro_scrub'
    },
    lexical_precision_data: {
      label: 'Data Precision',
      note: 'Use exact numerical verbs and nouns ("accounted for", "rose by", "remained steady") rather than vague approximations.',
      blueprint: '[Category] + [Precise Trend Verb] + [Exact Figure]',
      studyType: 'micro_scrub'
    },
    register_redundancy: {
      label: 'Redundant Filler Word',
      note: 'Cut overlapping time markers ("is becoming ... nowadays") so the sentence lands cleanly without waffle.',
      blueprint: 'Present continuous ("is becoming") already means now: trim extra "nowadays".',
      studyType: 'micro_scrub'
    },
    missing_noun_head: {
      label: 'Missing Head Noun',
      note: 'Do not leave an adjective hanging without its noun head unless it refers to a clear plural group ("the elderly").',
      blueprint: '[Determiner] + [Adjective] + [Head Noun]',
      studyType: 'micro_scrub'
    }
  };

  /* ------------------------------------------------------------------------
     3. Deterministic Tokenizer, LCS Diff & Fault-Group Analyzer
     ------------------------------------------------------------------------ */
  function stripEdgePunct(tok) {
    return String(tok || '')
      .replace(/^[^A-Za-z0-9']+/, '')
      .replace(/[^A-Za-z0-9']+$/, '');
  }

  function tokenize(str) {
    return String(str || '').trim().split(/\s+/).filter(Boolean);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCategoriesForTags(tags) {
    const out = [];
    const list = Array.isArray(tags) ? tags : [];
    for (const catId of Object.keys(CATEGORY_TAGS)) {
      if (list.some(function (t) { return CATEGORY_TAGS[catId].includes(t); })) {
        out.push(catId);
      }
    }
    return out;
  }

  function analyzeSentenceDiff(sentence) {
    const orig = tokenize(sentence.original);
    const corr = tokenize(sentence.corrected);
    const tags = Array.isArray(sentence.micro_error_tags) ? sentence.micro_error_tags : [];
    const hasPunctTag = tags.some(function (t) {
      return /punctuation|comma_splice|apostrophe|capitalisation/.test(t);
    });
    const keyOf = function (tok) {
      return hasPunctTag ? tok : stripEdgePunct(tok);
    };

    const aKey = orig.map(keyOf);
    const bKey = corr.map(keyOf);
    const m = orig.length;
    const n = corr.length;

    const dp = Array.from({ length: m + 1 }, function () {
      return new Uint16Array(n + 1);
    });
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (aKey[i] === bKey[j]) {
          dp[i][j] = dp[i + 1][j + 1] + 1;
        } else {
          dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
        }
      }
    }

    const ops = [];
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (aKey[i] === bKey[j]) {
        ops.push({ type: 'eq', oi: i, ci: j });
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        ops.push({ type: 'del', oi: i });
        i++;
      } else {
        ops.push({ type: 'ins', ci: j, nearOi: i });
        j++;
      }
    }
    while (i < m) {
      ops.push({ type: 'del', oi: i });
      i++;
    }
    while (j < n) {
      ops.push({ type: 'ins', ci: j, nearOi: m });
      j++;
    }

    const zones = [];
    let cur = null;
    for (let k = 0; k < ops.length; k++) {
      const op = ops[k];
      if (op.type === 'eq') {
        if (cur) {
          zones.push(cur);
          cur = null;
        }
      } else {
        if (!cur) cur = { delIndices: [], insWords: [], anchorIndices: new Set() };
        if (op.type === 'del') {
          cur.delIndices.push(op.oi);
        } else {
          cur.insWords.push(corr[op.ci]);
          if (op.nearOi < m) cur.anchorIndices.add(op.nearOi);
          if (op.nearOi > 0) cur.anchorIndices.add(op.nearOi - 1);
        }
      }
    }
    if (cur) zones.push(cur);

    const faultGroups = zones
      .map(function (z) {
        const isInsertion = z.delIndices.length === 0;
        const targets = isInsertion
          ? Array.from(z.anchorIndices).sort(function (a, b) { return a - b; })
          : z.delIndices.slice();
        return {
          isInsertion: isInsertion,
          targets: targets,
          insWords: z.insWords
        };
      })
      .filter(function (g) { return g.targets.length > 0; });

    const totalDeleted = zones.reduce(function (acc, z) { return acc + z.delIndices.length; }, 0);
    const matchRatio = m > 0 ? dp[0][0] / m : 0;

    return {
      origTokens: orig,
      corrTokens: corr,
      ops: ops,
      wordCount: m,
      matchRatio: matchRatio,
      faultGroups: faultGroups,
      totalDeleted: totalDeleted
    };
  }

  function buildWordDiffHtml(origStr, corrStr) {
    const a = tokenize(origStr);
    const b = tokenize(corrStr);
    if (origStr.trim() === corrStr.trim()) {
      return escapeHtml(corrStr.trim());
    }
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, function () {
      return new Uint16Array(n + 1);
    });
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
        else dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }

    const segments = [];
    let i = 0;
    let j = 0;
    let delBuf = [];
    let insBuf = [];

    function flushBuffers() {
      if (delBuf.length) {
        segments.push('<del class="rp-del">' + escapeHtml(delBuf.join(' ')) + '</del>');
        delBuf = [];
      }
      if (insBuf.length) {
        segments.push('<ins class="rp-ins">' + escapeHtml(insBuf.join(' ')) + '</ins>');
        insBuf = [];
      }
    }

    while (i < m && j < n) {
      if (a[i] === b[j]) {
        flushBuffers();
        segments.push(escapeHtml(a[i]));
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        delBuf.push(a[i]);
        i++;
      } else {
        insBuf.push(b[j]);
        j++;
      }
    }
    while (i < m) delBuf.push(a[i++]);
    while (j < n) insBuf.push(b[j++]);
    flushBuffers();

    return segments.join(' ');
  }

  function prepareCorpusPool(rawSentences) {
    const faulty = [];
    const decoys = [];
    const byCategory = {
      all: [],
      band85_upgrades: [],
      typos_mechanics: [],
      gerund_agreement: [],
      articles_prepositions: [],
      punctuation_clauses: [],
      lexis_wordforms: []
    };

    for (let idx = 0; idx < rawSentences.length; idx++) {
      const s = rawSentences[idx];
      if (!s || typeof s.original !== 'string' || typeof s.corrected !== 'string') continue;

      const diff = analyzeSentenceDiff(s);
      if (!s.has_micro_error) {
        if (
          !s.style_only_upgrade &&
          s.original.trim() === s.corrected.trim() &&
          diff.wordCount >= 8 &&
          diff.wordCount <= 42
        ) {
          decoys.push({
            raw: s,
            id: s.id || ('CLEAN-' + idx),
            isCleanDecoy: true,
            categories: ['clean_decoy'],
            diff: diff
          });
        }
        continue;
      }

      if (
        diff.wordCount >= 7 &&
        diff.wordCount <= 45 &&
        diff.matchRatio >= 0.55 &&
        diff.faultGroups.length >= 1 &&
        diff.faultGroups.length <= 4 &&
        diff.totalDeleted <= 8
      ) {
        const cats = getCategoriesForTags(s.micro_error_tags);
        const entry = {
          raw: s,
          id: s.id || ('FAULT-' + idx),
          isCleanDecoy: false,
          categories: cats.length ? cats : ['lexis_wordforms'],
          diff: diff
        };
        faulty.push(entry);
        byCategory.all.push(entry);
        if (s.band85_curated) {
          byCategory.band85_upgrades.push(entry);
        }
        for (let c = 0; c < entry.categories.length; c++) {
          const catKey = entry.categories[c];
          if (byCategory[catKey]) byCategory[catKey].push(entry);
        }
      }
    }

    return {
      faulty: faulty,
      decoys: decoys,
      byCategory: byCategory
    };
  }

  /* ------------------------------------------------------------------------
     4. Deterministic Date-Seeded PRNG (Daily Desk Edition)
     ------------------------------------------------------------------------ */
  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function deterministicShuffle(list, rng) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function buildDailySet(pool, dateKey) {
    const rng = mulberry32(hashString('garethenglish-redpen-daily-' + dateKey));
    const crispFaulty = pool.faulty.filter(function (item) {
      return item.diff.faultGroups.length <= 2;
    });
    const sourceFaulty = crispFaulty.length >= 4 ? crispFaulty : pool.faulty;

    const pickedFaulty = [];
    const usedIds = new Set();
    const preferredCats = deterministicShuffle(
      ['typos_mechanics', 'gerund_agreement', 'articles_prepositions', 'punctuation_clauses', 'lexis_wordforms'],
      rng
    );

    for (let c = 0; c < preferredCats.length && pickedFaulty.length < 4; c++) {
      const catId = preferredCats[c];
      const candidates = sourceFaulty.filter(function (item) {
        return !usedIds.has(item.id) && item.categories.includes(catId);
      });
      if (candidates.length > 0) {
        const chosen = candidates[Math.floor(rng() * candidates.length)];
        pickedFaulty.push(chosen);
        usedIds.add(chosen.id);
      }
    }

    const remainingFaulty = deterministicShuffle(
      sourceFaulty.filter(function (item) { return !usedIds.has(item.id); }),
      rng
    );
    while (pickedFaulty.length < 4 && remainingFaulty.length > 0) {
      const nextItem = remainingFaulty.pop();
      pickedFaulty.push(nextItem);
      usedIds.add(nextItem.id);
    }

    const c1Decoys = pool.decoys.filter(function (d) { return d.raw.has_c1_macro_frame; });
    const decoySource = c1Decoys.length > 0 ? c1Decoys : pool.decoys;
    const decoy = decoySource.length > 0
      ? decoySource[Math.floor(rng() * decoySource.length)]
      : null;

    const combined = decoy ? pickedFaulty.concat([decoy]) : pickedFaulty;
    return deterministicShuffle(combined, rng);
  }

  function buildClinicSet(pool, categoryId, seenIds) {
    const bucket = pool.byCategory[categoryId] && pool.byCategory[categoryId].length
      ? pool.byCategory[categoryId]
      : pool.faulty;

    const freshFaulty = bucket.filter(function (item) { return !seenIds.has(item.id); });
    const workingFaulty = freshFaulty.length >= 4 ? freshFaulty : bucket;
    const rng = function () { return Math.random(); };
    const shuffledFaulty = deterministicShuffle(workingFaulty, rng);
    const pickedFaulty = shuffledFaulty.slice(0, 4);

    const freshDecoys = pool.decoys.filter(function (d) { return !seenIds.has(d.id); });
    const workingDecoys = freshDecoys.length > 0 ? freshDecoys : pool.decoys;
    const decoy = workingDecoys.length > 0
      ? workingDecoys[Math.floor(Math.random() * workingDecoys.length)]
      : null;

    const combined = decoy ? pickedFaulty.concat([decoy]) : pickedFaulty;
    combined.forEach(function (item) { seenIds.add(item.id); });
    return deterministicShuffle(combined, rng);
  }

  /* ------------------------------------------------------------------------
     5. Grading Engine
     ------------------------------------------------------------------------ */
  function gradeItem(item, selectedSet, markedClean) {
    const selectedIndices = Array.from(selectedSet).sort(function (a, b) { return a - b; });

    if (item.isCleanDecoy) {
      if (markedClean && selectedIndices.length === 0) {
        return {
          outcome: 'hit',
          points: 1,
          caughtGroups: 0,
          totalGroups: 0,
          falseAlarms: [],
          hitTokens: [],
          missedTokens: [],
          headline: 'Spotless Band 7.5+ sentence called clean',
          detail: 'You left a clean C1 sentence untouched instead of inventing a fault.'
        };
      }
      return {
        outcome: 'miss',
        points: 0,
        caughtGroups: 0,
        totalGroups: 0,
        falseAlarms: selectedIndices,
        hitTokens: [],
        missedTokens: [],
        headline: 'Decoy alert: this sentence was already spotless',
        detail: 'No red-pen correction was needed here. Over-editing clean sentences drains exam clock.'
      };
    }

    const groups = item.diff.faultGroups;
    const allValidTargets = new Set();
    groups.forEach(function (g) {
      g.targets.forEach(function (idx) { allValidTargets.add(idx); });
    });

    const hitTokens = [];
    const falseAlarms = [];
    selectedIndices.forEach(function (idx) {
      if (allValidTargets.has(idx)) hitTokens.push(idx);
      else falseAlarms.push(idx);
    });

    let caughtGroups = 0;
    const missedTokens = [];
    groups.forEach(function (g) {
      const caught = g.targets.some(function (idx) { return selectedSet.has(idx); });
      if (caught) {
        caughtGroups++;
      } else {
        g.targets.forEach(function (idx) { missedTokens.push(idx); });
      }
    });

    if (markedClean) {
      return {
        outcome: 'miss',
        points: 0,
        caughtGroups: 0,
        totalGroups: groups.length,
        falseAlarms: [],
        hitTokens: [],
        missedTokens: missedTokens,
        headline: 'Slipped past the red pen',
        detail: 'You called this sentence clean, but there ' +
          (groups.length === 1 ? 'was 1 real slip hiding inside it.' : 'were ' + groups.length + ' real slips hiding inside it.')
      };
    }

    if (caughtGroups === groups.length && falseAlarms.length === 0) {
      return {
        outcome: 'hit',
        points: 1,
        caughtGroups: caughtGroups,
        totalGroups: groups.length,
        falseAlarms: [],
        hitTokens: hitTokens,
        missedTokens: [],
        headline: 'Clean red-pen catch',
        detail: groups.length === 1
          ? 'Exact target spotted with zero stray marks.'
          : 'All ' + groups.length + ' slips spotted cleanly with zero stray marks.'
      };
    }

    if (caughtGroups > 0 && falseAlarms.length <= 1) {
      return {
        outcome: 'partial',
        points: 0.5,
        caughtGroups: caughtGroups,
        totalGroups: groups.length,
        falseAlarms: falseAlarms,
        hitTokens: hitTokens,
        missedTokens: missedTokens,
        headline: caughtGroups === groups.length
          ? 'Target spotted, with 1 stray mark'
          : 'Partial catch: ' + caughtGroups + ' of ' + groups.length + ' slips spotted',
        detail: falseAlarms.length > 0
          ? 'You caught the slip, though one clean word was marked alongside it.'
          : 'Good eye on the first slip; check the dashed crimson mark for the second one.'
      };
    }

    return {
      outcome: 'miss',
      points: 0,
      caughtGroups: caughtGroups,
      totalGroups: groups.length,
      falseAlarms: falseAlarms,
      hitTokens: hitTokens,
      missedTokens: missedTokens,
      headline: 'Missed the red-pen slip',
      detail: falseAlarms.length > 1
        ? 'Too many clean words were slashed (' + falseAlarms.length + ' stray marks). Look at the crimson dashed target.'
        : 'Compare the dashed crimson target against the corrected version below.'
    };
  }

  /* ------------------------------------------------------------------------
     6. Muteable Web Audio Micro-SFX (Zero External Audio Files)
     ------------------------------------------------------------------------ */
  const SFX_STORAGE_KEY = 'gm_redpen_sfx_muted';
  let audioCtx = null;
  let isMuted = false;
  try {
    isMuted = localStorage.getItem(SFX_STORAGE_KEY) === '1';
  } catch (_) {
    isMuted = false;
  }

  function ensureAudio() {
    if (isMuted) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
      } catch (_) {
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playPenSlash() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    /* Brief filtered noise burst for felt-tip / paper slash */
    const bufLen = Math.floor(ctx.sampleRate * 0.045);
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1950, now);
    filter.Q.setValueAtTime(1.6, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  function playUnmark() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.04);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  function playStampHit() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25].forEach(function (freq, idx) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.075);
      gain.gain.setValueAtTime(0.055, now + idx * 0.075);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.075);
      osc.stop(now + idx * 0.075 + 0.17);
    });
  }

  function playStampMiss() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(98, now + 0.14);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  function playPageTurn() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufLen = Math.floor(ctx.sampleRate * 0.065);
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const env = Math.sin((i / bufLen) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  function playRoundFinish() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    [440, 554.37, 659.25].forEach(function (freq, idx) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.05, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.25);
    });
  }

  /* ------------------------------------------------------------------------
     7. Invoker Commands Copy Button (Modern Web Guidance copy-button)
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
    requestAnimationFrame(function () {
      if (tip) tip.textContent = message;
    });

    copyTimers.set(button, setTimeout(function () {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (tip) tip.textContent = '';
    }, 2200));
  }

  async function runCopyCommand(button, target) {
    if (!button || !target) return;
    const text = target.matches('input, textarea')
      ? target.value
      : (target.innerText || target.textContent || '').trim();
    if (!text) return;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else if (!legacyCopy(text)) {
        throw new Error('Copy failed');
      }
      reportCopy(button, true);
      playStampHit();
    } catch (_) {
      try {
        if (legacyCopy(text)) {
          reportCopy(button, true);
          playStampHit();
          return;
        }
      } catch (_ignored) {}
      reportCopy(button, false);
    }
  }

  function initInvokerCopy() {
    if ('CommandEvent' in window) {
      document.addEventListener('command', function (event) {
        if (event.command && event.command.startsWith('--copy')) {
          runCopyCommand(event.source, event.target);
        }
      }, true);
    } else {
      document.addEventListener('click', function (event) {
        if (event.defaultPrevented) return;
        const button = event.target.closest('button[command^="--copy"]');
        if (!button) return;
        const targetId = button.getAttribute('commandfor');
        const target = targetId ? document.getElementById(targetId) : null;
        if (target) runCopyCommand(button, target);
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Application State & UI Controller
     ------------------------------------------------------------------------ */
  const ROUND_SECONDS = 120;
  const DAILY_STORAGE_KEY = 'gm_redpen_daily_v1';
  const BEST_STORAGE_KEY = 'gm_redpenchal_best_v1';
  const STUDY_DAYS_KEY = 'gm_study_days_v1';

  const state = {
    corpusLoaded: false,
    corpusSourceLabel: 'Offline Desk Sample (21 Study 07 & Band 8.5 sentences)',
    pool: prepareCorpusPool(FALLBACK_SENTENCES),
    mode: 'daily', // 'daily' | 'clinic' | 'missed'
    returnMode: 'daily',
    clinicCategory: 'all',
    clinicSeenIds: new Set(),
    todayKey: getTodayKey(),
    items: [],
    currentIndex: 0,
    selectedTokens: new Set(),
    markedClean: false,
    isGraded: false,
    results: [],
    streak: 0,
    bestStreak: 0,
    lastMissedItems: [],
    timerEnabled: true,
    timerRunning: false,
    timerPaused: false,
    secondsLeft: ROUND_SECONDS,
    timerId: null,
    timeExpired: false
  };

  function getEl(id) {
    return document.getElementById(id);
  }

  function announce(message) {
    const live = getEl('rp-live-region');
    if (!live) return;
    live.textContent = '';
    requestAnimationFrame(function () {
      live.textContent = message;
    });
  }

  function formatTime(sec) {
    const clamped = Math.max(0, Math.floor(sec));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return String(m) + ':' + String(s).padStart(2, '0');
  }

  function formatScore(val) {
    return Number.isInteger(val) ? String(val) : val.toFixed(1);
  }

  function trackSafe(name, params) {
    if (typeof window.trackFunnelEvent === 'function') {
      try {
        window.trackFunnelEvent(name, params || {});
      } catch (_) {}
    }
  }

  function getPrimaryTagInfo(item) {
    if (item.isCleanDecoy) {
      return {
        label: 'Spotless Band 7.5+ Sentence (Decoy)',
        note: 'Nothing here needs changing. Knowing when to leave a crisp C1 clause alone is half the battle under exam time pressure.',
        blueprint: item.raw.macro_frame_type
          ? 'Intact C1 Frame (' + item.raw.macro_frame_type + '): keep clean prose untouched.'
          : 'Clean Error-Free Clause: resist the urge to over-edit accurate sentences.',
        studyType: 'clean'
      };
    }
    const tags = Array.isArray(item.raw.micro_error_tags) ? item.raw.micro_error_tags : [];
    const primary = tags[0];
    if (primary && TAG_META[primary]) {
      return TAG_META[primary];
    }
    return {
      label: 'Surface Accuracy Slip',
      note: 'Compare the original phrase against the corrected version and notice how a small local tweak restores clean C1 control.',
      blueprint: 'Proofread the head verb, articles, and prepositions on a slow final pass.',
      studyType: 'micro_scrub'
    };
  }

  function getStudy07Callout(studyType) {
    if (studyType === 'typo') {
      return 'Study 07 evidence: scrubbing fast-draft typos alone lifts timed error-free sentences by +' +
        STUDY_07.timedTypoLiftPp + ' pp (' + STUDY_07.timedRawEfsrPct + '% to ' + STUDY_07.timedPostTypoEfsrPct + '%).';
    }
    if (studyType === 'long_distance') {
      return 'Study 07 evidence: core C1 clause frames stay ' + STUDY_07.coreC1AccuracyPct +
        '% intact (44/45), while long-distance subject attachment drops to ' + STUDY_07.longDistanceAccuracyPct + '% (2/7).';
    }
    if (studyType === 'clean') {
      return 'Study 07 evidence: ' + STUDY_07.coreC1AccuracyPct +
        '% of core November C1 frames hold intact on the page. Calling a clean sentence clean saves precious exam minutes.';
    }
    return 'Study 07 evidence: routine micro-habits hide inside sound C1 structures. Scrubbing them lifts overall error-free sentences from ' +
      STUDY_07.overallRawEfsrPct + '% to ' + STUDY_07.overallPostScrubEfsrPct + '% (+' + STUDY_07.overallLiftPp + ' pp).';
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

  function chunkEmojiGrid(squares, perRow) {
    const size = perRow || 10;
    const rows = [];
    for (let i = 0; i < squares.length; i += size) {
      rows.push(squares.slice(i, i + size).join(''));
    }
    return rows.join('\n');
  }

  function buildShareResultText() {
    const totalItems = state.results.length || 5;
    const totalScore = state.results.reduce(function (sum, r) { return sum + r.grade.points; }, 0);
    const scorePct = totalItems > 0 ? Math.round((totalScore / totalItems) * 100) : 0;

    let totalCaughtGroups = 0;
    let totalFaultGroups = 0;
    let totalFalseAlarms = 0;
    let cleanDecoyRight = 0;
    let cleanDecoyTotal = 0;

    const squares = state.results.map(function (r) {
      const g = r.grade;
      totalCaughtGroups += g.caughtGroups;
      totalFaultGroups += g.totalGroups;
      totalFalseAlarms += g.falseAlarms.length;
      if (r.item.isCleanDecoy) {
        cleanDecoyTotal += 1;
        if (g.outcome === 'hit') cleanDecoyRight += 1;
      }
      if (g.outcome === 'hit') return '\uD83D\uDFE9';
      if (g.outcome === 'partial') return '\uD83D\uDFE8';
      return '\uD83D\uDFE5';
    });

    const precisionDenom = totalFaultGroups + cleanDecoyTotal + totalFalseAlarms;
    const precisionNum = totalCaughtGroups + cleanDecoyRight;
    const precisionPct = precisionDenom > 0 ? Math.round((precisionNum / precisionDenom) * 100) : 0;
    const timeDisplay = !state.timerEnabled
      ? 'Untimed'
      : (state.timeExpired ? '0:00' : formatTime(state.secondsLeft));

    const modeLabel = state.mode === 'daily'
      ? 'Daily Desk Edition'
      : (state.mode === 'missed'
          ? 'Missed Clauses Debrief'
          : 'Clinic Filter: ' + (CLINIC_CATEGORIES.find(function (c) { return c.id === state.clinicCategory; }) || { label: 'All Faults' }).label);

    const lines = [
      'The 2-Minute Red-Pen Challenge | ' + modeLabel + ' (' + state.todayKey + ')',
      chunkEmojiGrid(squares, 10),
      'Score: ' + formatScore(totalScore) + '/' + totalItems + ' (' + scorePct + '%) | Precision: ' + precisionPct + '% | Best Streak: ' + state.bestStreak + ' | Clock: ' + timeDisplay,
      'https://garethenglish.com/red-pen-challenge.html'
    ];
    return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
  }

  const shareTimers = new WeakMap();
  async function copyShareResult(buttonEl, statusEl) {
    if (state.results.length === 0) return;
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
      playStampHit();
      announce('Result copied!');
    } else {
      announce('Could not copy result automatically.');
    }

    if (buttonEl) {
      shareTimers.set(buttonEl, setTimeout(function () {
        buttonEl.classList.remove('is-copied');
        if (statusEl && ok) statusEl.textContent = '';
      }, 2400));
    }
  }

  function recordPersonalBest(totalScore, totalItems, scorePct, bestStreak) {
    const prev = loadPersonalBest();
    const isMasteredNow = scorePct >= 85;
    let isNewBest = false;

    if (!prev) {
      isNewBest = totalScore > 0;
    } else if (
      scorePct > (prev.bestAccuracy || 0) ||
      (scorePct === (prev.bestAccuracy || 0) && totalScore > (prev.bestScore || 0)) ||
      bestStreak > (prev.bestStreak || 0)
    ) {
      isNewBest = totalScore > 0;
    }

    const beatScore = !prev || scorePct > (prev.bestAccuracy || 0) || (scorePct === (prev.bestAccuracy || 0) && totalScore >= (prev.bestScore || 0));
    const nextRec = {
      bestScore: beatScore ? totalScore : (prev ? prev.bestScore : totalScore),
      bestMax: beatScore ? totalItems : (prev ? prev.bestMax : totalItems),
      bestAccuracy: Math.max(scorePct, prev ? (prev.bestAccuracy || 0) : 0),
      bestStreak: Math.max(bestStreak, prev ? (prev.bestStreak || 0) : 0),
      mastered: Boolean(isMasteredNow || (prev && prev.mastered)),
      roundsCompleted: (prev ? (prev.roundsCompleted || 0) : 0) + 1,
      updatedAt: state.todayKey
    };
    savePersonalBest(nextRec);
    renderPersonalBestPill();
    return { record: nextRec, isNewBest: isNewBest, isMasteredNow: isMasteredNow };
  }

  function renderPersonalBestPill() {
    const pill = getEl('rp-best-pill');
    if (!pill) return;
    const rec = loadPersonalBest();
    if (!rec) {
      pill.classList.remove('is-mastered');
      pill.textContent = 'Best: None yet';
      pill.removeAttribute('title');
      return;
    }
    pill.classList.toggle('is-mastered', Boolean(rec.mastered));
    pill.textContent = 'Best: ' + rec.bestAccuracy + '% | S' + (rec.bestStreak || 0) + (rec.mastered ? ' \u2605' : '');
    pill.title = 'Personal Best: ' + rec.bestAccuracy + '% (' + formatScore(rec.bestScore) + '/' + rec.bestMax + '), Best Streak ' + (rec.bestStreak || 0) + (rec.mastered ? ' - Press Standard Mastered' : '');
  }

  function buildStudyNotesText() {
    const count = state.results.length;
    const totalScore = state.results.reduce(function (sum, r) { return sum + r.grade.points; }, 0);
    const scorePct = count > 0 ? Math.round((totalScore / count) * 100) : 0;
    const rec = loadPersonalBest();

    const editionLabel = state.mode === 'daily'
      ? 'Daily Desk Edition (' + state.todayKey + ')'
      : (state.mode === 'missed'
          ? 'Missed Clauses Debrief Loop (' + count + ' clauses)'
          : 'Clinic Filter: ' + (CLINIC_CATEGORIES.find(function (c) { return c.id === state.clinicCategory; }) || { label: 'All Faults' }).label);

    const missed = state.results.filter(function (r) { return r.grade.outcome !== 'hit'; });
    const lines = [
      'GARETHENGLISH.COM | 2-MINUTE RED-PEN CHALLENGE: STUDY NOTES',
      'Date: ' + state.todayKey + ' | Mode: ' + editionLabel,
      'Session Score: ' + formatScore(totalScore) + ' / ' + count + ' (' + scorePct + '%) | Best Streak: ' + state.bestStreak,
      rec
        ? 'Personal Best: ' + rec.bestAccuracy + '% (' + formatScore(rec.bestScore) + '/' + rec.bestMax + ') | Best Streak: ' + (rec.bestStreak || 0) + (rec.mastered ? ' | Press Standard Mastered' : '')
        : 'Personal Best: First recorded session',
      ''
    ];

    lines.push('MISSED / TRICKY CLAUSES TO REVIEW (' + missed.length + '):');
    if (missed.length === 0) {
      lines.push('None. Clean red-pen sweep across every graded sentence.');
    } else {
      missed.forEach(function (r, idx) {
        const tagInfo = getPrimaryTagInfo(r.item);
        const statusWord = r.grade.outcome === 'partial' ? 'Partial catch' : 'Missed';
        lines.push((idx + 1) + '. ' + r.item.id + ' [' + (r.item.raw.l1_family || 'Corpus') + ' L1 | ' + (r.item.raw.genre || 'Script') + '] (' + statusWord + ')');
        lines.push('   Original: ' + r.item.raw.original);
        lines.push('   Target Model: ' + r.item.raw.corrected);
        lines.push('   Pattern: ' + tagInfo.label);
        lines.push('   Rule Blueprint: ' + tagInfo.blueprint);
        lines.push('   Desk Note: ' + tagInfo.note);
      });
    }

    lines.push('');
    lines.push('ALL TARGET MODELS FROM THIS SESSION (' + count + '):');
    state.results.forEach(function (r, idx) {
      const tagInfo = getPrimaryTagInfo(r.item);
      lines.push((idx + 1) + '. [' + r.item.id + ' | ' + tagInfo.label + '] ' + r.item.raw.corrected);
      lines.push('   Blueprint: ' + tagInfo.blueprint);
    });

    lines.push('');
    lines.push('Practice desk: https://garethenglish.com/red-pen-challenge.html');
    return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
  }

  function updateMidNotesBar() {
    const bar = getEl('rp-mid-notes-bar');
    const lbl = getEl('rp-mid-notes-label');
    const pre = getEl('rp-study-notes-pre');
    const count = state.results.length;
    if (bar) bar.hidden = count === 0;
    if (lbl) lbl.textContent = 'Study notes ready (' + count + (count === 1 ? ' clause graded)' : ' clauses graded)');
    if (pre && count > 0) pre.textContent = buildStudyNotesText();
  }

  const notesTimers = new WeakMap();
  async function copyStudyNotes(buttonEl, statusEl) {
    if (state.results.length === 0) return;
    const text = buildStudyNotesText();
    const pre = getEl('rp-study-notes-pre');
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
      playStampHit();
      announce('Red-pen study notes copied to clipboard.');
    } else {
      const details = getEl('rp-notes-details');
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

  function loadDailyRecord() {
    try {
      const raw = localStorage.getItem(DAILY_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.date === state.todayKey ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function saveDailyRecord(record) {
    try {
      localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(record));
    } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     9. Timer Control
     ------------------------------------------------------------------------ */
  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    state.timerRunning = false;
  }

  function startTimerIfNeeded() {
    if (!state.timerEnabled || state.timerRunning || state.timerPaused || state.timeExpired) return;
    if (state.results.length >= state.items.length) return;
    state.timerRunning = true;
    state.timerId = setInterval(function () {
      if (state.timerPaused) return;
      state.secondsLeft -= 1;
      renderTimerUi();
      if (state.secondsLeft === 30) {
        announce('30 seconds remaining on the 2-minute desk clock.');
      }
      if (state.secondsLeft <= 0) {
        state.secondsLeft = 0;
        state.timeExpired = true;
        stopTimer();
        renderTimerUi();
        handleTimeExpired();
      }
    }, 1000);
    renderTimerUi();
  }

  function togglePauseTimer() {
    if (!state.timerEnabled || state.timeExpired) return;
    if (!state.timerRunning && state.secondsLeft === ROUND_SECONDS) {
      startTimerIfNeeded();
      announce('2-minute clock started.');
      return;
    }
    state.timerPaused = !state.timerPaused;
    renderTimerUi();
    announce(state.timerPaused ? 'Clock paused.' : 'Clock resumed.');
  }

  function handleTimeExpired() {
    playStampMiss();
    announce('Time is up. Showing your Belfast-desk verdict.');
    /* Auto-grade remaining ungraded items as uncompleted if not already graded */
    if (!state.isGraded && state.currentIndex < state.items.length) {
      const hasInput = state.selectedTokens.size > 0 || state.markedClean;
      const item = state.items[state.currentIndex];
      const graded = hasInput
        ? gradeItem(item, state.selectedTokens, state.markedClean)
        : {
            outcome: 'miss',
            points: 0,
            caughtGroups: 0,
            totalGroups: item.isCleanDecoy ? 0 : item.diff.faultGroups.length,
            falseAlarms: [],
            hitTokens: [],
            missedTokens: item.isCleanDecoy ? [] : item.diff.faultGroups.reduce(function (a, g) { return a.concat(g.targets); }, []),
            headline: 'Clock ran out before checking',
            detail: 'Review the corrected sentence in the verdict ledger below.'
          };
      state.results.push({ item: item, grade: graded });
    }
    while (state.results.length < state.items.length) {
      const rem = state.items[state.results.length];
      state.results.push({
        item: rem,
        grade: {
          outcome: 'miss',
          points: 0,
          caughtGroups: 0,
          totalGroups: rem.isCleanDecoy ? 0 : rem.diff.faultGroups.length,
          falseAlarms: [],
          hitTokens: [],
          missedTokens: [],
          headline: 'Not reached before 2:00 expired',
          detail: 'Ran out of time on the sprint clock.'
        }
      });
    }
    showVerdictCard();
  }

  function renderTimerUi() {
    const pill = getEl('rp-timer-pill');
    const display = getEl('rp-timer-display');
    const pauseBtn = getEl('rp-pause-btn');
    const clockToggleBtn = getEl('rp-clock-toggle-btn');

    if (display) {
      display.textContent = state.timerEnabled ? formatTime(state.secondsLeft) : 'Untimed';
    }
    if (pill) {
      pill.classList.toggle('is-warning', state.timerEnabled && state.secondsLeft <= 30 && !state.timerPaused);
      pill.classList.toggle('is-paused', state.timerEnabled && state.timerPaused);
    }
    if (pauseBtn) {
      pauseBtn.hidden = !state.timerEnabled || state.timeExpired;
      if (!state.timerRunning && state.secondsLeft === ROUND_SECONDS) {
        pauseBtn.textContent = 'Start Clock [4]';
      } else {
        pauseBtn.textContent = state.timerPaused ? 'Resume Clock [4]' : 'Pause Clock [4]';
      }
    }
    if (clockToggleBtn) {
      clockToggleBtn.hidden = state.mode === 'daily';
      clockToggleBtn.setAttribute('aria-pressed', state.timerEnabled ? 'true' : 'false');
      clockToggleBtn.textContent = state.timerEnabled ? '2:00 Timer: On' : '2:00 Timer: Off';
    }
  }

  /* ------------------------------------------------------------------------
     10. Round Lifecycle & Rendering
     ------------------------------------------------------------------------ */
  function startNewRound(mode, categoryId) {
    stopTimer();
    state.mode = mode || state.mode;
    if (state.mode === 'daily' || state.mode === 'clinic') {
      state.returnMode = state.mode;
    }
    if (categoryId) state.clinicCategory = categoryId;
    state.currentIndex = 0;
    state.selectedTokens = new Set();
    state.markedClean = false;
    state.isGraded = false;
    state.results = [];
    state.streak = 0;
    state.bestStreak = 0;
    state.timeExpired = false;
    state.timerPaused = false;
    state.secondsLeft = ROUND_SECONDS;

    if (state.mode === 'daily') {
      state.timerEnabled = true;
      state.items = buildDailySet(state.pool, state.todayKey);
    } else {
      state.items = buildClinicSet(state.pool, state.clinicCategory, state.clinicSeenIds);
    }

    const arena = getEl('rp-arena-section');
    const verdict = getEl('rp-verdict-section');
    if (arena) arena.hidden = false;
    if (verdict) verdict.hidden = true;

    renderModeControls();
    renderFilterBar();
    renderDailyStamp();
    renderPersonalBestPill();
    renderTimerUi();
    updateMidNotesBar();
    renderCurrentSentence();

    trackSafe('redpen_round_start', {
      mode: state.mode,
      category: state.mode === 'daily' ? 'daily' : state.clinicCategory
    });
  }

  function startMissedReplayRound(missedItems) {
    if (!Array.isArray(missedItems) || missedItems.length === 0) return;
    stopTimer();
    if (state.mode === 'daily' || state.mode === 'clinic') {
      state.returnMode = state.mode;
    }
    state.mode = 'missed';
    state.items = missedItems.slice();
    state.currentIndex = 0;
    state.selectedTokens = new Set();
    state.markedClean = false;
    state.isGraded = false;
    state.results = [];
    state.streak = 0;
    state.bestStreak = 0;
    state.timeExpired = false;
    state.timerPaused = false;
    state.timerEnabled = false;
    state.secondsLeft = ROUND_SECONDS;

    const arena = getEl('rp-arena-section');
    const verdict = getEl('rp-verdict-section');
    if (arena) arena.hidden = false;
    if (verdict) verdict.hidden = true;

    renderModeControls();
    renderFilterBar();
    renderDailyStamp();
    renderPersonalBestPill();
    renderTimerUi();
    updateMidNotesBar();
    renderCurrentSentence();

    if (arena) {
      arena.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    announce('Started Missed Clauses debrief loop with ' + state.items.length + ' ' + (state.items.length === 1 ? 'sentence.' : 'sentences.'));
  }

  function renderModeControls() {
    const dailyBtn = getEl('rp-mode-daily');
    const clinicBtn = getEl('rp-mode-clinic');
    const filterBar = getEl('rp-filter-bar');
    const dailyDateEl = getEl('rp-daily-date');
    const missedBanner = getEl('rp-missed-banner');
    const missedBannerText = getEl('rp-missed-banner-text');

    if (dailyBtn) dailyBtn.setAttribute('aria-pressed', state.mode === 'daily' ? 'true' : 'false');
    if (clinicBtn) clinicBtn.setAttribute('aria-pressed', state.mode === 'clinic' ? 'true' : 'false');
    if (filterBar) filterBar.hidden = state.mode !== 'clinic';
    if (dailyDateEl) dailyDateEl.textContent = state.todayKey;
    if (missedBanner) {
      missedBanner.hidden = state.mode !== 'missed';
      if (state.mode === 'missed' && missedBannerText) {
        missedBannerText.textContent = 'Debrief Loop: Replaying ' + state.items.length + ' missed ' + (state.items.length === 1 ? 'clause' : 'clauses') + ' untimed until every slip is clean.';
      }
    }

    const corpusPill = getEl('rp-corpus-pill-text');
    if (corpusPill) {
      corpusPill.textContent = state.corpusSourceLabel;
    }
  }

  function renderDailyStamp() {
    const stamp = getEl('rp-daily-stamp');
    if (!stamp) return;
    const saved = loadDailyRecord();
    if (state.mode === 'daily' && saved) {
      stamp.hidden = false;
      stamp.innerHTML =
        '<span><strong>Today (' + escapeHtml(saved.date) + ') completed:</strong> ' +
        escapeHtml(saved.scoreDisplay) + ' / 5 &middot; ' + escapeHtml(saved.tiles) +
        ' &middot; ' + escapeHtml(saved.timeLeft) + ' left.</span>' +
        '<button type="button" class="rp-mini-btn" id="rp-switch-clinic-quick">Switch to Endless Clinic Mode &rarr;</button>';
      const quickBtn = getEl('rp-switch-clinic-quick');
      if (quickBtn) {
        quickBtn.addEventListener('click', function () {
          startNewRound('clinic', 'all');
        });
      }
    } else {
      stamp.hidden = true;
    }
  }

  function renderFilterBar() {
    const container = getEl('rp-filter-chips');
    if (!container) return;

    container.innerHTML = CLINIC_CATEGORIES.map(function (cat) {
      const count = state.pool.byCategory[cat.id] ? state.pool.byCategory[cat.id].length : 0;
      const pressed = state.clinicCategory === cat.id ? 'true' : 'false';
      return '<button type="button" class="rp-filter-chip" data-filter-cat="' + cat.id + '" aria-pressed="' + pressed + '">' +
        '<span>' + escapeHtml(cat.label) + '</span>' +
        '<span class="rp-filter-count">(' + count + ')</span>' +
        '</button>';
    }).join('');
  }

  function renderPips() {
    const strip = getEl('rp-pip-strip');
    if (strip) {
      strip.innerHTML = state.items.map(function (_, idx) {
        let cls = 'rp-pip';
        if (idx < state.results.length) {
          cls += ' is-' + state.results[idx].grade.outcome;
        } else if (idx === state.currentIndex) {
          cls += ' is-active';
        }
        return '<span class="' + cls + '" aria-hidden="true"></span>';
      }).join('');
    }

    const progressFill = getEl('rp-progress-fill');
    if (progressFill) {
      const total = state.items.length || 1;
      const pct = Math.round((state.results.length / total) * 100);
      progressFill.style.width = pct + '%';
    }

    const streakBadge = getEl('rp-streak-badge');
    if (streakBadge) {
      streakBadge.textContent = state.streak >= 2 ? ('Streak: ' + state.streak + ' clean') : ('Streak: ' + state.streak);
      streakBadge.classList.toggle('is-hot', state.streak >= 2);
    }

    const liveScore = getEl('rp-live-score-pill');
    if (liveScore) {
      const pts = state.results.reduce(function (s, r) { return s + r.grade.points; }, 0);
      liveScore.textContent = 'Score: ' + formatScore(pts) + ' / ' + state.items.length;
    }
  }

  function renderCurrentSentence() {
    const item = state.items[state.currentIndex];
    if (!item) return;

    const stepCounter = getEl('rp-step-counter');
    if (stepCounter) {
      stepCounter.textContent = 'Sentence ' + (state.currentIndex + 1) + ' of ' + state.items.length;
    }
    renderPips();

    /* Anonymised corpus provenance pills (never reveals whether sentence is clean or faulty) */
    const metaPills = getEl('rp-meta-pills');
    if (metaPills) {
      const pills = [];
      pills.push('<span class="rp-meta-pill">' + escapeHtml(item.id) + '</span>');
      if (item.raw.l1_family) {
        pills.push('<span class="rp-meta-pill">' + escapeHtml(item.raw.l1_family) + ' L1</span>');
      }
      if (item.raw.genre) {
        pills.push('<span class="rp-meta-pill">' + escapeHtml(item.raw.genre) + '</span>');
      }
      if (item.raw.is_timed) {
        pills.push('<span class="rp-meta-pill is-timed">Timed Draft</span>');
      }
      if (item.raw.has_c1_macro_frame && item.raw.macro_frame_type) {
        pills.push('<span class="rp-meta-pill is-c1">C1 Frame: ' + escapeHtml(item.raw.macro_frame_type) + '</span>');
      }
      metaPills.innerHTML = pills.join('');
    }

    const manuscript = getEl('rp-manuscript');
    if (manuscript) {
      manuscript.classList.toggle('is-marked-clean', state.markedClean);
    }

    const arena = getEl('rp-token-arena');
    if (arena) {
      arena.innerHTML = item.diff.origTokens.map(function (tok, idx) {
        const isSlashed = state.selectedTokens.has(idx);
        return '<button type="button" class="rp-token' + (isSlashed ? ' is-slashed' : '') +
          '" data-token-idx="' + idx + '" aria-pressed="' + (isSlashed ? 'true' : 'false') + '">' +
          escapeHtml(tok) +
          '</button>';
      }).join('');
    }

    const feedback = getEl('rp-feedback-panel');
    if (feedback) {
      feedback.hidden = true;
      feedback.innerHTML = '';
    }

    const alertEl = getEl('rp-inline-alert');
    if (alertEl) {
      alertEl.hidden = true;
      alertEl.textContent = '';
    }

    updateActionBarState();
  }

  function updateActionBarState() {
    const cleanBtn = getEl('rp-clean-btn');
    const clearBtn = getEl('rp-clear-btn');
    const checkBtn = getEl('rp-check-btn');
    const nextBtn = getEl('rp-next-btn');
    const counter = getEl('rp-mark-counter');
    const manuscript = getEl('rp-manuscript');

    if (manuscript) {
      manuscript.classList.toggle('is-marked-clean', state.markedClean);
    }
    if (cleanBtn) {
      cleanBtn.setAttribute('aria-pressed', state.markedClean ? 'true' : 'false');
      cleanBtn.hidden = state.isGraded;
    }
    if (clearBtn) {
      clearBtn.hidden = state.isGraded;
    }
    if (checkBtn) {
      checkBtn.hidden = state.isGraded;
      const ready = state.selectedTokens.size > 0 || state.markedClean;
      checkBtn.setAttribute('aria-disabled', ready ? 'false' : 'true');
    }
    if (nextBtn) {
      nextBtn.hidden = !state.isGraded;
      const isLast = state.currentIndex >= state.items.length - 1;
      nextBtn.textContent = isLast ? 'See Belfast-Desk Verdict (Enter) \u2192' : 'Next Sentence (Enter) \u2192';
    }
    if (counter) {
      if (state.markedClean) {
        counter.textContent = 'Marked: Clean (No Slip)';
        counter.classList.add('is-clean');
      } else {
        const count = state.selectedTokens.size;
        counter.textContent = count === 1 ? '1 word slashed' : count + ' words slashed';
        counter.classList.remove('is-clean');
      }
    }
  }

  function toggleToken(idx) {
    if (state.isGraded || state.timeExpired) return;
    startTimerIfNeeded();

    if (state.markedClean) {
      state.markedClean = false;
    }

    const btn = document.querySelector('.rp-token[data-token-idx="' + idx + '"]');
    if (state.selectedTokens.has(idx)) {
      state.selectedTokens.delete(idx);
      if (btn) {
        btn.classList.remove('is-slashed');
        btn.setAttribute('aria-pressed', 'false');
      }
      playUnmark();
    } else {
      state.selectedTokens.add(idx);
      if (btn) {
        btn.classList.add('is-slashed');
        btn.setAttribute('aria-pressed', 'true');
      }
      playPenSlash();
    }

    const alertEl = getEl('rp-inline-alert');
    if (alertEl) alertEl.hidden = true;
    updateActionBarState();
  }

  function toggleCleanSentence() {
    if (state.isGraded || state.timeExpired) return;
    startTimerIfNeeded();

    state.markedClean = !state.markedClean;
    if (state.markedClean) {
      state.selectedTokens.clear();
      document.querySelectorAll('.rp-token').forEach(function (btn) {
        btn.classList.remove('is-slashed');
        btn.setAttribute('aria-pressed', 'false');
      });
      playStampHit();
    } else {
      playUnmark();
    }

    const alertEl = getEl('rp-inline-alert');
    if (alertEl) alertEl.hidden = true;
    updateActionBarState();
  }

  function clearMarks() {
    if (state.isGraded) return;
    state.selectedTokens.clear();
    state.markedClean = false;
    document.querySelectorAll('.rp-token').forEach(function (btn) {
      btn.classList.remove('is-slashed');
      btn.setAttribute('aria-pressed', 'false');
    });
    playUnmark();
    updateActionBarState();
  }

  function submitRedPenCheck() {
    if (state.isGraded || state.timeExpired) return;
    if (state.selectedTokens.size === 0 && !state.markedClean) {
      const alertEl = getEl('rp-inline-alert');
      if (alertEl) {
        alertEl.textContent = 'Slash at least one word with your red pen, or toggle "Sentence Is Clean (No Slip)" first.';
        alertEl.hidden = false;
      }
      announce('Slash a word or mark the sentence clean before checking.');
      return;
    }

    startTimerIfNeeded();
    const item = state.items[state.currentIndex];
    const grade = gradeItem(item, state.selectedTokens, state.markedClean);

    state.isGraded = true;
    state.results.push({ item: item, grade: grade });
    if (grade.outcome === 'hit') {
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    } else {
      state.streak = 0;
    }

    if (grade.outcome === 'hit') playStampHit();
    else if (grade.outcome === 'partial') playUnmark();
    else playStampMiss();

    /* Style graded tokens in place */
    const hitSet = new Set(grade.hitTokens);
    const missSet = new Set(grade.missedTokens);
    const falseSet = new Set(grade.falseAlarms);

    document.querySelectorAll('.rp-token').forEach(function (btn) {
      const idx = Number(btn.getAttribute('data-token-idx'));
      btn.disabled = true;
      btn.classList.add('is-graded');
      if (hitSet.has(idx)) {
        btn.classList.add('is-graded-hit');
        btn.insertAdjacentHTML('beforeend', '<span class="rp-token-badge is-hit" aria-hidden="true">\u2713</span>');
      } else if (missSet.has(idx)) {
        btn.classList.add('is-graded-missed');
        btn.insertAdjacentHTML('beforeend', '<span class="rp-token-badge is-missed" aria-hidden="true">!</span>');
      } else if (falseSet.has(idx)) {
        btn.classList.add('is-graded-false');
        btn.insertAdjacentHTML('beforeend', '<span class="rp-token-badge is-false" aria-hidden="true">\u00D7</span>');
      }
    });

    renderPips();
    renderFeedbackPanel(item, grade);
    updateActionBarState();
    updateMidNotesBar();

    announce(grade.headline + '. ' + grade.detail);
  }

  function renderFeedbackPanel(item, grade) {
    const panel = getEl('rp-feedback-panel');
    if (!panel) return;

    const tagInfo = getPrimaryTagInfo(item);
    const studyNote = getStudy07Callout(tagInfo.studyType);
    const diffHtml = buildWordDiffHtml(item.raw.original, item.raw.corrected);
    const ptsLabel = grade.points === 1 ? '+1.0 pt' : (grade.points === 0.5 ? '+0.5 pt' : '0 pts');

    const tagBadges = item.isCleanDecoy
      ? '<span class="rp-pattern-tag">Spotless C1 Decoy</span>'
      : (item.raw.micro_error_tags || []).map(function (t) {
          const meta = TAG_META[t];
          return '<span class="rp-pattern-tag">' + escapeHtml(meta ? meta.label : t) + '</span>';
        }).join('');

    panel.innerHTML =
      '<div class="rp-verdict-banner is-' + grade.outcome + '">' +
        '<div>' +
          '<h3 class="rp-verdict-banner-title">' + escapeHtml(grade.headline) + '</h3>' +
          '<p class="rp-verdict-banner-sub">' + escapeHtml(grade.detail) + '</p>' +
        '</div>' +
        '<span class="rp-points-pill">' + ptsLabel + '</span>' +
      '</div>' +

      '<div class="rp-correction-box">' +
        '<span class="rp-box-kicker">' + (item.isCleanDecoy ? 'Verified Clean Sentence (No Edit Needed)' : 'Belfast-Desk Red-Pen Markup') + '</span>' +
        '<p class="rp-diff-line">' + diffHtml + '</p>' +
      '</div>' +

      '<div class="rp-insight-grid">' +
        '<div class="rp-insight-card">' +
          '<span class="rp-box-kicker">Corpus Pattern &amp; Provenance</span>' +
          '<p style="margin:6px 0 4px;"><strong>' + escapeHtml(item.raw.writer_label || (item.raw.l1_family + ' L1')) + '</strong> &middot; ' + escapeHtml(item.raw.genre || 'Learner Script') + ' (' + escapeHtml(item.id) + ')</p>' +
          '<div class="rp-tag-list">' + tagBadges + '</div>' +
        '</div>' +
        '<div class="rp-insight-card">' +
          '<span class="rp-box-kicker">Why This Matters (Study 07)</span>' +
          '<p style="margin:6px 0 0;">' + escapeHtml(studyNote) + '</p>' +
          '<a class="rp-study-link" href="why-c1-writers-lose-easy-marks.html">Read the full Study 07 data &rarr;</a>' +
        '</div>' +
      '</div>' +

      '<details class="rp-details">' +
        '<summary>' +
          '<span>\uD83D\uDC41\uFE0F Reveal Cambridge Rule Blueprint &amp; Desk Note</span>' +
          '<svg class="rp-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 7.5L10 12.5L15 7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</summary>' +
        '<div class="rp-details-body">' +
          '<p style="margin:0;">' + escapeHtml(tagInfo.note) + '</p>' +
          '<code class="rp-blueprint-code">' + escapeHtml(tagInfo.blueprint) + '</code>' +
        '</div>' +
      '</details>';

    panel.hidden = false;
  }

  function advanceSentence() {
    if (state.currentIndex < state.items.length - 1) {
      state.currentIndex += 1;
      state.selectedTokens = new Set();
      state.markedClean = false;
      state.isGraded = false;
      playPageTurn();
      renderCurrentSentence();
      const firstToken = document.querySelector('.rp-token');
      if (firstToken) firstToken.focus();
    } else {
      stopTimer();
      playRoundFinish();
      showVerdictCard();
    }
  }

  /* ------------------------------------------------------------------------
     11. End-of-Round Belfast-Desk Verdict Card
     ------------------------------------------------------------------------ */
  function showVerdictCard() {
    const arena = getEl('rp-arena-section');
    const verdict = getEl('rp-verdict-section');
    if (arena) arena.hidden = true;
    if (verdict) verdict.hidden = false;

    const totalScore = state.results.reduce(function (sum, r) { return sum + r.grade.points; }, 0);
    const totalItems = state.results.length || 5;

    let totalCaughtGroups = 0;
    let totalFaultGroups = 0;
    let totalFalseAlarms = 0;
    let cleanDecoyRight = 0;
    let cleanDecoyTotal = 0;

    const catStats = {};
    function bumpCat(catKey, label, earned, max) {
      if (!catStats[catKey]) catStats[catKey] = { label: label, earned: 0, max: 0 };
      catStats[catKey].earned += earned;
      catStats[catKey].max += max;
    }

    const catLabels = {
      band85_upgrades: 'Band 6.5 -> 8.5 Frames',
      typos_mechanics: 'Typos & Mechanics',
      gerund_agreement: 'Gerund & Agreement',
      articles_prepositions: 'Articles & Prepositions',
      punctuation_clauses: 'Punctuation & Clauses',
      lexis_wordforms: 'Word Forms & Collocations',
      clean_decoy: 'Clean Band 7.5+ Decoys'
    };

    const tilesEmoji = [];
    const tilesHtml = [];

    state.results.forEach(function (r, idx) {
      const g = r.grade;
      totalCaughtGroups += g.caughtGroups;
      totalFaultGroups += g.totalGroups;
      totalFalseAlarms += g.falseAlarms.length;

      if (r.item.isCleanDecoy) {
        cleanDecoyTotal += 1;
        if (g.outcome === 'hit') cleanDecoyRight += 1;
        bumpCat('clean_decoy', catLabels.clean_decoy, g.points, 1);
      } else {
        const primaryCat = r.item.categories[0] || 'lexis_wordforms';
        bumpCat(primaryCat, catLabels[primaryCat] || primaryCat, g.points, 1);
      }

      if (g.outcome === 'hit') {
        tilesEmoji.push('\uD83D\uDFE9');
        tilesHtml.push('<span class="rp-tile is-hit" title="Sentence ' + (idx + 1) + ': Clean Catch">\u2713</span>');
      } else if (g.outcome === 'partial') {
        tilesEmoji.push('\uD83D\uDFE8');
        tilesHtml.push('<span class="rp-tile is-partial" title="Sentence ' + (idx + 1) + ': Partial Catch">\u00BD</span>');
      } else {
        tilesEmoji.push('\uD83D\uDFE5');
        tilesHtml.push('<span class="rp-tile is-miss" title="Sentence ' + (idx + 1) + ': Missed">\u00D7</span>');
      }
    });

    const precisionDenom = totalFaultGroups + cleanDecoyTotal + totalFalseAlarms;
    const precisionNum = totalCaughtGroups + cleanDecoyRight;
    const precisionPct = precisionDenom > 0 ? Math.round((precisionNum / precisionDenom) * 100) : 0;

    const timeDisplay = !state.timerEnabled
      ? 'Untimed'
      : (state.timeExpired ? '0:00 (Time Up)' : formatTime(state.secondsLeft));

    /* Find weakest pattern for Gareth's honest Belfast-desk note */
    const catList = Object.keys(catStats).map(function (k) {
      const s = catStats[k];
      return { key: k, label: s.label, earned: s.earned, max: s.max, pct: s.max > 0 ? Math.round((s.earned / s.max) * 100) : 0 };
    });
    const weakest = catList.slice().sort(function (a, b) { return a.pct - b.pct; })[0];

    let deskTitle = 'Sharp Belfast-Desk Eye';
    let deskSummary = 'You caught the quiet band-killers without inventing faults on clean prose. In Study 07, keeping a steady final two-minute edit pass lifted timed error-free sentences by +16.2 pp on typos alone.';
    if (totalScore < 2.5) {
      deskTitle = 'Keep the Red Pen Moving Slowly';
      deskSummary = 'Strong writers often read for meaning and skim right past ' +
        (weakest ? weakest.label.toLowerCase() : 'surface habits') +
        '. On your next round, read the sentence backwards for spelling first, then check head-verb agreement.';
    } else if (totalScore < 4.5) {
      deskTitle = 'Solid Eye, One Pattern Still Slipping';
      deskSummary = weakest && weakest.pct < 100
        ? 'Your instincts are close, but ' + weakest.label + ' (' + formatScore(weakest.earned) + '/' + weakest.max + ') caught you out in this set. Filter Clinic Mode to that habit for five quick rounds.'
        : 'Clean work under clock pressure. Try Clinic Filter Mode next to drill long-distance gerund subjects and dependent prepositions.';
    }

    /* Populate Verdict DOM */
    const editionLabel = state.mode === 'daily'
      ? 'Daily Desk Edition (' + state.todayKey + ')'
      : (state.mode === 'missed'
          ? 'Missed Clauses Debrief Loop (' + totalItems + ' ' + (totalItems === 1 ? 'clause' : 'clauses') + ')'
          : 'Clinic Filter: ' + (CLINIC_CATEGORIES.find(function (c) { return c.id === state.clinicCategory; }) || { label: 'All Faults' }).label);

    state.lastMissedItems = state.results
      .filter(function (r) { return r.grade.outcome !== 'hit'; })
      .map(function (r) { return r.item; });

    const replayMissedBtn = getEl('rp-replay-missed-btn');
    if (replayMissedBtn) {
      const mCount = state.lastMissedItems.length;
      replayMissedBtn.hidden = mCount === 0;
      if (mCount > 0) {
        replayMissedBtn.textContent = 'Replay Missed Clauses (' + mCount + ')';
      }
    }

    const kickerEl = getEl('rp-verdict-kicker');
    const titleEl = getEl('rp-verdict-title');
    const summaryEl = getEl('rp-verdict-summary');
    const tileRow = getEl('rp-verdict-tiles');
    const scoreVal = getEl('rp-kpi-score');
    const precisionVal = getEl('rp-kpi-precision');
    const timeVal = getEl('rp-kpi-time');
    const breakdownEl = getEl('rp-breakdown-list');
    const ledgerEl = getEl('rp-ledger-list');
    const copyTarget = getEl('verdict-copy-text');

    if (kickerEl) kickerEl.textContent = 'Belfast-Desk Verdict \u00B7 ' + editionLabel;
    if (titleEl) titleEl.textContent = deskTitle;
    if (summaryEl) summaryEl.textContent = deskSummary;
    if (tileRow) tileRow.innerHTML = tilesHtml.join('');
    if (scoreVal) scoreVal.textContent = formatScore(totalScore) + ' / ' + totalItems;
    if (precisionVal) precisionVal.textContent = precisionPct + '%';
    if (timeVal) timeVal.textContent = timeDisplay;

    if (breakdownEl) {
      breakdownEl.innerHTML = catList.map(function (c) {
        const fillClass = c.pct >= 80 ? '' : (c.pct >= 50 ? ' is-mid' : ' is-low');
        return '<div class="rp-breakdown-item">' +
          '<div class="rp-breakdown-top">' +
            '<span>' + escapeHtml(c.label) + '</span>' +
            '<span class="rp-breakdown-ratio">' + formatScore(c.earned) + ' / ' + c.max + ' (' + c.pct + '%)</span>' +
          '</div>' +
          '<div class="rp-bar-track"><div class="rp-bar-fill' + fillClass + '" style="width:' + c.pct + '%"></div></div>' +
        '</div>';
      }).join('');
    }

    if (ledgerEl) {
      ledgerEl.innerHTML = state.results.map(function (r, idx) {
        const diffHtml = buildWordDiffHtml(r.item.raw.original, r.item.raw.corrected);
        const statusWord = r.grade.outcome === 'hit' ? 'Clean Catch' : (r.grade.outcome === 'partial' ? 'Partial' : 'Missed');
        return '<div class="rp-ledger-item">' +
          '<div class="rp-ledger-head">' +
            '<span>#' + (idx + 1) + ' &middot; ' + escapeHtml(r.item.id) + ' &middot; ' + escapeHtml(r.item.raw.l1_family || 'Corpus') + ' L1</span>' +
            '<span>' + escapeHtml(statusWord) + ' (' + formatScore(r.grade.points) + ' pt)</span>' +
          '</div>' +
          '<div style="line-height:1.55;">' + diffHtml + '</div>' +
        '</div>';
      }).join('');
    }

    const weakestLine = weakest && weakest.pct < 100
      ? 'Main habit to tidy up: ' + weakest.label + ' (' + formatScore(weakest.earned) + '/' + weakest.max + ')'
      : 'Clean sweep across all tested habits';

    const shareText = [
      'GarethEnglish 2-Minute Red-Pen Challenge',
      editionLabel,
      'Score: ' + formatScore(totalScore) + ' / ' + totalItems + '  ' + tilesEmoji.join(''),
      'Red-Pen Precision: ' + precisionPct + '% | Time Remaining: ' + timeDisplay,
      weakestLine,
      'Study 07 Corpus (N = 372): https://garethenglish.com/red-pen-challenge.html'
    ].join('\n');

    if (copyTarget) {
      copyTarget.textContent = shareText;
    }

    const scorePct = totalItems > 0 ? Math.round((totalScore / totalItems) * 100) : 0;
    const bestOutcome = recordPersonalBest(totalScore, totalItems, scorePct, state.bestStreak);
    recordStudyDay(state.todayKey);
    const badgesEl = getEl('rp-verdict-badges');
    if (badgesEl) {
      const badges = [];
      if (bestOutcome.isNewBest) {
        badges.push('<span class="rp-mastery-badge is-new-best">New Personal Best!</span>');
      }
      if (bestOutcome.isMasteredNow) {
        badges.push('<span class="rp-mastery-badge is-mastered">Press Standard Mastered</span>');
      }
      if (bestOutcome.record) {
        badges.push('<span class="rp-mastery-badge is-record">Best: ' + bestOutcome.record.bestAccuracy + '% &middot; Streak ' + (bestOutcome.record.bestStreak || 0) + '</span>');
      }
      badgesEl.innerHTML = badges.join('');
      badgesEl.hidden = badges.length === 0;
    }

    const notesPre = getEl('rp-study-notes-pre');
    if (notesPre) notesPre.textContent = buildStudyNotesText();

    if (state.mode === 'daily') {
      saveDailyRecord({
        date: state.todayKey,
        scoreDisplay: formatScore(totalScore),
        tiles: tilesEmoji.join(''),
        timeLeft: timeDisplay
      });
      renderDailyStamp();
    }

    trackSafe('redpen_round_complete', {
      mode: state.mode,
      score: totalScore,
      precision_pct: precisionPct
    });

    if (verdict) {
      verdict.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    announce('Round complete. Score ' + formatScore(totalScore) + ' out of ' + totalItems + '. Red-pen precision ' + precisionPct + ' percent.');
  }

  /* ------------------------------------------------------------------------
     12. Live Corpus Fetch + Graceful Offline Fallback
     ------------------------------------------------------------------------ */
  async function loadLiveCorpus() {
    if (typeof window.fetch !== 'function' || window.location.protocol === 'file:') {
      return;
    }
    try {
      const res = await fetch('assets/data/red-pen-corpus.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !Array.isArray(data.sentences) || data.sentences.length === 0) return;

      const existingIds = new Set(data.sentences.map(function (s) { return s && s.id; }));
      const mergedSentences = data.sentences.concat(
        CURATED_BAND85_SENTENCES.filter(function (s) { return !existingIds.has(s.id); })
      );
      const livePool = prepareCorpusPool(mergedSentences);
      if (livePool.faulty.length < 10 || livePool.decoys.length < 3) return;

      state.pool = livePool;
      state.corpusLoaded = true;
      const totalReady = livePool.faulty.length + livePool.decoys.length;
      state.corpusSourceLabel = 'Study 07 + Band 8.5 Desk: ' + totalReady + ' game-ready sentences (from N = ' + mergedSentences.length + ')';

      /* Refresh active round seamlessly only if player has not started interacting yet */
      if (state.currentIndex === 0 && !state.isGraded && state.selectedTokens.size === 0 && !state.markedClean && !state.timerRunning) {
        startNewRound(state.mode, state.clinicCategory);
      } else {
        renderModeControls();
        renderFilterBar();
      }
    } catch (_) {
      /* Stay seamlessly on verified 15-item offline desk sample */
    }
  }

  /* ------------------------------------------------------------------------
     13. Sound Toggle UI & Event Wiring
     ------------------------------------------------------------------------ */
  function renderSoundToggle() {
    const btn = getEl('rp-sound-btn');
    if (!btn) return;
    btn.setAttribute('aria-pressed', isMuted ? 'false' : 'true');
    const label = btn.querySelector('.rp-sound-label');
    if (label) label.textContent = isMuted ? 'Desk SFX: Off (M)' : 'Desk SFX: On (M)';
  }

  function toggleSoundMute() {
    isMuted = !isMuted;
    try {
      localStorage.setItem(SFX_STORAGE_KEY, isMuted ? '1' : '0');
    } catch (_) {}
    renderSoundToggle();
    if (!isMuted) playPenSlash();
    announce(isMuted ? 'Desk sound effects muted.' : 'Desk sound effects enabled.');
  }

  function wireEvents() {
    const modeDaily = getEl('rp-mode-daily');
    const modeClinic = getEl('rp-mode-clinic');
    if (modeDaily) {
      modeDaily.addEventListener('click', function () {
        startNewRound('daily');
        announce('Switched to Daily Desk Edition.');
      });
    }
    if (modeClinic) {
      modeClinic.addEventListener('click', function () {
        startNewRound('clinic', state.clinicCategory);
        announce('Switched to Clinic Filter Mode.');
      });
    }

    const filterChips = getEl('rp-filter-chips');
    if (filterChips) {
      filterChips.addEventListener('click', function (event) {
        const chip = event.target.closest('button[data-filter-cat]');
        if (!chip) return;
        const catId = chip.getAttribute('data-filter-cat');
        startNewRound('clinic', catId);
        announce('Dealt a fresh 5-sentence set for ' + chip.textContent.trim());
      });
    }

    const pauseBtn = getEl('rp-pause-btn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', togglePauseTimer);
    }

    const clockToggleBtn = getEl('rp-clock-toggle-btn');
    if (clockToggleBtn) {
      clockToggleBtn.addEventListener('click', function () {
        if (state.mode === 'daily') return;
        state.timerEnabled = !state.timerEnabled;
        if (!state.timerEnabled) {
          stopTimer();
        } else {
          state.secondsLeft = ROUND_SECONDS;
          state.timerPaused = false;
          state.timeExpired = false;
        }
        renderTimerUi();
        announce(state.timerEnabled ? '2-minute sprint timer enabled.' : 'Switched to untimed clinic practice.');
      });
    }

    const soundBtn = getEl('rp-sound-btn');
    if (soundBtn) {
      soundBtn.addEventListener('click', toggleSoundMute);
    }

    const exitMissedBtn = getEl('rp-exit-missed-btn');
    if (exitMissedBtn) {
      exitMissedBtn.addEventListener('click', function () {
        startNewRound(state.returnMode || 'daily', state.clinicCategory);
      });
    }

    const replayMissedBtn = getEl('rp-replay-missed-btn');
    if (replayMissedBtn) {
      replayMissedBtn.addEventListener('click', function () {
        startMissedReplayRound(state.lastMissedItems);
      });
    }

    const tokenArena = getEl('rp-token-arena');
    if (tokenArena) {
      tokenArena.addEventListener('click', function (event) {
        const btn = event.target.closest('button.rp-token');
        if (!btn || btn.disabled) return;
        const idx = Number(btn.getAttribute('data-token-idx'));
        toggleToken(idx);
      });

      /* Keyboard Left/Right arrow navigation between word buttons */
      tokenArena.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        const btn = event.target.closest('button.rp-token');
        if (!btn) return;
        const all = Array.from(tokenArena.querySelectorAll('button.rp-token'));
        const pos = all.indexOf(btn);
        if (pos < 0) return;
        const nextPos = event.key === 'ArrowRight'
          ? Math.min(all.length - 1, pos + 1)
          : Math.max(0, pos - 1);
        if (nextPos !== pos) {
          event.preventDefault();
          event.stopPropagation();
          all[nextPos].focus();
        }
      });
    }

    const cleanBtn = getEl('rp-clean-btn');
    if (cleanBtn) cleanBtn.addEventListener('click', toggleCleanSentence);

    const clearBtn = getEl('rp-clear-btn');
    if (clearBtn) clearBtn.addEventListener('click', clearMarks);

    const checkBtn = getEl('rp-check-btn');
    if (checkBtn) checkBtn.addEventListener('click', submitRedPenCheck);

    const nextBtn = getEl('rp-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', advanceSentence);

    const replayBtn = getEl('rp-replay-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        const nextMode = state.mode === 'missed' ? (state.returnMode || 'daily') : state.mode;
        startNewRound(nextMode, state.clinicCategory);
      });
    }

    const dealClinicBtn = getEl('rp-verdict-clinic-btn');
    if (dealClinicBtn) {
      dealClinicBtn.addEventListener('click', function () {
        startNewRound('clinic', state.clinicCategory);
      });
    }

    const copyNotesBtn = getEl('rp-copy-notes-btn');
    if (copyNotesBtn) {
      copyNotesBtn.addEventListener('click', function () {
        copyStudyNotes(copyNotesBtn, getEl('rp-notes-status'));
      });
    }

    const shareResultBtn = getEl('rp-share-result-btn');
    if (shareResultBtn) {
      shareResultBtn.addEventListener('click', function () {
        copyShareResult(shareResultBtn, getEl('rp-share-status'));
      });
    }

    const midCopyNotesBtn = getEl('rp-mid-copy-notes-btn');
    if (midCopyNotesBtn) {
      midCopyNotesBtn.addEventListener('click', function () {
        copyStudyNotes(midCopyNotesBtn, getEl('rp-mid-notes-status'));
      });
    }

    /* Keyboard Shortcuts: 1-4, Enter, N/ArrowRight, M */
    document.addEventListener('keydown', function (event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const active = document.activeElement;
      const tag = active && active.tagName ? active.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (active && active.isContentEditable)) {
        return;
      }

      const key = event.key;
      if (key === 'm' || key === 'M') {
        event.preventDefault();
        toggleSoundMute();
        return;
      }

      const arena = getEl('rp-arena-section');
      if (!arena || arena.hidden) return;

      if ((key === 'n' || key === 'N' || key === 'ArrowRight') && state.isGraded) {
        event.preventDefault();
        advanceSentence();
        return;
      }

      if (key === '1' && !state.isGraded) {
        event.preventDefault();
        toggleCleanSentence();
      } else if (key === '2' && !state.isGraded) {
        event.preventDefault();
        clearMarks();
      } else if (key === '3') {
        event.preventDefault();
        if (!state.isGraded) {
          submitRedPenCheck();
        } else {
          const ruleDetails = document.querySelector('#rp-feedback-panel details.rp-details');
          if (ruleDetails) {
            ruleDetails.open = !ruleDetails.open;
            announce(ruleDetails.open ? 'Rule blueprint opened.' : 'Rule blueprint collapsed.');
          }
        }
      } else if (key === '4') {
        if (state.timerEnabled && !state.timeExpired) {
          event.preventDefault();
          togglePauseTimer();
        }
      } else if (key === 'Enter') {
        const onOtherControl = Boolean(
          active &&
          active.closest &&
          active.closest('a, summary, button:not(.rp-token)')
        );
        if (onOtherControl) return;
        event.preventDefault();
        if (state.isGraded) {
          advanceSentence();
        } else {
          submitRedPenCheck();
        }
      }
    });
  }

  /* Expose deterministic engine helpers for automated Node verification */
  window.__gmRedPenEngine = {
    analyzeSentenceDiff: analyzeSentenceDiff,
    prepareCorpusPool: prepareCorpusPool,
    buildDailySet: buildDailySet,
    gradeItem: gradeItem,
    CLINIC_CATEGORIES: CLINIC_CATEGORIES,
    CURATED_BAND85_SENTENCES: CURATED_BAND85_SENTENCES,
    FALLBACK_SENTENCES: FALLBACK_SENTENCES,
    buildStudyNotesText: buildStudyNotesText,
    buildShareResultText: buildShareResultText,
    recordStudyDay: recordStudyDay,
    loadPersonalBest: loadPersonalBest
  };

  document.addEventListener('DOMContentLoaded', function () {
    initInvokerCopy();
    renderSoundToggle();
    wireEvents();
    startNewRound('daily');
    loadLiveCorpus();
  });
})();
