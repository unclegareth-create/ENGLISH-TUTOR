/* ==========================================================================
   The Belfast Sub-Editor (GarethEnglish.com)
   Tactile De-Bloating & C1/C2 Prose-Tightening Game
   22 original sentences across 4 desks (including C2 Editorial Galley Proofs),
   2-step editing loop, Daily Copy Desk and Open Desk modes, Web Audio
   red-pencil and typewriter/press-stamp SFX, Invoker Commands copy verdict,
   zero em-dashes, zero dependencies.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Desk Metadata & 22 Original Copy-Desk Cases (4 Desks)
     ------------------------------------------------------------------------ */
  const DESKS = [
    { id: 'all', label: 'All 4 Desks (8)' },
    { id: 'ielts', label: 'Desk 1: IELTS (6)' },
    { id: 'academic', label: 'Desk 2: Academic (6)' },
    { id: 'executive', label: 'Desk 3: Executive & Press (6)' },
    { id: 'editorial', label: 'Desk 4: C2 Editorial (4)' },
    { id: 'marathon', label: 'Full 22-Card Desk' }
  ];

  const DESK_NAMES = {
    ielts: 'Desk 1: IELTS Task 2 Myth-Buster',
    academic: 'Desk 2: Academic & Research Prose',
    executive: 'Desk 3: Executive & Press Copy',
    editorial: 'Desk 4: C2 Editorial Galley Proofs'
  };

  const CASES = [
    /* ==================== DESK 1: IELTS TASK 2 MYTH-BUSTER ==================== */
    {
      id: 'ielts-01',
      desk: 'ielts',
      trapLabel: 'Thesaurus Trap: Plethora & Conundrum',
      segments: [
        { text: 'In this day and age,', bloat: true },
        { text: 'a plethora of', bloat: true },
        { text: 'urban commuters', bloat: false },
        { text: 'face', bloat: false },
        { text: 'the daily conundrum of', bloat: true },
        { text: 'severe traffic congestion,', bloat: false },
        { text: 'which is undeniably a major issue.', bloat: true }
      ],
      c1Device: 'What-Cleft Sentence',
      c1Highlight: 'What frustrates city commuters most is',
      c1Formula: 'What + Verb/Clause + BE + Core Focus Noun',
      options: [
        {
          id: 'a',
          text: 'What frustrates city commuters most is severe daily traffic congestion.',
          correct: true,
          device: 'What-Cleft Sentence',
          reason: 'Replaces four bloated templates with a clean What-cleft that puts the real problem in focus.'
        },
        {
          id: 'b',
          text: 'Currently, numerous urban commuters encounter the recurring conundrum of heavy traffic congestion.',
          correct: false,
          device: 'Thesaurus Swap',
          reason: 'Still clings to "conundrum" and stiff "encounter" padding instead of upgrading sentence structure.'
        },
        {
          id: 'c',
          text: 'Many people in cities hate sitting in traffic every single day.',
          correct: false,
          device: 'Informal Simplification',
          reason: 'Too conversational ("hate sitting") for a formal Task 2 argument and drops C1 structural control.'
        }
      ],
      deskNote: 'I see "In this day and age" and "a plethora of" on every second IELTS script that crosses my Belfast desk. Examiners do not hand out Band 8 for memorised thesaurus nouns; they reward clean syntactic control like a What-cleft.'
    },
    {
      id: 'ielts-02',
      desk: 'ielts',
      trapLabel: 'Template Cliche: Every Coin & Paramount',
      segments: [
        { text: 'Although every coin has two sides,', bloat: true },
        { text: 'it is of paramount importance that', bloat: true },
        { text: 'governments', bloat: false },
        { text: 'allocate more funding', bloat: false },
        { text: 'to public healthcare', bloat: false },
        { text: 'systems.', bloat: false }
      ],
      c1Device: "Preparatory 'It'",
      c1Highlight: 'It is essential that governments increase',
      c1Formula: 'It is + Adj + that + Subject + Base Verb',
      options: [
        {
          id: 'a',
          text: 'It is essential that governments increase funding for public healthcare, despite competing budget pressures.',
          correct: true,
          device: "Preparatory 'It'",
          reason: 'Trades the proverb cliche and "paramount importance" for crisp preparatory It plus a concrete concession.'
        },
        {
          id: 'b',
          text: 'While there are two sides to this argument, paramount funding must be allocated to healthcare.',
          correct: false,
          device: 'Broken Collocation',
          reason: '"Paramount funding" is unnatural English, and "two sides to this argument" is still empty throat-clearing.'
        },
        {
          id: 'c',
          text: 'Governments really need to spend a lot more money on hospitals right now.',
          correct: false,
          device: 'Under-Formalised',
          reason: 'Clear enough in speech, but "really need" and "a lot more" flatten the academic register.'
        }
      ],
      deskNote: 'Toss out "every coin has two sides" right off the bat. If you want balance, name the actual counter-pressure ("competing budget pressures") and let a clean preparatory "It is essential that..." carry the weight.'
    },
    {
      id: 'ielts-03',
      desk: 'ielts',
      trapLabel: 'Thesaurus Bloat: Ubiquitous & Myriad',
      segments: [
        { text: 'Smartphones', bloat: false },
        { text: 'have become ubiquitous in modern society,', bloat: true },
        { text: 'offering', bloat: false },
        { text: 'a myriad of countless', bloat: true },
        { text: 'distractions', bloat: false },
        { text: 'that can negatively affect', bloat: true },
        { text: "teenagers' sleep.", bloat: false }
      ],
      c1Device: 'Participle Clause',
      c1Highlight: 'thereby disrupting their sleep',
      c1Formula: 'Main Clause, + thereby + Result Participle (-ing)',
      options: [
        {
          id: 'a',
          text: 'Widespread smartphone use surrounds teenagers with constant distractions, thereby disrupting their sleep.',
          correct: true,
          device: 'Participle Clause',
          reason: 'Cuts the double redundancy ("myriad of countless") and closes with a natural result participle clause.'
        },
        {
          id: 'b',
          text: 'Smartphones are ubiquitous nowadays, presenting countless distractions for adolescent sleep patterns.',
          correct: false,
          device: 'Residual Bloat',
          reason: '"Ubiquitous nowadays" is still memorised list-speak, and "presenting distractions for sleep patterns" misfires.'
        },
        {
          id: 'c',
          text: 'Smartphones are everywhere and they distract teenagers so they cannot sleep well.',
          correct: false,
          device: 'Flat Chaining',
          reason: 'Plain English, yes, but chaining three clauses with "and... so..." misses the C1 range mark.'
        }
      ],
      deskNote: '"A myriad of countless" says the exact same thing twice, and "ubiquitous in modern society" reads like a textbook sticker. A single participle clause ("thereby disrupting their sleep") sounds calm, adult, and sharp.'
    },
    {
      id: 'ielts-04',
      desk: 'ielts',
      trapLabel: 'Robotic Opener: In a Nutshell',
      segments: [
        { text: 'In a nutshell,', bloat: true },
        { text: 'it is an undeniable fact that', bloat: true },
        { text: 'online courses', bloat: false },
        { text: 'give working adults', bloat: false },
        { text: 'greater flexibility', bloat: false },
        { text: 'than traditional', bloat: false },
        { text: 'evening classes.', bloat: false }
      ],
      c1Device: 'Passive Reporting',
      c1Highlight: 'are widely recognised to offer',
      c1Formula: 'Subject + BE + Adv + Past Participle + to-Infinitive',
      options: [
        {
          id: 'a',
          text: 'Online courses are widely recognised to offer working adults far greater flexibility than evening classes.',
          correct: true,
          device: 'Passive Reporting',
          reason: 'Replaces the juvenile idiom and over-claiming with measured C1 passive reporting.'
        },
        {
          id: 'b',
          text: 'To put it in a nutshell, online courses undeniably provide flexibility for adult learners.',
          correct: false,
          device: 'Idiom Retained',
          reason: 'Keeps the same informal "nutshell" filler and drops the direct comparison with evening classes.'
        },
        {
          id: 'c',
          text: 'Online courses are definitely much more flexible for busy adults than evening classes.',
          correct: false,
          device: 'Weak Intensifiers',
          reason: '"Definitely much more" reads like casual chat rather than measured academic prose.'
        }
      ],
      deskNote: '"In a nutshell" belongs in a pub chat, not an IELTS conclusion, and "undeniable fact" invites the examiner to disagree. Passive reporting ("are widely recognised to...") gives you authority without shouting.'
    },
    {
      id: 'ielts-05',
      desk: 'ielts',
      trapLabel: 'Heavy Thesaurus: Precipitating Stagnation',
      segments: [
        { text: 'The rapid closure of', bloat: false },
        { text: 'independent high-street shops', bloat: false },
        { text: 'is precipitating local economic stagnation', bloat: true },
        { text: 'and causing a decline in', bloat: true },
        { text: 'neighbourhood footfall.', bloat: false }
      ],
      c1Device: 'Participle Clause',
      c1Highlight: 'leaving high streets quieter and harder to revive',
      c1Formula: 'Gerund Subject + Active Verb, + Result Participle (-ing)',
      options: [
        {
          id: 'a',
          text: 'Closing independent shops drains local spending, leaving high streets quieter and harder to revive.',
          correct: true,
          device: 'Participle Clause',
          reason: 'Uses a concrete active verb ("drains") and a crisp participle clause instead of Latinate fog.'
        },
        {
          id: 'b',
          text: 'Rapid independent shop closures are precipitating economic decline and reducing community footfall.',
          correct: false,
          device: 'Thesaurus Stiffness',
          reason: '"Precipitating economic decline" still sounds stitched together from a Band 9 vocabulary PDF.'
        },
        {
          id: 'c',
          text: 'When small shops shut down fast, local areas lose money and fewer people walk around.',
          correct: false,
          device: 'B1 Register',
          reason: 'Understandable, but "shut down fast" and "walk around" lack C1 precision.'
        }
      ],
      deskNote: 'Nobody in real life says a closed bakery is "precipitating local economic stagnation". Plain verbs like "drains" paired with a tidy participle clause ("leaving high streets quieter") beat pompous Latinate nouns every day of the week.'
    },
    {
      id: 'ielts-06',
      desk: 'ielts',
      trapLabel: 'Double-Edge Cliche & Empty Filler',
      segments: [
        { text: 'Remote work', bloat: false },
        { text: 'is a double-edged sword,', bloat: true },
        { text: 'and to a large extent', bloat: true },
        { text: 'it can be said that', bloat: true },
        { text: 'it saves commuting time', bloat: false },
        { text: 'while isolating junior staff.', bloat: false }
      ],
      c1Device: 'Negative Inversion',
      c1Highlight: 'Not only does remote work save commuting hours, but it can also',
      c1Formula: 'Not only + Aux + Subject + Verb, + but + Subject + also...',
      options: [
        {
          id: 'a',
          text: 'Not only does remote work save commuting hours, but it can also isolate junior staff.',
          correct: true,
          device: 'Negative Inversion',
          reason: 'Strips out three filler clauses and uses clean C1 negative inversion to hold both halves in balance.'
        },
        {
          id: 'b',
          text: 'Remote work acts as a double-edged sword that largely saves commuting time yet isolates juniors.',
          correct: false,
          device: 'Cliche Kept',
          reason: 'Re-wraps the same tired metaphor ("double-edged sword") and trims awkwardly to "juniors".'
        },
        {
          id: 'c',
          text: 'Working from home saves travel time, although it is sometimes lonely for new workers.',
          correct: false,
          device: 'Softened Meaning',
          reason: 'Readable, but trades precise workplace framing ("isolating junior staff") for generic "lonely".'
        }
      ],
      deskNote: 'I could retire early if I had a pound for every "double-edged sword" and "it can be said that" I have crossed out. Cut the throat-clearing and let "Not only does... but it can also..." show real C1 balance.'
    },

    /* ==================== DESK 2: ACADEMIC & RESEARCH PROSE ==================== */
    {
      id: 'acad-01',
      desk: 'academic',
      trapLabel: 'Throat-Clearing Hedge',
      segments: [
        { text: 'It is worth noting that', bloat: true },
        { text: 'the preliminary findings', bloat: false },
        { text: 'of this study', bloat: true },
        { text: 'would seem to', bloat: true },
        { text: 'suggest that', bloat: false },
        { text: 'sleep deprivation', bloat: false },
        { text: 'impairs memory recall.', bloat: false }
      ],
      c1Device: 'Crisp Active Verb',
      c1Highlight: 'preliminary findings suggest that',
      c1Formula: 'Direct Subject + Measured Reporting Verb + that-Clause',
      options: [
        {
          id: 'a',
          text: 'These preliminary findings suggest that sleep deprivation impairs memory recall.',
          correct: true,
          device: 'Crisp Active Verb',
          reason: 'Keeps honest academic caution ("preliminary", "suggest") while stripping out three layers of throat-clearing.'
        },
        {
          id: 'b',
          text: 'It should be noted that the study findings appear to suggest impaired memory from lack of sleep.',
          correct: false,
          device: 'Double Hedge',
          reason: 'Still opens with passive filler ("It should be noted that") and stacks "appear to suggest".'
        },
        {
          id: 'c',
          text: 'This study proves that poor sleep destroys memory recall.',
          correct: false,
          device: 'Over-Claiming',
          reason: 'Short, but reckless: "proves" and "destroys" distort cautious preliminary evidence.'
        }
      ],
      deskNote: 'If a point is worth noting, just state it. And never stack "would seem to" on top of "suggest": one careful verb is scholarly, two in a row makes you sound afraid of your own data.'
    },
    {
      id: 'acad-02',
      desk: 'academic',
      trapLabel: 'Wordy Nominalisation',
      segments: [
        { text: 'The researchers', bloat: false },
        { text: 'carried out a comprehensive investigation into', bloat: true },
        { text: 'the utilisation of', bloat: true },
        { text: 'solar panels', bloat: false },
        { text: 'for the purpose of', bloat: true },
        { text: 'reducing winter bills.', bloat: false }
      ],
      c1Device: 'Crisp Active Verb',
      c1Highlight: 'examined how solar panels reduce',
      c1Formula: 'Agent + Active Verb + how + Subject + Verb',
      options: [
        {
          id: 'a',
          text: 'The researchers examined how solar panels reduce winter energy bills.',
          correct: true,
          device: 'Crisp Active Verb',
          reason: 'Turns two heavy nouns ("investigation", "utilisation") back into clean active verbs.'
        },
        {
          id: 'b',
          text: 'Researchers conducted an investigation into solar panel utilisation to reduce winter bills.',
          correct: false,
          device: 'Nominalisation Kept',
          reason: 'Still drags around "conducted an investigation" and "utilisation" when "examined" and "use" exist.'
        },
        {
          id: 'c',
          text: 'The researchers looked at solar panels to see about cheaper winter bills.',
          correct: false,
          device: 'Colloquial Drift',
          reason: '"Looked at" and "to see about" drop below academic research register.'
        }
      ],
      deskNote: '"Carried out a comprehensive investigation into the utilisation of" is nine words doing the job of "examined how". In academic English, strong verbs carry authority; padded nouns just slow the reader down.'
    },
    {
      id: 'acad-03',
      desk: 'academic',
      trapLabel: 'Dead Passive Padding',
      segments: [
        { text: 'A decision was taken by', bloat: true },
        { text: 'the ethics committee', bloat: false },
        { text: 'to postpone the clinical trial', bloat: false },
        { text: 'due to the fact that', bloat: true },
        { text: 'consent forms were incomplete.', bloat: false }
      ],
      c1Device: 'Participle Clause',
      c1Highlight: 'Finding the consent forms incomplete,',
      c1Formula: 'Fronted Participle (-ing) Phrase, + Active Subject + Verb',
      options: [
        {
          id: 'a',
          text: 'Finding the consent forms incomplete, the ethics committee postponed the clinical trial.',
          correct: true,
          device: 'Participle Clause',
          reason: 'Puts the cause cleanly up front in a participle clause and restores the committee as active subject.'
        },
        {
          id: 'b',
          text: 'Postponement of the clinical trial was decided by the ethics committee owing to incomplete forms.',
          correct: false,
          device: 'Inverted Passive',
          reason: 'Swaps one clunky passive for an even stiffer nominalised passive.'
        },
        {
          id: 'c',
          text: 'The ethics committee delayed the trial because some forms were missing parts.',
          correct: false,
          device: 'Vague Wording',
          reason: 'Active and clear, but "missing parts" is clumsier than "incomplete consent forms".'
        }
      ],
      deskNote: '"Due to the fact that" is five words for "because", and "A decision was taken by" hides the action inside a dead noun. Fronting the participle clause ("Finding the consent forms incomplete...") tightens the whole sentence in half.'
    },
    {
      id: 'acad-04',
      desk: 'academic',
      trapLabel: 'Prepositional Bloat',
      segments: [
        { text: 'In terms of', bloat: true },
        { text: 'long-term retention,', bloat: false },
        { text: 'students who test themselves weekly', bloat: false },
        { text: 'perform better', bloat: false },
        { text: 'in comparison with', bloat: true },
        { text: 'those who', bloat: false },
        { text: 'merely', bloat: true },
        { text: 'reread notes.', bloat: false }
      ],
      c1Device: 'What-Cleft Sentence',
      c1Highlight: 'What strengthens long-term retention is',
      c1Formula: 'What + Verb + Object + is + Contrast Noun Phrase',
      options: [
        {
          id: 'a',
          text: 'What strengthens long-term retention is weekly self-testing rather than rereading notes.',
          correct: true,
          device: 'What-Cleft Sentence',
          reason: 'Cuts "In terms of" and "in comparison with", anchoring the contrast with a crisp What-cleft.'
        },
        {
          id: 'b',
          text: 'With regard to retention, weekly self-testing performs better in comparison to rereading notes.',
          correct: false,
          device: 'Bloat Swapped',
          reason: 'Replaces "In terms of" with "With regard to" and misuses "performs better" for an activity.'
        },
        {
          id: 'c',
          text: 'Testing yourself every week helps you remember things better than reading notes.',
          correct: false,
          device: 'Informal Voice',
          reason: 'Direct, but switches to second-person "you" and vague "remember things".'
        }
      ],
      deskNote: '"In terms of" is the favourite crutch of nervous academic writers. Strip it out, drop "in comparison with", and let a clean What-cleft put the real finding under the spotlight.'
    },
    {
      id: 'acad-05',
      desk: 'academic',
      trapLabel: 'Hedging Stack',
      segments: [
        { text: 'There is a strong possibility that', bloat: true },
        { text: 'coastal erosion', bloat: false },
        { text: 'could', bloat: false },
        { text: 'potentially', bloat: true },
        { text: 'accelerate', bloat: false },
        { text: 'in the event that', bloat: true },
        { text: 'winter storms become more frequent.', bloat: false }
      ],
      c1Device: "Preparatory 'It'",
      c1Highlight: 'It is likely that coastal erosion will accelerate',
      c1Formula: 'It is + Probability Adj + that + Clause + if-Condition',
      options: [
        {
          id: 'a',
          text: 'It is likely that coastal erosion will accelerate if winter storms grow more frequent.',
          correct: true,
          device: "Preparatory 'It'",
          reason: 'Replaces three stacked hedges and "in the event that" with clean preparatory It plus plain "if".'
        },
        {
          id: 'b',
          text: 'Coastal erosion may potentially accelerate in the event of more frequent winter storms.',
          correct: false,
          device: 'Double Modal Hedge',
          reason: '"May potentially" is still a duplicate hedge, and "in the event of" adds needless bulk.'
        },
        {
          id: 'c',
          text: 'More winter storms will definitely make the coastline erode much faster.',
          correct: false,
          device: 'Lost Caution',
          reason: 'Turns a hedged probability into a flat certainty ("definitely"), distorting the original claim.'
        }
      ],
      deskNote: '"Strong possibility", "could", and "potentially" in one breath is wearing a belt, braces, and a lifejacket. Pick one clear probability frame ("It is likely that...") and use plain "if" instead of "in the event that".'
    },
    {
      id: 'acad-06',
      desk: 'academic',
      trapLabel: 'Circular Academic Filler',
      segments: [
        { text: 'At this point in time,', bloat: true },
        { text: 'further longitudinal research', bloat: false },
        { text: 'is required', bloat: false },
        { text: 'in order to', bloat: true },
        { text: 'reach a definitive conclusion regarding', bloat: true },
        { text: "the vaccine's durability.", bloat: false }
      ],
      c1Device: 'Passive Reporting',
      c1Highlight: 'are needed to establish',
      c1Formula: 'Subject + BE + needed + to + Crisp Action Verb',
      options: [
        {
          id: 'a',
          text: 'Further longitudinal studies are needed to establish how long the vaccine remains effective.',
          correct: true,
          device: 'Passive Reporting',
          reason: 'Cuts "At this point in time" and replaces the five-word noun phrase with a single sharp verb ("establish").'
        },
        {
          id: 'b',
          text: 'Currently, additional longitudinal research is necessary in order to conclude regarding vaccine durability.',
          correct: false,
          device: 'Awkward Syntax',
          reason: '"Conclude regarding" is ungrammatical, and "in order to" is still dead weight.'
        },
        {
          id: 'c',
          text: 'Scientists still need to do longer tests to see how long the vaccine works.',
          correct: false,
          device: 'Register Drop',
          reason: 'Clear for a news summary, but "do longer tests" and "see" lose academic precision.'
        }
      ],
      deskNote: '"At this point in time" almost always means nothing, or at most "now". And whenever you catch yourself writing "in order to reach a definitive conclusion regarding", slash it down to "to establish".'
    },

    /* ==================== DESK 3: EXECUTIVE & PRESS COPY ==================== */
    {
      id: 'exec-01',
      desk: 'executive',
      trapLabel: 'Corporate Buzzword Bloat',
      segments: [
        { text: 'Going forward,', bloat: true },
        { text: 'our team', bloat: false },
        { text: 'will leverage cross-functional synergies', bloat: true },
        { text: 'in order to', bloat: true },
        { text: 'deliver', bloat: false },
        { text: 'a truly seamless', bloat: true },
        { text: 'customer onboarding experience.', bloat: false }
      ],
      c1Device: 'Crisp Active Verb',
      c1Highlight: 'will work together to make',
      c1Formula: 'Named Teams + Plain Action Verb + Concrete Outcome',
      options: [
        {
          id: 'a',
          text: 'Our sales and support teams will work together to make customer onboarding faster.',
          correct: true,
          device: 'Crisp Active Verb',
          reason: 'Translates fog ("leverage cross-functional synergies") into plain action that a client can actually picture.'
        },
        {
          id: 'b',
          text: 'Moving forward, our teams will leverage synergies to deliver seamless customer onboarding.',
          correct: false,
          device: 'Buzzword Shuffle',
          reason: 'Only trims a few syllables while leaving every empty corporate cliché untouched.'
        },
        {
          id: 'c',
          text: 'We are going to try to be nicer and quicker when new customers join.',
          correct: false,
          device: 'Too Casual',
          reason: 'Drops executive credibility with vague filler ("try to be nicer").'
        }
      ],
      deskNote: '"Going forward" is pointless next to "will", and nobody in Belfast or London has ever seen a "cross-functional synergy" walk into a room. Say who is working together and what gets better for the customer.'
    },
    {
      id: 'exec-02',
      desk: 'executive',
      trapLabel: 'Meeting Cliche & Empty Intensifiers',
      segments: [
        { text: 'At the end of the day,', bloat: true },
        { text: 'we', bloat: false },
        { text: 'absolutely', bloat: true },
        { text: 'need to', bloat: false },
        { text: 'circle back on', bloat: true },
        { text: 'the Q3 budget', bloat: false },
        { text: 'before making any', bloat: false },
        { text: 'very final', bloat: true },
        { text: 'commitments.', bloat: false }
      ],
      c1Device: "Preparatory 'It'",
      c1Highlight: 'It is essential that we review',
      c1Formula: 'It is essential that + Subject + Verb + before -ing',
      options: [
        {
          id: 'a',
          text: 'It is essential that we review the Q3 budget before signing any new contracts.',
          correct: true,
          device: "Preparatory 'It'",
          reason: 'Cuts the pub-boardroom cliche and logical absurdity ("very final") for crisp executive authority.'
        },
        {
          id: 'b',
          text: 'Ultimately, we must circle back to the Q3 budget prior to final commitments.',
          correct: false,
          device: 'Jargon Kept',
          reason: '"Circle back" and "prior to" keep the stiff corporate fog intact.'
        },
        {
          id: 'c',
          text: 'We have to check the Q3 budget again before we promise anyone anything.',
          correct: false,
          device: 'Slack Chat Tone',
          reason: 'Fine in an instant message, too loose for a board memo or client email.'
        }
      ],
      deskNote: 'Something is either final or it is not; "very final" is a contradiction in terms. Cut "At the end of the day" and "circle back", and use a steady preparatory "It is essential that we review..." instead.'
    },
    {
      id: 'exec-03',
      desk: 'executive',
      trapLabel: 'PR Soft-Focus Padding',
      segments: [
        { text: 'We are', bloat: false },
        { text: 'currently in the process of', bloat: true },
        { text: 'undertaking a strategic review', bloat: true },
        { text: 'with a view to optimising', bloat: true },
        { text: 'our regional branch footprint.', bloat: false }
      ],
      c1Device: 'Crisp Active Verb',
      c1Highlight: 'are reviewing our regional branches to decide',
      c1Formula: 'Subject + Continuous Verb + Purpose Infinitive (to + Verb)',
      options: [
        {
          id: 'a',
          text: 'We are reviewing our regional branches to decide which sites should stay open.',
          correct: true,
          device: 'Crisp Active Verb',
          reason: 'Replaces 12 words of PR anaesthetic with plain, honest active English.'
        },
        {
          id: 'b',
          text: 'We are presently conducting a strategic review aimed at optimising our branch footprint.',
          correct: false,
          device: 'PR Fog Intact',
          reason: 'Still hides branch closures behind "optimising our branch footprint".'
        },
        {
          id: 'c',
          text: 'We might shut down a bunch of our regional offices pretty soon.',
          correct: false,
          device: 'Unprofessional Tone',
          reason: '"A bunch of" and "pretty soon" sound careless rather than transparent.'
        }
      ],
      deskNote: '"Currently in the process of undertaking" is six words doing the job of "-ing". Good sub-editors smell PR fog a mile off: say "reviewing our regional branches" and spare the reader the corporate anaesthetic.'
    },
    {
      id: 'exec-04',
      desk: 'executive',
      trapLabel: 'Jargon Soup',
      segments: [
        { text: 'The new software update', bloat: false },
        { text: 'empowers stakeholders to', bloat: true },
        { text: 'drive actionable insights', bloat: true },
        { text: 'without having to', bloat: false },
        { text: 'manually touch base across', bloat: true },
        { text: 'multiple spreadsheets.', bloat: false }
      ],
      c1Device: 'Participle Clause',
      c1Highlight: 'Combining data in one dashboard,',
      c1Formula: 'Fronted Participle (-ing) Phrase, + Subject + Active Verb',
      options: [
        {
          id: 'a',
          text: 'Combining data in one dashboard, the update lets managers spot trends without chasing spreadsheets.',
          correct: true,
          device: 'Participle Clause',
          reason: 'Leads with a concrete participle clause and replaces hollow buzzwords with what the product actually does.'
        },
        {
          id: 'b',
          text: 'The software update empowers managers to drive insights without touching base on spreadsheets.',
          correct: false,
          device: 'Buzzwords Kept',
          reason: 'You cannot "touch base" with a spreadsheet, and "drive insights" still means nothing.'
        },
        {
          id: 'c',
          text: 'The new update is really handy because managers do not need lots of spreadsheets anymore.',
          correct: false,
          device: 'Vague Product Copy',
          reason: '"Really handy" sounds like a casual review, not sharp B2B press copy.'
        }
      ],
      deskNote: 'You can touch base with a colleague; you cannot "manually touch base across spreadsheets". Lead with a clean participle clause ("Combining data in one dashboard...") and tell the reader what actually happens.'
    },
    {
      id: 'exec-05',
      desk: 'executive',
      trapLabel: 'Press-Release Over-Claiming',
      segments: [
        { text: 'The Belfast ferry operator', bloat: false },
        { text: 'proudly', bloat: true },
        { text: 'announced that it is', bloat: false },
        { text: 'very pleased to be', bloat: true },
        { text: 'launching', bloat: false },
        { text: 'an innovative, game-changing', bloat: true },
        { text: 'direct route to Liverpool.', bloat: false }
      ],
      c1Device: 'Crisp Active Verb',
      c1Highlight: 'has launched a direct passenger route',
      c1Formula: 'Named Subject + Present Perfect News Verb + Concrete Fact',
      options: [
        {
          id: 'a',
          text: 'The Belfast ferry operator has launched a direct passenger route to Liverpool.',
          correct: true,
          device: 'Crisp Active Verb',
          reason: 'Strips out self-congratulatory adjectives and lets the hard news fact carry the headline.'
        },
        {
          id: 'b',
          text: 'The Belfast ferry operator is pleased to announce an innovative direct route to Liverpool.',
          correct: false,
          device: 'PR Fluff Kept',
          reason: 'A newsroom sub-editor cuts "is pleased to announce" and "innovative" on sight.'
        },
        {
          id: 'c',
          text: 'A new ferry is now going straight from Belfast to Liverpool every day.',
          correct: false,
          device: 'Added Fact',
          reason: 'Invents "every day" (not in the original copy) and drops the operator subject.'
        }
      ],
      deskNote: 'A ferry to Liverpool is useful; it is not "game-changing". On any real news desk, the first thing a sub-editor slashes is "proudly", "very pleased to be", and self-awarded adjectives.'
    },
    {
      id: 'exec-06',
      desk: 'executive',
      trapLabel: 'Crisis Statement Evasion',
      segments: [
        { text: 'Due to', bloat: false },
        { text: 'unforeseen operational headwinds', bloat: true },
        { text: 'at our sorting hub,', bloat: false },
        { text: 'a temporary delay in', bloat: true },
        { text: 'parcel deliveries', bloat: false },
        { text: 'was experienced by', bloat: true },
        { text: 'customers yesterday.', bloat: false }
      ],
      c1Device: 'What-Cleft Sentence',
      c1Highlight: "What delayed yesterday's parcel deliveries was",
      c1Formula: 'What + Past Action + was + Plain Cause',
      options: [
        {
          id: 'a',
          text: "What delayed yesterday's parcel deliveries was a disruption at our sorting hub.",
          correct: true,
          device: 'What-Cleft Sentence',
          reason: 'Cuts the aviation metaphor ("headwinds") and clunky passive ("was experienced by") with a direct What-cleft.'
        },
        {
          id: 'b',
          text: 'Operational headwinds at the sorting hub resulted in parcel delivery delays being experienced.',
          correct: false,
          device: 'Double Passive Fog',
          reason: 'Keeps "headwinds" and adds an awkward passive gerund ("delays being experienced").'
        },
        {
          id: 'c',
          text: 'Sorry, we messed up at the depot and your parcels turned up late yesterday.',
          correct: false,
          device: 'Register Clash',
          reason: 'Honest, but "messed up" is too informal for an official customer service notice.'
        }
      ],
      deskNote: 'Parcels do not fly into "operational headwinds", and delays are not "experienced by" customers like a spa treatment. A What-cleft ("What delayed yesterday\'s parcel deliveries was...") is calm, plain, and accountable.'
    },

    /* ==================== DESK 4: C2 EDITORIAL GALLEY PROOFS ==================== */
    {
      id: 'c2ed-01',
      desk: 'editorial',
      trapLabel: 'Journalism Padding: Redundant Lead & Cliche',
      segments: [
        { text: 'It goes without saying that', bloat: true },
        { text: 'the council inquiry', bloat: false },
        { text: 'failed to shed any meaningful light on', bloat: true },
        { text: 'why', bloat: false },
        { text: 'emergency housing repairs', bloat: false },
        { text: 'were left languishing on the back burner', bloat: true },
        { text: 'for eighteen months.', bloat: false }
      ],
      c1Device: 'Negative Inversion',
      c1Highlight: 'Nowhere did the council inquiry explain',
      c1Formula: 'Nowhere + did + Subject + Base Verb + why-Clause',
      options: [
        {
          id: 'a',
          text: 'Nowhere did the council inquiry explain why emergency housing repairs stalled for eighteen months.',
          correct: true,
          device: 'Negative Inversion',
          reason: 'Strips out three journalism cliches and opens with razor-sharp broadsheet negative inversion.'
        },
        {
          id: 'b',
          text: 'Clearly, the council inquiry shed little light on why housing repairs sat on the back burner for eighteen months.',
          correct: false,
          device: 'Mixed Metaphor Kept',
          reason: 'Still carries the tired "shed light" and "back burner" cliches that weaken serious investigative copy.'
        },
        {
          id: 'c',
          text: 'The council inquiry never told anyone why urgent repairs got stuck for a year and a half.',
          correct: false,
          device: 'Tabloid Drift',
          reason: 'Drops into chatty speech ("told anyone", "got stuck") instead of crisp broadsheet editorial tone.'
        }
      ],
      deskNote: 'On a Fleet Street or Belfast news desk, "It goes without saying" gets cut before the ink dries: if it goes without saying, leave it out. Pairing fronted "Nowhere did..." with a plain verb ("stalled") delivers real editorial bite without reaching for tired kitchen metaphors.'
    },
    {
      id: 'c2ed-02',
      desk: 'editorial',
      trapLabel: 'Planning Bureaucracy: Dead Nouns & Padding',
      segments: [
        { text: 'In the context of', bloat: true },
        { text: 'city-centre regeneration,', bloat: false },
        { text: 'the prioritisation of', bloat: true },
        { text: 'wider pavements and tram lanes', bloat: false },
        { text: 'has the capacity to make a significant contribution to', bloat: true },
        { text: 'reviving', bloat: false },
        { text: 'quiet market streets.', bloat: false }
      ],
      c1Device: 'Participle Clause',
      c1Highlight: 'anchoring city-centre regeneration',
      c1Formula: 'Gerund Subject + Modal Verb + Object, + Result Participle (-ing)',
      options: [
        {
          id: 'a',
          text: 'Prioritising wider pavements and tram lanes can revive quiet market streets, anchoring city-centre regeneration.',
          correct: true,
          device: 'Participle Clause',
          reason: 'Turns heavy planning nominalisations into a live gerund subject and a crisp closing participle clause.'
        },
        {
          id: 'b',
          text: 'Within city-centre regeneration, the prioritisation of wider pavements and tram lanes contributes significantly to street revival.',
          correct: false,
          device: 'Bureaucratic Nominalisation',
          reason: 'Keeps heavy abstract nouns ("prioritisation", "revival") and stiff opening padding instead of active verbs.'
        },
        {
          id: 'c',
          text: 'Making pavements wider and putting in trams is a really good way to wake up quiet streets.',
          correct: false,
          device: 'Casual Summary',
          reason: 'Trades urban-planning precision for conversational filler ("really good way", "wake up").'
        }
      ],
      deskNote: 'Council planning reports drown in phrases like "In the context of" and "has the capacity to make a significant contribution to". Turn the dead noun ("the prioritisation of") into a crisp gerund subject ("Prioritising...") and finish with a tight participle clause so the civic argument breathes.'
    },
    {
      id: 'c2ed-03',
      desk: 'editorial',
      trapLabel: 'Policy Fog: Stacked Hedges & Tautology',
      segments: [
        { text: 'It is widely held to be the case that', bloat: true },
        { text: 'extending evening clinic hours', bloat: false },
        { text: 'would serve to facilitate', bloat: true },
        { text: 'earlier screening', bloat: false },
        { text: 'for shift workers,', bloat: false },
        { text: 'thereby yielding positive benefits', bloat: true },
        { text: 'across', bloat: false },
        { text: 'underserved neighbourhoods.', bloat: false }
      ],
      c1Device: 'Passive Reporting',
      c1Highlight: 'is widely expected to widen',
      c1Formula: 'Gerund Subject + BE + Adv + Past Participle + to-Infinitive',
      options: [
        {
          id: 'a',
          text: 'Extending evening clinic hours is widely expected to widen screening for shift workers in underserved neighbourhoods.',
          correct: true,
          device: 'Passive Reporting',
          reason: 'Replaces nine-word opening padding and tautological "positive benefits" with measured C2 passive reporting.'
        },
        {
          id: 'b',
          text: 'It is widely believed that extended clinic hours facilitate positive screening benefits for underserved shift workers.',
          correct: false,
          device: 'Policy Jargon Kept',
          reason: 'Retains "facilitate" and tautological "positive benefits", and blurs "underserved neighbourhoods" into "underserved shift workers".'
        },
        {
          id: 'c',
          text: 'Keeping clinics open later will definitely fix low screening rates for night workers everywhere.',
          correct: false,
          device: 'Over-Simplified Claim',
          reason: 'Replaces measured public-health evidence with an over-confident claim ("definitely fix") and distorts the scope.'
        }
      ],
      deskNote: '"It is widely held to be the case that" takes nine words to say what passive reporting ("is widely expected to...") handles in four. Watch out for "positive benefits" too: a benefit is already positive, so the extra adjective just pads the briefing.'
    },
    {
      id: 'c2ed-04',
      desk: 'editorial',
      trapLabel: 'Arts-Page Pretension: Purple Prose & Clutter',
      segments: [
        { text: 'Despite the undeniable fact that', bloat: true },
        { text: 'the staging', bloat: false },
        { text: 'is remarkably sparse,', bloat: false },
        { text: 'the lead actor', bloat: false },
        { text: 'manages to effortlessly imbue the role with', bloat: true },
        { text: 'quiet menace,', bloat: false },
        { text: 'creating an overall atmosphere that feels', bloat: true },
        { text: 'deeply unsettling.', bloat: false }
      ],
      c1Device: 'Concessive Fronting',
      c1Highlight: 'Sparse as the staging is,',
      c1Formula: 'Adjective + as + Subject + BE, + Main Clause',
      options: [
        {
          id: 'a',
          text: 'Sparse as the staging is, the lead actor brings a quiet, unsettling menace to the role.',
          correct: true,
          device: 'Concessive Fronting',
          reason: 'Cuts three bloated arts-page fillers and uses crisp C2 concessive fronting for cadence and precision.'
        },
        {
          id: 'b',
          text: 'Notwithstanding the remarkably sparse staging, the lead actor effortlessly imbues the performance with an unsettling overall atmosphere.',
          correct: false,
          device: 'Purple Prose Retained',
          reason: 'Swaps one pompous opener for "Notwithstanding" and keeps glossy review filler ("effortlessly imbues", "overall atmosphere").'
        },
        {
          id: 'c',
          text: 'Even though the stage does not have much on it, the main actor is really scary in a quiet way.',
          correct: false,
          device: 'Flat Review Summary',
          reason: 'Plain enough, yet "does not have much on it" and "really scary" flatten critical nuance to B1 level.'
        }
      ],
      deskNote: 'Arts reviews go stale the moment a writer reaches for "effortlessly imbue" and "an overall atmosphere that feels". Fronting the adjective in a C2 concessive clause ("Sparse as the staging is...") gives the sentence rhythm and authority in half the space.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. Utility Helpers & Deterministic Daily Seeding
     ------------------------------------------------------------------------ */
  const ROUND_SECONDS = 120;
  const SFX_STORAGE_KEY = 'gm_sub_editor_muted_v1';
  const DAILY_STORAGE_KEY = 'gm_sub_editor_daily_v1';
  const BEST_STORAGE_KEY = 'gm_subeditor_best_v1';
  const STUDY_DAYS_KEY = 'gm_study_days_v1';

  function getEl(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function countWords(text) {
    const clean = String(text || '').trim();
    if (!clean) return 0;
    return clean.split(/\s+/).filter(Boolean).length;
  }

  function formatTime(secs) {
    const clamped = Math.max(0, Math.floor(secs));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function formatScore(num) {
    return Number.isInteger(num) ? String(num) : num.toFixed(1);
  }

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

  function createRng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithRng(list, rng) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function buildDailySet(dateKey) {
    const rng = createRng(hashString('belfast-sub-editor|' + dateKey));
    const ielts = shuffleWithRng(CASES.filter(function (c) { return c.desk === 'ielts'; }), rng);
    const acad = shuffleWithRng(CASES.filter(function (c) { return c.desk === 'academic'; }), rng);
    const exec = shuffleWithRng(CASES.filter(function (c) { return c.desk === 'executive'; }), rng);
    const ed = shuffleWithRng(CASES.filter(function (c) { return c.desk === 'editorial'; }), rng);

    /* Balanced 5-card daily sprint: 1 from each of the 4 desks + 1 rotating bonus */
    const bonusPool = [ielts[1], acad[1], exec[1], ed[1]];
    const bonus = bonusPool[hashString(dateKey) % bonusPool.length];
    return shuffleWithRng([ielts[0], acad[0], exec[0], ed[0], bonus], rng);
  }

  function buildOpenDeskSet(filterId, seedOffset) {
    const rng = createRng(hashString('open-desk|' + filterId + '|' + seedOffset));
    if (filterId === 'ielts' || filterId === 'academic' || filterId === 'executive' || filterId === 'editorial') {
      return CASES.filter(function (c) { return c.desk === filterId; });
    }
    if (filterId === 'marathon') {
      return CASES.slice();
    }
    /* 'all': 8-card balanced mix (2 from each of the 4 desks) */
    const ielts = shuffleWithRng(CASES.filter(function (c) { return c.desk === 'ielts'; }), rng);
    const acad = shuffleWithRng(CASES.filter(function (c) { return c.desk === 'academic'; }), rng);
    const exec = shuffleWithRng(CASES.filter(function (c) { return c.desk === 'executive'; }), rng);
    const ed = shuffleWithRng(CASES.filter(function (c) { return c.desk === 'editorial'; }), rng);
    return shuffleWithRng([ielts[0], ielts[1], acad[0], acad[1], exec[0], exec[1], ed[0], ed[1]], rng);
  }

  function getOriginalSentence(item) {
    return item.segments.map(function (s) { return s.text; }).join(' ');
  }

  function getCorrectOption(item) {
    return item.options.find(function (o) { return o.correct; }) || item.options[0];
  }

  function getShuffledOptions(item, salt) {
    const rng = createRng(hashString(item.id + '|' + salt));
    return shuffleWithRng(item.options, rng);
  }

  /* ------------------------------------------------------------------------
     3. Muteable Web Audio SFX (Red-Pencil Scratch, Eraser, Press Stamp)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let isMuted = false;

  try {
    isMuted = localStorage.getItem(SFX_STORAGE_KEY) === '1';
  } catch (_) {
    isMuted = false;
  }

  function ensureAudio() {
    if (isMuted) return null;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) {
      try {
        audioCtx = new AudioCtor();
      } catch (_) {
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playPencilSlash() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufLen = Math.floor(ctx.sampleRate * 0.055);
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const env = Math.sin((i / bufLen) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.Q.setValueAtTime(1.8, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.085, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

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
    osc.frequency.setValueAtTime(410, now);
    osc.frequency.exponentialRampToValueAtTime(270, now + 0.04);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  function playFountainNibTick() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.028);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.036);
  }

  function playTypewriterStampClick(isAccept) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    /* Crisp typewriter striker / escapement micro-click (14ms high-passed impulse) */
    const clickLen = Math.max(1, Math.floor(ctx.sampleRate * 0.014));
    const clickBuf = ctx.createBuffer(1, clickLen, ctx.sampleRate);
    const clickData = clickBuf.getChannelData(0);
    for (let i = 0; i < clickLen; i++) {
      const decay = Math.pow(1 - i / clickLen, 2.4);
      clickData[i] = (Math.random() * 2 - 1) * decay;
    }
    const clickSrc = ctx.createBufferSource();
    clickSrc.buffer = clickBuf;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(isAccept ? 2800 : 2100, now);

    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(isAccept ? 0.07 : 0.045, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.014);

    clickSrc.connect(hp);
    hp.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickSrc.start(now);

    /* Subtle platen carriage snap */
    const snap = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snap.type = 'triangle';
    snap.frequency.setValueAtTime(isAccept ? 1180 : 880, now);
    snap.frequency.exponentialRampToValueAtTime(isAccept ? 420 : 310, now + 0.018);
    snapGain.gain.setValueAtTime(isAccept ? 0.045 : 0.03, now);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
    snap.connect(snapGain);
    snapGain.connect(ctx.destination);
    snap.start(now);
    snap.stop(now + 0.022);
  }

  function playPressStamp(isPass) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    /* Tactile typewriter/stamp escapement micro-click on decision strike */
    playTypewriterStampClick(true);

    /* Mechanical rubber stamp thud */
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(140, now + 0.016);
    thud.frequency.exponentialRampToValueAtTime(48, now + 0.105);
    thudGain.gain.setValueAtTime(0.105, now + 0.016);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.115);
    thud.connect(thudGain);
    thudGain.connect(ctx.destination);
    thud.start(now + 0.016);
    thud.stop(now + 0.12);

    /* Subtle press confirmation tone */
    const freqs = isPass ? [523.25, 659.25] : [220, 174.61];
    freqs.forEach(function (freq, idx) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + 0.065 + idx * 0.07);
      gain.gain.setValueAtTime(0.042, now + 0.065 + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065 + idx * 0.07 + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + 0.065 + idx * 0.07);
      osc.stop(now + 0.065 + idx * 0.07 + 0.16);
    });
  }

  function playRoundComplete() {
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
     4. Invoker Commands Copy Button (Modern Web Guidance copy-button)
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
      playPressStamp(true);
    } catch (_) {
      try {
        if (legacyCopy(text)) {
          reportCopy(button, true);
          playPressStamp(true);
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
     5. Application State
     ------------------------------------------------------------------------ */
  const state = {
    mode: 'daily',
    openDeskFilter: 'all',
    dealCount: 0,
    todayKey: getTodayKey(),
    items: [],
    currentIndex: 0,
    phase: 'slash', /* 'slash' | 'upgrade' | 'stamped' */
    selectedTokens: new Set(),
    currentOptions: [],
    selectedOptionId: null,
    step1Grade: null,
    results: [],
    streak: 0,
    bestStreak: 0,
    isRetryPass: false,
    lastMissedItems: [],
    timerEnabled: true,
    timerRunning: false,
    timerPaused: false,
    timeExpired: false,
    secondsLeft: ROUND_SECONDS,
    timerId: null
  };

  function announce(msg) {
    const region = getEl('se-live-region');
    if (!region) return;
    region.textContent = '';
    requestAnimationFrame(function () {
      region.textContent = msg;
    });
  }

  function trackSafe(name, payload) {
    try {
      if (typeof window.gmTrack === 'function') {
        window.gmTrack(name, payload || {});
      }
    } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     6. Daily Storage & Personal Best Persistence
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
    const answered = state.results.length;
    const maxScore = answered * 2;
    let earnedScore = 0;
    let totalOrigWords = 0;
    let totalCleanWords = 0;
    let totalCaughtBloat = 0;
    let totalBloat = 0;
    let totalFalseSlashes = 0;

    const squares = state.results.map(function (r) {
      earnedScore += r.totalPoints;
      totalOrigWords += r.origWords;
      totalCleanWords += r.cleanWords;
      if (r.step1) {
        totalCaughtBloat += r.step1.caughtBloat;
        totalBloat += r.step1.totalBloatTokens;
        totalFalseSlashes += r.step1.falseSlashes;
      }
      if (r.totalPoints >= 2) return '\uD83D\uDFE9';
      if (r.totalPoints >= 1) return '\uD83D\uDFE8';
      return '\uD83D\uDFE5';
    });

    const avgCutPct = totalOrigWords > 0
      ? Math.round(((totalOrigWords - totalCleanWords) / totalOrigWords) * 100)
      : 0;
    const precDenom = totalBloat + totalFalseSlashes;
    const precisionPct = precDenom > 0 ? Math.round((totalCaughtBloat / precDenom) * 100) : 0;
    const scorePct = maxScore > 0 ? Math.round((earnedScore / maxScore) * 100) : 0;

    const modeLabel = state.isRetryPass
      ? 'Recovery Pass'
      : (state.mode === 'daily'
          ? 'Daily Copy Desk'
          : 'Open Desk: ' + (DESKS.find(function (d) { return d.id === state.openDeskFilter; }) || DESKS[0]).label);

    const lines = [
      'The Belfast Sub-Editor | ' + modeLabel + ' (' + state.todayKey + ')',
      chunkEmojiGrid(squares, 10),
      'Score: ' + formatScore(earnedScore) + '/' + maxScore + ' (' + scorePct + '%) | Precision: ' + precisionPct + '% | Bloat Cut: -' + avgCutPct + '% | Best Streak: ' + state.bestStreak,
      'https://garethenglish.com/belfast-sub-editor.html'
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
      playPressStamp(true);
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

  function recordPersonalBest(earnedScore, maxScore, scorePct, bestStreak) {
    const prev = loadPersonalBest();
    const isMasteredNow = scorePct >= 85;
    let isNewBest = false;

    if (!prev) {
      isNewBest = earnedScore > 0;
    } else if (
      scorePct > (prev.bestAccuracy || 0) ||
      (scorePct === (prev.bestAccuracy || 0) && earnedScore > (prev.bestScore || 0)) ||
      bestStreak > (prev.bestStreak || 0)
    ) {
      isNewBest = earnedScore > 0;
    }

    const nextBestAcc = Math.max(scorePct, prev ? (prev.bestAccuracy || 0) : 0);
    const beatScore = !prev || scorePct > (prev.bestAccuracy || 0) || (scorePct === (prev.bestAccuracy || 0) && earnedScore >= (prev.bestScore || 0));
    const nextRec = {
      bestScore: beatScore ? earnedScore : (prev ? prev.bestScore : earnedScore),
      bestMax: beatScore ? maxScore : (prev ? prev.bestMax : maxScore),
      bestAccuracy: nextBestAcc,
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
    const pill = getEl('se-best-pill');
    if (!pill) return;
    const rec = loadPersonalBest();
    if (!rec) {
      pill.classList.remove('is-mastered');
      pill.textContent = 'Best: None yet';
      return;
    }
    pill.classList.toggle('is-mastered', Boolean(rec.mastered));
    pill.textContent = 'Best: ' + rec.bestAccuracy + '% · S' + (rec.bestStreak || 0) + (rec.mastered ? ' · Mastered' : '');
  }

  function buildStudyNotesText() {
    const answered = state.results.length;
    const maxScore = answered * 2;
    const earnedScore = state.results.reduce(function (acc, r) { return acc + r.totalPoints; }, 0);
    const totalOrigWords = state.results.reduce(function (acc, r) { return acc + r.origWords; }, 0);
    const totalCleanWords = state.results.reduce(function (acc, r) { return acc + r.cleanWords; }, 0);
    const avgCutPct = totalOrigWords > 0 ? Math.round(((totalOrigWords - totalCleanWords) / totalOrigWords) * 100) : 0;
    const scorePct = maxScore > 0 ? Math.round((earnedScore / maxScore) * 100) : 0;
    const rec = loadPersonalBest();
    const deskLabel = state.isRetryPass
      ? 'Recovery Pass (' + answered + ' edits)'
      : (state.mode === 'daily'
        ? 'Daily Copy Desk (' + state.todayKey + ')'
        : (DESKS.find(function (d) { return d.id === state.openDeskFilter; }) || DESKS[0]).label);

    const missed = state.results.filter(function (r) { return r.totalPoints < 2; });
    const lines = [
      'GARETHENGLISH.COM | THE BELFAST SUB-EDITOR: STUDY NOTES',
      'Date: ' + state.todayKey + ' | Mode: ' + deskLabel,
      'Session Score: ' + formatScore(earnedScore) + ' / ' + maxScore + ' (' + scorePct + '%) | Avg Word Cut: -' + avgCutPct + '% | Best Streak: ' + state.bestStreak,
      rec
        ? 'Personal Best: ' + rec.bestAccuracy + '% (' + formatScore(rec.bestScore) + '/' + rec.bestMax + ') | Best Streak: ' + (rec.bestStreak || 0) + (rec.mastered ? ' | Press Standard Mastered' : '')
        : 'Personal Best: First recorded session',
      ''
    ];

    lines.push('MISSED / TRICKY ITEMS TO REVIEW (' + missed.length + '):');
    if (missed.length === 0) {
      lines.push('None. Clean sweep across every sentence completed in this session.');
    } else {
      missed.forEach(function (r, idx) {
        lines.push((idx + 1) + '. [' + r.item.trapLabel + '] (' + r.item.c1Device + ', ' + formatScore(r.totalPoints) + '/2)');
        lines.push('   Original draft: ' + r.originalText);
        lines.push('   Press-ready C1 model: ' + r.winningText);
        if (r.item.c1Formula) lines.push('   C1 Formula: ' + r.item.c1Formula);
        lines.push('   Desk Note: ' + r.item.deskNote);
      });
    }

    lines.push('');
    lines.push('TARGET C1 MODELS FROM THIS SESSION (' + answered + '):');
    state.results.forEach(function (r, idx) {
      lines.push((idx + 1) + '. [' + r.item.c1Device + '] ' + r.winningText);
      if (r.item.c1Formula) lines.push('   Frame: ' + r.item.c1Formula);
    });

    lines.push('');
    lines.push('Practice desk: https://garethenglish.com/belfast-sub-editor.html');
    return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
  }

  function updateMidNotesBar() {
    const bar = getEl('se-mid-notes-bar');
    const lbl = getEl('se-mid-notes-label');
    const pre = getEl('se-study-notes-pre');
    const count = state.results.length;
    if (bar) bar.hidden = count === 0;
    if (lbl) lbl.textContent = 'Study notes ready (' + count + (count === 1 ? ' edit filed)' : ' edits filed)');
    if (pre && count > 0) pre.textContent = buildStudyNotesText();
  }

  const notesTimers = new WeakMap();
  async function copyStudyNotes(buttonEl, statusEl) {
    if (state.results.length === 0) return;
    const text = buildStudyNotesText();
    const pre = getEl('se-study-notes-pre');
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
      playPressStamp(true);
      announce('Study notes copied to clipboard.');
    } else {
      const details = getEl('se-notes-details');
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

  function saveDailyRecord(rec) {
    try {
      localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(rec));
    } catch (_) {}
  }

  function renderDailyStamp() {
    const el = getEl('se-daily-stamp');
    if (!el) return;
    if (state.mode !== 'daily') {
      el.hidden = true;
      return;
    }
    const rec = loadDailyRecord();
    if (!rec) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.innerHTML = '<span>Today\'s Daily Copy Desk (' + escapeHtml(rec.date) + ') filed: <strong>' +
      escapeHtml(rec.scoreDisplay) + '</strong> &middot; Avg word cut: <strong>-' +
      escapeHtml(rec.avgCutPct) + '%</strong></span><span>' + escapeHtml(rec.tiles) + '</span>';
  }

  /* ------------------------------------------------------------------------
     7. Timer Engine
     ------------------------------------------------------------------------ */
  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    state.timerRunning = false;
  }

  function startTimerIfNeeded() {
    if (!state.timerEnabled || state.timerRunning || state.timeExpired || state.timerPaused) return;
    state.timerRunning = true;
    state.timerId = setInterval(function () {
      state.secondsLeft -= 1;
      if (state.secondsLeft <= 0) {
        state.secondsLeft = 0;
        state.timeExpired = true;
        stopTimer();
        announce('Two-minute copy-desk clock is up. Finish your current sentence to see your verdict.');
      }
      renderTimerUi();
    }, 1000);
    renderTimerUi();
  }

  function togglePauseTimer() {
    if (!state.timerEnabled || state.timeExpired) return;
    if (state.timerRunning) {
      stopTimer();
      state.timerPaused = true;
      announce('Desk clock paused.');
    } else {
      state.timerPaused = false;
      startTimerIfNeeded();
      announce('Desk clock running.');
    }
    renderTimerUi();
  }

  function renderTimerUi() {
    const pill = getEl('se-timer-pill');
    const display = getEl('se-timer-display');
    const pauseBtn = getEl('se-pause-btn');
    const clockToggleBtn = getEl('se-clock-toggle-btn');

    if (clockToggleBtn) {
      clockToggleBtn.hidden = state.mode === 'daily';
      clockToggleBtn.setAttribute('aria-pressed', state.timerEnabled ? 'true' : 'false');
      clockToggleBtn.textContent = state.timerEnabled ? '2:00 Timer: On' : '2:00 Timer: Off';
    }

    if (display) {
      display.textContent = state.timerEnabled ? formatTime(state.secondsLeft) : 'Untimed';
    }

    if (pill) {
      pill.classList.remove('is-warning', 'is-expired');
      if (state.timerEnabled && state.timeExpired) {
        pill.classList.add('is-expired');
      } else if (state.timerEnabled && state.secondsLeft <= 25) {
        pill.classList.add('is-warning');
      }
    }

    if (pauseBtn) {
      pauseBtn.hidden = !state.timerEnabled;
      if (state.timeExpired) {
        pauseBtn.textContent = 'Time Up';
        pauseBtn.disabled = true;
      } else {
        pauseBtn.disabled = false;
        pauseBtn.textContent = state.timerRunning ? 'Pause Clock' : (state.timerPaused ? 'Resume Clock' : 'Start Clock');
      }
    }
  }

  /* ------------------------------------------------------------------------
     8. Round Lifecycle & Grading Logic
     ------------------------------------------------------------------------ */
  function startNewRound(mode, filterId) {
    stopTimer();
    state.mode = mode;
    if (filterId) state.openDeskFilter = filterId;
    state.dealCount += 1;
    state.isRetryPass = false;

    if (mode === 'daily') {
      state.items = buildDailySet(state.todayKey);
      state.timerEnabled = true;
    } else {
      state.items = buildOpenDeskSet(state.openDeskFilter, state.dealCount);
      /* Open Desk defaults to untimed unless player toggled timer on */
      if (filterId === undefined && state.mode === 'open') {
        state.timerEnabled = false;
      }
    }

    state.currentIndex = 0;
    state.results = [];
    state.streak = 0;
    state.bestStreak = 0;
    state.secondsLeft = ROUND_SECONDS;
    state.timerPaused = false;
    state.timeExpired = false;

    const arena = getEl('se-arena-section');
    const verdict = getEl('se-verdict-section');
    if (arena) arena.hidden = false;
    if (verdict) verdict.hidden = true;

    renderModeControls();
    renderFilterBar();
    renderDailyStamp();
    renderPersonalBestPill();
    renderTimerUi();
    updateMidNotesBar();
    loadCurrentCard();
  }

  function startRetryMissedRound() {
    if (!state.lastMissedItems || state.lastMissedItems.length === 0) return;
    stopTimer();
    state.dealCount += 1;
    state.isRetryPass = true;
    state.items = state.lastMissedItems.slice();
    state.currentIndex = 0;
    state.results = [];
    state.streak = 0;
    state.bestStreak = 0;
    state.timerEnabled = false;
    state.timerPaused = false;
    state.timeExpired = false;

    const arena = getEl('se-arena-section');
    const verdict = getEl('se-verdict-section');
    if (arena) arena.hidden = false;
    if (verdict) verdict.hidden = true;

    renderModeControls();
    renderFilterBar();
    renderPersonalBestPill();
    renderTimerUi();
    updateMidNotesBar();
    loadCurrentCard();

    if (arena) {
      arena.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
    announce('Recovery pass loaded with ' + state.items.length + ' missed ' + (state.items.length === 1 ? 'edit' : 'edits') + '.');
  }

  function loadCurrentCard() {
    const item = state.items[state.currentIndex];
    if (!item) return;

    state.phase = 'slash';
    state.selectedTokens = new Set();
    state.selectedOptionId = null;
    state.step1Grade = null;
    state.currentOptions = getShuffledOptions(item, state.mode === 'daily' ? state.todayKey : String(state.dealCount));

    renderCardHeader();
    renderTokens();
    updateWordAndFogTicker();
    renderPhasePanels();
  }

  function computeSlashStats(item, selectedSet) {
    let totalWords = 0;
    let remainingWords = 0;
    let totalBloatTokens = 0;
    let caughtBloat = 0;
    let falseSlashes = 0;

    item.segments.forEach(function (seg, idx) {
      const w = countWords(seg.text);
      totalWords += w;
      const isSlashed = selectedSet.has(idx);
      if (!isSlashed) remainingWords += w;
      if (seg.bloat) {
        totalBloatTokens += 1;
        if (isSlashed) caughtBloat += 1;
      } else if (isSlashed) {
        falseSlashes += 1;
      }
    });

    const wordsCut = totalWords - remainingWords;
    const cutPct = totalWords > 0 ? Math.round((wordsCut / totalWords) * 100) : 0;

    /* Fog percentage: starts at 100%, drops as bloat is slashed, rises slightly if clean core is cut */
    const bloatClearedRatio = totalBloatTokens > 0 ? caughtBloat / totalBloatTokens : 1;
    const rawFog = Math.round((1 - bloatClearedRatio) * 100 + falseSlashes * 12);
    const fogPct = Math.max(0, Math.min(100, rawFog));

    /* Step 1 score (max 1.0 point): exact sweep = 1, strong majority = 0.5, else 0 */
    let step1Points = 0;
    if (caughtBloat === totalBloatTokens && falseSlashes === 0) {
      step1Points = 1;
    } else if (caughtBloat >= Math.ceil(totalBloatTokens * 0.5) && falseSlashes <= 1) {
      step1Points = 0.5;
    }

    return {
      totalWords: totalWords,
      remainingWords: remainingWords,
      wordsCut: wordsCut,
      cutPct: cutPct,
      totalBloatTokens: totalBloatTokens,
      caughtBloat: caughtBloat,
      falseSlashes: falseSlashes,
      fogPct: fogPct,
      step1Points: step1Points
    };
  }

  /* ------------------------------------------------------------------------
     9. Rendering Functions
     ------------------------------------------------------------------------ */
  function renderModeControls() {
    const dailyBtn = getEl('se-mode-daily');
    const openBtn = getEl('se-mode-open');
    const dateBadge = getEl('se-daily-date');

    if (dailyBtn) dailyBtn.setAttribute('aria-pressed', state.mode === 'daily' ? 'true' : 'false');
    if (openBtn) openBtn.setAttribute('aria-pressed', state.mode === 'open' ? 'true' : 'false');
    if (dateBadge) dateBadge.textContent = state.todayKey;
  }

  function renderFilterBar() {
    const bar = getEl('se-filter-bar');
    const chips = getEl('se-filter-chips');
    if (!bar || !chips) return;

    bar.hidden = state.mode !== 'open';
    if (state.mode !== 'open') return;

    chips.innerHTML = DESKS.map(function (d) {
      const active = state.openDeskFilter === d.id ? 'true' : 'false';
      return '<button type="button" class="se-filter-chip" data-filter-desk="' + escapeHtml(d.id) +
        '" aria-pressed="' + active + '">' + escapeHtml(d.label) + '</button>';
    }).join('');
  }

  function renderGalleyBar() {
    const bar = getEl('se-galley-bar');
    const slug = getEl('se-galley-slug');
    const meter = getEl('se-galley-meter');
    const prog = getEl('se-galley-progress');
    const filed = getEl('se-galley-filed');
    const streakPill = getEl('se-streak-pill');
    const total = state.items.length || 1;
    const done = state.results.length;
    const pct = Math.round((done / total) * 100);

    if (bar) {
      bar.classList.toggle('is-recovery', Boolean(state.isRetryPass));
    }
    if (slug) {
      const label = state.isRetryPass
        ? 'Recovery Pass \u00B7 ' + total + ' Missed ' + (total === 1 ? 'Edit' : 'Edits')
        : (state.mode === 'daily' ? 'Proof Galley \u00B7 Daily Copy Desk' : 'Proof Galley \u00B7 Open Copy Desk');
      slug.innerHTML = '<span class="se-galley-dot" aria-hidden="true"></span><span>' + escapeHtml(label) + '</span>';
    }
    if (meter) {
      meter.setAttribute('aria-valuemax', String(total));
      meter.setAttribute('aria-valuenow', String(done));
    }
    if (prog) {
      prog.style.width = pct + '%';
    }
    if (filed) {
      filed.textContent = done + ' / ' + total + ' filed';
    }
    if (streakPill) {
      streakPill.classList.toggle('is-hot', state.streak >= 2);
      streakPill.textContent = state.bestStreak >= 2 && state.bestStreak > state.streak
        ? 'Streak: ' + state.streak + ' (Best ' + state.bestStreak + ')'
        : 'Streak: ' + state.streak;
    }
  }

  function renderCardHeader() {
    const item = state.items[state.currentIndex];
    const stepEl = getEl('se-step-counter');
    const pipsEl = getEl('se-pip-strip');
    const metaEl = getEl('se-meta-pills');

    renderGalleyBar();

    if (stepEl) {
      stepEl.textContent = (state.isRetryPass ? 'Recovery ' : 'Copy ') + (state.currentIndex + 1) + ' of ' + state.items.length;
    }

    if (pipsEl) {
      pipsEl.innerHTML = state.items.map(function (_it, idx) {
        let cls = 'se-pip';
        if (idx < state.results.length) {
          const pts = state.results[idx].totalPoints;
          cls += pts >= 2 ? ' is-pass' : (pts >= 1 ? ' is-partial' : ' is-miss');
        } else if (idx === state.currentIndex) {
          cls += ' is-current';
        }
        return '<span class="' + cls + '" aria-hidden="true"></span>';
      }).join('');
    }

    if (metaEl && item) {
      const badgeCls = item.desk === 'editorial' ? 'se-desk-badge se-desk-badge--c2' : 'se-desk-badge';
      metaEl.innerHTML =
        '<span class="' + badgeCls + '">' + escapeHtml(DESK_NAMES[item.desk]) + '</span>' +
        '<span class="se-trap-badge">' + escapeHtml(item.trapLabel) + '</span>';
    }
  }

  function renderTokens() {
    const item = state.items[state.currentIndex];
    const arena = getEl('se-token-arena');
    const markCounter = getEl('se-mark-counter');
    if (!arena || !item) return;

    const locked = state.phase !== 'slash';
    arena.innerHTML = item.segments.map(function (seg, idx) {
      const isSelected = state.selectedTokens.has(idx);
      let cls = 'se-token';
      if (!locked) {
        if (isSelected) cls += ' is-slashed';
      } else {
        if (seg.bloat && isSelected) cls += ' is-hit';
        else if (seg.bloat && !isSelected) cls += ' is-missed';
        else if (!seg.bloat && isSelected) cls += ' is-false';
        else cls += ' is-clean-kept';
      }
      return '<button type="button" class="' + cls + '" data-token-idx="' + idx +
        '" aria-pressed="' + (isSelected ? 'true' : 'false') + '"' +
        (locked ? ' disabled' : '') + '>' + escapeHtml(seg.text) + '</button>';
    }).join('');

    if (markCounter) {
      const n = state.selectedTokens.size;
      markCounter.textContent = n + (n === 1 ? ' phrase slashed' : ' phrases slashed');
    }
  }

  function updateWordAndFogTicker() {
    const item = state.items[state.currentIndex];
    if (!item) return;

    const stats = computeSlashStats(item, state.selectedTokens);
    const liveWordEl = getEl('se-word-live');
    const deltaEl = getEl('se-word-delta');
    const fogStatusEl = getEl('se-fog-status');
    const fogFillEl = getEl('se-fog-fill');
    const lockBtn = getEl('se-lock-slash-btn');

    if (liveWordEl) {
      liveWordEl.textContent = stats.remainingWords + ' / ' + stats.totalWords + ' words';
    }

    if (deltaEl) {
      if (stats.wordsCut > 0) {
        deltaEl.textContent = '-' + stats.wordsCut + ' words (-' + stats.cutPct + '%)';
        deltaEl.classList.add('is-cut');
      } else {
        deltaEl.textContent = '0 words cut';
        deltaEl.classList.remove('is-cut');
      }
    }

    if (fogFillEl) {
      fogFillEl.style.width = stats.fogPct + '%';
      fogFillEl.classList.remove('is-clearing', 'is-clear');
      if (stats.fogPct <= 25) fogFillEl.classList.add('is-clear');
      else if (stats.fogPct <= 65) fogFillEl.classList.add('is-clearing');
    }

    if (fogStatusEl) {
      fogStatusEl.classList.remove('is-clearing', 'is-clear');
      if (stats.fogPct <= 25) {
        fogStatusEl.textContent = 'Press-Ready (' + stats.fogPct + '% fog)';
        fogStatusEl.classList.add('is-clear');
      } else if (stats.fogPct <= 65) {
        fogStatusEl.textContent = 'Clearing (' + stats.fogPct + '% fog)';
        fogStatusEl.classList.add('is-clearing');
      } else {
        fogStatusEl.textContent = 'Heavy Fog (' + stats.fogPct + '% fog)';
      }
    }

    if (lockBtn && state.phase === 'slash') {
      const ready = state.selectedTokens.size > 0;
      lockBtn.setAttribute('aria-disabled', ready ? 'false' : 'true');
    }
  }

  function renderPhasePanels() {
    const step1Actions = getEl('se-step1-actions');
    const step1Summary = getEl('se-step1-summary');
    const step2Panel = getEl('se-step2-panel');
    const feedbackPanel = getEl('se-feedback-panel');
    const alertEl = getEl('se-inline-alert');

    if (alertEl) alertEl.hidden = true;

    if (state.phase === 'slash') {
      if (step1Actions) step1Actions.hidden = false;
      if (step1Summary) step1Summary.hidden = true;
      if (step2Panel) step2Panel.hidden = true;
      if (feedbackPanel) feedbackPanel.hidden = true;
      return;
    }

    if (step1Actions) step1Actions.hidden = true;

    if (step1Summary && state.step1Grade) {
      const g = state.step1Grade;
      step1Summary.hidden = false;
      step1Summary.className = 'se-step1-summary ' + (g.step1Points === 1 ? 'is-clean-sweep' : 'is-partial');
      step1Summary.innerHTML =
        '<span><strong>Step 1 Red-Pencil Cut:</strong> ' + g.caughtBloat + ' of ' + g.totalBloatTokens +
        ' bloated phrases slashed' +
        (g.falseSlashes > 0 ? ' (' + g.falseSlashes + ' clean core phrase' + (g.falseSlashes === 1 ? '' : 's') + ' touched)' : ' (0 stray marks)') +
        '.</span>' +
        '<span>' + formatScore(g.step1Points) + ' / 1 pt</span>';
    }

    if (step2Panel) {
      step2Panel.hidden = false;
      renderStep2Options();
    }

    if (feedbackPanel) {
      feedbackPanel.hidden = state.phase !== 'stamped';
    }
  }

  function renderStep2Options() {
    const list = getEl('se-option-list');
    const pressBtn = getEl('se-press-btn');
    if (!list) return;

    const locked = state.phase === 'stamped';
    const letters = ['A', 'B', 'C'];

    list.innerHTML = state.currentOptions.map(function (opt, idx) {
      const isSelected = state.selectedOptionId === opt.id;
      let cls = 'se-option-btn';
      if (locked) {
        if (opt.correct) cls += ' is-correct';
        else if (isSelected && !opt.correct) cls += ' is-wrong';
      }
      const wordCount = countWords(opt.text);
      const metaText = locked
        ? (opt.correct ? 'Press-Ready C1 Model (' + opt.device + ' · ' + wordCount + ' words)' : opt.device + ' · ' + opt.reason)
        : (wordCount + ' words');

      return '<button type="button" class="' + cls + '" data-opt-id="' + escapeHtml(opt.id) +
        '" aria-pressed="' + (isSelected ? 'true' : 'false') + '"' +
        (locked ? ' disabled' : '') + '>' +
        '<span class="se-option-letter">' + letters[idx] + '</span>' +
        '<span>' +
          '<span class="se-option-copy">' + escapeHtml(opt.text) + '</span>' +
          '<span class="se-option-meta se-option-head-meta">' +
            '<kbd class="se-opt-kbd" aria-hidden="true">' + (idx + 1) + '</kbd>' +
            '<span>' + escapeHtml(metaText) + '</span>' +
          '</span>' +
        '</span>' +
      '</button>';
    }).join('');

    if (pressBtn) {
      pressBtn.hidden = locked;
      pressBtn.setAttribute('aria-disabled', state.selectedOptionId ? 'false' : 'true');
    }
  }

  function renderBeforeDraftMarkup(item) {
    return item.segments.map(function (seg) {
      if (seg.bloat) {
        return '<del class="se-diff-cut">' + escapeHtml(seg.text) + '</del>';
      }
      return escapeHtml(seg.text);
    }).join(' ');
  }

  function renderC1HighlightMarkup(text, highlight) {
    if (!highlight) return escapeHtml(text);
    const idx = text.indexOf(highlight);
    if (idx < 0) return escapeHtml(text);
    return escapeHtml(text.slice(0, idx)) +
      '<mark class="se-diff-c1">' + escapeHtml(highlight) + '</mark>' +
      escapeHtml(text.slice(idx + highlight.length));
  }

  function renderStampedFeedback(result) {
    const panel = getEl('se-feedback-panel');
    if (!panel) return;

    const item = result.item;
    const isFullPass = result.step2Correct;
    const isLast = state.currentIndex >= state.items.length - 1;

    panel.hidden = false;
    panel.className = 'se-feedback-panel ' + (isFullPass ? 'is-pass' : 'is-review');

    panel.innerHTML =
      '<div class="se-feedback-top">' +
        '<span class="se-press-stamp is-animating' + (isFullPass ? '' : ' is-hold') + '">' +
          (isFullPass ? 'SENT TO PRESS &middot; C1 APPROVED' : 'HELD ON SUB-DESK &middot; CHECK MODEL') +
        '</span>' +
        '<span class="se-cut-badge">' +
          result.origWords + 'w &rarr; ' + result.cleanWords + 'w (-' + result.wordCutPct + '% cut) &middot; ' +
          escapeHtml(item.c1Device) +
        '</span>' +
      '</div>' +
      '<div class="se-compare-grid">' +
        '<div class="se-compare-box">' +
          '<span class="se-box-kicker">Before: Bloated Draft (' + result.origWords + ' words &middot; Bloat Struck)</span>' +
          '<p class="se-compare-text">' + renderBeforeDraftMarkup(item) + '</p>' +
        '</div>' +
        '<div class="se-compare-box is-press">' +
          '<span class="se-box-kicker">After: Press-Ready C1 (' + result.cleanWords + ' words &middot; ' + escapeHtml(item.c1Device) + ')</span>' +
          '<p class="se-compare-text">' + renderC1HighlightMarkup(result.winningText, item.c1Highlight) + '</p>' +
        '</div>' +
      '</div>' +
      (item.c1Formula
        ? '<div class="se-formula-strip">' +
            '<span class="se-formula-tag">C1 Structure Frame: ' + escapeHtml(item.c1Device) + '</span>' +
            '<code class="se-formula-code">' + escapeHtml(item.c1Formula) + '</code>' +
          '</div>'
        : '') +
      '<div class="se-desk-note">' +
        '<strong>Belfast Desk Note:</strong> ' + escapeHtml(item.deskNote) +
      '</div>' +
      '<div class="se-action-bar">' +
        '<span class="se-mark-counter">Card Score: <strong>' + formatScore(result.totalPoints) + ' / 2</strong> &middot; Press Enter or N for next</span>' +
        '<button type="button" id="se-next-card-btn" class="se-btn-primary">' +
          (isLast ? 'File Edition &amp; View Desk Verdict &rarr;' : 'Next Copy Sheet &rarr;') +
        '</button>' +
      '</div>';

    const nextBtn = getEl('se-next-card-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', advanceCard);
    }
  }

  /* ------------------------------------------------------------------------
     10. Player Interactions
     ------------------------------------------------------------------------ */
  function toggleToken(idx) {
    if (state.phase !== 'slash') return;
    startTimerIfNeeded();
    if (state.selectedTokens.has(idx)) {
      state.selectedTokens.delete(idx);
      playUnmark();
    } else {
      state.selectedTokens.add(idx);
      playPencilSlash();
    }
    renderTokens();
    updateWordAndFogTicker();
  }

  function clearMarks() {
    if (state.phase !== 'slash') return;
    state.selectedTokens.clear();
    playUnmark();
    renderTokens();
    updateWordAndFogTicker();
    announce('Cleared all red-pencil marks.');
  }

  function lockSlashes() {
    if (state.phase !== 'slash') return;
    const alertEl = getEl('se-inline-alert');
    if (state.selectedTokens.size === 0) {
      if (alertEl) {
        alertEl.textContent = 'Slash at least one bloated phrase before moving to Step 2.';
        alertEl.hidden = false;
      }
      return;
    }

    startTimerIfNeeded();
    const item = state.items[state.currentIndex];
    state.step1Grade = computeSlashStats(item, state.selectedTokens);
    state.phase = 'upgrade';

    playTypewriterStampClick(true);
    renderTokens();
    renderPhasePanels();
    announce('Step 1 locked. Caught ' + state.step1Grade.caughtBloat + ' of ' + state.step1Grade.totalBloatTokens + ' bloated phrases. Choose the sharpest C1 rewrite in Step 2.');
  }

  function selectOption(optId) {
    if (state.phase !== 'upgrade') return;
    state.selectedOptionId = optId;
    playFountainNibTick();
    renderStep2Options();
  }

  function sendToPress() {
    if (state.phase !== 'upgrade') return;
    if (!state.selectedOptionId) {
      announce('Choose one C1 rewrite option before stamping Send to Press.');
      return;
    }

    const item = state.items[state.currentIndex];
    const chosen = state.currentOptions.find(function (o) { return o.id === state.selectedOptionId; });
    const winner = getCorrectOption(item);
    const originalText = getOriginalSentence(item);
    const origWords = countWords(originalText);
    const cleanWords = countWords(winner.text);
    const wordCutPct = origWords > 0 ? Math.round(((origWords - cleanWords) / origWords) * 100) : 0;

    const step2Correct = Boolean(chosen && chosen.correct);
    const step2Points = step2Correct ? 1 : 0;
    const totalPoints = (state.step1Grade ? state.step1Grade.step1Points : 0) + step2Points;

    if (totalPoints >= 1.5 && step2Correct) {
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    } else {
      state.streak = 0;
    }

    const result = {
      item: item,
      originalText: originalText,
      winningText: winner.text,
      origWords: origWords,
      cleanWords: cleanWords,
      wordCutPct: wordCutPct,
      step1: state.step1Grade,
      step2Correct: step2Correct,
      totalPoints: totalPoints
    };

    state.results.push(result);
    state.phase = 'stamped';

    playPressStamp(step2Correct);
    renderCardHeader();
    renderStep2Options();
    renderStampedFeedback(result);
    updateMidNotesBar();
    announce(step2Correct
      ? 'Sent to press. Word count trimmed by ' + wordCutPct + ' percent using ' + item.c1Device + '.'
      : 'Held on sub-desk. Review the press-ready C1 rewrite and Belfast Desk note.');
  }

  function advanceCard() {
    if (state.currentIndex + 1 < state.items.length) {
      playTypewriterStampClick(false);
      state.currentIndex += 1;
      loadCurrentCard();
      const arena = getEl('se-arena-section');
      if (arena) {
        arena.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    } else {
      finishRound();
    }
  }

  /* ------------------------------------------------------------------------
     11. End-of-Round Verdict Card & Shareable Copy
     ------------------------------------------------------------------------ */
  function finishRound() {
    stopTimer();
    playRoundComplete();

    const arena = getEl('se-arena-section');
    const verdict = getEl('se-verdict-section');
    if (arena) arena.hidden = true;
    if (verdict) verdict.hidden = false;

    const maxScore = state.results.length * 2;
    let earnedScore = 0;
    let totalOrigWords = 0;
    let totalCleanWords = 0;
    let totalCaughtBloat = 0;
    let totalBloat = 0;
    let totalFalseSlashes = 0;

    const deskStats = {};
    const tilesHtml = [];
    const tilesEmoji = [];

    state.results.forEach(function (r, idx) {
      earnedScore += r.totalPoints;
      totalOrigWords += r.origWords;
      totalCleanWords += r.cleanWords;
      if (r.step1) {
        totalCaughtBloat += r.step1.caughtBloat;
        totalBloat += r.step1.totalBloatTokens;
        totalFalseSlashes += r.step1.falseSlashes;
      }

      const dKey = r.item.desk;
      if (!deskStats[dKey]) {
        deskStats[dKey] = { label: DESK_NAMES[dKey], earned: 0, max: 0 };
      }
      deskStats[dKey].earned += r.totalPoints;
      deskStats[dKey].max += 2;

      if (r.totalPoints >= 2) {
        tilesEmoji.push('\uD83D\uDFE9');
        tilesHtml.push('<span class="se-tile is-pass" title="Copy ' + (idx + 1) + ': Sent to Press">\u2713</span>');
      } else if (r.totalPoints >= 1) {
        tilesEmoji.push('\uD83D\uDFE8');
        tilesHtml.push('<span class="se-tile is-partial" title="Copy ' + (idx + 1) + ': Partial Cut">\u00BD</span>');
      } else {
        tilesEmoji.push('\uD83D\uDFE5');
        tilesHtml.push('<span class="se-tile is-miss" title="Copy ' + (idx + 1) + ': Held on Sub-Desk">\u00D7</span>');
      }
    });

    const avgCutPct = totalOrigWords > 0
      ? Math.round(((totalOrigWords - totalCleanWords) / totalOrigWords) * 100)
      : 0;
    const precDenom = totalBloat + totalFalseSlashes;
    const precisionPct = precDenom > 0 ? Math.round((totalCaughtBloat / precDenom) * 100) : 0;
    const scorePct = maxScore > 0 ? Math.round((earnedScore / maxScore) * 100) : 0;

    let deskTitle = 'Chief Belfast Sub-Editor';
    let deskSummary = 'You cut straight through thesaurus bloat and corporate fog, then picked the cleanest C1 structure without losing precision. That is the exact restraint examiners and senior readers trust.';
    if (scorePct < 55) {
      deskTitle = 'Keep the Red Pencil Sharper';
      deskSummary = 'Memorised templates and polite academic padding are easy to skim past. On your next pass, slash every phrase that delays the main verb, then look for a What-cleft, preparatory It, or participle clause.';
    } else if (scorePct < 85) {
      deskTitle = 'Steady Copy-Desk Eye';
      deskSummary = 'You caught most of the dead weight, with only a few stiff phrases slipping through. Switch to Open Desk mode to drill whichever desk tripped you up most.';
    }

    const deskLabel = state.isRetryPass
      ? 'Recovery Pass (' + state.results.length + ' Missed ' + (state.results.length === 1 ? 'Edit' : 'Edits') + ')'
      : (state.mode === 'daily'
        ? 'Daily Copy Desk (' + state.todayKey + ')'
        : (DESKS.find(function (d) { return d.id === state.openDeskFilter; }) || DESKS[0]).label);

    const missedItems = state.results
      .filter(function (r) { return r.totalPoints < 2; })
      .map(function (r) { return r.item; });
    state.lastMissedItems = missedItems;

    const retryBtn = getEl('se-retry-missed-btn');
    const cleanPill = getEl('se-clean-sweep-pill');
    if (retryBtn) {
      if (missedItems.length > 0) {
        retryBtn.hidden = false;
        retryBtn.textContent = 'Retry Missed Edits (' + missedItems.length + ')';
      } else {
        retryBtn.hidden = true;
      }
    }
    if (cleanPill) {
      cleanPill.hidden = missedItems.length > 0;
      cleanPill.textContent = state.isRetryPass
        ? 'Recovery Complete: All Missed Edits Cleared'
        : 'Clean Sweep: 0 Missed Edits';
    }

    const timeDisplay = !state.timerEnabled
      ? 'Untimed'
      : (state.timeExpired ? '0:00 (Time Up)' : formatTime(state.secondsLeft));

    const kickerEl = getEl('se-verdict-kicker');
    const titleEl = getEl('se-verdict-title');
    const summaryEl = getEl('se-verdict-summary');
    const tilesEl = getEl('se-verdict-tiles');
    const kpiScore = getEl('se-kpi-score');
    const kpiCut = getEl('se-kpi-cut');
    const kpiPrecision = getEl('se-kpi-precision');
    const breakdownEl = getEl('se-breakdown-list');
    const ledgerEl = getEl('se-ledger-list');
    const copyTarget = getEl('verdict-copy-text');

    if (kickerEl) kickerEl.textContent = 'Belfast Sub-Editor Verdict \u00B7 ' + deskLabel;
    if (titleEl) titleEl.textContent = deskTitle;
    if (summaryEl) summaryEl.textContent = deskSummary;
    if (tilesEl) tilesEl.innerHTML = tilesHtml.join('');
    if (kpiScore) kpiScore.textContent = formatScore(earnedScore) + ' / ' + maxScore;
    if (kpiCut) kpiCut.textContent = '-' + avgCutPct + '%';
    if (kpiPrecision) kpiPrecision.textContent = precisionPct + '%';

    const deskList = Object.keys(deskStats).map(function (k) {
      const s = deskStats[k];
      return {
        label: s.label,
        earned: s.earned,
        max: s.max,
        pct: s.max > 0 ? Math.round((s.earned / s.max) * 100) : 0
      };
    });

    if (breakdownEl) {
      breakdownEl.innerHTML = deskList.map(function (d) {
        const fillClass = d.pct >= 80 ? '' : (d.pct >= 50 ? ' is-mid' : ' is-low');
        return '<div class="se-breakdown-item">' +
          '<div class="se-breakdown-top">' +
            '<span>' + escapeHtml(d.label) + '</span>' +
            '<span class="se-breakdown-ratio">' + formatScore(d.earned) + ' / ' + d.max + ' (' + d.pct + '%)</span>' +
          '</div>' +
          '<div class="se-bar-track"><div class="se-bar-fill' + fillClass + '" style="width:' + d.pct + '%"></div></div>' +
        '</div>';
      }).join('');
    }

    if (ledgerEl) {
      ledgerEl.innerHTML = state.results.map(function (r, idx) {
        return '<div class="se-ledger-item">' +
          '<div class="se-ledger-head">' +
            '<span>#' + (idx + 1) + ' &middot; ' + escapeHtml(r.item.trapLabel) + '</span>' +
            '<span>-' + r.wordCutPct + '% cut &middot; ' + escapeHtml(r.item.c1Device) + ' (' + formatScore(r.totalPoints) + '/2)</span>' +
          '</div>' +
          '<div style="font-size:0.86rem;color:#526277;text-decoration:line-through;">' + escapeHtml(r.originalText) + '</div>' +
          '<div style="font-family:var(--se-font-display);font-size:0.98rem;font-weight:600;color:#0c1222;">' + escapeHtml(r.winningText) + '</div>' +
        '</div>';
      }).join('');
    }

    const shareText = [
      'The Belfast Sub-Editor (GarethEnglish.com)',
      deskLabel,
      'Score: ' + formatScore(earnedScore) + ' / ' + maxScore + '  ' + tilesEmoji.join(''),
      'Bloat Trimmed: -' + avgCutPct + '% (' + totalOrigWords + ' -> ' + totalCleanWords + ' words) | Slash Precision: ' + precisionPct + '%',
      'Clock: ' + timeDisplay,
      'Play free: https://garethenglish.com/belfast-sub-editor.html'
    ].join('\n');

    if (copyTarget) {
      copyTarget.textContent = shareText;
    }

    const bestOutcome = recordPersonalBest(earnedScore, maxScore, scorePct, state.bestStreak);
    recordStudyDay(state.todayKey);
    const badgesEl = getEl('se-verdict-badges');
    if (badgesEl) {
      const badges = [];
      if (bestOutcome.isNewBest) {
        badges.push('<span class="se-mastery-badge is-new-best">New Personal Best!</span>');
      }
      if (bestOutcome.isMasteredNow) {
        badges.push('<span class="se-mastery-badge is-mastered">Press Standard Mastered</span>');
      }
      if (bestOutcome.record) {
        badges.push('<span class="se-mastery-badge is-record">Best: ' + bestOutcome.record.bestAccuracy + '% &middot; Streak ' + (bestOutcome.record.bestStreak || 0) + '</span>');
      }
      badgesEl.innerHTML = badges.join('');
      badgesEl.hidden = badges.length === 0;
    }

    const notesPre = getEl('se-study-notes-pre');
    if (notesPre) {
      notesPre.textContent = buildStudyNotesText();
    }

    if (state.mode === 'daily' && !state.isRetryPass) {
      saveDailyRecord({
        date: state.todayKey,
        scoreDisplay: formatScore(earnedScore) + ' / ' + maxScore,
        avgCutPct: avgCutPct,
        tiles: tilesEmoji.join('')
      });
      renderDailyStamp();
    }

    trackSafe('subeditor_round_complete', {
      mode: state.isRetryPass ? 'retry_missed' : state.mode,
      score: earnedScore,
      max_score: maxScore,
      avg_cut_pct: avgCutPct,
      precision_pct: precisionPct
    });

    try {
      if (window.CandidateDossier && typeof window.CandidateDossier.recordGameCompletion === 'function') {
        window.CandidateDossier.recordGameCompletion({
          gameName: 'The Belfast Sub-Editor',
          score: earnedScore,
          total: maxScore,
          pct: scorePct,
          category: 'register_shift'
        });
      }
    } catch (_) {}

    if (verdict) {
      verdict.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
    announce('Edition filed. Score ' + formatScore(earnedScore) + ' out of ' + maxScore + '. Average word cut ' + avgCutPct + ' percent.');
  }

  /* ------------------------------------------------------------------------
     12. Sound Toggle & Event Wiring
     ------------------------------------------------------------------------ */
  function renderSoundToggle() {
    const btn = getEl('se-sound-btn');
    if (!btn) return;
    btn.setAttribute('aria-pressed', isMuted ? 'false' : 'true');
    const label = btn.querySelector('.se-sound-label');
    if (label) label.textContent = isMuted ? 'Desk SFX: Off' : 'Desk SFX: On';
  }

  function wireEvents() {
    const dailyBtn = getEl('se-mode-daily');
    const openBtn = getEl('se-mode-open');
    if (dailyBtn) {
      dailyBtn.addEventListener('click', function () {
        startNewRound('daily');
        announce('Switched to Daily Copy Desk.');
      });
    }
    if (openBtn) {
      openBtn.addEventListener('click', function () {
        state.timerEnabled = false;
        startNewRound('open', state.openDeskFilter);
        announce('Switched to Open Desk mode.');
      });
    }

    const filterChips = getEl('se-filter-chips');
    if (filterChips) {
      filterChips.addEventListener('click', function (event) {
        const chip = event.target.closest('button[data-filter-desk]');
        if (!chip) return;
        const deskId = chip.getAttribute('data-filter-desk');
        startNewRound('open', deskId);
        announce('Loaded ' + chip.textContent.trim() + '.');
      });
    }

    const pauseBtn = getEl('se-pause-btn');
    if (pauseBtn) pauseBtn.addEventListener('click', togglePauseTimer);

    const clockToggleBtn = getEl('se-clock-toggle-btn');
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
        announce(state.timerEnabled ? 'Two-minute desk timer enabled.' : 'Switched to untimed study desk.');
      });
    }

    const soundBtn = getEl('se-sound-btn');
    function toggleMute() {
      isMuted = !isMuted;
      try {
        localStorage.setItem(SFX_STORAGE_KEY, isMuted ? '1' : '0');
      } catch (_) {}
      renderSoundToggle();
      if (!isMuted) playPencilSlash();
      announce(isMuted ? 'Desk sound effects muted.' : 'Desk sound effects on.');
    }
    if (soundBtn) {
      soundBtn.addEventListener('click', toggleMute);
    }

    const retryMissedBtn = getEl('se-retry-missed-btn');
    if (retryMissedBtn) {
      retryMissedBtn.addEventListener('click', startRetryMissedRound);
    }

    const copyNotesBtn = getEl('se-copy-notes-btn');
    if (copyNotesBtn) {
      copyNotesBtn.addEventListener('click', function () {
        copyStudyNotes(copyNotesBtn, getEl('se-notes-status'));
      });
    }

    const shareResultBtn = getEl('se-share-result-btn');
    if (shareResultBtn) {
      shareResultBtn.addEventListener('click', function () {
        copyShareResult(shareResultBtn, getEl('se-share-status'));
      });
    }

    const midCopyNotesBtn = getEl('se-mid-copy-notes-btn');
    if (midCopyNotesBtn) {
      midCopyNotesBtn.addEventListener('click', function () {
        copyStudyNotes(midCopyNotesBtn, getEl('se-mid-notes-status'));
      });
    }

    /* Keyboard shortcuts: 1-4 option pick, Enter submit/next, N/ArrowRight next, M mute SFX */
    document.addEventListener('keydown', function (event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) {
        return;
      }

      const key = event.key;
      if (key === 'm' || key === 'M') {
        event.preventDefault();
        toggleMute();
        return;
      }

      const arena = getEl('se-arena-section');
      if (!arena || arena.hidden) return;

      if ((key === 'n' || key === 'N' || key === 'ArrowRight') && state.phase === 'stamped') {
        event.preventDefault();
        advanceCard();
        return;
      }

      if (state.phase === 'upgrade' && /^[1-4]$/.test(key)) {
        const optIdx = Number(key) - 1;
        const opt = state.currentOptions[optIdx];
        if (opt) {
          event.preventDefault();
          selectOption(opt.id);
          announce('Selected option ' + key + '. Press Enter to Send to Press.');
        }
        return;
      }

      if (key === 'Enter') {
        const isInteractive = Boolean(target && target.closest && target.closest('button, a, summary, [tabindex="0"]'));
        if (state.phase === 'slash') {
          if (!isInteractive && state.selectedTokens.size > 0) {
            event.preventDefault();
            lockSlashes();
          }
        } else if (state.phase === 'upgrade') {
          const onOption = Boolean(target && target.closest && target.closest('button.se-option-btn'));
          if ((!isInteractive || onOption) && state.selectedOptionId) {
            event.preventDefault();
            sendToPress();
          }
        } else if (state.phase === 'stamped') {
          const onNext = Boolean(target && target.closest && target.closest('#se-next-card-btn'));
          if (!isInteractive || onNext) {
            event.preventDefault();
            advanceCard();
          }
        }
      }
    });

    const tokenArena = getEl('se-token-arena');
    if (tokenArena) {
      tokenArena.addEventListener('click', function (event) {
        const btn = event.target.closest('button.se-token');
        if (!btn || btn.disabled) return;
        const idx = Number(btn.getAttribute('data-token-idx'));
        toggleToken(idx);
      });

      tokenArena.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        const btn = event.target.closest('button.se-token');
        if (!btn) return;
        const all = Array.from(tokenArena.querySelectorAll('button.se-token'));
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

    const clearBtn = getEl('se-clear-btn');
    if (clearBtn) clearBtn.addEventListener('click', clearMarks);

    const lockBtn = getEl('se-lock-slash-btn');
    if (lockBtn) lockBtn.addEventListener('click', lockSlashes);

    const optList = getEl('se-option-list');
    if (optList) {
      optList.addEventListener('click', function (event) {
        const btn = event.target.closest('button.se-option-btn');
        if (!btn || btn.disabled) return;
        selectOption(btn.getAttribute('data-opt-id'));
      });
    }

    const pressBtn = getEl('se-press-btn');
    if (pressBtn) pressBtn.addEventListener('click', sendToPress);

    const replayBtn = getEl('se-replay-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        startNewRound(state.mode, state.openDeskFilter);
      });
    }

    const openDeskBtn = getEl('se-verdict-open-btn');
    if (openDeskBtn) {
      openDeskBtn.addEventListener('click', function () {
        state.timerEnabled = false;
        startNewRound('open', 'all');
      });
    }
  }

  /* Expose deterministic helpers for quick verification */
  window.__gmSubEditorEngine = {
    CASES: CASES,
    DESKS: DESKS,
    buildDailySet: buildDailySet,
    buildOpenDeskSet: buildOpenDeskSet,
    computeSlashStats: computeSlashStats,
    buildStudyNotesText: buildStudyNotesText,
    buildShareResultText: buildShareResultText,
    recordStudyDay: recordStudyDay,
    loadPersonalBest: loadPersonalBest,
    playTypewriterStampClick: playTypewriterStampClick,
    isAudioMuted: function () { return isMuted; },
    hasAudioContext: function () { return audioCtx !== null; }
  };

  document.addEventListener('DOMContentLoaded', function () {
    initInvokerCopy();
    renderSoundToggle();
    wireEvents();
    startNewRound('daily');
  });
})();
