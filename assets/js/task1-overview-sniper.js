/* ==========================================================================
   Task 1 Overview Sniper (GarethEnglish.com)
   16 Bespoke IELTS Academic Task 1 SVG Visuals (All 6 Official Types)
   Zero dependencies, zero em-dashes, Invoker Commands copy support.
   ========================================================================== */
(function () {
  'use strict';

  const SPRINT_SECONDS = 60;
  const SFX_STORAGE_KEY = 'gm_task1_sniper_muted_v1';
  const DAILY_STORAGE_KEY = 'gm_task1_sniper_daily_v1';
  const BEST_STORAGE_KEY = 'gm_task1sniper_best_v1';
  const STUDY_DAYS_KEY = 'gm_study_days_v1';

  const TYPE_META = {
    all: { id: 'all', label: 'All 6 Types (16)', short: 'All Types' },
    line: { id: 'line', label: 'Line Graphs (3)', short: 'Dynamic Line Graph' },
    bar: { id: 'bar', label: 'Bar Charts (3)', short: 'Comparative / Static Bar' },
    pie: { id: 'pie', label: 'Pie Comparisons (2)', short: 'Pie Comparison' },
    mixed: { id: 'mixed', label: 'Mixed Data (2)', short: 'Mixed Table + Chart' },
    map: { id: 'map', label: 'Before / After Maps (3)', short: 'Before / After Map' },
    process: { id: 'process', label: 'Process Diagrams (3)', short: 'Process Diagram' }
  };

  const TRAP_LABELS = {
    raw_numbers: 'Raw-Number Leak in Overview',
    play_by_play: 'Chronological Play-by-Play',
    speculation: 'Invented Outside Speculation',
    factual_misread: 'Factual Misread of Visual'
  };

  const BAND_VERDICT_BADGES = {
    valid: 'Band 8.0 · Big-Picture Trend Synthesis',
    raw_numbers: 'Band 6.0 · Number-Dumping Trap',
    play_by_play: 'Band 6.0 · Play-by-Play Listing',
    speculation: 'Band 6.0 · Outside Speculation',
    factual_misread: 'Band 6.0 · Factual Misread'
  };

  /* ------------------------------------------------------------------------
     1. 16 Complete IELTS Academic Task 1 Visuals (All 6 official types)
     ------------------------------------------------------------------------ */
  const CHARTS = [
    /* ===================== TYPE 1: DYNAMIC LINE GRAPHS ===================== */
    {
      id: 'L1',
      type: 'line',
      title: 'Electricity Generation by Source across Four Nordic Grids (2005 to 2025)',
      prompt: 'The line graph shows the percentage share of electricity generated from four sources across four Nordic grids between 2005 and 2025.',
      sourceNote: 'Units: % of total electricity output',
      viz: {
        kind: 'line',
        xLabels: ['2005', '2010', '2015', '2020', '2025'],
        yMax: 60,
        yStep: 15,
        unit: '%',
        series: [
          { name: 'Hydro', color: '#0f2557', values: [48, 50, 49, 51, 50] },
          { name: 'Wind & Solar', color: '#047857', values: [6, 12, 19, 27, 34] },
          { name: 'Coal & Gas', color: '#be123c', values: [28, 22, 17, 10, 5] },
          { name: 'Nuclear', color: '#b45309', values: [18, 16, 15, 12, 11] }
        ]
      },
      statements: [
        {
          id: 'L1-A',
          isValid: true,
          tag: 'Zero-Number Macro Contrast',
          text: 'Overall, hydroelectric power remained the dominant source throughout the twenty-year period, while wind and solar expanded sharply to overtake fossil fuels.',
          diagnosis: 'Band 8.0 overview move: captures the steady leader and the decisive crossover without leaking a single raw figure.'
        },
        {
          id: 'L1-B',
          isValid: true,
          tag: 'Grouped Big-Picture Shift',
          text: 'Taken together, non-hydro renewable output rose strongly over the period, whereas both fossil fuels and nuclear energy declined in share.',
          diagnosis: 'Band 7.5+ grouping: pairs the declining sources into one clean contrast against rising renewables.'
        },
        {
          id: 'L1-C',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Raw-Number Leak',
          text: 'Overall, wind and solar started at 6% in 2005, grew to 19% in 2015, and reached 34% by 2025 while coal and gas dropped from 28% to 5%.',
          diagnosis: 'Band 6.0 trap: quoting year-by-year percentages belongs in your body paragraphs, not your Paragraph 2 overview.'
        },
        {
          id: 'L1-D',
          isValid: false,
          trapType: 'speculation',
          tag: 'Outside Speculation',
          text: 'Overall, renewable energy surged because Nordic governments introduced generous wind subsidies and voters rejected coal power stations.',
          diagnosis: 'Band 6.0 trap: the chart never mentions subsidies or voters. Never invent causes that are absent from the graphic.'
        }
      ],
      modelOverview: 'Overall, hydroelectric power consistently accounted for the largest share of electricity across the period, whereas wind and solar experienced substantial growth to surpass fossil fuels. By contrast, both coal and gas and nuclear generation declined, with fossil fuels falling to the smallest share by the end of the timeframe.',
      garethNote: 'Notice how zero percentages appear in the overview. Group the rising line against the two declining lines, and keep the steady leader in its own clause.'
    },
    {
      id: 'L2',
      type: 'line',
      title: 'Commuter Mode Share in Greater Manchester (2010 to 2025)',
      prompt: 'The line graph illustrates changes in the proportion of daily commuter journeys made by four transport modes in Greater Manchester from 2010 to 2025.',
      sourceNote: 'Units: % of weekday commuter trips',
      viz: {
        kind: 'line',
        xLabels: ['2010', '2015', '2020', '2025'],
        yMax: 70,
        yStep: 15,
        unit: '%',
        series: [
          { name: 'Private Car', color: '#0f2557', values: [62, 57, 51, 45] },
          { name: 'Rail & Tram', color: '#0369a1', values: [14, 18, 22, 27] },
          { name: 'Bus', color: '#b45309', values: [19, 18, 17, 16] },
          { name: 'Cycling', color: '#047857', values: [5, 7, 10, 12] }
        ]
      },
      statements: [
        {
          id: 'L2-A',
          isValid: true,
          tag: 'Leader + Direction Contrast',
          text: 'Overall, private cars remained the most common way to commute throughout the period despite losing ground steadily to rail, tram, and cycling.',
          diagnosis: 'Band 8.0 move: holds two big ideas in one sentence (who stayed on top, and which modes gained share).'
        },
        {
          id: 'L2-B',
          isValid: true,
          tag: 'Grouped Trend Summary',
          text: 'While rail, tram, and cycling all gained popularity over the fifteen years, bus travel edged downwards and finished behind rail and tram.',
          diagnosis: 'Band 7.5+ synthesis: notes both the rising pair and the notable crossover between bus and rail/tram.'
        },
        {
          id: 'L2-C',
          isValid: false,
          trapType: 'play_by_play',
          tag: 'Chronological Play-by-Play',
          text: 'First in 2010 cars led and buses were second, then in 2015 rail tied buses, next in 2020 rail passed buses, and finally in 2025 cycling was last.',
          diagnosis: 'Band 6.0 trap: narrating each five-year tick in order reads like a mechanical list rather than an overview.'
        },
        {
          id: 'L2-D',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, public transport overtook private car commuting by the final year as residents abandoned road travel altogether.',
          diagnosis: 'Band 6.0 trap: private cars still held the single largest share in 2025 (45%), and bus use barely fell.'
        }
      ],
      modelOverview: 'Overall, private cars remained the dominant commuting choice across the entire period, although their share declined steadily. Meanwhile, rail and tram services expanded notably to overtake buses as the second most popular option, and cycling also recorded consistent growth from the lowest base.',
      garethNote: 'A strong dynamic overview always pairs continuity ("remained dominant") with change ("declined steadily while rail and cycling rose").'
    },
    {
      id: 'L3',
      type: 'line',
      title: 'Intercity Commuter Journeys: Rail vs Cycling vs Private Car (2005 to 2025)',
      prompt: 'The line graph tracks daily commuter journeys (in thousands) made by commuter rail, private car, and cycling across three UK commuter corridors between 2005 and 2025.',
      sourceNote: 'Units: thousands of daily weekday journeys',
      viz: {
        kind: 'line',
        xLabels: ['2005', '2010', '2015', '2020', '2025'],
        yMax: 80,
        yStep: 20,
        unit: 'k',
        series: [
          { name: 'Commuter Rail', color: '#0f2557', values: [24, 31, 40, 49, 58] },
          { name: 'Private Car', color: '#be123c', values: [68, 64, 57, 46, 38] },
          { name: 'Cycling', color: '#047857', values: [6, 9, 13, 19, 25] }
        ]
      },
      statements: [
        {
          id: 'L3-A',
          isValid: true,
          tag: 'Decisive Crossover Synthesis',
          text: 'Overall, daily commuting shifted decisively away from private cars toward rail, which climbed steadily to overtake car journeys as the leading mode.',
          diagnosis: 'Band 8.0 overview move: nails the central crossover between declining car use and surging rail travel with zero raw numbers.'
        },
        {
          id: 'L3-B',
          isValid: true,
          tag: 'Divergent Directions',
          text: 'While both commuter rail and cycling recorded uninterrupted growth across the twenty-year period, private car travel declined continuously, though cycling remained the least used option.',
          diagnosis: 'Band 7.5+ grouping: pairs the two rising modes against the declining line while noting cycling\'s lower overall scale.'
        },
        {
          id: 'L3-C',
          isValid: false,
          trapType: 'play_by_play',
          tag: 'Template Opener & Play-by-Play',
          text: 'In a nutshell, cars led at 68k in 2005, rail reached 31k in 2010, cars fell to 57k in 2015, and rail finished ahead at 58k in 2025.',
          diagnosis: 'Band 6.0 trap: two classic mistakes together. Cut mechanical clichés like "In a nutshell" and save year-by-year figures for your body paragraphs.'
        },
        {
          id: 'L3-D',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, cycling surpassed private car journeys by the end of the timeframe as commuters abandoned motor vehicles almost entirely.',
          diagnosis: 'Band 6.0 trap: cycling expanded strongly, yet it still finished comfortably below private car journeys in the final year.'
        }
      ],
      modelOverview: 'Overall, commuting patterns reversed over the twenty-year period: private car journeys fell continuously from their dominant starting position, whereas commuter rail expanded steadily to become the primary mode of travel. Cycling also saw uninterrupted growth throughout, although it remained the smallest category overall.',
      garethNote: 'Lead with the decisive crossover ("rail overtook cars") and tuck the lowest rising line into a restrained concession clause. Toss out stiff openers like "In a nutshell".'
    },

    /* ===================== TYPE 2: STATIC BAR CHARTS ===================== */
    {
      id: 'B1',
      type: 'bar',
      title: 'Average Weekly Leisure Hours by Age Group (UK Survey, 2024)',
      prompt: 'The bar chart compares the average number of hours per week spent on four leisure activities by younger adults (18 to 34) and older adults (55+) in 2024.',
      sourceNote: 'Units: average hours per week',
      viz: {
        kind: 'bar_grouped',
        maxVal: 20,
        step: 5,
        unit: 'h',
        groups: ['Streaming & Gaming', 'Reading & Podcasts', 'Outdoor Exercise', 'Socialising'],
        series: [
          { name: 'Ages 18 to 34', color: '#0369a1', values: [18, 5, 6, 9] },
          { name: 'Ages 55+', color: '#0f2557', values: [7, 14, 12, 9] }
        ]
      },
      statements: [
        {
          id: 'B1-A',
          isValid: true,
          tag: 'Clear Generational Contrast',
          text: 'Overall, the two age groups showed opposing leisure preferences, with younger adults devoting most time to screen entertainment and older adults favouring reading and outdoor activity.',
          diagnosis: 'Band 8.0 static overview: groups categories by generational preference instead of listing four separate bars.'
        },
        {
          id: 'B1-B',
          isValid: true,
          tag: 'Similarity + Outlier Framing',
          text: 'Socialising was the only activity on which both cohorts spent an equal amount of time, whereas every other category revealed a marked generational divide.',
          diagnosis: 'Band 7.5+ move: highlighting the single shared baseline makes the surrounding contrast stand out.'
        },
        {
          id: 'B1-C',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Raw-Number Leak',
          text: 'Overall, 18 to 34 year olds spent 18 hours streaming and 5 hours reading, while the 55+ group spent 14 hours reading and 12 hours exercising outdoors.',
          diagnosis: 'Band 6.0 trap: dumping four raw hour counts turns your overview into a body paragraph.'
        },
        {
          id: 'B1-D',
          isValid: false,
          trapType: 'speculation',
          tag: 'Outside Speculation',
          text: 'Overall, older adults read more and exercised outdoors because they were retired and had fewer workplace deadlines than younger respondents.',
          diagnosis: 'Band 6.0 trap: retirement and job pressure are not shown anywhere in the survey chart.'
        }
      ],
      modelOverview: 'Overall, leisure habits differed sharply between the two generations: younger adults devoted the greatest proportion of their free time to streaming and gaming, whereas older adults prioritised reading, podcasts, and outdoor exercise. In contrast, socialising attracted identical weekly commitment from both age groups.',
      garethNote: 'Static charts have no time trend. Look for opposing peaks plus any shared baseline.'
    },
    {
      id: 'B2',
      type: 'bar',
      title: 'Municipal Household Waste Recycling Rates across Six European Capitals (2024)',
      prompt: 'The chart shows the percentage of household waste recycled in six European capital cities in 2024.',
      sourceNote: 'Units: % of municipal household waste recycled',
      viz: {
        kind: 'bar_single',
        maxVal: 70,
        step: 10,
        unit: '%',
        items: [
          { label: 'Ljubljana', value: 64, color: '#047857' },
          { label: 'Vienna', value: 58, color: '#047857' },
          { label: 'Helsinki', value: 49, color: '#0369a1' },
          { label: 'Dublin', value: 41, color: '#0369a1' },
          { label: 'Lisbon', value: 29, color: '#b45309' },
          { label: 'Athens', value: 22, color: '#be123c' }
        ]
      },
      statements: [
        {
          id: 'B2-A',
          isValid: true,
          tag: 'Tier Grouping',
          text: 'Overall, recycling performance varied widely across the six capitals, with Ljubljana and Vienna leading comfortably while southern capitals lagged well behind.',
          diagnosis: 'Band 8.0 move: groups the six cities into high-performing leaders and trailing performers without reciting six numbers.'
        },
        {
          id: 'B2-B',
          isValid: true,
          tag: 'Extremes & Spread',
          text: 'Broadly speaking, the highest-performing city recycled nearly three times as large a share of household waste as the lowest-ranked capital.',
          diagnosis: 'Band 7.5+ synthesis: uses a clean proportional comparison ("nearly three times") rather than raw decimals.'
        },
        {
          id: 'B2-C',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Raw-Number Leak',
          text: 'Overall, Ljubljana achieved 64%, Vienna reached 58%, Helsinki stood at 49%, Dublin recorded 41%, Lisbon was 29%, and Athens finished at 22%.',
          diagnosis: 'Band 6.0 trap: reading all six values in descending order is a shopping list, not an overview.'
        },
        {
          id: 'B2-D',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, the majority of the six European capitals recycled well over half of their municipal household waste in 2024.',
          diagnosis: 'Band 6.0 trap: only two of the six cities (Ljubljana and Vienna) crossed 50%, so "the majority" is factually wrong.'
        }
      ],
      modelOverview: 'Overall, recycling rates differed markedly across the six capitals, forming a clear divide between the leading central European cities and lower-performing southern capitals. Ljubljana and Vienna stood out as the only cities recycling over half of their household waste, whereas Athens recorded by far the lowest proportion.',
      garethNote: 'When you see 6+ bars, never list them one by one in Paragraph 2. Split them into tiers (top pair, middle pair, bottom pair).'
    },
    {
      id: 'B3',
      type: 'bar',
      title: 'Household Renewable Adoption across Five UK and European Cities (2015 vs 2025)',
      prompt: 'The bar chart compares the percentage of households equipped with solar panels or heat pumps in five cities in 2015 and 2025.',
      sourceNote: 'Units: % of residential households with solar or heat pumps',
      viz: {
        kind: 'bar_grouped',
        maxVal: 50,
        step: 10,
        unit: '%',
        groups: ['Freiburg', 'Utrecht', 'Bilbao', 'Lyon', 'Belfast'],
        series: [
          { name: '2015', color: '#0369a1', values: [14, 11, 6, 8, 5] },
          { name: '2025', color: '#047857', values: [42, 38, 29, 27, 24] }
        ]
      },
      statements: [
        {
          id: 'B3-A',
          isValid: true,
          tag: 'Universal Growth + Clear Leaders',
          text: 'Overall, household renewable adoption rose substantially in every city over the decade, with Freiburg and Utrecht staying clearly ahead at both snapshots.',
          diagnosis: 'Band 8.0 comparative overview: captures both the universal ten-year climb and the consistent two-city lead without leaking raw percentages.'
        },
        {
          id: 'B3-B',
          isValid: true,
          tag: 'Persistent Gap & Catch-Up',
          text: 'Although all five cities saw marked expansion, a noticeable divide persisted between the top two cities and the chasing group, with Belfast remaining lowest despite sharp relative gains.',
          diagnosis: 'Band 7.5+ grouping: separates the five cities into two clean tiers while acknowledging Belfast\'s strong catch-up.'
        },
        {
          id: 'B3-C',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Template Opener & Number Dump',
          text: 'In a nutshell, Freiburg grew from 14% to 42%, Utrecht climbed from 11% to 38%, Bilbao rose from 6% to 29%, Lyon reached 27%, and Belfast hit 24%.',
          diagnosis: 'Band 6.0 trap: "In a nutshell" sounds robotic, and rattling off nine percentages turns your overview into a cluttered body paragraph.'
        },
        {
          id: 'B3-D',
          isValid: false,
          trapType: 'speculation',
          tag: 'Outside Speculation',
          text: 'Overall, Freiburg and Utrecht outperformed Belfast because continental households enjoyed sunnier summers and more generous city solar grants.',
          diagnosis: 'Band 6.0 trap: weather and municipal subsidies are outside guesses that appear nowhere on the chart.'
        }
      ],
      modelOverview: 'Overall, household adoption of solar panels and heat pumps grew markedly across all five cities over the ten-year span. Freiburg and Utrecht consistently led the group at both points in time, whereas Bilbao, Lyon, and Belfast trailed behind despite expanding sharply from much lower starting bases.',
      garethNote: 'On a paired comparative bar chart where every bar rises, state the universal upward shift first, then group the front-runners against the chasing pack. Keep every percentage for Body Paragraphs 1 and 2.'
    },

    /* ===================== TYPE 3: PIE COMPARISONS ===================== */
    {
      id: 'P1',
      type: 'pie',
      title: 'Irish Household Energy Expenditure by Use (1995 vs 2025)',
      prompt: 'The pie charts compare the breakdown of household energy spending in Ireland across five categories in 1995 and 2025.',
      sourceNote: 'Units: % of annual household energy bill',
      viz: {
        kind: 'pie_pair',
        leftTitle: '1995',
        rightTitle: '2025',
        categories: [
          { name: 'Space Heating', color: '#0f2557', left: 54, right: 42 },
          { name: 'Water Heating', color: '#0369a1', left: 20, right: 18 },
          { name: 'Appliances & Tech', color: '#047857', left: 10, right: 26 },
          { name: 'Cooking', color: '#b45309', left: 9, right: 10 },
          { name: 'Lighting', color: '#be123c', left: 7, right: 4 }
        ]
      },
      statements: [
        {
          id: 'P1-A',
          isValid: true,
          tag: 'Dominant Share + Major Shift',
          text: 'Overall, space heating remained the single largest expense in both years despite shrinking in share, while spending on appliances and technology grew substantially.',
          diagnosis: 'Band 8.0 pie overview: identifies the persistent dominant slice and the biggest structural expansion.'
        },
        {
          id: 'P1-B',
          isValid: true,
          tag: 'Smallest Slice & Stability',
          text: 'Lighting stayed the smallest component across both snapshots, whereas water heating and cooking saw comparatively modest shifts.',
          diagnosis: 'Band 7.5+ grouping: pairs the stable mid-tier slices and notes the smallest slice cleanly.'
        },
        {
          id: 'P1-C',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Raw-Number Leak',
          text: 'Overall, space heating fell from 54% to 42%, appliances rose from 10% to 26%, water heating moved from 20% to 18%, and lighting fell from 7% to 4%.',
          diagnosis: 'Band 6.0 trap: listing eight percentages in Paragraph 2 leaves nothing fresh for your body paragraphs.'
        },
        {
          id: 'P1-D',
          isValid: false,
          trapType: 'speculation',
          tag: 'Outside Speculation',
          text: 'Overall, heating fell because Irish homeowners installed better attic insulation and switched to LED bulbs after EU regulations.',
          diagnosis: 'Band 6.0 trap: insulation and EU LED rules are plausible real-world ideas, but they do not appear in the data.'
        }
      ],
      modelOverview: 'Overall, space heating continued to absorb the largest proportion of household energy expenditure in both years, even though its share narrowed noticeably. By contrast, appliances and technology recorded the sharpest expansion to become the second largest category, while lighting remained the smallest expense throughout.',
      garethNote: 'For twin pie charts, always scan for three things: what stayed #1, what surged or shrank most, and what stayed smallest.'
    },
    {
      id: 'P2',
      type: 'pie',
      title: 'University Library Budget Allocation: Arts vs Engineering (2025)',
      prompt: 'The charts compare how the Arts Faculty and Engineering Faculty at a UK university divided their annual library budgets in 2025.',
      sourceNote: 'Units: % of faculty library budget',
      viz: {
        kind: 'pie_pair',
        leftTitle: 'Arts Faculty',
        rightTitle: 'Engineering Faculty',
        categories: [
          { name: 'Digital Databases', color: '#0f2557', left: 26, right: 56 },
          { name: 'Print Books & Archives', color: '#b45309', left: 32, right: 11 },
          { name: 'Academic Journals', color: '#0369a1', left: 22, right: 21 },
          { name: 'Study Spaces & Staff', color: '#047857', left: 20, right: 12 }
        ]
      },
      statements: [
        {
          id: 'P2-A',
          isValid: true,
          tag: 'Concentration vs Balance',
          text: 'Overall, the Engineering Faculty concentrated more than half of its funding on digital databases, whereas the Arts Faculty spread its budget far more evenly across all four areas.',
          diagnosis: 'Band 8.0 structural contrast: captures the shape of the two budgets ("concentrated" vs "spread evenly").'
        },
        {
          id: 'P2-B',
          isValid: true,
          tag: 'Opposite Priorities + Shared Mid-Tier',
          text: 'Print books and archives formed the largest priority for Arts but the smallest for Engineering, while both faculties devoted a similar share to academic journals.',
          diagnosis: 'Band 7.5+ move: highlights both the direct reversal and the one category where the two faculties match.'
        },
        {
          id: 'P2-C',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, both faculties allocated the majority of their library budgets to print collections and physical study spaces.',
          diagnosis: 'Band 6.0 trap: Engineering spent over half on digital databases, and even Arts did not put a majority into print alone.'
        },
        {
          id: 'P2-D',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Raw-Number Leak',
          text: 'Overall, Engineering spent 56% on databases, 21% on journals, 12% on spaces, and 11% on print, while Arts spent 32%, 26%, 22%, and 20%.',
          diagnosis: 'Band 6.0 trap: reciting every slice in both pies is pure mechanical listing.'
        }
      ],
      modelOverview: 'Overall, the two faculties followed sharply different spending patterns: Engineering committed the clear majority of its budget to digital databases, whereas Arts distributed its funds much more evenly across all four categories. Print collections were the top priority for Arts yet the smallest outlay for Engineering, while journal spending accounted for a comparable share in both.',
      garethNote: 'Words like "concentrated" versus "distributed evenly" score high in both Task Achievement and Lexical Resource.'
    },

    /* ===================== TYPE 4: MIXED TABLE + CHART ===================== */
    {
      id: 'M1',
      type: 'mixed',
      title: 'High-Speed Rail Networks: Track Length, Passenger Volume & Fare Cost (2024)',
      prompt: 'The bar chart compares high-speed rail track length in four countries, while the table gives annual passenger volume and average fare per 100 km.',
      sourceNote: 'Chart: track length (km) | Table: passengers (m/yr) & fare (EUR/100 km)',
      viz: {
        kind: 'mixed_bar_table',
        barTitle: 'Total High-Speed Track (km)',
        maxVal: 4500,
        bars: [
          { label: 'Spain', value: 4000, color: '#0f2557' },
          { label: 'Japan', value: 3100, color: '#0369a1' },
          { label: 'France', value: 2800, color: '#047857' },
          { label: 'Italy', value: 1100, color: '#b45309' }
        ],
        tableHeaders: ['Country', 'Passengers', 'Avg Fare'],
        tableRows: [
          ['Spain', '46m / yr', 'EUR 14'],
          ['Japan', '365m / yr', 'EUR 22'],
          ['France', '132m / yr', 'EUR 19'],
          ['Italy', '68m / yr', 'EUR 12']
        ]
      },
      statements: [
        {
          id: 'M1-A',
          isValid: true,
          tag: 'Cross-Visual Synthesis',
          text: 'Overall, having the longest rail network did not translate into the highest passenger numbers, as Spain led in track length while Japan carried far more passengers.',
          diagnosis: 'Band 8.0 mixed-data gold: explicitly links the bar chart to the table instead of treating them as separate islands.'
        },
        {
          id: 'M1-B',
          isValid: true,
          tag: 'Inverse Cost Contrast',
          text: 'Italy operated the most compact network yet offered the lowest average fares, whereas Japan combined the heaviest ridership with the highest ticket prices.',
          diagnosis: 'Band 7.5+ synthesis: pairs network scale with fare structure across both visuals.'
        },
        {
          id: 'M1-C',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Raw-Number Leak',
          text: 'Overall, Spain had 4,000 km and 46 million riders at EUR 14, while Japan had 3,100 km and 365 million riders at EUR 22.',
          diagnosis: 'Band 6.0 trap: keep the exact kilometres, millions, and euro figures for Body Paragraphs 1 and 2.'
        },
        {
          id: 'M1-D',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, countries with longer high-speed rail networks consistently charged lower fares and attracted proportionally more passengers.',
          diagnosis: 'Band 6.0 trap: the exact opposite shows up in the table (Spain has the longest track but the fewest passengers).'
        }
      ],
      modelOverview: 'Overall, network length did not directly correspond to passenger demand: although Spain possessed the most extensive high-speed rail system, Japan carried by far the largest number of passengers despite charging the highest average fares. Meanwhile, Italy combined the shortest track network with the most affordable tickets.',
      garethNote: 'In mixed visuals, examiners check whether your overview synthesises BOTH graphics. Never summarise only the chart and ignore the table.'
    },
    {
      id: 'M2',
      type: 'mixed',
      title: 'Global Coffee Production Share & Export Profile by Region (2024)',
      prompt: 'The chart displays each region\'s share of global coffee output, and the table compares export price per kilogram and typical farm size.',
      sourceNote: 'Chart: % of world output | Table: export price & farm type',
      viz: {
        kind: 'mixed_pie_table',
        pieTitle: 'Share of World Output',
        slices: [
          { name: 'South America', value: 48, color: '#0f2557' },
          { name: 'Southeast Asia', value: 26, color: '#0369a1' },
          { name: 'Central America', value: 15, color: '#047857' },
          { name: 'East Africa', value: 11, color: '#b45309' }
        ],
        tableHeaders: ['Region', 'Price / kg', 'Typical Farm'],
        tableRows: [
          ['South America', '$4.10', 'Large estate'],
          ['Southeast Asia', '$2.80', 'Smallholder'],
          ['Central America', '$5.20', 'Mid-sized'],
          ['East Africa', '$6.40', 'Smallholder']
        ]
      },
      statements: [
        {
          id: 'M2-A',
          isValid: true,
          tag: 'Volume vs Value Synthesis',
          text: 'Overall, global coffee output was heavily concentrated in South America and Southeast Asia, yet the smallest producing region commanded the highest export price.',
          diagnosis: 'Band 8.0 cross-visual move: contrasts volume share from the donut with unit value from the table.'
        },
        {
          id: 'M2-B',
          isValid: true,
          tag: 'Scale vs Price Divergence',
          text: 'Export prices bore no simple link to farm size, since smallholder regions occupied both the top and bottom of the price range.',
          diagnosis: 'Band 7.5+ insight: connects the second and third columns of the table into one clean generalisation.'
        },
        {
          id: 'M2-C',
          isValid: false,
          trapType: 'speculation',
          tag: 'Outside Speculation',
          text: 'Overall, East African coffee sold for more because specialty cafes in Europe prefer high-altitude Arabica beans over Robusta.',
          diagnosis: 'Band 6.0 trap: Arabica, Robusta, altitude, and European cafes are outside knowledge not printed in the prompt.'
        },
        {
          id: 'M2-D',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Raw-Number Leak',
          text: 'Overall, South America produced 48% at $4.10 per kg, Southeast Asia made 26% at $2.80, and East Africa produced 11% at $6.40.',
          diagnosis: 'Band 6.0 trap: reciting dollar prices and percentages turns the overview into a raw data table in prose.'
        }
      ],
      modelOverview: 'Overall, South America dominated global coffee volume alongside Southeast Asia, whereas Central America and East Africa accounted for a much smaller combined share. However, higher production did not equate to higher unit value, as East Africa achieved the strongest export price per kilogram while Southeast Asia recorded the lowest.',
      garethNote: 'Whenever a mixed prompt pairs volume with price, check for an inverse relationship. That single contrast is usually the Band 8.0 spine.'
    },

    /* ===================== TYPE 5: BEFORE / AFTER MAPS ===================== */
    {
      id: 'MAP1',
      type: 'map',
      title: 'Harbourside District Redevelopment: 2000 vs 2025',
      prompt: 'The two maps show how the Harbourside district of a coastal town changed between 2000 and 2025.',
      sourceNote: 'Architectural plan: North at top',
      viz: {
        kind: 'map_harbour'
      },
      statements: [
        {
          id: 'MAP1-A',
          isValid: true,
          tag: 'Character Transformation',
          text: 'Overall, the district shifted from a working industrial dockland into a residential and pedestrian-friendly waterfront.',
          diagnosis: 'Band 8.0 map overview: names the overarching change in character before touching any individual building.'
        },
        {
          id: 'MAP1-B',
          isValid: true,
          tag: 'Replaced vs Preserved Features',
          text: 'While the former warehouses and freight rail line were cleared for housing and a promenade, the historic lighthouse and northern parkland remained untouched.',
          diagnosis: 'Band 7.5+ balance: pairs what was demolished/rebuilt with what was preserved.'
        },
        {
          id: 'MAP1-C',
          isValid: false,
          trapType: 'play_by_play',
          tag: 'Building-by-Building Inventory',
          text: 'First on the west side there were three warehouses, next to them was a railway, then a footbridge was built, and finally apartments appeared.',
          diagnosis: 'Band 6.0 trap: walking the reader around the compass one building at a time belongs in the body paragraphs.'
        },
        {
          id: 'MAP1-D',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, all green space and historic coastal landmarks were removed to maximise residential apartment construction.',
          diagnosis: 'Band 6.0 trap: both North Park and the Lighthouse survived unchanged on the 2025 map.'
        }
      ],
      modelOverview: 'Overall, the Harbourside district underwent substantial redevelopment, transitioning from an industrial freight port into a residential and leisure quarter. Most notably, the waterfront warehouses and rail sidings were replaced by apartments, a pedestrian promenade, and a footbridge, whereas the northern park and historic lighthouse were preserved.',
      garethNote: 'Every Band 8.0 map overview answers two questions: (1) What is the overall shift in character? (2) What stayed untouched?'
    },
    {
      id: 'MAP2',
      type: 'map',
      title: 'Westfield University Campus Expansion: 2010 vs 2025',
      prompt: 'The maps illustrate the layout of Westfield University Campus in 2010 and following its 2025 expansion.',
      sourceNote: 'Campus site plan: North at top',
      viz: {
        kind: 'map_campus'
      },
      statements: [
        {
          id: 'MAP2-A',
          isValid: true,
          tag: 'Pedestrianisation & Academic Growth',
          text: 'Overall, the campus became more pedestrianised and academically dense, replacing surface car parking with teaching facilities and public transit access.',
          diagnosis: 'Band 8.0 map overview: captures the overarching shift in land use cleanly.'
        },
        {
          id: 'MAP2-B',
          isValid: true,
          tag: 'Spatial Focus of Change',
          text: 'Redevelopment was concentrated along the western and central zones, leaving the southern sports pitches unchanged.',
          diagnosis: 'Band 7.5+ spatial grouping: tells the reader WHERE the changes happened and where continuity held.'
        },
        {
          id: 'MAP2-C',
          isValid: false,
          trapType: 'speculation',
          tag: 'Outside Speculation',
          text: 'Overall, the university removed car parks to hit net-zero carbon targets and attract higher-paying international science students.',
          diagnosis: 'Band 6.0 trap: net-zero targets and student fees are invented motives not present on the campus plan.'
        },
        {
          id: 'MAP2-D',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, the main library was demolished and relocated to the southern edge of campus beside the sports pitches.',
          diagnosis: 'Band 6.0 trap: the library stayed in the centre and was expanded, not demolished or moved south.'
        }
      ],
      modelOverview: 'Overall, Westfield University Campus expanded its academic and public-transport footprint while reducing car-centred infrastructure. Development focused primarily on the western and central areas, where car parks gave way to a new Science Hub, tram stop, and pedestrian walkway, while the southern sports pitches remained intact.',
      garethNote: 'Spatial grouping ("western and central zones" vs "southern edge") instantly shows the examiner you can synthesise a map.'
    },
    {
      id: 'MAP3',
      type: 'map',
      title: 'Millport Harbourfront Quarter: 1995 vs Present Day',
      prompt: 'The two plans compare the layout of the Millport Harbourfront Quarter in 1995 and at the present day.',
      sourceNote: 'Architectural town plan: North at top',
      viz: {
        kind: 'map_quayfront'
      },
      statements: [
        {
          id: 'MAP3-A',
          isValid: true,
          tag: 'Civic & Leisure Shift',
          text: 'Overall, Millport Harbourfront shifted from a working timber and coal trading quarter into a traffic-free civic, retail, and leisure district.',
          diagnosis: 'Band 8.0 map overview: states the overarching change in character cleanly before touching individual plots.'
        },
        {
          id: 'MAP3-B',
          isValid: true,
          tag: 'Replaced vs Preserved Anchor',
          text: 'Industrial yards, cargo wharves, and open vehicular lanes gave way to public amenities, a marina, and pedestrian routes, while the historic stone church remained untouched.',
          diagnosis: 'Band 7.5+ synthesis: contrasts the broad wave of redevelopment against the single historic landmark preserved intact.'
        },
        {
          id: 'MAP3-C',
          isValid: false,
          trapType: 'play_by_play',
          tag: 'Template Opener & Plot Inventory',
          text: 'In a nutshell, first the timber yard became a library, next the market turned into a food hall, then the road lost cars, and finally a marina appeared.',
          diagnosis: 'Band 6.0 trap: drop "In a nutshell" and avoid touring the map plot by plot in Paragraph 2. Save individual plot conversions for your body paragraphs.'
        },
        {
          id: 'MAP3-D',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, all historic buildings along the eastern side were cleared to widen the central quay road for heavier commercial freight.',
          diagnosis: 'Band 6.0 trap: the stone church stayed intact in the north-east, and the central quay road was pedestrianised rather than widened for traffic.'
        }
      ],
      modelOverview: 'Overall, Millport Harbourfront underwent a clear shift from a working timber and coal trading quarter into a pedestrianised civic and leisure waterfront. Industrial yards, cargo wharves, and through-traffic were replaced by a public library, indoor food hall, marina, and cycle path, while the historic stone church in the north-east remained intact.',
      garethNote: 'Treat a town-plan overview like an architect\'s executive summary: state the big change in purpose first, then balance major replacements against what stayed standing.'
    },

    /* ===================== TYPE 6: PROCESS DIAGRAMS ===================== */
    {
      id: 'PROC1',
      type: 'process',
      title: 'Commercial Glass Bottle Recycling Cycle',
      prompt: 'The diagram illustrates the stages involved in collecting and recycling used glass bottles for commercial reuse.',
      sourceNote: 'Process flow: 6 main stages (closed loop)',
      viz: {
        kind: 'process_glass'
      },
      statements: [
        {
          id: 'PROC1-A',
          isValid: true,
          tag: 'Closed-Loop Structure',
          text: 'Overall, glass recycling is a continuous, closed-loop process made up of six main stages that converts discarded bottles back into retail-ready containers.',
          diagnosis: 'Band 8.0 process overview: names the nature of the cycle (closed-loop), total stage count, and start-to-end transformation.'
        },
        {
          id: 'PROC1-B',
          isValid: true,
          tag: 'Phase Grouping',
          text: 'The sequence moves from collection and sorting through high-temperature melting and moulding before finished bottles re-enter supermarkets.',
          diagnosis: 'Band 7.5+ phase grouping: condenses six steps into two logical phases (preparation vs thermal remaking).'
        },
        {
          id: 'PROC1-C',
          isValid: false,
          trapType: 'play_by_play',
          tag: 'Step-by-Step Narration',
          text: 'First bottles go into bins, second trucks take them away, third they are washed, fourth crushed into cullet, fifth melted at 1,500 degrees, and sixth moulded.',
          diagnosis: 'Band 6.0 trap: listing every single step with furnace temperatures belongs in the body paragraphs, not the overview.'
        },
        {
          id: 'PROC1-D',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, the diagram shows a linear manufacturing path in which recycled glass is turned into building insulation rather than new bottles.',
          diagnosis: 'Band 6.0 trap: the return arrow clearly makes this a closed loop back into retail bottles.'
        }
      ],
      modelOverview: 'Overall, commercial glass recycling is a continuous, six-stage closed-loop process that transforms discarded bottles into new containers ready for retail shelves. It begins with consumer collection and colour sorting, progresses through industrial crushing, melting, and moulding, and concludes with refilled bottles returning to shops.',
      garethNote: 'For any process diagram, state whether it is linear or cyclical, give the main phase arc, and leave temperatures/machinery for the body.'
    },
    {
      id: 'PROC2',
      type: 'process',
      title: 'Production of Instant Freeze-Dried Coffee',
      prompt: 'The diagram shows the linear stages involved in producing instant freeze-dried coffee from harvested beans.',
      sourceNote: 'Process flow: 6 main stages (linear)',
      viz: {
        kind: 'process_coffee'
      },
      statements: [
        {
          id: 'PROC2-A',
          isValid: true,
          tag: 'Linear Arc + Endpoints',
          text: 'Overall, instant coffee production is a linear six-stage process that turns raw harvested beans into packaged dried granules ready for distribution.',
          diagnosis: 'Band 8.0 process overview: states linearity, total stages, initial input, and final commercial output.'
        },
        {
          id: 'PROC2-B',
          isValid: true,
          tag: 'Thermal Phase Grouping',
          text: 'The manufacturing chain combines initial roasting and brewing with sub-zero freezing and vacuum drying before final jarring.',
          diagnosis: 'Band 7.5+ grouping: highlights the two distinct industrial phases (heat extraction followed by cold dehydration).'
        },
        {
          id: 'PROC2-C',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Detail & Temperature Leak',
          text: 'Overall, beans are roasted at 200 degrees, brewed in hot water, frozen to minus 40 degrees, and dried in a vacuum chamber for 12 hours.',
          diagnosis: 'Band 6.0 trap: specific temperatures and durations are body-paragraph details, not overview language.'
        },
        {
          id: 'PROC2-D',
          isValid: false,
          trapType: 'speculation',
          tag: 'Outside Speculation',
          text: 'Overall, freeze-drying is used because consumers prefer instant coffee that tastes fresher than cheaper spray-dried supermarket brands.',
          diagnosis: 'Band 6.0 trap: consumer taste and spray-dried competitors appear nowhere in the diagram.'
        }
      ],
      modelOverview: 'Overall, the manufacture of instant freeze-dried coffee is a linear, six-stage sequence that transforms freshly harvested beans into sealed jars of dry granules. The process shifts from agricultural harvesting and heat-based roasting and brewing to cold-temperature freezing, vacuum dehydration, and retail packaging.',
      garethNote: 'Grouping steps into "heat-based extraction" vs "cold dehydration" gives your overview genuine Band 8.0 lexical control.'
    },
    {
      id: 'PROC3',
      type: 'process',
      title: 'Geothermal Power Station: Electricity Generation Process',
      prompt: 'The diagram illustrates the five main stages by which a geothermal power station generates electricity using underground heat.',
      sourceNote: 'Process flow: 5 stages (subterranean heating + surface generation)',
      viz: {
        kind: 'process_geothermal'
      },
      statements: [
        {
          id: 'PROC3-A',
          isValid: true,
          tag: 'Two-Zone Functional Arc',
          text: 'Overall, geothermal power generation is a five-stage process that channels cold water underground to absorb natural rock heat before converting steam into electricity at the surface.',
          diagnosis: 'Band 8.0 process overview: names the total stage count, the input-to-output arc, and both physical zones without leaking drilling depths.'
        },
        {
          id: 'PROC3-B',
          isValid: true,
          tag: 'Spatial Phase Grouping',
          text: 'The sequence divides clearly into a subterranean heating loop linking two deep wells and an above-ground mechanical stage involving a condenser, turbine, and generator.',
          diagnosis: 'Band 7.5+ grouping: condenses the five technical boxes into two crisp spatial phases (underground heating vs surface generation).'
        },
        {
          id: 'PROC3-C',
          isValid: false,
          trapType: 'raw_numbers',
          tag: 'Template Opener & Raw Depth Leak',
          text: 'In a nutshell, cold water is pumped 4.5 km down 1 injection well, heated across 4.5 km deep rocks, and piped up into 1 condenser and 1 turbine.',
          diagnosis: 'Band 6.0 trap: "In a nutshell" is an exam cliché, and exact drilling depths such as 4.5 km belong in your body paragraphs rather than your overview.'
        },
        {
          id: 'PROC3-D',
          isValid: false,
          trapType: 'factual_misread',
          tag: 'Factual Misread',
          text: 'Overall, the power station burns underground coal seams to boil surface water directly inside the generator without pumping water below ground.',
          diagnosis: 'Band 6.0 trap: no fuel is burned anywhere in the diagram; natural underground hot rock heats the water circulating through deep wells.'
        }
      ],
      modelOverview: 'Overall, electricity generation at a geothermal power station is a five-stage process that harnesses natural subterranean heat to drive surface generating equipment. It divides cleanly into an underground heating loop, where cold water is pumped down through hot rock and returned to the surface, and an above-ground steam, turbine, and generator phase feeding power to the grid.',
      garethNote: 'Whenever a process diagram splits cleanly across two physical zones (underground vs above ground), build your overview around that contrast and leave the 4.5 km depth for Body Paragraph 1.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. Bespoke Inline SVG Generators (Zero External Chart Libraries)
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderLineSvg(viz, title) {
    const W = 680;
    const H = 310;
    const padL = 54;
    const padR = 148;
    const padT = 26;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const n = viz.xLabels.length;

    let grid = '<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="#fdfbf7" />';
    for (let v = 0; v <= viz.yMax; v += viz.yStep) {
      const y = padT + plotH - (v / viz.yMax) * plotH;
      grid += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (padL + plotW) + '" y2="' + y.toFixed(1) + '" stroke="' + (v === 0 ? '#64748b' : '#e2d9cb') + '" stroke-width="' + (v === 0 ? '1.4' : '1') + '" stroke-dasharray="' + (v === 0 ? '0' : '3 3') + '" />';
      grid += '<text x="' + (padL - 10) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#475569">' + v + viz.unit + '</text>';
    }

    let xAxis = '';
    viz.xLabels.forEach(function (lbl, i) {
      const x = padL + (i / (n - 1)) * plotW;
      xAxis += '<line x1="' + x.toFixed(1) + '" y1="' + (padT + plotH) + '" x2="' + x.toFixed(1) + '" y2="' + (padT + plotH + 5) + '" stroke="#94a3b8" stroke-width="1" />';
      xAxis += '<text x="' + x.toFixed(1) + '" y="' + (padT + plotH + 22) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#334155">' + escapeHtml(lbl) + '</text>';
    });

    /* Prevent right-side end label collisions */
    const endLabels = viz.series.map(function (s, idx) {
      const lastVal = s.values[s.values.length - 1];
      const y = padT + plotH - (lastVal / viz.yMax) * plotH;
      return { idx: idx, y: y, name: s.name, color: s.color, val: lastVal };
    }).sort(function (a, b) { return a.y - b.y; });

    for (let i = 1; i < endLabels.length; i++) {
      if (endLabels[i].y - endLabels[i - 1].y < 18) {
        endLabels[i].y = endLabels[i - 1].y + 18;
      }
    }

    let lines = '';
    viz.series.forEach(function (s) {
      const pts = s.values.map(function (val, i) {
        const x = padL + (i / (n - 1)) * plotW;
        const y = padT + plotH - (val / viz.yMax) * plotH;
        return x.toFixed(1) + ',' + y.toFixed(1);
      }).join(' ');
      lines += '<polyline fill="none" stroke="' + s.color + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + pts + '" />';
      s.values.forEach(function (val, i) {
        const x = padL + (i / (n - 1)) * plotW;
        const y = padT + plotH - (val / viz.yMax) * plotH;
        lines += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4" fill="#ffffff" stroke="' + s.color + '" stroke-width="2.4" />';
      });
    });

    let labels = '';
    endLabels.forEach(function (lbl) {
      labels += '<text x="' + (padL + plotW + 10) + '" y="' + (lbl.y + 4).toFixed(1) + '" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" fill="' + lbl.color + '">' + escapeHtml(lbl.name) + ' (' + lbl.val + viz.unit + ')</text>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff" />' +
      grid + xAxis + lines + labels +
      '</svg>';
  }

  function renderBarGroupedSvg(viz, title) {
    const W = 680;
    const H = 310;
    const padL = 50;
    const padR = 24;
    const padT = 44;
    const padB = 56;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    let legend = '';
    viz.series.forEach(function (s, i) {
      const lx = padL + i * 150;
      legend += '<rect x="' + lx + '" y="12" width="13" height="13" rx="3" fill="' + s.color + '" />';
      legend += '<text x="' + (lx + 19) + '" y="23" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#0f172a">' + escapeHtml(s.name) + '</text>';
    });

    let grid = '<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="#fdfbf7" />';
    for (let v = 0; v <= viz.maxVal; v += viz.step) {
      const y = padT + plotH - (v / viz.maxVal) * plotH;
      grid += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (padL + plotW) + '" y2="' + y.toFixed(1) + '" stroke="' + (v === 0 ? '#64748b' : '#e2d9cb') + '" stroke-width="' + (v === 0 ? '1.4' : '1') + '" stroke-dasharray="' + (v === 0 ? '0' : '3 3') + '" />';
      grid += '<text x="' + (padL - 10) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#475569">' + v + viz.unit + '</text>';
    }

    const groupW = plotW / viz.groups.length;
    const barW = Math.min(38, (groupW - 32) / viz.series.length);
    let bars = '';

    viz.groups.forEach(function (gLabel, gi) {
      const gCenter = padL + groupW * (gi + 0.5);
      const totalBarsW = barW * viz.series.length + 8 * (viz.series.length - 1);
      const startX = gCenter - totalBarsW / 2;

      viz.series.forEach(function (s, si) {
        const val = s.values[gi];
        const bh = (val / viz.maxVal) * plotH;
        const bx = startX + si * (barW + 8);
        const by = padT + plotH - bh;
        bars += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + s.color + '" />';
        bars += '<text x="' + (bx + barW / 2).toFixed(1) + '" y="' + (by - 6).toFixed(1) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#0f172a">' + val + viz.unit + '</text>';
      });

      bars += '<text x="' + gCenter.toFixed(1) + '" y="' + (padT + plotH + 24) + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#334155">' + escapeHtml(gLabel) + '</text>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff" />' +
      legend + grid + bars +
      '</svg>';
  }

  function renderBarSingleSvg(viz, title) {
    const W = 680;
    const H = 290;
    const padL = 110;
    const padR = 60;
    const padT = 22;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const rowH = plotH / viz.items.length;

    let grid = '<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="#fdfbf7" />';
    for (let v = 0; v <= viz.maxVal; v += viz.step) {
      const x = padL + (v / viz.maxVal) * plotW;
      grid += '<line x1="' + x.toFixed(1) + '" y1="' + padT + '" x2="' + x.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="' + (v === 0 ? '#64748b' : '#e2d9cb') + '" stroke-width="' + (v === 0 ? '1.4' : '1') + '" stroke-dasharray="' + (v === 0 ? '0' : '3 3') + '" />';
      grid += '<text x="' + x.toFixed(1) + '" y="' + (padT + plotH + 20) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#475569">' + v + viz.unit + '</text>';
    }

    /* Reference 50% line */
    const halfX = padL + (50 / viz.maxVal) * plotW;
    grid += '<line x1="' + halfX.toFixed(1) + '" y1="' + padT + '" x2="' + halfX.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="#0f2557" stroke-width="1.2" stroke-dasharray="4 3" />';

    let bars = '';
    viz.items.forEach(function (item, idx) {
      const cy = padT + rowH * (idx + 0.5);
      const bh = 22;
      const bw = (item.value / viz.maxVal) * plotW;
      bars += '<text x="' + (padL - 12) + '" y="' + (cy + 4).toFixed(1) + '" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">' + escapeHtml(item.label) + '</text>';
      bars += '<rect x="' + padL + '" y="' + (cy - bh / 2).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh + '" rx="4" fill="' + item.color + '" />';
      bars += '<text x="' + (padL + bw + 8).toFixed(1) + '" y="' + (cy + 4).toFixed(1) + '" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#0f172a">' + item.value + viz.unit + '</text>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff" />' +
      grid + bars +
      '</svg>';
  }

  function buildDonutArcs(cx, cy, rOuter, rInner, slices) {
    let angle = -Math.PI / 2;
    let out = '';
    const total = slices.reduce(function (acc, s) { return acc + s.value; }, 0);

    slices.forEach(function (s) {
      const frac = s.value / total;
      const sweep = frac * Math.PI * 2;
      const endAngle = angle + sweep;
      const largeArc = sweep > Math.PI ? 1 : 0;

      const x1 = cx + rOuter * Math.cos(angle);
      const y1 = cy + rOuter * Math.sin(angle);
      const x2 = cx + rOuter * Math.cos(endAngle);
      const y2 = cy + rOuter * Math.sin(endAngle);

      const x3 = cx + rInner * Math.cos(endAngle);
      const y3 = cy + rInner * Math.sin(endAngle);
      const x4 = cx + rInner * Math.cos(angle);
      const y4 = cy + rInner * Math.sin(angle);

      const d = [
        'M', x1.toFixed(2), y1.toFixed(2),
        'A', rOuter, rOuter, 0, largeArc, 1, x2.toFixed(2), y2.toFixed(2),
        'L', x3.toFixed(2), y3.toFixed(2),
        'A', rInner, rInner, 0, largeArc, 0, x4.toFixed(2), y4.toFixed(2),
        'Z'
      ].join(' ');

      out += '<path d="' + d + '" fill="' + s.color + '" stroke="#ffffff" stroke-width="2" />';

      if (s.value >= 9) {
        const mid = angle + sweep / 2;
        const rMid = (rOuter + rInner) / 2;
        const lx = cx + rMid * Math.cos(mid);
        const ly = cy + rMid * Math.sin(mid) + 4;
        out += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#ffffff">' + s.value + '%</text>';
      }

      angle = endAngle;
    });
    return out;
  }

  function renderPiePairSvg(viz, title) {
    const W = 680;
    const H = 300;
    const leftSlices = viz.categories.map(function (c) { return { value: c.left, color: c.color }; });
    const rightSlices = viz.categories.map(function (c) { return { value: c.right, color: c.color }; });

    let legend = '';
    const startY = 74;
    viz.categories.forEach(function (c, idx) {
      const y = startY + idx * 34;
      legend += '<rect x="468" y="' + (y - 11) + '" width="13" height="13" rx="3" fill="' + c.color + '" />';
      legend += '<text x="488" y="' + y + '" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">' + escapeHtml(c.name) + '</text>';
      legend += '<text x="488" y="' + (y + 14) + '" font-family="JetBrains Mono, monospace" font-size="10" fill="#526277">' + c.left + '% vs ' + c.right + '%</text>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff" />' +
      buildDonutArcs(125, 152, 92, 46, leftSlices) +
      '<text x="125" y="156" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-size="15" font-weight="700" fill="#0f2557">' + escapeHtml(viz.leftTitle) + '</text>' +
      buildDonutArcs(345, 152, 92, 46, rightSlices) +
      '<text x="345" y="156" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-size="14" font-weight="700" fill="#0f2557">' + escapeHtml(viz.rightTitle) + '</text>' +
      '<line x1="452" y1="36" x2="452" y2="266" stroke="#e4ddd2" stroke-width="1" />' +
      '<text x="468" y="48" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800" fill="#526277">CATEGORY KEY</text>' +
      legend +
      '</svg>';
  }

  function renderMixedBarTableSvg(viz, title) {
    const W = 680;
    const H = 295;
    let left = '<text x="20" y="28" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0f2557">' + escapeHtml(viz.barTitle.toUpperCase()) + '</text>';

    viz.bars.forEach(function (b, idx) {
      const y = 58 + idx * 54;
      const bw = (b.value / viz.maxVal) * 205;
      left += '<text x="20" y="' + (y + 15) + '" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">' + escapeHtml(b.label) + '</text>';
      left += '<rect x="82" y="' + y + '" width="' + bw.toFixed(1) + '" height="22" rx="4" fill="' + b.color + '" />';
      left += '<text x="' + (88 + bw).toFixed(1) + '" y="' + (y + 15) + '" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#334155">' + b.value.toLocaleString() + '</text>';
    });

    const tx = 365;
    let tbl = '<text x="' + tx + '" y="28" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0f2557">PASSENGERS &amp; FARE TABLE</text>';
    tbl += '<rect x="' + tx + '" y="42" width="295" height="34" rx="6" fill="#0f2557" />';
    const cols = [tx + 12, tx + 112, tx + 214];
    viz.tableHeaders.forEach(function (h, i) {
      tbl += '<text x="' + cols[i] + '" y="63" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff">' + escapeHtml(h) + '</text>';
    });

    viz.tableRows.forEach(function (row, ri) {
      const ry = 82 + ri * 48;
      tbl += '<rect x="' + tx + '" y="' + ry + '" width="295" height="42" rx="5" fill="' + (ri % 2 === 0 ? '#faf7f2' : '#ffffff') + '" stroke="#e4ddd2" />';
      row.forEach(function (cell, ci) {
        tbl += '<text x="' + cols[ci] + '" y="' + (ry + 25) + '" font-family="' + (ci === 0 ? 'Plus Jakarta Sans, sans-serif' : 'JetBrains Mono, monospace') + '" font-size="11.5" font-weight="' + (ci === 0 ? '700' : '600') + '" fill="#0f172a">' + escapeHtml(cell) + '</text>';
      });
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff" />' +
      left +
      '<line x1="348" y1="20" x2="348" y2="275" stroke="#e4ddd2" stroke-width="1" />' +
      tbl +
      '</svg>';
  }

  function renderMixedPieTableSvg(viz, title) {
    const W = 680;
    const H = 295;
    let left = '<text x="20" y="28" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0f2557">' + escapeHtml(viz.pieTitle.toUpperCase()) + '</text>';
    left += buildDonutArcs(132, 152, 86, 42, viz.slices);
    left += '<text x="132" y="156" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0f2557">100%</text>';

    /* Compact color dots below donut */
    viz.slices.forEach(function (s, i) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const lx = 18 + col * 142;
      const ly = 258 + row * 19;
      left += '<rect x="' + lx + '" y="' + (ly - 9) + '" width="10" height="10" rx="2" fill="' + s.color + '" />';
      left += '<text x="' + (lx + 15) + '" y="' + ly + '" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#334155">' + escapeHtml(s.name) + '</text>';
    });

    const tx = 315;
    let tbl = '<text x="' + tx + '" y="28" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0f2557">EXPORT VALUE &amp; FARM PROFILE</text>';
    tbl += '<rect x="' + tx + '" y="42" width="345" height="34" rx="6" fill="#0f2557" />';
    const cols = [tx + 12, tx + 150, tx + 236];
    viz.tableHeaders.forEach(function (h, i) {
      tbl += '<text x="' + cols[i] + '" y="63" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff">' + escapeHtml(h) + '</text>';
    });

    viz.tableRows.forEach(function (row, ri) {
      const ry = 82 + ri * 48;
      tbl += '<rect x="' + tx + '" y="' + ry + '" width="345" height="42" rx="5" fill="' + (ri % 2 === 0 ? '#faf7f2' : '#ffffff') + '" stroke="#e4ddd2" />';
      row.forEach(function (cell, ci) {
        tbl += '<text x="' + cols[ci] + '" y="' + (ry + 25) + '" font-family="' + (ci === 1 ? 'JetBrains Mono, monospace' : 'Plus Jakarta Sans, sans-serif') + '" font-size="11.5" font-weight="' + (ci === 0 ? '700' : '600') + '" fill="#0f172a">' + escapeHtml(cell) + '</text>';
      });
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff" />' +
      left +
      '<line x1="298" y1="20" x2="298" y2="275" stroke="#e4ddd2" stroke-width="1" />' +
      tbl +
      '</svg>';
  }

  function renderMapHarbourSvg(title) {
    return '<svg viewBox="0 0 680 300" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<rect x="0" y="0" width="680" height="300" fill="#ffffff" />' +
      /* Left panel: 2000 */
      '<rect x="14" y="14" width="318" height="272" rx="8" fill="#f8f6f0" stroke="#cabfb0" stroke-width="1.2" />' +
      '<text x="28" y="37" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#0f2557">HARBOURSIDE (2000)</text>' +
      /* Water */
      '<rect x="24" y="205" width="298" height="70" rx="5" fill="#dbeafe" stroke="#93c5fd" />' +
      '<text x="173" y="246" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">HARBOUR WATER</text>' +
      /* North Park */
      '<rect x="28" y="50" width="190" height="46" rx="6" fill="#d1fae5" stroke="#047857" />' +
      '<text x="123" y="77" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#065f46">North Parkland</text>' +
      /* Historic Lighthouse */
      '<circle cx="282" cy="186" r="18" fill="#fef3c7" stroke="#b45309" stroke-width="1.8" />' +
      '<text x="282" y="190" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#92400e">LIGHT</text>' +
      '<text x="282" y="162" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700" fill="#92400e">Lighthouse</text>' +
      /* Warehouses */
      '<rect x="28" y="114" width="64" height="42" rx="4" fill="#cbd5e1" stroke="#475569" />' +
      '<rect x="102" y="114" width="64" height="42" rx="4" fill="#cbd5e1" stroke="#475569" />' +
      '<rect x="176" y="114" width="64" height="42" rx="4" fill="#cbd5e1" stroke="#475569" />' +
      '<text x="134" y="139" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#1e293b">Freight Warehouses</text>' +
      /* Rail Line */
      '<line x1="28" y1="182" x2="246" y2="182" stroke="#9f1239" stroke-width="3" stroke-dasharray="6 4" />' +
      '<text x="134" y="174" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#9f1239">Freight Rail Sidings</text>' +

      /* Right panel: 2025 */
      '<rect x="348" y="14" width="318" height="272" rx="8" fill="#f8f6f0" stroke="#0f2557" stroke-width="1.4" />' +
      '<text x="362" y="37" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#0f2557">HARBOURSIDE (2025)</text>' +
      /* Water */
      '<rect x="358" y="205" width="298" height="70" rx="5" fill="#dbeafe" stroke="#93c5fd" />' +
      '<text x="548" y="246" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">HARBOUR WATER</text>' +
      /* North Park Preserved */
      '<rect x="362" y="50" width="190" height="46" rx="6" fill="#d1fae5" stroke="#047857" />' +
      '<text x="457" y="77" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#065f46">North Parkland (Kept)</text>' +
      /* Historic Lighthouse Preserved */
      '<circle cx="616" cy="186" r="18" fill="#fef3c7" stroke="#b45309" stroke-width="1.8" />' +
      '<text x="616" y="190" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#92400e">LIGHT</text>' +
      '<text x="616" y="162" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700" fill="#92400e">Lighthouse</text>' +
      /* Apartments */
      '<rect x="362" y="110" width="96" height="46" rx="5" fill="#eff6ff" stroke="#0369a1" stroke-width="1.5" />' +
      '<text x="410" y="137" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#075985">Apartments</text>' +
      '<rect x="468" y="110" width="106" height="46" rx="5" fill="#eff6ff" stroke="#0369a1" stroke-width="1.5" />' +
      '<text x="521" y="137" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#075985">Cafes &amp; Flats</text>' +
      /* Promenade */
      '<rect x="362" y="170" width="218" height="24" rx="4" fill="#ecfdf5" stroke="#047857" />' +
      '<text x="471" y="186" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#065f46">Pedestrian Promenade</text>' +
      /* Footbridge */
      '<rect x="412" y="194" width="32" height="81" rx="3" fill="#0f2557" />' +
      '<text x="428" y="240" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#ffffff" transform="rotate(-90 428 240)">FOOTBRIDGE</text>' +
      '</svg>';
  }

  function renderMapCampusSvg(title) {
    return '<svg viewBox="0 0 680 300" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<rect x="0" y="0" width="680" height="300" fill="#ffffff" />' +
      /* Left: 2010 */
      '<rect x="14" y="14" width="318" height="272" rx="8" fill="#f8f6f0" stroke="#cabfb0" stroke-width="1.2" />' +
      '<text x="28" y="37" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#0f2557">WESTFIELD CAMPUS (2010)</text>' +
      '<rect x="28" y="54" width="90" height="122" rx="5" fill="#e2e8f0" stroke="#64748b" />' +
      '<text x="73" y="118" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#334155">West Car Park</text>' +
      '<rect x="136" y="72" width="84" height="78" rx="5" fill="#fef3c7" stroke="#b45309" />' +
      '<text x="178" y="115" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#92400e">Library</text>' +
      '<rect x="236" y="64" width="80" height="94" rx="5" fill="#eff6ff" stroke="#0369a1" />' +
      '<text x="276" y="115" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#075985">Arts Hall</text>' +
      '<rect x="28" y="200" width="288" height="72" rx="6" fill="#d1fae5" stroke="#047857" />' +
      '<text x="172" y="240" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#065f46">Southern Sports Pitches</text>' +

      /* Right: 2025 */
      '<rect x="348" y="14" width="318" height="272" rx="8" fill="#f8f6f0" stroke="#0f2557" stroke-width="1.4" />' +
      '<text x="362" y="37" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#0f2557">WESTFIELD CAMPUS (2025)</text>' +
      '<rect x="362" y="54" width="90" height="78" rx="5" fill="#eff6ff" stroke="#0f2557" stroke-width="1.5" />' +
      '<text x="407" y="96" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800" fill="#0f2557">Science Hub</text>' +
      '<rect x="362" y="140" width="90" height="36" rx="5" fill="#fff1f2" stroke="#be123c" />' +
      '<text x="407" y="162" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="800" fill="#9f1239">Tram Stop</text>' +
      '<rect x="466" y="58" width="96" height="96" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.6" />' +
      '<text x="514" y="102" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800" fill="#92400e">Expanded</text>' +
      '<text x="514" y="118" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800" fill="#92400e">Library</text>' +
      '<rect x="576" y="64" width="76" height="94" rx="5" fill="#eff6ff" stroke="#0369a1" />' +
      '<text x="614" y="115" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#075985">Arts Hall</text>' +
      '<rect x="362" y="182" width="290" height="12" rx="4" fill="#047857" />' +
      '<text x="507" y="191" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#ffffff">NEW PEDESTRIAN SPINE</text>' +
      '<rect x="362" y="200" width="290" height="72" rx="6" fill="#d1fae5" stroke="#047857" />' +
      '<text x="507" y="240" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#065f46">Southern Sports Pitches (Kept)</text>' +
      '</svg>';
  }

  function renderProcessGlassSvg(title) {
    const steps = [
      { n: '1', x: 28, y: 42, title: 'Collection', sub: 'Household bins', fill: '#eff6ff', stroke: '#0369a1' },
      { n: '2', x: 244, y: 42, title: 'Sort & Wash', sub: 'Clear, green, brown', fill: '#eff6ff', stroke: '#0369a1' },
      { n: '3', x: 460, y: 42, title: 'Crush to Cullet', sub: 'Mechanical shredder', fill: '#fffbeb', stroke: '#b45309' },
      { n: '4', x: 460, y: 176, title: 'Furnace Melt', sub: '1,500 C molten glass', fill: '#fff1f2', stroke: '#be123c' },
      { n: '5', x: 244, y: 176, title: 'Mould & Cool', sub: 'New bottle shapes', fill: '#fff1f2', stroke: '#be123c' },
      { n: '6', x: 28, y: 176, title: 'Refill & Retail', sub: 'Back to shops', fill: '#ecfdf5', stroke: '#047857' }
    ];

    let boxes = '';
    steps.forEach(function (st) {
      boxes += '<rect x="' + st.x + '" y="' + st.y + '" width="190" height="72" rx="10" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="1.6" />';
      boxes += '<circle cx="' + (st.x + 22) + '" cy="' + (st.y + 24) + '" r="12" fill="' + st.stroke + '" />';
      boxes += '<text x="' + (st.x + 22) + '" y="' + (st.y + 28) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#ffffff">' + st.n + '</text>';
      boxes += '<text x="' + (st.x + 42) + '" y="' + (st.y + 28) + '" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#0f172a">' + st.title + '</text>';
      boxes += '<text x="' + (st.x + 42) + '" y="' + (st.y + 50) + '" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#475569">' + st.sub + '</text>';
    });

    const arrows =
      '<path d="M218 78 L240 78" stroke="#0f2557" stroke-width="2.4" marker-end="url(#snArr)" />' +
      '<path d="M434 78 L456 78" stroke="#0f2557" stroke-width="2.4" marker-end="url(#snArr)" />' +
      '<path d="M555 114 L555 170" stroke="#0f2557" stroke-width="2.4" marker-end="url(#snArr)" />' +
      '<path d="M460 212 L438 212" stroke="#0f2557" stroke-width="2.4" marker-end="url(#snArr)" />' +
      '<path d="M244 212 L222 212" stroke="#0f2557" stroke-width="2.4" marker-end="url(#snArr)" />' +
      '<path d="M123 176 L123 120" stroke="#047857" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#snArrGreen)" />' +
      '<text x="135" y="152" font-family="JetBrains Mono, monospace" font-size="10" font-weight="800" fill="#047857">CLOSED LOOP</text>';

    return '<svg viewBox="0 0 680 280" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<defs>' +
        '<marker id="snArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#0f2557" /></marker>' +
        '<marker id="snArrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#047857" /></marker>' +
      '</defs>' +
      '<rect x="0" y="0" width="680" height="280" fill="#ffffff" />' +
      boxes + arrows +
      '</svg>';
  }

  function renderProcessCoffeeSvg(title) {
    const steps = [
      { n: '1', x: 28, y: 42, title: 'Harvest Beans', sub: 'Pick & dry cherries', fill: '#ecfdf5', stroke: '#047857' },
      { n: '2', x: 244, y: 42, title: 'Roast & Grind', sub: '200 C drum roaster', fill: '#fffbeb', stroke: '#b45309' },
      { n: '3', x: 460, y: 42, title: 'Hot Brewing', sub: 'Concentrated extract', fill: '#fffbeb', stroke: '#b45309' },
      { n: '4', x: 28, y: 174, title: 'Deep Freeze', sub: 'Solid slabs at -40 C', fill: '#eff6ff', stroke: '#0369a1' },
      { n: '5', x: 244, y: 174, title: 'Vacuum Dry', sub: 'Ice sublimates (12h)', fill: '#eff6ff', stroke: '#0369a1' },
      { n: '6', x: 460, y: 174, title: 'Seal & Ship', sub: 'Retail jars packed', fill: '#eef4fa', stroke: '#0f2557' }
    ];

    let boxes = '';
    steps.forEach(function (st) {
      boxes += '<rect x="' + st.x + '" y="' + st.y + '" width="190" height="72" rx="10" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="1.6" />';
      boxes += '<circle cx="' + (st.x + 22) + '" cy="' + (st.y + 24) + '" r="12" fill="' + st.stroke + '" />';
      boxes += '<text x="' + (st.x + 22) + '" y="' + (st.y + 28) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#ffffff">' + st.n + '</text>';
      boxes += '<text x="' + (st.x + 42) + '" y="' + (st.y + 28) + '" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#0f172a">' + st.title + '</text>';
      boxes += '<text x="' + (st.x + 42) + '" y="' + (st.y + 50) + '" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#475569">' + st.sub + '</text>';
    });

    const arrows =
      '<path d="M218 78 L240 78" stroke="#0f2557" stroke-width="2.4" marker-end="url(#snArr2)" />' +
      '<path d="M434 78 L456 78" stroke="#0f2557" stroke-width="2.4" marker-end="url(#snArr2)" />' +
      '<path d="M555 114 L555 142 L123 142 L123 168" fill="none" stroke="#0f2557" stroke-width="2.2" marker-end="url(#snArr2)" />' +
      '<path d="M218 210 L240 210" stroke="#0f2557" stroke-width="2.4" marker-end="url(#snArr2)" />' +
      '<path d="M434 210 L456 210" stroke="#0f2557" stroke-width="2.4" marker-end="url(#snArr2)" />' +
      '<text x="340" y="136" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#526277">LINEAR FLOW: HEAT EXTRACTION TO COLD DEHYDRATION</text>';

    return '<svg viewBox="0 0 680 278" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<defs>' +
        '<marker id="snArr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#0f2557" /></marker>' +
      '</defs>' +
      '<rect x="0" y="0" width="680" height="278" fill="#ffffff" />' +
      boxes + arrows +
      '</svg>';
  }

  function renderMapQuayfrontSvg(title) {
    return '<svg viewBox="0 0 680 300" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<rect x="0" y="0" width="680" height="300" fill="#ffffff" />' +
      /* Left panel: 1995 */
      '<rect x="14" y="14" width="318" height="272" rx="8" fill="#f8f6f0" stroke="#cabfb0" stroke-width="1.2" />' +
      '<text x="26" y="36" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#0f2557">MILLPORT QUAYFRONT (1995)</text>' +
      '<circle cx="312" cy="31" r="10" fill="#ffffff" stroke="#64748b" stroke-width="1.2" />' +
      '<text x="312" y="35" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#0f2557">N</text>' +
      /* NW Timber Yard */
      '<rect x="26" y="48" width="94" height="58" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.2" />' +
      '<text x="73" y="81" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#1e293b">Timber Yard</text>' +
      /* North-Centre Open Market Square */
      '<rect x="128" y="48" width="102" height="58" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-dasharray="4 3" />' +
      '<text x="179" y="74" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#334155">Open Market</text>' +
      '<text x="179" y="89" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#334155">Square</text>' +
      /* NE Stone Church */
      '<rect x="238" y="48" width="82" height="58" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6" />' +
      '<text x="279" y="73" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="#92400e">Stone</text>' +
      '<text x="279" y="88" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="#92400e">Church</text>' +
      /* Central Two-Way Quay Road */
      '<rect x="26" y="116" width="294" height="26" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2" />' +
      '<line x1="34" y1="129" x2="64" y2="129" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3" />' +
      '<line x1="282" y1="129" x2="312" y2="129" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3" />' +
      '<text x="173" y="133" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#334155">TWO-WAY QUAY ROAD (TRAFFIC)</text>' +
      /* SW Coal Wharf & Slipway */
      '<rect x="26" y="152" width="188" height="50" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.2" />' +
      '<text x="120" y="181" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#1e293b">Coal Wharf &amp; Slipway</text>' +
      /* SE Cottages */
      '<rect x="224" y="152" width="96" height="50" rx="4" fill="#f1f5f9" stroke="#64748b" />' +
      '<text x="272" y="181" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#334155">Cottages</text>' +
      /* Estuary Water */
      '<rect x="26" y="212" width="294" height="62" rx="5" fill="#dbeafe" stroke="#93c5fd" />' +
      '<text x="173" y="247" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">MILLPORT ESTUARY</text>' +

      /* Right panel: Present Day */
      '<rect x="348" y="14" width="318" height="272" rx="8" fill="#f8f6f0" stroke="#0f2557" stroke-width="1.4" />' +
      '<text x="360" y="36" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0f2557">MILLPORT QUAYFRONT (PRESENT)</text>' +
      '<circle cx="646" cy="31" r="10" fill="#ffffff" stroke="#0f2557" stroke-width="1.2" />' +
      '<text x="646" y="35" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#0f2557">N</text>' +
      /* NW Public Library & Plaza */
      '<rect x="360" y="48" width="94" height="58" rx="5" fill="#eff6ff" stroke="#0f2557" stroke-width="1.5" />' +
      '<text x="407" y="74" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="#0f2557">Public Library</text>' +
      '<text x="407" y="89" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">&amp; Plaza</text>' +
      /* North-Centre Indoor Food Hall */
      '<rect x="462" y="48" width="102" height="58" rx="5" fill="#eff6ff" stroke="#0369a1" stroke-width="1.5" />' +
      '<text x="513" y="74" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="#075985">Indoor Food</text>' +
      '<text x="513" y="89" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="#075985">Hall</text>' +
      /* NE Stone Church Preserved */
      '<rect x="572" y="48" width="82" height="58" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6" />' +
      '<text x="613" y="73" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="#92400e">Stone Church</text>' +
      '<text x="613" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#92400e">(Kept)</text>' +
      /* Pedestrianised Quay Walk */
      '<rect x="360" y="116" width="294" height="26" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="1.4" />' +
      '<text x="507" y="133" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#065f46">PEDESTRIANISED QUAY WALK (CAR-FREE)</text>' +
      /* SW Riverside Cycle Path & Promenade */
      '<rect x="360" y="152" width="188" height="24" rx="4" fill="#ecfdf5" stroke="#047857" />' +
      '<text x="454" y="168" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#065f46">Riverside Cycle Path</text>' +
      '<rect x="360" y="180" width="188" height="22" rx="4" fill="#e0f2fe" stroke="#0369a1" />' +
      '<text x="454" y="195" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#075985">Waterfront Promenade</text>' +
      /* SE Boutique Shops */
      '<rect x="558" y="152" width="96" height="50" rx="5" fill="#fff7ed" stroke="#b45309" stroke-width="1.4" />' +
      '<text x="606" y="174" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="#9a3412">Boutique</text>' +
      '<text x="606" y="189" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="#9a3412">Shops</text>' +
      /* Estuary Water + Marina Berths */
      '<rect x="360" y="212" width="294" height="62" rx="5" fill="#dbeafe" stroke="#93c5fd" />' +
      '<rect x="382" y="212" width="142" height="6" fill="#0f2557" />' +
      '<rect x="394" y="218" width="6" height="22" fill="#0f2557" />' +
      '<rect x="448" y="218" width="6" height="22" fill="#0f2557" />' +
      '<rect x="502" y="218" width="6" height="22" fill="#0f2557" />' +
      '<text x="452" y="258" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="800" fill="#0f2557">MARINA BERTHS</text>' +
      '<text x="598" y="247" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">ESTUARY</text>' +
      '</svg>';
  }

  function renderProcessGeothermalSvg(title) {
    const steps = [
      { n: '1', x: 22, y: 40, w: 178, h: 72, title: 'Cold Water', sub: 'Pumped into ground', fill: '#eff6ff', stroke: '#0369a1' },
      { n: '2', x: 72, y: 192, w: 230, h: 74, title: 'Geothermal Zone', sub: 'Hot fractured rock (4.5 km)', fill: '#fff1f2', stroke: '#be123c' },
      { n: '3', x: 342, y: 192, w: 230, h: 74, title: 'Production Well', sub: 'Superheated water rises', fill: '#fffbeb', stroke: '#b45309' },
      { n: '4', x: 246, y: 40, w: 188, h: 72, title: 'Condenser', sub: 'Converts hot water to steam', fill: '#fffbeb', stroke: '#b45309' },
      { n: '5', x: 474, y: 40, w: 184, h: 72, title: 'Turbine & Grid', sub: 'Generator powers grid', fill: '#ecfdf5', stroke: '#047857' }
    ];

    let boxes = '';
    steps.forEach(function (st) {
      boxes += '<rect x="' + st.x + '" y="' + st.y + '" width="' + st.w + '" height="' + st.h + '" rx="10" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="1.6" />';
      boxes += '<circle cx="' + (st.x + 22) + '" cy="' + (st.y + 24) + '" r="12" fill="' + st.stroke + '" />';
      boxes += '<text x="' + (st.x + 22) + '" y="' + (st.y + 28) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#ffffff">' + st.n + '</text>';
      boxes += '<text x="' + (st.x + 42) + '" y="' + (st.y + 28) + '" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">' + st.title + '</text>';
      boxes += '<text x="' + (st.x + 42) + '" y="' + (st.y + 50) + '" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#475569">' + st.sub + '</text>';
    });

    const arrows =
      '<path d="M111 112 L111 186" stroke="#0369a1" stroke-width="2.6" marker-end="url(#snGeoBlue)" />' +
      '<text x="122" y="138" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#0369a1">INJECTION WELL</text>' +
      '<path d="M302 229 L336 229" stroke="#be123c" stroke-width="2.6" marker-end="url(#snGeoRed)" />' +
      '<path d="M380 192 L380 118" stroke="#be123c" stroke-width="2.6" marker-end="url(#snGeoRed)" />' +
      '<text x="392" y="138" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#be123c">HOT WATER UP</text>' +
      '<path d="M434 76 L468 76" stroke="#0f2557" stroke-width="2.6" marker-end="url(#snGeoNavy)" />' +
      '<text x="451" y="66" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#0f2557">STEAM</text>';

    return '<svg viewBox="0 0 680 296" role="img" aria-label="' + escapeHtml(title) + '">' +
      '<defs>' +
        '<marker id="snGeoBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#0369a1" /></marker>' +
        '<marker id="snGeoRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#be123c" /></marker>' +
        '<marker id="snGeoNavy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#0f2557" /></marker>' +
      '</defs>' +
      '<rect x="0" y="0" width="680" height="296" fill="#ffffff" />' +
      '<text x="22" y="25" font-family="JetBrains Mono, monospace" font-size="10" font-weight="800" fill="#0f2557">SURFACE POWER PLANT</text>' +
      '<text x="656" y="142" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#9a520d">GROUND SURFACE</text>' +
      '<rect x="14" y="150" width="652" height="134" rx="8" fill="#fdf6ec" stroke="#e4d6c2" />' +
      '<line x1="14" y1="150" x2="666" y2="150" stroke="#9a520d" stroke-width="2" stroke-dasharray="7 4" />' +
      '<text x="656" y="171" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#9a3412">SUBTERRANEAN ZONE (4.5 KM DEEP)</text>' +
      boxes + arrows +
      '</svg>';
  }

  function renderChartSvg(chart) {
    const v = chart.viz;
    if (v.kind === 'line') return renderLineSvg(v, chart.title);
    if (v.kind === 'bar_grouped') return renderBarGroupedSvg(v, chart.title);
    if (v.kind === 'bar_single') return renderBarSingleSvg(v, chart.title);
    if (v.kind === 'pie_pair') return renderPiePairSvg(v, chart.title);
    if (v.kind === 'mixed_bar_table') return renderMixedBarTableSvg(v, chart.title);
    if (v.kind === 'mixed_pie_table') return renderMixedPieTableSvg(v, chart.title);
    if (v.kind === 'map_harbour') return renderMapHarbourSvg(chart.title);
    if (v.kind === 'map_campus') return renderMapCampusSvg(chart.title);
    if (v.kind === 'map_quayfront') return renderMapQuayfrontSvg(chart.title);
    if (v.kind === 'process_glass') return renderProcessGlassSvg(chart.title);
    if (v.kind === 'process_coffee') return renderProcessCoffeeSvg(chart.title);
    if (v.kind === 'process_geothermal') return renderProcessGeothermalSvg(chart.title);
    return '';
  }

  /* ------------------------------------------------------------------------
     3. Deterministic Date Seeding & Shuffling
     ------------------------------------------------------------------------ */
  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function hashString(str) {
    let h = 2166136261 >>> 0;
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

  function shuffleWithRng(arr, rng) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function buildDailySprintDeck(dateKey) {
    const rng = mulberry32(hashString('task1-sniper-' + dateKey));
    const types = shuffleWithRng(['line', 'bar', 'pie', 'mixed', 'map', 'process'], rng).slice(0, 4);
    return types.map(function (t) {
      const pool = CHARTS.filter(function (c) { return c.type === t; });
      const chosen = pool[Math.floor(rng() * pool.length)];
      return {
        chart: chosen,
        statements: shuffleWithRng(chosen.statements, rng)
      };
    });
  }

  function buildClinicDeck(filterType) {
    const filtered = filterType === 'all'
      ? CHARTS.slice()
      : CHARTS.filter(function (c) { return c.type === filterType; });
    const rng = mulberry32(hashString('clinic-' + filterType + '-' + Date.now()));
    return filtered.map(function (c) {
      return {
        chart: c,
        statements: shuffleWithRng(c.statements, rng)
      };
    });
  }

  /* ------------------------------------------------------------------------
     4. Subtle Muteable Web Audio Micro-Clicks
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let isMuted = false;

  try {
    isMuted = localStorage.getItem(SFX_STORAGE_KEY) === '1';
  } catch (_) {
    isMuted = false;
  }

  function getAudioCtx() {
    if (isMuted) return null;
    if (!audioCtx && typeof window !== 'undefined') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, gainVal) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(gainVal || 0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (_) {}
  }

  function playLockClick() {
    playTone(540, 0.045, 'triangle', 0.045);
    setTimeout(function () { playTone(720, 0.04, 'sine', 0.032); }, 25);
  }

  function playStrikeSlash() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const bufLen = Math.max(1, Math.floor(ctx.sampleRate * 0.045));
      const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufLen; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1850, now);
      filter.Q.setValueAtTime(1.6, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } catch (_) {}
  }

  function playSubmitChime(perfect) {
    if (perfect) {
      playTone(523.25, 0.11, 'sine', 0.055);
      setTimeout(function () { playTone(659.25, 0.12, 'sine', 0.055); }, 75);
      setTimeout(function () { playTone(783.99, 0.16, 'sine', 0.05); }, 145);
    } else {
      playTone(310, 0.1, 'triangle', 0.045);
      setTimeout(function () { playTone(245, 0.12, 'triangle', 0.04); }, 85);
    }
  }

  /* ------------------------------------------------------------------------
     5. Application State
     ------------------------------------------------------------------------ */
  const state = {
    mode: 'sprint', /* 'sprint' | 'clinic' | 'missed' */
    returnMode: 'sprint',
    clinicFilter: 'all',
    todayKey: getTodayKey(),
    deck: [],
    currentIndex: 0,
    picks: {}, /* statementId -> 'accept' | 'reject' */
    isGraded: false,
    results: [],
    perfectStreak: 0,
    bestStreak: 0,
    lastMissedChartIds: [],
    timerEnabled: true,
    timerRunning: false,
    timerPaused: false,
    timeExpired: false,
    secondsLeft: SPRINT_SECONDS,
    timerHandle: null
  };

  function getEl(id) {
    return document.getElementById(id);
  }

  function announce(msg) {
    const live = getEl('sn-live-region');
    if (live) live.textContent = msg;
  }

  function formatTime(secs) {
    const s = Math.max(0, Math.floor(secs));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return m + ':' + String(rem).padStart(2, '0');
  }

  function trackSafe(name, payload) {
    try {
      if (typeof window.gmTrack === 'function') {
        window.gmTrack(name, payload || {});
      }
    } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     6. Timer Controls
     ------------------------------------------------------------------------ */
  function stopTimer() {
    if (state.timerHandle) {
      clearInterval(state.timerHandle);
      state.timerHandle = null;
    }
    state.timerRunning = false;
  }

  function startTimerIfNeeded() {
    if (!state.timerEnabled || state.timerRunning || state.timeExpired || state.timerPaused) return;
    state.timerRunning = true;
    state.timerHandle = setInterval(function () {
      if (state.secondsLeft > 0) {
        state.secondsLeft -= 1;
        renderTimerUi();
      }
      if (state.secondsLeft <= 0) {
        stopTimer();
        state.timeExpired = true;
        renderTimerUi();
        announce('60-second clock finished. You can still finish grading this chart or inspect your verdict.');
      }
    }, 1000);
    renderTimerUi();
  }

  function togglePauseTimer() {
    if (!state.timerEnabled || state.timeExpired) return;
    if (!state.timerRunning && !state.timerPaused) {
      startTimerIfNeeded();
      return;
    }
    if (state.timerRunning) {
      stopTimer();
      state.timerPaused = true;
    } else {
      state.timerPaused = false;
      startTimerIfNeeded();
    }
    renderTimerUi();
  }

  function renderTimerUi() {
    const pill = getEl('sn-timer-pill');
    const display = getEl('sn-timer-display');
    const pauseBtn = getEl('sn-pause-btn');
    const toggleBtn = getEl('sn-clock-toggle-btn');

    if (toggleBtn) {
      toggleBtn.hidden = state.mode === 'sprint';
      toggleBtn.setAttribute('aria-pressed', state.timerEnabled ? 'true' : 'false');
      toggleBtn.textContent = state.timerEnabled ? '60s Clock: On' : '60s Clock: Off';
    }

    if (pill && display) {
      pill.classList.remove('is-warning', 'is-danger', 'is-untimed');
      if (!state.timerEnabled) {
        pill.classList.add('is-untimed');
        display.textContent = 'Untimed';
      } else {
        display.textContent = formatTime(state.secondsLeft);
        if (state.secondsLeft <= 10) {
          pill.classList.add('is-danger');
        } else if (state.secondsLeft <= 20) {
          pill.classList.add('is-warning');
        }
      }
    }

    if (pauseBtn) {
      pauseBtn.hidden = !state.timerEnabled;
      if (state.timeExpired) {
        pauseBtn.textContent = 'Time Up';
        pauseBtn.disabled = true;
      } else {
        pauseBtn.disabled = false;
        if (state.timerRunning) {
          pauseBtn.textContent = 'Pause Clock';
        } else if (state.timerPaused) {
          pauseBtn.textContent = 'Resume Clock';
        } else {
          pauseBtn.textContent = 'Start 60s Clock';
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     7. Daily Completion Stamp, Personal Best & Study Notes Export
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
    const size = perRow || 8;
    const rows = [];
    for (let i = 0; i < squares.length; i += size) {
      rows.push(squares.slice(i, i + size).join(''));
    }
    return rows.join('\n');
  }

  function buildShareResultText() {
    const graded = state.results.filter(Boolean);
    const totalDecisions = graded.length * 4;
    const totalCorrect = graded.reduce(function (acc, r) { return acc + r.correctCount; }, 0);
    const pct = totalDecisions > 0 ? Math.round((totalCorrect / totalDecisions) * 100) : 0;
    const totalTraps = graded.reduce(function (acc, r) { return acc + r.trapsDodged.length + r.trapsMissed.length; }, 0);
    const totalDodged = graded.reduce(function (acc, r) { return acc + r.trapsDodged.length; }, 0);
    const trapDodgePct = totalTraps > 0 ? Math.round((totalDodged / totalTraps) * 100) : 100;
    const timeDisplay = state.timerEnabled ? formatTime(state.secondsLeft) : 'Untimed';
    const squares = graded.map(function (r) {
      if (r.correctCount === 4) return '\uD83D\uDFE9';
      if (r.correctCount >= 2) return '\uD83D\uDFE8';
      return '\uD83D\uDFE5';
    });

    const modeLabel = state.mode === 'sprint'
      ? 'Daily 60-Second Sprint'
      : (state.mode === 'missed'
          ? 'Retry Missed Charts'
          : 'All 6 Types Clinic: ' + (TYPE_META[state.clinicFilter] ? TYPE_META[state.clinicFilter].label : 'Custom'));

    const lines = [
      'Task 1 Overview Sniper | ' + modeLabel + ' (' + state.todayKey + ')',
      chunkEmojiGrid(squares, 8),
      'Score: ' + totalCorrect + '/' + totalDecisions + ' (' + pct + '%) | Trap Dodge: ' + trapDodgePct + '% | Best Streak: ' + state.bestStreak + ' | Clock: ' + timeDisplay,
      'https://garethenglish.com/task1-overview-sniper.html'
    ];
    return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
  }

  const shareTimers = new WeakMap();
  async function copyShareResult(buttonEl, statusEl) {
    if (state.results.filter(Boolean).length === 0) return;
    const text = buildShareResultText();
    if (buttonEl) buttonEl.dataset.lastShareText = text;

    let ok = false;
    try {
      if (window.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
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
      clearTimeout(shareTimers.get(buttonEl));
      buttonEl.classList.toggle('is-copied', ok);
    }
    if (statusEl) {
      statusEl.classList.toggle('is-error', !ok);
      statusEl.textContent = ok ? 'Result copied!' : 'Copy blocked by browser.';
    }
    if (ok) {
      playLockClick();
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

  function recordPersonalBest(totalCorrect, totalDecisions, pct, bestStreak) {
    const prev = loadPersonalBest();
    const isMasteredNow = pct >= 85;
    let isNewBest = false;

    if (!prev) {
      isNewBest = totalCorrect > 0;
    } else if (
      pct > (prev.bestAccuracy || 0) ||
      (pct === (prev.bestAccuracy || 0) && totalCorrect > (prev.bestScore || 0)) ||
      bestStreak > (prev.bestStreak || 0)
    ) {
      isNewBest = totalCorrect > 0;
    }

    const beatScore = !prev || pct > (prev.bestAccuracy || 0) || (pct === (prev.bestAccuracy || 0) && totalCorrect >= (prev.bestScore || 0));
    const nextRec = {
      bestScore: beatScore ? totalCorrect : (prev ? prev.bestScore : totalCorrect),
      bestMax: beatScore ? totalDecisions : (prev ? prev.bestMax : totalDecisions),
      bestAccuracy: Math.max(pct, prev ? (prev.bestAccuracy || 0) : 0),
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
    const pill = getEl('sn-best-pill');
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
    const field = document.createElement('textarea');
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

  function buildStudyNotesText() {
    const graded = state.results.filter(Boolean);
    const totalDecisions = graded.length * 4;
    const totalCorrect = graded.reduce(function (acc, r) { return acc + r.correctCount; }, 0);
    const pct = totalDecisions > 0 ? Math.round((totalCorrect / totalDecisions) * 100) : 0;
    const totalTraps = graded.reduce(function (acc, r) { return acc + r.trapsDodged.length + r.trapsMissed.length; }, 0);
    const totalDodged = graded.reduce(function (acc, r) { return acc + r.trapsDodged.length; }, 0);
    const trapDodgePct = totalTraps > 0 ? Math.round((totalDodged / totalTraps) * 100) : 100;
    const rec = loadPersonalBest();

    const editionLabel = state.mode === 'sprint'
      ? 'Daily 60-Second Sprint (' + state.todayKey + ')'
      : (state.mode === 'missed'
          ? 'Retry Missed Charts (' + graded.length + ' visuals)'
          : 'All 6 Types Clinic (' + (TYPE_META[state.clinicFilter] ? TYPE_META[state.clinicFilter].label : 'Custom') + ')');

    const missed = graded.filter(function (r) { return r.correctCount < 4; });
    const lines = [
      'GARETHENGLISH.COM | TASK 1 OVERVIEW SNIPER: STUDY NOTES',
      'Date: ' + state.todayKey + ' | Mode: ' + editionLabel,
      'Session Score: ' + totalCorrect + ' / ' + totalDecisions + ' (' + pct + '%) | Trap Dodge Rate: ' + trapDodgePct + '% | Best 4/4 Streak: ' + state.bestStreak,
      rec
        ? 'Personal Best: ' + rec.bestAccuracy + '% (' + rec.bestScore + '/' + rec.bestMax + ') | Best Streak: ' + (rec.bestStreak || 0) + (rec.mastered ? ' | Press Standard Mastered' : '')
        : 'Personal Best: First recorded session',
      ''
    ];

    lines.push('MISSED / TRICKY VISUALS TO REVIEW (' + missed.length + '):');
    if (missed.length === 0) {
      lines.push('None. Clean 4/4 overview sweep on every graded visual.');
    } else {
      missed.forEach(function (r, idx) {
        const typeShort = TYPE_META[r.type] ? TYPE_META[r.type].short : r.type;
        const chartObj = CHARTS.find(function (c) { return c.id === r.chartId; });
        const trapList = r.trapsMissed.map(function (t) { return TRAP_LABELS[t] || t; });
        lines.push((idx + 1) + '. Plate ' + r.chartId + ' [' + typeShort + '] ' + r.title + ' (' + r.correctCount + '/4)');
        if (trapList.length) lines.push('   Traps Missed: ' + trapList.join(', '));
        lines.push('   Band 8.0 Model Overview: ' + r.modelOverview);
        if (chartObj && chartObj.garethNote) lines.push('   Belfast-Desk Note: ' + chartObj.garethNote);
      });
    }

    lines.push('');
    lines.push('BAND 8.0 ZERO-NUMBER MODEL OVERVIEWS (' + graded.length + '):');
    graded.forEach(function (r, idx) {
      const typeShort = TYPE_META[r.type] ? TYPE_META[r.type].short : r.type;
      lines.push((idx + 1) + '. [' + typeShort + ' | Plate ' + r.chartId + '] ' + r.title);
      lines.push('   Model: ' + r.modelOverview);
    });

    lines.push('');
    lines.push('Practice desk: https://garethenglish.com/task1-overview-sniper.html');
    return lines.join('\n').split(String.fromCharCode(8212)).join(' - ');
  }

  function updateMidNotesBar() {
    const bar = getEl('sn-mid-notes-bar');
    const lbl = getEl('sn-mid-notes-label');
    const pre = getEl('sn-study-notes-pre');
    const count = state.results.filter(Boolean).length;
    if (bar) bar.hidden = count === 0;
    if (lbl) lbl.textContent = 'Study notes ready (' + count + (count === 1 ? ' visual graded)' : ' visuals graded)');
    if (pre && count > 0) pre.textContent = buildStudyNotesText();
  }

  const notesTimers = new WeakMap();
  async function copyStudyNotes(buttonEl, statusEl) {
    const gradedCount = state.results.filter(Boolean).length;
    if (gradedCount === 0) return;
    const text = buildStudyNotesText();
    const pre = getEl('sn-study-notes-pre');
    if (pre) pre.textContent = text;

    let ok = false;
    try {
      if (window.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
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
      playLockClick();
      announce('Study notes copied to clipboard.');
    } else {
      const details = getEl('sn-notes-details');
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
    const el = getEl('sn-daily-stamp');
    if (!el) return;
    const rec = loadDailyRecord();
    if (state.mode === 'sprint' && rec) {
      el.hidden = false;
      el.textContent = 'Today\'s 60-Second Sprint (' + rec.date + ') completed: ' + rec.score + ' / ' + rec.max + ' decisions ' + rec.tiles + ' (Clock left: ' + rec.timeLeft + ')';
    } else {
      el.hidden = true;
    }
  }

  /* ------------------------------------------------------------------------
     8. Round Setup & Rendering
     ------------------------------------------------------------------------ */
  function startRound(mode, filterType) {
    stopTimer();
    state.mode = mode || 'sprint';
    if (state.mode === 'sprint' || state.mode === 'clinic') {
      state.returnMode = state.mode;
    }
    if (filterType) state.clinicFilter = filterType;
    state.currentIndex = 0;
    state.picks = {};
    state.isGraded = false;
    state.results = [];
    state.perfectStreak = 0;
    state.bestStreak = 0;
    state.timerPaused = false;
    state.timeExpired = false;
    state.secondsLeft = SPRINT_SECONDS;

    if (state.mode === 'sprint') {
      state.timerEnabled = true;
      state.deck = buildDailySprintDeck(state.todayKey);
    } else {
      state.timerEnabled = false;
      state.deck = buildClinicDeck(state.clinicFilter);
    }

    const verdictSection = getEl('sn-verdict-section');
    if (verdictSection) verdictSection.hidden = true;

    renderModeControls();
    renderFilterBar();
    renderTimerUi();
    renderDailyStamp();
    renderPersonalBestPill();
    updateMidNotesBar();
    renderCurrentCard();
  }

  function startMissedRetryRound(chartIds) {
    if (!Array.isArray(chartIds) || chartIds.length === 0) return;
    stopTimer();
    if (state.mode === 'sprint' || state.mode === 'clinic') {
      state.returnMode = state.mode;
    }
    state.mode = 'missed';
    state.currentIndex = 0;
    state.picks = {};
    state.isGraded = false;
    state.results = [];
    state.perfectStreak = 0;
    state.bestStreak = 0;
    state.timerEnabled = false;
    state.timerPaused = false;
    state.timeExpired = false;
    state.secondsLeft = SPRINT_SECONDS;

    const rng = mulberry32(hashString('missed-' + chartIds.join(',') + '-' + Date.now()));
    const idSet = new Set(chartIds);
    state.deck = CHARTS
      .filter(function (c) { return idSet.has(c.id); })
      .map(function (c) {
        return {
          chart: c,
          statements: shuffleWithRng(c.statements, rng)
        };
      });

    if (!state.deck.length) {
      startRound(state.returnMode || 'sprint', state.clinicFilter);
      return;
    }

    const verdictSection = getEl('sn-verdict-section');
    if (verdictSection) verdictSection.hidden = true;

    renderModeControls();
    renderFilterBar();
    renderTimerUi();
    renderDailyStamp();
    renderPersonalBestPill();
    updateMidNotesBar();
    renderCurrentCard();

    const arena = getEl('sn-arena-section');
    if (arena) arena.scrollIntoView({ behavior: 'smooth', block: 'start' });
    announce('Started Retry Missed Charts with ' + state.deck.length + ' ' + (state.deck.length === 1 ? 'visual.' : 'visuals.'));
  }

  function renderModeControls() {
    const sprintBtn = getEl('sn-mode-sprint');
    const clinicBtn = getEl('sn-mode-clinic');
    const datePill = getEl('sn-daily-date');
    const deskPill = getEl('sn-desk-pill-text');
    const missedBanner = getEl('sn-missed-banner');
    const missedBannerText = getEl('sn-missed-banner-text');

    if (sprintBtn) sprintBtn.setAttribute('aria-pressed', state.mode === 'sprint' ? 'true' : 'false');
    if (clinicBtn) clinicBtn.setAttribute('aria-pressed', state.mode === 'clinic' ? 'true' : 'false');
    if (datePill) datePill.textContent = state.todayKey;
    if (deskPill) {
      if (state.mode === 'sprint') {
        deskPill.textContent = 'Daily 4-Chart Sprint (4 distinct Task 1 types)';
      } else if (state.mode === 'missed') {
        deskPill.textContent = 'Retry Missed Loop: ' + state.deck.length + ' ' + (state.deck.length === 1 ? 'chart' : 'charts') + ' queued';
      } else {
        deskPill.textContent = 'Clinic Bank: ' + state.deck.length + ' of ' + CHARTS.length + ' SVG visuals active';
      }
    }
    if (missedBanner) {
      missedBanner.hidden = state.mode !== 'missed';
      if (state.mode === 'missed' && missedBannerText) {
        missedBannerText.textContent = 'Retry Missed Charts: Re-drilling ' + state.deck.length + ' ' + (state.deck.length === 1 ? 'chart' : 'charts') + ' untimed until every overview hits 4/4.';
      }
    }
  }

  function renderFilterBar() {
    const bar = getEl('sn-filter-bar');
    const chips = getEl('sn-filter-chips');
    if (!bar || !chips) return;

    bar.hidden = state.mode !== 'clinic';
    if (bar.hidden) return;

    const order = ['all', 'line', 'bar', 'pie', 'mixed', 'map', 'process'];
    chips.innerHTML = order.map(function (key) {
      const m = TYPE_META[key];
      const active = state.clinicFilter === key ? 'true' : 'false';
      return '<button type="button" class="sn-filter-chip" data-filter-type="' + key + '" aria-pressed="' + active + '">' + escapeHtml(m.label) + '</button>';
    }).join('');
  }

  function renderPipStrip() {
    const strip = getEl('sn-pip-strip');
    if (strip) {
      strip.innerHTML = state.deck.map(function (_, idx) {
        let cls = 'sn-pip';
        if (state.results[idx]) {
          const sc = state.results[idx].correctCount;
          cls += sc === 4 ? ' is-perfect' : (sc >= 2 ? ' is-partial' : ' is-miss');
        } else if (idx === state.currentIndex) {
          cls += ' is-current';
        }
        return '<span class="' + cls + '" aria-hidden="true"></span>';
      }).join('');
    }

    const gradedCount = state.results.filter(Boolean).length;
    const progressFill = getEl('sn-progress-fill');
    if (progressFill) {
      const total = state.deck.length || 1;
      progressFill.style.width = Math.round((gradedCount / total) * 100) + '%';
    }

    const liveScorePill = getEl('sn-live-score-pill');
    if (liveScorePill) {
      const correctSum = state.results.reduce(function (acc, r) { return acc + (r ? r.correctCount : 0); }, 0);
      liveScorePill.textContent = 'Accurate: ' + correctSum + ' / ' + (gradedCount * 4);
    }

    const streakBadge = getEl('sn-streak-badge');
    if (streakBadge) {
      streakBadge.textContent = state.perfectStreak >= 2 ? ('4/4 Streak: ' + state.perfectStreak + ' clean') : ('4/4 Streak: ' + state.perfectStreak);
      streakBadge.classList.toggle('is-hot', state.perfectStreak >= 2);
    }
  }

  function getStampCounts() {
    let accepted = 0;
    let rejected = 0;
    Object.keys(state.picks).forEach(function (k) {
      if (state.picks[k] === 'accept') accepted += 1;
      if (state.picks[k] === 'reject') rejected += 1;
    });
    return { accepted: accepted, rejected: rejected };
  }

  function renderTallyAndActions() {
    const counts = getStampCounts();
    const accEl = getEl('sn-tally-accept');
    const rejEl = getEl('sn-tally-reject');
    const checkBtn = getEl('sn-check-btn');
    const clearBtn = getEl('sn-clear-btn');
    const nextBtn = getEl('sn-next-btn');
    const alertEl = getEl('sn-inline-alert');

    if (accEl) {
      accEl.textContent = 'Locked In: ' + counts.accepted + ' / 2';
      accEl.classList.toggle('is-accept-ok', counts.accepted === 2);
    }
    if (rejEl) {
      rejEl.textContent = 'Struck Out: ' + counts.rejected + ' / 2';
      rejEl.classList.toggle('is-reject-ok', counts.rejected === 2);
    }

    const ready = counts.accepted === 2 && counts.rejected === 2;
    if (checkBtn) {
      checkBtn.hidden = state.isGraded;
      checkBtn.setAttribute('aria-disabled', ready ? 'false' : 'true');
    }
    if (clearBtn) {
      clearBtn.hidden = state.isGraded;
    }
    if (nextBtn) {
      nextBtn.hidden = !state.isGraded;
      const isLast = state.currentIndex >= state.deck.length - 1;
      nextBtn.textContent = isLast ? 'Open Data-Desk Verdict (Enter)' : 'Next Visual (Enter) \u2192';
    }
    if (alertEl && ready) {
      alertEl.hidden = true;
      alertEl.textContent = '';
    }
  }

  function renderCurrentCard() {
    const entry = state.deck[state.currentIndex];
    if (!entry) return;
    const chart = entry.chart;
    const typeInfo = TYPE_META[chart.type];

    const stepCounter = getEl('sn-step-counter');
    if (stepCounter) {
      stepCounter.textContent = 'Visual ' + (state.currentIndex + 1) + ' of ' + state.deck.length;
    }

    const typeBadge = getEl('sn-type-badge');
    if (typeBadge) {
      typeBadge.textContent = typeInfo ? typeInfo.short : chart.type;
    }

    const figLabel = getEl('sn-plate-fig-label');
    if (figLabel) {
      figLabel.textContent = 'FIG. ' + chart.id + ' \u00B7 ' + (typeInfo ? typeInfo.short.toUpperCase() : chart.type.toUpperCase());
    }

    const plateTitle = getEl('sn-plate-title');
    if (plateTitle) plateTitle.textContent = chart.title;

    const platePrompt = getEl('sn-plate-prompt');
    if (platePrompt) platePrompt.textContent = chart.prompt;

    const svgStage = getEl('sn-svg-stage');
    if (svgStage) svgStage.innerHTML = renderChartSvg(chart);

    const footnote = getEl('sn-plate-footnote');
    if (footnote) {
      footnote.innerHTML = '<span>' + escapeHtml(chart.sourceNote) + '</span><span>Plate ' + escapeHtml(chart.id) + '</span>';
    }

    renderPipStrip();
    renderStatements(entry);
    renderModelPanel(entry);
    renderTallyAndActions();
  }

  function highlightRawNumbers(escapedText) {
    return escapedText.replace(
      /((?:EUR\s*|\$)\d[\d.,]*(?:\s*million)?|\b\d[\d.,]*(?:%|k|\s*degrees|\s*hours|\s*km|\s*million)?\b)/gi,
      '<mark class="sn-num-leak">$1</mark>'
    );
  }

  function renderStatements(entry) {
    const grid = getEl('sn-statements-grid');
    if (!grid) return;
    const letters = ['A', 'B', 'C', 'D'];

    grid.innerHTML = entry.statements.map(function (st, idx) {
      const pick = state.picks[st.id] || null;
      let cardCls = 'sn-stmt-card';
      let badgeHtml = '';
      let diagHtml = '';
      let bodyHtml = escapeHtml(st.text);

      if (!state.isGraded) {
        if (pick === 'accept') {
          cardCls += ' is-picked-accept';
          badgeHtml = '<span class="sn-stmt-stamp-badge is-accept">LOCKED IN</span>';
        } else if (pick === 'reject') {
          cardCls += ' is-picked-reject';
          badgeHtml = '<span class="sn-stmt-stamp-badge is-reject">STRUCK OUT</span>';
        }
      } else {
        const expected = st.isValid ? 'accept' : 'reject';
        const isCorrect = pick === expected;
        cardCls += isCorrect ? ' is-graded-correct' : ' is-graded-wrong';
        badgeHtml = isCorrect
          ? '<span class="sn-stmt-stamp-badge is-accept">' + (st.isValid ? 'OVERVIEW HIT' : 'TRAP DODGED') + '</span>'
          : '<span class="sn-stmt-stamp-badge is-reject">' + (st.isValid ? 'MISSED OVERVIEW' : 'FELL FOR TRAP') + '</span>';

        const bandLabel = st.isValid
          ? BAND_VERDICT_BADGES.valid
          : (BAND_VERDICT_BADGES[st.trapType] || 'Band 6.0 · Overview Trap');

        if (!st.isValid && st.trapType === 'raw_numbers') {
          bodyHtml = highlightRawNumbers(bodyHtml);
        }

        const zeroNumTag = st.isValid
          ? '<span class="sn-zero-num-chip">0 raw figures</span>'
          : '';

        diagHtml =
          '<div class="sn-stmt-diagnosis">' +
            '<span class="sn-band-pill ' + (st.isValid ? 'is-band8' : 'is-band6') + '">' + escapeHtml(bandLabel) + '</span>' +
            '<span class="sn-diag-tag ' + (st.isValid ? 'is-good' : 'is-trap') + '">' +
              (st.isValid ? 'ACCEPT: ' : 'REJECT: ') + escapeHtml(st.tag) + zeroNumTag +
            '</span>' +
            '<span>' + escapeHtml(st.diagnosis) + '</span>' +
          '</div>';
      }

      const disabledAttr = state.isGraded ? ' disabled' : '';
      return '<article class="' + cardCls + '" data-stmt-id="' + escapeHtml(st.id) + '">' +
        '<div style="display:grid; gap:10px;">' +
          '<div class="sn-stmt-top">' +
            '<span class="sn-letter-group">' +
              '<span class="sn-stmt-letter">' + letters[idx] + '</span>' +
              '<kbd class="sn-kbd" title="Press ' + (idx + 1) + ' to stamp Card ' + letters[idx] + '">' + (idx + 1) + '</kbd>' +
            '</span>' +
            badgeHtml +
          '</div>' +
          '<p class="sn-stmt-text">' + bodyHtml + '</p>' +
        '</div>' +
        '<div style="display:grid; gap:10px;">' +
          '<div class="sn-stmt-controls">' +
            '<button type="button" class="sn-stamp-btn is-lock" data-action="accept" data-stmt-id="' + escapeHtml(st.id) + '" aria-pressed="' + (pick === 'accept' ? 'true' : 'false') + '"' + disabledAttr + '>Lock In (Accept)</button>' +
            '<button type="button" class="sn-stamp-btn is-strike" data-action="reject" data-stmt-id="' + escapeHtml(st.id) + '" aria-pressed="' + (pick === 'reject' ? 'true' : 'false') + '"' + disabledAttr + '>Strike (Reject)</button>' +
          '</div>' +
          diagHtml +
        '</div>' +
      '</article>';
    }).join('');
  }

  function renderModelPanel(entry) {
    const panel = getEl('sn-model-panel');
    if (!panel) return;
    if (!state.isGraded) {
      panel.hidden = true;
      return;
    }
    const res = state.results[state.currentIndex];
    const scoreBadge = res ? (res.correctCount + ' / 4 accurate') : '';
    panel.hidden = false;
    panel.innerHTML =
      '<div class="sn-model-head">' +
        '<span class="sn-model-kicker">Band 8.0 Model Overview (Zero Raw Numbers)</span>' +
        '<span class="sn-model-score-badge">' + escapeHtml(scoreBadge) + '</span>' +
      '</div>' +
      '<blockquote class="sn-model-quote">' + escapeHtml(entry.chart.modelOverview) + '</blockquote>' +
      '<p class="sn-model-note"><strong>Belfast-Desk Note:</strong> ' + escapeHtml(entry.chart.garethNote) + '</p>';
  }

  /* ------------------------------------------------------------------------
     9. Interactions: Stamp, Grade, Advance
     ------------------------------------------------------------------------ */
  function stampStatement(stmtId, action) {
    if (state.isGraded) return;
    startTimerIfNeeded();

    if (state.picks[stmtId] === action) {
      delete state.picks[stmtId];
    } else {
      state.picks[stmtId] = action;
    }

    if (action === 'accept') {
      playLockClick();
    } else {
      playStrikeSlash();
    }

    const entry = state.deck[state.currentIndex];
    renderStatements(entry);
    renderTallyAndActions();
  }

  function clearCurrentStamps() {
    if (state.isGraded) return;
    state.picks = {};
    const entry = state.deck[state.currentIndex];
    renderStatements(entry);
    renderTallyAndActions();
  }

  function gradeCurrentCard() {
    if (state.isGraded) return;
    const counts = getStampCounts();
    const alertEl = getEl('sn-inline-alert');

    if (counts.accepted !== 2 || counts.rejected !== 2) {
      if (alertEl) {
        alertEl.hidden = false;
        alertEl.textContent = 'Lock In exactly 2 genuine overviews and Strike 2 traps before stamping your verdict.';
      }
      announce('Lock in exactly 2 statements and strike 2 traps before submitting.');
      return;
    }

    const entry = state.deck[state.currentIndex];
    let correctCount = 0;
    const trapsMissed = [];
    const trapsDodged = [];

    entry.statements.forEach(function (st) {
      const pick = state.picks[st.id];
      const expected = st.isValid ? 'accept' : 'reject';
      if (pick === expected) {
        correctCount += 1;
        if (!st.isValid && st.trapType) trapsDodged.push(st.trapType);
      } else {
        if (!st.isValid && st.trapType) trapsMissed.push(st.trapType);
      }
    });

    state.isGraded = true;
    if (correctCount === 4) {
      state.perfectStreak += 1;
      if (state.perfectStreak > state.bestStreak) state.bestStreak = state.perfectStreak;
    } else {
      state.perfectStreak = 0;
    }
    state.results[state.currentIndex] = {
      chartId: entry.chart.id,
      type: entry.chart.type,
      title: entry.chart.title,
      correctCount: correctCount,
      trapsMissed: trapsMissed,
      trapsDodged: trapsDodged,
      modelOverview: entry.chart.modelOverview
    };

    playSubmitChime(correctCount === 4);
    renderPipStrip();
    renderStatements(entry);
    renderModelPanel(entry);
    renderTallyAndActions();
    updateMidNotesBar();
    announce('Graded ' + entry.chart.title + ': ' + correctCount + ' out of 4 decisions accurate.');
  }

  function advanceCard() {
    if (!state.isGraded) return;
    if (state.currentIndex < state.deck.length - 1) {
      state.currentIndex += 1;
      state.picks = {};
      state.isGraded = false;
      renderCurrentCard();
      const arena = getEl('sn-arena-section');
      if (arena) arena.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      finishRound();
    }
  }

  /* ------------------------------------------------------------------------
     10. End-of-Round Data-Desk Verdict & Invoker Commands Copy
     ------------------------------------------------------------------------ */
  function finishRound() {
    stopTimer();
    const verdict = getEl('sn-verdict-section');
    if (!verdict) return;
    verdict.hidden = false;

    const totalDecisions = state.results.length * 4;
    const totalCorrect = state.results.reduce(function (acc, r) { return acc + r.correctCount; }, 0);
    const pct = totalDecisions > 0 ? Math.round((totalCorrect / totalDecisions) * 100) : 0;

    const trapStats = {};
    Object.keys(TRAP_LABELS).forEach(function (k) {
      trapStats[k] = { key: k, label: TRAP_LABELS[k], dodged: 0, total: 0 };
    });

    let totalTraps = 0;
    let totalTrapsDodged = 0;
    state.results.forEach(function (r) {
      r.trapsDodged.forEach(function (t) {
        if (trapStats[t]) {
          trapStats[t].dodged += 1;
          trapStats[t].total += 1;
        }
        totalTraps += 1;
        totalTrapsDodged += 1;
      });
      r.trapsMissed.forEach(function (t) {
        if (trapStats[t]) {
          trapStats[t].total += 1;
        }
        totalTraps += 1;
      });
    });

    const trapDodgePct = totalTraps > 0 ? Math.round((totalTrapsDodged / totalTraps) * 100) : 100;
    const timeDisplay = state.timerEnabled ? formatTime(state.secondsLeft) : 'Untimed';

    const titleEl = getEl('sn-verdict-title');
    const summaryEl = getEl('sn-verdict-summary');
    if (titleEl && summaryEl) {
      if (pct >= 90) {
        titleEl.textContent = 'Band 8.0 Overview Discipline';
        summaryEl.textContent = 'You separated big-picture trends and contrasts from Band 6.0 number dumps cleanly. Keep that exact zero-numbers restraint in Paragraph 2 on exam day.';
      } else if (pct >= 70) {
        titleEl.textContent = 'Sharp Data-Desk Instinct';
        summaryEl.textContent = 'You caught most genuine overviews, though one or two classic Band 6.0 traps slipped past your stamp. Check the trap breakdown below before your next timed Task 1.';
      } else {
        titleEl.textContent = 'Band 6.0 Traps Still Pulling You In';
        summaryEl.textContent = 'A few raw-figure lists, play-by-play lines, or outside speculations looked tempting under time pressure. Run the All 6 Types Clinic untimed to lock in the zero-numbers rule.';
      }
    }

    const tilesEl = getEl('sn-verdict-tiles');
    const tilesEmoji = [];
    if (tilesEl) {
      tilesEl.innerHTML = state.results.map(function (r) {
        let cls = 'sn-tile';
        if (r.correctCount === 4) {
          cls += ' is-perfect';
          tilesEmoji.push('[4/4]');
        } else if (r.correctCount >= 2) {
          cls += ' is-partial';
          tilesEmoji.push('[' + r.correctCount + '/4]');
        } else {
          cls += ' is-miss';
          tilesEmoji.push('[' + r.correctCount + '/4]');
        }
        return '<span class="' + cls + '" title="' + escapeHtml(r.title) + '">' + r.correctCount + '/4</span>';
      }).join('');
    }

    const kpiScore = getEl('sn-kpi-score');
    const kpiTrap = getEl('sn-kpi-trap');
    const kpiTime = getEl('sn-kpi-time');
    if (kpiScore) kpiScore.textContent = totalCorrect + ' / ' + totalDecisions;
    if (kpiTrap) kpiTrap.textContent = trapDodgePct + '%';
    if (kpiTime) kpiTime.textContent = timeDisplay;

    const activeTraps = Object.keys(trapStats)
      .map(function (k) { return trapStats[k]; })
      .filter(function (t) { return t.total > 0; });

    const breakdownEl = getEl('sn-breakdown-list');
    if (breakdownEl) {
      breakdownEl.innerHTML = activeTraps.map(function (t) {
        const rate = Math.round((t.dodged / t.total) * 100);
        const fillCls = rate === 100 ? '' : (rate >= 50 ? ' is-warn' : ' is-low');
        return '<div class="sn-breakdown-row">' +
          '<div class="sn-breakdown-meta">' +
            '<span>' + escapeHtml(t.label) + '</span>' +
            '<span class="sn-tabular">' + t.dodged + '/' + t.total + ' dodged</span>' +
          '</div>' +
          '<div class="sn-bar-track"><div class="sn-bar-fill' + fillCls + '" style="width:' + rate + '%"></div></div>' +
        '</div>';
      }).join('');
    }

    const ledgerEl = getEl('sn-ledger-list');
    if (ledgerEl) {
      ledgerEl.innerHTML = state.results.map(function (r, idx) {
        const tName = TYPE_META[r.type] ? TYPE_META[r.type].short : r.type;
        return '<div class="sn-ledger-item">' +
          '<div class="sn-ledger-head">' +
            '<span>#' + (idx + 1) + ' | ' + escapeHtml(tName) + ' (' + escapeHtml(r.chartId) + ')</span>' +
            '<span>' + r.correctCount + ' / 4 accurate</span>' +
          '</div>' +
          '<div style="font-weight:700; color:#0f172a;">' + escapeHtml(r.title) + '</div>' +
          '<div style="font-size:0.85rem; color:#334155;">' + escapeHtml(r.modelOverview) + '</div>' +
        '</div>';
      }).join('');
    }

    const weakest = activeTraps.slice().sort(function (a, b) {
      return (a.dodged / a.total) - (b.dodged / b.total);
    })[0];

    const weakestLine = weakest && weakest.dodged < weakest.total
      ? 'Main trap to watch: ' + weakest.label + ' (' + weakest.dodged + '/' + weakest.total + ' dodged)'
      : 'Clean sweep: zero Band 6.0 traps slipped past';

    const editionLabel = state.mode === 'sprint'
      ? 'Daily 60-Second Sprint (' + state.todayKey + ')'
      : (state.mode === 'missed'
          ? 'Retry Missed Charts (' + state.results.length + ' ' + (state.results.length === 1 ? 'visual' : 'visuals') + ')'
          : 'All 6 Types Clinic (' + (TYPE_META[state.clinicFilter] ? TYPE_META[state.clinicFilter].label : 'Custom') + ')');

    state.lastMissedChartIds = state.results
      .filter(function (r) { return r.correctCount < 4; })
      .map(function (r) { return r.chartId; });

    const retryMissedBtn = getEl('sn-retry-missed-btn');
    if (retryMissedBtn) {
      const mCount = state.lastMissedChartIds.length;
      retryMissedBtn.hidden = mCount === 0;
      if (mCount > 0) {
        retryMissedBtn.textContent = 'Retry Missed Charts (' + mCount + ')';
      }
    }

    const shareText = [
      'GarethEnglish Task 1 Overview Sniper',
      editionLabel,
      'Score: ' + totalCorrect + ' / ' + totalDecisions + ' (' + pct + '%)  ' + tilesEmoji.join(' '),
      'Trap Dodge Rate: ' + trapDodgePct + '% | Clock: ' + timeDisplay,
      weakestLine,
      'Play free: https://garethenglish.com/task1-overview-sniper.html'
    ].join('\n');

    const copyTarget = getEl('sniper-verdict-copy');
    if (copyTarget) copyTarget.textContent = shareText;

    const bestOutcome = recordPersonalBest(totalCorrect, totalDecisions, pct, state.bestStreak);
    recordStudyDay(state.todayKey);
    const badgesEl = getEl('sn-verdict-badges');
    if (badgesEl) {
      const badges = [];
      if (bestOutcome.isNewBest) {
        badges.push('<span class="sn-mastery-badge is-new-best">New Personal Best!</span>');
      }
      if (bestOutcome.isMasteredNow) {
        badges.push('<span class="sn-mastery-badge is-mastered">Press Standard Mastered</span>');
      }
      if (bestOutcome.record) {
        badges.push('<span class="sn-mastery-badge is-record">Best: ' + bestOutcome.record.bestAccuracy + '% &middot; Streak ' + (bestOutcome.record.bestStreak || 0) + '</span>');
      }
      badgesEl.innerHTML = badges.join('');
      badgesEl.hidden = badges.length === 0;
    }

    const notesPre = getEl('sn-study-notes-pre');
    if (notesPre) notesPre.textContent = buildStudyNotesText();

    if (state.mode === 'sprint') {
      saveDailyRecord({
        date: state.todayKey,
        score: totalCorrect,
        max: totalDecisions,
        tiles: tilesEmoji.join(' '),
        timeLeft: timeDisplay
      });
      renderDailyStamp();
    }

    trackSafe('task1_sniper_complete', {
      mode: state.mode,
      score: totalCorrect,
      max: totalDecisions,
      trap_dodge_pct: trapDodgePct
    });

    verdict.scrollIntoView({ behavior: 'smooth', block: 'start' });
    announce('Round complete. Score ' + totalCorrect + ' out of ' + totalDecisions + '. Trap dodge rate ' + trapDodgePct + ' percent.');
  }

  /* ------------------------------------------------------------------------
     11. Invoker Commands Copy Support (--copy) + Graceful Fallback
     ------------------------------------------------------------------------ */
  function initInvokerCopy() {
    const target = getEl('sniper-verdict-copy');
    const btn = document.querySelector('button[command="--copy"][commandfor="sniper-verdict-copy"]');
    const tip = document.querySelector('.sn-copy-tip');
    if (!target || !btn) return;

    let copyResetTimer = null;
    function performCopy() {
      const text = target.textContent || '';
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(showCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        try {
          const range = document.createRange();
          range.selectNodeContents(target);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          document.execCommand('copy');
          sel.removeAllRanges();
          showCopied();
        } catch (_) {}
      }

      function showCopied() {
        btn.classList.add('is-copied');
        if (tip) tip.textContent = 'Copied to clipboard';
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(function () {
          btn.classList.remove('is-copied');
          if (tip) tip.textContent = '';
        }, 2200);
      }
    }

    /* Native Invoker Commands API event */
    target.addEventListener('command', function (event) {
      if (event.command === '--copy') {
        performCopy();
      }
    });

    /* Fallback for browsers without native Invoker Commands */
    const supportsInvokers = typeof HTMLButtonElement !== 'undefined' && 'commandForElement' in HTMLButtonElement.prototype;
    if (!supportsInvokers) {
      btn.addEventListener('click', performCopy);
    }
  }

  /* ------------------------------------------------------------------------
     12. Sound UI & Event Wiring
     ------------------------------------------------------------------------ */
  function renderSoundToggle() {
    const btn = getEl('sn-sound-btn');
    if (!btn) return;
    btn.setAttribute('aria-pressed', isMuted ? 'false' : 'true');
    const lbl = btn.querySelector('.sn-sound-label');
    if (lbl) lbl.textContent = isMuted ? 'Desk SFX: Off (M)' : 'Desk SFX: On (M)';
  }

  function toggleSoundMute() {
    isMuted = !isMuted;
    try {
      localStorage.setItem(SFX_STORAGE_KEY, isMuted ? '1' : '0');
    } catch (_) {}
    renderSoundToggle();
    if (!isMuted) playLockClick();
    announce(isMuted ? 'Desk sound effects muted.' : 'Desk sound effects enabled.');
  }

  function cycleStatementByIndex(idx) {
    if (state.isGraded) return;
    const entry = state.deck[state.currentIndex];
    if (!entry || !entry.statements[idx]) return;
    const st = entry.statements[idx];
    const current = state.picks[st.id] || null;
    const counts = getStampCounts();
    const letters = ['A', 'B', 'C', 'D'];

    if (!current) {
      const nextAction = counts.accepted >= 2 && counts.rejected < 2 ? 'reject' : 'accept';
      stampStatement(st.id, nextAction);
      announce('Card ' + letters[idx] + ' stamped ' + (nextAction === 'accept' ? 'Locked In.' : 'Struck Out.'));
    } else if (current === 'accept') {
      stampStatement(st.id, 'reject');
      announce('Card ' + letters[idx] + ' switched to Struck Out.');
    } else {
      stampStatement(st.id, 'reject');
      announce('Card ' + letters[idx] + ' stamp cleared.');
    }
  }

  function wireEvents() {
    const sprintBtn = getEl('sn-mode-sprint');
    const clinicBtn = getEl('sn-mode-clinic');
    if (sprintBtn) {
      sprintBtn.addEventListener('click', function () {
        startRound('sprint');
        announce('Switched to 60-Second Sniper Sprint.');
      });
    }
    if (clinicBtn) {
      clinicBtn.addEventListener('click', function () {
        startRound('clinic', state.clinicFilter);
        announce('Switched to All 6 Types Clinic.');
      });
    }

    const filterChips = getEl('sn-filter-chips');
    if (filterChips) {
      filterChips.addEventListener('click', function (event) {
        const chip = event.target.closest('button[data-filter-type]');
        if (!chip) return;
        const typeKey = chip.getAttribute('data-filter-type');
        startRound('clinic', typeKey);
        announce('Filtered clinic to ' + chip.textContent.trim());
      });
    }

    const pauseBtn = getEl('sn-pause-btn');
    if (pauseBtn) pauseBtn.addEventListener('click', togglePauseTimer);

    const clockToggleBtn = getEl('sn-clock-toggle-btn');
    if (clockToggleBtn) {
      clockToggleBtn.addEventListener('click', function () {
        if (state.mode === 'sprint') return;
        state.timerEnabled = !state.timerEnabled;
        if (!state.timerEnabled) {
          stopTimer();
        } else {
          state.secondsLeft = SPRINT_SECONDS;
          state.timerPaused = false;
          state.timeExpired = false;
        }
        renderTimerUi();
        announce(state.timerEnabled ? '60-second clock enabled.' : 'Switched to untimed clinic practice.');
      });
    }

    const soundBtn = getEl('sn-sound-btn');
    if (soundBtn) {
      soundBtn.addEventListener('click', toggleSoundMute);
    }

    const exitMissedBtn = getEl('sn-exit-missed-btn');
    if (exitMissedBtn) {
      exitMissedBtn.addEventListener('click', function () {
        startRound(state.returnMode || 'sprint', state.clinicFilter);
      });
    }

    const retryMissedBtn = getEl('sn-retry-missed-btn');
    if (retryMissedBtn) {
      retryMissedBtn.addEventListener('click', function () {
        startMissedRetryRound(state.lastMissedChartIds);
      });
    }

    const statementsGrid = getEl('sn-statements-grid');
    if (statementsGrid) {
      statementsGrid.addEventListener('click', function (event) {
        const btn = event.target.closest('button.sn-stamp-btn');
        if (!btn || btn.disabled) return;
        const stmtId = btn.getAttribute('data-stmt-id');
        const action = btn.getAttribute('data-action');
        if (stmtId && action) stampStatement(stmtId, action);
      });
    }

    const clearBtn = getEl('sn-clear-btn');
    if (clearBtn) clearBtn.addEventListener('click', clearCurrentStamps);

    const checkBtn = getEl('sn-check-btn');
    if (checkBtn) checkBtn.addEventListener('click', gradeCurrentCard);

    const nextBtn = getEl('sn-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', advanceCard);

    const replayBtn = getEl('sn-replay-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        const nextMode = state.mode === 'missed' ? (state.returnMode || 'sprint') : state.mode;
        startRound(nextMode, state.clinicFilter);
      });
    }

    const clinicJumpBtn = getEl('sn-verdict-clinic-btn');
    if (clinicJumpBtn) {
      clinicJumpBtn.addEventListener('click', function () {
        startRound('clinic', 'all');
      });
    }

    const copyNotesBtn = getEl('sn-copy-notes-btn');
    if (copyNotesBtn) {
      copyNotesBtn.addEventListener('click', function () {
        copyStudyNotes(copyNotesBtn, getEl('sn-notes-status'));
      });
    }

    const shareResultBtn = getEl('sn-share-result-btn');
    if (shareResultBtn) {
      shareResultBtn.addEventListener('click', function () {
        copyShareResult(shareResultBtn, getEl('sn-share-status'));
      });
    }

    const midCopyNotesBtn = getEl('sn-mid-copy-notes-btn');
    if (midCopyNotesBtn) {
      midCopyNotesBtn.addEventListener('click', function () {
        copyStudyNotes(midCopyNotesBtn, getEl('sn-mid-notes-status'));
      });
    }

    /* Keyboard Shortcuts: 1-4 (Stamp Card A-D), Enter (Stamp Verdict / Next), N/ArrowRight (Next), M (Mute SFX) */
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

      const verdictSection = getEl('sn-verdict-section');
      const verdictOpen = Boolean(verdictSection && !verdictSection.hidden);
      if (verdictOpen) return;

      if ((key === 'n' || key === 'N' || key === 'ArrowRight') && state.isGraded) {
        event.preventDefault();
        advanceCard();
        return;
      }

      if (key === '1' || key === '2' || key === '3' || key === '4') {
        event.preventDefault();
        cycleStatementByIndex(Number(key) - 1);
      } else if (key === 'Enter') {
        const onOtherControl = Boolean(
          active &&
          active.closest &&
          active.closest('a, summary, button:not(.sn-stamp-btn)')
        );
        if (onOtherControl) return;
        event.preventDefault();
        if (state.isGraded) {
          advanceCard();
        } else {
          gradeCurrentCard();
        }
      }
    });
  }

  /* Expose deterministic engine helpers for automated Node verification */
  window.__gmTask1SniperEngine = {
    CHARTS: CHARTS,
    TYPE_META: TYPE_META,
    buildDailySprintDeck: buildDailySprintDeck,
    renderChartSvg: renderChartSvg,
    buildStudyNotesText: buildStudyNotesText,
    buildShareResultText: buildShareResultText,
    recordStudyDay: recordStudyDay,
    loadPersonalBest: loadPersonalBest
  };

  document.addEventListener('DOMContentLoaded', function () {
    initInvokerCopy();
    renderSoundToggle();
    wireEvents();
    startRound('sprint');
  });
})();
