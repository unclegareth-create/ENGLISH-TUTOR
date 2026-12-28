/* ==========================================================================
   Interactive 4-Step Part 4 Elimination Workbench (GarethEnglish.com)
   36 Original Cambridge C1 Advanced & C2 Proficiency Items (72 Split Marks)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'gm_part4_workbench_v1';
  var BEST_STORAGE_KEY = 'gm_part4wb_best_v1';
  var STUDY_DAYS_KEY = 'gm_study_days_v1';
  var SHARE_DAILY_URL = 'https://garethenglish.com/part4-elimination-workbench.html?daily=1';

  var PATTERNS = [
    {
      id: 1,
      shortName: 'Passive Reporting',
      name: '1. Passive Reporting Verbs',
      summary: 'Subject + is/was said, believed, rumoured, or reported + infinitive.'
    },
    {
      id: 2,
      shortName: 'Negative Inversions',
      name: '2. Negative Inversions & Conditionals',
      summary: 'Fronted negative or restrictive adverbs triggering auxiliary + subject inversion.'
    },
    {
      id: 3,
      shortName: 'Unreal Past & Wishes',
      name: '3. Unreal Past, Wishes & Preferences',
      summary: 'Past simple and past perfect forms used for present preferences and past regrets.'
    },
    {
      id: 4,
      shortName: 'Fixed Idioms',
      name: '4. Fixed Nominal & Prepositional Idioms',
      summary: 'Locked noun phrases and dependent prepositions that replace common verbs.'
    },
    {
      id: 5,
      shortName: 'Verb Complementation',
      name: '5. Reporting Verbs & Complementation',
      summary: 'Reporting and causal verbs paired with exact prepositions and gerunds.'
    },
    {
      id: 6,
      shortName: 'Concession & Result',
      name: '6. Comparative, Concession & Result Clauses',
      summary: 'Emphatic comparison, fronted concession, and inverted result frames.'
    }
  ];

  var PART4_ITEMS = [
    /* --- PATTERN 1: PASSIVE REPORTING VERBS (2 C1 + 2 C2) --- */
    {
      id: 1,
      level: 'C1',
      patternId: 1,
      keyword: 'SAID',
      s1Tokens: ['Local', 'historians', 'say', 'that', 'the', 'lighthouse', 'survived', 'three', 'major', 'storms.'],
      echoIndices: [4, 5, 7, 8, 9],
      deficitSummary: 'Local historians say that ... survived',
      pre: 'The lighthouse',
      post: 'three major storms.',
      tenseOptions: [
        {
          label: 'Present reporting + completed past action (is said + to have + past participle)',
          correct: true,
          feedback: 'Spot on. "Say" is present, while "survived" happened earlier, so the perfect infinitive "to have survived" locks both timelines together.'
        },
        {
          label: 'Past reporting + present infinitive (was said + to survive)',
          correct: false,
          feedback: 'Check Sentence 1 again: "Local historians say" is present simple, not past, and "survived" is already finished.'
        },
        {
          label: 'Present continuous passive (is being said + to survive)',
          correct: false,
          feedback: 'Reporting verbs like "say" rarely take the continuous passive in Part 4, and "to survive" loses the past timeline.'
        }
      ],
      voiceOptions: [
        {
          label: 'Passive reporting shift: "The lighthouse" becomes the grammatical subject',
          correct: true,
          feedback: 'Exactly right. Moving "the lighthouse" to the front drops "Local historians" and requires passive "is said" plus an infinitive.'
        },
        {
          label: 'Active reporting clause keeping "that" after the subject',
          correct: false,
          feedback: 'The lighthouse cannot say anything, so an active reporting verb does not fit here.'
        },
        {
          label: 'Negative fronting with auxiliary inversion',
          correct: false,
          feedback: 'There is no negative adverb at the start of Sentence 2, just a straightforward subject shift.'
        }
      ],
      part1: ['is said'],
      part2: ['to have survived'],
      accepted: ['is said to have survived'],
      modelSplit: 'is said // to have survived (5 words)',
      deskNote: 'Step 1 removes "the lighthouse" and "three major storms." Step 2 aligns present "say" with earlier past "survived". Step 3 promotes "the lighthouse" to subject, giving "is said // to have survived" (5 words).'
    },
    {
      id: 2,
      level: 'C1',
      patternId: 1,
      keyword: 'BELIEVED',
      s1Tokens: ['Marine', 'biologists', 'believe', 'that', 'this', 'reef', 'supports', 'over', 'forty', 'rare', 'species.'],
      echoIndices: [4, 5, 7, 8, 9, 10],
      deficitSummary: 'Marine biologists believe that ... supports',
      pre: 'This reef',
      post: 'over forty rare species.',
      tenseOptions: [
        {
          label: 'Present reporting + present state (is believed + to + base verb)',
          correct: true,
          feedback: 'Correct. Both "believe" and "supports" are present simple, so a simple infinitive ("to support") keeps the timelines matched.'
        },
        {
          label: 'Present reporting + completed past (is believed + to have supported)',
          correct: false,
          feedback: 'Using "to have supported" shifts the meaning into the past, whereas the reef still supports those species today.'
        },
        {
          label: 'Past reporting + simple infinitive (was believed + to support)',
          correct: false,
          feedback: 'Sentence 1 uses present "believe", so keep the reporting passive in the present ("is believed").'
        }
      ],
      voiceOptions: [
        {
          label: 'Passive reporting verb + active simple infinitive ("is believed to support")',
          correct: true,
          feedback: 'Right on the money. The reporting verb turns passive ("is believed"), while the reef remains the active doer of "support".'
        },
        {
          label: 'Double passive ("is believed to be supported")',
          correct: false,
          feedback: 'Careful: the reef supports the species, not the other way round. Only the reporting verb shifts to passive.'
        },
        {
          label: 'Preparatory "It" clause ("It is believed that")',
          correct: false,
          feedback: 'Sentence 2 already opens with "This reef", so you must build a personal passive reporting frame.'
        }
      ],
      part1: ['is believed'],
      part2: ['to support'],
      accepted: ['is believed to support'],
      modelSplit: 'is believed // to support (4 words)',
      deskNote: 'Once you strike out "this reef" and "over forty rare species", only present "believe" and present "supports" remain. Match present + present with "is believed // to support" (4 words).'
    },
    {
      id: 3,
      level: 'C2',
      patternId: 1,
      keyword: 'RUMOURED',
      s1Tokens: ['People', 'rumoured', 'that', 'the', 'gallery', 'director', 'was', 'negotiating', 'a', 'secret', 'loan.'],
      echoIndices: [3, 4, 5, 8, 9, 10],
      deficitSummary: 'People rumoured that ... was negotiating',
      pre: 'The gallery director',
      post: 'a secret loan.',
      tenseOptions: [
        {
          label: 'Past reporting + action in progress (was rumoured + to be + -ing)',
          correct: true,
          feedback: 'Spot on. Past "rumoured" pairs with contemporaneous past continuous "was negotiating" via the continuous infinitive "to be negotiating".'
        },
        {
          label: 'Present reporting + simple infinitive (is rumoured + to negotiate)',
          correct: false,
          feedback: 'That drops both the past reporting verb ("rumoured") and the ongoing aspect ("was negotiating").'
        },
        {
          label: 'Past perfect reporting (had been rumoured + negotiating)',
          correct: false,
          feedback: 'You need an infinitive after "rumoured", not a bare gerund, and plain past simple "was rumoured" matches Sentence 1.'
        }
      ],
      voiceOptions: [
        {
          label: 'Passive reporting verb + continuous active infinitive',
          correct: true,
          feedback: 'Yes. "The gallery director" moves to subject position, taking passive "was rumoured" followed by "to be negotiating".'
        },
        {
          label: 'Passive reporting verb + passive infinitive ("to be negotiated")',
          correct: false,
          feedback: 'The director was doing the negotiating, so the second verb stays active.'
        },
        {
          label: 'Nominalised phrase ("There was a rumour of")',
          correct: false,
          feedback: 'The keyword is RUMOURED (unchanged), so you must use it as a past participle rather than changing it to the noun "rumour".'
        }
      ],
      part1: ['was rumoured'],
      part2: ['to be negotiating', 'to have been negotiating'],
      accepted: ['was rumoured to be negotiating', 'was rumoured to have been negotiating'],
      modelSplit: 'was rumoured // to be negotiating (5 words)',
      deskNote: 'This is a classic C2 continuous-infinitive test. Past reporting ("was rumoured") plus an ongoing past action ("was negotiating") produces "was rumoured // to be negotiating" (5 words; "to have been negotiating" also fits within 6 words).'
    },
    {
      id: 4,
      level: 'C2',
      patternId: 1,
      keyword: 'REPORTED',
      s1Tokens: ['Journalists', 'reported', 'that', 'three', 'priceless', 'manuscripts', 'had', 'been', 'stolen', 'from', 'the', 'archive.'],
      echoIndices: [3, 4, 5, 9, 10, 11],
      deficitSummary: 'Journalists reported that ... had been stolen',
      pre: 'Three priceless manuscripts',
      post: 'from the archive.',
      tenseOptions: [
        {
          label: 'Past reporting + earlier passive action (were reported + to have been + past participle)',
          correct: true,
          feedback: 'Exactly right. "Reported" is past simple and "had been stolen" happened earlier in the passive, so you need the perfect passive infinitive.'
        },
        {
          label: 'Present reporting + past passive (are reported + to be stolen)',
          correct: false,
          feedback: 'Sentence 1 says "reported" (past), and "to be stolen" does not capture the earlier past perfect "had been stolen".'
        },
        {
          label: 'Past reporting + simple passive infinitive (were reported + to be stolen)',
          correct: false,
          feedback: '"To be stolen" loses the completed earlier timeframe of "had been stolen".'
        }
      ],
      voiceOptions: [
        {
          label: 'Plural subject + double passive (reporting passive + perfect passive infinitive)',
          correct: true,
          feedback: 'Spot on. Watch the plural concord ("manuscripts WERE reported") and keep the theft passive ("to have been stolen").'
        },
        {
          label: 'Singular verb agreement ("was reported") + active perfect infinitive',
          correct: false,
          feedback: '"Three priceless manuscripts" is plural, and manuscripts cannot steal anything.'
        },
        {
          label: 'Active reporting verb with "by journalists"',
          correct: false,
          feedback: 'Sentence 2 starts with the manuscripts, so the clause opens with passive "were reported".'
        }
      ],
      part1: ['were reported'],
      part2: ['to have been stolen'],
      accepted: ['were reported to have been stolen'],
      modelSplit: 'were reported // to have been stolen (6 words)',
      deskNote: 'Six words on the nose. Watch two traps at once: plural concord ("were reported") and the perfect passive infinitive ("to have been stolen") to mirror "had been stolen".'
    },

    /* --- PATTERN 2: NEGATIVE INVERSIONS & INVERTED CONDITIONALS (2 C1 + 2 C2) --- */
    {
      id: 5,
      level: 'C1',
      patternId: 2,
      keyword: 'TIME',
      s1Tokens: ['The', 'minister', 'never', 'doubted', 'the', 'integrity', 'of', 'the', 'regional', 'committee.'],
      echoIndices: [4, 5, 6, 7, 8, 9],
      deficitSummary: 'The minister never doubted',
      pre: 'At no',
      post: 'the integrity of the regional committee.',
      tenseOptions: [
        {
          label: 'Past simple inversion (did + subject + base verb)',
          correct: true,
          feedback: 'Correct. Once "did" carries the past tense in front of "the minister", the main verb returns to base form ("doubt").'
        },
        {
          label: 'Past simple without auxiliary (doubted the minister)',
          correct: false,
          feedback: 'In English negative inversion, lexical verbs like "doubt" require the auxiliary "did", never direct verb-subject inversion.'
        },
        {
          label: 'Past perfect inversion (had the minister doubted)',
          correct: false,
          feedback: 'Sentence 1 uses plain past simple ("never doubted"), so "did ... doubt" preserves exact tense harmony.'
        }
      ],
      voiceOptions: [
        {
          label: 'Fronted negative phrase ("At no time") + auxiliary-subject inversion',
          correct: true,
          feedback: 'Exactly. "At no" is already printed in Sentence 2, locking in "time did // the minister doubt".'
        },
        {
          label: 'Standard subject-verb order ("time the minister doubted")',
          correct: false,
          feedback: 'Forgetting inversion after a negative fronted adverbial is the single most common C1 slip on this pattern.'
        },
        {
          label: 'Passive shift ("time was doubted")',
          correct: false,
          feedback: 'Keep "the minister" as the active subject inside the inverted slot.'
        }
      ],
      part1: ['time did'],
      part2: ['the minister doubt'],
      accepted: ['time did the minister doubt'],
      modelSplit: 'time did // the minister doubt (5 words)',
      deskNote: 'Notice "The minister" is NOT in Sentence 2 outside the gap, so it stays inside the deficit. Fronting "At no time" triggers past simple inversion: "time did // the minister doubt" (5 words, base verb "doubt").'
    },
    {
      id: 6,
      level: 'C1',
      patternId: 2,
      keyword: 'LITTLE',
      s1Tokens: ['Sophie', 'had', 'no', 'idea', 'that', 'her', 'cousin', 'was', 'planning', 'a', 'surprise', 'reunion.'],
      echoIndices: [4, 5, 6, 7, 8, 9, 10, 11],
      deficitSummary: 'Sophie had no idea',
      pre: '',
      post: 'that her cousin was planning a surprise reunion.',
      tenseOptions: [
        {
          label: 'Past simple inversion ("Little did + subject + base verb")',
          correct: true,
          feedback: 'Spot on. "Had no idea" is past simple, which maps directly onto "Little did Sophie know" (or realise / suspect).'
        },
        {
          label: 'Present simple inversion ("Little does + subject + base verb")',
          correct: false,
          feedback: 'Sentence 1 is firmly in the past ("had no idea", "was planning"), so use "did".'
        },
        {
          label: 'Past simple uninverted ("Little Sophie knew")',
          correct: false,
          feedback: 'Without auxiliary inversion ("did Sophie"), "Little Sophie" sounds like you are commenting on her height!'
        }
      ],
      voiceOptions: [
        {
          label: 'Negative adverb fronting ("Little") triggering auxiliary inversion',
          correct: true,
          feedback: 'Yes. "Little" opens the sentence as a negative adverb of degree, pulling "did" in front of "Sophie".'
        },
        {
          label: 'Passive construction ("Little was known by Sophie")',
          correct: false,
          feedback: 'Active "Little did Sophie know" is tighter, natural Cambridge C1, and fits cleanly into 4 words.'
        },
        {
          label: 'Cleft sentence ("It was little that Sophie knew")',
          correct: false,
          feedback: 'That is unnatural in English and pushes past the clean idiomatic inversion frame.'
        }
      ],
      part1: ['little did'],
      part2: ['sophie know', 'sophie realise', 'sophie realize', 'sophie suspect'],
      accepted: ['little did sophie know', 'little did sophie realise', 'little did sophie realize', 'little did sophie suspect'],
      modelSplit: 'Little did // Sophie know (4 words)',
      deskNote: 'Everything from "that her cousin..." onwards is an echo. The four-word deficit "Sophie had no idea" flips cleanly into the fixed inversion "Little did // Sophie know" (realise or suspect also earn full marks).'
    },
    {
      id: 7,
      level: 'C2',
      patternId: 2,
      keyword: 'UNTIL',
      s1Tokens: ['Passengers', 'could', 'not', 'board', 'the', 'sleeper', 'train', 'before', 'midnight.'],
      echoIndices: [3, 4, 5, 6],
      deficitSummary: 'Passengers could not ... before midnight.',
      pre: 'Not',
      post: 'board the sleeper train.',
      tenseOptions: [
        {
          label: 'Modal past inversion ("until midnight + could + subject")',
          correct: true,
          feedback: 'Correct. "Not" is already printed at the front, so the modal "could" flips in front of "passengers" in the positive.'
        },
        {
          label: 'Double negative inversion ("until midnight + could not + subject")',
          correct: false,
          feedback: '"Not" at the start already negates the sentence. Adding a second "not" reverses the meaning.'
        },
        {
          label: 'Present modal inversion ("until midnight + can + subject")',
          correct: false,
          feedback: 'Sentence 1 uses past modal "could not", so keep "could" for tense harmony.'
        }
      ],
      voiceOptions: [
        {
          label: 'Fronted "Not until [time]" + main-clause modal inversion',
          correct: true,
          feedback: 'Exactly right. After "Not until midnight", invert the main clause: "could passengers" before "board".'
        },
        {
          label: 'Normal subject-modal order ("until midnight passengers could")',
          correct: false,
          feedback: 'Fronting "Not until..." makes inversion mandatory in formal C2 English.'
        },
        {
          label: 'Passive modal shift ("until midnight was boarded")',
          correct: false,
          feedback: 'Sentence 2 ends with active "board the sleeper train", so "passengers" must remain the active subject.'
        }
      ],
      part1: ['until midnight'],
      part2: ['could passengers'],
      accepted: ['until midnight could passengers'],
      modelSplit: 'until midnight // could passengers (4 words)',
      deskNote: 'Strike out "board the sleeper train." Because "Not" sits outside the gap, you avoid a double negative and invert the modal directly after the time phrase: "until midnight // could passengers" (4 words).'
    },
    {
      id: 8,
      level: 'C2',
      patternId: 2,
      keyword: 'ONLY',
      s1Tokens: ['We', 'can', 'restore', 'the', 'harbour', 'solely', 'by', 'working', 'together.'],
      echoIndices: [2, 3, 4],
      deficitSummary: 'We can ... solely by working together.',
      pre: '',
      post: 'restore the harbour.',
      tenseOptions: [
        {
          label: 'Present modal inversion ("Only by + -ing + can + subject")',
          correct: true,
          feedback: 'Spot on. "Can restore" stays in the present modal, with "can" moving ahead of "we" right before "restore".'
        },
        {
          label: 'Past modal inversion ("Only by + -ing + could + subject")',
          correct: false,
          feedback: 'Sentence 1 uses present "can", not hypothetical "could".'
        },
        {
          label: 'Infinitive frame ("Only to work together can we")',
          correct: false,
          feedback: 'Method requires the preposition "by" + gerund ("working"), not "to + infinitive".'
        }
      ],
      voiceOptions: [
        {
          label: 'Restrictive fronting ("Only by working together") + main-clause inversion ("can we")',
          correct: true,
          feedback: 'Exactly right. Inversion always waits until the end of the entire "Only by..." phrase, then triggers "can we".'
        },
        {
          label: 'Immediate inversion right after "Only" ("Only can we by working")',
          correct: false,
          feedback: 'Never split the restrictive phrase. Keep "Only by working together" intact, then invert the main clause.'
        },
        {
          label: 'Uninverted main clause ("Only by working together we can")',
          correct: false,
          feedback: 'Fronted "Only by..." requires auxiliary-subject inversion in the main clause.'
        }
      ],
      part1: ['only by working together', 'only through working together'],
      part2: ['can we'],
      accepted: ['only by working together can we', 'only through working together can we'],
      modelSplit: 'Only by working together // can we (6 words)',
      deskNote: 'A classic 6-word C2 precision piece. Keep the full restrictive phrase together ("Only by working together"), then invert the main clause right before "restore": "can we".'
    },

    /* --- PATTERN 3: UNREAL PAST, WISHES & PREFERENCES (2 C1 + 2 C2) --- */
    {
      id: 9,
      level: 'C1',
      patternId: 3,
      keyword: 'RATHER',
      s1Tokens: ['I', 'would', 'prefer', 'you', 'to', 'settle', 'the', 'invoice', 'before', 'Thursday.'],
      echoIndices: [0, 6, 7, 8, 9],
      deficitSummary: 'would prefer you to settle',
      pre: 'I',
      post: 'the invoice before Thursday.',
      tenseOptions: [
        {
          label: 'Unreal past simple after different subject ("would rather + you + settled")',
          correct: true,
          feedback: 'Spot on. Even though Thursday is in the future, "would rather" followed by a second subject ("you") requires the past simple ("settled").'
        },
        {
          label: 'Bare infinitive ("would rather + you + settle")',
          correct: false,
          feedback: 'A bare infinitive works only when the subject stays the same ("I would rather settle"). With a second subject ("you"), shift to past simple.'
        },
        {
          label: 'To-infinitive ("would rather + you + to settle")',
          correct: false,
          feedback: '"Would rather" never takes a to-infinitive. It uses the unreal past simple when another person does the action.'
        }
      ],
      voiceOptions: [
        {
          label: 'Two-subject preference clause ("would rather + Subject 2 + Past Simple")',
          correct: true,
          feedback: 'Correct. "I" expresses the preference and "you" performs the action, triggering the unreal past subjunctive frame.'
        },
        {
          label: 'Same-subject modal preference ("would rather + base verb")',
          correct: false,
          feedback: 'Check who is paying: "you" must settle the invoice, not "I".'
        },
        {
          label: 'Passive preference ("would rather be settled")',
          correct: false,
          feedback: 'Dropping "you" removes the person responsible for settling the invoice.'
        }
      ],
      part1: ['would rather'],
      part2: ['you settled'],
      accepted: ['would rather you settled'],
      modelSplit: 'would rather // you settled (4 words)',
      deskNote: 'The gold-standard C1 trap: "prefer you to settle" looks present/future, yet "would rather" with a different subject ("you") always pulls the verb into the unreal past: "would rather // you settled" (4 words).'
    },
    {
      id: 10,
      level: 'C1',
      patternId: 3,
      keyword: 'HIGH',
      s1Tokens: ['The', 'council', 'really', 'should', 'repair', 'the', 'cracked', 'footbridge', 'right', 'now.'],
      echoIndices: [5, 6, 7],
      deficitSummary: 'The council really should repair ... right now.',
      pre: 'It is',
      post: 'the cracked footbridge.',
      tenseOptions: [
        {
          label: 'Unreal past simple ("high time + subject + past simple")',
          correct: true,
          feedback: 'Exactly right. "It is high time" expresses overdue present urgency using a past simple verb ("repaired").'
        },
        {
          label: 'Present simple ("high time + subject + repairs")',
          correct: false,
          feedback: 'Never use present simple after "It is high time + subject". Cambridge tests the unreal past shift here.'
        },
        {
          label: 'Modal "should" kept ("high time + the council should repair")',
          correct: false,
          feedback: '"High time" already carries the sense of "really should right now", so drop "should" and put "repaired" in the past simple.'
        }
      ],
      voiceOptions: [
        {
          label: 'Fixed urgency frame ("It is high time + Subject + Past Simple")',
          correct: true,
          feedback: 'Correct. "The council" stays the active subject directly after "high time".'
        },
        {
          label: 'Infinitive with "for" ("high time for repairing")',
          correct: false,
          feedback: 'That drops "the council" and uses an unnatural "-ing" pattern.'
        },
        {
          label: 'Passive shift ("high time was repaired")',
          correct: false,
          feedback: 'Sentence 2 puts "the cracked footbridge" at the end as the object, so the clause stays active.'
        }
      ],
      part1: ['high time'],
      part2: ['the council repaired'],
      accepted: ['high time the council repaired'],
      modelSplit: 'high time // the council repaired (5 words)',
      deskNote: '"Really should ... right now" is the exact semantic signal for "It is high time". Put "the council" straight after "high time" and backshift the verb to past simple: "high time // the council repaired" (5 words).'
    },
    {
      id: 11,
      level: 'C2',
      patternId: 3,
      keyword: 'WISH',
      s1Tokens: ['I', 'deeply', 'regret', 'speaking', 'so', 'hastily', 'during', 'the', 'board', 'meeting.'],
      echoIndices: [0, 4, 5, 6, 7, 8, 9],
      deficitSummary: 'deeply regret speaking',
      pre: 'I',
      post: 'so hastily during the board meeting.',
      tenseOptions: [
        {
          label: 'Past regret using Past Perfect negative ("wish I had not / hadn\'t + past participle")',
          correct: true,
          feedback: 'Spot on. Regretting a finished past action requires "wish + subject + had not + past participle" (and remember "hadn\'t" counts as 2 words!).'
        },
        {
          label: 'Present regret using Past Simple ("wish I did not speak")',
          correct: false,
          feedback: '"Wish I did not speak" expresses a present habit or wish about now, not regret over a finished meeting.'
        },
        {
          label: 'Conditional "would" ("wish I would not speak")',
          correct: false,
          feedback: 'We never use "I wish I would..." for our own past actions. Use past perfect "had not spoken".'
        }
      ],
      voiceOptions: [
        {
          label: 'Affirmative regret flipped into negative past perfect ("wish I had not spoken")',
          correct: true,
          feedback: 'Exactly. "Regret doing X" reverses polarity into "wish I had NOT done X", keeping active voice.'
        },
        {
          label: 'Gerund complement ("wish not speaking")',
          correct: false,
          feedback: '"Wish" takes a finite clause with a subject ("I"), never a bare gerund.'
        },
        {
          label: 'Passive shift ("wish it was not spoken")',
          correct: false,
          feedback: 'Sentence 2 continues with "so hastily", which modifies the active speaker ("I").'
        }
      ],
      part1: ['wish i', 'really wish i'],
      part2: ['had not spoken', "hadn't spoken"],
      accepted: ['wish i had not spoken', "wish i hadn't spoken", 'really wish i had not spoken', "really wish i hadn't spoken"],
      modelSplit: 'wish I // had not spoken (5 words)',
      deskNote: 'Polarity flip plus irregular participle ("speak -> spoken"). Both "wish I had not spoken" and "wish I hadn\'t spoken" count as 5 Cambridge words because contractions count as two words.'
    },
    {
      id: 12,
      level: 'C2',
      patternId: 3,
      keyword: 'IF',
      s1Tokens: ['What', 'a', 'pity', 'we', 'did', 'not', 'reserve', 'seats', 'on', 'the', 'morning', 'express.'],
      echoIndices: [7, 8, 9, 10, 11],
      deficitSummary: 'What a pity we did not reserve',
      pre: '',
      post: 'seats on the morning express!',
      tenseOptions: [
        {
          label: 'Past counterfactual wish using Past Perfect ("If only + subject + had + past participle")',
          correct: true,
          feedback: 'Correct. "We did not reserve" is a finished past mistake, so "If only" takes past perfect affirmative ("we had reserved" or "we\'d reserved").'
        },
        {
          label: 'Present unreal wish using Past Simple ("If only we reserved")',
          correct: false,
          feedback: 'Past simple after "If only" wishes about the present or future, not a missed past booking.'
        },
        {
          label: 'Negative past perfect ("If only we had not reserved")',
          correct: false,
          feedback: 'Watch the polarity flip: Sentence 1 says we did NOT reserve seats, so the wish must be affirmative.'
        }
      ],
      voiceOptions: [
        {
          label: 'Exclamatory wish opening ("If only + we + had reserved")',
          correct: true,
          feedback: 'Spot on. Notice the exclamation mark at the end of Sentence 2, which mirrors "What a pity..." with "If only...".'
        },
        {
          label: 'Standard conditional clause needing a result clause ("If we reserved")',
          correct: false,
          feedback: 'There is no second clause in Sentence 2, so standalone "If only..." is required.'
        },
        {
          label: 'Inverted conditional ("Had we reserved")',
          correct: false,
          feedback: 'That omits the unchanged keyword IF.'
        }
      ],
      part1: ['if only'],
      part2: ['we had reserved', "we'd reserved"],
      accepted: ['if only we had reserved', "if only we'd reserved"],
      modelSplit: 'If only // we had reserved (5 words)',
      deskNote: 'Notice the exclamation mark at the end of Sentence 2: a strong clue for "If only". Flip negative past simple ("did not reserve") into affirmative past perfect: "If only // we had reserved" (5 words; "we\'d" also counts as 2 words).'
    },

    /* --- PATTERN 4: FIXED NOMINAL & PREPOSITIONAL IDIOMS (2 C1 + 2 C2) --- */
    {
      id: 13,
      level: 'C1',
      patternId: 4,
      keyword: 'SHOCK',
      s1Tokens: ['The', 'sudden', 'closure', 'of', 'the', 'bookshop', 'shocked', 'everyone', 'in', 'the', 'village.'],
      echoIndices: [0, 1, 2, 3, 4, 5, 7, 8, 9, 10],
      deficitSummary: 'shocked',
      pre: 'The sudden closure of the bookshop',
      post: 'everyone in the village.',
      tenseOptions: [
        {
          label: 'Past simple idiom ("came as a shock to")',
          correct: true,
          feedback: 'Spot on. Past simple "shocked" becomes past simple "came as a shock to" (5 words).'
        },
        {
          label: 'Present simple idiom ("comes as a shock to")',
          correct: false,
          feedback: 'Check Sentence 1: "shocked" is past simple, so use past "came".'
        },
        {
          label: 'Present perfect idiom ("has come as a shock to")',
          correct: false,
          feedback: 'Stick to the exact past simple timeframe of Sentence 1.'
        }
      ],
      voiceOptions: [
        {
          label: 'Nominalisation: single verb ("shocked") expands into fixed noun idiom + "to"',
          correct: true,
          feedback: 'Exactly right. Do not forget the indefinite article "a" and the dependent preposition "to" before "everyone".'
        },
        {
          label: 'Passive verb phrase ("was shocked by")',
          correct: false,
          feedback: 'That alters the keyword SHOCK into "shocked" (instant 0 marks) and reverses the meaning.'
        },
        {
          label: 'Bare noun without preposition ("came a shock")',
          correct: false,
          feedback: 'The idiom is strictly locked: "come + as + a + shock + to + person".'
        }
      ],
      part1: ['came as'],
      part2: ['a shock to'],
      accepted: ['came as a shock to', 'was a shock to'],
      modelSplit: 'came as // a shock to (5 words)',
      deskNote: 'Only one single word survives Step 1 ("shocked"), yet it unpacks into five words! Cambridge loves expanding a single verb into the fixed nominal frame "came as // a shock to" (5 words).'
    },
    {
      id: 14,
      level: 'C1',
      patternId: 4,
      keyword: 'SPITE',
      s1Tokens: ['Although', 'the', 'roads', 'were', 'icy,', 'the', 'post', 'arrived', 'early.'],
      echoIndices: [1, 2, 3, 4, 5, 6, 7, 8],
      deficitSummary: 'Although',
      pre: '',
      post: 'the roads were icy, the post arrived early.',
      tenseOptions: [
        {
          label: 'No tense change needed: bridge the preposition to the full clause ("In spite of the fact that")',
          correct: true,
          feedback: 'Spot on. Because "the roads were icy" is already a complete subject + verb clause, "In spite of" needs "the fact that" as a grammatical bridge.'
        },
        {
          label: 'Gerund bridge ("In spite of being")',
          correct: false,
          feedback: 'Look at Sentence 2 after the gap: "the roads were icy" is already printed with its own finite verb "were".'
        },
        {
          label: 'Direct conjunction swap ("In spite that")',
          correct: false,
          feedback: '"In spite" always requires "of", and "in spite of" cannot take a raw "that"-clause without "the fact".'
        }
      ],
      voiceOptions: [
        {
          label: 'Conjunction ("Although") -> Prepositional phrase + noun bridge ("In spite of the fact that")',
          correct: true,
          feedback: 'Exactly. Prepositions take nouns, not clauses, so "the fact that" turns the following clause into a legal object of "of".'
        },
        {
          label: 'Three-word prepositional swap ("In spite of") directly before "the roads were icy"',
          correct: false,
          feedback: 'Writing "In spite of the roads were icy" is a classic C1 error because "of" cannot introduce a finite verb clause directly.'
        },
        {
          label: 'Passive clause restructuring',
          correct: false,
          feedback: 'Both clauses in Sentence 2 remain completely intact after the gap.'
        }
      ],
      part1: ['in spite of'],
      part2: ['the fact that'],
      accepted: ['in spite of the fact that'],
      modelSplit: 'In spite of // the fact that (6 words)',
      deskNote: 'One of the most reliable 2-mark traps in C1 Advanced. Whenever a full subject + verb clause sits right after the gap ("the roads were icy"), never stop at "In spite of": add "the fact that" (6 words).'
    },
    {
      id: 15,
      level: 'C2',
      patternId: 4,
      keyword: 'ALLOWANCES',
      s1Tokens: ['The', 'panel', 'should', 'take', 'her', 'inexperience', 'into', 'account', 'during', 'the', 'audition.'],
      echoIndices: [0, 1, 4, 5, 8, 9, 10],
      deficitSummary: 'should take ... into account',
      pre: 'The panel',
      post: 'her inexperience during the audition.',
      tenseOptions: [
        {
          label: 'Present modal advice ("should make allowances for")',
          correct: true,
          feedback: 'Spot on. Keep the modal "should" (or "ought to") from Sentence 1 and pair it with the exact verb "make".'
        },
        {
          label: 'Past modal advice ("should have made allowances for")',
          correct: false,
          feedback: 'Sentence 1 is present/future advice ("should take"), not a past criticism.'
        },
        {
          label: 'Present continuous ("is making allowances for")',
          correct: false,
          feedback: 'That removes the obligation/advice expressed by "should".'
        }
      ],
      voiceOptions: [
        {
          label: 'Fixed collocation swap: "take X into account" -> "make allowances for X"',
          correct: true,
          feedback: 'Correct. Two non-negotiable pieces: verb "make" (never "do" or "give") and dependent preposition "for".'
        },
        {
          label: 'Collocation with "give" ("should give allowances to")',
          correct: false,
          feedback: 'In natural British English and Cambridge mark schemes, the locked verb-preposition pair is strictly "make allowances for".'
        },
        {
          label: 'Passive voice ("should be made allowances")',
          correct: false,
          feedback: '"The panel" stays the active subject at the front of Sentence 2.'
        }
      ],
      part1: ['should make', 'ought to make'],
      part2: ['allowances for'],
      accepted: ['should make allowances for', 'ought to make allowances for'],
      modelSplit: 'should make // allowances for (4 words)',
      deskNote: 'Notice how "her inexperience" splits "take ... into account" in Sentence 1. Striking the echoes leaves "should take ... into account", which maps straight onto "should make // allowances for" (4 words).'
    },
    {
      id: 16,
      level: 'C2',
      patternId: 4,
      keyword: 'GRANTED',
      s1Tokens: ['Most', 'commuters', 'simply', 'assume', 'that', 'the', 'morning', 'train', 'will', 'arrive', 'punctually.'],
      echoIndices: [0, 1, 5, 6, 7, 8, 9, 10],
      deficitSummary: 'simply assume that',
      pre: 'Most commuters',
      post: 'the morning train will arrive punctually.',
      tenseOptions: [
        {
          label: 'Present simple habit ("take it for granted that")',
          correct: true,
          feedback: 'Correct. Present simple "assume" stays present simple "take" with plural subject "Most commuters".'
        },
        {
          label: 'Past simple ("took it for granted that")',
          correct: false,
          feedback: 'Sentence 1 describes a general present habit ("assume", "will arrive"), so keep "take" in present simple.'
        },
        {
          label: 'Present continuous ("are taking it for granted")',
          correct: false,
          feedback: 'Use plain present simple for a general habit.'
        }
      ],
      voiceOptions: [
        {
          label: 'Dummy object "it" required before a that-clause ("take it for granted that")',
          correct: true,
          feedback: 'Exactly right. Candidates regularly lose 1 mark by dropping "it" before "for granted that".'
        },
        {
          label: 'No dummy object ("take for granted that")',
          correct: false,
          feedback: 'When the object is a full "that"-clause, Cambridge requires the preparatory dummy object "it": "take IT for granted that".'
        },
        {
          label: 'Passive structure ("is taken for granted")',
          correct: false,
          feedback: 'Sentence 2 opens with "Most commuters" as the active subject.'
        }
      ],
      part1: ['take it'],
      part2: ['for granted that', 'for granted'],
      accepted: ['take it for granted that', 'take it for granted'],
      modelSplit: 'take it // for granted that (5 words)',
      deskNote: 'The C2 differentiator here is the tiny dummy pronoun "it". Because a full clause follows ("the morning train will arrive punctually"), anchor the idiom with "take it // for granted that" (5 words).'
    },

    /* --- PATTERN 5: REPORTING VERBS & VERB COMPLEMENTATION (2 C1 + 2 C2) --- */
    {
      id: 17,
      level: 'C1',
      patternId: 5,
      keyword: 'INSISTED',
      s1Tokens: ['Hannah', 'was', 'determined', 'to', 'pay', 'for', "everyone's", 'coffee.'],
      echoIndices: [0, 6, 7],
      deficitSummary: 'was determined to pay for',
      pre: 'Hannah',
      post: "everyone's coffee.",
      tenseOptions: [
        {
          label: 'Past simple reporting verb + preposition + gerund ("insisted on paying for")',
          correct: true,
          feedback: 'Spot on. "Insisted" is already past simple, and every preposition ("on") must be followed by a gerund ("paying").'
        },
        {
          label: 'Past simple + to-infinitive ("insisted to pay for")',
          correct: false,
          feedback: 'One of the most frequent C1 slips: "insist" NEVER takes a to-infinitive. It takes "on + -ing".'
        },
        {
          label: 'Present perfect ("has insisted on paying for")',
          correct: false,
          feedback: 'Sentence 1 is plain past simple ("was determined"), so keep "insisted" in past simple.'
        }
      ],
      voiceOptions: [
        {
          label: 'Active verb complementation: "insist + on + -ing + for"',
          correct: true,
          feedback: 'Exactly. Keep BOTH prepositions: "on" belongs to "insisted", and "for" belongs to "paying".'
        },
        {
          label: 'Single preposition ("insisted on paying") dropping "for"',
          correct: false,
          feedback: 'In English you "pay FOR coffee", not "pay coffee". Keep "for" at the end of your gap.'
        },
        {
          label: 'Passive shift ("was insisted on paying")',
          correct: false,
          feedback: 'Hannah is the active speaker making the insistence.'
        }
      ],
      part1: ['insisted on'],
      part2: ['paying for'],
      accepted: ['insisted on paying for'],
      modelSplit: 'insisted on // paying for (4 words)',
      deskNote: 'Watch the double preposition trap: "insisted" demands "on + -ing", and "pay" demands "for" before "everyone\'s coffee". Together that gives "insisted on // paying for" (4 words).'
    },
    {
      id: 18,
      level: 'C1',
      patternId: 5,
      keyword: 'SUCCEEDED',
      s1Tokens: ['After', 'three', 'tense', 'hours,', 'the', 'engineers', 'managed', 'to', 'restore', 'the', 'power', 'supply.'],
      echoIndices: [0, 1, 2, 3, 4, 5, 9, 10, 11],
      deficitSummary: 'managed to restore',
      pre: 'After three tense hours, the engineers',
      post: 'the power supply.',
      tenseOptions: [
        {
          label: 'Past simple + preposition + gerund ("succeeded in restoring")',
          correct: true,
          feedback: 'Correct. "Managed" (past simple) maps onto unchanged "succeeded" + "in" + gerund ("restoring").'
        },
        {
          label: 'Past simple + to-infinitive ("succeeded to restore")',
          correct: false,
          feedback: '"Manage" takes a to-infinitive, whereas "succeed" strictly takes "in + -ing".'
        },
        {
          label: 'Past perfect ("had succeeded in restoring")',
          correct: false,
          feedback: 'Sentence 1 uses plain past simple ("managed"), and "had succeeded in restoring" shifts the tense unnecessarily.'
        }
      ],
      voiceOptions: [
        {
          label: 'Active verb complementation shift: "manage to + V" -> "succeed in + V-ing"',
          correct: true,
          feedback: 'Spot on. Clean 3-word minimum transformation with zero wasted words.'
        },
        {
          label: 'Preposition "at" ("succeeded at restoring")',
          correct: false,
          feedback: 'Standard Cambridge complementation is strictly "succeed IN doing something".'
        },
        {
          label: 'Passive complement ("succeeded in being restored")',
          correct: false,
          feedback: 'The engineers restored the power supply actively.'
        }
      ],
      part1: ['succeeded in'],
      part2: ['restoring'],
      accepted: ['succeeded in restoring'],
      modelSplit: 'succeeded in // restoring (3 words)',
      deskNote: 'A tight 3-word C1 check. Never let "managed to restore" pull you into writing "succeeded to restore": pair "succeeded" with "in" + gerund ("succeeded in // restoring").'
    },
    {
      id: 19,
      level: 'C2',
      patternId: 5,
      keyword: 'DISSUADED',
      s1Tokens: ['My', 'colleague', 'convinced', 'me', 'not', 'to', 'sign', 'the', 'short-term', 'contract.'],
      echoIndices: [0, 1, 7, 8, 9],
      deficitSummary: 'convinced me not to sign',
      pre: 'My colleague',
      post: 'the short-term contract.',
      tenseOptions: [
        {
          label: 'Past simple verb + object + "from" + gerund ("dissuaded me from signing")',
          correct: true,
          feedback: 'Spot on. "Dissuaded" already carries the negative meaning of "convinced ... not to", followed by "from + -ing".'
        },
        {
          label: 'Negative infinitive ("dissuaded me not to sign")',
          correct: false,
          feedback: '"Dissuade" does not take "not to + infinitive". It takes "object + from + gerund".'
        },
        {
          label: 'Double negative ("dissuaded me from not signing")',
          correct: false,
          feedback: 'Adding "not" after "dissuaded ... from" reverses the meaning completely!'
        }
      ],
      voiceOptions: [
        {
          label: 'Active negative-polarity verb: "dissuade + object + from + -ing"',
          correct: true,
          feedback: 'Exactly right. Like "prevent" and "discourage", "dissuade" absorbs the "not" and pairs with "from + gerund".'
        },
        {
          label: 'Preposition "against" ("dissuaded me against signing")',
          correct: false,
          feedback: 'We "advise against", but we always "dissuade someone FROM doing something".'
        },
        {
          label: 'Passive shift ("was dissuaded from signing")',
          correct: false,
          feedback: 'Sentence 2 keeps "My colleague" as the active subject.'
        }
      ],
      part1: ['dissuaded me'],
      part2: ['from signing'],
      accepted: ['dissuaded me from signing'],
      modelSplit: 'dissuaded me // from signing (4 words)',
      deskNote: 'Notice how "not" disappears completely! "Dissuade" carries built-in negative polarity and pairs strictly with "object + from + -ing": "dissuaded me // from signing" (4 words).'
    },
    {
      id: 20,
      level: 'C2',
      patternId: 5,
      keyword: 'ATTRIBUTED',
      s1Tokens: ['The', 'curator', 'said', 'sunlight', 'had', 'caused', 'the', 'fading', 'of', 'the', 'watercolour.'],
      echoIndices: [0, 1, 6, 7, 8, 9, 10],
      deficitSummary: 'said sunlight had caused',
      pre: 'The fading of the watercolour',
      post: 'by the curator.',
      tenseOptions: [
        {
          label: 'Past simple passive ("was attributed to sunlight")',
          correct: true,
          feedback: 'Correct. "The curator said" is past simple, so the passive reporting/causal verb is singular past simple "was attributed".'
        },
        {
          label: 'Present simple passive ("is attributed to sunlight")',
          correct: false,
          feedback: 'Sentence 1 uses past "said", so keep the attribution in the past ("was attributed").'
        },
        {
          label: 'Past perfect passive ("had been attributed to sunlight")',
          correct: false,
          feedback: 'The fading happened earlier ("had caused"), not the curator\'s statement ("said"). Match "said" with past simple "was attributed".'
        }
      ],
      voiceOptions: [
        {
          label: 'Passive causal complementation: "Effect + was attributed + to + Cause"',
          correct: true,
          feedback: 'Spot on. "The fading of the watercolour" moves to the front and "by the curator" closes the sentence, locking in passive "was attributed to sunlight".'
        },
        {
          label: 'Preposition "by" for cause ("was attributed by sunlight")',
          correct: false,
          feedback: 'Always attribute an effect TO a cause ("attributed TO sunlight"), with "by" reserved for the person ("by the curator").'
        },
        {
          label: 'Active verb ("attributed sunlight to")',
          correct: false,
          feedback: '"The fading" cannot attribute anything, and "by the curator" signals passive voice.'
        }
      ],
      part1: ['was attributed'],
      part2: ['to sunlight'],
      accepted: ['was attributed to sunlight'],
      modelSplit: 'was attributed // to sunlight (4 words)',
      deskNote: 'Spot the passive cue "by the curator" at the end of Sentence 2. Promote the effect ("The fading of the watercolour") and link it to the cause with "to": "was attributed // to sunlight" (4 words).'
    },

    /* --- PATTERN 6: COMPARATIVE, CONCESSION & RESULT CLAUSES (2 C1 + 2 C2) --- */
    {
      id: 21,
      level: 'C1',
      patternId: 6,
      keyword: 'MATTER',
      s1Tokens: ['Even', 'if', 'the', 'trail', 'looks', 'simple,', 'hikers', 'must', 'pack', 'a', 'waterproof', 'map.'],
      echoIndices: [4, 6, 7, 8, 9, 10, 11],
      deficitSummary: 'Even if the trail ... simple,',
      pre: '',
      post: 'looks, hikers must pack a waterproof map.',
      tenseOptions: [
        {
          label: 'Present simple preserved ("No matter how + adjective + subject" before "looks")',
          correct: true,
          feedback: 'Spot on. "Looks" stays outside the gap in present simple; your job is fronting the adjective right after "how".'
        },
        {
          label: 'Past simple shift ("No matter how simple the trail looked")',
          correct: false,
          feedback: '"Looks" is already printed after the gap, so do not repeat or backshift the verb.'
        },
        {
          label: 'Modal "might" inserted ("No matter how simple it might")',
          correct: false,
          feedback: 'Sentence 2 continues directly with "looks" (singular present), which requires the subject "the trail" right before it.'
        }
      ],
      voiceOptions: [
        {
          label: 'Concessive adjective fronting: "No matter how + [Adjective] + [Subject]"',
          correct: true,
          feedback: 'Exactly. Pull "simple" immediately after "how", followed by the subject "the trail" directly before "looks".'
        },
        {
          label: 'Unfronted adjective order ("No matter how the trail simple")',
          correct: false,
          feedback: 'After "No matter how", the adjective MUST sit directly beside "how": "how simple the trail".'
        },
        {
          label: 'Using "what" instead of "how" ("No matter what simple the trail")',
          correct: false,
          feedback: 'Use "how" before an adjective ("how simple"), never "what".'
        }
      ],
      part1: ['no matter how'],
      part2: ['simple the trail'],
      accepted: ['no matter how simple the trail'],
      modelSplit: 'No matter how // simple the trail (6 words)',
      deskNote: 'Six crisp words. Look directly after the gap: "looks" needs its subject ("the trail") right in front of it, while "No matter how" pulls the adjective "simple" forward: "No matter how // simple the trail".'
    },
    {
      id: 22,
      level: 'C1',
      patternId: 6,
      keyword: 'NOWHERE',
      s1Tokens: ['This', 'coastal', 'route', 'is', 'far', 'less', 'crowded', 'than', 'the', 'motorway.'],
      echoIndices: [0, 1, 2, 3, 8, 9],
      deficitSummary: 'far less crowded than',
      pre: 'This coastal route is',
      post: 'the motorway.',
      tenseOptions: [
        {
          label: 'Present state unchanged: emphatic negative equative ("nowhere near as + adj + as")',
          correct: true,
          feedback: 'Correct. "Is" is already in Sentence 2; replace "far less ... than" with the full equative frame "nowhere near as crowded as".'
        },
        {
          label: 'Comparative "than" kept ("nowhere near crowded than")',
          correct: false,
          feedback: '"Nowhere near" never takes "than". It always pairs with "as + adjective + as".'
        },
        {
          label: 'Past tense shift ("was nowhere near as crowded")',
          correct: false,
          feedback: '"Is" is already printed before the gap, so do not add another verb.'
        }
      ],
      voiceOptions: [
        {
          label: 'Degree modifier + full equative comparison ("nowhere near // as crowded as")',
          correct: true,
          feedback: 'Spot on. Because neither "as" appears outside the gap, include BOTH "as" markers around "crowded".'
        },
        {
          label: 'Single "as" ("nowhere near crowded as")',
          correct: false,
          feedback: 'Never drop the first "as" in the equative frame: it must be "as crowded as".'
        },
        {
          label: 'Reversed subject comparison ("nowhere near as quiet as")',
          correct: false,
          feedback: 'Keep the exact adjective "crowded" from Sentence 1 so the meaning stays identical.'
        }
      ],
      part1: ['nowhere near'],
      part2: ['as crowded as'],
      accepted: ['nowhere near as crowded as'],
      modelSplit: 'nowhere near // as crowded as (5 words)',
      deskNote: 'Always check whether either "as" is printed outside the gap. Here neither is, so build the complete 5-word frame: "nowhere near // as crowded as".'
    },
    {
      id: 23,
      level: 'C2',
      patternId: 6,
      keyword: 'MUCH',
      s1Tokens: ['Although', 'I', 'admire', 'his', 'brushwork,', 'I', 'would', 'not', 'hang', 'that', 'canvas', 'at', 'home.'],
      echoIndices: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      deficitSummary: 'Although I admire',
      pre: '',
      post: 'his brushwork, I would not hang that canvas at home.',
      tenseOptions: [
        {
          label: 'Present simple preserved ("Much as + I + admire")',
          correct: true,
          feedback: 'Spot on. "Admire" stays in present simple inside the fronted concessive clause.'
        },
        {
          label: 'Past simple shift ("Much as I admired")',
          correct: false,
          feedback: 'Sentence 1 uses present "admire", so keep the present tense.'
        },
        {
          label: 'Gerund frame ("Much as admiring")',
          correct: false,
          feedback: '"Much as" introduces a full subject + verb clause ("I admire"), never a bare gerund.'
        }
      ],
      voiceOptions: [
        {
          label: 'Fronted concessive frame ("Much as + Subject + Verb") with NO inversion',
          correct: true,
          feedback: 'Exactly right. Unlike negative adverbs, "Much as" keeps normal subject-verb word order ("I admire").'
        },
        {
          label: 'Auxiliary inversion ("Much as do I admire")',
          correct: false,
          feedback: 'Do not over-invert! "Much as" takes normal statement word order ("Much as I admire").'
        },
        {
          label: 'Prepositional swap ("Much of my admiration for")',
          correct: false,
          feedback: 'That clashes with "his brushwork" and loses the clean C2 concessive clause.'
        }
      ],
      part1: ['much as', 'as much as'],
      part2: ['i admire'],
      accepted: ['much as i admire', 'as much as i admire'],
      modelSplit: 'Much as // I admire (4 words)',
      deskNote: 'A classic C2 Proficiency concessive opener for verbs of attitude (admire, respect, enjoy). Keep statement word order with no inversion: "Much as // I admire" (4 words; "As much as I admire" is also accepted at 5 words).'
    },
    {
      id: 24,
      level: 'C2',
      patternId: 6,
      keyword: 'SO',
      s1Tokens: ['The', 'cello', 'solo', 'was', 'so', 'moving', 'that', 'nobody', 'applauded', 'for', 'several', 'seconds.'],
      echoIndices: [6, 7, 8, 9, 10, 11],
      deficitSummary: 'The cello solo was so moving',
      pre: '',
      post: 'that nobody applauded for several seconds.',
      tenseOptions: [
        {
          label: 'Past simple inversion ("So + adjective + was + subject")',
          correct: true,
          feedback: 'Spot on. "Was" matches past simple "applauded" and moves directly in front of "the cello solo".'
        },
        {
          label: 'Present simple inversion ("So + adjective + is + subject")',
          correct: false,
          feedback: 'Sentence 1 is past simple ("was", "applauded"), so keep "was".'
        },
        {
          label: 'Auxiliary "did" added ("So moving did the cello solo be")',
          correct: false,
          feedback: 'The verb BE ("was") inverts directly on its own without "did".'
        }
      ],
      voiceOptions: [
        {
          label: 'Fronted result inversion: "So + [Adjective] + BE + [Subject]"',
          correct: true,
          feedback: 'Exactly right. Pulling "So moving" to the start triggers direct inversion with "was the cello solo".'
        },
        {
          label: 'Normal subject-verb order ("So moving the cello solo was")',
          correct: false,
          feedback: 'Fronting "So + adjective" at the start of a result clause requires inversion ("was the cello solo").'
        },
        {
          label: 'Nominalisation with "Such" ("Such moving was the cello solo")',
          correct: false,
          feedback: 'The keyword is SO (unchanged), and "so" modifies an adjective ("So moving"), not a noun.'
        }
      ],
      part1: ['so moving'],
      part2: ['was the cello solo'],
      accepted: ['so moving was the cello solo'],
      modelSplit: 'So moving // was the cello solo (6 words)',
      deskNote: 'Compare "Such was + [Noun]" with "So + [Adjective] + BE + [Subject]". Front "So moving" and invert "was" ahead of the noun phrase: "So moving // was the cello solo" (6 words).'
    },

    /* --- EXPANSION BANK: +2 AUTHENTIC ITEMS PER CORE PATTERN (1 C1 + 1 C2 EACH) --- */
    {
      id: 25,
      level: 'C1',
      patternId: 1,
      keyword: 'THOUGHT',
      s1Tokens: ['Archaeologists', 'think', 'that', 'the', 'bronze', 'brooch', 'dates', 'back', 'to', 'the', 'ninth', 'century.'],
      echoIndices: [3, 4, 5, 7, 8, 9, 10, 11],
      deficitSummary: 'Archaeologists think that ... dates',
      pre: 'The bronze brooch',
      post: 'back to the ninth century.',
      tenseOptions: [
        {
          label: 'Present reporting + present state (is thought + to + base verb)',
          correct: true,
          feedback: 'Spot on. Both "think" and "dates" are present simple, so match them with present passive "is thought" plus the simple infinitive "to date".'
        },
        {
          label: 'Past reporting + simple infinitive (was thought + to date)',
          correct: false,
          feedback: 'Check Sentence 1: archaeologists still "think" this today (present simple), so keep the passive reporting verb in the present ("is thought").'
        },
        {
          label: 'Present reporting + perfect infinitive (is thought + to have dated)',
          correct: false,
          feedback: 'Because "dates back to" describes a permanent present fact about the brooch, use the simple infinitive "to date".'
        }
      ],
      voiceOptions: [
        {
          label: 'Passive reporting shift: "The bronze brooch" becomes the subject ("is thought to date")',
          correct: true,
          feedback: 'Exactly right. Promoting "The bronze brooch" drops "Archaeologists" and leaves a clean 4-word passive reporting clause.'
        },
        {
          label: 'Active verb with "that" ("thought that it dates")',
          correct: false,
          feedback: 'A brooch cannot think, and the unchanged keyword THOUGHT must sit inside a passive reporting phrase.'
        },
        {
          label: 'Double passive ("is thought to be dated")',
          correct: false,
          feedback: 'The phrasal verb "date back to" is active, so keep the infinitive active ("to date").'
        }
      ],
      part1: ['is thought'],
      part2: ['to date'],
      accepted: ['is thought to date'],
      modelSplit: 'is thought // to date (4 words)',
      deskNote: 'Striking out "the bronze brooch" and "back to the ninth century" leaves present "think" plus present "dates". Keep THOUGHT unchanged in the personal passive: "is thought // to date" (4 words).'
    },
    {
      id: 26,
      level: 'C2',
      patternId: 1,
      keyword: 'ALLEGED',
      s1Tokens: ['Investigators', 'alleged', 'that', 'the', 'former', 'treasurer', 'had', 'concealed', 'several', 'offshore', 'accounts.'],
      echoIndices: [3, 4, 5, 8, 9, 10],
      deficitSummary: 'Investigators alleged that ... had concealed',
      pre: 'The former treasurer',
      post: 'several offshore accounts.',
      tenseOptions: [
        {
          label: 'Past reporting + earlier completed action (was alleged + to have + past participle)',
          correct: true,
          feedback: 'Spot on. Past "alleged" pairs with the earlier past perfect "had concealed" via the perfect infinitive "to have concealed".'
        },
        {
          label: 'Present reporting + simple infinitive (is alleged + to conceal)',
          correct: false,
          feedback: 'That loses both the past reporting verb ("alleged") and the earlier completed timeframe ("had concealed").'
        },
        {
          label: 'Past reporting + simple infinitive (was alleged + to conceal)',
          correct: false,
          feedback: 'Because the concealment happened before the investigators made the allegation, you need the perfect infinitive "to have concealed".'
        }
      ],
      voiceOptions: [
        {
          label: 'Passive reporting verb + active perfect infinitive ("was alleged to have concealed")',
          correct: true,
          feedback: 'Exactly right. "The former treasurer" takes passive "was alleged", while remaining the active doer of "concealed".'
        },
        {
          label: 'Double passive ("was alleged to have been concealed")',
          correct: false,
          feedback: 'The treasurer concealed the accounts, not the other way round, so keep the second verb active.'
        },
        {
          label: 'Impersonal "It" frame ("It was alleged that")',
          correct: false,
          feedback: 'Sentence 2 already opens with "The former treasurer", so build a personal passive reporting frame directly after the subject.'
        }
      ],
      part1: ['was alleged'],
      part2: ['to have concealed'],
      accepted: ['was alleged to have concealed'],
      modelSplit: 'was alleged // to have concealed (5 words)',
      deskNote: 'Classic C2 two-tier timeline: past simple reporting ("alleged") paired with an earlier past perfect action ("had concealed") produces "was alleged // to have concealed" (5 words).'
    },
    {
      id: 27,
      level: 'C1',
      patternId: 2,
      keyword: 'SOONER',
      s1Tokens: ['The', 'moment', 'we', 'arrived,', 'the', 'fire', 'alarm', 'went', 'off.'],
      echoIndices: [4, 5, 6, 7, 8],
      deficitSummary: 'The moment we arrived,',
      pre: 'No',
      post: 'the fire alarm went off.',
      tenseOptions: [
        {
          label: 'Past perfect inversion + correlative "than" ("sooner had we arrived than")',
          correct: true,
          feedback: 'Spot on. "No sooner" pairs with past perfect inversion ("had we arrived") and strictly takes "than" (never "when").'
        },
        {
          label: 'Uninverted past perfect ("sooner we had arrived than")',
          correct: false,
          feedback: 'Because "No sooner" sits at the start of Sentence 2, auxiliary-subject inversion ("had we") is mandatory.'
        },
        {
          label: 'Past perfect inversion with "when" ("sooner had we arrived when")',
          correct: false,
          feedback: 'Watch the C1 correlative pair: "Hardly ... when", but ALWAYS "No sooner ... than".'
        }
      ],
      voiceOptions: [
        {
          label: 'Fronted negative comparative ("No sooner") + auxiliary inversion + "than"',
          correct: true,
          feedback: 'Exactly right. Lock both halves together: inverted auxiliary ("sooner had we") and the comparative linker ("arrived than").'
        },
        {
          label: 'Simple comparative without inversion ("sooner than we arrived")',
          correct: false,
          feedback: 'That breaks the fixed negative inversion frame and reverses the time sequence.'
        },
        {
          label: 'Passive shift ("sooner was arrived than")',
          correct: false,
          feedback: '"Arrive" is intransitive and cannot be made passive; keep "we" as the active subject.'
        }
      ],
      part1: ['sooner had we', 'sooner did we'],
      part2: ['arrived than', 'arrive than'],
      accepted: ['sooner had we arrived than', 'sooner did we arrive than'],
      modelSplit: 'sooner had we // arrived than (5 words)',
      deskNote: 'Two classic C1 checks in five words: invert the auxiliary after "No sooner" ("had we arrived" or "did we arrive") and close the gap with "than", never "when".'
    },
    {
      id: 28,
      level: 'C2',
      patternId: 2,
      keyword: 'HAD',
      s1Tokens: ['Without', 'the', "pilot's", 'calm', 'response,', 'the', 'landing', 'would', 'have', 'ended', 'in', 'disaster.'],
      echoIndices: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      deficitSummary: 'Without',
      pre: '',
      post: "the pilot's calm response, the landing would have ended in disaster.",
      tenseOptions: [
        {
          label: 'Inverted third conditional ("Had it not been for")',
          correct: true,
          feedback: 'Spot on. "Would have ended" confirms a past third conditional, and uncontracted "Had it not been for" replaces "Without" cleanly in 5 words.'
        },
        {
          label: 'Contracted negative inversion ("Hadn\'t it been for")',
          correct: false,
          feedback: 'Two errors at once: never contract negative inverted conditionals ("Had it not..."), and "hadn\'t" alters the unchanged keyword HAD.'
        },
        {
          label: 'Present unreal inversion ("Were it not for")',
          correct: false,
          feedback: 'That drops the keyword HAD and shifts the clause out of the past third-conditional timeframe.'
        }
      ],
      voiceOptions: [
        {
          label: 'Preposition ("Without") -> Formal inverted conditional clause ("Had it not been for")',
          correct: true,
          feedback: 'Exactly right. Single-word "Without" expands into the fixed 5-word C2 inversion "Had it not // been for".'
        },
        {
          label: 'Dummy subject dropped ("Had not been for")',
          correct: false,
          feedback: 'Never drop the dummy subject "it": the inverted third-conditional frame is strictly "Had IT not been for".'
        },
        {
          label: 'Active subject clause ("Had the pilot not responded")',
          correct: false,
          feedback: 'Look directly after the gap: "the pilot\'s calm response" is already printed as a noun phrase, so the gap must end with the preposition "for".'
        }
      ],
      part1: ['had it not', 'if it had not'],
      part2: ['been for'],
      accepted: ['had it not been for', 'if it had not been for'],
      modelSplit: 'Had it not // been for (5 words)',
      deskNote: 'Only one single word ("Without") survives Step 1! Look at the main clause ("would have ended") for the past third-conditional cue, then keep "not" uncontracted after the subject: "Had it not // been for" (5 words).'
    },
    {
      id: 29,
      level: 'C1',
      patternId: 3,
      keyword: 'THOUGH',
      s1Tokens: ['You', 'would', 'think', 'Claire', 'knew', 'every', 'street', 'in', 'Belfast', 'from', 'the', 'way', 'she', 'drives.'],
      echoIndices: [3, 5, 6, 7, 8, 13],
      deficitSummary: 'You would think ... knew ... from the way she',
      pre: 'Claire drives',
      post: 'every street in Belfast.',
      tenseOptions: [
        {
          label: 'Unreal past simple after "as though" ("as though she knew")',
          correct: true,
          feedback: 'Spot on. Sentence 1 signals a counterfactual impression ("You would think ... knew"), so pair "as though" with the unreal past "she knew".'
        },
        {
          label: 'Present simple ("as though she knows")',
          correct: false,
          feedback: 'Stick to the unreal past "knew" already given in Sentence 1 to signal a counterfactual comparison cleanly at C1.'
        },
        {
          label: 'Conditional "would know" ("as though she would know")',
          correct: false,
          feedback: 'Do not put "would" inside the "as though" clause here; use plain unreal past simple ("knew").'
        }
      ],
      voiceOptions: [
        {
          label: 'Hypothetical manner clause ("as though + Subject + Unreal Past")',
          correct: true,
          feedback: 'Exactly right. "Claire drives" moves to the front, and "as though // she knew" links cleanly to "every street in Belfast".'
        },
        {
          label: 'Concessive opener ("even though she knew")',
          correct: false,
          feedback: '"Even though" expresses contrast ("although"), completely changing the meaning of "You would think...".'
        },
        {
          label: 'Bare participle ("as though knowing")',
          correct: false,
          feedback: 'Use the full finite clause ("she knew") to match the counterfactual past frame.'
        }
      ],
      part1: ['as though'],
      part2: ['she knew'],
      accepted: ['as though she knew'],
      modelSplit: 'as though // she knew (4 words)',
      deskNote: 'Whenever Sentence 1 opens with "You would think..." followed by a past form ("knew"), test the unreal past conjunction "as though" (or "as if"): "as though // she knew" (4 words).'
    },
    {
      id: 30,
      level: 'C2',
      patternId: 3,
      keyword: 'WERE',
      s1Tokens: ['I', 'regret', 'not', 'being', 'fluent', 'enough', 'to', 'translate', 'the', 'speech', 'myself.'],
      echoIndices: [0, 5, 6, 7, 8, 9, 10],
      deficitSummary: 'regret not being fluent',
      pre: 'I',
      post: 'enough to translate the speech myself.',
      tenseOptions: [
        {
          label: 'Present unreal wish using formal past subjunctive ("wish I were fluent")',
          correct: true,
          feedback: 'Spot on. Regretting a present lack of fluency triggers "wish + I + were" (formal C2 subjunctive, keeping WERE completely unchanged).'
        },
        {
          label: 'Past perfect wish ("wish I had been fluent")',
          correct: false,
          feedback: 'That drops the keyword WERE and shifts a present limitation into a finished past event.'
        },
        {
          label: 'Negative wish ("wish I were not fluent")',
          correct: false,
          feedback: 'Watch the polarity flip: Sentence 1 says "regret NOT being fluent", so the wish itself must be affirmative.'
        }
      ],
      voiceOptions: [
        {
          label: 'Negative regret flipped into affirmative unreal subjunctive ("wish I were fluent")',
          correct: true,
          feedback: 'Exactly right. Notice how "I" is printed before the gap, so you still repeat subject "I" inside the wish clause: "wish I // were fluent".'
        },
        {
          label: 'Omitted second subject ("wish were fluent")',
          correct: false,
          feedback: '"Wish" requires an explicit subject inside its finite clause ("I wish I were...").'
        },
        {
          label: 'Exclamatory "If only" ("If only I were fluent")',
          correct: false,
          feedback: 'Check Sentence 2 before the gap: "I" is already printed there, so "I If only..." is ungrammatical.'
        }
      ],
      part1: ['wish i', 'really wish i', 'only wish i'],
      part2: ['were fluent'],
      accepted: ['wish i were fluent', 'really wish i were fluent', 'only wish i were fluent'],
      modelSplit: 'wish I // were fluent (4 words)',
      deskNote: 'Two C2 details work together here: flip negative "regret not being" into an affirmative wish, and use the formal subjunctive "were" with "I": "wish I // were fluent" (4 words; adding "really" or "only" also stays at 5 words).'
    },
    {
      id: 31,
      level: 'C1',
      patternId: 4,
      keyword: 'INTENTION',
      s1Tokens: ['Daniel', 'definitely', 'does', 'not', 'plan', 'to', 'resign', 'before', 'the', 'merger', 'is', 'finalised.'],
      echoIndices: [0, 7, 8, 9, 10, 11],
      deficitSummary: 'definitely does not plan to resign',
      pre: 'Daniel',
      post: 'before the merger is finalised.',
      tenseOptions: [
        {
          label: 'Present simple singular + preposition + gerund ("has no intention of resigning")',
          correct: true,
          feedback: 'Spot on. Singular present "does not plan" aligns with "has no intention", and preposition "of" requires the gerund "resigning".'
        },
        {
          label: 'To-infinitive after noun ("has no intention to resign")',
          correct: false,
          feedback: 'Cambridge specifically tests the locked collocation "have no intention OF + -ing", not "to + infinitive".'
        },
        {
          label: 'Past simple ("had no intention of resigning")',
          correct: false,
          feedback: 'Sentence 1 is present simple ("does not plan", "is finalised"), so keep "has" in the present.'
        }
      ],
      voiceOptions: [
        {
          label: 'Fixed nominal idiom: "not plan to + V" -> "have no intention of + V-ing"',
          correct: true,
          feedback: 'Exactly right. Every piece of the idiom clicks into place cleanly in five words.'
        },
        {
          label: 'Using "makes no intention" ("makes no intention of resigning")',
          correct: false,
          feedback: 'In natural British English and Cambridge mark schemes, the verb is strictly "have" ("has no intention of").'
        },
        {
          label: 'Passive shift ("is no intention of resigning")',
          correct: false,
          feedback: 'Sentence 2 starts with "Daniel", so keep him as the active subject of "has".'
        }
      ],
      part1: ['has no intention'],
      part2: ['of resigning'],
      accepted: ['has no intention of resigning'],
      modelSplit: 'has no intention // of resigning (5 words)',
      deskNote: 'One of the highest-frequency C1 Advanced frames. Pair singular present "has no intention" with "of + -ing" (never "to resign"): "has no intention // of resigning" (5 words).'
    },
    {
      id: 32,
      level: 'C2',
      patternId: 4,
      keyword: 'POINT',
      s1Tokens: ['We', 'were', 'just', 'about', 'to', 'lock', 'the', 'library', 'doors', 'when', 'the', 'last', 'student', 'ran', 'in.'],
      echoIndices: [0, 1, 6, 7, 8, 9, 10, 11, 12, 13, 14],
      deficitSummary: 'just about to lock',
      pre: 'We were',
      post: 'the library doors when the last student ran in.',
      tenseOptions: [
        {
          label: 'Past continuous anchor ("were") + fixed prepositional phrase + gerund ("on the point of locking")',
          correct: true,
          feedback: 'Spot on. "We were" is already printed before the gap, so complete the immediate-future idiom with "on the point of locking".'
        },
        {
          label: 'To-infinitive after "point" ("on the point to lock")',
          correct: false,
          feedback: 'Unlike "about to lock", the nominal idiom takes the preposition "of" plus a gerund ("of locking").'
        },
        {
          label: 'Missing article ("on point of locking")',
          correct: false,
          feedback: 'Never drop the definite article "the": the fixed C2 phrase is strictly "on THE point of + -ing".'
        }
      ],
      voiceOptions: [
        {
          label: 'Fixed prepositional idiom: "be about to + V" -> "be on the point of + V-ing"',
          correct: true,
          feedback: 'Exactly right. Both halves earn 1 mark each: "on the point" // "of locking".'
        },
        {
          label: 'Wrong preposition ("at the point of locking")',
          correct: false,
          feedback: 'Use "on the point of" (just like "on the verge of") to mean "just about to".'
        },
        {
          label: 'Passive gerund ("on the point of being locked")',
          correct: false,
          feedback: '"We" were doing the locking, so keep the gerund active ("locking").'
        }
      ],
      part1: ['on the point', 'just on the point'],
      part2: ['of locking'],
      accepted: ['on the point of locking', 'just on the point of locking'],
      modelSplit: 'on the point // of locking (5 words)',
      deskNote: 'Watch the shift in verb complementation: "about to lock" uses an infinitive, whereas "on the point of locking" locks in the definite article "the", preposition "of", and gerund "locking" (5 words; adding "just" still fits at 6 words).'
    },
    {
      id: 33,
      level: 'C1',
      patternId: 5,
      keyword: 'ACCUSED',
      s1Tokens: ['The', 'inspector', 'claimed', 'that', 'the', 'contractor', 'had', 'used', 'substandard', 'timber', 'on', 'the', 'roof.'],
      echoIndices: [0, 1, 8, 9, 10, 11, 12],
      deficitSummary: 'claimed that the contractor had used',
      pre: 'The inspector',
      post: 'substandard timber on the roof.',
      tenseOptions: [
        {
          label: 'Past simple reporting verb + object + "of" + gerund ("accused the contractor of using / of having used")',
          correct: true,
          feedback: 'Spot on. Both the simple gerund ("of using", 5 words) and the perfect gerund ("of having used", 6 words) sit cleanly inside the exam limit.'
        },
        {
          label: 'Clause with "that" ("accused that the contractor used")',
          correct: false,
          feedback: '"Accuse" never takes a "that"-clause. It strictly takes "person + of + -ing".'
        },
        {
          label: 'Infinitive frame ("accused the contractor to use")',
          correct: false,
          feedback: 'Preposition "of" plus gerund is mandatory after "accuse someone".'
        }
      ],
      voiceOptions: [
        {
          label: 'Active reporting complementation: "accuse + [person] + of + -ing"',
          correct: true,
          feedback: 'Exactly right. Keep "the contractor" as the direct object right after "accused", then link the offence with "of".'
        },
        {
          label: 'Preposition "for" ("accused the contractor for using")',
          correct: false,
          feedback: 'We "blame someone FOR", but we ALWAYS "accuse someone OF".'
        },
        {
          label: 'Passive shift ("was accused by the contractor")',
          correct: false,
          feedback: 'Check who made the claim: "The inspector" is the active subject at the front of Sentence 2.'
        }
      ],
      part1: ['accused the contractor'],
      part2: ['of using', 'of having used'],
      accepted: ['accused the contractor of using', 'accused the contractor of having used'],
      modelSplit: 'accused the contractor // of using (5 words)',
      deskNote: 'Do not confuse "blame someone for" with "accuse someone of". Both "accused the contractor // of using" (5 words) and "accused the contractor // of having used" (6 words) earn full 2/2 marks.'
    },
    {
      id: 34,
      level: 'C2',
      patternId: 5,
      keyword: 'OBJECTED',
      s1Tokens: ['Residents', 'complained', 'that', 'they', 'were', 'excluded', 'from', 'the', 'planning', 'consultation.'],
      echoIndices: [0, 6, 7, 8, 9],
      deficitSummary: 'complained that they were excluded',
      pre: 'Residents',
      post: 'from the planning consultation.',
      tenseOptions: [
        {
          label: 'Past simple + preposition "to" + passive gerund ("objected to being excluded")',
          correct: true,
          feedback: 'Spot on. Here "to" is a preposition (not an infinitive marker), so it requires the passive gerund "being excluded" (or "having been excluded").'
        },
        {
          label: 'Passive to-infinitive ("objected to be excluded")',
          correct: false,
          feedback: 'Classic C2 trap! Because "to" belongs to the verb "object to", it behaves as a preposition and MUST take "-ing", never a bare infinitive.'
        },
        {
          label: 'Active gerund ("objected to excluding")',
          correct: false,
          feedback: 'Residents did not exclude anyone; they WERE excluded, so keep passive voice via "being excluded".'
        }
      ],
      voiceOptions: [
        {
          label: 'Prepositional verb + passive gerund ("objected to // being excluded")',
          correct: true,
          feedback: 'Exactly right. Same grammatical family as "look forward to + -ing" and "be used to + -ing", combined with a passive gerund.'
        },
        {
          label: 'Clause with "that" ("objected that they were excluded")',
          correct: false,
          feedback: 'Although "object that" exists in formal legal prose, "objected to being excluded" is the tight 4-word Cambridge C2 target.'
        },
        {
          label: 'Preposition "against" ("objected against being excluded")',
          correct: false,
          feedback: 'In standard English, the fixed complement is strictly "object TO", never "object against".'
        }
      ],
      part1: ['objected to'],
      part2: ['being excluded', 'having been excluded'],
      accepted: ['objected to being excluded', 'objected to having been excluded'],
      modelSplit: 'objected to // being excluded (4 words)',
      deskNote: 'Two C2 hurdles packed into four words: treat "to" after "objected" as a preposition (requiring "-ing"), and preserve the passive meaning of "were excluded" with "being excluded" (or "having been excluded" at 5 words).'
    },
    {
      id: 35,
      level: 'C1',
      patternId: 6,
      keyword: 'SUCH',
      s1Tokens: ['The', 'exhibition', 'was', 'so', 'popular', 'that', 'queues', 'stretched', 'round', 'the', 'corner.'],
      echoIndices: [6, 7, 8, 9, 10],
      deficitSummary: 'The exhibition was so popular that',
      pre: 'It was',
      post: 'queues stretched round the corner.',
      tenseOptions: [
        {
          label: 'Past simple preserved ("It was" + "such a popular exhibition that")',
          correct: true,
          feedback: 'Spot on. "It was" is already printed before the gap; rebuild the noun phrase with "such a + adjective + singular countable noun + that".'
        },
        {
          label: 'Dropping the indefinite article ("such popular exhibition that")',
          correct: false,
          feedback: '"Exhibition" is a singular countable noun, so you MUST include "a" right after "such": "such A popular exhibition".'
        },
        {
          label: 'Wrong article order ("a such popular exhibition that")',
          correct: false,
          feedback: 'Always put "such" BEFORE "a/an": "such a popular exhibition".'
        }
      ],
      voiceOptions: [
        {
          label: 'Result clause shift: "so + adj + that" -> "such + a + adj + noun + that"',
          correct: true,
          feedback: 'Exactly right. Keep the exact noun "exhibition" from Sentence 1 and close the gap with "that" before "queues".'
        },
        {
          label: 'Dropping "that" before the result clause ("such a popular exhibition")',
          correct: false,
          feedback: 'Check Sentence 2 after the gap: "that" is not printed before "queues", so include it at the end of your 5-word answer.'
        },
        {
          label: 'Fronted inversion ("such was the popular exhibition")',
          correct: false,
          feedback: 'Sentence 2 already opens with "It was", so keep normal statement word order.'
        }
      ],
      part1: ['such a popular'],
      part2: ['exhibition that'],
      accepted: ['such a popular exhibition that'],
      modelSplit: 'such a popular // exhibition that (5 words)',
      deskNote: 'Check two tiny words that cost easy marks: the indefinite article "a" before the singular countable noun ("such a popular exhibition") and the conjunction "that" before "queues" (5 words).'
    },
    {
      id: 36,
      level: 'C2',
      patternId: 6,
      keyword: 'MIGHT',
      s1Tokens: ['Even', 'though', 'he', 'tried', 'very', 'hard', 'to', 'loosen', 'the', 'rusted', 'bolt,', 'Callum', 'failed.'],
      echoIndices: [6, 7, 8, 9, 10, 11, 12],
      deficitSummary: 'Even though he tried very hard',
      pre: '',
      post: 'to loosen the rusted bolt, Callum failed.',
      tenseOptions: [
        {
          label: 'Fronted bare-verb concession + past modal ("Try as he might")',
          correct: true,
          feedback: 'Spot on. "Try as he might" uses the bare infinitive "Try" at the front paired with past modal "might" to match past simple "failed".'
        },
        {
          label: 'Past verb fronted ("Tried as he might")',
          correct: false,
          feedback: 'Because modal "might" already carries the tense, the fronted lexical verb must stay in its bare base form: "Try as he might".'
        },
        {
          label: 'Present modal ("Try as he may")',
          correct: false,
          feedback: 'Sentence 1 is in the past ("tried", "failed") and the unchanged keyword is MIGHT, so use "might".'
        }
      ],
      voiceOptions: [
        {
          label: 'C2 fronted concessive verb frame: "[Base Verb] + as + [Subject] + might"',
          correct: true,
          feedback: 'Exactly right. "Try as // he might" is one of the tightest, most idiomatic 4-word concessions in C2 Proficiency.'
        },
        {
          label: 'Standard "Although" order ("Although he might try")',
          correct: false,
          feedback: 'That loses the sense of extreme effort ("tried very hard") carried by "Try as he might" (or "Hard as he might try").'
        },
        {
          label: 'Auxiliary inversion ("Might he try as")',
          correct: false,
          feedback: 'Keep normal subject-modal order after "as": "Try as he might".'
        }
      ],
      part1: ['try as'],
      part2: ['he might'],
      accepted: ['try as he might', 'hard as he might try'],
      modelSplit: 'Try as // he might (4 words)',
      deskNote: 'A hallmark C2 Proficiency concessive idiom. Front the bare verb "Try" (not "Tried") before "as he might" to match past "failed": "Try as // he might" (4 words; "Hard as he might try" is also accepted at 5 words).'
    }
  ];

  /* ==========================================================================
     Cambridge Word Counter, Contraction Detector, Keyword Lock & 1+1 Grader
     ========================================================================== */

  var NON_POSSESSIVE_S_BASES = {
    it: true, that: true, there: true, what: true, who: true, where: true, how: true,
    he: true, she: true, let: true, here: true, this: true, when: true, why: true,
    someone: true, somebody: true, everyone: true, everybody: true, nobody: true, everything: true
  };

  function normaliseText(str) {
    return String(str || '')
      .replace(/[\u2018\u2019\u02BC`]/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cleanWordToken(rawTok) {
    var t = String(rawTok || '').replace(/^[^A-Za-z0-9'-]+|[^A-Za-z0-9'-]+$/g, '');
    if (!t) return '';
    t = t.replace(/'+$/, '');
    if (!/^'(?:d|m|re|ve|ll|s)$/i.test(t)) {
      t = t.replace(/^'+/, '');
    }
    return t;
  }

  function countCambridgeWords(text) {
    var norm = normaliseText(text);
    if (!norm) return 0;
    var tokens = norm.split(/[\s/]+/).map(cleanWordToken).filter(Boolean);
    var count = 0;
    for (var i = 0; i < tokens.length; i++) {
      var w = tokens[i].toLowerCase();
      if (w === 'cannot') {
        count += 1;
      } else if (
        /^[a-z]+n't'(?:ve|d|ll)$/.test(w) ||
        /^[a-z]+'(?:d|ll|re|ve|m)'(?:ve|d|ll)$/.test(w) ||
        (/^[a-z]+'s'(?:ve|d)$/.test(w) && NON_POSSESSIVE_S_BASES[w.split("'")[0]])
      ) {
        count += 3;
      } else if (/[a-z]n't$/.test(w) || /[a-z]'(?:ve|d|ll|re|m)$/.test(w)) {
        count += 2;
      } else if (/'s$/.test(w) && NON_POSSESSIVE_S_BASES[w.slice(0, -2)]) {
        count += 2;
      } else {
        count += 1;
      }
    }
    return count;
  }

  function detectContractions(text) {
    var norm = normaliseText(text);
    if (!norm) return [];
    var tokens = norm.split(/[\s/]+/).map(cleanWordToken).filter(Boolean);
    var found = [];
    for (var i = 0; i < tokens.length; i++) {
      var raw = tokens[i];
      var w = raw.toLowerCase();
      if (
        /^[a-z]+n't'(?:ve|d|ll)$/.test(w) ||
        /^[a-z]+'(?:d|ll|re|ve|m)'(?:ve|d|ll)$/.test(w)
      ) {
        found.push({ token: raw, words: 3 });
      } else if (
        /[a-z]n't$/.test(w) ||
        /[a-z]'(?:ve|d|ll|re|m)$/.test(w) ||
        (/'s$/.test(w) && NON_POSSESSIVE_S_BASES[w.slice(0, -2)])
      ) {
        found.push({ token: raw, words: 2 });
      }
    }
    return found;
  }

  function extractAnswerTokens(text) {
    return normaliseText(text)
      .toLowerCase()
      .split(/[\s/]+/)
      .map(cleanWordToken)
      .filter(Boolean);
  }

  function hasExactKeyword(text, keyword) {
    var target = String(keyword || '').toLowerCase();
    if (!target) return false;
    var tokens = extractAnswerTokens(text);
    return tokens.indexOf(target) !== -1;
  }

  var KEYWORD_MUTATION_FAMILIES = {
    said: ['say', 'says', 'saying'],
    believed: ['believe', 'believes', 'believing', 'belief', 'beliefs'],
    rumoured: ['rumour', 'rumours', 'rumor', 'rumors', 'rumored', 'rumouring'],
    reported: ['report', 'reports', 'reporting'],
    time: ['times', 'timed', 'timing'],
    allowances: ['allowance', 'allow', 'allows', 'allowed', 'allowing'],
    granted: ['grant', 'grants', 'granting'],
    shock: ['shocks', 'shocked', 'shocking'],
    insisted: ['insist', 'insists', 'insisting', 'insistence'],
    succeeded: ['succeed', 'succeeds', 'succeeding', 'success', 'successful'],
    dissuaded: ['dissuade', 'dissuades', 'dissuading'],
    attributed: ['attribute', 'attributes', 'attributing', 'attribution'],
    wish: ['wishes', 'wished', 'wishing'],
    matter: ['matters', 'mattered', 'mattering'],
    thought: ['think', 'thinks', 'thinking', 'thoughts'],
    alleged: ['allege', 'alleges', 'alleging', 'allegation', 'allegations', 'allegedly'],
    sooner: ['soon', 'soonest'],
    had: ['have', 'has', 'having', "hadn't"],
    though: ['although', 'thought', 'through'],
    were: ['was', 'be', 'am', 'is', 'are', 'been', 'being'],
    intention: ['intend', 'intends', 'intended', 'intending', 'intentions', 'intentional'],
    point: ['points', 'pointed', 'pointing', 'pointless'],
    accused: ['accuse', 'accuses', 'accusing', 'accusation', 'accusations'],
    objected: ['object', 'objects', 'objecting', 'objection', 'objections'],
    such: ['so', 'suchlike'],
    might: ['may', 'mighty', 'mightily']
  };

  function findMutatedKeyword(text, keyword) {
    var k = String(keyword || '').toLowerCase();
    var tokens = extractAnswerTokens(text);
    if (tokens.indexOf(k) !== -1) return null;
    var family = KEYWORD_MUTATION_FAMILIES[k] || null;
    var stem = k.replace(/e$/, '');
    var last = k.slice(-1);
    var yStem = k.endsWith('y') ? k.slice(0, -1) : null;
    var edStem = k.endsWith('ed') ? k.slice(0, -2) : null;
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (
        (family && family.indexOf(t) !== -1) ||
        t === k + 's' ||
        t === k + 'es' ||
        t === k + 'ed' ||
        t === k + 'd' ||
        t === stem + 'ing' ||
        t === k + 'ing' ||
        t === k + "'s" ||
        t === k + last + 'ed' ||
        t === k + last + 'ing' ||
        (yStem !== null && (t === yStem + 'ied' || t === yStem + 'ies')) ||
        (edStem !== null && edStem.length >= 3 && (t === edStem || t === edStem + 's' || t === edStem + 'ing' || t === edStem + 'e' || t === edStem + 'es'))
      ) {
        return t;
      }
    }
    return null;
  }

  function normaliseForCompare(text) {
    return normaliseText(text)
      .toLowerCase()
      .replace(/[.,!?;:]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function containsWholeChunk(haystack, chunk) {
    var rx = new RegExp('(?:^|\\s)' + escapeRegex(chunk) + '(?=\\s|$)', 'i');
    return rx.test(haystack);
  }

  function gradeAttempt(item, rawInput) {
    var norm = normaliseForCompare(rawInput);
    var wc = countCambridgeWords(norm);
    var kwOk = hasExactKeyword(norm, item.keyword);
    var mutated = kwOk ? null : findMutatedKeyword(norm, item.keyword);

    if (!norm) {
      return {
        validFormat: false,
        marks: 0,
        part1Hit: false,
        part2Hit: false,
        wordCount: 0,
        reason: 'empty',
        message: 'Type between 3 and 6 words including "' + item.keyword + '" before marking.'
      };
    }

    if (!kwOk) {
      return {
        validFormat: false,
        marks: 0,
        part1Hit: false,
        part2Hit: false,
        wordCount: wc,
        reason: 'keyword',
        message: mutated
          ? 'Keyword changed ("' + mutated + '"). Keep "' + item.keyword + '" completely unchanged or Cambridge awards 0 marks.'
          : 'Missing keyword. Include the exact word "' + item.keyword + '" without changing its form.'
      };
    }

    if (wc < 3 || wc > 6) {
      return {
        validFormat: false,
        marks: 0,
        part1Hit: false,
        part2Hit: false,
        wordCount: wc,
        reason: 'wordcount',
        message: 'Word count is ' + wc + ' Cambridge ' + (wc === 1 ? 'word' : 'words') + '. Stay strictly between 3 and 6 words (contractions count as 2).'
      };
    }

    var isFull = item.accepted.some(function (ans) {
      return normaliseForCompare(ans) === norm;
    });
    if (isFull) {
      return {
        validFormat: true,
        marks: 2,
        part1Hit: true,
        part2Hit: true,
        wordCount: wc,
        reason: 'full',
        message: 'Full 2 / 2 marks earned! Both halves of the Cambridge split structure are accurate and within the 3-6 word limit.'
      };
    }

    var part1Hit = item.part1.some(function (chunk) {
      return containsWholeChunk(norm, normaliseForCompare(chunk));
    });
    var part2Hit = item.part2.some(function (chunk) {
      return containsWholeChunk(norm, normaliseForCompare(chunk));
    });

    if (part1Hit && part2Hit) {
      return {
        validFormat: true,
        marks: 1,
        part1Hit: true,
        part2Hit: false,
        wordCount: wc,
        reason: 'split-order',
        message: '1 / 2 marks (Split Credit). You included key building blocks, but check the exact word order or extra word against the Cambridge model.'
      };
    }

    if (part1Hit || part2Hit) {
      return {
        validFormat: true,
        marks: 1,
        part1Hit: part1Hit,
        part2Hit: part2Hit,
        wordCount: wc,
        reason: 'split',
        message: '1 / 2 marks (Split Credit). You nailed one half of the official 1 // 1 mark scheme. Inspect the missed half below or reveal the Cambridge model.'
      };
    }

    return {
      validFormat: true,
      marks: 0,
      part1Hit: false,
      part2Hit: false,
      wordCount: wc,
      reason: 'miss',
      message: '0 / 2 marks on this attempt. Try Steps 1 to 3 above to isolate the tense and pattern, or reveal the Cambridge model.'
    };
  }

  function hashSeedStr(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeSeededRng(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildExamSprintIds(levelFilter, dateSeed) {
    var lv = levelFilter || 'ALL';
    var rng = dateSeed ? makeSeededRng(hashSeedStr('p4wb-daily-sprint-' + dateSeed + '-' + lv)) : Math.random;
    var ids = [];
    for (var p = 0; p < PATTERNS.length; p++) {
      var pid = PATTERNS[p].id;
      var pool = PART4_ITEMS.filter(function (it) {
        return it.patternId === pid && (lv === 'ALL' || it.level === lv);
      });
      if (!pool.length) {
        pool = PART4_ITEMS.filter(function (it) { return it.patternId === pid; });
      }
      var pick = pool[Math.floor(rng() * pool.length)];
      if (pick) ids.push(pick.id);
    }
    return ids;
  }

  /* Export pure logic for Node verification scripts */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      PATTERNS: PATTERNS,
      PART4_ITEMS: PART4_ITEMS,
      countCambridgeWords: countCambridgeWords,
      detectContractions: detectContractions,
      hasExactKeyword: hasExactKeyword,
      findMutatedKeyword: findMutatedKeyword,
      gradeAttempt: gradeAttempt,
      buildExamSprintIds: buildExamSprintIds
    };
  }

  if (typeof document === 'undefined') {
    return;
  }

  /* ==========================================================================
     Web Audio Micro-SFX (Subtle, Muteable, Zero External Audio Files)
     ========================================================================== */

  var AudioFX = (function () {
    var ctx = null;
    var muted = false;

    function getCtx() {
      if (muted) return null;
      if (!ctx) {
        var AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return null;
        try {
          ctx = new AudioCtor();
        } catch (_) {
          return null;
        }
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(function () {});
      }
      return ctx;
    }

    function playTone(freq, duration, type, volume, delay) {
      var c = getCtx();
      if (!c) return;
      try {
        var now = c.currentTime + (delay || 0);
        var osc = c.createOscillator();
        var gain = c.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(volume || 0.045, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {}
    }

    function playPenSlash() {
      var c = getCtx();
      if (!c) return;
      try {
        var now = c.currentTime;
        var bufLen = Math.max(1, Math.floor(c.sampleRate * 0.042));
        var buffer = c.createBuffer(1, bufLen, c.sampleRate);
        var data = buffer.getChannelData(0);
        for (var i = 0; i < bufLen; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
        }
        var noise = c.createBufferSource();
        noise.buffer = buffer;
        var filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2150, now);
        filter.Q.setValueAtTime(1.8, now);
        var gain = c.createGain();
        gain.gain.setValueAtTime(0.065, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(c.destination);
        noise.start(now);
      } catch (_) {}
    }

    return {
      isMuted: function () { return muted; },
      setMuted: function (val) { muted = Boolean(val); },
      strike: function () {
        playPenSlash();
        playTone(460, 0.032, 'triangle', 0.022, 0);
      },
      penClick: function () { playTone(640, 0.03, 'triangle', 0.024, 0); },
      nudge: function () { playTone(210, 0.09, 'sine', 0.03, 0); },
      deficitLit: function () {
        playTone(523.25, 0.11, 'sine', 0.04, 0);
        playTone(659.25, 0.14, 'sine', 0.04, 0.07);
      },
      stepOk: function () { playTone(587.33, 0.09, 'sine', 0.035, 0); },
      mark2: function () {
        playTone(523.25, 0.12, 'sine', 0.045, 0);
        playTone(659.25, 0.12, 'sine', 0.045, 0.07);
        playTone(783.99, 0.2, 'sine', 0.05, 0.14);
      },
      mark1: function () {
        playTone(440, 0.12, 'sine', 0.04, 0);
        playTone(523.25, 0.15, 'sine', 0.04, 0.09);
      },
      mark0: function () {
        playTone(240, 0.14, 'triangle', 0.035, 0);
        playTone(195, 0.16, 'triangle', 0.035, 0.1);
      }
    };
  })();

  /* ==========================================================================
     Accessible Error Announcement (modern-web-guidance compliant)
     ========================================================================== */

  var AccessibleFormSync = (function () {
    var supportsUserInvalid = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('selector(:user-invalid)');
    var flagged = new WeakSet();
    var announced = new WeakSet();
    var dirtyState = new WeakMap();
    var announceTimer = null;
    var announcedField = null;
    var announcerEl = null;

    function getAnnouncer() {
      if (!announcerEl) {
        announcerEl = document.getElementById('wb-live-announcer');
        if (!announcerEl) {
          announcerEl = document.createElement('div');
          announcerEl.id = 'wb-live-announcer';
          announcerEl.setAttribute('aria-live', 'polite');
          announcerEl.className = 'visually-hidden';
          document.body.appendChild(announcerEl);
        }
      }
      return announcerEl;
    }

    function linkError(el, shown) {
      var errorId = el.dataset ? el.dataset.error : null;
      if (!errorId) return;
      var ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter(function (id) { return id && id !== errorId; });
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    }

    function spokenText(node) {
      var copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach(function (n) { n.remove(); });
      copy.querySelectorAll('[role="img"][aria-label]').forEach(function (n) {
        n.replaceWith(n.getAttribute('aria-label') + ': ');
      });
      return copy.textContent.replace(/\s+/g, ' ').trim();
    }

    function announceError(el) {
      var error = el.dataset && el.dataset.error ? document.getElementById(el.dataset.error) : null;
      if (!error) return;
      var label = el.labels && el.labels[0] ? spokenText(el.labels[0]) + ': ' : '';
      var region = getAnnouncer();
      clearTimeout(announceTimer);
      region.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(function () {
        region.textContent = label + spokenText(error);
      }, 500);
    }

    function isFieldUserInvalid(el) {
      if (supportsUserInvalid) {
        try {
          if (el.matches(':user-invalid')) return true;
        } catch (_) {}
      }
      return el.classList.contains('user-invalid-fallback');
    }

    function syncAria(el, announce) {
      if (!el || !el.matches || !el.matches('input, select, textarea')) return;
      var invalid = isFieldUserInvalid(el);
      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          getAnnouncer().textContent = '';
        }
      }
    }

    function clearVisualFallback(el) {
      if (!el) return;
      el.classList.remove('user-invalid-fallback');
      dirtyState.delete(el);
      announced.delete(el);
      syncAria(el, false);
    }

    function markSubmitInvalid(el) {
      if (!el) return;
      el.classList.add('user-invalid-fallback');
      announced.add(el);
      syncAria(el, false);
    }

    function init(root) {
      var scope = root || document;
      scope.querySelectorAll('input, select, textarea').forEach(function (el) {
        if (!el.hasAttribute('aria-invalid')) {
          el.setAttribute('aria-invalid', 'false');
        }
        syncAria(el, false);
      });

      scope.addEventListener('blur', function (e) {
        var el = e.target;
        if (!el || !el.matches || !el.matches('input, select, textarea')) return;
        if (!supportsUserInvalid) {
          var st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
          st.hasBlurred = true;
          dirtyState.set(el, st);
          if (st.hasInteracted) {
            el.classList.toggle('user-invalid-fallback', !el.validity.valid);
          }
        }
        syncAria(el, true);
      }, true);

      scope.addEventListener('input', function (e) {
        var el = e.target;
        if (!el || !el.matches || !el.matches('input, select, textarea')) return;
        if (!supportsUserInvalid) {
          var st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
          st.hasInteracted = true;
          dirtyState.set(el, st);
          if (st.hasBlurred) {
            el.classList.toggle('user-invalid-fallback', !el.validity.valid);
          }
        } else if (el.validity.valid) {
          el.classList.remove('user-invalid-fallback');
        }
        if (el.hasAttribute('aria-invalid')) {
          syncAria(el, false);
        }
      });

      scope.addEventListener('change', function (e) {
        var el = e.target;
        if (!el || !el.matches || !el.matches('input, select, textarea')) return;
        if (!supportsUserInvalid) {
          var st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
          st.hasInteracted = true;
          dirtyState.set(el, st);
          if (st.hasBlurred) {
            el.classList.toggle('user-invalid-fallback', !el.validity.valid);
          }
        } else if (el.validity.valid) {
          el.classList.remove('user-invalid-fallback');
        }
        syncAria(el, true);
      }, true);

      scope.addEventListener('invalid', function (e) {
        var el = e.target;
        if (!el || !el.matches || !el.matches('input, select, textarea')) return;
        e.preventDefault();
        el.classList.add('user-invalid-fallback');
        announced.add(el);
        syncAria(el, false);
      }, true);

      scope.addEventListener('reset', function (e) {
        var form = e.target;
        setTimeout(function () {
          var controls = form && form.elements ? form.elements : [];
          for (var i = 0; i < controls.length; i++) {
            controls[i].classList.remove('user-invalid-fallback');
            dirtyState.delete(controls[i]);
            syncAria(controls[i], false);
          }
        });
      }, true);
    }

    return {
      init: init,
      syncAria: syncAria,
      clearVisualFallback: clearVisualFallback,
      markSubmitInvalid: markSubmitInvalid,
      announcePolite: function (msg) {
        var region = getAnnouncer();
        clearTimeout(announceTimer);
        region.textContent = '';
        announceTimer = setTimeout(function () {
          region.textContent = msg;
        }, 60);
      }
    };
  })();

  /* ==========================================================================
     Copy Summary Button (modern-web-guidance copy-button + Invoker Commands)
     ========================================================================== */

  var CopyController = (function () {
    var timers = new WeakMap();
    var lastMessage = '';

    function legacyCopy(text) {
      var previousFocus = document.activeElement;
      var field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
      document.body.appendChild(field);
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

    function report(button, ok) {
      var tip = button.nextElementSibling;
      clearTimeout(timers.get(button));
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      var message = ok ? 'Copied' : 'Copy failed';
      if (message === lastMessage) {
        message += '\u00A0';
      }
      lastMessage = message;
      if (tip) tip.textContent = '';
      void button.offsetWidth;
      button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
      requestAnimationFrame(function () {
        if (tip) tip.textContent = message;
      });
      timers.set(button, setTimeout(function () {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        if (tip) tip.textContent = '';
      }, 2200));
    }

    async function copyTarget(button, target) {
      var text = target.matches('input, textarea')
        ? target.value
        : (target.innerText || target.textContent || '').trim();
      if (!text) return;
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
        } else if (!legacyCopy(text)) {
          throw new Error('Copy failed');
        }
        report(button, true);
        AudioFX.stepOk();
      } catch (_) {
        try {
          if (legacyCopy(text)) {
            report(button, true);
            AudioFX.stepOk();
            return;
          }
        } catch (__) {}
        report(button, false);
      }
    }

    function init() {
      if ('CommandEvent' in window) {
        document.addEventListener('command', function (event) {
          if (event.command && event.command.startsWith('--copy')) {
            copyTarget(event.source, event.target);
          }
        }, true);
      } else {
        document.addEventListener('click', function (event) {
          if (event.defaultPrevented) return;
          var button = event.target.closest('button[command^="--copy"]');
          if (!button) return;
          var targetId = button.getAttribute('commandfor');
          var target = targetId ? document.getElementById(targetId) : null;
          if (target) {
            copyTarget(button, target);
          }
        });
      }
    }

    return { init: init };
  })();

  /* ==========================================================================
     Workbench State, Persistence & UI Controller
     ========================================================================== */

  var state = {
    levelFilter: 'ALL',
    patternFilter: 'ALL',
    missedOnly: false,
    missedQueueIds: [],
    sprintMode: false,
    sprintDailySeed: '',
    sprintQueueIds: [],
    sprintMarks: {},
    autoStartDailySprint: false,
    activeItemId: 1,
    soundMuted: false,
    streak: 0,
    bestStreak: 0,
    sessionNewBest: false,
    progress: {},
    session: {}
  };

  function getTodayIso() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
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
    var day = /^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || '')) ? String(dateStr) : getTodayIso();
    try {
      var raw = localStorage.getItem(STUDY_DAYS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      var list = Array.isArray(parsed)
        ? parsed.filter(function (item) { return typeof item === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item); })
        : [];
      if (list.indexOf(day) === -1) list.push(day);
      list.sort();
      localStorage.setItem(STUDY_DAYS_KEY, JSON.stringify(list.slice(-30)));
    } catch (_) {}
  }

  var wbToastTimer = null;
  function showCopyToast(message) {
    var toast = document.getElementById('wb-copy-toast');
    if (!toast) return;
    clearTimeout(wbToastTimer);
    toast.textContent = String(message || 'Result copied!').split(String.fromCharCode(8212)).join(' - ');
    toast.classList.add('is-visible');
    wbToastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2300);
  }

  function loadPersonalBest() {
    try {
      var raw = localStorage.getItem(BEST_STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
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

  function legacyCopyText(text) {
    var previousFocus = document.activeElement;
    var field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.appendChild(field);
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

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.progress && typeof parsed.progress === 'object') {
          state.progress = parsed.progress;
        }
        if (typeof parsed.soundMuted === 'boolean') {
          state.soundMuted = parsed.soundMuted;
        }
        if (typeof parsed.activeItemId === 'number') {
          state.activeItemId = parsed.activeItemId;
        }
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        progress: state.progress,
        soundMuted: state.soundMuted,
        activeItemId: state.activeItemId
      }));
    } catch (_) {}
  }

  function getSessionFor(itemId) {
    if (!state.session[itemId]) {
      var saved = state.progress[itemId];
      state.session[itemId] = {
        struckIndices: [],
        tensePick: null,
        voicePick: null,
        draft: saved && saved.lastAnswer ? saved.lastAnswer : '',
        modelOpen: false,
        lastGrade: saved ? saved.lastGrade || null : null,
        justGradedReadyNext: false
      };
    }
    return state.session[itemId];
  }

  function getMissedItemIds() {
    var ids = [];
    for (var i = 0; i < PART4_ITEMS.length; i++) {
      var it = PART4_ITEMS[i];
      var rec = state.progress[it.id];
      if (rec && typeof rec.bestMarks === 'number' && rec.bestMarks < 2) {
        ids.push(it.id);
      }
    }
    return ids;
  }

  function getFilteredItems() {
    if (state.missedOnly && state.missedQueueIds.length > 0) {
      var set = {};
      state.missedQueueIds.forEach(function (id) { set[id] = true; });
      return PART4_ITEMS.filter(function (item) { return Boolean(set[item.id]); });
    }
    if (state.sprintMode && state.sprintQueueIds.length > 0) {
      return state.sprintQueueIds.map(function (id) { return getItemById(id); });
    }
    return PART4_ITEMS.filter(function (item) {
      var levelMatch = state.levelFilter === 'ALL' || item.level === state.levelFilter;
      var patMatch = state.patternFilter === 'ALL' || String(item.patternId) === String(state.patternFilter);
      return levelMatch && patMatch;
    });
  }

  function getPatternById(id) {
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i].id === id) return PATTERNS[i];
    }
    return PATTERNS[0];
  }

  function getItemById(id) {
    for (var i = 0; i < PART4_ITEMS.length; i++) {
      if (PART4_ITEMS[i].id === id) return PART4_ITEMS[i];
    }
    return PART4_ITEMS[0];
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyQueryParams() {
    try {
      var params = new URLSearchParams(window.location.search);
      var isSelfTest = params.get('selftest') === '1';
      var lv = (params.get('level') || '').toUpperCase();
      if (lv === 'C1' || lv === 'C2') {
        state.levelFilter = lv;
      }
      var pat = params.get('pattern');
      if (pat && /^[1-6]$/.test(pat)) {
        state.patternFilter = pat;
      }
      if (!isSelfTest && params.get('daily') === '1') {
        state.autoStartDailySprint = true;
      }
    } catch (_) {}
  }

  function initWorkbench() {
    var root = document.getElementById('wb-app');
    if (!root) return;

    loadState();
    applyQueryParams();
    AudioFX.setMuted(state.soundMuted);
    CopyController.init();

    var els = {
      totalMarks: document.getElementById('wb-total-marks'),
      itemsScored: document.getElementById('wb-items-scored'),
      bestPill: document.getElementById('wb-best-pill'),
      bestReadout: document.getElementById('wb-best-readout'),
      masteryBadges: document.getElementById('wb-mastery-badges'),
      midNotesBar: document.getElementById('wb-mid-notes-bar'),
      midNotesLabel: document.getElementById('wb-mid-notes-label'),
      midCopyNotesBtn: document.getElementById('wb-mid-copy-notes-btn'),
      midNotesStatus: document.getElementById('wb-mid-notes-status'),
      copyNotesBtn: document.getElementById('wb-copy-notes-btn'),
      notesStatus: document.getElementById('wb-notes-status'),
      shareResultBtn: document.getElementById('wb-share-result-btn'),
      shareStatus: document.getElementById('wb-share-status'),
      bannerShareBtn: document.getElementById('wb-banner-share-btn'),
      notesDetails: document.getElementById('wb-notes-details'),
      notesPre: document.getElementById('wb-study-notes-pre'),
      progressFill: document.getElementById('wb-progress-fill'),
      soundBtn: document.getElementById('wb-sound-btn'),
      resetBtn: document.getElementById('wb-reset-btn'),
      levelBtns: document.querySelectorAll('[data-level-filter]'),
      patternBtns: document.querySelectorAll('[data-pattern-filter]'),
      sprintFilterBtn: document.getElementById('wb-sprint-filter-btn'),
      sprintModeBar: document.getElementById('wb-sprint-mode-bar'),
      sprintModeText: document.getElementById('wb-sprint-mode-text'),
      reshuffleSprintBtn: document.getElementById('wb-reshuffle-sprint-btn'),
      exitSprintBtn: document.getElementById('wb-exit-sprint-btn'),
      missedFilterBtn: document.getElementById('wb-missed-filter-btn'),
      missedModeBar: document.getElementById('wb-missed-mode-bar'),
      missedModeText: document.getElementById('wb-missed-mode-text'),
      exitMissedBtn: document.getElementById('wb-exit-missed-btn'),
      stepperSummary: document.getElementById('wb-stepper-summary'),
      stepProgressFill: document.getElementById('wb-step-progress-fill'),
      stepPills: document.querySelectorAll('[data-step-jump]'),
      setBanner: document.getElementById('wb-set-banner'),
      setBannerTitle: document.getElementById('wb-set-banner-title'),
      setBannerSub: document.getElementById('wb-set-banner-sub'),
      replayMissedSetBtn: document.getElementById('wb-replay-missed-set-btn'),
      replayMissedReportBtn: document.getElementById('wb-replay-missed-report-btn'),
      itemNavLabel: document.getElementById('wb-item-nav-label'),
      itemStrip: document.getElementById('wb-item-strip'),
      prevBtn: document.getElementById('wb-prev-btn'),
      nextBtnTop: document.getElementById('wb-next-top-btn'),
      cardNum: document.getElementById('wb-card-num'),
      cardLevel: document.getElementById('wb-card-level'),
      cardPattern: document.getElementById('wb-card-pattern'),
      cardStatus: document.getElementById('wb-card-status'),
      echoCounter: document.getElementById('wb-echo-counter'),
      tokenTray: document.getElementById('wb-token-tray'),
      s2Compare: document.getElementById('wb-s2-compare'),
      toggleEchoesBtn: document.getElementById('wb-toggle-echoes-btn'),
      step1Hint: document.getElementById('wb-step1-hint'),
      deficitBanner: document.getElementById('wb-deficit-banner'),
      deficitText: document.getElementById('wb-deficit-text'),
      tensePills: document.getElementById('wb-tense-pills'),
      tenseFeedback: document.getElementById('wb-tense-feedback'),
      voicePills: document.getElementById('wb-voice-pills'),
      voiceFeedback: document.getElementById('wb-voice-feedback'),
      keywordDisplay: document.getElementById('wb-keyword-display'),
      s2Sentence: document.getElementById('wb-s2-sentence'),
      solveForm: document.getElementById('wb-solve-form'),
      answerInput: document.getElementById('wb-answer-input'),
      answerError: document.getElementById('wb-answer-error'),
      wcPill: document.getElementById('wb-wc-pill'),
      kwPill: document.getElementById('wb-kw-pill'),
      revealBtn: document.getElementById('wb-reveal-btn'),
      nextBtnBottom: document.getElementById('wb-next-btn'),
      verdictPanel: document.getElementById('wb-verdict-panel'),
      modelPanel: document.getElementById('wb-model-panel'),
      modelSplit: document.getElementById('wb-model-split'),
      modelVariants: document.getElementById('wb-model-variants'),
      modelNote: document.getElementById('wb-model-note'),
      radarGrid: document.getElementById('wb-radar-grid'),
      metricMarks: document.getElementById('wb-metric-marks'),
      metricC1: document.getElementById('wb-metric-c1'),
      metricC2: document.getElementById('wb-metric-c2'),
      summaryPre: document.getElementById('workbench-summary-copy'),
      emailLink: document.getElementById('wb-email-summary')
    };

    AccessibleFormSync.init(els.solveForm);

    function syncSoundUI() {
      if (!els.soundBtn) return;
      var muted = AudioFX.isMuted();
      els.soundBtn.setAttribute('aria-pressed', String(!muted));
      els.soundBtn.classList.toggle('is-muted', muted);
      var lbl = els.soundBtn.querySelector('.sound-label');
      if (lbl) lbl.textContent = muted ? 'Sound: Off (M)' : 'Sound: On (M)';
    }

    function ensureActiveInFilter() {
      var list = getFilteredItems();
      if (list.length === 0) {
        state.missedOnly = false;
        state.missedQueueIds = [];
        state.sprintMode = false;
        state.sprintQueueIds = [];
        state.sprintMarks = {};
        state.levelFilter = 'ALL';
        state.patternFilter = 'ALL';
        list = PART4_ITEMS;
      }
      var exists = list.some(function (it) { return it.id === state.activeItemId; });
      if (!exists) {
        state.activeItemId = list[0].id;
      }
      return list;
    }

    function updateFilterButtons() {
      els.levelBtns.forEach(function (btn) {
        var val = btn.getAttribute('data-level-filter');
        btn.setAttribute('aria-pressed', String(!state.missedOnly && val === state.levelFilter));
      });
      els.patternBtns.forEach(function (btn) {
        var val = btn.getAttribute('data-pattern-filter');
        btn.setAttribute('aria-pressed', String(!state.missedOnly && !state.sprintMode && val === String(state.patternFilter)));
      });
      if (els.sprintFilterBtn) {
        els.sprintFilterBtn.setAttribute('aria-pressed', String(state.sprintMode));
      }
      if (els.sprintModeBar) {
        els.sprintModeBar.hidden = !state.sprintMode;
        if (state.sprintMode && els.sprintModeText) {
          var sprintScored = 0;
          var sprintEarned = 0;
          state.sprintQueueIds.forEach(function (id) {
            if (typeof state.sprintMarks[id] === 'number') {
              sprintScored += 1;
              sprintEarned += state.sprintMarks[id];
            }
          });
          var lvTag = state.levelFilter === 'ALL' ? 'C1 + C2' : state.levelFilter;
          var dailyTag = state.sprintDailySeed ? ('Daily ' + state.sprintDailySeed + ', ') : '';
          els.sprintModeText.textContent =
            '6-Item Exam Sprint (' + dailyTag + lvTag + ', 1 Per Pattern): ' +
            sprintEarned + ' / 12 marks (' + sprintScored + ' of 6 marked).';
        }
      }
      var missedIds = getMissedItemIds();
      if (els.missedFilterBtn) {
        els.missedFilterBtn.textContent = 'Replay Missed (' + missedIds.length + ')';
        els.missedFilterBtn.setAttribute('aria-pressed', String(state.missedOnly));
        els.missedFilterBtn.disabled = missedIds.length === 0 && !state.missedOnly;
      }
      if (els.replayMissedReportBtn) {
        els.replayMissedReportBtn.hidden = missedIds.length === 0;
        els.replayMissedReportBtn.textContent = 'Replay Missed Transformations (' + missedIds.length + ')';
      }
      if (els.missedModeBar) {
        els.missedModeBar.hidden = !state.missedOnly;
        if (state.missedOnly && els.missedModeText) {
          var remainingCount = state.missedQueueIds.filter(function (id) {
            var r = state.progress[id];
            return !r || r.bestMarks < 2;
          }).length;
          els.missedModeText.textContent = remainingCount > 0
            ? 'Replay Missed Mode: ' + remainingCount + ' of ' + state.missedQueueIds.length + ' missed ' + (state.missedQueueIds.length === 1 ? 'transformation' : 'transformations') + ' still under 2/2.'
            : 'Replay Missed Mode: All ' + state.missedQueueIds.length + ' missed transformations recovered to 2/2!';
        }
      }
    }

    function formatLiveSlotHtml(trimmed, keyword) {
      if (!trimmed) return '3 to 6 words';
      var kwLower = String(keyword || '').toLowerCase();
      var parts = trimmed.split(/(\s+)/);
      return parts.map(function (part) {
        if (!part || /^\s+$/.test(part)) return part;
        var clean = cleanWordToken(part).toLowerCase();
        if (clean === kwLower) {
          return '<span class="wb-slot-kw">' + escapeHtml(part) + '</span>';
        }
        return escapeHtml(part);
      }).join('');
    }

    function renderStepProgress(item, sess) {
      if (!els.stepPills || !els.stepPills.length) return;
      var step1Done = sess.struckIndices.length >= item.echoIndices.length;
      var step2Done = sess.tensePick !== null && Boolean(item.tenseOptions[sess.tensePick] && item.tenseOptions[sess.tensePick].correct);
      var step3Done = sess.voicePick !== null && Boolean(item.voiceOptions[sess.voicePick] && item.voiceOptions[sess.voicePick].correct);
      var rec = state.progress[item.id];
      var marks = sess.lastGrade ? sess.lastGrade.marks : (rec && typeof rec.bestMarks === 'number' ? rec.bestMarks : null);
      var step4Done = marks === 2;
      var step4Partial = marks === 1;

      var states = [
        step1Done ? 'done' : 'idle',
        step2Done ? 'done' : 'idle',
        step3Done ? 'done' : 'idle',
        step4Done ? 'done' : (step4Partial ? 'partial' : 'idle')
      ];
      var doneCount = states.filter(function (s) { return s === 'done'; }).length;
      var pct = Math.round(((doneCount + (step4Partial ? 0.5 : 0)) / 4) * 100);

      if (els.stepProgressFill) {
        els.stepProgressFill.style.width = pct + '%';
      }
      if (els.stepperSummary) {
        els.stepperSummary.textContent = doneCount + ' of 4 steps completed';
      }

      els.stepPills.forEach(function (pill) {
        var idx = Number(pill.getAttribute('data-step-jump')) - 1;
        var st = states[idx] || 'idle';
        pill.classList.toggle('is-done', st === 'done');
        pill.classList.toggle('is-partial', st === 'partial');
        var dot = pill.querySelector('.wb-step-dot');
        if (dot) {
          dot.textContent = st === 'done' ? '\u2713' : (st === 'partial' ? '1/2' : String(idx + 1));
        }
      });
    }

    function renderSetBanner(filteredList) {
      if (!els.setBanner) return;
      var scoredInSet = 0;
      var marksInSet = 0;
      var missedInSet = [];

      if (state.sprintMode) {
        filteredList.forEach(function (it) {
          if (typeof state.sprintMarks[it.id] === 'number') {
            scoredInSet += 1;
            marksInSet += state.sprintMarks[it.id];
            if (state.sprintMarks[it.id] < 2) missedInSet.push(it.id);
          }
        });
        if (filteredList.length > 0 && scoredInSet === filteredList.length) {
          els.setBanner.hidden = false;
          if (missedInSet.length === 0) {
            els.setBanner.classList.add('is-clean-sweep');
            els.setBannerTitle.textContent = '6-Item Exam Sprint Complete: 12 / 12 Marks (Clean Sweep)';
            els.setBannerSub.textContent = 'Full Paper 1 Part 4 credit across all six core patterns. Deal another random 6-item sprint to keep sharp.';
            els.replayMissedSetBtn.hidden = false;
            els.replayMissedSetBtn.textContent = 'Deal New 6-Item Sprint';
            els.replayMissedSetBtn.setAttribute('data-banner-action', 'new-sprint');
          } else {
            els.setBanner.classList.remove('is-clean-sweep');
            els.setBannerTitle.textContent = '6-Item Exam Sprint Complete: ' + marksInSet + ' / 12 Marks';
            els.setBannerSub.textContent = missedInSet.length + ' of your 6 sprint ' + (missedInSet.length === 1 ? 'transformation' : 'transformations') + ' scored under 2/2. Replay those missed items or deal a fresh sprint.';
            els.replayMissedSetBtn.hidden = false;
            els.replayMissedSetBtn.textContent = 'Replay Missed Sprint Items (' + missedInSet.length + ')';
            els.replayMissedSetBtn.setAttribute('data-banner-action', 'replay-missed-sprint');
          }
        } else {
          els.setBanner.hidden = true;
        }
        return;
      }

      filteredList.forEach(function (it) {
        var rec = state.progress[it.id];
        if (rec && typeof rec.bestMarks === 'number') {
          scoredInSet += 1;
          marksInSet += rec.bestMarks;
          if (rec.bestMarks < 2) missedInSet.push(it.id);
        }
      });

      var allScored = filteredList.length > 0 && scoredInSet === filteredList.length;
      var anyMissedOverall = getMissedItemIds();

      if (state.missedOnly && missedInSet.length === 0 && filteredList.length > 0) {
        els.setBanner.hidden = false;
        els.setBanner.classList.add('is-clean-sweep');
        els.setBannerTitle.textContent = 'All missed transformations cleared at 2 / 2!';
        els.setBannerSub.textContent = 'You recovered every transformation in this replay queue. Return to the full ' + PART4_ITEMS.length + '-item workbench or drill another pattern.';
        els.replayMissedSetBtn.hidden = false;
        els.replayMissedSetBtn.textContent = 'Back to All ' + PART4_ITEMS.length + ' Items';
        els.replayMissedSetBtn.setAttribute('data-banner-action', 'exit-missed');
        return;
      }

      if (allScored) {
        els.setBanner.hidden = false;
        var maxMarks = filteredList.length * 2;
        if (missedInSet.length === 0) {
          els.setBanner.classList.add('is-clean-sweep');
          els.setBannerTitle.textContent = 'Set Complete: ' + marksInSet + ' / ' + maxMarks + ' Marks (Clean Sweep)';
          els.setBannerSub.textContent = 'Every transformation in this set hit full 2/2 split credit with zero altered keywords.';
          els.replayMissedSetBtn.hidden = anyMissedOverall.length === 0;
          if (anyMissedOverall.length > 0) {
            els.replayMissedSetBtn.textContent = 'Replay Missed Transformations (' + anyMissedOverall.length + ')';
            els.replayMissedSetBtn.setAttribute('data-banner-action', 'replay-missed');
          }
        } else {
          els.setBanner.classList.remove('is-clean-sweep');
          els.setBannerTitle.textContent = 'Set Complete: ' + marksInSet + ' / ' + maxMarks + ' Marks';
          els.setBannerSub.textContent = missedInSet.length + ' ' + (missedInSet.length === 1 ? 'transformation' : 'transformations') + ' in this set scored under 2/2. Replay just those items to lock them in.';
          els.replayMissedSetBtn.hidden = false;
          els.replayMissedSetBtn.textContent = 'Replay Missed Transformations (' + missedInSet.length + ')';
          els.replayMissedSetBtn.setAttribute('data-banner-action', 'replay-missed-set');
        }
      } else {
        els.setBanner.hidden = true;
      }
    }

    function startExamSprint(opts) {
      var o = opts && typeof opts === 'object' ? opts : {};
      var dateSeed = o.dailySeeded ? getTodayIso() : '';
      var ids = buildExamSprintIds(state.levelFilter, dateSeed);
      state.missedOnly = false;
      state.missedQueueIds = [];
      state.sprintMode = true;
      state.sprintDailySeed = dateSeed;
      state.sprintQueueIds = ids;
      state.sprintMarks = {};
      ids.forEach(function (id) {
        state.session[id] = {
          struckIndices: [],
          tensePick: null,
          voicePick: null,
          draft: '',
          modelOpen: false,
          lastGrade: null,
          justGradedReadyNext: false
        };
      });
      state.activeItemId = ids[0];
      saveState();
      if (!o.silent) AudioFX.penClick();
      renderAll();
      AccessibleFormSync.announcePolite(dateSeed
        ? ('Started Daily 6-Item Exam Sprint (' + dateSeed + ') with 1 transformation from each of the 6 core patterns.')
        : 'Started 6-Item Exam Sprint with 1 random transformation from each of the 6 core patterns.');
    }

    function exitExamSprint() {
      state.sprintMode = false;
      state.sprintDailySeed = '';
      state.sprintQueueIds = [];
      state.sprintMarks = {};
      AudioFX.penClick();
      renderAll();
      AccessibleFormSync.announcePolite('Exited 6-Item Exam Sprint and returned to full workbench.');
    }

    function startReplayMissed(specificIds) {
      var targets = Array.isArray(specificIds) && specificIds.length > 0 ? specificIds.slice() : getMissedItemIds();
      if (!targets.length) {
        AccessibleFormSync.announcePolite('No missed transformations to replay yet.');
        return;
      }
      state.sprintMode = false;
      state.sprintQueueIds = [];
      state.sprintMarks = {};
      state.missedOnly = true;
      state.missedQueueIds = targets;
      state.levelFilter = 'ALL';
      state.patternFilter = 'ALL';
      targets.forEach(function (id) {
        state.session[id] = {
          struckIndices: [],
          tensePick: null,
          voicePick: null,
          draft: '',
          modelOpen: false,
          lastGrade: null,
          justGradedReadyNext: false
        };
      });
      state.activeItemId = targets[0];
      saveState();
      AudioFX.penClick();
      renderAll();
      var card = document.getElementById('wb-active-card');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      AccessibleFormSync.announcePolite('Started Replay Missed queue with ' + targets.length + ' transformations.');
    }

    function exitReplayMissed() {
      state.missedOnly = false;
      state.missedQueueIds = [];
      AudioFX.penClick();
      renderAll();
      AccessibleFormSync.announcePolite('Returned to all Part 4 items.');
    }

    function updateLiveGuards(item, rawVal) {
      var val = rawVal || '';
      var trimmed = normaliseText(val);
      var wc = countCambridgeWords(trimmed);
      var contractions = detectContractions(trimmed);
      var kwOk = hasExactKeyword(trimmed, item.keyword);
      var mutated = kwOk ? null : findMutatedKeyword(trimmed, item.keyword);

      var slotEl = document.getElementById('wb-live-slot-text');
      if (slotEl) {
        slotEl.innerHTML = formatLiveSlotHtml(trimmed, item.keyword);
      }

      /* Live Cambridge Word Counter pill */
      if (els.wcPill) {
        els.wcPill.classList.remove('is-ok', 'is-warn', 'is-bad');
        var contrSuffix = contractions.length > 0
          ? ' (' + contractions.map(function (c) { return c.token + ' = ' + c.words; }).join(', ') + ')'
          : '';
        if (wc === 0) {
          els.wcPill.textContent = '0 / 3-6 words';
        } else if (wc < 3) {
          els.wcPill.textContent = wc + ' / 3-6 words (need ' + (3 - wc) + ' more)' + contrSuffix;
          els.wcPill.classList.add('is-warn');
        } else if (wc <= 6) {
          els.wcPill.textContent = wc + ' / 3-6 words (OK)' + contrSuffix;
          els.wcPill.classList.add('is-ok');
        } else {
          els.wcPill.textContent = wc + ' / 3-6 words (over limit)' + contrSuffix;
          els.wcPill.classList.add('is-bad');
        }
      }

      /* Live Keyword Lock pill */
      if (els.kwPill) {
        els.kwPill.classList.remove('is-ok', 'is-warn', 'is-bad');
        if (!trimmed) {
          els.kwPill.textContent = item.keyword + ': waiting';
        } else if (kwOk) {
          els.kwPill.textContent = item.keyword + ': locked intact';
          els.kwPill.classList.add('is-ok');
        } else if (mutated) {
          els.kwPill.textContent = 'Altered "' + mutated + '": keep ' + item.keyword;
          els.kwPill.classList.add('is-bad');
        } else {
          els.kwPill.textContent = 'Missing ' + item.keyword;
          els.kwPill.classList.add(wc >= 3 ? 'is-bad' : 'is-warn');
        }
      }

      if (els.answerInput) {
        els.answerInput.classList.toggle('is-ready', wc >= 3 && wc <= 6 && kwOk);
      }

      /* Sync native HTML5 custom validity message for accessible-error-announcement */
      var errorMsg = '';
      if (!trimmed) {
        errorMsg = 'Enter 3 to 6 words including "' + item.keyword + '" before marking.';
        els.answerInput.setCustomValidity('');
      } else if (!kwOk) {
        errorMsg = mutated
          ? 'Do not change the keyword ("' + mutated + '"). Keep "' + item.keyword + '" completely unchanged.'
          : 'Include the unchanged keyword "' + item.keyword + '" in your transformation.';
        els.answerInput.setCustomValidity(errorMsg);
      } else if (wc < 3 || wc > 6) {
        errorMsg = 'Your answer has ' + wc + ' Cambridge ' + (wc === 1 ? 'word' : 'words') + '. Stay strictly within 3 to 6 words (contractions count as 2).';
        els.answerInput.setCustomValidity(errorMsg);
      } else {
        els.answerInput.setCustomValidity('');
      }

      if (els.answerError) {
        els.answerError.textContent = errorMsg;
      }
    }

    function renderStep1(item, sess) {
      var totalEchoes = item.echoIndices.length;
      var struckSet = {};
      sess.struckIndices.forEach(function (idx) { struckSet[idx] = true; });
      var struckCount = sess.struckIndices.length;
      var allStruck = struckCount >= totalEchoes;

      els.echoCounter.textContent = 'Echoes struck: ' + struckCount + ' / ' + totalEchoes;
      els.echoCounter.classList.toggle('is-complete', allStruck);

      els.s2Compare.innerHTML =
        '<strong>Sentence 2 anchor:</strong> ' +
        (item.pre ? escapeHtml(item.pre) + ' ' : '') +
        '<span class="wb-s2-gap-cue">[ ' + escapeHtml(item.keyword) + ' : 3-6 words ]</span> ' +
        escapeHtml(item.post);

      els.tokenTray.innerHTML = '';
      item.s1Tokens.forEach(function (tok, idx) {
        var isEcho = item.echoIndices.indexOf(idx) !== -1;
        var isStruck = Boolean(struckSet[idx]);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wb-token';
        if (isStruck) btn.classList.add('is-struck');
        if (allStruck && !isEcho) btn.classList.add('is-deficit-lit');
        btn.textContent = tok;
        btn.setAttribute('aria-pressed', String(isStruck));
        btn.setAttribute('data-token-idx', String(idx));

        btn.addEventListener('click', function () {
          if (isEcho) {
            var pos = sess.struckIndices.indexOf(idx);
            if (pos === -1) {
              sess.struckIndices.push(idx);
              AudioFX.strike();
              if (sess.struckIndices.length === totalEchoes) {
                AudioFX.deficitLit();
                AccessibleFormSync.announcePolite('All echoes struck. Surviving deficit: ' + item.deficitSummary);
              }
            } else {
              sess.struckIndices.splice(pos, 1);
              AudioFX.strike();
            }
            els.step1Hint.textContent = '';
            renderStep1(item, sess);
            renderStepProgress(item, sess);
          } else {
            AudioFX.nudge();
            btn.classList.remove('is-not-echo');
            void btn.offsetWidth;
            btn.classList.add('is-not-echo');
            els.step1Hint.textContent = '"' + tok.replace(/[.,!?;:]+$/, '') + '" is part of the missing meaning you still need to rebuild in Sentence 2.';
            AccessibleFormSync.announcePolite(els.step1Hint.textContent);
          }
        });

        els.tokenTray.appendChild(btn);
      });

      els.toggleEchoesBtn.textContent = allStruck ? 'Reset Echoes' : 'Show Echoes & Deficit';
      if (allStruck) {
        els.deficitBanner.hidden = false;
        els.deficitText.textContent = '"' + item.deficitSummary + '"';
      } else {
        els.deficitBanner.hidden = true;
      }
    }

    function renderDiagnosticStep(containerEl, feedbackEl, options, chosenIdx, onPick) {
      var letters = ['A', 'B', 'C'];
      containerEl.innerHTML = '';
      options.forEach(function (opt, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wb-diag-pill';
        var isPicked = chosenIdx === idx;
        btn.setAttribute('aria-pressed', String(isPicked));
        if (isPicked) {
          btn.classList.add(opt.correct ? 'is-correct' : 'is-wrong');
        }
        btn.innerHTML =
          '<span class="wb-diag-letter" aria-hidden="true">' + letters[idx] + '</span>' +
          '<span>' + escapeHtml(opt.label) + '</span>';
        btn.addEventListener('click', function () {
          onPick(idx);
        });
        containerEl.appendChild(btn);
      });

      if (chosenIdx !== null && options[chosenIdx]) {
        var picked = options[chosenIdx];
        feedbackEl.hidden = false;
        feedbackEl.className = 'wb-diag-feedback ' + (picked.correct ? 'is-ok' : 'is-fix');
        feedbackEl.textContent = (picked.correct ? 'Checked: ' : 'Look closer: ') + picked.feedback;
      } else {
        feedbackEl.hidden = true;
        feedbackEl.textContent = '';
      }
    }

    function renderVerdict(item, grade) {
      if (!grade) {
        els.verdictPanel.hidden = true;
        els.verdictPanel.innerHTML = '';
        return;
      }
      els.verdictPanel.hidden = false;
      els.verdictPanel.className = 'wb-verdict-panel is-mark-' + grade.marks;
      var headline = grade.marks === 2
        ? '2 / 2 Marks Earned (Full Split Credit)'
        : grade.marks === 1
          ? '1 / 2 Marks Earned (Partial Split Credit)'
          : '0 / 2 Marks Earned';

      els.verdictPanel.innerHTML =
        '<p class="wb-verdict-title">' + escapeHtml(headline) + '</p>' +
        '<p class="wb-verdict-text">' + escapeHtml(grade.message) + '</p>' +
        '<div class="wb-split-grid">' +
          '<div class="wb-split-half ' + (grade.part1Hit ? 'is-earned' : 'is-missed') + '">' +
            '<span class="wb-split-half-head">First Half (1 mark): ' + (grade.part1Hit ? 'Secured' : 'Missed') + '</span>' +
            '<span>' + (grade.part1Hit ? 'Matches "' + escapeHtml(item.part1[0]) + '"' : 'Check the opening half of the structure') + '</span>' +
          '</div>' +
          '<div class="wb-split-half ' + (grade.part2Hit ? 'is-earned' : 'is-missed') + '">' +
            '<span class="wb-split-half-head">Second Half (1 mark): ' + (grade.part2Hit ? 'Secured' : 'Missed') + '</span>' +
            '<span>' + (grade.part2Hit ? 'Matches "' + escapeHtml(item.part2[0]) + '"' : 'Check the closing half of the structure') + '</span>' +
          '</div>' +
        '</div>';
    }

    function renderModel(item, isOpen) {
      els.modelPanel.hidden = !isOpen;
      els.revealBtn.setAttribute('aria-expanded', String(isOpen));
      els.revealBtn.textContent = isOpen ? 'Hide Cambridge Model' : '👁️ Reveal Cambridge Model';
      els.modelSplit.textContent = item.modelSplit;
      if (item.accepted.length > 1) {
        els.modelVariants.hidden = false;
        els.modelVariants.textContent = 'Also accepted: ' + item.accepted.slice(1).join(' / ');
      } else {
        els.modelVariants.hidden = true;
      }
      els.modelNote.textContent = item.deskNote;
    }

    function renderItemStrip(filteredList) {
      els.itemStrip.innerHTML = '';
      var activeIdx = 0;
      filteredList.forEach(function (it, idx) {
        if (it.id === state.activeItemId) activeIdx = idx;
        var chipMarks = state.sprintMode
          ? state.sprintMarks[it.id]
          : (state.progress[it.id] && typeof state.progress[it.id].bestMarks === 'number' ? state.progress[it.id].bestMarks : null);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wb-item-chip';
        if (it.id === state.activeItemId) {
          btn.classList.add('is-current');
          btn.setAttribute('aria-current', 'true');
        }
        if (typeof chipMarks === 'number') {
          btn.classList.add('is-mark-' + chipMarks);
        }
        var chipText = state.sprintMode
          ? ('P' + it.patternId + ' #' + it.id + ' ' + escapeHtml(it.keyword))
          : ('#' + it.id + ' ' + escapeHtml(it.keyword));
        btn.innerHTML =
          '<span class="wb-chip-dot" aria-hidden="true"></span>' +
          '<span>' + chipText + '</span>';
        btn.setAttribute('aria-label', 'Item ' + it.id + ', ' + it.level + ', keyword ' + it.keyword);
        btn.addEventListener('click', function () {
          state.activeItemId = it.id;
          saveState();
          renderAll();
        });
        els.itemStrip.appendChild(btn);
      });

      if (state.sprintMode) {
        var sprintLv = state.levelFilter === 'ALL' ? 'C1 + C2' : (state.levelFilter + ' Only');
        els.itemNavLabel.textContent = 'Sprint ' + (activeIdx + 1) + ' of ' + filteredList.length + ' (1 Per Pattern, ' + sprintLv + ')';
        return;
      }

      var filterDesc = state.missedOnly
        ? 'Replay Missed Queue'
        : (state.levelFilter === 'ALL' ? 'All Levels' : (state.levelFilter + ' Only'));
      if (!state.missedOnly && state.patternFilter !== 'ALL') {
        filterDesc += ' / ' + getPatternById(Number(state.patternFilter)).shortName;
      }
      els.itemNavLabel.textContent = 'Showing ' + (activeIdx + 1) + ' of ' + filteredList.length + ' (' + filterDesc + ')';
    }

    function renderSummaryAndRadar() {
      var totalItems = PART4_ITEMS.length;
      var totalMax = totalItems * 2;
      var totalMarks = 0;
      var scoredCount = 0;
      var c1Marks = 0;
      var c1Scored = 0;
      var c1Total = 0;
      var c2Marks = 0;
      var c2Scored = 0;
      var c2Total = 0;

      var patStats = {};
      PATTERNS.forEach(function (p) {
        patStats[p.id] = { earned: 0, possible: 0, scored: 0, total: 0 };
      });

      PART4_ITEMS.forEach(function (item) {
        patStats[item.patternId].total += 1;
        patStats[item.patternId].possible += 2;
        if (item.level === 'C1') c1Total += 1;
        else c2Total += 1;

        var rec = state.progress[item.id];
        if (rec && typeof rec.bestMarks === 'number') {
          scoredCount += 1;
          totalMarks += rec.bestMarks;
          patStats[item.patternId].earned += rec.bestMarks;
          patStats[item.patternId].scored += 1;
          if (item.level === 'C1') {
            c1Marks += rec.bestMarks;
            c1Scored += 1;
          } else {
            c2Marks += rec.bestMarks;
            c2Scored += 1;
          }
        }
      });

      var c1Max = c1Total * 2;
      var c2Max = c2Total * 2;
      var pct = totalMax > 0 ? Math.round((totalMarks / totalMax) * 100) : 0;
      if (els.totalMarks) els.totalMarks.textContent = totalMarks + ' / ' + totalMax + ' marks';
      if (els.itemsScored) els.itemsScored.textContent = scoredCount + ' / ' + totalItems + ' scored';
      if (els.progressFill) els.progressFill.style.width = pct + '%';

      if (els.metricMarks) els.metricMarks.textContent = totalMarks + ' / ' + totalMax + ' (' + pct + '%)';
      if (els.metricC1) els.metricC1.textContent = c1Marks + ' / ' + c1Max + ' (' + c1Scored + '/' + c1Total + ' tried)';
      if (els.metricC2) els.metricC2.textContent = c2Marks + ' / ' + c2Max + ' (' + c2Scored + '/' + c2Total + ' tried)';

      /* Render 6-Pattern Mastery Radar */
      els.radarGrid.innerHTML = '';
      var weakestPat = null;
      var weakestRatio = 2;

      PATTERNS.forEach(function (p) {
        var st = patStats[p.id];
        var ratio = st.scored > 0 ? (st.earned / (st.scored * 2)) : -1;
        var barPct = st.possible > 0 ? Math.round((st.earned / st.possible) * 100) : 0;
        var stateClass = '';
        var statusLabel = 'Not tried yet';

        if (st.scored > 0) {
          if (ratio >= 0.85) {
            stateClass = 'is-strong';
            statusLabel = 'Strong (' + Math.round(ratio * 100) + '%)';
          } else if (ratio >= 0.5) {
            stateClass = 'is-mixed';
            statusLabel = 'Developing (' + Math.round(ratio * 100) + '%)';
          } else {
            stateClass = 'is-focus';
            statusLabel = 'Focus next (' + Math.round(ratio * 100) + '%)';
          }
          if (ratio < weakestRatio) {
            weakestRatio = ratio;
            weakestPat = p;
          }
        }

        var card = document.createElement('div');
        card.className = 'wb-radar-card ' + stateClass;
        card.innerHTML =
          '<div class="wb-radar-top">' +
            '<h3 class="wb-radar-name">' + escapeHtml(p.name) + '</h3>' +
            '<span class="wb-radar-score">' + st.earned + ' / ' + st.possible + '</span>' +
          '</div>' +
          '<div class="wb-radar-bar" aria-hidden="true">' +
            '<div class="wb-radar-fill" style="width:' + barPct + '%"></div>' +
          '</div>' +
          '<div class="wb-radar-meta">' +
            '<span>' + escapeHtml(statusLabel) + ' (' + st.scored + '/' + st.total + ' items)</span>' +
            '<button type="button" class="wb-radar-jump" data-jump-pattern="' + p.id + '">Practise</button>' +
          '</div>';

        card.querySelector('[data-jump-pattern]').addEventListener('click', function () {
          state.missedOnly = false;
          state.missedQueueIds = [];
          state.sprintMode = false;
          state.sprintQueueIds = [];
          state.sprintMarks = {};
          state.levelFilter = 'ALL';
          state.patternFilter = String(p.id);
          renderAll();
          var wbCard = document.getElementById('wb-active-card');
          if (wbCard) wbCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        els.radarGrid.appendChild(card);
      });

      /* Build Plain-Text Practice Summary for Copy Button & Email */
      var summaryLines = [
        'GarethEnglish.com | 4-Step Part 4 Elimination Workbench Summary',
        'Total Marks: ' + totalMarks + ' / ' + totalMax + ' (' + scoredCount + ' of ' + totalItems + ' items marked)',
        'C1 Advanced (CAE): ' + c1Marks + ' / ' + c1Max + ' (' + c1Scored + '/' + c1Total + ' items)',
        'C2 Proficiency (CPE): ' + c2Marks + ' / ' + c2Max + ' (' + c2Scored + '/' + c2Total + ' items)',
        'Pattern Breakdown:'
      ];
      PATTERNS.forEach(function (p) {
        var st = patStats[p.id];
        summaryLines.push('- ' + p.name + ': ' + st.earned + '/' + st.possible + ' marks (' + st.scored + '/' + st.total + ' tried)');
      });
      if (weakestPat && weakestRatio < 0.85) {
        summaryLines.push('Priority Pattern to Drill Next: ' + weakestPat.name);
      } else if (scoredCount === 0) {
        summaryLines.push('Next Step: Mark at least 3 transformations above to map your weakest pattern.');
      } else {
        summaryLines.push('Next Step: Strong accuracy so far. Push the remaining C2 items under timed conditions.');
      }

      var summaryText = summaryLines.join('\n');
      if (els.summaryPre) {
        els.summaryPre.textContent = summaryText;
      }
      if (els.emailLink) {
        els.emailLink.href = 'mailto:gareth@garethenglish.com?subject=' +
          encodeURIComponent('Part 4 Elimination Workbench Summary (' + totalMarks + '/' + totalMax + ')') +
          '&body=' + encodeURIComponent(summaryText);
      }

      /* Update Personal Best Pill, Mastery Badges & Study Notes Preview */
      var accuracyPct = scoredCount > 0 ? Math.round((totalMarks / (scoredCount * 2)) * 100) : 0;
      var savedBest = loadPersonalBest();
      if (els.bestPill && els.bestReadout) {
        if (!savedBest) {
          els.bestPill.classList.remove('is-mastered');
          els.bestReadout.textContent = 'None yet';
        } else {
          els.bestPill.classList.toggle('is-mastered', Boolean(savedBest.mastered));
          els.bestReadout.textContent = savedBest.bestAccuracy + '% | Streak ' + (savedBest.bestStreak || 0) + (savedBest.mastered ? ' | Mastered' : '');
        }
      }

      if (els.masteryBadges) {
        var badges = [];
        var masteredNow = (scoredCount >= 4 && accuracyPct >= 85) || Boolean(savedBest && savedBest.mastered);
        if (state.sessionNewBest) {
          badges.push('<span class="wb-mastery-badge is-new-best">New Personal Best!</span>');
        }
        if (masteredNow) {
          badges.push('<span class="wb-mastery-badge is-mastered">Press Standard Mastered</span>');
        }
        if (savedBest) {
          var recMax = savedBest.bestMax || totalMax;
          badges.push('<span class="wb-mastery-badge is-record">Personal Best: ' + savedBest.bestScore + '/' + recMax + ' (' + savedBest.bestAccuracy + '%) | Best Streak: ' + (savedBest.bestStreak || 0) + '</span>');
        }
        els.masteryBadges.innerHTML = badges.join('');
        els.masteryBadges.hidden = badges.length === 0;
      }

      if (els.midNotesBar) {
        els.midNotesBar.hidden = scoredCount === 0;
      }
      if (els.midNotesLabel) {
        els.midNotesLabel.textContent = 'Study notes ready (' + scoredCount + (scoredCount === 1 ? ' item marked)' : ' items marked)');
      }
      if (els.notesPre) {
        els.notesPre.textContent = scoredCount > 0
          ? buildStudyNotesText(totalMarks, scoredCount, accuracyPct)
          : 'Mark at least one Part 4 transformation above to generate your plain-text Cambridge revision sheet.';
      }
    }

    function buildStudyNotesText(totalMarks, scoredCount, accuracyPct) {
      var totalItems = PART4_ITEMS.length;
      var totalMax = totalItems * 2;
      var savedBest = loadPersonalBest();
      var missedItems = [];
      var masteredItems = [];
      PART4_ITEMS.forEach(function (item) {
        var rec = state.progress[item.id];
        if (!rec || typeof rec.bestMarks !== 'number') return;
        if (rec.bestMarks < 2) {
          missedItems.push({ item: item, rec: rec });
        } else {
          masteredItems.push({ item: item, rec: rec });
        }
      });

      var lines = [
        'GARETHENGLISH.COM | 4-STEP PART 4 ELIMINATION WORKBENCH: STUDY NOTES',
        'Date: ' + getTodayIso() + ' | Marked: ' + scoredCount + ' / ' + totalItems + ' items',
        'Session Score: ' + totalMarks + ' / ' + (scoredCount * 2) + ' marks (' + accuracyPct + '% accuracy) | Best Streak: ' + state.bestStreak,
        savedBest
          ? 'Personal Best: ' + savedBest.bestScore + '/' + (savedBest.bestMax || totalMax) + ' (' + savedBest.bestAccuracy + '% accuracy, Best Streak ' + (savedBest.bestStreak || 0) + ')' + (savedBest.mastered ? ' | Press Standard Mastered' : '')
          : 'Personal Best: First recorded session',
        ''
      ];

      lines.push('MISSED / TRICKY TRANSFORMATIONS TO REVIEW (' + missedItems.length + '):');
      if (missedItems.length === 0) {
        lines.push('None. Every marked transformation reached 2/2 split credit.');
      } else {
        missedItems.forEach(function (entry, idx) {
          var it = entry.item;
          var pat = getPatternById(it.patternId);
          lines.push((idx + 1) + '. Item #' + it.id + ' [' + it.level + ' | ' + pat.shortName + '] Keyword: ' + it.keyword + ' (' + entry.rec.bestMarks + '/2)');
          lines.push('   Sentence 1: ' + it.s1Tokens.join(' '));
          lines.push('   Sentence 2: ' + (it.pre ? it.pre + ' ' : '') + '[ ... ] ' + it.post);
          if (entry.rec.lastAnswer) lines.push('   Your Answer: ' + entry.rec.lastAnswer);
          lines.push('   Cambridge Model: ' + it.modelSplit);
          lines.push('   Desk Note: ' + it.deskNote);
        });
      }

      lines.push('');
      lines.push('COMPLETED TARGET MODELS (' + masteredItems.length + '):');
      if (masteredItems.length === 0) {
        lines.push('Complete an item at 2/2 to log verified target models here.');
      } else {
        masteredItems.forEach(function (entry, idx) {
          var it = entry.item;
          lines.push((idx + 1) + '. Item #' + it.id + ' (' + it.keyword + '): ' + (it.pre ? it.pre + ' ' : '') + it.accepted[0] + ' ' + it.post + ' [' + it.modelSplit + ']');
        });
      }

      lines.push('');
      lines.push('Practice workbench: https://garethenglish.com/part4-elimination-workbench.html');
      return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
    }

    function updatePersonalBestFromProgress() {
      var totalMarks = 0;
      var scoredCount = 0;
      PART4_ITEMS.forEach(function (it) {
        var r = state.progress[it.id];
        if (r && typeof r.bestMarks === 'number') {
          scoredCount += 1;
          totalMarks += r.bestMarks;
        }
      });
      if (scoredCount === 0) return;

      var accuracyPct = Math.round((totalMarks / (scoredCount * 2)) * 100);
      var prev = loadPersonalBest();
      var masteredNow = scoredCount >= 4 && accuracyPct >= 85;
      var isNewBest = false;

      if (!prev) {
        isNewBest = totalMarks > 0;
      } else if (
        totalMarks > (prev.bestScore || 0) ||
        accuracyPct > (prev.bestAccuracy || 0) ||
        state.bestStreak > (prev.bestStreak || 0)
      ) {
        isNewBest = totalMarks > 0;
      }
      if (isNewBest) state.sessionNewBest = true;

      savePersonalBest({
        bestScore: Math.max(totalMarks, prev ? (prev.bestScore || 0) : 0),
        bestMax: PART4_ITEMS.length * 2,
        bestAccuracy: Math.max(accuracyPct, prev ? (prev.bestAccuracy || 0) : 0),
        bestStreak: Math.max(state.bestStreak, prev ? (prev.bestStreak || 0) : 0),
        mastered: Boolean(masteredNow || (prev && prev.mastered)),
        roundsCompleted: (prev ? (prev.roundsCompleted || 0) : 0) + 1,
        updatedAt: getTodayIso()
      });
    }

    var notesCopyTimers = new WeakMap();
    async function handleCopyStudyNotes(buttonEl, statusEl) {
      var totalMarks = 0;
      var scoredCount = 0;
      PART4_ITEMS.forEach(function (it) {
        var r = state.progress[it.id];
        if (r && typeof r.bestMarks === 'number') {
          scoredCount += 1;
          totalMarks += r.bestMarks;
        }
      });
      if (scoredCount === 0) {
        if (statusEl) {
          statusEl.classList.add('is-error');
          statusEl.textContent = 'Mark at least 1 item first.';
        }
        return;
      }
      var accuracyPct = Math.round((totalMarks / (scoredCount * 2)) * 100);
      var text = buildStudyNotesText(totalMarks, scoredCount, accuracyPct);
      if (els.notesPre) els.notesPre.textContent = text;

      var ok = false;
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
        } catch (__) {
          ok = false;
        }
      }

      if (buttonEl) {
        clearTimeout(notesCopyTimers.get(buttonEl));
        buttonEl.classList.toggle('is-copied', ok);
      }
      if (statusEl) {
        statusEl.classList.toggle('is-error', !ok);
        statusEl.textContent = ok ? 'Copied to clipboard!' : 'Preview opened below to copy manually.';
      }
      if (ok) {
        AudioFX.stepOk();
        AccessibleFormSync.announcePolite('Part 4 study notes copied to clipboard.');
      } else {
        if (els.notesDetails) els.notesDetails.open = true;
        if (els.notesPre) els.notesPre.focus();
        AccessibleFormSync.announcePolite('Clipboard blocked. Study notes preview opened below.');
      }
      if (buttonEl) {
        notesCopyTimers.set(buttonEl, setTimeout(function () {
          buttonEl.classList.remove('is-copied');
          if (statusEl && ok) statusEl.textContent = '';
        }, 2400));
      }
    }

    function buildShareResultText() {
      var today = getTodayIso();
      if (state.sprintMode && state.sprintQueueIds.length > 0) {
        var sprintEarned = 0;
        var sprintMax = state.sprintQueueIds.length * 2;
        var sprintSquares = state.sprintQueueIds.map(function (id) {
          var m = state.sprintMarks[id];
          if (typeof m === 'number') sprintEarned += m;
          return m === 2 ? '🟩' : (m === 1 ? '🟨' : '🟥');
        });
        var sprintPct = sprintMax > 0 ? Math.round((sprintEarned / sprintMax) * 100) : 0;
        var sprintLabel = state.sprintDailySeed
          ? ('Daily 6-Item Exam Sprint (' + state.sprintDailySeed + ')')
          : ('6-Item Exam Sprint (' + today + ')');
        return [
          'Part 4 Elimination Workbench | ' + sprintLabel,
          sprintSquares.join(''),
          sprintEarned + '/' + sprintMax + ' Marks (' + sprintPct + '%) · 6 Core Patterns',
          SHARE_DAILY_URL
        ].join('\n').split(String.fromCharCode(8212)).join(' - ');
      }

      var markedSquares = [];
      var totalMarks = 0;
      var scoredCount = 0;
      PART4_ITEMS.forEach(function (it) {
        var rec = state.progress[it.id];
        if (rec && typeof rec.bestMarks === 'number') {
          scoredCount += 1;
          totalMarks += rec.bestMarks;
          markedSquares.push(rec.bestMarks === 2 ? '🟩' : (rec.bestMarks === 1 ? '🟨' : '🟥'));
        }
      });
      var rows = [];
      for (var i = 0; i < markedSquares.length; i += 12) {
        rows.push(markedSquares.slice(i, i + 12).join(''));
      }
      var denom = scoredCount > 0 ? (scoredCount * 2) : (PART4_ITEMS.length * 2);
      var pct = denom > 0 ? Math.round((totalMarks / denom) * 100) : 0;
      return [
        'Part 4 Elimination Workbench | C1/C2 Practice (' + today + ')',
        rows.length ? rows.join('\n') : '🟥',
        totalMarks + '/' + denom + ' Marks (' + pct + '%) · ' + scoredCount + ' Items · Streak: ' + state.bestStreak,
        SHARE_DAILY_URL
      ].join('\n').split(String.fromCharCode(8212)).join(' - ');
    }

    async function handleShareResult(buttonEl, statusEl) {
      var text = buildShareResultText();
      var ok = false;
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
        } catch (__) {
          ok = false;
        }
      }

      if (buttonEl) {
        clearTimeout(notesCopyTimers.get(buttonEl));
        if (!buttonEl.dataset.origHtml) buttonEl.dataset.origHtml = buttonEl.innerHTML;
        buttonEl.classList.toggle('is-copied', ok);
        if (ok) buttonEl.textContent = '✓ Copied!';
      }
      if (statusEl) {
        statusEl.classList.toggle('is-error', !ok);
        statusEl.textContent = ok ? 'Result copied!' : 'Copy blocked by browser.';
      }
      if (ok) {
        AudioFX.stepOk();
        showCopyToast('Result copied!');
        AccessibleFormSync.announcePolite('Result copied!');
      }
      if (buttonEl) {
        notesCopyTimers.set(buttonEl, setTimeout(function () {
          buttonEl.classList.remove('is-copied');
          if (buttonEl.dataset.origHtml) buttonEl.innerHTML = buttonEl.dataset.origHtml;
          if (statusEl && ok) statusEl.textContent = '';
        }, 2200));
      }
      return text;
    }

    function renderActiveCard() {
      var item = getItemById(state.activeItemId);
      var sess = getSessionFor(item.id);
      var rec = state.progress[item.id];
      var pat = getPatternById(item.patternId);

      if (state.sprintMode) {
        var sprintPos = state.sprintQueueIds.indexOf(item.id);
        els.cardNum.textContent = 'Sprint ' + (sprintPos >= 0 ? sprintPos + 1 : 1) + ' of ' + state.sprintQueueIds.length + ' (Item #' + item.id + ')';
      } else {
        els.cardNum.textContent = 'Item #' + item.id + ' of ' + PART4_ITEMS.length;
      }
      els.cardLevel.textContent = item.level === 'C1' ? 'C1 Advanced (CAE)' : 'C2 Proficiency (CPE)';
      els.cardLevel.classList.toggle('is-c2', item.level === 'C2');
      els.cardPattern.textContent = pat.name;

      els.cardStatus.className = 'wb-badge-status';
      var shownMarks = state.sprintMode
        ? (typeof state.sprintMarks[item.id] === 'number' ? state.sprintMarks[item.id] : null)
        : (rec && typeof rec.bestMarks === 'number' ? rec.bestMarks : null);
      if (typeof shownMarks === 'number') {
        els.cardStatus.classList.add('is-mark-' + shownMarks);
        els.cardStatus.textContent = shownMarks + ' / 2 Marks Earned';
      } else {
        els.cardStatus.textContent = 'Not marked yet';
      }

      els.step1Hint.textContent = '';
      renderStep1(item, sess);

      function handleTensePick(idx) {
        sess.tensePick = idx;
        if (item.tenseOptions[idx].correct) AudioFX.stepOk();
        else AudioFX.nudge();
        renderDiagnosticStep(els.tensePills, els.tenseFeedback, item.tenseOptions, sess.tensePick, handleTensePick);
        renderStepProgress(item, sess);
        AccessibleFormSync.announcePolite(item.tenseOptions[idx].feedback);
      }

      function handleVoicePick(idx) {
        sess.voicePick = idx;
        if (item.voiceOptions[idx].correct) AudioFX.stepOk();
        else AudioFX.nudge();
        renderDiagnosticStep(els.voicePills, els.voiceFeedback, item.voiceOptions, sess.voicePick, handleVoicePick);
        renderStepProgress(item, sess);
        AccessibleFormSync.announcePolite(item.voiceOptions[idx].feedback);
      }

      renderDiagnosticStep(els.tensePills, els.tenseFeedback, item.tenseOptions, sess.tensePick, handleTensePick);
      renderDiagnosticStep(els.voicePills, els.voiceFeedback, item.voiceOptions, sess.voicePick, handleVoicePick);

      els.keywordDisplay.textContent = item.keyword;
      els.s2Sentence.innerHTML =
        (item.pre ? escapeHtml(item.pre) + ' ' : '') +
        '<span id="wb-live-slot-text" class="wb-s2-live-slot">' +
          formatLiveSlotHtml(normaliseText(sess.draft), item.keyword) +
        '</span> ' +
        escapeHtml(item.post);

      els.answerInput.value = sess.draft || '';
      els.answerInput.placeholder = 'Type 3 to 6 words including ' + item.keyword + '...';
      AccessibleFormSync.clearVisualFallback(els.answerInput);
      updateLiveGuards(item, els.answerInput.value);

      renderStepProgress(item, sess);
      renderVerdict(item, sess.lastGrade);
      renderModel(item, sess.modelOpen);
      if (els.nextBtnBottom) {
        els.nextBtnBottom.textContent = sess.justGradedReadyNext ? 'Next Item (Enter) \u2192' : 'Next Item \u2192';
      }
    }

    function renderAll() {
      var list = ensureActiveInFilter();
      updateFilterButtons();
      renderItemStrip(list);
      renderActiveCard();
      renderSummaryAndRadar();
      renderSetBanner(list);
      syncSoundUI();
    }

    function stepItem(delta) {
      var list = getFilteredItems();
      if (!list.length) return;
      var curIdx = 0;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === state.activeItemId) {
          curIdx = i;
          break;
        }
      }
      var nextIdx = (curIdx + delta + list.length) % list.length;
      state.activeItemId = list[nextIdx].id;
      saveState();
      renderAll();
    }

    /* Event Wiring */
    els.levelBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.missedOnly = false;
        state.missedQueueIds = [];
        state.levelFilter = btn.getAttribute('data-level-filter') || 'ALL';
        if (state.sprintMode) {
          startExamSprint();
          return;
        }
        AudioFX.penClick();
        renderAll();
      });
    });

    els.patternBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.missedOnly = false;
        state.missedQueueIds = [];
        state.sprintMode = false;
        state.sprintQueueIds = [];
        state.sprintMarks = {};
        state.patternFilter = btn.getAttribute('data-pattern-filter') || 'ALL';
        AudioFX.penClick();
        renderAll();
      });
    });

    if (els.sprintFilterBtn) {
      els.sprintFilterBtn.addEventListener('click', function () {
        if (state.sprintMode) {
          exitExamSprint();
        } else {
          startExamSprint();
        }
      });
    }

    if (els.reshuffleSprintBtn) {
      els.reshuffleSprintBtn.addEventListener('click', startExamSprint);
    }

    if (els.exitSprintBtn) {
      els.exitSprintBtn.addEventListener('click', exitExamSprint);
    }

    if (els.missedFilterBtn) {
      els.missedFilterBtn.addEventListener('click', function () {
        if (state.missedOnly) {
          exitReplayMissed();
        } else {
          startReplayMissed();
        }
      });
    }

    if (els.exitMissedBtn) {
      els.exitMissedBtn.addEventListener('click', exitReplayMissed);
    }

    if (els.replayMissedReportBtn) {
      els.replayMissedReportBtn.addEventListener('click', function () {
        startReplayMissed();
      });
    }

    if (els.replayMissedSetBtn) {
      els.replayMissedSetBtn.addEventListener('click', function () {
        var action = els.replayMissedSetBtn.getAttribute('data-banner-action');
        if (action === 'exit-missed') {
          exitReplayMissed();
          return;
        }
        if (action === 'new-sprint') {
          startExamSprint();
          return;
        }
        if (action === 'replay-missed-sprint') {
          var sprintMissed = state.sprintQueueIds.filter(function (id) {
            return typeof state.sprintMarks[id] === 'number' && state.sprintMarks[id] < 2;
          });
          startReplayMissed(sprintMissed);
          return;
        }
        if (action === 'replay-missed-set') {
          var setMissed = getFilteredItems()
            .filter(function (it) {
              var rec = state.progress[it.id];
              return rec && rec.bestMarks < 2;
            })
            .map(function (it) { return it.id; });
          startReplayMissed(setMissed);
          return;
        }
        startReplayMissed();
      });
    }

    if (els.stepPills && els.stepPills.length) {
      els.stepPills.forEach(function (pill) {
        pill.addEventListener('click', function () {
          var stepNum = pill.getAttribute('data-step-jump');
          var targetBox = document.getElementById('wb-step-' + stepNum);
          AudioFX.penClick();
          if (targetBox) {
            targetBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            if (stepNum === '4' && els.answerInput) {
              els.answerInput.focus({ preventScroll: true });
            }
          }
        });
      });
    }

    els.prevBtn.addEventListener('click', function () {
      AudioFX.penClick();
      stepItem(-1);
    });
    els.nextBtnTop.addEventListener('click', function () {
      AudioFX.penClick();
      stepItem(1);
    });
    els.nextBtnBottom.addEventListener('click', function () {
      AudioFX.penClick();
      stepItem(1);
      var card = document.getElementById('wb-active-card');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    els.toggleEchoesBtn.addEventListener('click', function () {
      var item = getItemById(state.activeItemId);
      var sess = getSessionFor(item.id);
      if (sess.struckIndices.length >= item.echoIndices.length) {
        sess.struckIndices = [];
        AudioFX.strike();
      } else {
        sess.struckIndices = item.echoIndices.slice();
        AudioFX.deficitLit();
        AccessibleFormSync.announcePolite('Echoes struck. Surviving semantic deficit: ' + item.deficitSummary);
      }
      els.step1Hint.textContent = '';
      renderStep1(item, sess);
      renderStepProgress(item, sess);
    });

    els.answerInput.addEventListener('input', function () {
      var item = getItemById(state.activeItemId);
      var sess = getSessionFor(item.id);
      sess.draft = els.answerInput.value;
      sess.justGradedReadyNext = false;
      if (els.nextBtnBottom) els.nextBtnBottom.textContent = 'Next Item \u2192';
      updateLiveGuards(item, els.answerInput.value);
    });

    els.answerInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var item = getItemById(state.activeItemId);
        var sess = getSessionFor(item.id);
        if (sess.justGradedReadyNext) {
          e.preventDefault();
          sess.justGradedReadyNext = false;
          AudioFX.penClick();
          stepItem(1);
          if (els.answerInput) els.answerInput.focus();
        }
      }
    });

    els.solveForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var item = getItemById(state.activeItemId);
      var sess = getSessionFor(item.id);
      var rawVal = els.answerInput.value;
      sess.draft = rawVal;
      updateLiveGuards(item, rawVal);

      if (!els.answerInput.checkValidity()) {
        AccessibleFormSync.markSubmitInvalid(els.answerInput);
        AudioFX.mark0();
        els.answerInput.focus();
        return;
      }

      AccessibleFormSync.clearVisualFallback(els.answerInput);
      var grade = gradeAttempt(item, rawVal);
      sess.lastGrade = grade;
      sess.justGradedReadyNext = grade.marks === 2;

      var prev = state.progress[item.id];
      var best = prev && typeof prev.bestMarks === 'number'
        ? Math.max(prev.bestMarks, grade.marks)
        : grade.marks;

      state.progress[item.id] = {
        bestMarks: best,
        lastAnswer: rawVal.trim(),
        lastGrade: grade
      };
      if (state.sprintMode) {
        state.sprintMarks[item.id] = grade.marks;
      }
      if (grade.marks === 2) {
        state.streak += 1;
        if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      } else {
        state.streak = 0;
      }
      saveState();
      updatePersonalBestFromProgress();

      if (grade.marks === 2) AudioFX.mark2();
      else if (grade.marks === 1) AudioFX.mark1();
      else AudioFX.mark0();

      var list = getFilteredItems();
      if (state.sprintMode) {
        var sprintScoredCount = state.sprintQueueIds.filter(function (id) {
          return typeof state.sprintMarks[id] === 'number';
        }).length;
        if (state.sprintQueueIds.length > 0 && sprintScoredCount === state.sprintQueueIds.length) {
          recordStudyDay(state.sprintDailySeed || undefined);
        }
      } else {
        var setAllScored = list.length > 0 && list.every(function (it) {
          return state.progress[it.id] && typeof state.progress[it.id].bestMarks === 'number';
        });
        var patItems = PART4_ITEMS.filter(function (it) { return it.patternId === item.patternId; });
        var patComplete = patItems.length > 0 && patItems.every(function (it) {
          return state.progress[it.id] && typeof state.progress[it.id].bestMarks === 'number';
        });
        if (setAllScored || patComplete) {
          recordStudyDay();
        }
      }
      renderVerdict(item, grade);
      renderStepProgress(item, sess);
      renderItemStrip(list);
      updateFilterButtons();
      renderSummaryAndRadar();
      renderSetBanner(list);

      if (els.nextBtnBottom) {
        els.nextBtnBottom.textContent = sess.justGradedReadyNext ? 'Next Item (Enter) \u2192' : 'Next Item \u2192';
      }

      var rec = state.progress[item.id];
      var badgeMarks = state.sprintMode ? grade.marks : rec.bestMarks;
      els.cardStatus.className = 'wb-badge-status is-mark-' + badgeMarks;
      els.cardStatus.textContent = badgeMarks + ' / 2 Marks Earned';
      AccessibleFormSync.announcePolite(grade.marks + ' out of 2 marks. ' + grade.message);
    });

    els.revealBtn.addEventListener('click', function () {
      var item = getItemById(state.activeItemId);
      var sess = getSessionFor(item.id);
      sess.modelOpen = !sess.modelOpen;
      renderModel(item, sess.modelOpen);
      if (sess.modelOpen) {
        AudioFX.stepOk();
        AccessibleFormSync.announcePolite('Cambridge model revealed: ' + item.modelSplit);
      }
    });

    function toggleWorkbenchMute() {
      state.soundMuted = !AudioFX.isMuted();
      AudioFX.setMuted(state.soundMuted);
      saveState();
      syncSoundUI();
      if (!state.soundMuted) AudioFX.stepOk();
      AccessibleFormSync.announcePolite(state.soundMuted ? 'Workbench sound muted.' : 'Workbench sound enabled.');
    }

    if (els.soundBtn) {
      els.soundBtn.addEventListener('click', toggleWorkbenchMute);
    }

    if (els.copyNotesBtn) {
      els.copyNotesBtn.addEventListener('click', function () {
        handleCopyStudyNotes(els.copyNotesBtn, els.notesStatus);
      });
    }

    if (els.shareResultBtn) {
      els.shareResultBtn.addEventListener('click', function () {
        handleShareResult(els.shareResultBtn, els.shareStatus);
      });
    }

    if (els.bannerShareBtn) {
      els.bannerShareBtn.addEventListener('click', function () {
        handleShareResult(els.bannerShareBtn, null);
      });
    }

    if (els.midCopyNotesBtn) {
      els.midCopyNotesBtn.addEventListener('click', function () {
        handleCopyStudyNotes(els.midCopyNotesBtn, els.midNotesStatus);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey) return;
      var active = document.activeElement;
      var tag = active && active.tagName ? active.tagName.toLowerCase() : '';
      var inTextField = Boolean(active && (tag === 'input' || tag === 'textarea' || tag === 'select' || active.isContentEditable));
      var key = e.key;

      if ((key === 'm' || key === 'M') && (!inTextField || e.altKey)) {
        e.preventDefault();
        toggleWorkbenchMute();
        return;
      }
      if (inTextField || e.altKey) return;

      if (key === 'r' || key === 'R') {
        e.preventDefault();
        if (els.revealBtn) els.revealBtn.click();
      } else if (key === '[' || key === 'ArrowLeft') {
        e.preventDefault();
        AudioFX.penClick();
        stepItem(-1);
      } else if (key === ']' || key === 'n' || key === 'N' || key === 'ArrowRight') {
        e.preventDefault();
        AudioFX.penClick();
        stepItem(1);
      } else if (key === 'Enter') {
        var onInteractive = Boolean(active && active.closest && active.closest('button, a, summary, input, textarea, select'));
        if (!onInteractive) {
          var item = getItemById(state.activeItemId);
          var sess = getSessionFor(item.id);
          e.preventDefault();
          if (sess.lastGrade) {
            AudioFX.penClick();
            stepItem(1);
          } else if (els.answerInput) {
            els.answerInput.focus();
          }
        }
      }
    });

    if (els.resetBtn) {
      var resetConfirmTimer = null;
      els.resetBtn.addEventListener('click', function () {
        if (!els.resetBtn.classList.contains('is-confirming')) {
          els.resetBtn.classList.add('is-confirming');
          els.resetBtn.textContent = 'Click again to reset';
          resetConfirmTimer = setTimeout(function () {
            els.resetBtn.classList.remove('is-confirming');
            els.resetBtn.textContent = 'Reset Progress';
          }, 3500);
          return;
        }
        clearTimeout(resetConfirmTimer);
        els.resetBtn.classList.remove('is-confirming');
        els.resetBtn.textContent = 'Reset Progress';
        state.progress = {};
        state.session = {};
        state.missedOnly = false;
        state.missedQueueIds = [];
        state.sprintMode = false;
        state.sprintQueueIds = [];
        state.sprintMarks = {};
        state.streak = 0;
        state.bestStreak = 0;
        state.sessionNewBest = false;
        saveState();
        renderAll();
        AccessibleFormSync.announcePolite('All Part 4 workbench progress has been reset.');
      });
    }

    window.__gmPart4Workbench = {
      buildShareResultText: buildShareResultText,
      recordStudyDay: recordStudyDay,
      getState: function () { return state; }
    };

    if (state.autoStartDailySprint) {
      startExamSprint({ dailySeeded: true, silent: true });
    } else {
      renderAll();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWorkbench);
  } else {
    initWorkbench();
  }
})();
