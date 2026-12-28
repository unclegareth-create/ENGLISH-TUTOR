/* ==========================================================
   Between the Lines: C1/C2 Subtext & Surgical Politeness
   Editorial Dossier Controller, Tone Meter, Verdict Stamps,
   Web Audio Micro-SFX, Duel Timer, Missed Review & Self-Test
   ========================================================== */
(() => {
    'use strict';

    const D = window.SUBTEXT_DATA;
    if (!D) {
        console.error('subtext-data.js must be loaded before subtext.js');
        return;
    }

    const STORAGE_KEY = 'gm_subtext_state_v1';
    const BEST_STORAGE_KEY = 'gm_subtext_best_v1';
    const STUDY_DAYS_KEY = 'gm_study_days_v1';
    const CLEAN_KEY = 'gm_teacher_clean_screenshare';
    const SHARE_BASE_URL = 'https://garethenglish.com/between-the-lines.html';

    const $ = (id) => document.getElementById(id);

    const ACT_ROMANS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

    /* ---------------- 5 BRITISH PRAGMATIC CATEGORIES ---------------- */
    const PRAGMATIC_CATEGORIES = [
        { key: 'understatement', label: 'Understatement' },
        { key: 'polite_refusal', label: 'Polite Refusal' },
        { key: 'tactful_critique', label: 'Tactful Critique' },
        { key: 'academic_hedging', label: 'Academic Hedging' },
        { key: 'high_stakes_pushback', label: 'High-Stakes Pushback' }
    ];

    /* ---------------- PRAGMATIC DOSSIER PROFILES ---------------- */
    const PRAGMATIC_PROFILES = {
        s1a: {
            pragmaticCategory: 'polite_refusal',
            domain: 'boardroom',
            domainLabel: 'Boardroom',
            venue: 'Client Strategy Pitch',
            deviceFamily: 'Polite Shield',
            pragmaticFunction: 'Signals an imminent firm refusal wrapped in formal courtesy.',
            utterancePos: 22,
            utteranceTone: 'Frosty Deference',
            literalPos: 88,
            literalTone: 'Flat Rejection',
            surfaceSummary: 'Expresses maximal respect before flagging "considerable risk".',
            subtextSummary: 'Your pitch is dead on arrival; please drop the video switch.'
        },
        s1b: {
            pragmaticCategory: 'understatement',
            domain: 'boardroom',
            domainLabel: 'Boardroom',
            venue: 'Audit Committee',
            deviceFamily: 'Ironic Understatement',
            pragmaticFunction: 'Uses an admiring adjective ("brave") to brand a plan reckless.',
            utterancePos: 28,
            utteranceTone: 'Dry Irony',
            literalPos: 90,
            literalTone: 'Blunt Dismissal',
            surfaceSummary: 'Compliments the proposal as "brave" ahead of the audit committee.',
            subtextSummary: 'This cut is naive, reckless, and will fail badly in committee.'
        },
        s1c: {
            pragmaticCategory: 'understatement',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Doctoral Supervision',
            deviceFamily: 'Litotes / Understatement',
            pragmaticFunction: 'Double negation ("not entirely unhelpful") withholds praise without sounding harsh.',
            utterancePos: 24,
            utteranceTone: 'Faint Praise',
            literalPos: 82,
            literalTone: 'Major Rewrite Needed',
            surfaceSummary: 'Concedes the opening summary is "not entirely unhelpful".',
            subtextSummary: 'The chapter lacks a guiding thesis and needs thorough restructuring.'
        },
        s1d: {
            pragmaticCategory: 'tactful_critique',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Oral Examination',
            deviceFamily: 'Modal Softener',
            pragmaticFunction: 'Downtones praise with "quite" to cushion a demand for heavy cuts.',
            utterancePos: 42,
            utteranceTone: 'Measured Coaching',
            literalPos: 78,
            literalTone: 'Overlong & Unfocused',
            surfaceSummary: 'Calls the opening "quite promising" before requesting a 50% trim.',
            subtextSummary: 'Only the start held together; the middle ran noticeably too long.'
        },
        s1e: {
            pragmaticCategory: 'polite_refusal',
            domain: 'workplace',
            domainLabel: 'Workplace',
            venue: 'School Governance',
            deviceFamily: 'Polite Deferral',
            pragmaticFunction: 'Acknowledges an impractical request warmly while shelving it indefinitely.',
            utterancePos: 36,
            utteranceTone: 'Warm Deflection',
            literalPos: 86,
            literalTone: 'Courteous Refusal',
            surfaceSummary: 'Thanks the governor and promises to "bear it in mind" next autumn.',
            subtextSummary: 'That timetable change is not happening on Monday, and likely never will.'
        },
        s1f: {
            pragmaticCategory: 'understatement',
            domain: 'workplace',
            domainLabel: 'Workplace',
            venue: 'Client Briefing',
            deviceFamily: 'Adverbial Downtoner',
            pragmaticFunction: 'Pairs "somewhat" with a positive adjective ("ambitious") to reject wishful timing.',
            utterancePos: 30,
            utteranceTone: 'Restrained Scepticism',
            literalPos: 87,
            literalTone: 'Completely Unrealistic',
            surfaceSummary: 'Describes the ten-day approval schedule as "somewhat ambitious".',
            subtextSummary: 'Getting planning approval inside ten days is impossible under council rules.'
        },
        s2a: {
            pragmaticCategory: 'polite_refusal',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Press Briefing',
            deviceFamily: 'Preparatory-It Shield',
            pragmaticFunction: 'Impersonal "it would be premature" blocks an on-record admission cleanly.',
            utterancePos: 18,
            utteranceTone: 'Official Stonewall',
            literalPos: 80,
            literalTone: 'Refusal to Answer',
            surfaceSummary: 'States that speculating before engineers inspect logs would be "premature".',
            subtextSummary: 'I will not concede blame for maintenance cuts on live television.'
        },
        s2b: {
            pragmaticCategory: 'tactful_critique',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Public Inquiry',
            deviceFamily: 'Agentless Passive',
            pragmaticFunction: 'Removes the human actor via a passive perfect infinitive to shield staff.',
            utterancePos: 20,
            utteranceTone: 'Institutional Shield',
            literalPos: 84,
            literalTone: 'Internal Error Admitted',
            surfaceSummary: 'Notes that "mistakes appear to have been made" during database handover.',
            subtextSummary: 'Our records office botched the mailing check, yet nobody will be named.'
        },
        s2c: {
            pragmaticCategory: 'tactful_critique',
            domain: 'workplace',
            domainLabel: 'Workplace',
            venue: 'Whitehall Memo',
            deviceFamily: 'Modal Softener',
            pragmaticFunction: 'Impersonal "one might have hoped" converts irritation into frosty authority.',
            utterancePos: 14,
            utteranceTone: 'Icy Disappointment',
            literalPos: 89,
            literalTone: 'Stern Reprimand',
            surfaceSummary: 'Remarks that "one might have hoped for rather clearer oversight".',
            subtextSummary: 'Sending this briefing three hours past deadline was completely unacceptable.'
        },
        s2d: {
            pragmaticCategory: 'high_stakes_pushback',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Trade Summit',
            deviceFamily: 'Negative Inversion',
            pragmaticFunction: 'Fronted negative time adverbial forces inversion for airtight formal denial.',
            utterancePos: 26,
            utteranceTone: 'Formal Denial',
            literalPos: 85,
            literalTone: 'Categorical Refutation',
            surfaceSummary: 'Opens with "at no stage was any tariff concession placed on the table".',
            subtextSummary: 'Those rumours are completely false across the entire summit.'
        },
        s2e: {
            pragmaticCategory: 'understatement',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Bilateral Summit',
            deviceFamily: 'Litotes / Understatement',
            pragmaticFunction: 'Double-negative understatement signals deadlock while keeping channels open.',
            utterancePos: 16,
            utteranceTone: 'Diplomatic Frost',
            literalPos: 87,
            literalTone: 'Heated Deadlock',
            surfaceSummary: 'Describes talks as "frank" and "not without its complexities".',
            subtextSummary: 'Both delegations argued for six hours and reached zero agreement.'
        },
        s2f: {
            pragmaticCategory: 'polite_refusal',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Parliamentary Floor',
            deviceFamily: 'Polite Deferral',
            pragmaticFunction: 'Bureaucratic deferral shelves a stalled bill without admitting political defeat.',
            utterancePos: 22,
            utteranceTone: 'Procedural Stall',
            literalPos: 84,
            literalTone: 'Quietly Shelved',
            surfaceSummary: 'Insists the draft bill simply remains "subject to further consultation".',
            subtextSummary: 'The bill has been pulled indefinitely to avoid a Commons defeat.'
        },
        s3a: {
            pragmaticCategory: 'academic_hedging',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Journal Peer Review',
            deviceFamily: 'Concessive Hedge',
            pragmaticFunction: 'Grants brief praise to intent solely to sharpen a fatal methodological strike.',
            utterancePos: 29,
            utteranceTone: 'Courteous Setup',
            literalPos: 88,
            literalTone: 'Methodological Rejection',
            surfaceSummary: 'Opens with "While the authors\' ambition is commendable" before striking.',
            subtextSummary: 'Fourteen undergraduates prove nothing; reject this manuscript.'
        },
        s3b: {
            pragmaticCategory: 'tactful_critique',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Book Review',
            deviceFamily: 'Negative Inversion',
            pragmaticFunction: 'Fronted "Seldom has" delivers devastating scholarly critique with calm polish.',
            utterancePos: 19,
            utteranceTone: 'Scholarly Steel',
            literalPos: 92,
            literalTone: 'Devastating Critique',
            surfaceSummary: 'Observes "Seldom has such a sweeping claim rested on so slender a foundation".',
            subtextSummary: 'This thesis is wildly overstated and backed by almost no evidence.'
        },
        s3c: {
            pragmaticCategory: 'academic_hedging',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Policy Seminar',
            deviceFamily: 'Diagnostic Cleft',
            pragmaticFunction: 'Wh-cleft grants partial credit then isolates the fatal omitted variable.',
            utterancePos: 38,
            utteranceTone: 'Composed Pivot',
            literalPos: 83,
            literalTone: 'Major Blind Spot',
            surfaceSummary: 'Credits the footfall chart before pivoting: "what the analysis overlooks is...".',
            subtextSummary: 'You ignored tripled business rates, so your single-cause claim fails.'
        },
        s3d: {
            pragmaticCategory: 'academic_hedging',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Clinical Review',
            deviceFamily: 'Preparatory-It Shield',
            pragmaticFunction: 'Impersonal scientific scepticism delivers a firm veto without emotional heat.',
            utterancePos: 25,
            utteranceTone: 'Clinical Restraint',
            literalPos: 86,
            literalTone: 'Firm Scientific Veto',
            surfaceSummary: 'Notes calmly that "it remains doubtful whether" the pilot meets standards.',
            subtextSummary: 'This tiny unblinded trial cannot justify printing a clinical proof claim.'
        },
        s3e: {
            pragmaticCategory: 'academic_hedging',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Literary Criticism',
            deviceFamily: 'Litotes / Understatement',
            pragmaticFunction: 'Praises an opponent\'s "charity" to expose wishful reading of primary letters.',
            utterancePos: 21,
            utteranceTone: 'Wry Irony',
            literalPos: 85,
            literalTone: 'Wishful Distortion',
            surfaceSummary: 'Calls the biographer\'s reading "perhaps more charitable than warranted".',
            subtextSummary: 'You are glossing over obvious hostility to protect a cosy story.'
        },
        s3f: {
            pragmaticCategory: 'academic_hedging',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Energy Modelling Review',
            deviceFamily: 'Negative Inversion',
            pragmaticFunction: 'Fronted "Not only does" stacks two fatal flaws into one balanced rebuttal.',
            utterancePos: 32,
            utteranceTone: 'Measured Rebuttal',
            literalPos: 89,
            literalTone: 'Double Technical Strike',
            surfaceSummary: 'Pairs two omissions via "Not only does the model fail... but it also...".',
            subtextSummary: 'Your forecast misses two major risks and cannot be relied upon.'
        },
        s4a: {
            pragmaticCategory: 'high_stakes_pushback',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Formal Inquiry',
            deviceFamily: 'Subjunctive Shield',
            pragmaticFunction: 'Fossilised subjunctive deference sharpens the impact of documentary proof.',
            utterancePos: 11,
            utteranceTone: 'Sub-Zero Courtesy',
            literalPos: 94,
            literalTone: 'Caught Contradicting Record',
            surfaceSummary: 'Offers "Far be it from me to question your recollection" before citing page four.',
            subtextSummary: 'Your timestamped signature proves your denial is untrue.'
        },
        s4b: {
            pragmaticCategory: 'high_stakes_pushback',
            domain: 'boardroom',
            domainLabel: 'Boardroom',
            venue: 'Pre-Hearing Brief',
            deviceFamily: 'Inverted Conditional',
            pragmaticFunction: 'Dropping "if" ("Were I in your position") lifts polite advice into quiet steel.',
            utterancePos: 17,
            utteranceTone: 'Quiet Authority',
            literalPos: 91,
            literalTone: 'Stark Warning',
            surfaceSummary: 'Suggests calmly: "Were I in your position, I might pause before repeating that".',
            subtextSummary: 'Do not repeat that alibi under oath tomorrow; it will collapse.'
        },
        s4c: {
            pragmaticCategory: 'high_stakes_pushback',
            domain: 'workplace',
            domainLabel: 'Workplace',
            venue: 'Treasury Audit',
            deviceFamily: 'Inverted Conditional',
            pragmaticFunction: 'Inverted third conditional pins a live crisis squarely onto avoidable lapse.',
            utterancePos: 18,
            utteranceTone: 'Surgical Accountability',
            literalPos: 90,
            literalTone: 'Direct Blame',
            surfaceSummary: 'Opens impersonally: "Had those figures been checked beforehand, nobody would...".',
            subtextSummary: 'Your failure to verify the spreadsheet caused this midnight crisis.'
        },
        s4d: {
            pragmaticCategory: 'high_stakes_pushback',
            domain: 'boardroom',
            domainLabel: 'Boardroom',
            venue: 'Tribunal Hearing',
            deviceFamily: 'Contrastive Cleft',
            pragmaticFunction: 'Sets character aside cleanly while locking scrutiny onto the rule breach.',
            utterancePos: 23,
            utteranceTone: 'Forensic Poise',
            literalPos: 91,
            literalTone: 'Pinning the Breach',
            surfaceSummary: 'Separates motive from misconduct: "It is not your goodwill that is in question...".',
            subtextSummary: 'Your good intentions are irrelevant; you broke disclosure rules.'
        },
        s4e: {
            pragmaticCategory: 'high_stakes_pushback',
            domain: 'boardroom',
            domainLabel: 'Boardroom',
            venue: 'Cross-Examination',
            deviceFamily: 'Concessive Hedge',
            pragmaticFunction: 'Brief courteous concession removes every exit before a closing yes/no trap.',
            utterancePos: 15,
            utteranceTone: 'Controlled Steel',
            literalPos: 93,
            literalTone: 'Cornering the Witness',
            surfaceSummary: 'Acknowledges a busy office, then asks if the clerk initialled the sheet.',
            subtextSummary: 'Stop hiding behind deputies and confirm whether you signed it yourself.'
        },
        s4f: {
            pragmaticCategory: 'understatement',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Reception Corridor',
            deviceFamily: 'Ironic Understatement',
            pragmaticFunction: 'Accepts patronising warmth at face value while returning a deadpan warning.',
            utterancePos: 12,
            utteranceTone: 'Deadpan Frost',
            literalPos: 89,
            literalTone: 'Refusing Dismissal',
            surfaceSummary: 'Says "Most kind of you to worry" before noting the treaty waits tomorrow.',
            subtextSummary: 'Do not patronise me; this dispute resumes first thing in the morning.'
        },
        s5a: {
            pragmaticCategory: 'academic_hedging',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Doctoral Viva',
            deviceFamily: 'Adverbial Downtoner',
            pragmaticFunction: "Pairs emphatic 'does' with 'rather' to soften a sharp verdict on an unsupported claim.",
            utterancePos: 23,
            utteranceTone: 'Collegial Restraint',
            literalPos: 86,
            literalTone: 'Unsubstantiated Leap',
            surfaceSummary: "Credits archival work before noting the leap 'does rather outpace the evidence'.",
            subtextSummary: 'Two local letters do not prove a nationwide trend; rein the claim in.'
        },
        s5b: {
            pragmaticCategory: 'polite_refusal',
            domain: 'boardroom',
            domainLabel: 'Boardroom',
            venue: 'Commercial Negotiation',
            deviceFamily: 'Modal Softener',
            pragmaticFunction: "Frames a settled fee refusal as personal difficulty ('would struggle to justify') to preserve rapport.",
            utterancePos: 26,
            utteranceTone: 'Polite Restraint',
            literalPos: 87,
            literalTone: 'Firm Price Rejection',
            surfaceSummary: "Praises responsiveness before stating they 'would struggle to justify' the fee rise.",
            subtextSummary: 'The thirty-five percent increase is rejected; do not push it again.'
        },
        s5c: {
            pragmaticCategory: 'tactful_critique',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Editorial Desk',
            deviceFamily: 'Damning Faint Praise',
            pragmaticFunction: "Compliments surface style ('energetic read') solely to cushion a polite desk rejection.",
            utterancePos: 21,
            utteranceTone: 'Velvet Rejection',
            literalPos: 89,
            literalTone: 'Desk Rejection',
            surfaceSummary: "Calls the draft 'an energetic read' before suggesting a narrower venue.",
            subtextSummary: 'Cosmetic edits did not fix the flaws; take this paper elsewhere.'
        },
        s5d: {
            pragmaticCategory: 'understatement',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Licensing Negotiation',
            deviceFamily: 'Litotes / Understatement',
            pragmaticFunction: "Signals an immediate walk-away through courteous concern for the other side's afternoon.",
            utterancePos: 15,
            utteranceTone: 'Velvet Walk-Away',
            literalPos: 91,
            literalTone: 'Talks Terminated',
            surfaceSummary: "Politely remarks that 'there is little left to detain either side'.",
            subtextSummary: 'Drop the exclusivity demand immediately or I am walking out.'
        },
        s5e: {
            pragmaticCategory: 'tactful_critique',
            domain: 'workplace',
            domainLabel: 'Workplace',
            venue: 'Hiring Panel',
            deviceFamily: 'Concessive Hedge',
            pragmaticFunction: "Pairs brief praise ('polish') with downtoned 'slight reservations' to block a premature offer.",
            utterancePos: 31,
            utteranceTone: 'Measured Doubt',
            literalPos: 84,
            literalTone: 'Hiring Red Flag',
            surfaceSummary: "Notes 'considerable polish' before mentioning 'slight reservations about her depth'.",
            subtextSummary: 'Hold the offer; she sounded smooth but lacked core budget command.'
        },
        s5f: {
            pragmaticCategory: 'polite_refusal',
            domain: 'workplace',
            domainLabel: 'Workplace',
            venue: 'Programme Board',
            deviceFamily: 'Strategic Deferral',
            pragmaticFunction: "Pairs affectionate dismissal ('lovely notion') with indefinite shelving ('later phase') to cut scope painlessly.",
            utterancePos: 34,
            utteranceTone: 'Warm Deferral',
            literalPos: 85,
            literalTone: 'Quiet Feature Kill',
            surfaceSummary: "Calls the badges 'a lovely notion' before parking them for an unnamed later phase.",
            subtextSummary: 'That feature is cut; focus strictly on getting core ticketing out on time.'
        },
        s6a: {
            pragmaticCategory: 'academic_hedging',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Doctoral Viva Defence',
            deviceFamily: 'Academic Hedge',
            pragmaticFunction: "Impersonal 'one is left wondering whether' challenges a chapter's entire foundation with calm collegiate distance.",
            utterancePos: 19,
            utteranceTone: 'Collegiate Scepticism',
            literalPos: 86,
            literalTone: 'Unstable Thesis Premise',
            surfaceSummary: "Admires the ingenuity before remarking 'one is left wondering whether' the footnote bears that weight.",
            subtextSummary: 'Your third chapter rests on a flimsy secondary footnote and needs primary proof.'
        },
        s6b: {
            pragmaticCategory: 'polite_refusal',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Summit Corridor',
            deviceFamily: 'Modal Softener',
            pragmaticFunction: "Pairs courteous acknowledgement with 'would be most reluctant' to lock down a firm diplomatic refusal.",
            utterancePos: 20,
            utteranceTone: 'Corridor Courtesy',
            literalPos: 89,
            literalTone: 'Absolute Refusal',
            surfaceSummary: "Thanks the envoy for pragmatism while sounding 'most reluctant' to stretch the mandate.",
            subtextSummary: 'No secret side-letters: that exemption is completely off the table.'
        },
        s6c: {
            pragmaticCategory: 'tactful_critique',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Editorial Board Review',
            deviceFamily: 'British Idiom',
            pragmaticFunction: "Pairs 'rather' with 'leaves a lot to be desired' to brand a weak manuscript inadequate without blunt insult.",
            utterancePos: 22,
            utteranceTone: 'Editorial Polish',
            literalPos: 88,
            literalTone: 'Unpublishable as Submitted',
            surfaceSummary: "Concedes the chapters 'read handsomely enough' before noting the book 'leaves rather a lot to be desired'.",
            subtextSummary: 'Stapling old articles together does not make a monograph; hold typesetting.'
        },
        s6d: {
            pragmaticCategory: 'understatement',
            domain: 'diplomatic',
            domainLabel: 'Diplomatic',
            venue: 'Treaty Summit Corridor',
            deviceFamily: 'Diplomatic Understatement',
            pragmaticFunction: "Shrinks a heated corridor clash into 'a modest divergence of views' to preserve overnight negotiating space.",
            utterancePos: 14,
            utteranceTone: 'Corridor Restraint',
            literalPos: 89,
            literalTone: 'Bitter Quota Standoff',
            surfaceSummary: "Notes calmly that 'a modest divergence of views' has emerged on the maps.",
            subtextSummary: 'Both delegations shouted across the table and the quota talks are on thin ice.'
        },
        s6e: {
            pragmaticCategory: 'high_stakes_pushback',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Doctoral Viva Defence',
            deviceFamily: 'Modal Pushback',
            pragmaticFunction: "Exaggerated gentleness ('Might I gently direct your attention') exposes a glaring gap in prior scholarship.",
            utterancePos: 13,
            utteranceTone: 'Icy Gentleness',
            literalPos: 93,
            literalTone: 'Originality Claim Demolished',
            surfaceSummary: "Asks mildly 'Might I gently direct your attention' to a 2016 book on the same rolls.",
            subtextSummary: 'Your claim to be first is false; you missed the landmark study in your own field.'
        },
        s6f: {
            pragmaticCategory: 'academic_hedging',
            domain: 'academic',
            domainLabel: 'Academic',
            venue: 'Editorial Board Review',
            deviceFamily: 'Academic Hedge',
            pragmaticFunction: "Softens a hard print veto into 'would feel rather uneasy' so standards hold without needless friction.",
            utterancePos: 25,
            utteranceTone: 'Polite Publication Freeze',
            literalPos: 87,
            literalTone: 'Hard Print Veto',
            surfaceSummary: "Praises clear prose before adding the board 'would feel rather uneasy about going to press'.",
            subtextSummary: 'This essay will not go to print until every appendix figure is verified.'
        }
    };

    function getProfile(ex) {
        if (ex && PRAGMATIC_PROFILES[ex.id]) {
            return PRAGMATIC_PROFILES[ex.id];
        }
        const actDomains = {
            1: { pragmaticCategory: 'understatement', domain: 'boardroom', domainLabel: 'Boardroom', venue: 'British Understatement' },
            2: { pragmaticCategory: 'polite_refusal', domain: 'diplomatic', domainLabel: 'Diplomatic', venue: 'Press Briefing' },
            3: { pragmaticCategory: 'academic_hedging', domain: 'academic', domainLabel: 'Academic', venue: 'Peer Review' },
            4: { pragmaticCategory: 'high_stakes_pushback', domain: 'diplomatic', domainLabel: 'Diplomatic', venue: 'High-Stakes Fencing' },
            5: { pragmaticCategory: 'tactful_critique', domain: 'boardroom', domainLabel: 'Boardroom', venue: 'Peer Review & Negotiation' },
            6: { pragmaticCategory: 'academic_hedging', domain: 'academic', domainLabel: 'Academic', venue: 'Academic Viva & Diplomatic Summit' }
        };
        const base = actDomains[ex && ex.act] || actDomains[1];
        return {
            ...base,
            deviceFamily: 'Pragmatic Hedge',
            pragmaticFunction: 'Cushions a firm verdict behind calm British register.',
            utterancePos: 24,
            utteranceTone: 'Hedged Surface',
            literalPos: 86,
            literalTone: 'Blunt Core',
            surfaceSummary: 'Maintains polite composure on the surface.',
            subtextSummary: 'Delivers a clear underlying pushback.'
        };
    }

    function createEmptyCategoryStats() {
        const stats = Object.create(null);
        PRAGMATIC_CATEGORIES.forEach((cat) => {
            stats[cat.key] = { attempts: 0, clean: 0 };
        });
        return stats;
    }

    function zoneLabelForPos(pos) {
        if (pos <= 33) return 'Heavily Hedged / Frosty';
        if (pos <= 66) return 'Warm / Diplomatic';
        return 'Blunt';
    }

    /* ---------------- STATE ---------------- */
    let state = {
        currentIdx: 0,
        streak: 0,
        dailyStreak: 0,
        lastDailyDate: '',
        lastDailyGrid: '',
        solvedIds: [],
        missedIds: [],
        categoryStats: createEmptyCategoryStats(),
        playerName: '',
        soundEnabled: true
    };

    let currentExchange = D.allExchanges[0];
    let scalpelFound = false;
    let meaningSolved = false;
    let phase2Solved = false;
    let scalpelWrongClicks = 0;
    let meaningWrongClicks = 0;
    let phase2Mistakes = 0;
    let hintsUsed = 0;
    let modelRevealedBeforeSolve = false;

    let slotAssignments = [];
    let bankChips = [];
    let targetedSlot = null;

    let dailyActive = false;
    let dailyData = null;
    let dailyStep = 0;
    let dailyResults = [];

    let duelActive = false;
    let duelSpec = null;
    let duelStep = 0;
    let duelResults = [];
    let duelElapsedMs = 0;
    let duelTurnStartedAt = null;
    let duelTimerInterval = null;

    let reviewActive = false;
    let reviewQueue = [];
    let reviewStep = 0;
    let reviewResults = [];

    let campaignResultsMap = Object.create(null);

    let activeRecapMode = null;
    let activeRecapMissedIds = [];
    let activeActClearedNum = null;
    let recapReturnFocus = null;
    let fieldGuideReturnFocus = null;
    let personalBest = {
        bestAccuracy: 0,
        bestStreak: 0,
        exchangesDecoded: 0
    };
    let inSelfTest = false;
    let soundEnabled = true;
    let audioCtx = null;
    let noiseBuffer = null;

    /* ---------------- SCREEN READER ANNOUNCER ---------------- */
    function announceSR(msg) {
        const el = $('sr-live-announcer');
        if (!el || !msg) return;
        el.textContent = '';
        setTimeout(() => {
            if (el) el.textContent = msg;
        }, 20);
    }

    /* ---------------- SUBTLE MUTEABLE WEB AUDIO MICRO-SFX ---------------- */
    function ensureAudioCtx() {
        if (!soundEnabled || inSelfTest) return null;
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        try {
            if (!audioCtx) audioCtx = new Ctx();
            if (audioCtx.state === 'suspended') {
                audioCtx.resume().catch(() => {});
            }
            return audioCtx;
        } catch (_) {
            return null;
        }
    }

    function ensureNoiseBuffer(ctx) {
        if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
        const length = Math.floor(ctx.sampleRate * 0.14);
        const buf = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < length; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.45));
        }
        noiseBuffer = buf;
        return buf;
    }

    function playTone(freq, dur, vol, type = 'sine', delay = 0, freqEnd = null) {
        const ctx = ensureAudioCtx();
        if (!ctx) return;
        try {
            const t = ctx.currentTime + delay;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, t);
            if (freqEnd !== null) {
                osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + dur);
            }
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(vol, t + 0.007);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + dur + 0.025);
        } catch (_) {}
    }

    function playFilteredNoise(filterFreq, filterQ, dur, vol, delay = 0, filterEnd = null) {
        const ctx = ensureAudioCtx();
        if (!ctx) return;
        try {
            const t = ctx.currentTime + delay;
            const src = ctx.createBufferSource();
            src.buffer = ensureNoiseBuffer(ctx);
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(filterFreq, t);
            filter.Q.setValueAtTime(filterQ, t);
            if (filterEnd !== null) {
                filter.frequency.exponentialRampToValueAtTime(Math.max(80, filterEnd), t + dur);
            }
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(vol, t + 0.006);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            src.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            src.start(t);
            src.stop(t + dur + 0.02);
        } catch (_) {}
    }

    function playCeramicBellChime(baseFreq, delay = 0, vol = 0.022) {
        // Refined bone-china teacup / salon bell partials: crystalline fundamental + soft ceramic overtones
        playTone(baseFreq, 0.36, vol, 'sine', delay);
        playTone(baseFreq * 2.0, 0.22, vol * 0.44, 'sine', delay + 0.002);
        playTone(baseFreq * 2.756, 0.14, vol * 0.26, 'sine', delay + 0.004);
    }

    function sfx(kind, meta) {
        if (!soundEnabled || inSelfTest) return;
        if (kind === 'tap') {
            playTone(580, 0.03, 0.018, 'sine', 0, 440);
        } else if (kind === 'stamp') {
            // Crisp wooden rubber-stamp desk thud
            playTone(148, 0.075, 0.052, 'sine', 0, 62);
            playFilteredNoise(260, 1.4, 0.05, 0.032, 0, 120);
        } else if (kind === 'scalpel') {
            playTone(587.33, 0.048, 0.022, 'triangle', 0);
            playCeramicBellChime(1318.51, 0.035, 0.015);
        } else if (kind === 'spotOn') {
            // Stamp thud plus refined ceramic teacup / salon bell chime on clean subtext decode
            const cleanRead = !meta || meta.clean !== false;
            playTone(146, 0.068, 0.04, 'sine', 0, 64);
            playFilteredNoise(260, 1.4, 0.045, 0.025, 0, 130);
            if (cleanRead) {
                playCeramicBellChime(1174.66, 0.03, 0.02);
                playCeramicBellChime(1760.0, 0.105, 0.018);
            } else {
                playTone(587.33, 0.14, 0.024, 'sine', 0.035);
                playTone(880.0, 0.18, 0.02, 'sine', 0.09);
            }
        } else if (kind === 'miss' || kind === 'error') {
            // Soft muted desk tap plus subtle low pulse
            playTone(195, 0.085, 0.032, 'triangle', 0, 128);
            playFilteredNoise(220, 1.8, 0.045, 0.022, 0);
        } else if (kind === 'cardTurn') {
            // Soft paper-folio slide plus delicate parchment corner tick
            playFilteredNoise(1480, 1.2, 0.054, 0.022, 0, 2320);
            playTone(540, 0.022, 0.015, 'triangle', 0.014, 340);
        } else if (kind === 'solve') {
            // Desk stamp thud plus ceramic teacup / salon bell cadence on clean reads
            const isClean = !meta || meta.clean !== false;
            playTone(140, 0.072, 0.044, 'sine', 0, 60);
            playFilteredNoise(240, 1.4, 0.046, 0.028, 0, 120);
            if (isClean) {
                playCeramicBellChime(1046.5, 0.032, 0.02);
                playCeramicBellChime(1318.51, 0.105, 0.02);
                playCeramicBellChime(1567.98, 0.185, 0.022);
            } else {
                playTone(523.25, 0.13, 0.024, 'sine', 0.04);
                playTone(659.25, 0.15, 0.022, 'sine', 0.1);
                playTone(783.99, 0.2, 0.02, 'sine', 0.165);
            }
        }
    }

    function syncAudioToggleUI() {
        const btn = $('audio-toggle');
        const lbl = $('audio-toggle-label');
        if (!btn) return;
        btn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
        if (lbl) {
            lbl.textContent = soundEnabled ? '🔊 Sound On' : '🔇 Muted';
        } else {
            btn.textContent = soundEnabled ? '🔊 Sound On' : '🔇 Muted';
        }
    }

    function toggleAudio(forceState) {
        soundEnabled = typeof forceState === 'boolean' ? forceState : !soundEnabled;
        state.soundEnabled = soundEnabled;
        saveState();
        syncAudioToggleUI();
        if (soundEnabled) sfx('tap');
        announceSR(soundEnabled ? 'Studio sound enabled' : 'Studio sound muted');
    }

    /* ---------------- TELEMETRY & STORAGE ---------------- */
    function trackSubtextEvent(eventName, params) {
        if (inSelfTest) return;
        try {
            if (typeof window.trackFunnelEvent === 'function') {
                window.trackFunnelEvent(eventName, { tool: 'between-the-lines', ...(params || {}) });
            }
        } catch (_) {}
    }

    function ensureState(raw) {
        const out = {
            currentIdx: 0,
            streak: 0,
            dailyStreak: 0,
            lastDailyDate: '',
            lastDailyGrid: '',
            solvedIds: [],
            missedIds: [],
            categoryStats: createEmptyCategoryStats(),
            playerName: '',
            soundEnabled: true
        };
        if (raw && typeof raw === 'object') {
            const idx = parseInt(raw.currentIdx, 10);
            if (!Number.isNaN(idx) && idx >= 0 && idx < D.allExchanges.length) out.currentIdx = idx;
            out.streak = Math.max(0, parseInt(raw.streak, 10) || 0);
            out.dailyStreak = Math.max(0, parseInt(raw.dailyStreak, 10) || 0);
            out.lastDailyDate = typeof raw.lastDailyDate === 'string' ? raw.lastDailyDate : '';
            out.lastDailyGrid = typeof raw.lastDailyGrid === 'string' ? raw.lastDailyGrid : '';
            if (Array.isArray(raw.solvedIds)) {
                out.solvedIds = [...new Set(raw.solvedIds.filter((id) => Boolean(D.findById(id))))];
            }
            if (Array.isArray(raw.missedIds)) {
                out.missedIds = [...new Set(raw.missedIds.filter((id) => Boolean(D.findById(id))))];
            }
            let hasSavedCatStats = false;
            if (raw.categoryStats && typeof raw.categoryStats === 'object') {
                PRAGMATIC_CATEGORIES.forEach((cat) => {
                    const entry = raw.categoryStats[cat.key];
                    if (entry && typeof entry === 'object') {
                        const att = Math.max(0, parseInt(entry.attempts, 10) || 0);
                        const cln = Math.max(0, Math.min(att, parseInt(entry.clean, 10) || 0));
                        out.categoryStats[cat.key] = { attempts: att, clean: cln };
                        if (att > 0) hasSavedCatStats = true;
                    }
                });
            }
            if (!hasSavedCatStats && out.solvedIds.length > 0) {
                out.solvedIds.forEach((id) => {
                    const ex = D.findById(id);
                    if (!ex) return;
                    const catKey = getProfile(ex).pragmaticCategory;
                    if (!out.categoryStats[catKey]) return;
                    out.categoryStats[catKey].attempts += 1;
                    if (!out.missedIds.includes(id)) {
                        out.categoryStats[catKey].clean += 1;
                    }
                });
            }
            if (typeof raw.playerName === 'string') {
                out.playerName = raw.playerName.replace(/[^A-Za-z0-9 _.-]/g, '').trim().slice(0, 18);
            }
            if (typeof raw.soundEnabled === 'boolean') {
                out.soundEnabled = raw.soundEnabled;
            }
        }
        return out;
    }

    function ensurePersonalBest(raw) {
        const out = {
            bestAccuracy: 0,
            bestStreak: Math.max(0, state.streak || 0),
            exchangesDecoded: Math.max(0, Array.isArray(state.solvedIds) ? state.solvedIds.length : 0)
        };
        if (raw && typeof raw === 'object') {
            const acc = parseInt(raw.bestAccuracy, 10);
            if (!Number.isNaN(acc)) out.bestAccuracy = Math.max(0, Math.min(100, acc));
            const st = parseInt(raw.bestStreak, 10);
            if (!Number.isNaN(st)) out.bestStreak = Math.max(out.bestStreak, Math.max(0, st));
            const dec = parseInt(raw.exchangesDecoded, 10);
            if (!Number.isNaN(dec)) out.exchangesDecoded = Math.max(out.exchangesDecoded, Math.max(0, dec));
        }
        return out;
    }

    function loadPersonalBest() {
        try {
            const raw = localStorage.getItem(BEST_STORAGE_KEY);
            personalBest = ensurePersonalBest(raw ? JSON.parse(raw) : null);
        } catch (_) {
            personalBest = ensurePersonalBest(null);
        }
    }

    function savePersonalBest() {
        try {
            localStorage.setItem(BEST_STORAGE_KEY, JSON.stringify({
                bestAccuracy: personalBest.bestAccuracy,
                bestStreak: personalBest.bestStreak,
                exchangesDecoded: personalBest.exchangesDecoded
            }));
        } catch (_) {}
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            state = ensureState(raw ? JSON.parse(raw) : null);
        } catch (_) {
            state = ensureState(null);
        }
        soundEnabled = state.soundEnabled;
        loadPersonalBest();
    }

    function saveState() {
        if (inSelfTest) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (_) {}
    }

    function getLocalIsoDate(dateObj) {
        const d = dateObj || new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }

    function recordStudyDay(dateStr) {
        if (inSelfTest) return;
        const day = /^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || '')) ? String(dateStr) : getLocalIsoDate();
        try {
            const raw = localStorage.getItem(STUDY_DAYS_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            const list = Array.isArray(parsed)
                ? parsed.filter((item) => typeof item === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item))
                : [];
            if (list.indexOf(day) === -1) list.push(day);
            list.sort();
            localStorage.setItem(STUDY_DAYS_KEY, JSON.stringify(list.slice(-30)));
        } catch (_) {}
    }

    /* ---------------- CLEAN SCREENSHARE GUARD ---------------- */
    function isCleanMode(forceClean) {
        if (forceClean === true) return true;
        try {
            if (localStorage.getItem(CLEAN_KEY) === 'true') return true;
        } catch (_) {}
        try {
            if (new URLSearchParams(location.search).get('wl') === '1') return true;
        } catch (_) {}
        return !!(document.body && document.body.classList.contains('gm-clean-screenshare'));
    }

    function syncCleanModeUI(forceClean) {
        const clean = isCleanMode(forceClean);
        if (clean && document.body && !document.body.classList.contains('gm-clean-screenshare')) {
            document.body.classList.add('gm-clean-screenshare');
        } else if (forceClean === false && document.body) {
            document.body.classList.remove('gm-clean-screenshare');
        }
        const strip = $('belfast-desk-strip');
        if (strip) strip.classList.toggle('hidden', clean);
        const bridgeWrap = document.querySelector('[data-course-bridge]');
        if (bridgeWrap) bridgeWrap.classList.toggle('hidden', clean);
        const bridgeCard = $('gm-course-bridge');
        if (bridgeCard) bridgeCard.classList.toggle('hidden', clean);
    }

    /* ---------------- VERDICT STAMP & TONE METER ---------------- */
    function clearVerdictStamp() {
        const wrap = $('verdict-stamp-wrap');
        const stamp = $('verdict-stamp');
        const sub = $('verdict-stamp-sub');
        if (wrap) wrap.classList.add('hidden');
        if (stamp) {
            stamp.textContent = '';
            stamp.className = 'verdict-stamp';
        }
        if (sub) sub.textContent = '';
    }

    function showVerdictStamp(kind, subtitle) {
        const wrap = $('verdict-stamp-wrap');
        const stamp = $('verdict-stamp');
        const sub = $('verdict-stamp-sub');
        if (!wrap || !stamp) return;

        const config = {
            spot_on: { label: 'SPOT ON', cls: 'stamp-spot-on' },
            too_direct: { label: 'TOO DIRECT', cls: 'stamp-too-direct' },
            missed_hedge: { label: 'MISSED THE HEDGE', cls: 'stamp-missed-hedge' }
        }[kind] || { label: 'SPOT ON', cls: 'stamp-spot-on' };

        wrap.classList.remove('hidden');
        stamp.className = `verdict-stamp ${config.cls}`;
        stamp.textContent = config.label;
        if (sub) sub.textContent = subtitle || '';

        if (!inSelfTest) {
            void stamp.offsetWidth;
            stamp.classList.add('stamp-slam');
        }
        announceSR(`Verdict stamp: ${config.label}. ${subtitle || ''}`.trim());
    }

    function updateToneMeter(stage) {
        const panel = $('tone-meter-panel');
        const gapBar = $('tone-gap-bar');
        const mUtterance = $('tone-marker-utterance');
        const mLiteral = $('tone-marker-literal');
        const outUtterance = $('tone-readout-utterance');
        const outLiteral = $('tone-readout-literal');
        const gapSummary = $('tone-gap-summary');
        if (!panel || !currentExchange) return;

        const p = getProfile(currentExchange);
        panel.dataset.state = stage;

        if (stage === 'awaiting') {
            if (mUtterance) {
                mUtterance.classList.remove('is-active');
                mUtterance.style.left = '50%';
            }
            if (mLiteral) {
                mLiteral.classList.remove('is-active');
                mLiteral.style.left = '50%';
            }
            if (gapBar) {
                gapBar.style.left = '50%';
                gapBar.style.width = '0%';
            }
            if (outUtterance) outUtterance.textContent = 'Awaiting scalpel read';
            if (outLiteral) outLiteral.textContent = 'Awaiting subtext decode';
            if (gapSummary) gapSummary.textContent = 'Decode subtext to plot the gap';
            return;
        }

        if (stage === 'surface') {
            if (mUtterance) {
                mUtterance.style.left = `${p.utterancePos}%`;
                mUtterance.classList.add('is-active');
            }
            if (mLiteral) {
                mLiteral.classList.remove('is-active');
                mLiteral.style.left = '50%';
            }
            if (gapBar) {
                gapBar.style.left = `${p.utterancePos}%`;
                gapBar.style.width = '0%';
            }
            if (outUtterance) {
                outUtterance.textContent = `${p.utteranceTone} (${zoneLabelForPos(p.utterancePos)})`;
            }
            if (outLiteral) outLiteral.textContent = 'Select the true meaning above to reveal';
            if (gapSummary) gapSummary.textContent = 'Surface register locked';
            return;
        }

        // Full comparison revealed
        const leftPct = Math.min(p.utterancePos, p.literalPos);
        const widthPct = Math.abs(p.literalPos - p.utterancePos);
        if (mUtterance) {
            mUtterance.style.left = `${p.utterancePos}%`;
            mUtterance.classList.add('is-active');
        }
        if (mLiteral) {
            mLiteral.style.left = `${p.literalPos}%`;
            mLiteral.classList.add('is-active');
        }
        if (gapBar) {
            gapBar.style.left = `${leftPct}%`;
            gapBar.style.width = `${widthPct}%`;
        }
        if (outUtterance) {
            outUtterance.textContent = `${p.utteranceTone} (${zoneLabelForPos(p.utterancePos)})`;
        }
        if (outLiteral) {
            outLiteral.textContent = `${p.literalTone} (${zoneLabelForPos(p.literalPos)})`;
        }
        if (gapSummary) {
            gapSummary.textContent = `Subtext Gap: ${widthPct} pts`;
        }
    }

    /* ---------------- HELPERS ---------------- */
    function shuffleArray(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy;
    }

    function formatClock(sec) {
        const s = Math.max(0, Math.floor(Number(sec) || 0));
        const m = Math.floor(s / 60);
        const rem = String(s % 60).padStart(2, '0');
        return `${m}:${rem}`;
    }

    function previousDaySeed(seedStr) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(seedStr || ''))) return '';
        const [y, m, d] = seedStr.split('-').map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d));
        dt.setUTCDate(dt.getUTCDate() - 1);
        return dt.toISOString().slice(0, 10);
    }

    function currentDuelSeconds() {
        let totalMs = duelElapsedMs;
        if (duelTurnStartedAt !== null) {
            totalMs += Math.max(0, Date.now() - duelTurnStartedAt);
        }
        return Math.round(totalMs / 1000);
    }

    function updateModeBadge() {
        const badge = $('mode-badge');
        const exitBtn = $('exit-mode-btn');
        if (!badge || !exitBtn) return;

        if (duelActive && duelSpec) {
            badge.classList.remove('hidden', 'daily-active', 'review-active');
            exitBtn.classList.remove('hidden');
            badge.textContent = `⚔️ Duel ${duelStep + 1}/${duelSpec.steps.length} · ${formatClock(currentDuelSeconds())}`;
        } else if (dailyActive && dailyData) {
            badge.classList.remove('hidden', 'review-active');
            badge.classList.add('daily-active');
            exitBtn.classList.remove('hidden');
            badge.textContent = `🎲 Daily ${dailyStep + 1}/${dailyData.steps.length}`;
        } else if (reviewActive && reviewQueue.length > 0) {
            badge.classList.remove('hidden', 'daily-active');
            badge.classList.add('review-active');
            exitBtn.classList.remove('hidden');
            badge.textContent = `🔄 Missed Review ${reviewStep + 1}/${reviewQueue.length}`;
        } else {
            badge.classList.add('hidden');
            badge.classList.remove('daily-active', 'review-active');
            exitBtn.classList.add('hidden');
            badge.textContent = '';
        }
    }

    function resumeDuelTimer() {
        if (!duelActive || phase2Solved) return;
        if (duelTurnStartedAt === null) {
            duelTurnStartedAt = Date.now();
        }
        if (!duelTimerInterval && !inSelfTest) {
            duelTimerInterval = setInterval(updateModeBadge, 250);
        }
        updateModeBadge();
    }

    function pauseDuelTimer() {
        if (duelTurnStartedAt !== null) {
            duelElapsedMs += Math.max(0, Date.now() - duelTurnStartedAt);
            duelTurnStartedAt = null;
        }
        if (duelTimerInterval) {
            clearInterval(duelTimerInterval);
            duelTimerInterval = null;
        }
        updateModeBadge();
    }

    function stopDuelTimer() {
        duelTurnStartedAt = null;
        if (duelTimerInterval) {
            clearInterval(duelTimerInterval);
            duelTimerInterval = null;
        }
    }

    function refreshHud() {
        const progressEl = $('hud-progress');
        const streakEl = $('streak-display');
        const reviewPill = $('review-missed-pill');

        if (progressEl) {
            if (duelActive && duelSpec) {
                progressEl.textContent = `Duel ${duelStep + 1}/${duelSpec.steps.length}`;
            } else if (dailyActive && dailyData) {
                progressEl.textContent = `Daily ${dailyStep + 1}/${dailyData.steps.length}`;
            } else if (reviewActive && reviewQueue.length > 0) {
                progressEl.textContent = `Review ${reviewStep + 1}/${reviewQueue.length}`;
            } else {
                progressEl.textContent = `Exchange ${state.currentIdx + 1}/${D.allExchanges.length}`;
            }
        }
        if (streakEl) {
            streakEl.textContent = `🔥 ${state.streak}`;
        }

        if (reviewPill) {
            const missedCount = state.missedIds.length;
            reviewPill.classList.toggle('hidden', missedCount === 0 && !reviewActive);
            reviewPill.textContent = `🔄 Replay Missed (${missedCount})`;
        }

        document.querySelectorAll('#act-jump-bar .act-pill').forEach((btn) => {
            const btnAct = parseInt(btn.dataset.act || '', 10);
            const btnMode = btn.dataset.mode || '';
            let isActive = false;
            if (duelActive) isActive = btnMode === 'duel';
            else if (dailyActive) isActive = btnMode === 'daily';
            else if (reviewActive) isActive = btnMode === 'review';
            else if (!Number.isNaN(btnAct)) isActive = currentExchange && currentExchange.act === btnAct;
            btn.classList.toggle('active', isActive);
        });

        updateModeBadge();
    }

    function setFeedback(el, text, kind) {
        if (!el) return;
        el.textContent = text || '';
        el.className = 'feedback-line' + (kind ? ` is-${kind}` : '');
    }

    /* ---------------- BLUEPRINT & PRAGMATIC DOSSIER PANEL ---------------- */
    function updateBlueprintCard(revealModel) {
        const ex = currentExchange;
        if (!ex) return;
        const p = getProfile(ex);

        if ($('blueprint-device')) $('blueprint-device').textContent = ex.speakerB.scalpelDevice;
        if ($('blueprint-device-family')) $('blueprint-device-family').textContent = p.deviceFamily;
        if ($('blueprint-cefr')) $('blueprint-cefr').textContent = ex.cefr;
        if ($('blueprint-scalpel-quote')) {
            const phrase = ex.speakerB.segments[ex.speakerB.scalpelIndex] || '';
            $('blueprint-scalpel-quote').textContent = `"${phrase}"`;
        }
        if ($('blueprint-pragmatic-fn')) $('blueprint-pragmatic-fn').textContent = p.pragmaticFunction;
        if ($('blueprint-surface-text')) $('blueprint-surface-text').textContent = p.surfaceSummary;
        if ($('blueprint-subtext-text')) $('blueprint-subtext-text').textContent = p.subtextSummary;
        if ($('blueprint-formula')) $('blueprint-formula').textContent = ex.formula;
        if ($('blueprint-note')) $('blueprint-note').textContent = ex.modelNote;

        const fullModel = D.formatReply(ex.replyBefore, ex.targetTokens, ex.replyAfter);
        const showModel = Boolean(phase2Solved || revealModel);
        const modelOut = $('blueprint-model-output');
        const revealBtn = $('btn-reveal-model');
        if (modelOut) {
            modelOut.textContent = showModel ? `✔ Cambridge Model: "${fullModel}"` : '';
            modelOut.classList.toggle('hidden', !showModel);
        }
        if (revealBtn) {
            revealBtn.classList.toggle('hidden', showModel);
        }
    }

    function toggleBlueprint(forceOpen, revealModel) {
        const panel = $('blueprint-panel');
        const btn = $('btn-blueprint');
        if (!panel) return;
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : panel.classList.contains('hidden');
        panel.classList.toggle('hidden', !willOpen);
        if (btn) {
            btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            btn.textContent = willOpen ? '🙈 Hide Structural Blueprint' : '👁️ Reveal Structural Blueprint';
        }
        if (willOpen) {
            updateBlueprintCard(Boolean(revealModel));
        }
    }

    /* ---------------- RENDER EXCHANGE ---------------- */
    function renderExchange(animateTurn) {
        const ex = currentExchange;
        if (!ex) return;

        scalpelFound = false;
        meaningSolved = false;
        phase2Solved = false;
        scalpelWrongClicks = 0;
        meaningWrongClicks = 0;
        phase2Mistakes = 0;
        hintsUsed = 0;
        modelRevealedBeforeSolve = false;
        targetedSlot = null;

        clearVerdictStamp();
        updateToneMeter('awaiting');

        const mainCard = $('main-card');
        if (mainCard && animateTurn && !inSelfTest) {
            mainCard.classList.remove('card-entering');
            void mainCard.offsetWidth;
            mainCard.classList.add('card-entering');
        }

        // Duel or Review target banner
        const banner = $('duel-target-banner');
        if (banner) {
            banner.classList.remove('is-review-banner');
            if (duelActive && duelSpec) {
                banner.classList.remove('hidden');
                if (duelSpec.sec > 0) {
                    const who = duelSpec.by || 'Challenger';
                    banner.textContent = `🎯 Target to beat: ${who} scored ${duelSpec.clean}/${duelSpec.steps.length} Clean in ${formatClock(duelSpec.sec)}`;
                } else {
                    banner.textContent = `⚔️ Custom ${duelSpec.steps.length}-Exchange Duel: set the benchmark!`;
                }
            } else if (reviewActive && reviewQueue.length > 0) {
                banner.classList.remove('hidden');
                banner.classList.add('is-review-banner');
                banner.textContent = `🔄 Missed Exchange Review (${reviewStep + 1}/${reviewQueue.length}): nail a clean read to clear this dossier.`;
            } else {
                banner.classList.add('hidden');
                banner.textContent = '';
            }
        }

        const actInfo = D.acts.find((a) => a.act === ex.act) || D.acts[0];
        const profile = getProfile(ex);

        if ($('exchange-meta-tag')) {
            const globalNum = D.allExchanges.findIndex((item) => item.id === ex.id) + 1;
            const actRoman = ACT_ROMANS[ex.act - 1] || String(ex.act);
            $('exchange-meta-tag').textContent = `ACT ${actRoman} · ${ex.cefr} · EXCHANGE ${globalNum}/${D.allExchanges.length}`;
        }

        const domainBadge = $('context-domain-badge');
        const domainText = $('context-domain-text');
        if (domainBadge) {
            domainBadge.className = `context-badge domain-${profile.domain}`;
        }
        if (domainText) {
            domainText.textContent = `${profile.domainLabel} · ${profile.venue}`;
        }

        if ($('phase-pill')) {
            $('phase-pill').textContent = 'Phase 1 of 2 · Read the Knife';
            $('phase-pill').classList.remove('phase-two-active');
        }
        if ($('exchange-title')) $('exchange-title').textContent = `${ex.title} (${actInfo.shortTitle})`;
        if ($('scene-context')) $('scene-context').textContent = ex.context;
        if ($('speaker-a-name')) $('speaker-a-name').textContent = `Speaker A · ${ex.speakerA.name}`;
        if ($('speaker-a-line')) $('speaker-a-line').textContent = `“${ex.speakerA.line}”`;
        if ($('speaker-b-name')) $('speaker-b-name').textContent = `Speaker B · ${ex.speakerB.name}`;
        if ($('phase1-rubric')) {
            $('phase1-rubric').textContent = `Click or press 1-${ex.speakerB.segments.length} to isolate the exact phrase carrying the subtext.`;
        }

        // Phase 1 segments
        const segWrap = $('speaker-b-segments');
        if (segWrap) {
            segWrap.textContent = '';
            ex.speakerB.segments.forEach((segText, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'phrase-seg';
                btn.dataset.segIdx = String(idx);
                btn.setAttribute('aria-keyshortcuts', String(idx + 1));
                const num = document.createElement('span');
                num.className = 'seg-num';
                num.setAttribute('aria-hidden', 'true');
                num.textContent = String(idx + 1);
                const label = document.createElement('span');
                label.textContent = segText;
                btn.append(num, label);
                btn.addEventListener('click', () => handleSegmentClick(idx, btn));
                segWrap.appendChild(btn);
            });
        }

        if ($('scalpel-badge')) {
            $('scalpel-badge').classList.add('hidden');
            $('scalpel-badge').textContent = '';
        }
        setFeedback($('phase1-feedback'), '', '');

        // Meaning options (1, 2, 3 with A, B, C keyboard aliases preserved)
        const meaningStage = $('meaning-stage');
        const meaningOptsEl = $('meaning-options');
        if (meaningStage) meaningStage.classList.add('hidden');
        setFeedback($('meaning-feedback'), '', '');
        if (meaningOptsEl) {
            meaningOptsEl.textContent = '';
            ex.meanings.forEach((m, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'meaning-btn';
                btn.dataset.meaningIdx = String(idx);
                btn.dataset.kind = m.kind || '';
                btn.dataset.correct = m.correct ? 'true' : 'false';
                btn.setAttribute('aria-keyshortcuts', String(idx + 1));
                const keySpan = document.createElement('span');
                keySpan.className = 'meaning-key';
                keySpan.setAttribute('aria-hidden', 'true');
                keySpan.textContent = String(idx + 1);
                const textSpan = document.createElement('span');
                textSpan.textContent = m.text;
                btn.append(keySpan, textSpan);
                btn.addEventListener('click', () => handleMeaningClick(idx, btn));
                meaningOptsEl.appendChild(btn);
            });
        }

        // Phase 2 setup (hidden until Phase 1 complete)
        if ($('phase2-section')) $('phase2-section').classList.add('hidden');
        if ($('blunt-prompt')) $('blunt-prompt').textContent = `“${ex.bluntPrompt}”`;
        if ($('reply-before')) $('reply-before').textContent = ex.replyBefore || '';
        if ($('reply-after')) $('reply-after').textContent = ex.replyAfter || '';
        setFeedback($('phase2-status'), '', '');

        slotAssignments = new Array(ex.targetTokens.length).fill(null);
        const rawPool = ex.targetTokens
            .map((t, i) => ({ chipId: `t-${i}`, token: t }))
            .concat(ex.distractorTokens.map((t, i) => ({ chipId: `d-${i}`, token: t })));
        bankChips = shuffleArray(rawPool);
        if (bankChips.slice(0, ex.targetTokens.length).every((c, idx) => c.token === ex.targetTokens[idx])) {
            bankChips.reverse();
        }
        renderPhase2Board();

        // Action buttons & blueprint
        if ($('btn-undo')) $('btn-undo').disabled = true;
        if ($('btn-next')) {
            $('btn-next').disabled = true;
            $('btn-next').textContent = getNextButtonLabel();
        }
        toggleBlueprint(false, false);
        refreshHud();

        if (duelActive) {
            resumeDuelTimer();
        }
    }

    function getNextButtonLabel() {
        if (duelActive && duelSpec) {
            return (duelStep >= duelSpec.steps.length - 1)
                ? 'Finish Duel ⚔️'
                : `Next Duel (${duelStep + 2}/${duelSpec.steps.length}) →`;
        }
        if (dailyActive && dailyData) {
            return (dailyStep >= dailyData.steps.length - 1)
                ? 'Finish Daily 5 ✔'
                : `Next Seed (${dailyStep + 2}/${dailyData.steps.length}) →`;
        }
        if (reviewActive && reviewQueue.length > 0) {
            return (reviewStep >= reviewQueue.length - 1)
                ? 'Finish Review ✔'
                : `Next Missed (${reviewStep + 2}/${reviewQueue.length}) →`;
        }
        if (state.currentIdx >= D.allExchanges.length - 1) {
            return `Finish All ${D.allExchanges.length} 🏆`;
        }
        return 'Next Exchange →';
    }

    /* ---------------- PHASE 1 INTERACTIONS ---------------- */
    function handleSegmentClick(idx, btn) {
        if (scalpelFound) return;
        const ex = currentExchange;
        const profile = getProfile(ex);
        if (idx === ex.speakerB.scalpelIndex) {
            scalpelFound = true;
            btn.classList.remove('seg-wrong');
            btn.classList.add('seg-scalpel');
            btn.setAttribute('aria-pressed', 'true');
            document.querySelectorAll('#speaker-b-segments .phrase-seg').forEach((el) => {
                el.disabled = true;
            });
            const badge = $('scalpel-badge');
            if (badge) {
                const rawDev = ex.speakerB.scalpelDevice || '';
                const hasFam = rawDev.toLowerCase().includes(profile.deviceFamily.toLowerCase());
                badge.textContent = hasFam ? `✂️ ${rawDev}` : `✂️ ${profile.deviceFamily} · ${rawDev}`;
                badge.classList.remove('hidden');
            }
            setFeedback($('phase1-feedback'), 'Spot on: you isolated the surgical phrase.', 'success');
            if ($('meaning-stage')) $('meaning-stage').classList.remove('hidden');
            updateToneMeter('surface');
            sfx('scalpel');
        } else {
            scalpelWrongClicks++;
            btn.classList.add('seg-wrong');
            setFeedback($('phase1-feedback'), ex.speakerB.wrongSpanHint, 'error');
            showVerdictStamp('missed_hedge', 'Check which phrase carries the polite shield');
            sfx('miss');
        }
    }

    function handleMeaningClick(idx, btn) {
        if (!scalpelFound || meaningSolved) return;
        const ex = currentExchange;
        const option = ex.meanings[idx];
        if (!option) return;

        if (option.correct) {
            meaningSolved = true;
            btn.classList.add('is-correct');
            document.querySelectorAll('#meaning-options .meaning-btn').forEach((el) => {
                el.disabled = true;
            });
            setFeedback($('meaning-feedback'), option.explanation, 'success');
            if ($('phase-pill')) {
                $('phase-pill').textContent = 'Phase 2 of 2 · Return Serve';
                $('phase-pill').classList.add('phase-two-active');
            }
            if ($('phase2-section')) $('phase2-section').classList.remove('hidden');
            updateToneMeter('revealed');
            showVerdictStamp('spot_on', 'Subtext decoded: now build the surgical reply');
            sfx('spotOn', { clean: scalpelWrongClicks === 0 && meaningWrongClicks === 0 });
        } else {
            meaningWrongClicks++;
            btn.classList.add('is-wrong');
            btn.disabled = true;
            setFeedback($('meaning-feedback'), option.explanation, 'error');
            if (option.kind === 'overread') {
                showVerdictStamp('too_direct', 'Overread: British subtext stops short of blunt threats');
            } else {
                showVerdictStamp('missed_hedge', 'Literal trap: look beneath the polite wording');
            }
            sfx('miss');
        }
    }

    /* ---------------- PHASE 2 SURGICAL FORGE ---------------- */
    function renderPhase2Board() {
        const slotTrack = $('slot-track');
        const bankEl = $('chip-bank');
        const ex = currentExchange;
        if (!slotTrack || !bankEl || !ex) return;

        slotTrack.textContent = '';
        let anyFilled = false;

        slotAssignments.forEach((chipId, sIdx) => {
            const slotBtn = document.createElement('button');
            slotBtn.type = 'button';
            slotBtn.className = 'forge-slot';
            slotBtn.dataset.slotIdx = String(sIdx);
            if (phase2Solved) {
                slotBtn.classList.add('is-solved');
                slotBtn.disabled = true;
            } else if (targetedSlot === sIdx) {
                slotBtn.classList.add('is-targeted');
            }

            if (chipId) {
                anyFilled = true;
                const chip = bankChips.find((c) => c.chipId === chipId);
                slotBtn.textContent = chip ? chip.token : '';
                slotBtn.classList.add('is-filled');
                slotBtn.setAttribute('aria-label', `Slot ${sIdx + 1}: ${chip ? chip.token : ''}. Click to remove`);
            } else {
                slotBtn.textContent = `_${sIdx + 1}_`;
                slotBtn.setAttribute('aria-label', `Empty slot ${sIdx + 1}`);
            }

            slotBtn.addEventListener('click', () => handleSlotClick(sIdx));
            slotTrack.appendChild(slotBtn);
        });

        bankEl.textContent = '';
        const placedIds = new Set(slotAssignments.filter(Boolean));
        let visibleIdx = 0;
        bankChips.forEach((chip) => {
            if (placedIds.has(chip.chipId)) return;
            visibleIdx++;
            const chipBtn = document.createElement('button');
            chipBtn.type = 'button';
            chipBtn.className = 'word-chip';
            chipBtn.dataset.chipId = chip.chipId;
            chipBtn.dataset.token = chip.token;
            if (visibleIdx <= 9) {
                chipBtn.dataset.key = String(visibleIdx);
                chipBtn.setAttribute('aria-keyshortcuts', String(visibleIdx));
                const k = document.createElement('span');
                k.className = 'chip-key';
                k.setAttribute('aria-hidden', 'true');
                k.textContent = String(visibleIdx);
                chipBtn.appendChild(k);
            }
            const t = document.createElement('span');
            t.textContent = chip.token;
            chipBtn.appendChild(t);
            if (phase2Solved) chipBtn.disabled = true;
            chipBtn.addEventListener('click', () => placeChip(chip.chipId));
            bankEl.appendChild(chipBtn);
        });

        if ($('btn-undo')) {
            $('btn-undo').disabled = phase2Solved || !anyFilled;
        }
    }

    function handleSlotClick(slotIdx) {
        if (!meaningSolved || phase2Solved) return;
        if (slotAssignments[slotIdx]) {
            slotAssignments[slotIdx] = null;
            targetedSlot = slotIdx;
            setFeedback($('phase2-status'), '', '');
            sfx('tap');
            renderPhase2Board();
        } else {
            targetedSlot = targetedSlot === slotIdx ? null : slotIdx;
            renderPhase2Board();
        }
    }

    function placeChip(chipId) {
        if (!meaningSolved || phase2Solved) return;
        let dest = (targetedSlot !== null && !slotAssignments[targetedSlot])
            ? targetedSlot
            : slotAssignments.findIndex((x) => x === null);
        if (dest < 0) return;

        slotAssignments[dest] = chipId;
        targetedSlot = null;
        setFeedback($('phase2-status'), '', '');
        sfx('tap');
        renderPhase2Board();

        if (slotAssignments.every((x) => x !== null)) {
            validatePhase2();
        }
    }

    function undoLastChip() {
        if (!meaningSolved || phase2Solved) return false;
        for (let i = slotAssignments.length - 1; i >= 0; i--) {
            if (slotAssignments[i]) {
                slotAssignments[i] = null;
                targetedSlot = null;
                setFeedback($('phase2-status'), '', '');
                sfx('tap');
                renderPhase2Board();
                return true;
            }
        }
        return false;
    }

    function resetCurrentBoard() {
        if (phase2Solved) return;
        if (!meaningSolved) {
            if (!scalpelFound) {
                scalpelWrongClicks = 0;
                document.querySelectorAll('#speaker-b-segments .phrase-seg').forEach((el) => el.classList.remove('seg-wrong'));
                setFeedback($('phase1-feedback'), '', '');
                clearVerdictStamp();
            } else {
                meaningWrongClicks = 0;
                document.querySelectorAll('#meaning-options .meaning-btn').forEach((el) => {
                    el.classList.remove('is-wrong');
                    el.disabled = false;
                });
                setFeedback($('meaning-feedback'), '', '');
                clearVerdictStamp();
            }
            return;
        }
        slotAssignments = new Array(currentExchange.targetTokens.length).fill(null);
        targetedSlot = null;
        setFeedback($('phase2-status'), '', '');
        renderPhase2Board();
    }

    function useHint() {
        if (phase2Solved) return;
        const ex = currentExchange;
        hintsUsed++;
        if (!scalpelFound) {
            setFeedback($('phase1-feedback'), ex.speakerB.wrongSpanHint, 'hint');
            sfx('tap');
            return;
        }
        if (!meaningSolved) {
            setFeedback($('meaning-feedback'), 'Look past surface politeness: pick the interpretation matching the scalpel phrase.', 'hint');
            sfx('tap');
            return;
        }

        const currentTokens = slotAssignments.map((cid) => {
            const c = bankChips.find((item) => item.chipId === cid);
            return c ? c.token : null;
        });
        let firstDiff = ex.targetTokens.findIndex((tok, i) => currentTokens[i] !== tok);
        if (firstDiff < 0) firstDiff = 0;
        const neededToken = ex.targetTokens[firstDiff];

        const chipBtn = Array.from(document.querySelectorAll('#chip-bank .word-chip')).find((b) => b.dataset.token === neededToken);
        if (chipBtn) {
            chipBtn.classList.add('is-hint');
            if (!inSelfTest) {
                setTimeout(() => chipBtn.classList.remove('is-hint'), 2200);
            }
        }
        setFeedback($('phase2-status'), `Hint for slot ${firstDiff + 1}: follow "${ex.formula}"`, 'hint');
        sfx('tap');
    }

    function validatePhase2() {
        const ex = currentExchange;
        const placed = slotAssignments.map((cid) => {
            const c = bankChips.find((item) => item.chipId === cid);
            return c ? c.token : '';
        });

        const isMatch = placed.length === ex.targetTokens.length &&
            placed.every((tok, idx) => tok === ex.targetTokens[idx]);

        const fullModel = D.formatReply(ex.replyBefore, ex.targetTokens, ex.replyAfter);

        if (isMatch) {
            solvePhase2(placed, fullModel);
            return;
        }

        phase2Mistakes++;
        state.streak = 0;
        saveState();
        refreshHud();

        const slotBtns = Array.from(document.querySelectorAll('#slot-track .forge-slot'));
        let firstWrong = -1;
        let trapWord = '';
        placed.forEach((tok, idx) => {
            if (tok !== ex.targetTokens[idx]) {
                if (firstWrong < 0) firstWrong = idx;
                if (slotBtns[idx]) slotBtns[idx].classList.add('is-wrong');
                if (!trapWord && ex.distractorTokens.includes(tok)) trapWord = tok;
            }
        });

        const frame = document.querySelector('.forge-sentence-box');
        if (frame) {
            frame.classList.remove('shake');
            void frame.offsetWidth;
            frame.classList.add('shake');
        }

        const msg = trapWord
            ? `Watch out: "${trapWord}" is a distractor trap. Tap the highlighted slot or press ↩ Undo.`
            : `Slot ${firstWrong + 1} does not quite fit the structure yet. Tap a slot or press ↩ Undo.`;
        setFeedback($('phase2-status'), msg, 'error');
        showVerdictStamp('too_direct', trapWord ? `Distractor "${trapWord}" broke the register` : 'Tighten the grammatical frame');
        sfx('miss');

        if (!inSelfTest) {
            window.CandidateDossier?.recordAttempt({
                category: ex.dossierCategory,
                correct: false,
                game: 'Between the Lines',
                prompt: ex.bluntPrompt,
                keyword: ex.speakerB.scalpelDevice,
                targetAnswer: fullModel,
                userAttempt: D.formatReply(ex.replyBefore, placed, ex.replyAfter),
                explanation: `${ex.formula}: ${ex.modelNote}`
            });
        }
    }

    function solvePhase2(placed, fullModel) {
        if (duelActive) {
            pauseDuelTimer();
        }

        phase2Solved = true;
        const ex = currentExchange;
        const profile = getProfile(ex);

        const isClean = scalpelWrongClicks === 0 &&
            meaningWrongClicks === 0 &&
            phase2Mistakes === 0 &&
            hintsUsed === 0 &&
            !modelRevealedBeforeSolve;
        const totalErrors = scalpelWrongClicks + meaningWrongClicks + phase2Mistakes + hintsUsed + (modelRevealedBeforeSolve ? 1 : 0);
        const stepEmoji = isClean ? '🟩' : (totalErrors <= 1 ? '🟨' : '🟥');

        if (!state.solvedIds.includes(ex.id)) {
            state.solvedIds.push(ex.id);
        }
        if (isClean) {
            state.missedIds = state.missedIds.filter((id) => id !== ex.id);
        } else if (!state.missedIds.includes(ex.id)) {
            state.missedIds.push(ex.id);
        }
        state.streak++;
        const catKey = profile.pragmaticCategory;
        if (catKey && state.categoryStats && state.categoryStats[catKey]) {
            state.categoryStats[catKey].attempts += 1;
            if (isClean) state.categoryStats[catKey].clean += 1;
        }
        personalBest.bestStreak = Math.max(personalBest.bestStreak, state.streak);
        personalBest.exchangesDecoded = Math.max(personalBest.exchangesDecoded + 1, state.solvedIds.length);
        saveState();
        if (!inSelfTest) {
            savePersonalBest();
            const actExs = D.allExchanges.filter((e) => e.act === ex.act);
            if (actExs.length > 0 && actExs.every((e) => state.solvedIds.includes(e.id))) {
                recordStudyDay();
            }
        }
        renderPragmaticProfile('field-guide-pragmatic-profile');

        renderPhase2Board();
        setFeedback($('phase2-status'), `Surgical reply complete: "${fullModel}"`, 'success');
        updateToneMeter('revealed');
        showVerdictStamp(
            'spot_on',
            isClean ? `Clean read (${profile.deviceFamily})` : `Mastered on retry (${profile.deviceFamily})`
        );

        const record = {
            id: ex.id,
            cefr: ex.cefr,
            title: ex.title,
            deviceFamily: profile.deviceFamily,
            sentence: fullModel,
            note: ex.modelNote,
            emoji: stepEmoji,
            clean: isClean
        };

        if (dailyActive && dailyData) {
            dailyResults[dailyStep] = { step: dailyStep + 1, ...record };
        } else if (duelActive && duelSpec) {
            duelResults[duelStep] = { step: duelStep + 1, ...record };
        } else if (reviewActive && reviewQueue.length > 0) {
            reviewResults[reviewStep] = { step: reviewStep + 1, ...record };
        } else {
            campaignResultsMap[ex.id] = record;
        }

        if (!inSelfTest) {
            window.CandidateDossier?.recordAttempt({
                category: ex.dossierCategory,
                correct: phase2Mistakes === 0 && meaningWrongClicks === 0,
                game: 'Between the Lines',
                prompt: ex.bluntPrompt,
                keyword: ex.speakerB.scalpelDevice,
                targetAnswer: fullModel,
                userAttempt: D.formatReply(ex.replyBefore, placed, ex.replyAfter),
                explanation: `${ex.formula}: ${ex.modelNote}`
            });
        }

        trackSubtextEvent('subtext_exchange_solved', {
            act: ex.act,
            id: ex.id,
            cefr: ex.cefr,
            clean: isClean
        });

        toggleBlueprint(true, true);

        if ($('btn-next')) {
            $('btn-next').disabled = false;
            $('btn-next').textContent = getNextButtonLabel();
        }
        refreshHud();
        sfx('solve', { clean: isClean });
    }

    /* ---------------- NAVIGATION & MODES ---------------- */
    function exitSpecialModes() {
        dailyActive = false;
        dailyData = null;
        dailyStep = 0;
        dailyResults = [];

        duelActive = false;
        duelSpec = null;
        duelStep = 0;
        duelResults = [];
        duelElapsedMs = 0;
        stopDuelTimer();

        reviewActive = false;
        reviewQueue = [];
        reviewStep = 0;
        reviewResults = [];

        updateModeBadge();
    }

    function jumpToAct(actNum) {
        exitSpecialModes();
        const idx = D.allExchanges.findIndex((e) => e.act === actNum);
        if (idx >= 0) {
            state.currentIdx = idx;
            currentExchange = D.allExchanges[idx];
            saveState();
            renderExchange(true);
            sfx('cardTurn');
            trackSubtextEvent('subtext_act_jump', { act: actNum });
        }
    }

    function startDailyMode() {
        exitSpecialModes();
        dailyData = D.dailyGauntlet();
        dailyActive = true;
        dailyStep = 0;
        dailyResults = [];
        currentExchange = dailyData.steps[0].exchange;
        toggleDuelDrawer(false);
        renderExchange(true);
        sfx('cardTurn');
        trackSubtextEvent('subtext_mode_started', { mode: 'daily', seed: dailyData.seed });
    }

    function startDuelMode(spec) {
        if (!spec || !Array.isArray(spec.steps) || spec.steps.length < 3) return false;
        exitSpecialModes();
        duelSpec = spec;
        duelActive = true;
        duelStep = 0;
        duelResults = [];
        duelElapsedMs = 0;
        duelTurnStartedAt = null;
        currentExchange = duelSpec.steps[0].exchange;
        toggleDuelDrawer(false);
        renderExchange(true);
        sfx('cardTurn');
        trackSubtextEvent('subtext_mode_started', { mode: 'duel', count: duelSpec.steps.length });
        return true;
    }

    function startMissedReview(idsList) {
        const sourceIds = Array.isArray(idsList) && idsList.length > 0 ? idsList : state.missedIds;
        const uniqueExchanges = [];
        const seen = new Set();
        sourceIds.forEach((id) => {
            if (seen.has(id)) return;
            const ex = D.findById(id);
            if (ex) {
                seen.add(id);
                uniqueExchanges.push(ex);
            }
        });
        if (uniqueExchanges.length === 0) return false;

        exitSpecialModes();
        reviewActive = true;
        reviewQueue = uniqueExchanges;
        reviewStep = 0;
        reviewResults = [];
        currentExchange = reviewQueue[0];
        toggleDuelDrawer(false);
        renderExchange(true);
        sfx('cardTurn');
        trackSubtextEvent('subtext_mode_started', { mode: 'review_missed', count: uniqueExchanges.length });
        return true;
    }

    function nextExchange() {
        if (!phase2Solved) return;

        if (duelActive && duelSpec) {
            if (duelStep < duelSpec.steps.length - 1) {
                duelStep++;
                currentExchange = duelSpec.steps[duelStep].exchange;
                renderExchange(true);
                sfx('cardTurn');
                return;
            }
            openRecapModal('duel');
            return;
        }

        if (dailyActive && dailyData) {
            if (dailyStep < dailyData.steps.length - 1) {
                dailyStep++;
                currentExchange = dailyData.steps[dailyStep].exchange;
                renderExchange(true);
                sfx('cardTurn');
                return;
            }
            openRecapModal('daily');
            return;
        }

        if (reviewActive && reviewQueue.length > 0) {
            if (reviewStep < reviewQueue.length - 1) {
                reviewStep++;
                currentExchange = reviewQueue[reviewStep];
                renderExchange(true);
                sfx('cardTurn');
                return;
            }
            openRecapModal('review');
            return;
        }

        if (state.currentIdx < D.allExchanges.length - 1) {
            const nextEx = D.allExchanges[state.currentIdx + 1];
            if (!inSelfTest && nextEx && currentExchange && nextEx.act !== currentExchange.act) {
                const actExchanges = D.allExchanges.filter((e) => e.act === currentExchange.act);
                const allActDone = actExchanges.every((e) => state.solvedIds.includes(e.id));
                if (allActDone) {
                    activeActClearedNum = currentExchange.act;
                    openRecapModal('act');
                    return;
                }
            }
            state.currentIdx++;
            currentExchange = D.allExchanges[state.currentIdx];
            saveState();
            renderExchange(true);
            sfx('cardTurn');
        } else {
            openRecapModal('campaign');
        }
    }

    /* ---------------- RECAP MODAL & DIAGNOSTIC GATE ---------------- */
    function computeDuelVerdict(cleanCount, totalSec, spec) {
        if (!spec || spec.sec <= 0) return { kind: '', text: '' };
        const opp = spec.by || 'Challenger';
        if (cleanCount > spec.clean) {
            return { kind: 'win', text: `🏆 Victory over ${opp}: ${cleanCount}/${spec.steps.length} Clean beats ${spec.clean}/${spec.steps.length} Clean!` };
        }
        if (cleanCount < spec.clean) {
            return { kind: 'loss', text: `⚔️ Narrow Defeat to ${opp}: ${cleanCount}/${spec.steps.length} Clean vs ${spec.clean}/${spec.steps.length} Clean.` };
        }
        if (totalSec < spec.sec) {
            return { kind: 'win', text: `🏆 Victory on time over ${opp}: both ${cleanCount}/${spec.steps.length} Clean (${formatClock(totalSec)} vs ${formatClock(spec.sec)}).` };
        }
        if (totalSec > spec.sec) {
            return { kind: 'loss', text: `⚔️ Narrow Defeat on time to ${opp}: both ${cleanCount}/${spec.steps.length} Clean (${formatClock(totalSec)} vs ${formatClock(spec.sec)}).` };
        }
        return { kind: '', text: `🤝 Dead Heat with ${opp}: ${cleanCount}/${spec.steps.length} Clean in ${formatClock(totalSec)}.` };
    }

    function getRecapStats(mode) {
        if (mode === 'daily' && dailyData) {
            const steps = dailyResults.filter(Boolean);
            const clean = steps.filter((s) => s.emoji === '🟩').length;
            const missedIds = steps.filter((s) => s.emoji !== '🟩').map((s) => s.id);
            return {
                score: clean,
                maxScore: dailyData.steps.length,
                missedIds,
                grid: steps.map((s) => s.emoji).join(''),
                seed: dailyData.seed,
                ids: dailyData.steps.map((s) => s.id),
                steps
            };
        }
        if (mode === 'duel' && duelSpec) {
            const steps = duelResults.filter(Boolean);
            const clean = steps.filter((s) => s.emoji === '🟩').length;
            const missedIds = steps.filter((s) => s.emoji !== '🟩').map((s) => s.id);
            const sec = currentDuelSeconds();
            return {
                score: clean,
                maxScore: duelSpec.steps.length,
                missedIds,
                grid: steps.map((s) => s.emoji).join(''),
                sec,
                ids: duelSpec.ids,
                verdict: computeDuelVerdict(clean, sec, duelSpec),
                steps
            };
        }
        if (mode === 'review' && reviewQueue.length > 0) {
            const steps = reviewResults.filter(Boolean);
            const clean = steps.filter((s) => s.emoji === '🟩').length;
            const missedIds = steps.filter((s) => s.emoji !== '🟩').map((s) => s.id);
            return {
                score: clean,
                maxScore: reviewQueue.length,
                missedIds,
                grid: steps.map((s) => s.emoji).join(''),
                steps
            };
        }
        if (mode === 'act' && activeActClearedNum) {
            const actExchanges = D.allExchanges.filter((e) => e.act === activeActClearedNum);
            const steps = actExchanges.map((ex) => {
                if (campaignResultsMap[ex.id]) return campaignResultsMap[ex.id];
                const missed = state.missedIds.includes(ex.id);
                const profile = getProfile(ex);
                return {
                    id: ex.id,
                    cefr: ex.cefr,
                    title: ex.title,
                    deviceFamily: profile.deviceFamily,
                    sentence: D.formatReply(ex.replyBefore, ex.targetTokens, ex.replyAfter),
                    note: ex.modelNote,
                    emoji: missed ? '🟨' : '🟩',
                    clean: !missed
                };
            });
            const clean = steps.filter((s) => s.emoji === '🟩').length;
            const missedIds = steps.filter((s) => s.emoji !== '🟩').map((s) => s.id);
            return {
                actNum: activeActClearedNum,
                score: clean,
                maxScore: actExchanges.length,
                missedIds,
                grid: steps.map((s) => s.emoji).join(''),
                steps
            };
        }
        const steps = Object.values(campaignResultsMap);
        const solvedCount = state.solvedIds.length;
        const missedIds = state.missedIds.slice();
        return {
            score: solvedCount,
            maxScore: D.allExchanges.length,
            missedIds,
            grid: '',
            steps
        };
    }

    function renderRecapMetrics(stats) {
        const metricsEl = $('recap-metrics');
        if (!metricsEl) return;
        metricsEl.textContent = '';

        const total = Math.max(1, stats.maxScore);
        const cleanCount = stats.score;
        const missedCount = stats.missedIds.length;
        const accuracy = Math.round((cleanCount / total) * 100);

        const tiles = [
            { label: 'Clean Reads', val: `${cleanCount}/${stats.maxScore}`, cls: 'is-clean' },
            { label: 'Missed Exchanges', val: String(missedCount), cls: missedCount > 0 ? 'is-missed' : 'is-clean' },
            { label: 'Clean Accuracy', val: `${accuracy}%`, cls: '' }
        ];

        tiles.forEach((tile) => {
            const box = document.createElement('div');
            box.className = `recap-metric-tile ${tile.cls}`.trim();
            const lbl = document.createElement('span');
            lbl.className = 'recap-metric-label';
            lbl.textContent = tile.label;
            const val = document.createElement('strong');
            val.className = 'recap-metric-val';
            val.textContent = tile.val;
            box.append(lbl, val);
            metricsEl.appendChild(box);
        });
        metricsEl.classList.remove('hidden');
    }

    function renderRecapPersonalBest(isNewBest) {
        const box = $('recap-personal-best');
        if (!box) return;
        box.textContent = '';

        const head = document.createElement('div');
        head.className = 'pb-head';
        const kicker = document.createElement('span');
        kicker.className = 'pb-kicker';
        kicker.textContent = 'Personal Best Record';
        head.appendChild(kicker);
        if (isNewBest) {
            const badge = document.createElement('span');
            badge.className = 'pb-badge';
            badge.textContent = 'New Best';
            head.appendChild(badge);
        }

        const grid = document.createElement('div');
        grid.className = 'pb-grid';
        const items = [
            { label: 'Best Accuracy', val: `${personalBest.bestAccuracy}%` },
            { label: 'Best Streak', val: `🔥 ${personalBest.bestStreak}` },
            { label: 'Exchanges Decoded', val: String(personalBest.exchangesDecoded) }
        ];
        items.forEach((it) => {
            const stat = document.createElement('div');
            stat.className = 'pb-stat';
            const lbl = document.createElement('span');
            lbl.className = 'pb-stat-label';
            lbl.textContent = it.label;
            const val = document.createElement('strong');
            val.className = 'pb-stat-val';
            val.textContent = it.val;
            stat.append(lbl, val);
            grid.appendChild(stat);
        });

        box.append(head, grid);
        box.classList.remove('hidden');
    }

    /* ---------------- LIVE PRAGMATIC INTUITION PROFILE ---------------- */
    function renderPragmaticProfile(containerId, opts) {
        const container = $(containerId);
        if (!container) return;
        container.textContent = '';

        const roundCategorySet = new Set();
        if (opts && Array.isArray(opts.steps)) {
            opts.steps.forEach((st) => {
                const ex = D.findById(st.id);
                if (ex) {
                    const p = getProfile(ex);
                    if (p && p.pragmaticCategory) roundCategorySet.add(p.pragmaticCategory);
                }
            });
        }

        let totalAttempts = 0;
        let totalClean = 0;
        let weakest = null;

        const rowsData = PRAGMATIC_CATEGORIES.map((cat) => {
            const st = (state.categoryStats && state.categoryStats[cat.key]) || { attempts: 0, clean: 0 };
            const attempts = Math.max(0, st.attempts || 0);
            const clean = Math.max(0, Math.min(attempts, st.clean || 0));
            const pct = attempts > 0 ? Math.round((clean / attempts) * 100) : 0;
            totalAttempts += attempts;
            totalClean += clean;
            if (attempts > 0 && (!weakest || pct < weakest.pct)) {
                weakest = { label: cat.label, pct, attempts };
            }
            return {
                key: cat.key,
                label: cat.label,
                attempts,
                clean,
                pct,
                inRound: roundCategorySet.has(cat.key)
            };
        });

        const overallPct = totalAttempts > 0 ? Math.round((totalClean / totalAttempts) * 100) : 0;

        const head = document.createElement('div');
        head.className = 'pp-head';

        const headLeft = document.createElement('div');
        headLeft.className = 'pp-head-left';

        const kicker = document.createElement('span');
        kicker.className = 'pp-kicker';
        kicker.textContent = 'Pragmatic Intuition Profile';

        const title = document.createElement('h3');
        title.className = 'pp-title';
        title.textContent = '5 British Pragmatic Moves';

        headLeft.append(kicker, title);

        const pill = document.createElement('span');
        pill.className = 'pp-summary-pill' + (totalAttempts > 0 && overallPct >= 80 ? ' is-sharp' : '');
        pill.textContent = totalAttempts > 0
            ? `${totalClean}/${totalAttempts} Clean · ${overallPct}%`
            : 'Live Calibration';

        head.append(headLeft, pill);

        const rowsWrap = document.createElement('div');
        rowsWrap.className = 'pp-rows';

        rowsData.forEach((row) => {
            const rowEl = document.createElement('div');
            rowEl.className = 'pp-row';
            rowEl.dataset.category = row.key;

            const top = document.createElement('div');
            top.className = 'pp-row-top';

            const nameWrap = document.createElement('span');
            nameWrap.className = 'pp-row-name-wrap';

            const nameEl = document.createElement('span');
            nameEl.className = 'pp-row-name';
            nameEl.textContent = row.label;
            nameWrap.appendChild(nameEl);

            if (row.inRound) {
                const tag = document.createElement('span');
                tag.className = 'pp-round-tag';
                tag.textContent = 'This Run';
                nameWrap.appendChild(tag);
            }

            const toneCls = row.attempts === 0
                ? ''
                : (row.pct >= 80 ? 'tone-strong' : (row.pct >= 50 ? 'tone-mid' : 'tone-focus'));

            const scoreEl = document.createElement('span');
            scoreEl.className = `pp-row-score ${toneCls}`.trim();
            scoreEl.textContent = row.attempts > 0
                ? `${row.clean}/${row.attempts} · ${row.pct}%`
                : 'Not tested yet';

            top.append(nameWrap, scoreEl);

            const track = document.createElement('div');
            track.className = 'pp-track';
            track.setAttribute('role', 'progressbar');
            track.setAttribute('aria-label', `${row.label} accuracy`);
            track.setAttribute('aria-valuemin', '0');
            track.setAttribute('aria-valuemax', '100');
            track.setAttribute('aria-valuenow', String(row.pct));

            const fill = document.createElement('div');
            fill.className = `pp-fill ${toneCls}`.trim();
            fill.style.width = `${row.attempts > 0 ? Math.max(4, row.pct) : 0}%`;

            track.appendChild(fill);
            rowEl.append(top, track);
            rowsWrap.appendChild(rowEl);
        });

        const foot = document.createElement('p');
        foot.className = 'pp-footnote';
        if (totalAttempts === 0) {
            foot.textContent = 'Complete exchanges to map your accuracy across all five British pragmatic moves.';
        } else if (weakest && weakest.pct < 80) {
            foot.textContent = `Desk focus: sharpen ${weakest.label} (${weakest.pct}% clean so far) for steadier C1/C2 reading.`;
        } else {
            foot.textContent = 'Consistent read across tested categories: keep an eye out for subtle modal softeners and ironic praise.';
        }

        container.append(head, rowsWrap, foot);
    }

    function openRecapModal(mode) {
        const modal = $('recap-modal');
        if (!modal) return;
        activeRecapMode = mode;
        recapReturnFocus = document.activeElement;

        const heading = $('recap-heading');
        const summary = $('recap-summary');
        const verdictEl = $('recap-verdict');
        const listEl = $('recap-step-list');
        const copyDailyBtn = $('btn-copy-daily');
        const copyDuelBtn = $('btn-copy-duel');
        const replayMissedBtn = $('btn-replay-missed');
        const closeRecapBtn = $('btn-close-recap');
        const sealEl = $('recap-victory-seal');
        const sealEyebrow = $('recap-seal-eyebrow');
        const sealTitle = $('recap-seal-title');
        const panelEl = modal.querySelector('.recap-panel');

        const stats = getRecapStats(mode);
        activeRecapMissedIds = stats.missedIds.slice();
        const prevBestAcc = personalBest.bestAccuracy;
        const prevBestStreak = personalBest.bestStreak;

        let roundAccuracy = Math.round((stats.score / Math.max(1, stats.maxScore)) * 100);
        if (mode === 'campaign') {
            if (stats.steps.length > 0) {
                const cleanSession = stats.steps.filter((s) => s.clean).length;
                roundAccuracy = Math.round((cleanSession / stats.steps.length) * 100);
            } else if (state.solvedIds.length > 0) {
                const cleanStored = Math.max(0, state.solvedIds.length - state.missedIds.length);
                roundAccuracy = Math.round((cleanStored / state.solvedIds.length) * 100);
            } else {
                roundAccuracy = 0;
            }
        }
        const isNewBest = roundAccuracy > prevBestAcc || state.streak > prevBestStreak;
        personalBest.bestAccuracy = Math.max(personalBest.bestAccuracy, roundAccuracy);
        personalBest.bestStreak = Math.max(personalBest.bestStreak, state.streak);
        personalBest.exchangesDecoded = Math.max(personalBest.exchangesDecoded, state.solvedIds.length);
        savePersonalBest();
        if (stats.score > 0 || (stats.steps && stats.steps.length > 0)) recordStudyDay();

        const romans = ACT_ROMANS;
        const isCleanSweep = stats.maxScore > 0 && stats.missedIds.length === 0 && (mode === 'campaign' ? roundAccuracy === 100 : stats.score >= stats.maxScore);
        if (sealEl) {
            sealEl.classList.remove('is-stamped', 'seal-clean-sweep', 'seal-personal-best', 'seal-act-clear', 'is-shimmer');
            if (panelEl) panelEl.classList.remove('is-celebration');

            if (isCleanSweep) {
                if (sealEyebrow) {
                    const scope = mode === 'act' ? `Act ${romans[(stats.actNum || 1) - 1] || stats.actNum}` : (mode === 'daily' ? 'Daily 5' : (mode === 'duel' ? '5-Exchange Duel' : (mode === 'review' ? 'Missed Review' : 'Full Dossier')));
                    sealEyebrow.textContent = `100% Clean Read · ${scope}`;
                }
                if (sealTitle) sealTitle.textContent = 'CLEAN SWEEP · DOSSIER SEALED';
                sealEl.classList.remove('hidden');
                void sealEl.offsetWidth;
                sealEl.classList.add('seal-clean-sweep', 'is-stamped', 'is-shimmer');
                if (panelEl) panelEl.classList.add('is-celebration');
            } else if (isNewBest && roundAccuracy > 0) {
                if (sealEyebrow) sealEyebrow.textContent = `Best Accuracy ${personalBest.bestAccuracy}% · Streak ${personalBest.bestStreak}`;
                if (sealTitle) sealTitle.textContent = 'NEW PERSONAL BEST · RECORD SET';
                sealEl.classList.remove('hidden');
                void sealEl.offsetWidth;
                sealEl.classList.add('seal-personal-best', 'is-stamped', 'is-shimmer');
                if (panelEl) panelEl.classList.add('is-celebration');
            } else if (mode === 'act' || mode === 'campaign') {
                const actScope = mode === 'act' ? `Act ${romans[(stats.actNum || 1) - 1] || stats.actNum}` : `All ${D.acts.length} Acts`;
                if (sealEyebrow) sealEyebrow.textContent = `${actScope} · ${roundAccuracy}% Clean`;
                if (sealTitle) sealTitle.textContent = 'ACT CLEARED · DOSSIER FILED';
                sealEl.classList.remove('hidden');
                void sealEl.offsetWidth;
                sealEl.classList.add('seal-act-clear', 'is-stamped', 'is-shimmer');
                if (panelEl) panelEl.classList.add('is-celebration');
            } else {
                sealEl.classList.add('hidden');
            }
        }
        if (closeRecapBtn) closeRecapBtn.textContent = 'Close & Continue';

        if (listEl) listEl.textContent = '';
        if (verdictEl) {
            verdictEl.className = 'recap-verdict hidden';
            verdictEl.textContent = '';
        }

        renderRecapMetrics(stats);
        renderRecapPersonalBest(isNewBest);
        renderPragmaticProfile('recap-pragmatic-profile', { mode, steps: stats.steps });
        renderPragmaticProfile('field-guide-pragmatic-profile');

        if (replayMissedBtn) {
            if (activeRecapMissedIds.length > 0) {
                replayMissedBtn.classList.remove('hidden');
                const n = activeRecapMissedIds.length;
                replayMissedBtn.textContent = `🔄 Replay Missed Exchanges (${n})`;
            } else {
                replayMissedBtn.classList.add('hidden');
            }
        }

        if (mode === 'daily') {
            if (!inSelfTest && state.lastDailyDate !== stats.seed) {
                state.dailyStreak = state.lastDailyDate === previousDaySeed(stats.seed)
                    ? (state.dailyStreak || 0) + 1
                    : 1;
                state.lastDailyDate = stats.seed;
                state.lastDailyGrid = stats.grid;
                saveState();
            }
            if (heading) heading.textContent = `🎲 Daily Subtext Seed (${stats.seed})`;
            if (summary) summary.textContent = `${stats.score}/${stats.maxScore} Clean · ${stats.grid} · Daily Streak: 🔥 ${state.dailyStreak || 1}`;
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) {
                copyDuelBtn.classList.remove('hidden');
                copyDuelBtn.textContent = '⚔️ Challenge a Friend on These 5 Exchanges';
            }
        } else if (mode === 'duel') {
            if (heading) heading.textContent = '⚔️ Subtext Duel Complete';
            if (summary) summary.textContent = `${stats.score}/${stats.maxScore} Clean in ${formatClock(stats.sec)} · ${stats.grid}`;
            if (verdictEl && stats.verdict && stats.verdict.text) {
                verdictEl.classList.remove('hidden');
                if (stats.verdict.kind === 'win') verdictEl.classList.add('verdict-win');
                else if (stats.verdict.kind === 'loss') verdictEl.classList.add('verdict-loss');
                verdictEl.textContent = stats.verdict.text;
            }
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) {
                copyDuelBtn.classList.remove('hidden');
                copyDuelBtn.textContent = '⚔️ Copy Counter-Duel Link';
            }
        } else if (mode === 'review') {
            if (heading) heading.textContent = '🔄 Missed Exchanges Review Complete';
            if (summary) {
                summary.textContent = activeRecapMissedIds.length === 0
                    ? `Clean sweep: ${stats.score}/${stats.maxScore} mastered cleanly · ${stats.grid}`
                    : `${stats.score}/${stats.maxScore} cleared cleanly · ${activeRecapMissedIds.length} still queued for another pass`;
            }
            if (verdictEl && activeRecapMissedIds.length === 0) {
                verdictEl.classList.remove('hidden');
                verdictEl.classList.add('verdict-win');
                verdictEl.textContent = '✔ Every missed exchange in this set is now stamped SPOT ON.';
            }
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) copyDuelBtn.classList.add('hidden');
        } else if (mode === 'act') {
            const actNum = stats.actNum || (currentExchange ? currentExchange.act : 1);
            const actMeta = D.acts.find((a) => a.act === actNum);
            const actRoman = romans[actNum - 1] || String(actNum);
            const nextRoman = romans[actNum] || String(actNum + 1);
            if (heading) heading.textContent = `🏆 Act ${actRoman} Complete: ${actMeta ? actMeta.shortTitle || actMeta.title : 'Pragmatics Dossier'}`;
            if (summary) summary.textContent = `${stats.score}/${stats.maxScore} Clean Reads · ${stats.grid} · Streak: 🔥 ${state.streak}`;
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) copyDuelBtn.classList.add('hidden');
            if (closeRecapBtn) closeRecapBtn.textContent = `Continue to Act ${nextRoman} →`;
        } else {
            if (heading) heading.textContent = `🏆 All ${D.allExchanges.length} Exchanges Complete!`;
            if (summary) summary.textContent = `${stats.score}/${stats.maxScore} Exchanges Mastered across ${D.acts.length} Acts · Clean Streak: 🔥 ${state.streak}`;
            if (copyDailyBtn) copyDailyBtn.classList.add('hidden');
            if (copyDuelBtn) copyDuelBtn.classList.add('hidden');
        }

        if (listEl) {
            stats.steps.forEach((st) => {
                const row = document.createElement('div');
                row.className = 'recap-step-row' + (st.emoji !== '🟩' ? ' is-missed-row' : '');
                const badge = document.createElement('span');
                badge.className = 'recap-step-badge';
                badge.textContent = `${st.emoji} ${st.cefr}`;
                const body = document.createElement('div');
                body.className = 'recap-step-body';
                if (st.deviceFamily) {
                    const meta = document.createElement('span');
                    meta.className = 'recap-step-meta';
                    meta.textContent = `${st.title} · ${st.deviceFamily}`;
                    body.appendChild(meta);
                }
                const sent = document.createElement('span');
                sent.className = 'recap-step-sentence';
                sent.textContent = st.sentence;
                const note = document.createElement('span');
                note.className = 'recap-step-note';
                note.textContent = st.note;
                body.append(sent, note);
                row.append(badge, body);
                listEl.appendChild(row);
            });
        }

        trackSubtextEvent('subtext_mode_completed', {
            mode,
            score: stats.score,
            maxScore: stats.maxScore
        });

        modal.classList.add('open');
        const firstFocus = (replayMissedBtn && !replayMissedBtn.classList.contains('hidden'))
            ? replayMissedBtn
            : ((copyDuelBtn && !copyDuelBtn.classList.contains('hidden'))
                ? copyDuelBtn
                : ($('btn-open-diagnostic') || $('btn-close-recap')));
        if (firstFocus && !inSelfTest) firstFocus.focus();
    }

    function closeRecapModal(restoreCampaign) {
        const modal = $('recap-modal');
        if (!modal) return;
        const closedMode = activeRecapMode;
        modal.classList.remove('open');
        activeRecapMode = null;

        if (restoreCampaign && closedMode === 'act') {
            activeActClearedNum = null;
            if (state.currentIdx < D.allExchanges.length - 1) {
                state.currentIdx++;
                currentExchange = D.allExchanges[state.currentIdx];
                saveState();
                renderExchange(true);
                sfx('cardTurn');
            }
        } else if (restoreCampaign && (closedMode === 'daily' || closedMode === 'duel' || closedMode === 'review')) {
            exitSpecialModes();
            currentExchange = D.allExchanges[state.currentIdx] || D.allExchanges[0];
            renderExchange(false);
        }
        if (recapReturnFocus && document.contains(recapReturnFocus)) {
            try { recapReturnFocus.focus(); } catch (_) {}
        }
    }

    function copyTextWithFallback(text, onDone) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
        } else {
            fallbackCopy(text, onDone);
        }
    }

    function fallbackCopy(text, onDone) {
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            if (onDone) onDone();
        } catch (_) {}
    }

    let copyToastTimer = null;
    function showCopyToast(message) {
        const toast = $('copy-study-toast');
        if (!toast) return;
        clearTimeout(copyToastTimer);
        toast.textContent = message || 'Copied!';
        toast.classList.add('is-visible');
        copyToastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 2300);
    }

    function stripEmDashes(str) {
        return String(str || '').replace(new RegExp(String.fromCharCode(8212), 'g'), ' - ');
    }

    function buildStudyNotesText(modeOverride) {
        const mode = modeOverride || activeRecapMode || (duelActive ? 'duel' : (dailyActive ? 'daily' : (reviewActive ? 'review' : 'campaign')));
        const stats = getRecapStats(mode);
        const today = new Date().toISOString().slice(0, 10);
        const romans = ACT_ROMANS;
        const curAct = currentExchange ? currentExchange.act : 1;
        const curActMeta = D.acts.find((a) => a.act === (stats.actNum || curAct));
        const modeLabel = mode === 'daily'
            ? `Daily 5 (${stats.seed || today})`
            : (mode === 'duel'
                ? '5-Exchange Duel'
                : (mode === 'review'
                    ? 'Missed Exchanges Review'
                    : (mode === 'act'
                        ? `Act ${romans[(stats.actNum || curAct) - 1] || curAct}: ${curActMeta ? curActMeta.shortTitle || curActMeta.title : ''}`
                        : `Full Campaign (Currently Act ${romans[curAct - 1] || curAct})`)));

        const accPct = stats.maxScore > 0 ? Math.round((stats.score / stats.maxScore) * 100) : 0;
        const missedIds = (stats.missedIds && stats.missedIds.length > 0) ? stats.missedIds : state.missedIds;
        const lines = [
            'Between the Lines | C1/C2 Subtext Study Notes',
            `Mode: ${modeLabel} | Date: ${today}`,
            `Score: ${stats.score}/${stats.maxScore} Clean (${accPct}%) | Personal Best: Best Accuracy ${personalBest.bestAccuracy}%, Best Streak ${personalBest.bestStreak}, Exch. Decoded ${personalBest.exchangesDecoded}`,
            ''
        ];

        if (missedIds.length > 0) {
            lines.push(`Missed or Tricky Exchanges (${missedIds.length}):`);
            missedIds.forEach((id, idx) => {
                const ex = D.findById(id);
                if (!ex) return;
                const profile = getProfile(ex);
                const scalpel = ex.speakerB.segments[ex.speakerB.scalpelIndex] || '';
                const correctMeaning = (ex.meanings.find((m) => m.correct) || {}).text || '';
                const fullReply = D.formatReply(ex.replyBefore, ex.targetTokens, ex.replyAfter);
                lines.push(`${idx + 1}. [${ex.title} | ${ex.cefr} | ${profile.deviceFamily}]`);
                lines.push(`   British Utterance: "${scalpel}"`);
                lines.push(`   True Subtext: ${correctMeaning}`);
                lines.push(`   C1/C2 Surgical Reply: "${fullReply}"`);
                lines.push(`   Formula: ${ex.formula}`);
            });
        } else {
            lines.push('Missed Exchanges: None (Clean Sweep!)');
            const modelSteps = (stats.steps && stats.steps.length > 0)
                ? stats.steps.slice(0, 8)
                : (currentExchange ? [{ id: currentExchange.id }] : []);
            if (modelSteps.length > 0) {
                lines.push('');
                lines.push(`Key C1/C2 Subtext Models Practised (${modelSteps.length}):`);
                modelSteps.forEach((st, idx) => {
                    const ex = D.findById(st.id);
                    if (!ex) return;
                    const profile = getProfile(ex);
                    const scalpel = ex.speakerB.segments[ex.speakerB.scalpelIndex] || '';
                    const fullReply = D.formatReply(ex.replyBefore, ex.targetTokens, ex.replyAfter);
                    lines.push(`${idx + 1}. [${ex.title} | ${ex.cefr} | ${profile.deviceFamily}]`);
                    lines.push(`   Scalpel: "${scalpel}" -> Surgical Reply: "${fullReply}"`);
                    lines.push(`   Formula: ${ex.formula}`);
                });
            }
        }

        lines.push('');
        lines.push('Pragmatic Intuition Profile:');
        PRAGMATIC_CATEGORIES.forEach((cat) => {
            const st = (state.categoryStats && state.categoryStats[cat.key]) || { attempts: 0, clean: 0 };
            const summaryTxt = st.attempts > 0
                ? `${st.clean}/${st.attempts} clean (${Math.round((st.clean / st.attempts) * 100)}%)`
                : 'not tested yet';
            lines.push(`- ${cat.label}: ${summaryTxt}`);
        });

        lines.push('');
        lines.push('Practice Desk: https://garethenglish.com/between-the-lines.html');
        return stripEmDashes(lines.join('\n'));
    }

    function copyStudyNotes(btnId) {
        const mode = activeRecapMode || (duelActive ? 'duel' : (dailyActive ? 'daily' : (reviewActive ? 'review' : 'campaign')));
        const notesText = buildStudyNotesText(mode);
        const btn = $(btnId);
        const origLabel = btn ? btn.dataset.origLabel || btn.textContent : '📋 Copy Study Notes';
        if (btn && !btn.dataset.origLabel) btn.dataset.origLabel = origLabel;

        copyTextWithFallback(notesText, () => {
            if (btn) {
                btn.textContent = '✓ Copied!';
                btn.classList.add('is-copied');
                setTimeout(() => {
                    if (btn) {
                        btn.textContent = origLabel;
                        btn.classList.remove('is-copied');
                    }
                }, 2200);
            }
            showCopyToast('Copied! Subtext study notes ready to paste.');
            trackSubtextEvent('subtext_study_notes_copied', { mode });
        });
    }

    function chunkEmojiGrid(emojis, perRow = 10) {
        if (!Array.isArray(emojis) || emojis.length === 0) return '⬜';
        const rows = [];
        for (let i = 0; i < emojis.length; i += perRow) {
            rows.push(emojis.slice(i, i + perRow).join(''));
        }
        return rows.join('\n');
    }

    function buildShareResultText(modeOverride) {
        const mode = modeOverride || activeRecapMode || (duelActive ? 'duel' : (dailyActive ? 'daily' : (reviewActive ? 'review' : 'campaign')));
        const stats = getRecapStats(mode);
        const today = getLocalIsoDate();
        const romans = ACT_ROMANS;
        const curAct = stats.actNum || (currentExchange ? currentExchange.act : 1);
        const actRoman = romans[curAct - 1] || String(curAct);

        let squares = [];
        if (stats.steps && stats.steps.length > 0) {
            squares = stats.steps.map((s) => s.emoji || (s.clean ? '🟩' : '🟨'));
        } else if (state.solvedIds.length > 0) {
            squares = D.allExchanges
                .filter((e) => state.solvedIds.includes(e.id))
                .map((e) => (state.missedIds.includes(e.id) ? '🟨' : '🟩'));
        }

        const header = mode === 'daily'
            ? `Between the Lines | Daily 5 (${stats.seed || today})`
            : (mode === 'duel'
                ? `Between the Lines | Subtext Duel (${today})`
                : (mode === 'review'
                    ? `Between the Lines | Missed Review (${today})`
                    : (mode === 'act'
                        ? `Between the Lines | Act ${actRoman} (${today})`
                        : `Between the Lines | Full Dossier (${today})`)));

        const accPct = stats.maxScore > 0 ? Math.round((stats.score / stats.maxScore) * 100) : 0;
        const tailMetric = mode === 'daily'
            ? `🔥 ${state.dailyStreak || 1}d Streak`
            : (mode === 'duel'
                ? formatClock(stats.sec)
                : `Streak ${state.streak}`);

        const lines = [
            header,
            chunkEmojiGrid(squares, 10),
            `${stats.score}/${stats.maxScore} Clean · ${accPct}% Precision · ${tailMetric}`,
            `${SHARE_BASE_URL}?daily=1`
        ];
        return stripEmDashes(lines.join('\n'));
    }

    function shareResultCard(btnId) {
        const mode = activeRecapMode || (duelActive ? 'duel' : (dailyActive ? 'daily' : (reviewActive ? 'review' : 'campaign')));
        const shareText = buildShareResultText(mode);
        const btn = $(btnId || 'btn-share-result');
        const origLabel = btn ? (btn.dataset.origLabel || btn.textContent) : '📤 Share Result';
        if (btn && !btn.dataset.origLabel) btn.dataset.origLabel = origLabel;

        copyTextWithFallback(shareText, () => {
            if (btn) {
                btn.textContent = '✓ Copied!';
                btn.classList.add('is-copied');
                setTimeout(() => {
                    if (btn) {
                        btn.textContent = origLabel;
                        btn.classList.remove('is-copied');
                    }
                }, 2200);
            }
            showCopyToast('Result copied!');
            trackSubtextEvent('subtext_share_copied', { kind: mode });
        });
        return shareText;
    }

    function copyDailyResult() {
        shareResultCard('btn-copy-daily');
    }

    function buildDuelUrl(token) {
        if (location.protocol.startsWith('http')) {
            return `${location.origin}${location.pathname}?duel=${encodeURIComponent(token)}`;
        }
        return `${SHARE_BASE_URL}?duel=${encodeURIComponent(token)}`;
    }

    function copyCounterDuelLink() {
        const mode = activeRecapMode === 'daily' ? 'daily' : 'duel';
        const stats = getRecapStats(mode);
        const token = D.encodeDuel({
            ids: stats.ids,
            clean: stats.score,
            sec: stats.sec || 0,
            by: state.playerName
        });
        if (!token) return;
        const url = buildDuelUrl(token);
        const shareText = mode === 'duel'
            ? `Between the Lines Duel · ${stats.score}/${stats.maxScore} Clean in ${formatClock(stats.sec)}\nCan you beat my score?\n${url}`
            : `Between the Lines 5-Exchange Challenge · ${stats.score}/${stats.maxScore} Clean\n${url}`;
        const btn = $('btn-copy-duel');
        copyTextWithFallback(shareText, () => {
            if (btn) {
                btn.textContent = '✓ Duel Link Copied!';
                setTimeout(() => { if (btn) btn.textContent = mode === 'duel' ? '⚔️ Copy Counter-Duel Link' : '⚔️ Challenge a Friend on These 5 Exchanges'; }, 2200);
            }
            trackSubtextEvent('subtext_share_copied', { kind: 'duel' });
        });
    }

    function openDiagnosticFromRecap() {
        const mode = activeRecapMode || 'campaign';
        const stats = getRecapStats(mode);
        closeRecapModal(false);
        if (mode === 'daily' || mode === 'duel' || mode === 'review') {
            exitSpecialModes();
            currentExchange = D.allExchanges[state.currentIdx] || D.allExchanges[0];
            renderExchange(false);
        }

        if (location.protocol.startsWith('http') && typeof window.showDiagnosticGate === 'function') {
            window.showDiagnosticGate({
                gameName: mode === 'daily'
                    ? 'Between the Lines (Daily 5)'
                    : (mode === 'duel' ? 'Between the Lines (Duel)' : `Between the Lines (${D.acts.length} Acts)`),
                score: stats.score,
                maxScore: stats.maxScore,
                category: 'register_shift',
                weakArea: 'C1/C2 Subtext, Hedging & Polite Inversion',
                examImpact: 'In Cambridge C1/C2 Speaking and IELTS Writing, blunt or literal phrasing costs marks in Lexical Resource and Grammatical Range.',
                onReplay: () => {
                    if (mode === 'daily') startDailyMode();
                    else jumpToAct(1);
                }
            });
        } else {
            window.location.href = 'index.html?offer=free_diagnostic_15#cal-booking-box';
        }
    }

    /* ---------------- BRITISH SUBTEXT FIELD GUIDE DRAWER ---------------- */
    function initFieldGuideUI() {
        const list = $('field-guide-list');
        if (!list || !Array.isArray(D.fieldGuide)) return;
        list.textContent = '';

        D.fieldGuide.forEach((move) => {
            const card = document.createElement('article');
            card.className = 'fg-card';

            const top = document.createElement('div');
            top.className = 'fg-card-top';

            const titleGroup = document.createElement('div');
            titleGroup.className = 'fg-title-group';
            const code = document.createElement('span');
            code.className = 'fg-code';
            code.textContent = move.code;
            const name = document.createElement('h3');
            name.className = 'fg-name';
            name.textContent = move.name;
            titleGroup.append(code, name);

            const mech = document.createElement('span');
            mech.className = 'fg-mech';
            mech.textContent = move.mechanism;

            top.append(titleGroup, mech);

            const note = document.createElement('p');
            note.className = 'fg-note';
            note.textContent = move.note;

            const pairsWrap = document.createElement('div');
            pairsWrap.className = 'fg-pairs';

            move.pairs.forEach((pair) => {
                const row = document.createElement('div');
                row.className = 'fg-pair-row';

                const sayCol = document.createElement('div');
                sayCol.className = 'fg-col fg-col-say';
                const sayLbl = document.createElement('span');
                sayLbl.className = 'fg-col-label';
                sayLbl.textContent = 'What They Say';
                const sayTxt = document.createElement('p');
                sayTxt.className = 'fg-col-text';
                sayTxt.textContent = `“${pair.say}”`;
                sayCol.append(sayLbl, sayTxt);

                const meanCol = document.createElement('div');
                meanCol.className = 'fg-col fg-col-mean';
                const meanLbl = document.createElement('span');
                meanLbl.className = 'fg-col-label';
                meanLbl.textContent = 'What They Actually Mean';
                const meanTxt = document.createElement('p');
                meanTxt.className = 'fg-col-text';
                meanTxt.textContent = pair.mean;
                meanCol.append(meanLbl, meanTxt);

                row.append(sayCol, meanCol);
                pairsWrap.appendChild(row);
            });

            card.append(top, note, pairsWrap);
            list.appendChild(card);
        });
        renderPragmaticProfile('field-guide-pragmatic-profile');
    }

    function isFieldGuideOpen() {
        const modal = $('field-guide-modal');
        return Boolean(modal && modal.classList.contains('open'));
    }

    function openFieldGuide() {
        const modal = $('field-guide-modal');
        const btn = $('field-guide-btn');
        if (!modal || modal.classList.contains('open')) return;
        renderPragmaticProfile('field-guide-pragmatic-profile');
        fieldGuideReturnFocus = document.activeElement;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        if (!inSelfTest) {
            sfx('cardTurn');
            const closeBtn = $('btn-close-field-guide');
            if (closeBtn) closeBtn.focus();
        }
        announceSR('British Subtext Field Guide opened');
        trackSubtextEvent('subtext_field_guide_opened');
    }

    function closeFieldGuide() {
        const modal = $('field-guide-modal');
        const btn = $('field-guide-btn');
        if (!modal || !modal.classList.contains('open')) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (!inSelfTest) {
            sfx('tap');
            if (fieldGuideReturnFocus && document.contains(fieldGuideReturnFocus)) {
                try { fieldGuideReturnFocus.focus(); } catch (_) {}
            }
        }
        announceSR('British Subtext Field Guide closed');
    }

    function toggleFieldGuide(forceOpen) {
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !isFieldGuideOpen();
        if (willOpen) openFieldGuide();
        else closeFieldGuide();
    }

    /* ---------------- DUEL FORGE DRAWER ---------------- */
    function initDuelForgeUI() {
        const grid = $('duel-slots-grid');
        if (!grid) return;
        grid.textContent = '';

        const initial = D.duelPreset('c1_random').ids;
        for (let slot = 0; slot < 5; slot++) {
            const field = document.createElement('div');
            field.className = 'duel-slot-field';
            const lbl = document.createElement('label');
            lbl.setAttribute('for', `duel-slot-${slot}`);
            lbl.textContent = `Exchange ${slot + 1}`;
            const sel = document.createElement('select');
            sel.id = `duel-slot-${slot}`;
            sel.className = 'duel-slot-select';

            D.acts.forEach((actMeta) => {
                const grp = document.createElement('optgroup');
                grp.label = actMeta.title;
                D.allExchanges.filter((e) => e.act === actMeta.act).forEach((ex) => {
                    const opt = document.createElement('option');
                    opt.value = ex.id;
                    opt.textContent = `${ex.id.toUpperCase()} · ${ex.title} (${ex.cefr})`;
                    grp.appendChild(opt);
                });
                sel.appendChild(grp);
            });

            sel.value = initial[slot];
            sel.addEventListener('change', updateDuelPreview);
            field.append(lbl, sel);
            grid.appendChild(field);
        }
        updateDuelPreview();
    }

    function getSelectedDuelIds() {
        const sels = Array.from(document.querySelectorAll('#duel-slots-grid .duel-slot-select'));
        return sels.map((s) => s.value);
    }

    function applyDuelPreset(presetKey) {
        const preset = D.duelPreset(presetKey);
        const sels = Array.from(document.querySelectorAll('#duel-slots-grid .duel-slot-select'));
        preset.ids.forEach((id, idx) => {
            if (sels[idx]) sels[idx].value = id;
        });
        setFeedback($('duel-forge-status'), '', '');
        updateDuelPreview();
    }

    function updateDuelPreview() {
        const preview = $('duel-preview-list');
        if (!preview || preview.classList.contains('hidden')) return;
        preview.textContent = '';
        const ids = getSelectedDuelIds();
        ids.forEach((id, idx) => {
            const ex = D.findById(id);
            if (!ex) return;
            const line = document.createElement('div');
            line.textContent = `${idx + 1}. [${ex.cefr}] ${ex.title} → "${D.formatReply(ex.replyBefore, ex.targetTokens, ex.replyAfter)}"`;
            preview.appendChild(line);
        });
    }

    function toggleDuelDrawer(forceOpen) {
        const drawer = $('duel-forge-drawer');
        const btn = $('duel-forge-btn');
        if (!drawer) return;
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : drawer.classList.contains('hidden');
        drawer.classList.toggle('hidden', !willOpen);
        if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    }

    /* ---------------- URL ROUTE HANDLING ---------------- */
    function applyUrlRoute() {
        const params = new URLSearchParams(location.search);

        const duelRaw = params.get('duel');
        if (duelRaw !== null) {
            const decoded = D.decodeDuel(duelRaw);
            if (decoded && startDuelMode(decoded)) {
                trackSubtextEvent('subtext_entry', { entry: 'duel', tier: 'c1' });
                return true;
            }
            currentExchange = D.allExchanges[state.currentIdx] || D.allExchanges[0];
            renderExchange(false);
            setFeedback($('phase1-feedback'), 'That duel link could not be read: loaded Act I instead.', 'error');
            trackSubtextEvent('subtext_entry', { entry: 'duel_invalid', tier: 'c1' });
            return true;
        }

        const isSelfTest = params.get('selftest') === '1';
        const mode = (params.get('mode') || '').toLowerCase();
        if (!isSelfTest && (params.get('daily') === '1' || mode === 'daily')) {
            startDailyMode();
            trackSubtextEvent('subtext_entry', { entry: 'daily', tier: 'c1' });
            return true;
        }

        if (params.has('act')) {
            const actNum = parseInt(params.get('act'), 10);
            if (actNum >= 1 && actNum <= D.acts.length) {
                jumpToAct(actNum);
                trackSubtextEvent('subtext_entry', { entry: `act_${actNum}`, tier: actNum === 1 ? 'b2' : 'c1' });
                return true;
            }
        }

        return false;
    }

    /* ---------------- ?selftest=1 ---------------- */
    function runSelfTest() {
        const out = document.createElement('pre');
        out.id = 'selftest';
        const dataRes = D.dataTests();
        let pass = dataRes.pass;
        const lines = ['BETWEEN THE LINES SELFTEST'].concat(dataRes.lines);

        let savedRawStorage = null;
        let savedBestStorage = null;
        let savedStudyDaysStorage = null;
        try { savedRawStorage = localStorage.getItem(STORAGE_KEY); } catch (_) {}
        try { savedBestStorage = localStorage.getItem(BEST_STORAGE_KEY); } catch (_) {}
        try { savedStudyDaysStorage = localStorage.getItem(STUDY_DAYS_KEY); } catch (_) {}
        const savedStateJson = JSON.stringify(state);
        const savedBestJson = JSON.stringify(personalBest);

        inSelfTest = true;
        exitSpecialModes();

        try {
            let solvedAll = 0;
            for (let idx = 0; idx < D.allExchanges.length; idx++) {
                const ex = D.allExchanges[idx];
                state.currentIdx = idx;
                currentExchange = ex;
                renderExchange(false);

                const segBtns = Array.from(document.querySelectorAll('#speaker-b-segments .phrase-seg'));
                if (segBtns.length !== ex.speakerB.segments.length) {
                    pass = false;
                    lines.push(`FAIL ${ex.id}: expected ${ex.speakerB.segments.length} segments, got ${segBtns.length}`);
                }

                // Test wrong segment first -> MISSED THE HEDGE stamp, then exact scalpel
                const wrongSegIdx = ex.speakerB.scalpelIndex === 0 ? 1 : 0;
                segBtns[wrongSegIdx].click();
                if (scalpelFound || $('verdict-stamp').textContent !== 'MISSED THE HEDGE') {
                    pass = false;
                    lines.push(`FAIL ${ex.id}: wrong segment did not stamp MISSED THE HEDGE`);
                }
                segBtns[ex.speakerB.scalpelIndex].click();
                if (!scalpelFound || $('meaning-stage').classList.contains('hidden')) {
                    pass = false;
                    lines.push(`FAIL ${ex.id}: scalpel click did not reveal meanings`);
                }

                // Click correct meaning -> SPOT ON stamp + Tone Meter revealed
                const correctMeaningBtn = document.querySelector('#meaning-options .meaning-btn[data-correct="true"]');
                if (!correctMeaningBtn) {
                    pass = false;
                    lines.push(`FAIL ${ex.id}: missing correct meaning button`);
                } else {
                    correctMeaningBtn.click();
                }
                if (!meaningSolved || $('phase2-section').classList.contains('hidden') || $('tone-meter-panel').dataset.state !== 'revealed') {
                    pass = false;
                    lines.push(`FAIL ${ex.id}: meaning click did not reveal Phase 2 & Tone Meter`);
                }

                // Assemble targetTokens in Phase 2
                ex.targetTokens.forEach((tok) => {
                    const chipBtn = Array.from(document.querySelectorAll('#chip-bank .word-chip'))
                        .find((b) => b.dataset.token === tok);
                    if (chipBtn) chipBtn.click();
                });

                if (!phase2Solved || $('btn-next').disabled || $('blueprint-panel').classList.contains('hidden')) {
                    pass = false;
                    lines.push(`FAIL ${ex.id}: Phase 2 did not solve cleanly`);
                } else {
                    solvedAll++;
                }
            }

            // Test overread -> TOO DIRECT stamp
            state.currentIdx = 0;
            currentExchange = D.allExchanges[0];
            renderExchange(false);
            document.querySelectorAll('#speaker-b-segments .phrase-seg')[currentExchange.speakerB.scalpelIndex].click();
            const overreadBtn = document.querySelector('#meaning-options .meaning-btn[data-kind="overread"]');
            if (overreadBtn) overreadBtn.click();
            if ($('verdict-stamp').textContent !== 'TOO DIRECT') {
                pass = false;
                lines.push('FAIL overread meaning did not stamp TOO DIRECT');
            }
            document.querySelector('#meaning-options .meaning-btn[data-correct="true"]').click();

            // Test Undo + Hint
            const firstChip = document.querySelector('#chip-bank .word-chip');
            if (firstChip) firstChip.click();
            if (!undoLastChip()) {
                pass = false;
                lines.push('FAIL undoLastChip() did not restore chip');
            }
            useHint();
            if ($('phase2-status').textContent.length === 0) {
                pass = false;
                lines.push('FAIL useHint() produced empty hint');
            }

            // Test Daily 5 mode + Replay Missed Exchanges loop
            startDailyMode();
            if (!dailyActive || !dailyData || dailyData.steps.length !== 5) {
                pass = false;
                lines.push('FAIL startDailyMode() did not load 5 C1/C2 steps');
            }
            const firstDailyEx = currentExchange;
            const wrongDailySeg = firstDailyEx.speakerB.scalpelIndex === 0 ? 1 : 0;
            document.querySelectorAll('#speaker-b-segments .phrase-seg')[wrongDailySeg].click();
            document.querySelectorAll('#speaker-b-segments .phrase-seg')[firstDailyEx.speakerB.scalpelIndex].click();
            document.querySelector('#meaning-options .meaning-btn[data-correct="true"]').click();
            firstDailyEx.targetTokens.forEach((tokWord) => {
                const chipBtn = Array.from(document.querySelectorAll('#chip-bank .word-chip'))
                    .find((b) => b.dataset.token === tokWord);
                if (chipBtn) chipBtn.click();
            });
            openRecapModal('daily');
            const shareCardSample = buildShareResultText('daily');
            if (!shareCardSample.includes('Between the Lines') || !shareCardSample.includes('?daily=1') ||
                shareCardSample.includes(String.fromCharCode(8212)) || !/[🟩🟨🟥]/.test(shareCardSample)) {
                pass = false;
                lines.push('FAIL Share Result Card verification check');
            }
            if ($('btn-replay-missed').classList.contains('hidden')) {
                pass = false;
                lines.push('FAIL Replay Missed button hidden when missed exchange exists');
            }
            $('btn-replay-missed').click();
            if (!reviewActive || reviewQueue.length !== 1 || currentExchange.id !== firstDailyEx.id) {
                pass = false;
                lines.push('FAIL Replay Missed Exchanges loop did not start cleanly');
            }

            // Test Duel mode + timer pause on solve + verdict (including Act VI)
            const tok = D.encodeDuel({ ids: ['s1c', 's2b', 's3b', 's5d', 's6e'], clean: 4, sec: 45, by: 'Rowan' });
            const parsedDuel = D.decodeDuel(tok);
            startDuelMode(parsedDuel);
            if (!duelActive || $('duel-target-banner').classList.contains('hidden') || !$('duel-target-banner').textContent.includes('Rowan')) {
                pass = false;
                lines.push('FAIL startDuelMode() target banner check failed');
            }
            const duelEx = currentExchange;
            document.querySelectorAll('#speaker-b-segments .phrase-seg')[duelEx.speakerB.scalpelIndex].click();
            document.querySelector('#meaning-options .meaning-btn[data-correct="true"]').click();
            duelEx.targetTokens.forEach((tokWord) => {
                const chipBtn = Array.from(document.querySelectorAll('#chip-bank .word-chip'))
                    .find((b) => b.dataset.token === tokWord);
                if (chipBtn) chipBtn.click();
            });
            if (!phase2Solved || duelTurnStartedAt !== null) {
                pass = false;
                lines.push('FAIL duel timer did not pause immediately on solve');
            }
            openRecapModal('duel');
            if (!$('recap-modal').classList.contains('open') || $('btn-copy-duel').classList.contains('hidden')) {
                pass = false;
                lines.push('FAIL duel recap modal check failed');
            }
            // Verify Personal Best persistence and debrief display + 5-category Pragmatic Intuition Profile
            let storedBest = null;
            try { storedBest = JSON.parse(localStorage.getItem(BEST_STORAGE_KEY) || 'null'); } catch (_) {}
            if (!storedBest || typeof storedBest.bestAccuracy !== 'number' || typeof storedBest.bestStreak !== 'number' ||
                typeof storedBest.exchangesDecoded !== 'number' || storedBest.exchangesDecoded < D.allExchanges.length ||
                $('recap-personal-best').classList.contains('hidden')) {
                pass = false;
                lines.push('FAIL Personal Best (gm_subtext_best_v1) persistence or display check failed');
            }
            const recapProfileRows = document.querySelectorAll('#recap-pragmatic-profile .pp-row');
            const recapProfileText = $('recap-pragmatic-profile') ? $('recap-pragmatic-profile').textContent : '';
            const recapCatsOk = recapProfileRows.length === 5 &&
                PRAGMATIC_CATEGORIES.every((c) => recapProfileText.includes(c.label) && (state.categoryStats[c.key].attempts > 0));
            if (!recapCatsOk) {
                pass = false;
                lines.push(`FAIL Debrief Pragmatic Intuition Profile check failed (rows=${recapProfileRows.length})`);
            }
            closeRecapModal(false);

            // Test British Subtext Field Guide drawer (input guard + open + 6 moves + 5 pragmatic profile bars + close)
            const nameInput = $('player-name-input');
            if (nameInput) {
                nameInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'g', bubbles: true }));
                if (isFieldGuideOpen()) {
                    pass = false;
                    lines.push('FAIL G hotkey opened Field Guide while focused in text input');
                }
            }
            openFieldGuide();
            const fgCards = document.querySelectorAll('#field-guide-list .fg-card');
            const fgProfileRows = document.querySelectorAll('#field-guide-pragmatic-profile .pp-row');
            if (!isFieldGuideOpen() || fgCards.length !== 6 || fgProfileRows.length !== 5) {
                pass = false;
                lines.push(`FAIL Field Guide drawer check failed (open=${isFieldGuideOpen()}, cards=${fgCards.length}, profileRows=${fgProfileRows.length})`);
            }
            closeFieldGuide();
            if (isFieldGuideOpen()) {
                pass = false;
                lines.push('FAIL Field Guide drawer did not close cleanly');
            }

            // Test clean screenshare guard helper
            syncCleanModeUI(true);
            if (!$('belfast-desk-strip').classList.contains('hidden')) {
                pass = false;
                lines.push('FAIL clean screenshare guard did not hide #belfast-desk-strip');
            }
            syncCleanModeUI(false);

            lines.push(`(e2e) solved ${solvedAll}/${D.allExchanges.length} exchanges + Tone Meter + Verdict Stamps + Pragmatic Profile (5 categories) + Field Guide (6 moves) + Personal Best + Missed Replay + Daily 5 + Duel timer + WL guard`);
        } catch (err) {
            pass = false;
            lines.push('FAIL runtime error: ' + err.message);
        }

        // Restore clean state without touching real localStorage
        exitSpecialModes();
        inSelfTest = false;
        state = ensureState(JSON.parse(savedStateJson));
        personalBest = ensurePersonalBest(JSON.parse(savedBestJson));
        soundEnabled = state.soundEnabled;
        syncAudioToggleUI();
        try {
            if (savedRawStorage === null) localStorage.removeItem(STORAGE_KEY);
            else localStorage.setItem(STORAGE_KEY, savedRawStorage);
            if (savedBestStorage === null) localStorage.removeItem(BEST_STORAGE_KEY);
            else localStorage.setItem(BEST_STORAGE_KEY, savedBestStorage);
            if (savedStudyDaysStorage === null) localStorage.removeItem(STUDY_DAYS_KEY);
            else localStorage.setItem(STUDY_DAYS_KEY, savedStudyDaysStorage);
        } catch (_) {}
        syncCleanModeUI();
        renderPragmaticProfile('field-guide-pragmatic-profile');
        currentExchange = D.allExchanges[state.currentIdx] || D.allExchanges[0];
        renderExchange(false);

        lines.push(pass ? 'RESULT: PASS' : 'RESULT: FAIL');
        out.textContent = lines.join('\n');
        out.dataset.pass = pass ? 'true' : 'false';
        out.style.cssText = 'white-space:pre-wrap;background:#0f172a;color:#34d399;padding:14px;border-radius:10px;font-family:monospace;font-size:12px;margin:16px auto;max-width:940px;';
        document.body.appendChild(out);
    }

    /* ---------------- BOOT & EVENT WIRING ---------------- */
    document.addEventListener('DOMContentLoaded', () => {
        loadState();
        syncAudioToggleUI();
        syncCleanModeUI();

        try {
            new MutationObserver(() => syncCleanModeUI()).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        } catch (_) {}
        window.addEventListener('storage', (e) => {
            if (e.key === CLEAN_KEY) syncCleanModeUI();
        });

        initDuelForgeUI();
        initFieldGuideUI();

        if ($('field-guide-btn')) {
            $('field-guide-btn').addEventListener('click', () => toggleFieldGuide());
        }
        if ($('btn-close-field-guide')) {
            $('btn-close-field-guide').addEventListener('click', closeFieldGuide);
        }
        if ($('btn-done-field-guide')) {
            $('btn-done-field-guide').addEventListener('click', closeFieldGuide);
        }
        if ($('field-guide-modal')) {
            $('field-guide-modal').addEventListener('click', (e) => {
                if (e.target === $('field-guide-modal')) {
                    closeFieldGuide();
                }
            });
        }

        if ($('player-name-input')) {
            $('player-name-input').value = state.playerName || '';
            $('player-name-input').addEventListener('input', () => {
                state.playerName = $('player-name-input').value.replace(/[^A-Za-z0-9 _.-]/g, '').trim().slice(0, 18);
                saveState();
            });
        }

        if ($('audio-toggle')) {
            $('audio-toggle').addEventListener('click', () => toggleAudio());
        }

        if ($('daily-seed-btn')) $('daily-seed-btn').addEventListener('click', startDailyMode);
        if ($('duel-forge-btn')) $('duel-forge-btn').addEventListener('click', () => toggleDuelDrawer());
        if ($('duel-forge-close')) $('duel-forge-close').addEventListener('click', () => toggleDuelDrawer(false));

        if ($('exit-mode-btn')) {
            $('exit-mode-btn').addEventListener('click', () => {
                exitSpecialModes();
                currentExchange = D.allExchanges[state.currentIdx] || D.allExchanges[0];
                renderExchange(true);
                sfx('cardTurn');
            });
        }

        document.querySelectorAll('#act-jump-bar .act-pill').forEach((btn) => {
            btn.addEventListener('click', () => {
                const actNum = parseInt(btn.dataset.act || '', 10);
                if (!Number.isNaN(actNum)) {
                    jumpToAct(actNum);
                } else if (btn.dataset.mode === 'daily') {
                    startDailyMode();
                } else if (btn.dataset.mode === 'duel') {
                    toggleDuelDrawer();
                } else if (btn.dataset.mode === 'review') {
                    startMissedReview();
                }
            });
        });

        document.querySelectorAll('[data-duel-preset]').forEach((btn) => {
            btn.addEventListener('click', () => applyDuelPreset(btn.dataset.duelPreset));
        });

        if ($('duel-preview-toggle')) {
            $('duel-preview-toggle').addEventListener('click', () => {
                const list = $('duel-preview-list');
                if (!list) return;
                const willShow = list.classList.contains('hidden');
                list.classList.toggle('hidden', !willShow);
                $('duel-preview-toggle').setAttribute('aria-pressed', willShow ? 'true' : 'false');
                $('duel-preview-toggle').textContent = willShow ? '🙈 Hide replies' : '👁️ Show replies';
                updateDuelPreview();
            });
        }

        if ($('btn-copy-instant-duel')) {
            $('btn-copy-instant-duel').addEventListener('click', () => {
                const ids = getSelectedDuelIds();
                if (new Set(ids).size < 3) {
                    setFeedback($('duel-forge-status'), 'Choose at least 3 distinct exchanges for a duel.', 'error');
                    return;
                }
                const uniqueIds = [...new Set(ids)];
                const tok = D.encodeDuel({ ids: uniqueIds, clean: 0, sec: 0, by: state.playerName });
                if (!tok) {
                    setFeedback($('duel-forge-status'), 'Select 3-5 distinct exchanges.', 'error');
                    return;
                }
                const url = buildDuelUrl(tok);
                copyTextWithFallback(url, () => {
                    setFeedback($('duel-forge-status'), '✓ Instant duel link copied!', 'success');
                });
            });
        }

        if ($('btn-start-duel')) {
            $('btn-start-duel').addEventListener('click', () => {
                const ids = [...new Set(getSelectedDuelIds())];
                if (ids.length < 3) {
                    setFeedback($('duel-forge-status'), 'Choose at least 3 distinct exchanges to start.', 'error');
                    return;
                }
                const tok = D.encodeDuel({ ids, clean: 0, sec: 0, by: state.playerName });
                const spec = D.decodeDuel(tok);
                if (spec) startDuelMode(spec);
            });
        }

        if ($('btn-undo')) $('btn-undo').addEventListener('click', undoLastChip);
        if ($('btn-reset')) $('btn-reset').addEventListener('click', resetCurrentBoard);
        if ($('btn-hint')) $('btn-hint').addEventListener('click', useHint);
        if ($('btn-next')) $('btn-next').addEventListener('click', nextExchange);
        if ($('btn-blueprint')) $('btn-blueprint').addEventListener('click', () => toggleBlueprint());
        if ($('btn-reveal-model')) {
            $('btn-reveal-model').addEventListener('click', () => {
                if (!phase2Solved) modelRevealedBeforeSolve = true;
                updateBlueprintCard(true);
                sfx('tap');
            });
        }

        if ($('btn-replay-missed')) {
            $('btn-replay-missed').addEventListener('click', () => {
                const targetIds = activeRecapMissedIds.slice();
                closeRecapModal(false);
                startMissedReview(targetIds);
            });
        }

        if ($('btn-copy-study-notes')) $('btn-copy-study-notes').addEventListener('click', () => copyStudyNotes('btn-copy-study-notes'));
        if ($('btn-share-result')) $('btn-share-result').addEventListener('click', () => shareResultCard('btn-share-result'));
        if ($('btn-copy-guide-notes')) $('btn-copy-guide-notes').addEventListener('click', () => copyStudyNotes('btn-copy-guide-notes'));
        if ($('btn-copy-daily')) $('btn-copy-daily').addEventListener('click', copyDailyResult);
        if ($('btn-copy-duel')) $('btn-copy-duel').addEventListener('click', copyCounterDuelLink);
        if ($('btn-open-diagnostic')) $('btn-open-diagnostic').addEventListener('click', openDiagnosticFromRecap);
        if ($('btn-close-recap')) $('btn-close-recap').addEventListener('click', () => closeRecapModal(true));

        /* ---------------- BELFAST DESK INLINE DRAWER ---------------- */
        function syncSubtextDeskContext() {
            const summaryEl = $('subtext-desk-active-summary');
            const ctxHidden = $('subtext-desk-context-hidden');
            const dossierEl = $('subtext-desk-dossier');
            const ex = currentExchange;
            const actLabel = ex ? `Act ${ex.act} (${ex.cefr}) · ${ex.title}` : 'Between the Lines';
            const scoreLabel = `Solved ${state.solvedIds.length}/${D.allExchanges.length} · Streak ${state.streak}`;
            if (summaryEl) summaryEl.textContent = `${actLabel} · ${scoreLabel}`;
            if (ctxHidden) ctxHidden.value = `${actLabel} | ${scoreLabel}`;
            if (dossierEl) {
                try { dossierEl.value = localStorage.getItem('gm_active_dossier_summary') || ''; } catch (_) {}
            }
        }

        const toggleDeskBtn = $('btn-toggle-subtext-desk');
        const deskDrawer = $('subtext-desk-drawer');
        if (toggleDeskBtn && deskDrawer) {
            toggleDeskBtn.addEventListener('click', () => {
                const willOpen = deskDrawer.classList.contains('hidden');
                deskDrawer.classList.toggle('hidden', !willOpen);
                toggleDeskBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
                if (willOpen) {
                    syncSubtextDeskContext();
                    const msgEl = $('subtext-desk-message');
                    if (msgEl) msgEl.focus();
                }
            });
        }

        const subtextDeskForm = $('subtext-desk-form');
        if (subtextDeskForm) {
            subtextDeskForm.addEventListener('submit', async (e) => {
                if (typeof window.fetch !== 'function' || typeof window.FormData !== 'function') return;
                e.preventDefault();
                if (subtextDeskForm.dataset.submitting === 'true') return;

                const gotcha = subtextDeskForm.querySelector('input[name="_gotcha"]');
                const statusEl = $('subtext-desk-status');
                const submitBtn = $('subtext-desk-submit');
                const origText = submitBtn ? submitBtn.textContent : 'Send to My Desk →';

                if (gotcha && gotcha.value.trim()) {
                    if (statusEl) {
                        statusEl.className = 'desk-form-status is-success';
                        statusEl.textContent = 'Sent to my desk: thank you.';
                    }
                    return;
                }

                syncSubtextDeskContext();
                subtextDeskForm.dataset.submitting = 'true';
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Sending...';
                }
                if (statusEl) {
                    statusEl.className = 'desk-form-status';
                    statusEl.textContent = '';
                }

                try {
                    const res = await fetch(subtextDeskForm.action || 'https://formspree.io/f/mvkgrwvj', {
                        method: 'POST',
                        body: new FormData(subtextDeskForm),
                        headers: { 'Accept': 'application/json' }
                    });
                    if (!res.ok) throw new Error('Request failed');
                    if (statusEl) {
                        statusEl.className = 'desk-form-status is-success';
                        statusEl.textContent = 'Received at my desk in Northern Ireland. I will reply with 2 natural C1/C2 ways to phrase this within 24 hours.';
                    }
                    if (submitBtn) submitBtn.textContent = 'Sent to My Desk ✓';
                    trackSubtextEvent('desk_dropbox_submitted', { tool: 'between_the_lines' });
                } catch (_) {
                    if (statusEl) {
                        statusEl.className = 'desk-form-status is-error';
                        statusEl.innerHTML = 'Something stopped the form from sending. Please try again, or email me at <a href="mailto:gareth@garethenglish.com?subject=Between%20the%20Lines%20Subtext%20Check" style="color:inherit;text-decoration:underline;font-weight:700;">gareth@garethenglish.com</a>.';
                    }
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = origText;
                    }
                } finally {
                    subtextDeskForm.dataset.submitting = 'false';
                }
            });
        }

        // Keyboard shortcuts: 1-6 segments, 1-4 / A-C meanings, 1-9 chips, Backspace undo, H hint, G field guide, M mute, Enter/Space advance
        document.addEventListener('keydown', (e) => {
            if (isFieldGuideOpen()) {
                const fgModal = $('field-guide-modal');
                if (e.key === 'Escape' || (!e.ctrlKey && !e.altKey && !e.metaKey && (e.key === 'g' || e.key === 'G'))) {
                    e.preventDefault();
                    closeFieldGuide();
                    return;
                }
                if (e.key === 'Tab' && fgModal) {
                    const focusables = Array.from(fgModal.querySelectorAll('button:not(.hidden):not([disabled]), a[href]:not(.hidden)'));
                    if (focusables.length > 0) {
                        const first = focusables[0];
                        const last = focusables[focusables.length - 1];
                        if (e.shiftKey && document.activeElement === first) {
                            e.preventDefault();
                            last.focus();
                        } else if (!e.shiftKey && document.activeElement === last) {
                            e.preventDefault();
                            first.focus();
                        }
                    }
                }
                return;
            }
            const modal = $('recap-modal');
            if (modal && modal.classList.contains('open')) {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    closeRecapModal(true);
                    return;
                }
                if (e.key === 'Tab') {
                    const focusables = Array.from(modal.querySelectorAll('button:not(.hidden):not([disabled]), a[href]:not(.hidden)'));
                    if (focusables.length > 0) {
                        const first = focusables[0];
                        const last = focusables[focusables.length - 1];
                        if (e.shiftKey && document.activeElement === first) {
                            e.preventDefault();
                            last.focus();
                        } else if (!e.shiftKey && document.activeElement === last) {
                            e.preventDefault();
                            first.focus();
                        }
                    }
                }
                return;
            }
            if (e.ctrlKey || e.altKey || e.metaKey) return;
            const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;

            if (e.key === 'g' || e.key === 'G') {
                e.preventDefault();
                toggleFieldGuide();
                return;
            }

            if (e.key === 'm' || e.key === 'M') {
                e.preventDefault();
                toggleAudio();
                return;
            }

            if (!scalpelFound && /^[1-6]$/.test(e.key)) {
                const segBtn = document.querySelector(`#speaker-b-segments .phrase-seg[data-seg-idx="${Number(e.key) - 1}"]`);
                if (segBtn) {
                    e.preventDefault();
                    segBtn.click();
                }
                return;
            }
            if (scalpelFound && !meaningSolved && /^[abcABC1234]$/.test(e.key)) {
                const map = { a: 0, b: 1, c: 2, '1': 0, '2': 1, '3': 2, '4': 3 };
                const idx = map[e.key.toLowerCase()];
                const mBtn = document.querySelector(`#meaning-options .meaning-btn[data-meaning-idx="${idx}"]`);
                if (mBtn && !mBtn.disabled) {
                    e.preventDefault();
                    mBtn.click();
                }
                return;
            }
            if (meaningSolved && !phase2Solved && /^[1-9]$/.test(e.key)) {
                const cBtn = document.querySelector(`#chip-bank .word-chip[data-key="${e.key}"]`);
                if (cBtn) {
                    e.preventDefault();
                    cBtn.click();
                }
                return;
            }
            if (meaningSolved && !phase2Solved && e.key === 'Backspace') {
                if (undoLastChip()) e.preventDefault();
                return;
            }
            if ((e.key === 'h' || e.key === 'H') && !phase2Solved) {
                e.preventDefault();
                useHint();
                return;
            }
            if ((e.key === 'Enter' || e.key === ' ') && phase2Solved && $('btn-next') && !$('btn-next').disabled) {
                const isOtherInteractive = (tag === 'BUTTON' || tag === 'A') && e.target !== $('btn-next');
                if (!isOtherInteractive) {
                    e.preventDefault();
                    nextExchange();
                }
            }
        });

        const routed = applyUrlRoute();
        if (!routed) {
            currentExchange = D.allExchanges[state.currentIdx] || D.allExchanges[0];
            renderExchange(false);
            trackSubtextEvent('subtext_entry', { entry: 'direct', tier: currentExchange.act === 1 ? 'b2' : 'c1' });
        }

        if (/[?&]selftest=1\b/.test(location.search)) {
            runSelfTest();
        }
    });
})();
