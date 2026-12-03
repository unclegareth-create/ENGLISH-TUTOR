/* ==========================================================================
   Interactive 4-Step Part 4 Elimination Workbench (GarethEnglish.com)
   24 Original Cambridge C1 Advanced & C2 Proficiency Items (48 Split Marks)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'gm_part4_workbench_v1';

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

  function findMutatedKeyword(text, keyword) {
    var k = String(keyword || '').toLowerCase();
    var tokens = extractAnswerTokens(text);
    if (tokens.indexOf(k) !== -1) return null;
    var stem = k.replace(/e$/, '');
    var last = k.slice(-1);
    var yStem = k.endsWith('y') ? k.slice(0, -1) : null;
    var edStem = k.endsWith('ed') ? k.slice(0, -2) : null;
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (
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

  /* Export pure logic for Node verification scripts */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      PATTERNS: PATTERNS,
      PART4_ITEMS: PART4_ITEMS,
      countCambridgeWords: countCambridgeWords,
      detectContractions: detectContractions,
      hasExactKeyword: hasExactKeyword,
      findMutatedKeyword: findMutatedKeyword,
      gradeAttempt: gradeAttempt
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

    return {
      isMuted: function () { return muted; },
      setMuted: function (val) { muted = Boolean(val); },
      strike: function () { playTone(380, 0.06, 'triangle', 0.035, 0); },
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
    activeItemId: 1,
    soundMuted: false,
    progress: {},
    session: {}
  };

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
        lastGrade: saved ? saved.lastGrade || null : null
      };
    }
    return state.session[itemId];
  }

  function getFilteredItems() {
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
      var lv = (params.get('level') || '').toUpperCase();
      if (lv === 'C1' || lv === 'C2') {
        state.levelFilter = lv;
      }
      var pat = params.get('pattern');
      if (pat && /^[1-6]$/.test(pat)) {
        state.patternFilter = pat;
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
      progressFill: document.getElementById('wb-progress-fill'),
      soundBtn: document.getElementById('wb-sound-btn'),
      resetBtn: document.getElementById('wb-reset-btn'),
      levelBtns: document.querySelectorAll('[data-level-filter]'),
      patternBtns: document.querySelectorAll('[data-pattern-filter]'),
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
      if (lbl) lbl.textContent = muted ? 'Sound: Off' : 'Sound: On';
    }

    function ensureActiveInFilter() {
      var list = getFilteredItems();
      if (list.length === 0) {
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
        btn.setAttribute('aria-pressed', String(val === state.levelFilter));
      });
      els.patternBtns.forEach(function (btn) {
        var val = btn.getAttribute('data-pattern-filter');
        btn.setAttribute('aria-pressed', String(val === String(state.patternFilter)));
      });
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
        slotEl.textContent = trimmed ? trimmed : '3 to 6 words';
      }

      /* Live Cambridge Word Counter pill */
      if (els.wcPill) {
        els.wcPill.classList.remove('is-ok', 'is-bad');
        var contrSuffix = contractions.length > 0
          ? ' (' + contractions.map(function (c) { return c.token + ' = ' + c.words; }).join(', ') + ')'
          : '';
        els.wcPill.textContent = wc + ' / 3-6 words' + contrSuffix;
        if (wc >= 3 && wc <= 6) {
          els.wcPill.classList.add('is-ok');
        } else if (wc > 0) {
          els.wcPill.classList.add('is-bad');
        }
      }

      /* Live Keyword Lock pill */
      if (els.kwPill) {
        els.kwPill.classList.remove('is-ok', 'is-bad');
        if (!trimmed) {
          els.kwPill.textContent = item.keyword + ': waiting';
        } else if (kwOk) {
          els.kwPill.textContent = item.keyword + ' intact';
          els.kwPill.classList.add('is-ok');
        } else if (mutated) {
          els.kwPill.textContent = 'Altered: "' + mutated + '" (keep ' + item.keyword + ')';
          els.kwPill.classList.add('is-bad');
        } else {
          els.kwPill.textContent = 'Missing ' + item.keyword;
          els.kwPill.classList.add('is-bad');
        }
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
        var rec = state.progress[it.id];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wb-item-chip';
        if (it.id === state.activeItemId) {
          btn.classList.add('is-current');
          btn.setAttribute('aria-current', 'true');
        }
        if (rec && typeof rec.bestMarks === 'number') {
          btn.classList.add('is-mark-' + rec.bestMarks);
        }
        btn.innerHTML =
          '<span class="wb-chip-dot" aria-hidden="true"></span>' +
          '<span>#' + it.id + ' ' + escapeHtml(it.keyword) + '</span>';
        btn.setAttribute('aria-label', 'Item ' + it.id + ', ' + it.level + ', keyword ' + it.keyword);
        btn.addEventListener('click', function () {
          state.activeItemId = it.id;
          saveState();
          renderAll();
        });
        els.itemStrip.appendChild(btn);
      });

      var filterDesc = state.levelFilter === 'ALL' ? 'All Levels' : (state.levelFilter + ' Only');
      if (state.patternFilter !== 'ALL') {
        filterDesc += ' / ' + getPatternById(Number(state.patternFilter)).shortName;
      }
      els.itemNavLabel.textContent = 'Showing ' + (activeIdx + 1) + ' of ' + filteredList.length + ' (' + filterDesc + ')';
    }

    function renderSummaryAndRadar() {
      var totalMarks = 0;
      var scoredCount = 0;
      var c1Marks = 0;
      var c1Scored = 0;
      var c2Marks = 0;
      var c2Scored = 0;

      var patStats = {};
      PATTERNS.forEach(function (p) {
        patStats[p.id] = { earned: 0, possible: 8, scored: 0, total: 4 };
      });

      PART4_ITEMS.forEach(function (item) {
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

      var pct = Math.round((totalMarks / 48) * 100);
      if (els.totalMarks) els.totalMarks.textContent = totalMarks + ' / 48 marks';
      if (els.itemsScored) els.itemsScored.textContent = scoredCount + ' / 24 scored';
      if (els.progressFill) els.progressFill.style.width = pct + '%';

      if (els.metricMarks) els.metricMarks.textContent = totalMarks + ' / 48 (' + pct + '%)';
      if (els.metricC1) els.metricC1.textContent = c1Marks + ' / 24 (' + c1Scored + '/12 tried)';
      if (els.metricC2) els.metricC2.textContent = c2Marks + ' / 24 (' + c2Scored + '/12 tried)';

      /* Render 6-Pattern Mastery Radar */
      els.radarGrid.innerHTML = '';
      var weakestPat = null;
      var weakestRatio = 2;

      PATTERNS.forEach(function (p) {
        var st = patStats[p.id];
        var ratio = st.scored > 0 ? (st.earned / (st.scored * 2)) : -1;
        var barPct = Math.round((st.earned / st.possible) * 100);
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
            '<span>' + escapeHtml(statusLabel) + ' (' + st.scored + '/4 items)</span>' +
            '<button type="button" class="wb-radar-jump" data-jump-pattern="' + p.id + '">Practise</button>' +
          '</div>';

        card.querySelector('[data-jump-pattern]').addEventListener('click', function () {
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
        'Total Marks: ' + totalMarks + ' / 48 (' + scoredCount + ' of 24 items marked)',
        'C1 Advanced (CAE): ' + c1Marks + ' / 24 (' + c1Scored + '/12 items)',
        'C2 Proficiency (CPE): ' + c2Marks + ' / 24 (' + c2Scored + '/12 items)',
        'Pattern Breakdown:'
      ];
      PATTERNS.forEach(function (p) {
        var st = patStats[p.id];
        summaryLines.push('- ' + p.name + ': ' + st.earned + '/8 marks (' + st.scored + '/4 tried)');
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
        els.emailLink.href = 'mailto:gareth_montgomery@hotmail.com?subject=' +
          encodeURIComponent('Part 4 Elimination Workbench Summary (' + totalMarks + '/48)') +
          '&body=' + encodeURIComponent(summaryText);
      }
    }

    function renderActiveCard() {
      var item = getItemById(state.activeItemId);
      var sess = getSessionFor(item.id);
      var rec = state.progress[item.id];
      var pat = getPatternById(item.patternId);

      els.cardNum.textContent = 'Item #' + item.id + ' of 24';
      els.cardLevel.textContent = item.level === 'C1' ? 'C1 Advanced (CAE)' : 'C2 Proficiency (CPE)';
      els.cardLevel.classList.toggle('is-c2', item.level === 'C2');
      els.cardPattern.textContent = pat.name;

      els.cardStatus.className = 'wb-badge-status';
      if (rec && typeof rec.bestMarks === 'number') {
        els.cardStatus.classList.add('is-mark-' + rec.bestMarks);
        els.cardStatus.textContent = rec.bestMarks + ' / 2 Marks Earned';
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
        AccessibleFormSync.announcePolite(item.tenseOptions[idx].feedback);
      }

      function handleVoicePick(idx) {
        sess.voicePick = idx;
        if (item.voiceOptions[idx].correct) AudioFX.stepOk();
        else AudioFX.nudge();
        renderDiagnosticStep(els.voicePills, els.voiceFeedback, item.voiceOptions, sess.voicePick, handleVoicePick);
        AccessibleFormSync.announcePolite(item.voiceOptions[idx].feedback);
      }

      renderDiagnosticStep(els.tensePills, els.tenseFeedback, item.tenseOptions, sess.tensePick, handleTensePick);
      renderDiagnosticStep(els.voicePills, els.voiceFeedback, item.voiceOptions, sess.voicePick, handleVoicePick);

      els.keywordDisplay.textContent = item.keyword;
      els.s2Sentence.innerHTML =
        (item.pre ? escapeHtml(item.pre) + ' ' : '') +
        '<span id="wb-live-slot-text" class="wb-s2-live-slot">' +
          escapeHtml(sess.draft ? sess.draft : '3 to 6 words') +
        '</span> ' +
        escapeHtml(item.post);

      els.answerInput.value = sess.draft || '';
      els.answerInput.placeholder = 'Type 3 to 6 words including ' + item.keyword + '...';
      AccessibleFormSync.clearVisualFallback(els.answerInput);
      updateLiveGuards(item, els.answerInput.value);

      renderVerdict(item, sess.lastGrade);
      renderModel(item, sess.modelOpen);
    }

    function renderAll() {
      var list = ensureActiveInFilter();
      updateFilterButtons();
      renderItemStrip(list);
      renderActiveCard();
      renderSummaryAndRadar();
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
        state.levelFilter = btn.getAttribute('data-level-filter') || 'ALL';
        renderAll();
      });
    });

    els.patternBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.patternFilter = btn.getAttribute('data-pattern-filter') || 'ALL';
        renderAll();
      });
    });

    els.prevBtn.addEventListener('click', function () { stepItem(-1); });
    els.nextBtnTop.addEventListener('click', function () { stepItem(1); });
    els.nextBtnBottom.addEventListener('click', function () {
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
    });

    els.answerInput.addEventListener('input', function () {
      var item = getItemById(state.activeItemId);
      var sess = getSessionFor(item.id);
      sess.draft = els.answerInput.value;
      updateLiveGuards(item, els.answerInput.value);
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

      var prev = state.progress[item.id];
      var best = prev && typeof prev.bestMarks === 'number'
        ? Math.max(prev.bestMarks, grade.marks)
        : grade.marks;

      state.progress[item.id] = {
        bestMarks: best,
        lastAnswer: rawVal.trim(),
        lastGrade: grade
      };
      saveState();

      if (grade.marks === 2) AudioFX.mark2();
      else if (grade.marks === 1) AudioFX.mark1();
      else AudioFX.mark0();

      renderVerdict(item, grade);
      renderItemStrip(getFilteredItems());
      renderSummaryAndRadar();

      var rec = state.progress[item.id];
      els.cardStatus.className = 'wb-badge-status is-mark-' + rec.bestMarks;
      els.cardStatus.textContent = rec.bestMarks + ' / 2 Marks Earned';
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

    if (els.soundBtn) {
      els.soundBtn.addEventListener('click', function () {
        state.soundMuted = !AudioFX.isMuted();
        AudioFX.setMuted(state.soundMuted);
        saveState();
        syncSoundUI();
        if (!state.soundMuted) AudioFX.stepOk();
      });
    }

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
        saveState();
        renderAll();
        AccessibleFormSync.announcePolite('All Part 4 workbench progress has been reset.');
      });
    }

    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWorkbench);
  } else {
    initWorkbench();
  }
})();
