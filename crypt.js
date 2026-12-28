/* ==========================================================
   Grammar Crypt: 2D game logic, URL router, Daily Seed & Autopsy
   ========================================================== */
(() => {
    'use strict';

    const L = window.CRYPT_LEVELS;
    if (!L) { console.error('crypt-levels.js must be loaded before crypt.js'); return; }

    const lootTable = L.loot;
    const milestonePrizes = L.milestones;   // keys are zero-based floor indexes (4 = Floor 5)
    const bosses = L.bosses;
    const levels = L.floors;

    const XP_PER_RANK = 100;
    const lastLevel = levels.length - 1;
    const BOSS_FLOORS = [4, 9, 14, 19, 24];
    const ACT_START_FLOORS = { 1: 0, 2: 5, 3: 10, 4: 15, 5: 20 };
    const ACT_LABELS = ['Act I · B1', 'Act II · B2', 'Act III · C1', 'Act IV · C1/C2', 'Act V · C2'];
    const ACT_ATMOSPHERES = [
        { act: 1, name: 'Torchlit Cellar', short: 'Act I · B1', embers: ['#facc15', '#f59e0b', '#fde68a', '#fb923c'] },
        { act: 2, name: 'Emerald Library', short: 'Act II · B2', embers: ['#34d399', '#10b981', '#d4a644', '#a7f3d0'] },
        { act: 3, name: 'Cobalt Vault', short: 'Act III · C1', embers: ['#38bdf8', '#60a5fa', '#bae6fd', '#818cf8'] },
        { act: 4, name: 'Crimson Scriptorium', short: 'Act IV · C1/C2', embers: ['#fb7185', '#f43f5e', '#f59e0b', '#fda4af'] },
        { act: 5, name: 'Obsidian Sanctum', short: 'Act V · C2', embers: ['#c084fc', '#a855f7', '#facc15', '#e9d5ff'] }
    ];
    const TIER_START_FLOORS = { b1: 0, b2: 5, c1: 10, c2: 20 };
    const DAILY_SHARE_URL = 'https://garethenglish.com/grammar-crypt.html?daily=1';
    const BOSS_RUSH_SHARE_URL = 'https://garethenglish.com/grammar-crypt.html?bossrush=1';
    const CAMPAIGN_SHARE_URL = 'https://garethenglish.com/grammar-crypt.html';
    const DUEL_SHARE_BASE_URL = 'https://garethenglish.com/grammar-crypt.html';
    const TIER_BAR_DISMISS_KEY = 'gc_tier_bar_dismissed';
    const CRYPT_BEST_KEY = 'gm_crypt_best_v1';
    const RECORDS_KEY = 'gc_personal_records_v1';
    const STUDY_DAYS_KEY = 'gm_study_days_v1';
    const ACTIVE_RELICS_KEY = 'gc_active_relics_v1';
    const MAX_EQUIPPED_RELICS = 2;
    const TOPIC_SHARE_BASE_URL = 'https://garethenglish.com/grammar-crypt.html';
    const BOSS_RUSH_MAX_HEARTS = 3;

    /* ---------------- 5 BESPOKE ILLUSTRATED ANIMATED GOTHIC SVG BOSS PORTRAITS ---------------- */
    const BOSS_ACT_TITLES = {
        1: 'The Goblin of Questions',
        2: 'The Chrono-Wraith',
        3: 'The Inverted Obsidian Sentinel',
        4: 'The Paradox Archon',
        5: 'The Cleft Sovereign Arch-Lich'
    };

    function getBossActNumber(floorIdx) {
        if (floorIdx === 4) return 1;
        if (floorIdx === 9) return 2;
        if (floorIdx === 14) return 3;
        if (floorIdx === 19) return 4;
        if (floorIdx === 24) return 5;
        return Math.min(5, Math.max(1, Math.floor((Number(floorIdx) || 0) / 5) + 1));
    }

    function buildBossPortraitSVG(floorIdx, idPrefix = 'arena') {
        const act = getBossActNumber(floorIdx);
        const p = `${idPrefix}-b${act}`;
        const crackOverlay = `<g class="boss-crack-overlay" fill="none" stroke="#fef08a" stroke-width="2" stroke-linecap="round"><path d="M26 24 L48 46 L42 66 L60 88"/><path d="M94 26 L72 50 L82 70 L66 92"/><path d="M48 46 L72 50"/><path d="M42 66 L22 76"/><path d="M82 70 L98 78"/></g>`;

        if (act === 1) {
            // Act I: The Goblin of Questions (Torchlit Cellar, Brass-Amber & Emerald-Jade)
            return `<svg class="boss-portrait-svg" data-boss-act="1" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                    <radialGradient id="${p}-bg" cx="50%" cy="42%" r="58%">
                        <stop offset="0%" stop-color="#78350f"/>
                        <stop offset="55%" stop-color="#2e150a"/>
                        <stop offset="100%" stop-color="#0d0710"/>
                    </radialGradient>
                    <linearGradient id="${p}-skin" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#84cc16"/>
                        <stop offset="55%" stop-color="#4d7c0f"/>
                        <stop offset="100%" stop-color="#1a2e05"/>
                    </linearGradient>
                    <linearGradient id="${p}-hood" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#7c2d12"/>
                        <stop offset="55%" stop-color="#451a03"/>
                        <stop offset="100%" stop-color="#1c0a04"/>
                    </linearGradient>
                    <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#fef08a"/>
                        <stop offset="55%" stop-color="#f59e0b"/>
                        <stop offset="100%" stop-color="#92400e"/>
                    </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="56" fill="url(#${p}-bg)"/>
                <g class="boss-halo-ring" fill="none">
                    <circle cx="60" cy="60" r="52" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="10 5 3 5" opacity="0.72"/>
                    <circle cx="60" cy="60" r="46" stroke="#fde047" stroke-width="0.9" stroke-dasharray="2 7" opacity="0.5"/>
                    <path d="M60 4 L63 11 L57 11 Z M60 116 L63 109 L57 109 Z M4 60 L11 57 L11 63 Z M116 60 L109 57 L109 63 Z" fill="#facc15" opacity="0.82"/>
                </g>
                <g class="boss-halo-inner" fill="none" stroke="#d97706" stroke-width="1.1" opacity="0.52">
                    <polygon points="60,16 98,38 98,82 60,104 22,82 22,38"/>
                </g>
                <g class="boss-figure">
                    <path d="M22 108 C24 84 36 74 60 74 C84 74 96 84 98 108 Z" fill="url(#${p}-hood)" stroke="#09050c" stroke-width="2.2"/>
                    <path d="M32 79 L60 94 L88 79 L80 105 L40 105 Z" fill="#291007" stroke="#b45309" stroke-width="1.3"/>
                    <path d="M24 55 L11 43 L27 47 L22 62 Z" fill="url(#${p}-skin)" stroke="#09050c" stroke-width="2"/>
                    <path d="M96 55 L109 43 L93 47 L98 62 Z" fill="url(#${p}-skin)" stroke="#09050c" stroke-width="2"/>
                    <path d="M26 64 C24 34 38 20 60 18 C82 20 96 34 94 64 C88 46 78 37 60 36 C42 37 32 46 26 64 Z" fill="url(#${p}-hood)" stroke="#09050c" stroke-width="2.2"/>
                    <path d="M35 48 C35 34 45 28 60 28 C75 28 85 34 85 48 C85 68 74 82 60 84 C46 82 35 68 35 48 Z" fill="url(#${p}-skin)" stroke="#09050c" stroke-width="2.2"/>
                    <path d="M40 44 L54 48 L42 52 Z M80 44 L66 48 L78 52 Z" fill="#1a2e05" opacity="0.8"/>
                    <path d="M56 54 L60 64 L64 54" fill="none" stroke="#1a2e05" stroke-width="2" stroke-linecap="round"/>
                    <path d="M46 69 Q60 77 74 69 Q60 73 46 69 Z" fill="#0d0710" stroke="#1a2e05" stroke-width="1.4"/>
                    <polygon points="51,70 54,74 56,70" fill="#fef9c3"/>
                    <polygon points="64,70 66,74 69,70" fill="#fef9c3"/>
                    <circle cx="71" cy="52" r="9.5" fill="rgba(250,204,21,0.12)" stroke="url(#${p}-gold)" stroke-width="2"/>
                    <path d="M80 57 L88 73" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="2 2"/>
                    <g class="boss-eyes" color="#facc15">
                        <ellipse cx="48" cy="52" rx="5.5" ry="3.8" fill="#fef08a"/>
                        <ellipse cx="71" cy="52" rx="5.5" ry="3.8" fill="#fef08a"/>
                        <ellipse cx="48" cy="52" rx="1.7" ry="3.5" fill="#7c2d12"/>
                        <ellipse cx="71" cy="52" rx="1.7" ry="3.5" fill="#7c2d12"/>
                    </g>
                    <circle cx="60" cy="91" r="8.5" fill="#1c0a04" stroke="url(#${p}-gold)" stroke-width="2"/>
                    <path d="M57.5 88.2 C57.5 86 62.6 86 62.6 88.6 C62.6 90.2 60 90.6 60 92.2 M60 94.6 L60 95.3" fill="none" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/>
                </g>
                <g class="boss-aura-wisps" fill="#fde047">
                    <circle cx="24" cy="30" r="2.2" opacity="0.85"/>
                    <circle cx="96" cy="32" r="1.8" opacity="0.75"/>
                    <circle cx="19" cy="76" r="1.7" opacity="0.65"/>
                    <circle cx="101" cy="74" r="2.1" opacity="0.8"/>
                </g>
                ${crackOverlay}
            </svg>`;
        }

        if (act === 2) {
            // Act II: The Chrono-Wraith (Emerald Library, Spectral Jade & Silver-Gold Hourglass)
            return `<svg class="boss-portrait-svg" data-boss-act="2" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                    <radialGradient id="${p}-bg" cx="50%" cy="44%" r="56%">
                        <stop offset="0%" stop-color="#065f46"/>
                        <stop offset="58%" stop-color="#092420"/>
                        <stop offset="100%" stop-color="#040d0c"/>
                    </radialGradient>
                    <linearGradient id="${p}-cloak" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#34d399" stop-opacity="0.72"/>
                        <stop offset="48%" stop-color="#0f3f3c"/>
                        <stop offset="100%" stop-color="#061717"/>
                    </linearGradient>
                    <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#fef08a"/>
                        <stop offset="55%" stop-color="#d4a644"/>
                        <stop offset="100%" stop-color="#78350f"/>
                    </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="56" fill="url(#${p}-bg)"/>
                <g class="boss-halo-ring" fill="none">
                    <circle cx="60" cy="60" r="52" stroke="#34d399" stroke-width="1.5" stroke-dasharray="7 5" opacity="0.78"/>
                    <circle cx="60" cy="60" r="45" stroke="#d4a644" stroke-width="1.1" opacity="0.58"/>
                    <path d="M60 7 L60 15 M60 105 L60 113 M7 60 L15 60 M105 60 L113 60 M22 22 L28 28 M92 92 L98 98 M98 22 L92 28 M28 92 L22 98" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>
                </g>
                <g class="boss-halo-inner" fill="none" stroke="#6ee7b7" stroke-width="1.2" opacity="0.45">
                    <circle cx="60" cy="60" r="36" stroke-dasharray="14 8"/>
                    <path d="M60 26 L60 60 L82 48" stroke="#fde047" stroke-width="1.4" stroke-linecap="round"/>
                </g>
                <g class="boss-figure">
                    <path d="M23 110 C25 76 32 28 60 16 C88 28 95 76 97 110 C84 100 74 106 60 100 C46 106 36 100 23 110 Z" fill="url(#${p}-cloak)" stroke="#051615" stroke-width="2.2"/>
                    <path d="M36 62 C36 37 46 25 60 25 C74 25 84 37 84 62 C80 76 70 84 60 85 C50 84 40 76 36 62 Z" fill="#041010" stroke="#34d399" stroke-width="1.4"/>
                    <path d="M44 52 C44 40 50 34 60 34 C70 34 76 40 76 52 C76 62 69 72 60 73 C51 72 44 62 44 52 Z" fill="#cbd5e1" opacity="0.22"/>
                    <path d="M51 64 L54 68 L57 65 L60 69 L63 65 L66 68 L69 64" fill="none" stroke="#a7f3d0" stroke-width="1.4" opacity="0.72"/>
                    <g class="boss-eyes" color="#34d399">
                        <path d="M45 50 Q51 45 56 50 Q51 54 45 50 Z" fill="#6ee7b7"/>
                        <path d="M64 50 Q69 45 75 50 Q69 54 64 50 Z" fill="#6ee7b7"/>
                        <circle cx="51" cy="50" r="1.8" fill="#ffffff"/>
                        <circle cx="69" cy="50" r="1.8" fill="#ffffff"/>
                    </g>
                    <g transform="translate(0, 2)">
                        <line x1="50" y1="77" x2="70" y2="77" stroke="url(#${p}-gold)" stroke-width="2.4" stroke-linecap="round"/>
                        <line x1="50" y1="99" x2="70" y2="99" stroke="url(#${p}-gold)" stroke-width="2.4" stroke-linecap="round"/>
                        <path d="M52 78 L68 78 L61.5 88 L68 98 L52 98 L58.5 88 Z" fill="rgba(16,185,129,0.28)" stroke="#fde047" stroke-width="1.5"/>
                        <polygon points="55,80 65,80 60,86" fill="#fde047"/>
                        <polygon points="56,96 64,96 60,91" fill="#6ee7b7"/>
                    </g>
                </g>
                <g class="boss-aura-wisps" fill="#6ee7b7">
                    <path d="M22 46 Q18 38 24 30 Q26 39 22 46 Z" opacity="0.82"/>
                    <path d="M98 44 Q102 36 96 28 Q94 37 98 44 Z" opacity="0.82"/>
                    <circle cx="30" cy="84" r="2" opacity="0.75"/>
                    <circle cx="90" cy="84" r="2" opacity="0.75"/>
                </g>
                ${crackOverlay}
            </svg>`;
        }

        if (act === 3) {
            // Act III: The Inverted Obsidian Sentinel (Cobalt Vault, Obsidian-Sapphire & Crimson Crescent)
            return `<svg class="boss-portrait-svg" data-boss-act="3" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                    <radialGradient id="${p}-bg" cx="50%" cy="42%" r="58%">
                        <stop offset="0%" stop-color="#1e3a8a"/>
                        <stop offset="56%" stop-color="#12102c"/>
                        <stop offset="100%" stop-color="#050712"/>
                    </radialGradient>
                    <linearGradient id="${p}-armor" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#475569"/>
                        <stop offset="48%" stop-color="#1e1b4b"/>
                        <stop offset="100%" stop-color="#090a18"/>
                    </linearGradient>
                    <linearGradient id="${p}-crimson" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#fb7185"/>
                        <stop offset="55%" stop-color="#be123c"/>
                        <stop offset="100%" stop-color="#4c0519"/>
                    </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="56" fill="url(#${p}-bg)"/>
                <g class="boss-halo-ring" fill="none">
                    <circle cx="60" cy="60" r="52" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="14 6 4 6" opacity="0.75"/>
                    <polygon points="60,11 104,86 16,86" stroke="#f43f5e" stroke-width="1.2" opacity="0.48"/>
                </g>
                <g class="boss-halo-inner" fill="none">
                    <polygon points="60,108 102,34 18,34" stroke="#7dd3fc" stroke-width="1.1" opacity="0.52"/>
                </g>
                <g class="boss-figure">
                    <path d="M16 108 L26 70 L44 64 L60 76 L76 64 L94 70 L104 108 Z" fill="url(#${p}-armor)" stroke="#07050f" stroke-width="2.2"/>
                    <path d="M22 72 L12 52 L34 62 Z M98 72 L108 52 L86 62 Z" fill="url(#${p}-crimson)" stroke="#07050f" stroke-width="2"/>
                    <path d="M36 56 L30 22 L46 38 L60 16 L74 38 L90 22 L84 56 Z" fill="url(#${p}-armor)" stroke="#38bdf8" stroke-width="1.4"/>
                    <path d="M40 46 L60 36 L80 46 L76 74 L60 88 L44 74 Z" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
                    <path d="M60 37 L60 86" stroke="#334155" stroke-width="1.4"/>
                    <path d="M51 25 A10 10 0 1 0 69 25 A7 7 0 1 1 51 25 Z" fill="#f43f5e" stroke="#fecdd3" stroke-width="0.9"/>
                    <g class="boss-eyes" color="#fb7185">
                        <polygon points="45,54 56,57 47,61" fill="#fb7185"/>
                        <polygon points="75,54 64,57 73,61" fill="#fb7185"/>
                        <circle cx="51" cy="57" r="1.4" fill="#fff1f2"/>
                        <circle cx="69" cy="57" r="1.4" fill="#fff1f2"/>
                    </g>
                    <path d="M51 74 L55 78 L60 73 L65 78 L69 74" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/>
                    <polygon points="60,88 67,98 60,106 53,98" fill="url(#${p}-crimson)" stroke="#fef08a" stroke-width="1.3"/>
                </g>
                <g class="boss-aura-wisps" fill="#7dd3fc">
                    <polygon points="22,38 25,44 22,50 19,44" opacity="0.82"/>
                    <polygon points="98,38 101,44 98,50 95,44" opacity="0.82"/>
                </g>
                ${crackOverlay}
            </svg>`;
        }

        if (act === 4) {
            // Act IV: The Paradox Archon (Crimson Scriptorium, Garnet-Gold & Split Arcane Mask)
            return `<svg class="boss-portrait-svg" data-boss-act="4" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                    <radialGradient id="${p}-bg" cx="50%" cy="44%" r="58%">
                        <stop offset="0%" stop-color="#881337"/>
                        <stop offset="56%" stop-color="#2a0d24"/>
                        <stop offset="100%" stop-color="#0d040a"/>
                    </radialGradient>
                    <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#fef08a"/>
                        <stop offset="55%" stop-color="#f59e0b"/>
                        <stop offset="100%" stop-color="#92400e"/>
                    </linearGradient>
                    <linearGradient id="${p}-robe" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#be123c"/>
                        <stop offset="60%" stop-color="#581c87"/>
                        <stop offset="100%" stop-color="#19081b"/>
                    </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="56" fill="url(#${p}-bg)"/>
                <g class="boss-halo-ring" fill="none">
                    <circle cx="60" cy="60" r="52" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="16 5" opacity="0.8"/>
                    <ellipse cx="60" cy="60" rx="50" ry="20" stroke="#fb7185" stroke-width="1.2" opacity="0.58"/>
                </g>
                <g class="boss-halo-inner" fill="none">
                    <ellipse cx="60" cy="60" rx="20" ry="50" stroke="#fde047" stroke-width="1.2" opacity="0.58"/>
                    <rect x="33" y="33" width="54" height="54" transform="rotate(45 60 60)" stroke="#c084fc" stroke-width="1.1" opacity="0.48"/>
                </g>
                <g class="boss-figure">
                    <path d="M22 108 C24 80 38 68 60 68 C82 68 96 80 98 108 Z" fill="url(#${p}-robe)" stroke="#09040b" stroke-width="2.2"/>
                    <path d="M40 58 L60 12 L80 58 Z" fill="url(#${p}-robe)" stroke="url(#${p}-gold)" stroke-width="2"/>
                    <path d="M41 48 C41 36 49 30 60 30 L60 82 C48 80 41 68 41 48 Z" fill="url(#${p}-gold)" stroke="#09040b" stroke-width="1.8"/>
                    <path d="M60 30 C71 30 79 36 79 48 C79 68 72 80 60 82 Z" fill="#1e1033" stroke="#f43f5e" stroke-width="1.8"/>
                    <g class="boss-eyes" color="#fef08a">
                        <polygon points="60,34 65,41 60,46 55,41" fill="#fb7185" stroke="#fef08a" stroke-width="1.1"/>
                        <circle cx="60" cy="40.5" r="1.8" fill="#ffffff"/>
                        <ellipse cx="50" cy="56" rx="4.5" ry="2.8" fill="#1e1033"/>
                        <circle cx="50" cy="56" r="1.8" fill="#fb7185"/>
                        <ellipse cx="70" cy="56" rx="4.5" ry="2.8" fill="#fef08a"/>
                        <circle cx="70" cy="56" r="1.8" fill="#ffffff"/>
                    </g>
                    <path d="M48 70 Q60 65 72 70" fill="none" stroke="#fef08a" stroke-width="1.5" stroke-linecap="round"/>
                    <rect x="20" y="54" width="10" height="16" rx="2" fill="#1e1b4b" stroke="#facc15" stroke-width="1.5"/>
                    <rect x="90" y="54" width="10" height="16" rx="2" fill="#1e1b4b" stroke="#facc15" stroke-width="1.5"/>
                    <line x1="23" y1="60" x2="27" y2="60" stroke="#fb7185" stroke-width="1.5"/>
                    <line x1="93" y1="60" x2="97" y2="60" stroke="#fb7185" stroke-width="1.5"/>
                </g>
                <g class="boss-aura-wisps" fill="#fde047">
                    <circle cx="25" cy="36" r="2.1" opacity="0.88"/>
                    <circle cx="95" cy="36" r="2.1" opacity="0.88"/>
                    <circle cx="60" cy="8" r="2.4" opacity="0.9"/>
                </g>
                ${crackOverlay}
            </svg>`;
        }

        // Act V: The Cleft Sovereign Arch-Lich (Obsidian Sanctum, Imperial Amethyst-Gold & Draconic Crown)
        return `<svg class="boss-portrait-svg" data-boss-act="5" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <radialGradient id="${p}-bg" cx="50%" cy="42%" r="58%">
                    <stop offset="0%" stop-color="#581c87"/>
                    <stop offset="56%" stop-color="#1b0b38"/>
                    <stop offset="100%" stop-color="#070312"/>
                </radialGradient>
                <linearGradient id="${p}-gold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fef9c3"/>
                    <stop offset="48%" stop-color="#facc15"/>
                    <stop offset="100%" stop-color="#b45309"/>
                </linearGradient>
                <linearGradient id="${p}-bone" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#f3e8ff"/>
                    <stop offset="58%" stop-color="#a78bfa"/>
                    <stop offset="100%" stop-color="#4c1d95"/>
                </linearGradient>
                <linearGradient id="${p}-mantle" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#7e22ce"/>
                    <stop offset="65%" stop-color="#2e1065"/>
                    <stop offset="100%" stop-color="#0c0618"/>
                </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="56" fill="url(#${p}-bg)"/>
            <g class="boss-halo-ring" fill="none">
                <circle cx="60" cy="60" r="53" stroke="url(#${p}-gold)" stroke-width="1.8" stroke-dasharray="18 5 4 5" opacity="0.88"/>
                <circle cx="60" cy="60" r="46" stroke="#c084fc" stroke-width="1.2" stroke-dasharray="6 6" opacity="0.7"/>
            </g>
            <g class="boss-halo-inner" fill="none">
                <polygon points="60,12 73,42 106,45 80,66 89,98 60,81 31,98 40,66 14,45 47,42" stroke="#facc15" stroke-width="1.1" opacity="0.52"/>
            </g>
            <g class="boss-figure">
                <path d="M16 108 L26 74 L46 66 L60 78 L74 66 L94 74 L104 108 Z" fill="url(#${p}-mantle)" stroke="#070312" stroke-width="2.2"/>
                <path d="M26 74 L38 88 L60 82 L82 88 L94 74" fill="none" stroke="url(#${p}-gold)" stroke-width="2"/>
                <path d="M35 42 C22 34 16 20 26 12 C28 24 36 28 45 34 Z" fill="url(#${p}-bone)" stroke="#090414" stroke-width="1.8"/>
                <path d="M85 42 C98 34 104 20 94 12 C92 24 84 28 75 34 Z" fill="url(#${p}-bone)" stroke="#090414" stroke-width="1.8"/>
                <path d="M38 36 L44 18 L52 31 L60 11 L68 31 L76 18 L82 36 Z" fill="url(#${p}-gold)" stroke="#090414" stroke-width="1.8"/>
                <path d="M39 46 C39 36 48 31 60 31 C72 31 81 36 81 46 L78 68 L69 84 L60 87 L51 84 L42 68 Z" fill="url(#${p}-bone)" stroke="#090414" stroke-width="2"/>
                <path d="M60 32 L57 49 L62 56 L58 68" fill="none" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>
                <path d="M47 68 L52 79 L60 81 L68 79 L73 68" fill="#1b0b38" stroke="#c084fc" stroke-width="1.3"/>
                <path d="M51 74 L55 74 M58 75 L62 75 M65 74 L69 74" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/>
                <g class="boss-eyes" color="#facc15">
                    <polygon points="44,50 56,54 46,59" fill="#facc15"/>
                    <polygon points="76,50 64,54 74,59" fill="#facc15"/>
                    <circle cx="50" cy="54.5" r="1.9" fill="#ffffff"/>
                    <circle cx="70" cy="54.5" r="1.9" fill="#ffffff"/>
                </g>
                <polygon points="60,89 67,98 60,107 53,98" fill="#c084fc" stroke="#fef08a" stroke-width="1.6"/>
            </g>
            <g class="boss-aura-wisps" fill="#fef08a">
                <circle cx="24" cy="58" r="2.2" opacity="0.85"/>
                <circle cx="96" cy="58" r="2.2" opacity="0.85"/>
                <circle cx="60" cy="6" r="2.5" opacity="0.92"/>
            </g>
            ${crackOverlay}
        </svg>`;
    }

    /* ---------------- ACTIVE EQUIPABLE RELICS SYSTEM ---------------- */
    const ACTIVE_RELICS = [
        {
            id: 'lantern',
            name: "Initiate's Lantern",
            emoji: '🏮',
            unlockLabel: 'Solve 1 spell',
            perkShort: 'Marks the first empty slot cue on hover or focus',
            isUnlocked: (st, store) => Boolean(
                (store && store.unlocked.includes('lantern')) ||
                (st && Array.isArray(st.solvedIds) && st.solvedIds.length >= 1) ||
                (st && Array.isArray(st.completed) && st.completed.length >= 1)
            )
        },
        {
            id: 'mirror',
            name: 'Mirror of Inversion',
            emoji: '🪞',
            unlockLabel: 'Defeat Act I or II Boss',
            perkShort: 'Grants 1 free Purge Decoy button per floor',
            isUnlocked: (st, store) => Boolean(
                (store && store.unlocked.includes('mirror')) ||
                (st && Array.isArray(st.completed) && (st.completed.includes(4) || st.completed.includes(9) || st.completed.length >= 5)) ||
                (st && Array.isArray(st.relics) && (st.relics.includes('Goblet of Huel Stamina') || st.relics.includes('Trezor Vault of Souls')))
            )
        },
        {
            id: 'hourglass',
            name: "Archivist's Hourglass",
            emoji: '⏳',
            unlockLabel: 'Defeat Act II or III Boss',
            perkShort: '+25% Gold & XP bonus on clean clears',
            isUnlocked: (st, store) => Boolean(
                (store && store.unlocked.includes('hourglass')) ||
                (st && Array.isArray(st.completed) && (st.completed.includes(9) || st.completed.includes(14) || st.completed.length >= 10)) ||
                (st && Array.isArray(st.relics) && (st.relics.includes('Trezor Vault of Souls') || st.relics.includes('Obsidian Phantom Carriage')))
            )
        },
        {
            id: 'aegis',
            name: 'Aegis of Belfast',
            emoji: '🛡️',
            unlockLabel: 'Defeat Act III, IV, or V Boss',
            perkShort: 'Absorbs 1 wrong-order mistake per floor (keeps streak)',
            isUnlocked: (st, store) => Boolean(
                (store && store.unlocked.includes('aegis')) ||
                (st && Array.isArray(st.completed) && (st.completed.includes(14) || st.completed.includes(19) || st.completed.includes(24) || st.completed.length >= 15)) ||
                (st && Array.isArray(st.relics) && (st.relics.includes('Obsidian Phantom Carriage') || st.relics.includes('Pencil the Shadow Familiar') || st.relics.includes('The Crown of Fluency')))
            )
        }
    ];
    const VALID_RELIC_IDS = new Set(ACTIVE_RELICS.map(r => r.id));

    const TOPIC_CATALOG = [
        {
            slug: 'all',
            label: 'All Chambers',
            shortLabel: 'All Chambers',
            dossierCategory: 'inversion',
            aliases: ['all', 'campaign', 'full', 'everything']
        },
        {
            slug: 'inversion',
            label: 'Inversion & Emphasis',
            shortLabel: 'Inversion',
            dossierCategory: 'inversion',
            aliases: ['inversion', 'inversions', 'negative-inversion', 'emphasis', 'so-such']
        },
        {
            slug: 'conditionals',
            label: 'Conditionals & Subjunctive',
            shortLabel: 'Conditionals',
            dossierCategory: 'inversion',
            aliases: ['conditionals', 'conditional', 'subjunctive', 'unreal-past', 'conditionals-subjunctive']
        },
        {
            slug: 'clefts',
            label: 'Clefts & Fronting',
            shortLabel: 'Clefts',
            dossierCategory: 'cleft_clauses',
            aliases: ['clefts', 'cleft', 'fronting', 'clefts-fronting', 'relatives', 'locative']
        },
        {
            slug: 'passives',
            label: 'Passives & Reporting',
            shortLabel: 'Passives',
            dossierCategory: 'register_shift',
            aliases: ['passives', 'passive', 'reporting', 'passives-reporting']
        },
        {
            slug: 'modals',
            label: 'Participles, Perfects & Modals',
            shortLabel: 'Participles & Modals',
            dossierCategory: 'register_shift',
            aliases: ['modals', 'modal', 'participles', 'participle', 'perfects', 'perfect', 'participles-modals', 'modals-participles', 'deduction']
        },
        {
            slug: 'questions',
            label: 'Questions & Word Order',
            shortLabel: 'Questions',
            dossierCategory: 'prosody_cadence',
            aliases: ['questions', 'question', 'word-order', 'b1', 'auxiliaries']
        }
    ];

    function classifySpellTopic(floorIdx, spellItem) {
        const explain = String((spellItem && spellItem.explain) || '');
        const tokens = (spellItem && Array.isArray(spellItem.tokens)) ? spellItem.tokens : [];
        const firstTok = tokens[0] || { pos: '', text: '' };
        const firstText = String(firstTok.text || '').toLowerCase();
        const hasNeg = tokens.some(t => t.pos === 'neg');
        const hasCleft = tokens.some(t => t.pos === 'cleft');

        if (floorIdx >= 0 && floorIdx <= 4) return 'questions';
        if (floorIdx === 5 || floorIdx === 6) return 'modals';
        if (floorIdx === 7) {
            return /\b(subjunctive|would rather|high time|wish\s*\+)/i.test(explain) ? 'conditionals' : 'modals';
        }
        if (floorIdx === 8 || floorIdx === 9) return 'passives';
        if (floorIdx >= 10 && floorIdx <= 14) return 'inversion';
        if (floorIdx >= 15 && floorIdx <= 17) return 'conditionals';
        if (floorIdx === 18) return 'inversion';
        if (floorIdx === 19 || floorIdx === 24) {
            if (hasCleft || firstTok.pos === 'wh' || /\bcleft\b|\bfronting\b/i.test(explain)) return 'clefts';
            if ((firstTok.pos === 'aux' && /^(had|were|should)$/.test(firstText)) || /\bconditional\b|\bif\s+(he|she|it|i|the|you|we|they)\b/i.test(explain)) return 'conditionals';
            if (hasNeg || /^(so|such|to such)/.test(firstText) || /\binversion\b|\bso \+|\bsuch \+/i.test(explain)) return 'inversion';
            return 'inversion';
        }
        if (floorIdx >= 20 && floorIdx <= 22) return 'clefts';
        if (floorIdx === 23) {
            return /participle clause/i.test(explain) ? 'modals' : 'clefts';
        }
        return 'inversion';
    }

    const topicBuckets = (() => {
        const map = {};
        TOPIC_CATALOG.forEach((entry) => { map[entry.slug] = []; });
        levels.forEach((fl, floorIdx) => {
            (fl.pool || []).forEach((spellItem) => {
                const slug = classifySpellTopic(floorIdx, spellItem);
                const record = {
                    floorIdx,
                    item: spellItem,
                    title: fl.title,
                    cefr: fl.cefr
                };
                map.all.push(record);
                if (map[slug]) map[slug].push(record);
            });
        });
        return map;
    })();

    function resolveTopicSlug(raw) {
        if (typeof raw !== 'string') return null;
        const norm = raw.trim().toLowerCase().replace(/[_\s]+/g, '-');
        if (!norm) return null;
        const hit = TOPIC_CATALOG.find(t => t.slug === norm || (Array.isArray(t.aliases) && t.aliases.includes(norm)));
        return hit ? hit.slug : null;
    }

    function getTopicMeta(slug) {
        return TOPIC_CATALOG.find(t => t.slug === slug) || TOPIC_CATALOG[0];
    }

    const CODEX_ACTS = [
        {
            act: 1,
            roman: 'Act I',
            name: 'The Question Catacombs',
            cefr: 'B1',
            startFloor: 0,
            bossFloor: 4,
            structures: ['Wh- & Yes/No Inversion', 'Continuous Be', 'Present Perfect', 'Subject vs Object Qs']
        },
        {
            act: 2,
            roman: 'Act II',
            name: 'The Vault of Voices',
            cefr: 'B2 - C1',
            startFloor: 5,
            bossFloor: 9,
            structures: ['Passive Reporting Verbs', 'Modals of Deduction', 'Unreal Past (Would Rather)', 'Perfect Aspects']
        },
        {
            act: 3,
            roman: 'Act III',
            name: 'The Inversion Sanctum',
            cefr: 'C1',
            startFloor: 10,
            bossFloor: 14,
            structures: ['Negative Inversion', 'No Sooner... Than', 'Hardly... When', 'Only After / Little Did']
        },
        {
            act: 4,
            roman: 'Act IV',
            name: 'The Conditional Abyss',
            cefr: 'C1 - C2',
            startFloor: 15,
            bossFloor: 19,
            structures: ['Inverted Conditionals', 'Unreal Past Subjunctive', 'So / Such Inversion', 'Participle Clauses']
        },
        {
            act: 5,
            roman: 'Act V',
            name: "The Dragon's Spire",
            cefr: 'C1 - C2',
            startFloor: 20,
            bossFloor: 24,
            structures: ['It-Clefts & Wh-Clefts', 'All-Clefts', 'Locative Fronting', 'Nominalisation & C2 Syntax']
        }
    ];

    const vibrate = (pattern) => {
        try {
            if (typeof navigator !== 'undefined' && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
                navigator.vibrate(pattern);
            }
        } catch (_) {}
    };

    const isSoundEnabled = () => {
        if (window.GCAudio && typeof window.GCAudio.isSfxEnabled === 'function') {
            return window.GCAudio.isSfxEnabled();
        }
        const audioBtn = document.getElementById('audio-toggle');
        return audioBtn ? audioBtn.getAttribute('aria-pressed') === 'true' : true;
    };

    /* ---------------- MUTEABLE PROCEDURAL WEB AUDIO DUNGEON SYNTH ---------------- */
    const CryptSFX = (() => {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        let ctx = null;
        let master = null;
        let compressor = null;
        let noiseBuf = null;
        let gestured = false;

        const markGestured = () => { gestured = true; };
        ['pointerdown', 'keydown', 'touchstart', 'click'].forEach(ev => {
            window.addEventListener(ev, markGestured, { capture: true, passive: true, once: true });
        });
        document.addEventListener('visibilitychange', () => {
            if (!ctx) return;
            if (document.hidden && ctx.state === 'running') ctx.suspend().catch(() => {});
            else if (!document.hidden && isSoundEnabled() && ctx.state === 'suspended') ctx.resume().catch(() => {});
        });
        window.addEventListener('gc:sfxchange', (e) => {
            if (!ctx || !master) return;
            const on = Boolean(e && e.detail ? e.detail.enabled : isSoundEnabled());
            const t = ctx.currentTime;
            try {
                master.gain.cancelScheduledValues(t);
                master.gain.setTargetAtTime(on ? 0.68 : 0.0001, t, 0.02);
            } catch (_) {}
        });

        function ensure() {
            if (!AudioCtx || !gestured || !isSoundEnabled()) return false;
            if (!ctx) {
                try {
                    ctx = new AudioCtx();
                    master = ctx.createGain();
                    master.gain.value = 0.68;
                    if (typeof ctx.createDynamicsCompressor === 'function') {
                        compressor = ctx.createDynamicsCompressor();
                        compressor.threshold.value = -14;
                        compressor.knee.value = 18;
                        compressor.ratio.value = 4;
                        compressor.attack.value = 0.006;
                        compressor.release.value = 0.16;
                        master.connect(compressor);
                        compressor.connect(ctx.destination);
                    } else {
                        master.connect(ctx.destination);
                    }
                    const len = Math.floor(ctx.sampleRate * 0.09);
                    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
                    const ch = noiseBuf.getChannelData(0);
                    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
                } catch (_) {
                    ctx = null;
                    return false;
                }
            }
            if (master) {
                try { master.gain.setTargetAtTime(0.68, ctx.currentTime, 0.015); } catch (_) {}
            }
            if (ctx.state === 'suspended') ctx.resume().catch(() => {});
            return ctx.state === 'running';
        }

        function tone(freqStart, freqEnd, type, dur, vol, delay = 0, cutoff = 2600) {
            if (!ctx || !master) return;
            const t = ctx.currentTime + delay;
            const osc = ctx.createOscillator();
            const filt = ctx.createBiquadFilter();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freqStart, t);
            if (freqEnd && freqEnd !== freqStart) {
                osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
            }
            filt.type = 'lowpass';
            filt.frequency.setValueAtTime(cutoff, t);
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(vol, t + 0.008);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            osc.connect(filt);
            filt.connect(gain);
            gain.connect(master);
            osc.start(t);
            osc.stop(t + dur + 0.03);
        }

        function stoneClick(freq, vol, dur = 0.035, delay = 0, q = 2.6) {
            if (!ctx || !master || !noiseBuf) return;
            const t = ctx.currentTime + delay;
            const src = ctx.createBufferSource();
            src.buffer = noiseBuf;
            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(freq, t);
            bp.Q.setValueAtTime(q, t);
            const g = ctx.createGain();
            g.gain.setValueAtTime(vol, t);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            src.connect(bp);
            bp.connect(g);
            g.connect(master);
            src.start(t);
            src.stop(t + dur + 0.02);
        }

        function chimeVoice(freq, dur, vol, delay = 0) {
            tone(freq, freq, 'sine', dur, vol, delay, 4200);
            tone(freq * 2, freq * 2, 'sine', dur * 0.65, vol * 0.34, delay + 0.004, 5200);
            tone(freq * 3, freq * 3, 'triangle', dur * 0.35, vol * 0.14, delay + 0.008, 6000);
        }

        function brassVoice(freq, dur, vol, delay = 0, peakCutoff = 1620) {
            if (!ctx || !master) return;
            const t = ctx.currentTime + delay;
            const filt = ctx.createBiquadFilter();
            const gain = ctx.createGain();
            filt.type = 'lowpass';
            filt.Q.setValueAtTime(1.4, t);
            filt.frequency.setValueAtTime(260, t);
            filt.frequency.exponentialRampToValueAtTime(peakCutoff, t + Math.min(0.14, dur * 0.3));
            filt.frequency.exponentialRampToValueAtTime(520, t + dur);

            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(vol, t + 0.05);
            gain.gain.setValueAtTime(vol * 0.88, t + Math.min(dur * 0.55, dur - 0.08));
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

            filt.connect(gain);
            gain.connect(master);

            [0.9965, 1.0035].forEach((detune) => {
                const saw = ctx.createOscillator();
                saw.type = 'sawtooth';
                saw.frequency.setValueAtTime(freq * detune, t);
                saw.connect(filt);
                saw.start(t);
                saw.stop(t + dur + 0.04);
            });
            const body = ctx.createOscillator();
            body.type = 'triangle';
            body.frequency.setValueAtTime(freq, t);
            body.connect(filt);
            body.start(t);
            body.stop(t + dur + 0.04);
        }

        const STONE_STEPS = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];

        const patches = {
            focus: () => {
                stoneClick(1180, 0.055, 0.022);
                tone(480, 420, 'triangle', 0.035, 0.024, 0, 1400);
            },
            grab: () => {
                stoneClick(940, 0.075, 0.028);
                tone(330, 445, 'triangle', 0.06, 0.042, 0, 1800);
            },
            drop: (slotIdx = 0) => {
                // Soft carved stone tile click with subtle pentatonic slot lift
                const idx = Math.max(0, Math.min(STONE_STEPS.length - 1, Number(slotIdx) || 0));
                const k = Math.pow(2, STONE_STEPS[idx] / 24);
                stoneClick(960 * k, 0.115, 0.032, 0, 3.2);
                stoneClick(340, 0.095, 0.045, 0.005, 1.9);
                tone(168 * k, 96 * k, 'triangle', 0.08, 0.085, 0, 780);
                tone(310 * k, 250 * k, 'sine', 0.045, 0.032, 0.004, 1200);
            },
            sealCrack: (ratio = 0.5) => {
                const lift = 1 + Math.min(1, Math.max(0, Number(ratio) || 0)) * 0.45;
                stoneClick(2350 * lift, 0.10, 0.038, 0, 4.2);
                stoneClick(520, 0.11, 0.052, 0.012, 2.0);
                tone(118, 76, 'triangle', 0.13, 0.085, 0, 420);
                chimeVoice(659.25 * lift, 0.24, 0.042, 0.015);
            },
            undo: () => {
                stoneClick(620, 0.06, 0.026);
                tone(340, 225, 'sine', 0.072, 0.042, 0, 1200);
            },
            near: () => {
                tone(329.6, 329.6, 'sine', 0.11, 0.058, 0, 1600);
                tone(392.0, 392.0, 'sine', 0.15, 0.058, 0.09, 1600);
            },
            error: () => {
                // Restrained muted stone thud (never a harsh buzzer)
                stoneClick(310, 0.135, 0.058);
                tone(124, 72, 'triangle', 0.17, 0.105, 0, 420);
                tone(96, 62, 'sine', 0.18, 0.078, 0.05, 340);
            },
            shield: () => {
                stoneClick(1400, 0.09, 0.04);
                chimeVoice(659.25, 0.28, 0.072, 0);
                chimeVoice(987.77, 0.34, 0.055, 0.045);
                tone(180, 110, 'triangle', 0.11, 0.068, 0, 600);
            },
            success: (streak = 0) => {
                const semi = Math.min(Math.max(Number(streak) || 0, 0), 10);
                const k = Math.pow(2, semi / 12);
                const notes = [293.66, 369.99, 440.0, 587.33];
                notes.forEach((f, idx) => {
                    tone(f * k, f * k, idx === 3 ? 'triangle' : 'sine', idx === 3 ? 0.44 : 0.24, 0.072, idx * 0.072, 2800);
                });
            },
            streakChime: (streak = 3) => {
                const s = Number(streak) || 3;
                if (s >= 8) {
                    const mythic = [587.33, 739.99, 880.0, 1108.73, 1174.66, 1479.98];
                    mythic.forEach((f, i) => chimeVoice(f, i === 5 ? 0.65 : 0.36, 0.052, i * 0.058));
                } else if (s >= 5) {
                    const blazing = [587.33, 739.99, 880.0, 1174.66];
                    blazing.forEach((f, i) => chimeVoice(f, i === 3 ? 0.56 : 0.34, 0.052, i * 0.068));
                } else {
                    const hot = [587.33, 739.99, 880.0];
                    hot.forEach((f, i) => chimeVoice(f, i === 2 ? 0.48 : 0.30, 0.048, i * 0.074));
                }
            },
            boss: () => {
                tone(98, 72, 'sine', 0.42, 0.12, 0, 380);
                brassVoice(146.83, 0.68, 0.055, 0.04, 960);
                brassVoice(220.0, 0.72, 0.042, 0.12, 1120);
            },
            bossDefeat: () => {
                // Seal shatter impact + resonant warm brass heroic chord
                stoneClick(1900, 0.14, 0.055, 0, 3.4);
                stoneClick(420, 0.16, 0.072, 0.015, 2.0);
                tone(94, 38, 'sine', 0.34, 0.15, 0, 320);
                const chord = [
                    [146.83, 0.92, 0.052, 0.08, 1280],
                    [220.0,  0.90, 0.048, 0.11, 1480],
                    [293.66, 0.88, 0.048, 0.15, 1680],
                    [369.99, 0.86, 0.042, 0.19, 1780],
                    [440.0,  0.95, 0.040, 0.23, 1850]
                ];
                chord.forEach(([f, d, v, dl, cut]) => brassVoice(f, d, v, dl, cut));
                chimeVoice(587.33, 0.62, 0.042, 0.24);
                chimeVoice(880.0, 0.68, 0.036, 0.31);
            },
            actClear: () => {
                // Warm resonant brass fanfare on completing a full Act
                brassVoice(220.0, 0.22, 0.046, 0, 1280);
                brassVoice(293.66, 0.24, 0.050, 0.12, 1520);
                const resolveChord = [
                    [146.83, 1.05, 0.050, 0.24, 1320],
                    [220.0,  1.02, 0.045, 0.26, 1540],
                    [329.63, 1.00, 0.042, 0.29, 1720],
                    [369.99, 0.98, 0.040, 0.31, 1820],
                    [440.0,  1.05, 0.040, 0.34, 1900]
                ];
                resolveChord.forEach(([f, d, v, dl, cut]) => brassVoice(f, d, v, dl, cut));
                chimeVoice(587.33, 0.68, 0.04, 0.36);
            },
            loot: () => {
                [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((f, i) => {
                    chimeVoice(f, 0.34, 0.046, i * 0.062);
                });
            },
            epic: () => {
                [261.63, 329.63, 392.0, 493.88, 587.33].forEach((f, i) => {
                    brassVoice(f, 0.72, 0.038, i * 0.075, 1650);
                });
            }
        };

        return {
            play(name, arg) {
                const fn = patches[name];
                if (!fn) return false;
                if (!ensure()) return false;
                try { fn(arg); return true; } catch (_) { return false; }
            }
        };
    })();

    const sfx = (name, arg) => {
        if (inSelfTest || !isSoundEnabled()) return;
        const played = CryptSFX.play(name, arg);
        if (!played) {
            try { if (window.GCAudio && typeof window.GCAudio.play === 'function') window.GCAudio.play(name, arg); } catch (_) {}
        }
        if (name === 'grab' || name === 'drop' || name === 'undo') vibrate(12);
        else if (name === 'sealCrack') vibrate([16, 20]);
        else if (name === 'success' || name === 'streakChime') vibrate([25, 35, 50]);
        else if (name === 'error') vibrate([40, 40]);
        else if (name === 'shield') vibrate([25, 30, 25]);
        else if (name === 'loot' || name === 'milestone' || name === 'actClear') vibrate([30, 40, 30, 40, 60]);
        else if (name === 'boss' || name === 'bossDefeat') vibrate([55, 45, 55, 45, 85]);
    };

    function announceSR(message) {
        if (inSelfTest || !message) return;
        const el = document.getElementById('sr-announcer');
        if (!el) return;
        el.textContent = '';
        requestAnimationFrame(() => {
            if (el) el.textContent = message;
        });
    }

    function trackCryptEvent(eventName, params) {
        if (inSelfTest) return;
        try {
            if (typeof window.trackFunnelEvent === 'function') {
                window.trackFunnelEvent(eventName, params || {});
            }
        } catch (_) {}
    }

    function ensureStateShape(s) {
        const base = L.store.fresh(s);
        const out = Object.assign({}, base, s || {});
        if (!Array.isArray(out.completed)) out.completed = [];
        if (!Array.isArray(out.inventory)) out.inventory = [];
        if (!Array.isArray(out.relics)) out.relics = [];
        if (!Array.isArray(out.solvedIds)) out.solvedIds = [];
        if (!out.floorStars || typeof out.floorStars !== 'object' || Array.isArray(out.floorStars)) out.floorStars = {};
        out.dailyStreak = Math.max(parseInt(out.dailyStreak, 10) || 0, 0);
        out.lastDailyDate = typeof out.lastDailyDate === 'string' ? out.lastDailyDate : '';
        out.lastDailyGrid = typeof out.lastDailyGrid === 'string' ? out.lastDailyGrid : '';
        out.streakShields = Math.min(Math.max(parseInt(out.streakShields, 10) || 0, 0), 3);
        return out;
    }

    /* ---------------- STATE ---------------- */

    let state = ensureStateShape(L.store.fresh());
    let campaignLevel = null;    // preserved when Daily Seed, Boss Rush, or Duel is active
    let item = null;
    let locked = false;
    let targetedZone = null;
    let draggedBlock = null;
    let hintsUsed = 0;
    let levelMistakes = 0;
    let hintLevel = -1;
    let hintItemKey = null;
    let bossRushActive = false;
    let bossRushStep = 0;
    let bossRushResults = [];
    let bossRushHearts = BOSS_RUSH_MAX_HEARTS;
    let bossRushGameOver = false;
    let bossRushLastScore = 0;
    let dailySeedActive = false;
    let dailySeedStep = 0;
    let dailyGauntletData = null;
    let dailyStepResults = [];
    let dailyStepHadNearMiss = false;
    let duelActive = false;
    let duelStep = 0;
    let duelData = null;
    let duelLastSpec = null;
    let duelStepResults = [];
    let duelStepHadNearMiss = false;
    let duelElapsedMs = 0;
    let duelTurnStartedAt = null;
    let duelTimerInterval = null;
    let pendingDuelShareSpec = null;
    let pendingDuelShareLabel = '⚔️ Copy Counter-Duel Link';
    let deferredBootStatus = null;
    let deferredForgeOpen = false;
    let forgeSelectedIds = [];
    let forgeShowSentences = false;
    let forgeActivePreset = 'c1_random';
    let pendingRecapMode = null;
    let activeRecapMode = null;
    let mistakeReplayActive = false;
    let mistakeReplayStep = 0;
    let mistakeReplayQueue = [];
    let mistakeReplayResults = [];
    let topicDrillActive = false;
    let topicDrillSlug = 'all';
    let topicDrillLastSlug = 'inversion';
    let topicDrillStep = 0;
    let topicDrillQueue = [];
    let topicDrillResults = [];
    let topicDrillHadNearMiss = false;
    let topicDrillShuffled = false;
    let topicDrillCompleted = false;
    let pendingMistakeReplayItems = [];
    let sessionMistakes = [];
    let allMissedSpells = [];
    let runMissedSpells = [];
    let lastWrongAttempt = null;
    let activeWrongSlotIndex = -1;
    let lastBossCrackedCount = 0;
    let lastPlacedZoneEl = null;
    let bossHitTimer = null;
    let decoyPurgedThisFloor = false;
    let aegisUsedThisFloor = false;
    let activeRelicState = { unlocked: [], equipped: [] };
    let firstMoveFired = false;
    let inSelfTest = false;

    let bossAudio = null;
    let milestoneTimer = null;
    let lootTimer = null;
    let hintGlowTimer = null;
    let toastTimer = null;
    let gameOverTimer = null;
    const floatTimers = new Set();

    let modalReturnFocus = null;
    let drawerReturnFocus = null;
    let recapReturnFocus = null;
    let codexReturnFocus = null;
    let activeAutopsyInfo = null;
    let personalRecords = {
        bestStreak: 0,
        fastestClearSec: 0,
        dailyBestScore: 0,
        dailyBestTimeSec: 0,
        dailyStreak: 0,
        dailyLastDate: '',
        dailyBestGrid: '',
        bossRushCleared: false,
        bossRushBestScore: 0,
        bossRushBestClean: 0,
        bossRushBestTimeSec: 0,
        bossRushBestHearts: 0
    };
    let cryptBestExtra = {};
    let justSetBestStreak = false;
    let justSetFastestClear = false;

    /* ---------------- PERSONAL BEST RECORDS (gm_crypt_best_v1) ---------------- */

    function readCryptBestStorage() {
        try {
            const raw = localStorage.getItem(CRYPT_BEST_KEY);
            if (!raw) return {};
            const parsed = JSON.parse(raw);
            return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
        } catch (_) {
            return {};
        }
    }

    function loadPersonalRecords() {
        const bestRaw = readCryptBestStorage();
        let legacyRaw = {};
        try {
            const raw = localStorage.getItem(RECORDS_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) legacyRaw = parsed;
            }
        } catch (_) {}

        const knownKeys = new Set([
            'bestStreak', 'fastestClearSec',
            'dailyBestScore', 'dailyBestTimeSec', 'dailyStreak', 'dailyLastDate', 'dailyBestGrid',
            'bossRushCleared', 'bossRushBestScore', 'bossRushBestClean', 'bossRushBestTimeSec', 'bossRushBestHearts'
        ]);
        cryptBestExtra = {};
        Object.keys(bestRaw).forEach((k) => {
            if (!knownKeys.has(k)) cryptBestExtra[k] = bestRaw[k];
        });

        const bestStreak = Math.max(
            0,
            parseInt(bestRaw.bestStreak, 10) || 0,
            parseInt(legacyRaw.bestStreak, 10) || 0,
            parseInt(state.streak, 10) || 0
        );
        const f1 = Math.max(0, parseInt(bestRaw.fastestClearSec, 10) || 0);
        const f2 = Math.max(0, parseInt(legacyRaw.fastestClearSec, 10) || 0);
        const fastestClearSec = (f1 > 0 && f2 > 0) ? Math.min(f1, f2) : Math.max(f1, f2);
        const validDate = (s) => (typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)) ? s : '';

        personalRecords = {
            bestStreak,
            fastestClearSec,
            dailyBestScore: Math.min(5, Math.max(0, parseInt(bestRaw.dailyBestScore, 10) || 0)),
            dailyBestTimeSec: Math.max(0, parseInt(bestRaw.dailyBestTimeSec, 10) || 0),
            dailyStreak: Math.max(0, parseInt(bestRaw.dailyStreak, 10) || 0, parseInt(state.dailyStreak, 10) || 0),
            dailyLastDate: validDate(bestRaw.dailyLastDate) || validDate(state.lastDailyDate),
            dailyBestGrid: typeof bestRaw.dailyBestGrid === 'string' ? bestRaw.dailyBestGrid.slice(0, 40) : (state.lastDailyGrid || ''),
            bossRushCleared: Boolean(bestRaw.bossRushCleared),
            bossRushBestScore: Math.max(0, parseInt(bestRaw.bossRushBestScore, 10) || 0),
            bossRushBestClean: Math.min(BOSS_FLOORS.length, Math.max(0, parseInt(bestRaw.bossRushBestClean, 10) || 0)),
            bossRushBestTimeSec: Math.max(0, parseInt(bestRaw.bossRushBestTimeSec, 10) || 0),
            bossRushBestHearts: Math.min(BOSS_RUSH_MAX_HEARTS, Math.max(0, parseInt(bestRaw.bossRushBestHearts, 10) || 0))
        };
    }

    function savePersonalRecords() {
        if (inSelfTest) return;
        const existing = readCryptBestStorage();
        const payload = Object.assign({}, existing, cryptBestExtra, {
            bestStreak: Math.max(0, parseInt(personalRecords.bestStreak, 10) || 0),
            fastestClearSec: Math.max(0, parseInt(personalRecords.fastestClearSec, 10) || 0),
            dailyBestScore: Math.min(5, Math.max(0, parseInt(personalRecords.dailyBestScore, 10) || 0)),
            dailyBestTimeSec: Math.max(0, parseInt(personalRecords.dailyBestTimeSec, 10) || 0),
            dailyStreak: Math.max(0, parseInt(personalRecords.dailyStreak, 10) || 0),
            dailyLastDate: personalRecords.dailyLastDate || '',
            dailyBestGrid: personalRecords.dailyBestGrid || '',
            bossRushCleared: Boolean(personalRecords.bossRushCleared),
            bossRushBestScore: Math.max(0, parseInt(personalRecords.bossRushBestScore, 10) || 0),
            bossRushBestClean: Math.min(BOSS_FLOORS.length, Math.max(0, parseInt(personalRecords.bossRushBestClean, 10) || 0)),
            bossRushBestTimeSec: Math.max(0, parseInt(personalRecords.bossRushBestTimeSec, 10) || 0),
            bossRushBestHearts: Math.min(BOSS_RUSH_MAX_HEARTS, Math.max(0, parseInt(personalRecords.bossRushBestHearts, 10) || 0))
        });
        try {
            localStorage.setItem(CRYPT_BEST_KEY, JSON.stringify(payload));
        } catch (_) {}
        try {
            localStorage.setItem(RECORDS_KEY, JSON.stringify({
                bestStreak: payload.bestStreak,
                fastestClearSec: payload.fastestClearSec
            }));
        } catch (_) {}
    }

    function updateBestStreakRecord(currentStreak) {
        const val = Math.max(0, parseInt(currentStreak, 10) || 0);
        if (val > personalRecords.bestStreak) {
            personalRecords.bestStreak = val;
            justSetBestStreak = true;
            savePersonalRecords();
            return true;
        }
        return false;
    }

    function updateFastestClearRecord(sec) {
        const val = Math.max(0, Math.floor(Number(sec) || 0));
        if (val <= 0) return false;
        if (personalRecords.fastestClearSec === 0 || val < personalRecords.fastestClearSec) {
            personalRecords.fastestClearSec = val;
            justSetFastestClear = true;
            savePersonalRecords();
            return true;
        }
        return false;
    }

    function recordDailyCryptResult(seed, cleanCount, elapsedSec, grid) {
        const score = Math.min(5, Math.max(0, parseInt(cleanCount, 10) || 0));
        const sec = Math.max(0, Math.floor(Number(elapsedSec) || 0));
        if (score >= (personalRecords.dailyBestScore || 0)) {
            const beatScore = score > (personalRecords.dailyBestScore || 0);
            personalRecords.dailyBestScore = score;
            if (grid) personalRecords.dailyBestGrid = grid;
            if (sec > 0 && (beatScore || !personalRecords.dailyBestTimeSec || sec < personalRecords.dailyBestTimeSec)) {
                personalRecords.dailyBestTimeSec = sec;
            }
        }
        if (seed && personalRecords.dailyLastDate !== seed) {
            personalRecords.dailyStreak = personalRecords.dailyLastDate === previousDaySeed(seed)
                ? (personalRecords.dailyStreak || 0) + 1
                : 1;
            personalRecords.dailyLastDate = seed;
        }
        savePersonalRecords();
    }

    function recordBossRushResult({ cleared, bossesDefeated, cleanCount, heartsLeft, elapsedSec }) {
        const defeated = Math.min(BOSS_FLOORS.length, Math.max(0, parseInt(bossesDefeated, 10) || 0));
        const clean = Math.min(defeated, Math.max(0, parseInt(cleanCount, 10) || 0));
        const hearts = Math.min(BOSS_RUSH_MAX_HEARTS, Math.max(0, parseInt(heartsLeft, 10) || 0));
        const sec = Math.max(0, Math.floor(Number(elapsedSec) || 0));
        const score = defeated * 100 + clean * 50 + (cleared ? hearts * 50 : 0);

        if (cleared) {
            personalRecords.bossRushCleared = true;
            personalRecords.bossRushBestHearts = Math.max(personalRecords.bossRushBestHearts || 0, hearts);
            if (sec > 0 && (!personalRecords.bossRushBestTimeSec || sec < personalRecords.bossRushBestTimeSec)) {
                personalRecords.bossRushBestTimeSec = sec;
            }
        }
        if (score > (personalRecords.bossRushBestScore || 0)) {
            personalRecords.bossRushBestScore = score;
        }
        if (clean > (personalRecords.bossRushBestClean || 0)) {
            personalRecords.bossRushBestClean = clean;
        }
        savePersonalRecords();
        return score;
    }

    function syncSovereignBadges() {
        const cleared = Boolean(personalRecords.bossRushCleared);
        const mastheadBadge = $('sovereign-masthead-badge');
        if (mastheadBadge) mastheadBadge.hidden = !cleared;
        const codexBanner = $('codex-sovereign-banner');
        if (codexBanner) codexBanner.hidden = !cleared;
        const codexMeta = $('codex-sovereign-meta');
        if (codexMeta && cleared) {
            const parts = [`Best Score: ${personalRecords.bossRushBestScore || 0} pts`];
            if (personalRecords.bossRushBestTimeSec > 0) {
                parts.push(`Fastest: ${formatDuration(personalRecords.bossRushBestTimeSec)}`);
            }
            codexMeta.textContent = parts.join(' · ');
        }
    }

    /* ---------------- 60FPS CANVAS TORCH-EMBER & RUNE-SPARK FX ---------------- */

    const CryptFX = (() => {
        let canvas = null;
        let ctx = null;
        let width = 0;
        let height = 0;
        let dpr = 1;
        let rafId = null;
        let lastTime = 0;
        let reducedMotion = false;
        let embers = [];
        let sparks = [];
        let bolts = [];
        let rings = [];
        let boltCounter = 0;
        let emberPalette = ACT_ATMOSPHERES[0].embers;

        const SOLVE_COLORS = ['#facc15', '#fde047', '#22c55e', '#10b981', '#a7f3d0'];
        const CLEAN_ARCANE_COLORS = ['#34d399', '#10b981', '#6ee7b7', '#a7f3d0', '#fde047'];
        const STREAK_COLORS = ['#ef4444', '#f97316', '#facc15', '#fef08a', '#dc2626'];
        const SHARD_COLORS = ['#facc15', '#f87171', '#38bdf8', '#fef9c3', '#a855f7'];
        const SEAL_CRACK_COLORS = ['#facc15', '#fb923c', '#f87171', '#fef08a'];
        const SEAL_REPEL_COLORS = ['#ef4444', '#f87171', '#fca5a5', '#f59e0b'];
        const BOLT_THEMES = {
            seal:    { outer: 'rgba(249, 115, 22, 0.45)', mid: '#facc15', core: '#fef9c3', ring: '#fde047', sparks: SEAL_CRACK_COLORS },
            shatter: { outer: 'rgba(192, 132, 252, 0.5)', mid: '#4ade80', core: '#ffffff', ring: '#fef08a', sparks: SHARD_COLORS },
            clean:   { outer: 'rgba(16, 185, 129, 0.45)', mid: '#34d399', core: '#ecfdf5', ring: '#6ee7b7', sparks: CLEAN_ARCANE_COLORS }
        };

        function setAct(actNum) {
            const idx = Math.min(ACT_ATMOSPHERES.length - 1, Math.max(0, (Number(actNum) || 1) - 1));
            emberPalette = ACT_ATMOSPHERES[idx].embers;
            for (let i = 0; i < embers.length; i++) {
                embers[i].color = emberPalette[i % emberPalette.length];
            }
        }

        function spawnEmber(randomY) {
            return {
                x: Math.random() * Math.max(width, 320),
                y: randomY ? Math.random() * Math.max(height, 480) : height + 10 + Math.random() * 40,
                vy: -(14 + Math.random() * 24),
                vx: (Math.random() - 0.5) * 8,
                phase: Math.random() * Math.PI * 2,
                sway: 6 + Math.random() * 14,
                r: 1.2 + Math.random() * 2.1,
                alpha: 0.16 + Math.random() * 0.28,
                color: emberPalette[Math.floor(Math.random() * emberPalette.length)]
            };
        }

        function resize() {
            if (!canvas) return;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth || document.documentElement.clientWidth || 1024;
            height = window.innerHeight || document.documentElement.clientHeight || 768;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.dataset.dpr = String(dpr);
            if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function getOrigin(el) {
            if (el && typeof el.getBoundingClientRect === 'function') {
                const rect = el.getBoundingClientRect();
                if (rect.width > 0 && rect.height > 0) {
                    return {
                        x: rect.left + rect.width * 0.5,
                        y: rect.top + rect.height * 0.45
                    };
                }
            }
            return { x: width * 0.5, y: height * 0.48 };
        }

        function stop() {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
            lastTime = 0;
        }

        function clear() {
            if (ctx && width && height) {
                ctx.clearRect(0, 0, width, height);
            }
        }

        function frame(now) {
            if (reducedMotion || document.hidden) {
                stop();
                return;
            }
            const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
            lastTime = now;

            ctx.clearRect(0, 0, width, height);

            // 1. Warm golden torch embers drifting upward
            for (let i = 0; i < embers.length; i++) {
                const e = embers[i];
                e.phase += dt * 1.4;
                e.y += e.vy * dt;
                e.x += (e.vx + Math.sin(e.phase) * e.sway) * dt;
                if (e.y < -14 || e.x < -20 || e.x > width + 20) {
                    embers[i] = spawnEmber(false);
                    continue;
                }
                const flicker = 0.72 + 0.28 * Math.sin(e.phase * 2.2);
                ctx.globalAlpha = e.alpha * flicker * 0.78;
                ctx.fillStyle = e.color;
                ctx.beginPath();
                ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
                ctx.fill();
            }

            // 2. Curved Quadratic Bezier Arcane Spell-Bolts
            for (let i = bolts.length - 1; i >= 0; i--) {
                const b = bolts[i];
                if (b.delay > 0) {
                    b.delay -= dt;
                    continue;
                }
                b.age += dt;
                const rawU = Math.min(1, b.age / b.dur);
                const u = 1 - Math.pow(1 - rawU, 2.1);
                const tailU = Math.max(0, u - 0.44);
                const theme = b.theme;

                const ptAt = (t) => {
                    const inv = 1 - t;
                    return {
                        x: inv * inv * b.sx + 2 * inv * t * b.cx + t * t * b.ex,
                        y: inv * inv * b.sy + 2 * inv * t * b.cy + t * t * b.ey
                    };
                };

                const steps = 14;
                const drawArc = (lineW, strokeCol, alpha) => {
                    ctx.save();
                    ctx.globalAlpha = alpha;
                    ctx.strokeStyle = strokeCol;
                    ctx.lineWidth = lineW;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    for (let k = 0; k <= steps; k++) {
                        const t = tailU + (u - tailU) * (k / steps);
                        const pt = ptAt(t);
                        if (k === 0) ctx.moveTo(pt.x, pt.y);
                        else ctx.lineTo(pt.x, pt.y);
                    }
                    ctx.stroke();
                    ctx.restore();
                };

                drawArc(11, theme.outer, 0.55);
                drawArc(5, theme.mid, 0.92);
                drawArc(2.2, theme.core, 1);

                const head = ptAt(u);
                ctx.save();
                ctx.globalAlpha = 0.96;
                ctx.fillStyle = theme.mid;
                ctx.beginPath();
                ctx.arc(head.x, head.y, 6.2, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = theme.core;
                ctx.beginPath();
                ctx.arc(head.x, head.y, 3.1, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();

                // Emit luminous comet trail micro-sparks along the curve
                if (sparks.length < 300) {
                    sparks.push({
                        x: head.x + (Math.random() - 0.5) * 6,
                        y: head.y + (Math.random() - 0.5) * 6,
                        vx: (Math.random() - 0.5) * 48,
                        vy: (Math.random() - 0.5) * 48 - 18,
                        gravity: 90,
                        drag: 0.92,
                        size: 1.8 + Math.random() * 2.1,
                        rot: Math.random() * Math.PI,
                        vrot: (Math.random() - 0.5) * 10,
                        age: 0,
                        life: 0.24 + Math.random() * 0.16,
                        alpha: 0.9,
                        kind: 'diamond',
                        color: theme.sparks[Math.floor(Math.random() * theme.sparks.length)]
                    });
                }

                if (rawU >= 1) {
                    // Impact burst + shockwave ring right at target
                    rings.push({
                        x: b.ex,
                        y: b.ey,
                        r: 8,
                        maxR: b.impactRingRadius || 54,
                        age: 0,
                        life: 0.34,
                        color: theme.ring
                    });
                    const impactCount = b.impactSparks || 22;
                    for (let s = 0; s < impactCount; s++) {
                        const ang = (Math.PI * 2 * s) / impactCount + (Math.random() - 0.5) * 0.35;
                        const spd = 110 + Math.random() * 220;
                        sparks.push({
                            x: b.ex + (Math.random() - 0.5) * 8,
                            y: b.ey + (Math.random() - 0.5) * 8,
                            vx: Math.cos(ang) * spd,
                            vy: Math.sin(ang) * spd - 45,
                            gravity: 240,
                            drag: 0.94,
                            size: 2.6 + Math.random() * 3.4,
                            rot: Math.random() * Math.PI * 2,
                            vrot: (Math.random() - 0.5) * 14,
                            age: 0,
                            life: 0.44 + Math.random() * 0.32,
                            alpha: 1,
                            kind: s % 3 === 0 ? 'shard' : 'diamond',
                            color: theme.sparks[s % theme.sparks.length]
                        });
                    }
                    if (sparks.length > 320) sparks.splice(0, sparks.length - 320);
                    if (typeof b.onImpact === 'function') {
                        try { b.onImpact(); } catch (_) {}
                    }
                    bolts.splice(i, 1);
                }
            }

            // 3. Expanding impact shockwave rings
            for (let i = rings.length - 1; i >= 0; i--) {
                const rg = rings[i];
                rg.age += dt;
                if (rg.age >= rg.life) {
                    rings.splice(i, 1);
                    continue;
                }
                const prog = rg.age / rg.life;
                const eased = 1 - Math.pow(1 - prog, 2.4);
                const radius = rg.r + (rg.maxR - rg.r) * eased;
                ctx.save();
                ctx.globalAlpha = Math.max(0, (1 - prog) * 0.88);
                ctx.strokeStyle = rg.color;
                ctx.lineWidth = Math.max(1.2, 4.2 * (1 - prog));
                ctx.beginPath();
                ctx.arc(rg.x, rg.y, radius, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }

            // 4. Active burst sparks & crystalline shards
            for (let i = sparks.length - 1; i >= 0; i--) {
                const p = sparks[i];
                p.age += dt;
                if (p.age >= p.life) {
                    sparks.splice(i, 1);
                    continue;
                }
                p.vx *= Math.pow(p.drag, dt * 60);
                p.vy = p.vy * Math.pow(p.drag, dt * 60) + p.gravity * dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.rot += p.vrot * dt;

                const t = 1 - (p.age / p.life);
                ctx.globalAlpha = Math.max(0, t * p.alpha);
                ctx.fillStyle = p.color;

                if (p.kind === 'shard') {
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.beginPath();
                    ctx.moveTo(0, -p.size * 1.35);
                    ctx.lineTo(p.size * 0.75, 0);
                    ctx.lineTo(0, p.size * 1.35);
                    ctx.lineTo(-p.size * 0.65, 0);
                    ctx.closePath();
                    ctx.fill();
                    ctx.restore();
                } else if (p.kind === 'diamond') {
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    const s = p.size * (0.55 + 0.45 * t);
                    ctx.fillRect(-s * 0.5, -s * 0.5, s, s);
                    ctx.restore();
                } else {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, Math.max(0.8, p.size * t), 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            ctx.globalAlpha = 1;
            rafId = requestAnimationFrame(frame);
        }

        function start() {
            if (!canvas || !ctx || reducedMotion || document.hidden || rafId !== null) return;
            lastTime = 0;
            rafId = requestAnimationFrame(frame);
        }

        function init() {
            canvas = document.getElementById('crypt-fx-canvas');
            if (!canvas || typeof canvas.getContext !== 'function') return;
            ctx = canvas.getContext('2d');
            if (!ctx) return;

            const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
            reducedMotion = !!(mq && mq.matches);
            resize();

            const count = width < 640 ? 18 : 28;
            embers = Array.from({ length: count }, () => spawnEmber(true));

            if (mq && typeof mq.addEventListener === 'function') {
                mq.addEventListener('change', (ev) => {
                    reducedMotion = !!ev.matches;
                    if (reducedMotion) {
                        sparks = [];
                        bolts = [];
                        rings = [];
                        stop();
                        clear();
                    } else {
                        resize();
                        start();
                    }
                });
            }

            window.addEventListener('resize', resize, { passive: true });
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) stop();
                else start();
            });

            if (!reducedMotion && !document.hidden) start();
        }

        function burstSolve(originEl) {
            if (inSelfTest || reducedMotion || !ctx || document.hidden) return;
            const { x, y } = getOrigin(originEl);
            for (let i = 0; i < 28; i++) {
                const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.35;
                const speed = 90 + Math.random() * 190;
                sparks.push({
                    x: x + (Math.random() - 0.5) * 40,
                    y: y + (Math.random() - 0.5) * 18,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 65,
                    gravity: 240,
                    drag: 0.96,
                    size: 2.8 + Math.random() * 3.4,
                    rot: Math.random() * Math.PI,
                    vrot: (Math.random() - 0.5) * 8,
                    age: 0,
                    life: 0.65 + Math.random() * 0.45,
                    alpha: 0.95,
                    kind: i % 3 === 0 ? 'diamond' : 'circle',
                    color: SOLVE_COLORS[i % SOLVE_COLORS.length]
                });
            }
            if (sparks.length > 220) sparks.splice(0, sparks.length - 220);
        }

        function burstStreak(originEl, streak) {
            if (inSelfTest || reducedMotion || !ctx || document.hidden) return;
            const { x, y } = getOrigin(originEl);
            const count = Math.min(54, 34 + (streak || 5) * 2);
            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 130 + Math.random() * 260;
                sparks.push({
                    x: x + (Math.random() - 0.5) * 56,
                    y: y + (Math.random() - 0.5) * 24,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 95,
                    gravity: 280,
                    drag: 0.95,
                    size: 3.2 + Math.random() * 4.2,
                    rot: Math.random() * Math.PI,
                    vrot: (Math.random() - 0.5) * 12,
                    age: 0,
                    life: 0.72 + Math.random() * 0.52,
                    alpha: 1,
                    kind: i % 2 === 0 ? 'diamond' : 'circle',
                    color: STREAK_COLORS[i % STREAK_COLORS.length]
                });
            }
            if (sparks.length > 260) sparks.splice(0, sparks.length - 260);
        }

        function burstSnap(originEl, isBoss) {
            if (inSelfTest || reducedMotion || !ctx || document.hidden) return;
            const { x, y } = getOrigin(originEl);
            const palette = isBoss ? SEAL_CRACK_COLORS : emberPalette;
            for (let i = 0; i < 9; i++) {
                const angle = (Math.PI * 2 * i) / 9 + (Math.random() - 0.5) * 0.45;
                const speed = 55 + Math.random() * 115;
                sparks.push({
                    x: x + (Math.random() - 0.5) * 18,
                    y: y + (Math.random() - 0.5) * 10,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 30,
                    gravity: 190,
                    drag: 0.93,
                    size: 2.0 + Math.random() * 2.2,
                    rot: Math.random() * Math.PI,
                    vrot: (Math.random() - 0.5) * 9,
                    age: 0,
                    life: 0.34 + Math.random() * 0.22,
                    alpha: 0.9,
                    kind: i % 2 === 0 ? 'diamond' : 'circle',
                    color: palette[i % palette.length]
                });
            }
            if (sparks.length > 220) sparks.splice(0, sparks.length - 220);
        }

        function burstSealCrack(originEl, step, total) {
            if (inSelfTest || reducedMotion || !ctx || document.hidden) return;
            const { x, y } = getOrigin(originEl);
            const intensity = Math.min(1, Math.max(0.25, (Number(step) || 1) / Math.max(1, Number(total) || 5)));
            const count = Math.round(16 + intensity * 12);
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
                const speed = 95 + Math.random() * (160 + intensity * 90);
                sparks.push({
                    x: x + (Math.random() - 0.5) * 12,
                    y: y + (Math.random() - 0.5) * 8,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 55,
                    gravity: 270,
                    drag: 0.95,
                    size: 2.6 + Math.random() * 3.2,
                    rot: Math.random() * Math.PI * 2,
                    vrot: (Math.random() - 0.5) * 13,
                    age: 0,
                    life: 0.5 + Math.random() * 0.38,
                    alpha: 0.96,
                    kind: i % 3 === 0 ? 'shard' : 'diamond',
                    color: SEAL_CRACK_COLORS[i % SEAL_CRACK_COLORS.length]
                });
            }
            if (sparks.length > 260) sparks.splice(0, sparks.length - 260);
        }

        function burstSealRepel(originEl) {
            if (inSelfTest || reducedMotion || !ctx || document.hidden) return;
            const { x, y } = getOrigin(originEl);
            for (let i = 0; i < 18; i++) {
                const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.35;
                const speed = 80 + Math.random() * 145;
                sparks.push({
                    x: x + (Math.random() - 0.5) * 52,
                    y: y + (Math.random() - 0.5) * 10,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 35,
                    gravity: 220,
                    drag: 0.94,
                    size: 2.4 + Math.random() * 2.8,
                    rot: Math.random() * Math.PI,
                    vrot: (Math.random() - 0.5) * 10,
                    age: 0,
                    life: 0.45 + Math.random() * 0.3,
                    alpha: 0.92,
                    kind: 'diamond',
                    color: SEAL_REPEL_COLORS[i % SEAL_REPEL_COLORS.length]
                });
            }
            if (sparks.length > 260) sparks.splice(0, sparks.length - 260);
        }

        function burstCleanClear(originEl) {
            if (inSelfTest || reducedMotion || !ctx || document.hidden) return;
            const { x, y } = getOrigin(originEl);
            for (let i = 0; i < 36; i++) {
                const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.25;
                const speed = 115 + Math.random() * 215;
                sparks.push({
                    x: x + (Math.random() - 0.5) * 90,
                    y: y + (Math.random() - 0.5) * 20,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 85,
                    gravity: 210,
                    drag: 0.96,
                    size: 2.8 + Math.random() * 3.8,
                    rot: Math.random() * Math.PI,
                    vrot: (Math.random() - 0.5) * 10,
                    age: 0,
                    life: 0.72 + Math.random() * 0.48,
                    alpha: 0.98,
                    kind: i % 2 === 0 ? 'diamond' : 'circle',
                    color: CLEAN_ARCANE_COLORS[i % CLEAN_ARCANE_COLORS.length]
                });
            }
            if (sparks.length > 280) sparks.splice(0, sparks.length - 280);
        }

        function burstBossShatter(originEl) {
            if (inSelfTest || reducedMotion || !ctx || document.hidden) return;
            const { x, y } = getOrigin(originEl);
            for (let i = 0; i < 64; i++) {
                const angle = (Math.PI * 2 * i) / 64 + (Math.random() - 0.5) * 0.25;
                const speed = 140 + Math.random() * 320;
                sparks.push({
                    x: x + (Math.random() - 0.5) * 90,
                    y: y + (Math.random() - 0.5) * 26,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 120,
                    gravity: 340,
                    drag: 0.965,
                    size: 4 + Math.random() * 5.2,
                    rot: Math.random() * Math.PI * 2,
                    vrot: (Math.random() - 0.5) * 14,
                    age: 0,
                    life: 0.95 + Math.random() * 0.65,
                    alpha: 1,
                    kind: 'shard',
                    color: SHARD_COLORS[i % SHARD_COLORS.length]
                });
            }
            if (sparks.length > 280) sparks.splice(0, sparks.length - 280);
        }

        function fireSpellBolt(fromEl, toEl, opts) {
            if (inSelfTest) return false;
            const cfg = opts || {};
            boltCounter++;
            if (canvas) {
                canvas.dataset.boltCount = String(boltCounter);
                canvas.dataset.lastBoltAt = String(Date.now());
            }
            if (reducedMotion || !ctx || document.hidden) {
                if (typeof cfg.onImpact === 'function') {
                    try { cfg.onImpact(); } catch (_) {}
                }
                return true;
            }
            const startPt = getOrigin(fromEl);
            const endPt = getOrigin(toEl);
            const dx = endPt.x - startPt.x;
            const dy = endPt.y - startPt.y;
            const dist = Math.hypot(dx, dy) || 120;
            const side = typeof cfg.curveSide === 'number' ? cfg.curveSide : (boltCounter % 2 === 0 ? 1 : -1);
            const bend = Math.min(140, Math.max(46, dist * 0.34)) * side;
            const nx = -dy / dist;
            const ny = dx / dist;
            const cx = (startPt.x + endPt.x) * 0.5 + nx * bend;
            const cy = (startPt.y + endPt.y) * 0.5 + ny * bend - 24;
            const theme = BOLT_THEMES[cfg.palette] || BOLT_THEMES.seal;

            bolts.push({
                sx: startPt.x,
                sy: startPt.y,
                cx,
                cy,
                ex: endPt.x,
                ey: endPt.y,
                age: 0,
                delay: Math.max(0, Number(cfg.delay) || 0),
                dur: Math.max(0.22, Number(cfg.dur) || 0.32),
                theme,
                impactSparks: cfg.impactSparks || 22,
                impactRingRadius: cfg.impactRingRadius || 54,
                onImpact: cfg.onImpact || null
            });
            if (bolts.length > 16) bolts.splice(0, bolts.length - 16);
            start();
            return true;
        }

        function fireSpellVolley(fromEl, toEl, count = 3, opts) {
            if (inSelfTest) return false;
            const n = Math.min(5, Math.max(1, Number(count) || 3));
            const base = opts || {};
            const sides = [-1.15, 0.35, 1.15, -0.65, 0.85];
            for (let i = 0; i < n; i++) {
                fireSpellBolt(fromEl, toEl, Object.assign({}, base, {
                    curveSide: sides[i % sides.length],
                    delay: i * 0.065,
                    dur: (base.dur || 0.34) + i * 0.02,
                    impactSparks: i === n - 1 ? 34 : 18,
                    impactRingRadius: i === n - 1 ? 76 : 48,
                    onImpact: i === n - 1 ? base.onImpact : null
                }));
            }
            return true;
        }

        return { init, setAct, burstSnap, burstSealCrack, burstSealRepel, burstCleanClear, burstSolve, burstStreak, burstBossShatter, fireSpellBolt, fireSpellVolley };
    })();

    /* ---------------- DOM ---------------- */

    const $ = (id) => document.getElementById(id);
    const board = $('board');
    const bank = $('bank');
    const statusEl = $('status');
    const tipEl = $('tip');
    const nextBtn = $('next-btn');
    const undoBtn = $('undo-btn');
    const hintBtn = $('hint-btn');
    const purgeDecoyBtn = $('purge-decoy-btn');
    const blueprintBtn = $('blueprint-btn');

    /* ---------------- BOSS PORTRAIT RENDERER & COMBAT RECOIL ---------------- */

    function renderBossPortrait(floorIdx) {
        const avatar = $('boss-avatar');
        if (!avatar) return;
        const act = getBossActNumber(floorIdx);
        avatar.dataset.bossAct = String(act);
        avatar.style.filter = '';
        avatar.classList.remove('boss-hit', 'boss-enraged', 'boss-shattered');
        avatar.innerHTML = buildBossPortraitSVG(floorIdx, 'arena');
        avatar.title = BOSS_ACT_TITLES[act] || (bosses[floorIdx] && bosses[floorIdx].name) || 'Crypt Guardian';
    }

    function triggerMicroShake() {
        if (inSelfTest) return;
        const panel = board ? board.closest('.panel') : null;
        if (!panel) return;
        panel.classList.remove('micro-shake');
        void panel.offsetWidth;
        panel.classList.add('micro-shake');
    }

    function triggerBossHitRecoil() {
        if (inSelfTest) return;
        const avatar = $('boss-avatar');
        if (!avatar) return;
        avatar.classList.remove('boss-hit');
        void avatar.offsetWidth;
        avatar.classList.add('boss-hit');
        if (bossHitTimer) clearTimeout(bossHitTimer);
        bossHitTimer = setTimeout(() => {
            if (avatar) avatar.classList.remove('boss-hit');
            bossHitTimer = null;
        }, 430);
        triggerMicroShake();
    }

    /* ---------------- ACTIVE EQUIPABLE RELICS LOGIC ---------------- */

    function sanitizeActiveRelicStore(raw) {
        const out = { unlocked: [], equipped: [] };
        if (!raw || typeof raw !== 'object') return out;
        if (Array.isArray(raw.unlocked)) {
            out.unlocked = [...new Set(raw.unlocked.filter(id => VALID_RELIC_IDS.has(id)))];
        }
        if (Array.isArray(raw.equipped)) {
            out.equipped = [...new Set(raw.equipped.filter(id => VALID_RELIC_IDS.has(id) && out.unlocked.includes(id)))].slice(0, MAX_EQUIPPED_RELICS);
        }
        return out;
    }

    function loadActiveRelics() {
        let parsed = null;
        try {
            const raw = localStorage.getItem(ACTIVE_RELICS_KEY);
            if (raw) parsed = JSON.parse(raw);
        } catch (_) {}
        activeRelicState = sanitizeActiveRelicStore(parsed);
        syncRelicUnlocks(false);
    }

    function saveActiveRelics() {
        if (inSelfTest) return;
        try {
            localStorage.setItem(ACTIVE_RELICS_KEY, JSON.stringify(sanitizeActiveRelicStore(activeRelicState)));
        } catch (_) {}
    }

    function isRelicUnlocked(relicId) {
        const def = ACTIVE_RELICS.find(r => r.id === relicId);
        if (!def) return false;
        return activeRelicState.unlocked.includes(relicId) || def.isUnlocked(state, activeRelicState);
    }

    function isRelicEquipped(relicId) {
        return activeRelicState.equipped.includes(relicId) && isRelicUnlocked(relicId);
    }

    function syncRelicUnlocks(notifyNew = false) {
        let changed = false;
        const newlyUnlocked = [];
        ACTIVE_RELICS.forEach((def) => {
            if (!activeRelicState.unlocked.includes(def.id) && def.isUnlocked(state, activeRelicState)) {
                activeRelicState.unlocked.push(def.id);
                newlyUnlocked.push(def);
                changed = true;
                // Auto-equip starter Initiate's Lantern on first unlock if a slot is open
                if (def.id === 'lantern' && activeRelicState.equipped.length < MAX_EQUIPPED_RELICS && !activeRelicState.equipped.includes('lantern')) {
                    activeRelicState.equipped.push('lantern');
                }
            }
        });
        activeRelicState.equipped = activeRelicState.equipped
            .filter(id => activeRelicState.unlocked.includes(id))
            .slice(0, MAX_EQUIPPED_RELICS);
        if (changed) {
            saveActiveRelics();
            if (notifyNew && !inSelfTest && newlyUnlocked.length > 0) {
                const first = newlyUnlocked[0];
                const autoTag = activeRelicState.equipped.includes(first.id) ? ' & Equipped' : ' (Click Relics to Equip)';
                showToast(`${first.emoji} Relic Unlocked${autoTag}: ${first.name}!`);
            }
        }
        return newlyUnlocked;
    }

    function toggleEquipRelic(relicId) {
        const def = ACTIVE_RELICS.find(r => r.id === relicId);
        if (!def || !isRelicUnlocked(relicId)) return false;
        if (!activeRelicState.unlocked.includes(relicId)) {
            activeRelicState.unlocked.push(relicId);
        }
        const idx = activeRelicState.equipped.indexOf(relicId);
        if (idx >= 0) {
            activeRelicState.equipped.splice(idx, 1);
            saveActiveRelics();
            updateInventoryUI();
            refreshActiveRelicControls();
            if (!inSelfTest) {
                showToast(`Unequipped ${def.name}`);
                sfx('undo');
            }
            return true;
        }
        if (activeRelicState.equipped.length >= MAX_EQUIPPED_RELICS) {
            if (!inSelfTest) {
                showToast(`2/2 Relic slots full. Click an EQUIPPED relic to swap.`);
                sfx('error');
            }
            return false;
        }
        activeRelicState.equipped.push(relicId);
        saveActiveRelics();
        updateInventoryUI();
        refreshActiveRelicControls();
        if (!inSelfTest) {
            showToast(`${def.emoji} Equipped ${def.name}!`);
            sfx('loot');
        }
        return true;
    }

    function getUnpurgedDecoyBlock() {
        if (!item || !Array.isArray(item.decoys) || item.decoys.length === 0) return null;
        const tokenTexts = new Set((item.tokens || []).map(t => t.text));
        const pureDecoyTexts = new Set(item.decoys.map(d => d.text).filter(t => !tokenTexts.has(t)));
        if (pureDecoyTexts.size === 0) return null;
        const bankMatch = Array.from(bank.querySelectorAll('.block')).find(b => pureDecoyTexts.has(b.dataset.text));
        if (bankMatch) return bankMatch;
        return Array.from(board.querySelectorAll('.block')).find(b => pureDecoyTexts.has(b.dataset.text)) || null;
    }

    function refreshActiveRelicControls() {
        const hasMirror = isRelicEquipped('mirror');
        const hasAegis = isRelicEquipped('aegis');
        const hasHourglass = isRelicEquipped('hourglass');
        const hasLantern = isRelicEquipped('lantern');

        if (purgeDecoyBtn) {
            purgeDecoyBtn.classList.toggle('hidden', !hasMirror);
            if (hasMirror) {
                const decoyAvail = Boolean(getUnpurgedDecoyBlock());
                purgeDecoyBtn.disabled = locked || decoyPurgedThisFloor || !decoyAvail;
                purgeDecoyBtn.textContent = decoyPurgedThisFloor
                    ? '✨ Decoy Purged ✓'
                    : (decoyAvail ? '✨ Purge Decoy' : '✨ No Decoy');
            }
        }

        const hudPill = $('active-relic-hud');
        if (hudPill) {
            const parts = [];
            if (hasAegis) parts.push(aegisUsedThisFloor ? '🛡️ Aegis Spent' : '🛡️ Aegis Ready');
            if (hasHourglass) parts.push('⏳ +25% Clean');
            if (hasLantern) parts.push('🏮 Lantern');
            if (parts.length > 0) {
                hudPill.classList.remove('hidden');
                hudPill.classList.toggle('is-spent', hasAegis && aegisUsedThisFloor && !hasHourglass && !hasLantern);
                hudPill.textContent = parts.join(' · ');
            } else {
                hudPill.classList.add('hidden');
                hudPill.textContent = '';
            }
        }

        if (!hasLantern || locked) {
            clearLanternCue();
        }
    }

    function clearLanternCue() {
        if (board) {
            board.querySelectorAll('.drop-zone.lantern-cue-active').forEach(z => z.classList.remove('lantern-cue-active'));
        }
        if (bank) {
            bank.querySelectorAll('.block.lantern-pos-match').forEach(b => b.classList.remove('lantern-pos-match'));
        }
        const cuePill = $('lantern-cue-pill');
        if (cuePill) {
            cuePill.classList.add('hidden');
            cuePill.textContent = '';
        }
    }

    function updateLanternCue(active, hoveredBlock) {
        if (!active || locked || !item || !isRelicEquipped('lantern')) {
            clearLanternCue();
            return;
        }
        const slots = zones();
        const nextIdx = slots.findIndex(z => !blockIn(z));
        if (nextIdx < 0) {
            clearLanternCue();
            return;
        }
        const nextZone = slots[nextIdx];
        slots.forEach(z => z.classList.toggle('lantern-cue-active', z === nextZone));
        const slotInfo = item.slots && item.slots[nextIdx];
        const nextPos = nextZone.dataset.pos || (slotInfo && slotInfo.pos) || 'any';
        const nextLabel = (slotInfo && slotInfo.label) || nextPos;

        bank.querySelectorAll('.block').forEach((blk) => {
            const matches = nextPos !== 'any' && blk.dataset.pos === nextPos;
            blk.classList.toggle('lantern-pos-match', matches && (!hoveredBlock || hoveredBlock === blk));
        });

        const cuePill = $('lantern-cue-pill');
        if (cuePill) {
            const hoveredMatches = Boolean(hoveredBlock && nextPos !== 'any' && hoveredBlock.dataset.pos === nextPos);
            cuePill.textContent = hoveredMatches
                ? `🏮 Slot ${nextIdx + 1} Match: ${nextLabel}`
                : `🏮 Slot ${nextIdx + 1} Cue: ${nextLabel}`;
            cuePill.classList.remove('hidden');
        }
    }

    function purgeOneDecoy() {
        if (locked || decoyPurgedThisFloor || !isRelicEquipped('mirror')) return false;
        const decoyEl = getUnpurgedDecoyBlock();
        if (!decoyEl) return false;
        const decoyText = decoyEl.dataset.text || 'decoy';
        decoyPurgedThisFloor = true;
        if (!inSelfTest) {
            CryptFX.burstSnap(decoyEl, true);
            showFloatingText('✨ DECOY PURGED!', '#c084fc', decoyEl, 'float-crit');
            sfx('shield');
        }
        decoyEl.remove();
        refreshZones();
        refreshActiveRelicControls();
        setStatus(`✨ Mirror of Inversion banished decoy rune "${decoyText}"!`, '');
        announceSR(`Purged decoy rune ${decoyText}.`);
        return true;
    }
    const autopsyCard = $('syntax-autopsy-card');
    const floorDrawer = $('floor-drawer');
    const codexDrawer = $('codex-map-drawer');
    const codexBtn = $('btn-codex-map');
    const modal = $('prize-modal');
    const recapModal = $('recap-modal');
    const tierJumpBar = $('tier-jump-bar');

    /* ---------------- CLEAN SCREENSHARE GUARD ---------------- */

    function isCleanMode() {
        try {
            if (localStorage.getItem('gm_teacher_clean_screenshare') === 'true') return true;
        } catch (_) {}
        try {
            if (new URLSearchParams(location.search).get('wl') === '1') return true;
        } catch (_) {}
        return !!(document.body && document.body.classList.contains('gm-clean-screenshare'));
    }

    function syncCleanModeUI() {
        const clean = isCleanMode();
        if (clean && document.body && !document.body.classList.contains('gm-clean-screenshare')) {
            document.body.classList.add('gm-clean-screenshare');
        }
        const deskStrip = $('belfast-desk-strip');
        if (deskStrip) deskStrip.classList.toggle('hidden', clean);
        const storyLink = $('autopsy-story-link');
        if (storyLink && clean) storyLink.classList.add('hidden');
    }

    /* ---------------- VOICE & TIMERS ---------------- */

    function setBossVoiceBtnState(playing) {
        const btn = $('boss-voice-btn');
        if (!btn) return;
        btn.textContent = playing ? '⏹ Stop Voice' : '🔊 Boss Voice';
        btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }

    function stopBossVoice() {
        if (bossAudio) {
            try { bossAudio.pause(); bossAudio.currentTime = 0; } catch (_) {}
            bossAudio = null;
        }
        setBossVoiceBtnState(false);
    }

    function playBossVoice(floorIdx, force) {
        if (inSelfTest) return;
        const boss = bosses[floorIdx];
        if (!boss || !boss.audio) return;
        if (!force && !isSoundEnabled()) return;
        stopBossVoice();
        try {
            const audio = new Audio(boss.audio);
            audio.volume = 0.85;
            bossAudio = audio;
            setBossVoiceBtnState(true);
            audio.addEventListener('ended', () => {
                if (bossAudio === audio) {
                    bossAudio = null;
                    setBossVoiceBtnState(false);
                }
            });
            audio.addEventListener('error', () => {
                if (bossAudio === audio) {
                    bossAudio = null;
                    setBossVoiceBtnState(false);
                }
            });
            const p = audio.play();
            if (p && typeof p.catch === 'function') {
                p.catch(() => {
                    if (bossAudio === audio) {
                        bossAudio = null;
                        setBossVoiceBtnState(false);
                    }
                });
            }
        } catch (_) {
            bossAudio = null;
            setBossVoiceBtnState(false);
        }
    }

    function clearDuelTimerInterval() {
        if (duelTimerInterval) {
            clearInterval(duelTimerInterval);
            duelTimerInterval = null;
        }
    }

    function formatDuration(sec) {
        const s = Math.max(0, Math.floor(Number(sec) || 0));
        const mins = Math.floor(s / 60);
        const rem = s % 60;
        return `${mins}:${String(rem).padStart(2, '0')}`;
    }

    function getDuelActiveMs() {
        return duelElapsedMs + (duelTurnStartedAt !== null ? Math.max(0, Date.now() - duelTurnStartedAt) : 0);
    }

    function getDuelActiveSec() {
        return Math.min(3600, Math.floor(getDuelActiveMs() / 1000));
    }

    function pauseDuelTimer() {
        if (duelTurnStartedAt !== null) {
            duelElapsedMs += Math.max(0, Date.now() - duelTurnStartedAt);
            duelTurnStartedAt = null;
        }
        clearDuelTimerInterval();
    }

    function refreshDuelTimerUI() {
        const badge = $('duel-badge');
        if (!badge || !duelActive || !duelData) return;
        badge.textContent = `⚔️ Duel ${duelStep + 1}/${duelData.steps.length} · ${formatDuration(getDuelActiveSec())}`;
    }

    function syncStudyHabitDay() {
        if (inSelfTest) return '';
        if (window.CandidateDossier && typeof window.CandidateDossier.recordStudyDay === 'function') {
            try {
                return window.CandidateDossier.recordStudyDay();
            } catch (_) {}
        }
        const d = new Date();
        const todayKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        try {
            const raw = localStorage.getItem(STUDY_DAYS_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            const set = new Set();
            if (Array.isArray(parsed)) {
                parsed.forEach((entry) => {
                    if (typeof entry === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry)) {
                        set.add(entry);
                    }
                });
            }
            set.add(todayKey);
            localStorage.setItem(STUDY_DAYS_KEY, JSON.stringify(Array.from(set).sort().slice(-90)));
        } catch (_) {}
        return todayKey;
    }

    function resumeDuelTimer() {
        if (!(duelActive || dailySeedActive || bossRushActive || topicDrillActive) || locked) return;
        if (duelTurnStartedAt === null) {
            duelTurnStartedAt = Date.now();
        }
        if (duelActive && !duelTimerInterval && !inSelfTest) {
            duelTimerInterval = setInterval(refreshDuelTimerUI, 500);
        }
    }

    function resetDuelState() {
        clearDuelTimerInterval();
        duelActive = false;
        duelStep = 0;
        duelData = null;
        duelStepResults = [];
        duelStepHadNearMiss = false;
        duelElapsedMs = 0;
        duelTurnStartedAt = null;
    }

    function clearTransientTimers() {
        clearDuelTimerInterval();
        if (milestoneTimer) { clearTimeout(milestoneTimer); milestoneTimer = null; }
        if (lootTimer) { clearTimeout(lootTimer); lootTimer = null; }
        if (hintGlowTimer) { clearTimeout(hintGlowTimer); hintGlowTimer = null; }
        if (bossHitTimer) { clearTimeout(bossHitTimer); bossHitTimer = null; }
        if (gameOverTimer) { clearTimeout(gameOverTimer); gameOverTimer = null; }
        floatTimers.forEach(t => clearTimeout(t));
        floatTimers.clear();
        const popup = $('loot-announcement');
        if (popup) popup.classList.remove('show');
        document.querySelectorAll('.floating-text').forEach(el => el.remove());
    }

    function showToast(message) {
        if (inSelfTest || !message) return;
        const toast = $('crypt-toast');
        if (!toast) return;
        toast.textContent = stripEmDashes(message);
        toast.hidden = false;
        void toast.offsetWidth;
        toast.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
            toastTimer = setTimeout(() => {
                toast.hidden = true;
                toastTimer = null;
            }, 200);
        }, 2300);
    }

    const EM_DASH_RE = new RegExp('(?:\\u2014|' + ['&', 'm', 'dash;'].join('') + ')', 'gi');

    function stripEmDashes(str) {
        return String(str || '').replace(EM_DASH_RE, ': ');
    }

    function currentModeLabel() {
        if (dailySeedActive) return 'Daily Crypt';
        if (bossRushActive) return 'Boss Rush';
        if (duelActive) return 'Rune Duel';
        if (mistakeReplayActive) return 'Mistake Replay';
        if (topicDrillActive) return `${getTopicMeta(topicDrillSlug).shortLabel} Drill`;
        return 'Standard';
    }

    function formatHeartsDisplay(hearts, max = BOSS_RUSH_MAX_HEARTS) {
        const h = Math.min(max, Math.max(0, parseInt(hearts, 10) || 0));
        return '❤️'.repeat(h) + '🖤'.repeat(max - h);
    }

    function refreshBossRushHeartsUI(justLostHeart) {
        const heartsEl = $('boss-rush-hearts');
        const h = Math.min(BOSS_RUSH_MAX_HEARTS, Math.max(0, bossRushHearts));
        const icons = formatHeartsDisplay(h);
        if (heartsEl) {
            heartsEl.hidden = !bossRushActive;
            if (bossRushActive) {
                heartsEl.textContent = `${icons} ${h}/${BOSS_RUSH_MAX_HEARTS}`;
                heartsEl.setAttribute('aria-label', `${h} of ${BOSS_RUSH_MAX_HEARTS} Hearts remaining`);
                heartsEl.classList.toggle('is-low', h === 1);
                heartsEl.classList.toggle('is-empty', h === 0);
                if (justLostHeart && !inSelfTest) {
                    heartsEl.classList.remove('heart-lost');
                    void heartsEl.offsetWidth;
                    heartsEl.classList.add('heart-lost');
                }
            }
        }
        const badge = $('boss-rush-badge');
        if (badge && bossRushActive) {
            badge.textContent = `⚔️ Boss Rush ${bossRushStep + 1}/${BOSS_FLOORS.length} · ${icons}`;
        }
        const introBanner = $('boss-intro-banner');
        if (introBanner && bossRushActive && bosses[state.level]) {
            const fl = levels[state.level];
            introBanner.textContent = `⚔️ Boss Rush ${bossRushStep + 1}/${BOSS_FLOORS.length} · ${icons} (${h}/${BOSS_RUSH_MAX_HEARTS} Hearts) · Floor ${state.level + 1} (${fl.cefr})`;
        }
    }

    function recordMissedSpell(floorIdx, targetItem, userAttempt, explanation) {
        if (!targetItem || !targetItem.id || !levels[floorIdx]) return;
        const fl = levels[floorIdx];
        const entry = {
            id: targetItem.id,
            floorIdx,
            floorNum: floorIdx + 1,
            title: fl.title,
            cefr: fl.cefr,
            mode: currentModeLabel(),
            formula: fl.formula || '',
            userAttempt: stripEmDashes(userAttempt || ''),
            model: stripEmDashes(L.formatSentence(targetItem.answers[0])),
            explain: stripEmDashes(targetItem.explain || explanation || ''),
            item: targetItem
        };
        const upsert = (arr) => {
            const idx = arr.findIndex(m => m.id === entry.id);
            if (idx >= 0) arr[idx] = entry;
            else arr.push(entry);
        };
        upsert(allMissedSpells);
        upsert(runMissedSpells);
        refreshStudyNotesButtons();
    }

    function getMissedSpellsForContext(sourceMode) {
        if (sourceMode === 'codex' || sourceMode === 'sidebar' || sourceMode === 'campaign') {
            return allMissedSpells.slice();
        }
        return runMissedSpells.length > 0 ? runMissedSpells.slice() : allMissedSpells.slice();
    }

    function refreshStudyNotesButtons(recapModeOverride) {
        const allCount = allMissedSpells.length;
        const codexBtnNotes = $('codex-copy-notes-btn');
        if (codexBtnNotes) {
            codexBtnNotes.textContent = allCount > 0
                ? `📋 Copy Missed Spells / Study Notes (${allCount})`
                : '📋 Copy Missed Spells / Study Notes';
        }
        const sideBtn = $('btn-sidebar-copy-notes');
        if (sideBtn) {
            sideBtn.textContent = allCount > 0
                ? `📋 Copy Missed Spells / Study Notes (${allCount})`
                : '📋 Copy Missed Spells / Study Notes';
        }
        const recapNotesBtn = $('btn-copy-study-notes');
        if (recapNotesBtn) {
            const mode = recapModeOverride || activeRecapMode || 'campaign';
            const modeList = getMissedSpellsForContext(mode);
            recapNotesBtn.textContent = modeList.length > 0
                ? `📋 Copy Missed Spells / Study Notes (${modeList.length})`
                : '📋 Copy Missed Spells / Study Notes';
        }
    }

    function buildStudyNotesText(sourceMode) {
        const mode = sourceMode || activeRecapMode || 'codex';
        const today = typeof L.getTodaySeed === 'function' ? L.getTodaySeed() : new Date().toISOString().slice(0, 10);
        const topicTitleLabel = getTopicMeta(topicDrillActive ? topicDrillSlug : topicDrillLastSlug).label;
        const modeTitleMap = {
            daily: `Daily Crypt (${(dailyGauntletData && dailyGauntletData.seed) || today})`,
            boss: 'Boss Rush Victory (5 Bosses)',
            boss_gameover: 'Boss Rush (Game Over)',
            duel: 'Rune Duel',
            replay: 'Mistake Replay',
            topic: `Topic Drill: ${topicTitleLabel}`,
            campaign: 'Standard Crypt Campaign',
            codex: 'Crypt Study Session',
            sidebar: 'Crypt Study Session'
        };
        const missedList = getMissedSpellsForContext(mode);
        const lines = [
            `Grammar Crypt Study Notes (${today})`,
            `Mode: ${modeTitleMap[mode] || currentModeLabel()} | Missed Spells: ${missedList.length}`,
            ''
        ];

        if (missedList.length > 0) {
            missedList.forEach((m, idx) => {
                lines.push(`${idx + 1}. Floor ${m.floorNum} (${m.cefr}): ${m.title}`);
                if (m.userAttempt) lines.push(`   Your attempt: ${m.userAttempt}`);
                lines.push(`   Exact model: ${m.model}`);
                if (m.formula) lines.push(`   Blueprint: ${m.formula}`);
                if (m.explain) lines.push(`   Rule: ${m.explain}`);
                lines.push('');
            });
        } else {
            const fallbackSteps = mode === 'daily'
                ? dailyStepResults.filter(Boolean)
                : ((mode === 'boss' || mode === 'boss_gameover')
                    ? bossRushResults.filter(Boolean)
                    : (mode === 'duel'
                        ? duelStepResults.filter(Boolean)
                        : (mode === 'topic' ? topicDrillResults.filter(Boolean) : [])));
            lines.push('0 missed spells recorded. Target syntax models for review:');
            lines.push('');
            if (fallbackSteps.length > 0) {
                fallbackSteps.forEach((st, idx) => {
                    const fl = levels[st.floorIdx] || {};
                    lines.push(`${idx + 1}. Floor ${st.floorIdx + 1} (${st.cefr}): ${st.title}`);
                    lines.push(`   Exact model: ${st.sentence}`);
                    if (fl.formula) lines.push(`   Blueprint: ${fl.formula}`);
                    if (st.explain) lines.push(`   Rule: ${st.explain}`);
                    lines.push('');
                });
            } else if (item && levels[state.level]) {
                const fl = levels[state.level];
                lines.push(`1. Floor ${state.level + 1} (${fl.cefr}): ${fl.title}`);
                lines.push(`   Exact model: ${L.formatSentence(item.answers[0])}`);
                if (fl.formula) lines.push(`   Blueprint: ${fl.formula}`);
                if (item.explain) lines.push(`   Rule: ${item.explain}`);
                lines.push('');
            }
        }
        return stripEmDashes(lines.join('\n').trim());
    }

    function copyStudyNotes(sourceMode, triggerBtn) {
        const mode = sourceMode || activeRecapMode || 'codex';
        const text = buildStudyNotesText(mode);
        if (triggerBtn) triggerBtn.dataset.lastStudyNotes = text;
        const onCopied = () => {
            showToast('Copied! Study notes ready to paste.');
            announceSR('Copied missed spells and study notes to clipboard.');
            if (triggerBtn) {
                triggerBtn.textContent = '✓ Copied!';
                setTimeout(() => {
                    refreshStudyNotesButtons(activeRecapMode);
                }, 2200);
            }
            trackCryptEvent('crypt_study_notes_copied', {
                tool: mode,
                missed: getMissedSpellsForContext(mode).length
            });
            sfx('loot');
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(onCopied).catch(() => fallbackCopyText(text, onCopied));
        } else {
            fallbackCopyText(text, onCopied);
        }
        return text;
    }

    function loadState() {
        state = ensureStateShape(L.store.load());
    }

    function saveState() {
        if (inSelfTest) return;
        const toSave = ((dailySeedActive || bossRushActive || duelActive || mistakeReplayActive || topicDrillActive) && campaignLevel !== null)
            ? { ...state, level: campaignLevel }
            : state;
        L.store.save(toSave);
    }

    function setStatus(text, kind) {
        if (!statusEl) return;
        statusEl.textContent = text;
        statusEl.className = 'status-panel' + (kind ? ' ' + kind : '');
    }

    const zones = () => Array.from(board.querySelectorAll('.drop-zone'));
    const blockIn = (zone) => zone.querySelector('.block');

    function previousDaySeed(seedStr) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(seedStr || ''))) return '';
        const [y, m, d] = seedStr.split('-').map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d));
        dt.setUTCDate(dt.getUTCDate() - 1);
        return dt.toISOString().slice(0, 10);
    }

    function tierForFloor(floorIdx) {
        if (floorIdx < 5) return 'b1';
        if (floorIdx < 10) return 'b2';
        if (floorIdx < 20) return 'c1';
        return 'c2';
    }

    function applyActAtmosphere(floorIdx) {
        const actNum = Math.min(5, Math.max(1, Math.floor((Number(floorIdx) || 0) / 5) + 1));
        const atm = ACT_ATMOSPHERES[actNum - 1] || ACT_ATMOSPHERES[0];
        if (document.documentElement) {
            document.documentElement.dataset.act = String(actNum);
        }
        if (document.body) {
            document.body.dataset.act = String(actNum);
        }
        const grid = document.querySelector('.layout-grid');
        if (grid) {
            grid.dataset.act = String(actNum);
        }
        CryptFX.setAct(actNum);
        return atm;
    }

    function syncModeBodyClasses() {
        if (!document.body) return;
        document.body.classList.toggle('daily-mode', dailySeedActive);
        document.body.classList.toggle('duel-mode', duelActive);
        document.body.classList.toggle('replay-mode', mistakeReplayActive);
        document.body.classList.toggle('topic-mode', topicDrillActive);
        applyActAtmosphere(state.level);
    }

    function updateProgressRibbon() {
        const clearedCount = Array.isArray(state.completed) ? state.completed.length : 0;
        const clearedLabel = $('floors-cleared-label');
        if (clearedLabel) clearedLabel.textContent = `${clearedCount} / ${levels.length} Floors Cleared`;
        const currentActIdx = Math.min(4, Math.max(0, Math.floor(state.level / 5)));
        const atm = ACT_ATMOSPHERES[currentActIdx] || ACT_ATMOSPHERES[0];
        const actLabel = $('act-current-label');
        if (actLabel) {
            actLabel.textContent = ACT_LABELS[currentActIdx] || 'Act I · B1';
            actLabel.title = `${atm.short} · ${atm.name}`;
        }
        const bar = $('act-progress-bar');
        if (bar) {
            bar.setAttribute('aria-valuenow', String(clearedCount));
            const completedSet = new Set(state.completed || []);
            bar.querySelectorAll('.act-seg').forEach((seg, idx) => {
                let done = 0;
                for (let f = idx * 5; f < idx * 5 + 5; f++) {
                    if (completedSet.has(f)) done++;
                }
                const pct = Math.round((done / 5) * 100);
                const fill = seg.querySelector('.act-seg-fill');
                if (fill) fill.style.width = `${pct}%`;
                seg.classList.toggle('is-current', idx === currentActIdx);
                seg.classList.toggle('is-complete', done >= 5);
            });
        }
    }

    function renderSessionMistakesCard() {
        const card = $('session-mistakes-card');
        const countEl = $('session-mistakes-count');
        if (!card || !countEl) return;
        const n = sessionMistakes.length;
        const show = n > 0 && !mistakeReplayActive;
        card.classList.toggle('hidden', !show);
        if (show) {
            countEl.textContent = `${n} missed rune${n === 1 ? '' : 's'} ready for replay`;
        }
    }

    function renderBossSealPips(totalSeals) {
        const container = $('boss-seal-pips');
        if (!container) return;
        container.textContent = '';
        const count = Math.max(1, Number(totalSeals) || 5);
        for (let i = 0; i < count; i++) {
            const pip = document.createElement('span');
            pip.className = 'boss-seal-pip is-intact';
            pip.dataset.sealIdx = String(i);
            pip.style.setProperty('--seal-idx', String(i));
            pip.setAttribute('aria-hidden', 'true');
            pip.textContent = '◆';
            container.appendChild(pip);
        }
    }

    function updateBossWard(phase, extraPct) {
        const arena = $('boss-arena');
        const fill = $('boss-hp-fill');
        const pctEl = $('boss-hp-pct');
        const bar = $('boss-hp-progressbar');
        const phaseLabel = $('boss-phase-label');
        const sealCountEl = $('boss-seal-count');
        const pipsWrap = $('boss-seal-pips');
        const avatar = $('boss-avatar');
        if (!arena || !bosses[state.level]) return;

        const slots = zones();
        const total = Math.max(1, slots.length);
        const filled = slots.filter(z => !!blockIn(z)).length;
        if (pipsWrap && pipsWrap.children.length !== total) {
            renderBossSealPips(total);
        }
        const pips = pipsWrap ? Array.from(pipsWrap.querySelectorAll('.boss-seal-pip')) : [];

        let pct = 100;
        let labelText = 'Seals Intact';
        let sealText = `${total} / ${total} Seals Intact`;

        if (phase === 'defeated') {
            pct = 0;
            labelText = 'Seals Shattered';
            sealText = `0 / ${total} Seals · Shattered!`;
            arena.classList.add('boss-defeated');
            arena.classList.remove('ward-telegraph', 'boss-enraged');
            if (avatar) {
                avatar.classList.remove('boss-enraged', 'boss-hit');
                avatar.classList.add('boss-shattered');
            }
            pips.forEach((pip) => {
                pip.classList.remove('is-intact', 'is-cracked', 'just-cracked', 'is-repelled');
                pip.classList.add('is-shattered');
                pip.textContent = '◇';
            });
            lastBossCrackedCount = total;
        } else if (phase === 'repelled') {
            const base = Math.max(25, Math.round(((total - Math.max(0, filled - 1)) / total) * 100));
            pct = Math.min(100, base + (Number(extraPct) || 15));
            const holding = Math.max(1, total - Math.max(0, filled - 1));
            labelText = 'Ward Repelled!';
            sealText = `${holding} / ${total} Seals Holding`;
            arena.classList.remove('boss-defeated', 'ward-telegraph');
            arena.classList.toggle('boss-enraged', pct > 0 && pct <= 50);
            if (avatar) {
                avatar.classList.remove('boss-shattered');
                avatar.classList.toggle('boss-enraged', pct > 0 && pct <= 50);
            }
            void arena.offsetWidth;
            arena.classList.add('ward-telegraph');
            pips.forEach((pip) => {
                pip.classList.remove('is-repelled');
                void pip.offsetWidth;
                pip.classList.add('is-repelled');
            });
            CryptFX.burstSealRepel(pipsWrap || arena);
        } else {
            arena.classList.remove('boss-defeated');
            const prevCracked = lastBossCrackedCount;
            const crackedSlots = Math.min(filled, total);
            pct = filled === 0 ? 100 : Math.max(12, Math.round(((total - crackedSlots) / total) * 100));
            const remaining = Math.max(0, total - crackedSlots);
            const enraged = pct > 0 && pct <= 50;

            arena.classList.toggle('boss-enraged', enraged);
            if (avatar) {
                avatar.classList.remove('boss-shattered');
                avatar.classList.toggle('boss-enraged', enraged);
            }

            if (remaining === 0) {
                labelText = 'Final Seal Exposed!';
                sealText = `Final Seal Straining (${total}/${total})`;
            } else if (crackedSlots > 0) {
                labelText = enraged ? 'Guardian Enraged!' : 'Seals Cracking';
                sealText = `${remaining} / ${total} Seals Intact`;
            } else {
                labelText = 'Seals Intact';
                sealText = `${total} / ${total} Seals Intact`;
            }

            let newlyCrackedPip = null;
            pips.forEach((pip, idx) => {
                pip.classList.remove('is-shattered', 'is-repelled');
                if (idx < crackedSlots) {
                    const newlyCracked = idx >= prevCracked && crackedSlots > prevCracked;
                    pip.classList.remove('is-intact');
                    pip.classList.add('is-cracked');
                    pip.textContent = '◈';
                    if (newlyCracked && !inSelfTest) {
                        newlyCrackedPip = pip;
                        pip.classList.remove('just-cracked');
                        void pip.offsetWidth;
                        pip.classList.add('just-cracked');
                        CryptFX.burstSealCrack(pip, crackedSlots, total);
                    }
                } else {
                    pip.classList.remove('is-cracked', 'just-cracked');
                    pip.classList.add('is-intact');
                    pip.textContent = '◆';
                }
            });

            if (crackedSlots > prevCracked && !inSelfTest) {
                sfx('sealCrack', crackedSlots / total);
                const boltTarget = avatar || newlyCrackedPip || pipsWrap || arena;
                CryptFX.fireSpellBolt(lastPlacedZoneEl || board, boltTarget, {
                    palette: enraged ? 'shatter' : 'seal',
                    dur: 0.28,
                    onImpact: () => {
                        triggerBossHitRecoil();
                    }
                });
                triggerBossHitRecoil();
                showFloatingText('-1 SEAL!', enraged ? '#fb7185' : '#facc15', avatar || newlyCrackedPip || arena, 'float-boss');
            }
            lastBossCrackedCount = crackedSlots;
        }

        if (fill) {
            fill.style.width = `${pct}%`;
            fill.classList.toggle('is-low', pct > 0 && pct <= 45);
            fill.classList.toggle('is-shattered', pct === 0);
        }
        if (pctEl) pctEl.textContent = `${pct}%`;
        if (bar) bar.setAttribute('aria-valuenow', String(pct));
        if (sealCountEl) sealCountEl.textContent = sealText;
        if (phaseLabel) {
            phaseLabel.textContent = labelText;
            phaseLabel.classList.toggle('is-straining', pct > 0 && pct <= 45);
            phaseLabel.classList.toggle('is-shattered', pct === 0);
        }
    }

    function clearFeedbackDiff() {
        activeWrongSlotIndex = -1;
        const card = $('feedback-diff-card');
        if (card) {
            card.classList.add('hidden');
            card.classList.remove('is-near');
        }
    }

    function renderFeedbackDiff(currentTexts, checkRes, ruleExplanation) {
        const card = $('feedback-diff-card');
        const badge = $('diff-card-badge');
        const tokenRow = $('diff-token-row');
        const ruleBox = $('diff-rule-box');
        const popBtn = $('btn-pop-wrong-rune');
        if (!card || !tokenRow || !ruleBox) return;

        const isNear = checkRes && checkRes.result === 'near';
        const firstWrong = typeof checkRes.firstWrong === 'number' ? checkRes.firstWrong : -1;
        activeWrongSlotIndex = (!isNear && firstWrong >= 0) ? firstWrong : -1;

        card.classList.remove('hidden');
        card.classList.toggle('is-near', isNear);

        if (badge) {
            badge.textContent = isNear
                ? 'Near-Miss: Target Structure Required'
                : (checkRes.isDecoy ? `Decoy Trap at Slot ${firstWrong + 1}` : `Syntax Slip at Slot ${firstWrong + 1}`);
        }
        if (popBtn) {
            if (!isNear && firstWrong >= 0) {
                popBtn.classList.remove('hidden');
                popBtn.textContent = checkRes.isDecoy
                    ? `↩ Remove Decoy "${currentTexts[firstWrong]}"`
                    : `↩ Return Rune ${firstWrong + 1}`;
            } else {
                popBtn.classList.add('hidden');
            }
        }

        tokenRow.textContent = '';
        (currentTexts || []).forEach((tok, idx) => {
            const chip = document.createElement('span');
            chip.className = 'diff-chip';
            if (isNear) {
                chip.classList.add('diff-chip-near');
                chip.textContent = tok;
            } else if (idx < firstWrong) {
                chip.classList.add('diff-chip-ok');
                chip.textContent = `✓ ${tok}`;
            } else if (idx === firstWrong) {
                chip.classList.add(checkRes.isDecoy ? 'diff-chip-decoy' : 'diff-chip-wrong');
                chip.append(document.createTextNode(tok + ' '));
                const tag = document.createElement('span');
                tag.className = 'diff-chip-tag';
                tag.textContent = checkRes.isDecoy ? 'Decoy' : `Slot ${idx + 1}`;
                chip.appendChild(tag);
            } else {
                chip.textContent = tok;
            }
            tokenRow.appendChild(chip);
        });

        ruleBox.textContent = '';
        const why = document.createElement('div');
        const strong = document.createElement('strong');
        strong.textContent = isNear ? 'C1 Shift Needed: ' : 'Why it slipped: ';
        why.append(strong, document.createTextNode(ruleExplanation || 'Check word order and auxiliary agreement.'));
        ruleBox.appendChild(why);

        const fl = levels[state.level];
        if (fl && fl.formula) {
            const formSpan = document.createElement('span');
            formSpan.className = 'diff-rule-formula';
            formSpan.textContent = `Blueprint: ${fl.formula}`;
            ruleBox.appendChild(formSpan);
        }
    }

    function popWrongRune() {
        if (locked || activeWrongSlotIndex < 0) return;
        const slotNum = activeWrongSlotIndex + 1;
        const slots = zones();
        const zone = slots[activeWrongSlotIndex];
        if (!zone) return;
        const blk = blockIn(zone);
        if (!blk) return;
        const text = blk.dataset.text || '';
        bank.appendChild(blk);
        sfx('undo');
        setTarget(zone);
        clearFeedbackDiff();
        refreshZones();
        setStatus(`Returned "${text}" to the bank. Pick a replacement rune for Slot ${slotNum}.`, '');
        announceSR(`Returned ${text} to the rune bank.`);
        const firstBankRune = bank.querySelector('.block');
        if (firstBankRune) {
            try { firstBankRune.focus(); } catch (_) {}
        }
    }

    function triggerPanelImpact(kind) {
        if (inSelfTest) return;
        const panel = board ? board.closest('.panel') : null;
        if (!panel) return;
        panel.classList.remove('impact-hit', 'impact-crit');
        void panel.offsetWidth;
        panel.classList.add(kind === 'crit' ? 'impact-crit' : 'impact-hit');
    }

    function refreshHud() {
        const isOpen = floorDrawer && !floorDrawer.classList.contains('hidden');
        if ($('level-display')) {
            $('level-display').textContent = `Floor: ${state.level + 1}/${levels.length} ${isOpen ? '▴' : '▾'}`;
            $('level-display').setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
        if ($('progress-pill')) {
            $('progress-pill').setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
        if ($('rank-display')) {
            const prefix = state.playerName ? `${state.playerName} · ` : '';
            $('rank-display').textContent = `⚔️ ${prefix}Rank ${Math.floor(state.xp / XP_PER_RANK) + 1}`;
        }
        if ($('gold-counter')) $('gold-counter').textContent = `🪙 ${state.gold}`;
        if ($('xp-counter')) $('xp-counter').textContent = `🔮 ${state.xp % XP_PER_RANK}/${XP_PER_RANK}`;

        const shields = state.streakShields || 0;
        const streakEl = $('streak-display');
        if (streakEl) {
            streakEl.textContent = shields > 0 ? `🔥 ${state.streak} 🛡️${shields}` : `🔥 ${state.streak}`;
            streakEl.title = shields > 0
                ? `Streak: ${state.streak} (${shields} Streak Shield${shields > 1 ? 's' : ''} active)`
                : 'Streak';
            streakEl.classList.toggle('streak-hot', state.streak >= 3 && state.streak < 5);
            streakEl.classList.toggle('streak-blazing', state.streak >= 5 && state.streak < 10);
            streakEl.classList.toggle('streak-mythic', state.streak >= 10);
        }

        const shieldBtn = $('buy-shield-btn');
        if (shieldBtn) {
            shieldBtn.textContent = shields >= 3
                ? '🛡️ Streak Shields Full (3/3)'
                : `🛡️ Buy Streak Shield (50 🪙) · ${shields}/3`;
            shieldBtn.disabled = shields >= 3 || state.gold < 50;
        }

        if ($('boss-rush-badge')) {
            if (bossRushActive) {
                $('boss-rush-badge').classList.remove('hidden');
                $('boss-rush-badge').textContent = `⚔️ Boss Rush ${bossRushStep + 1}/${BOSS_FLOORS.length} · ${formatHeartsDisplay(bossRushHearts)}`;
            } else {
                $('boss-rush-badge').classList.add('hidden');
            }
        }
        if ($('boss-rush-hud-btn')) {
            $('boss-rush-hud-btn').classList.toggle('active', bossRushActive);
            $('boss-rush-hud-btn').textContent = bossRushActive
                ? `⏹️ Exit Boss Rush (${bossRushStep + 1}/${BOSS_FLOORS.length})`
                : '⚔️ Boss Rush (5 Bosses)';
        }
        if ($('boss-rush-btn')) {
            $('boss-rush-btn').classList.toggle('active', bossRushActive);
            $('boss-rush-btn').textContent = bossRushActive
                ? `⏹️ Exit Boss Rush (${bossRushStep + 1}/${BOSS_FLOORS.length})`
                : '⚔️ Boss Rush (5 Bosses)';
        }
        if ($('pool-count-badge')) {
            const total = L.totalItems || levels.reduce((sum, fl) => sum + fl.pool.length, 0);
            $('pool-count-badge').textContent = `📜 ${total} Challenges`;
        }
        if ($('crypt-eyebrow')) {
            const total = L.totalItems || levels.reduce((sum, fl) => sum + fl.pool.length, 0);
            const atm = ACT_ATMOSPHERES[Math.min(4, Math.max(0, Math.floor(state.level / 5)))] || ACT_ATMOSPHERES[0];
            $('crypt-eyebrow').textContent = `${levels.length} Floors · ${total} B1–C2 Syntax Challenges · ${atm.name}`;
        }
        if ($('daily-seed-badge')) {
            if (dailySeedActive && dailyGauntletData) {
                $('daily-seed-badge').classList.remove('hidden');
                $('daily-seed-badge').textContent = `DAILY CRYPT · ${dailyGauntletData.seed} · ${dailySeedStep + 1}/${dailyGauntletData.steps.length}`;
            } else {
                $('daily-seed-badge').classList.add('hidden');
            }
        }
        if ($('daily-seed-hud-btn')) {
            $('daily-seed-hud-btn').classList.toggle('active', dailySeedActive);
            $('daily-seed-hud-btn').textContent = dailySeedActive
                ? `⏹️ Exit Daily (${dailySeedStep + 1}/5)`
                : '🎲 Daily Crypt (5 Rooms)';
        }
        if ($('daily-seed-btn')) {
            const seedLabel = typeof L.getTodaySeed === 'function' ? L.getTodaySeed() : '';
            $('daily-seed-btn').classList.toggle('active', dailySeedActive);
            $('daily-seed-btn').textContent = dailySeedActive
                ? `⏹️ Exit Daily Crypt (${dailySeedStep + 1}/5)`
                : `🎲 Daily Crypt (5 Rooms) · ${seedLabel}`;
        }
        if ($('duel-badge')) {
            if (duelActive && duelData) {
                $('duel-badge').classList.remove('hidden');
                refreshDuelTimerUI();
            } else {
                $('duel-badge').classList.add('hidden');
            }
        }
        if ($('duel-hud-btn')) {
            $('duel-hud-btn').classList.toggle('active', duelActive);
            $('duel-hud-btn').textContent = (duelActive && duelData)
                ? `⏹️ Exit Duel (${duelStep + 1}/${duelData.steps.length})`
                : '⚔️ Duel';
        }
        if ($('mistake-replay-badge')) {
            if (mistakeReplayActive && mistakeReplayQueue.length > 0) {
                $('mistake-replay-badge').classList.remove('hidden');
                $('mistake-replay-badge').textContent = `🔁 Mistake Replay ${mistakeReplayStep + 1}/${mistakeReplayQueue.length}`;
            } else {
                $('mistake-replay-badge').classList.add('hidden');
            }
        }
        if ($('topic-drill-badge')) {
            if (topicDrillActive && topicDrillQueue.length > 0) {
                const tMeta = getTopicMeta(topicDrillSlug);
                $('topic-drill-badge').classList.remove('hidden');
                $('topic-drill-badge').textContent = `🎯 ${tMeta.shortLabel} Drill · ${topicDrillStep + 1}/${topicDrillQueue.length}`;
            } else {
                $('topic-drill-badge').classList.add('hidden');
            }
        }

        const topicSelect = $('topic-focus-select');
        if (topicSelect) {
            topicSelect.value = topicDrillActive ? topicDrillSlug : 'all';
        }
        document.querySelectorAll('.topic-pill[data-topic-slug]').forEach((btn) => {
            const slug = btn.getAttribute('data-topic-slug');
            const isActive = topicDrillActive && topicDrillSlug === slug;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
        document.querySelectorAll('.drawer-topic-btn[data-topic-slug]').forEach((btn) => {
            const slug = btn.getAttribute('data-topic-slug');
            const isActive = topicDrillActive ? (topicDrillSlug === slug) : (slug === 'all');
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        if (tierJumpBar) {
            const activeTier = tierForFloor(state.level);
            tierJumpBar.querySelectorAll('.tier-pill[data-jump-tier]').forEach(btn => {
                const isActive = !dailySeedActive && !bossRushActive && !duelActive && !mistakeReplayActive && !topicDrillActive && btn.dataset.jumpTier === activeTier;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
            const dailyPill = tierJumpBar.querySelector('.tier-pill[data-jump-mode="daily"]');
            if (dailyPill) {
                dailyPill.classList.toggle('active', dailySeedActive);
                dailyPill.setAttribute('aria-pressed', dailySeedActive ? 'true' : 'false');
            }
            const bossPill = tierJumpBar.querySelector('.tier-pill[data-jump-mode="boss"]');
            if (bossPill) {
                bossPill.classList.toggle('active', bossRushActive);
                bossPill.setAttribute('aria-pressed', bossRushActive ? 'true' : 'false');
            }
        }

        syncModeBodyClasses();
        updateProgressRibbon();
        renderSessionMistakesCard();
        refreshBossRushHeartsUI(false);
        renderTopicDrillBanner();
        syncSovereignBadges();
        refreshStudyNotesButtons();
    }

    function buildTopicShareUrl(slug) {
        const cleanSlug = resolveTopicSlug(slug) || 'inversion';
        if (cleanSlug === 'all') return TOPIC_SHARE_BASE_URL;
        return `${TOPIC_SHARE_BASE_URL}?topic=${encodeURIComponent(cleanSlug)}`;
    }

    function populateTopicFocusControls() {
        const select = $('topic-focus-select');
        if (select) {
            select.textContent = '';
            TOPIC_CATALOG.forEach((entry) => {
                const count = (topicBuckets[entry.slug] || []).length;
                const opt = document.createElement('option');
                opt.value = entry.slug;
                opt.textContent = `${entry.label} (${count})`;
                select.appendChild(opt);
            });
            select.value = topicDrillActive ? topicDrillSlug : 'all';
        }
        const shortChipLabels = {
            inversion: 'Inversion',
            clefts: 'Clefts',
            conditionals: 'Conditionals',
            passives: 'Passives',
            modals: 'Modals',
            questions: 'Questions'
        };
        document.querySelectorAll('.topic-pill[data-topic-slug]').forEach((btn) => {
            const slug = btn.getAttribute('data-topic-slug');
            const count = (topicBuckets[slug] || []).length;
            const base = shortChipLabels[slug] || getTopicMeta(slug).shortLabel;
            btn.textContent = `${base} (${count})`;
        });
        const drawerSub = $('drawer-topic-sub');
        if (drawerSub) {
            const totalAll = (topicBuckets.all || []).length;
            drawerSub.textContent = `All ${totalAll} spells partitioned across 6 focused families`;
        }
    }

    function renderDrawerTopicGrid() {
        const grid = $('drawer-topic-grid');
        if (!grid) return;
        grid.textContent = '';
        const solvedSet = new Set(state.solvedIds || []);
        TOPIC_CATALOG.forEach((entry) => {
            const entries = topicBuckets[entry.slug] || [];
            if (entries.length === 0) return;
            const solvedInBucket = entries.filter(e => e.item && solvedSet.has(e.item.id)).length;
            const btn = document.createElement('button');
            btn.type = 'button';
            const isActive = topicDrillActive ? (topicDrillSlug === entry.slug) : (entry.slug === 'all');
            btn.className = 'drawer-topic-btn' + (isActive ? ' active' : '');
            btn.dataset.topicSlug = entry.slug;
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');

            const title = document.createElement('span');
            title.className = 'drawer-topic-btn-title';
            title.textContent = `${entry.label} (${entries.length})`;

            const meta = document.createElement('span');
            meta.className = 'drawer-topic-btn-meta';
            meta.textContent = entry.slug === 'all'
                ? `${solvedInBucket}/${entries.length} mastered · 25 floors`
                : `${solvedInBucket}/${entries.length} mastered · ?topic=${entry.slug}`;

            btn.append(title, meta);
            btn.addEventListener('click', () => {
                if (entry.slug === 'all') {
                    if (topicDrillActive || dailySeedActive || bossRushActive || duelActive || mistakeReplayActive) {
                        exitSpecialModeAndRestoreCampaign();
                        setStatus('Returned to All Chambers (262 spells across 25 floors).', '');
                    }
                    toggleFloorDrawer(false);
                    sfx('focus');
                } else {
                    startTopicDrill(entry.slug, false);
                }
            });
            grid.appendChild(btn);
        });
    }

    function renderTopicDrillBanner() {
        const banner = $('topic-drill-banner');
        if (!banner) return;
        if (!topicDrillActive || topicDrillQueue.length === 0) {
            banner.classList.add('hidden');
            return;
        }
        banner.classList.remove('hidden');
        const meta = getTopicMeta(topicDrillSlug);
        const total = topicDrillQueue.length;
        const currentNum = Math.min(total, topicDrillStep + 1);
        const solvedSteps = topicDrillResults.filter(Boolean);
        const cleanCount = solvedSteps.filter(s => s.emoji === '🟩').length;
        const fl = levels[state.level] || {};
        const counterEl = $('topic-drill-counter');
        const subEl = $('topic-drill-sub');
        const finishBtn = $('btn-topic-finish');

        if (counterEl) {
            counterEl.textContent = `🎯 ${meta.shortLabel} Drill · ${currentNum}/${total}`;
        }
        if (subEl) {
            const shuffleTag = topicDrillShuffled ? ' · Shuffled' : '';
            subEl.textContent = `${cleanCount}/${solvedSteps.length} clean · Floor ${state.level + 1} (${fl.cefr || 'C1'})${shuffleTag}`;
        }
        if (finishBtn) {
            finishBtn.disabled = solvedSteps.length === 0 && runMissedSpells.length === 0;
        }
    }

    function copyTopicDeepLink(slug, triggerBtn) {
        const resolved = resolveTopicSlug(slug) || (topicDrillActive ? topicDrillSlug : 'all');
        const url = buildTopicShareUrl(resolved);
        const btn = triggerBtn || $('btn-topic-copy-link');
        if (btn) btn.dataset.topicUrl = url;
        const onCopied = () => {
            showToast('Topic drill link copied!');
            announceSR('Copied direct topic drill link to clipboard.');
            if (btn) {
                const orig = btn.dataset.origLabel || btn.textContent;
                btn.dataset.origLabel = orig;
                btn.textContent = '✓ Link Copied!';
                setTimeout(() => {
                    if (btn) btn.textContent = orig;
                }, 2000);
            }
            trackCryptEvent('crypt_topic_link_copied', { topic: resolved });
            sfx('loot');
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(url).then(onCopied).catch(() => fallbackCopyText(url, onCopied));
        } else {
            fallbackCopyText(url, onCopied);
        }
        return url;
    }

    function startTopicDrill(rawSlug, silent, options) {
        const slug = resolveTopicSlug(rawSlug);
        if (!slug) return false;
        if (slug === 'all') {
            if (topicDrillActive || dailySeedActive || bossRushActive || duelActive || mistakeReplayActive) {
                exitSpecialModeAndRestoreCampaign();
                setStatus('Returned to All Chambers (262 spells across 25 floors).', '');
            } else {
                refreshHud();
            }
            toggleFloorDrawer(false);
            if (!silent) sfx('focus');
            return true;
        }
        const entries = topicBuckets[slug] || [];
        if (entries.length === 0) return false;

        clearTransientTimers();
        if (campaignLevel === null) campaignLevel = state.level;
        bossRushActive = false;
        bossRushStep = 0;
        bossRushResults = [];
        bossRushHearts = BOSS_RUSH_MAX_HEARTS;
        bossRushGameOver = false;
        bossRushLastScore = 0;
        dailySeedActive = false;
        dailySeedStep = 0;
        dailyGauntletData = null;
        dailyStepResults = [];
        dailyStepHadNearMiss = false;
        mistakeReplayActive = false;
        mistakeReplayStep = 0;
        mistakeReplayQueue = [];
        mistakeReplayResults = [];
        resetDuelState();

        const shouldShuffle = Boolean(options && options.shuffle);
        const ordered = shouldShuffle ? L.shuffle(entries) : entries.slice();
        topicDrillQueue = ordered.map((e, idx) => ({
            step: idx + 1,
            floorIdx: e.floorIdx,
            item: e.item,
            title: e.title,
            cefr: e.cefr
        }));
        topicDrillActive = true;
        topicDrillSlug = slug;
        topicDrillLastSlug = slug;
        topicDrillStep = 0;
        topicDrillResults = [];
        topicDrillHadNearMiss = false;
        topicDrillShuffled = shouldShuffle;
        topicDrillCompleted = false;
        runMissedSpells = [];

        const first = topicDrillQueue[0];
        state.level = first.floorIdx;
        item = first.item;
        saveState();
        toggleFloorDrawer(false);
        initLevel(true);

        const meta = getTopicMeta(slug);
        setStatus(`🎯 ${meta.label} Drill · 1/${topicDrillQueue.length} engaged!${shouldShuffle ? ' (Shuffled)' : ''}`, '');
        announceSR(`${meta.label} Topic Drill started with ${topicDrillQueue.length} challenges.`);
        trackCryptEvent('crypt_mode_started', {
            tool: 'topic_drill',
            topic: slug,
            count: topicDrillQueue.length,
            shuffled: shouldShuffle ? 'yes' : 'no'
        });
        if (!silent) sfx('epic');
        return true;
    }

    function shuffleRemainingTopicDrill() {
        if (!topicDrillActive || topicDrillQueue.length <= 1) return;
        const startIdx = locked ? topicDrillStep + 1 : topicDrillStep;
        if (startIdx >= topicDrillQueue.length - 1) {
            startTopicDrill(topicDrillSlug, false, { shuffle: true });
            return;
        }
        const prefix = topicDrillQueue.slice(0, startIdx);
        const rest = L.shuffle(topicDrillQueue.slice(startIdx));
        topicDrillQueue = prefix.concat(rest).map((e, idx) => ({ ...e, step: idx + 1 }));
        topicDrillShuffled = true;
        if (!locked) {
            const cur = topicDrillQueue[topicDrillStep];
            state.level = cur.floorIdx;
            item = cur.item;
            initLevel(true);
            setStatus(`🔀 Shuffled remaining ${rest.length} spells in ${getTopicMeta(topicDrillSlug).shortLabel} Drill.`, '');
        } else {
            renderTopicDrillBanner();
            showToast(`Shuffled remaining ${rest.length} spells!`);
        }
        sfx('grab');
    }

    function finishTopicDrillEarly() {
        if (!topicDrillActive) return;
        const solvedCount = topicDrillResults.filter(Boolean).length;
        if (solvedCount === 0 && runMissedSpells.length === 0) return;
        pauseDuelTimer();
        syncStudyHabitDay();
        openRecapModal('topic');
    }

    function renderDuelTargetBanner() {
        const banner = $('duel-target-banner');
        if (!banner) return;
        if (!duelActive || !duelData) {
            banner.classList.add('hidden');
            banner.textContent = '';
            return;
        }
        const total = duelData.steps.length;
        banner.classList.remove('hidden');
        if (duelData.sec > 0) {
            const who = duelData.by ? duelData.by : 'Challenger';
            banner.textContent = `🎯 Target to beat: ${who} scored ${duelData.clean}/${total} Clean in ${formatDuration(duelData.sec)}`;
        } else if (total === 5) {
            banner.textContent = '⚔️ Custom 5-Rune Duel: set the benchmark!';
        } else {
            banner.textContent = `⚔️ Custom ${total}-Rune Duel: set the benchmark!`;
        }
    }

    function buildDuelShareUrl(token) {
        return `${DUEL_SHARE_BASE_URL}?duel=${encodeURIComponent(token)}`;
    }

    function ensureForgeSelection() {
        const hits = forgeSelectedIds.length === 5 ? forgeSelectedIds.map(id => L.findItemById(id)) : [];
        if (hits.length === 5 && hits.every(Boolean) && new Set(hits.map(h => h.item.id)).size === 5) {
            return;
        }
        if (typeof L.duelPreset === 'function') {
            const presetRes = L.duelPreset(forgeActivePreset || 'c1_random', state);
            forgeSelectedIds = presetRes.ids.slice();
            forgeActivePreset = presetRes.preset;
        }
    }

    function setForgeFeedback(msg, isError) {
        const fb = $('duel-forge-feedback');
        if (!fb) return;
        fb.textContent = msg || '';
        fb.classList.toggle('error', Boolean(isError));
    }

    function renderDuelForge() {
        const box = $('duel-forge-box');
        const slotsEl = $('duel-forge-slots');
        if (!box || !slotsEl) return;
        ensureForgeSelection();

        box.querySelectorAll('.duel-preset-pill[data-duel-preset]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-duel-preset') === forgeActivePreset);
        });
        const toggleBtn = $('duel-show-sentences-btn');
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-pressed', forgeShowSentences ? 'true' : 'false');
            toggleBtn.textContent = forgeShowSentences ? '🙈 Hide sentences' : '👁️ Show sentences';
        }

        slotsEl.textContent = '';
        forgeSelectedIds.forEach((selectedId, idx) => {
            const hit = L.findItemById(selectedId) || { floorIdx: 10, item: levels[10].pool[0] };
            const usedElsewhere = new Set(forgeSelectedIds.filter((_, j) => j !== idx));

            const row = document.createElement('div');
            row.className = 'duel-forge-slot';

            const numEl = document.createElement('span');
            numEl.className = 'duel-slot-num';
            numEl.textContent = `Rune ${idx + 1}`;

            const floorSelect = document.createElement('select');
            floorSelect.className = 'duel-floor-select';
            floorSelect.setAttribute('aria-label', `Rune ${idx + 1} floor`);
            levels.forEach((fl, fIdx) => {
                const opt = document.createElement('option');
                opt.value = String(fIdx);
                opt.textContent = `F${fIdx + 1} · ${fl.title} (${fl.cefr})`;
                if (fIdx === hit.floorIdx) opt.selected = true;
                floorSelect.appendChild(opt);
            });

            const itemSelect = document.createElement('select');
            itemSelect.className = 'duel-item-select';
            itemSelect.setAttribute('aria-label', `Rune ${idx + 1} challenge`);
            const flPool = levels[hit.floorIdx].pool;
            flPool.forEach((poolItem, itemIdx) => {
                const opt = document.createElement('option');
                opt.value = poolItem.id;
                opt.textContent = forgeShowSentences
                    ? `${poolItem.id} · ${L.formatSentence(poolItem.answers[0])}`
                    : `${poolItem.id} · Challenge ${itemIdx + 1} (${poolItem.tokens.length} slots)`;
                if (poolItem.id === hit.item.id) opt.selected = true;
                else if (usedElsewhere.has(poolItem.id)) opt.disabled = true;
                itemSelect.appendChild(opt);
            });

            floorSelect.addEventListener('change', () => {
                const nextFloor = parseInt(floorSelect.value, 10);
                if (Number.isNaN(nextFloor) || !levels[nextFloor]) return;
                const pool = levels[nextFloor].pool;
                const avail = pool.find(p => !usedElsewhere.has(p.id)) || pool[0];
                forgeSelectedIds[idx] = avail.id;
                forgeActivePreset = '';
                setForgeFeedback('', false);
                renderDuelForge();
            });

            itemSelect.addEventListener('change', () => {
                const nextId = itemSelect.value;
                if (usedElsewhere.has(nextId)) {
                    setForgeFeedback('Each rune must be unique across the 5 slots.', true);
                    renderDuelForge();
                    return;
                }
                forgeSelectedIds[idx] = nextId;
                forgeActivePreset = '';
                setForgeFeedback('', false);
                renderDuelForge();
            });

            row.append(numEl, floorSelect, itemSelect);
            if (forgeShowSentences) {
                const preview = document.createElement('div');
                preview.className = 'duel-slot-preview';
                preview.textContent = `${hit.item.id}: ${L.formatSentence(hit.item.answers[0])}`;
                row.appendChild(preview);
            }
            slotsEl.appendChild(row);
        });
    }

    function applyForgePreset(presetKey) {
        if (typeof L.duelPreset !== 'function') return;
        const res = L.duelPreset(presetKey, state);
        forgeSelectedIds = res.ids.slice();
        forgeActivePreset = res.preset;
        setForgeFeedback('', false);
        renderDuelForge();
        sfx('grab');
    }

    function copyInstantDuelLink() {
        ensureForgeSelection();
        if (typeof L.encodeDuel !== 'function') return;
        const token = L.encodeDuel({ ids: forgeSelectedIds, clean: 0, sec: 0, by: state.playerName || '' });
        if (!token) {
            setForgeFeedback('Pick 5 distinct challenges before copying a duel link.', true);
            return;
        }
        const url = buildDuelShareUrl(token);
        const btn = $('duel-copy-instant-btn');
        if (btn) btn.dataset.duelUrl = url;
        const markDone = () => {
            setForgeFeedback('✓ Instant Duel Link copied! Ready to paste in chat.', false);
            if (btn) {
                btn.textContent = '✓ Instant Duel Copied!';
                setTimeout(() => {
                    if (btn) btn.textContent = '📋 Copy Instant Duel Link';
                }, 2200);
            }
            trackCryptEvent('crypt_duel_forged', { tool: 'duel_forge', action: 'copy_instant', preset: forgeActivePreset || 'custom' });
            sfx('loot');
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(url).then(markDone).catch(() => fallbackCopyText(url, markDone));
        } else {
            fallbackCopyText(url, markDone);
        }
    }

    function playForgedDuel() {
        ensureForgeSelection();
        if (typeof L.encodeDuel !== 'function' || typeof L.decodeDuel !== 'function') return;
        const token = L.encodeDuel({ ids: forgeSelectedIds, clean: 0, sec: 0, by: '' });
        const spec = L.decodeDuel(token);
        if (!spec) {
            setForgeFeedback('Pick 5 distinct challenges to start the duel.', true);
            return;
        }
        trackCryptEvent('crypt_duel_forged', { tool: 'duel_forge', action: 'play', preset: forgeActivePreset || 'custom' });
        startDuel(spec, false);
    }

    function openDuelForge() {
        toggleFloorDrawer(true);
        const forgeBox = $('duel-forge-box');
        if (forgeBox) {
            forgeBox.open = true;
            renderDuelForge();
            try { forgeBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (_) {}
            const focusTarget = forgeBox.querySelector('.duel-preset-pill') || forgeBox.querySelector('summary');
            if (focusTarget) {
                try { focusTarget.focus({ preventScroll: true }); } catch (_) { focusTarget.focus(); }
            }
        }
    }

    /* ---------------- FLOOR SELECTOR & MODE SWITCHING ---------------- */

    function renderFloorDrawer() {
        const grid = $('floor-grid');
        if (!grid) return;
        grid.textContent = '';
        const solvedSet = new Set(state.solvedIds || []);
        levels.forEach((fl, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.setAttribute('role', 'listitem');
            const isCurrent = state.level === idx;
            const isCleared = state.completed.includes(idx);
            const bossInfo = bosses[idx];
            btn.className = 'floor-card'
                + (isCurrent ? ' current' : '')
                + (isCleared ? ' completed' : '')
                + (bossInfo ? ' boss-floor' : '');
            btn.dataset.floorIdx = String(idx);

            const top = document.createElement('span');
            top.className = 'floor-card-top';
            const num = document.createElement('span');
            num.className = 'floor-card-num';
            num.textContent = `F${idx + 1}${bossInfo ? ' ' + bossInfo.emoji : ''}${isCleared ? ' ✓' : ''}`;
            const cefr = document.createElement('span');
            cefr.className = 'floor-card-cefr';
            cefr.textContent = fl.cefr;
            top.append(num, cefr);

            const title = document.createElement('span');
            title.className = 'floor-card-title';
            title.textContent = fl.title;

            const meta = document.createElement('span');
            meta.className = 'floor-card-meta';
            const starsCount = Math.min(3, Math.max(0, Number((state.floorStars && state.floorStars[idx]) || 0)));
            const starsEl = document.createElement('span');
            starsEl.className = 'floor-card-stars';
            starsEl.textContent = '★'.repeat(starsCount) + '☆'.repeat(3 - starsCount);
            starsEl.setAttribute('aria-label', `${starsCount} out of 3 stars`);

            const solvedInPool = fl.pool.filter(p => solvedSet.has(p.id)).length;
            const progEl = document.createElement('span');
            progEl.className = 'floor-card-progress';
            progEl.textContent = `${solvedInPool}/${fl.pool.length}`;
            meta.append(starsEl, progEl);

            btn.append(top, title, meta);
            btn.addEventListener('click', () => {
                trackCryptEvent('crypt_drawer_jump', { tool: `floor_${idx + 1}` });
                jumpToFloor(idx);
            });
            grid.appendChild(btn);
        });
    }

    function toggleFloorDrawer(forceOpen) {
        if (!floorDrawer) return;
        const wasOpen = !floorDrawer.classList.contains('hidden');
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !wasOpen;
        if (willOpen && !wasOpen) {
            drawerReturnFocus = document.activeElement;
        }
        floorDrawer.classList.toggle('hidden', !willOpen);
        if (willOpen) {
            if ($('drawer-player-name')) $('drawer-player-name').value = state.playerName || '';
            renderDrawerTopicGrid();
            renderFloorDrawer();
            renderDuelForge();
        } else if (wasOpen && drawerReturnFocus && document.contains(drawerReturnFocus) && floorDrawer.contains(document.activeElement)) {
            drawerReturnFocus.focus();
        } else if (!willOpen && wasOpen && drawerReturnFocus && document.contains(drawerReturnFocus) && document.activeElement === document.body) {
            drawerReturnFocus.focus();
        }
        refreshHud();
    }

    function exitSpecialModeAndRestoreCampaign() {
        bossRushActive = false;
        bossRushStep = 0;
        bossRushResults = [];
        bossRushHearts = BOSS_RUSH_MAX_HEARTS;
        bossRushGameOver = false;
        bossRushLastScore = 0;
        dailySeedActive = false;
        dailySeedStep = 0;
        dailyGauntletData = null;
        dailyStepResults = [];
        dailyStepHadNearMiss = false;
        mistakeReplayActive = false;
        mistakeReplayStep = 0;
        mistakeReplayQueue = [];
        mistakeReplayResults = [];
        topicDrillActive = false;
        topicDrillSlug = 'all';
        topicDrillStep = 0;
        topicDrillQueue = [];
        topicDrillResults = [];
        topicDrillHadNearMiss = false;
        topicDrillShuffled = false;
        topicDrillCompleted = false;
        resetDuelState();
        pendingRecapMode = null;
        if (campaignLevel !== null) {
            state.level = campaignLevel;
            campaignLevel = null;
        }
        item = null;
        saveState();
        initLevel();
    }

    function jumpToFloor(floorIdx, keepSpecialMode) {
        if (floorIdx < 0 || floorIdx > lastLevel) return;
        clearTransientTimers();
        if (!keepSpecialMode) {
            bossRushActive = false;
            bossRushStep = 0;
            bossRushResults = [];
            bossRushHearts = BOSS_RUSH_MAX_HEARTS;
            bossRushGameOver = false;
            bossRushLastScore = 0;
            dailySeedActive = false;
            dailySeedStep = 0;
            dailyGauntletData = null;
            dailyStepResults = [];
            dailyStepHadNearMiss = false;
            mistakeReplayActive = false;
            mistakeReplayStep = 0;
            mistakeReplayQueue = [];
            mistakeReplayResults = [];
            topicDrillActive = false;
            topicDrillSlug = 'all';
            topicDrillStep = 0;
            topicDrillQueue = [];
            topicDrillResults = [];
            topicDrillHadNearMiss = false;
            topicDrillShuffled = false;
            topicDrillCompleted = false;
            resetDuelState();
            campaignLevel = null;
        }
        state.level = floorIdx;
        item = null;
        saveState();
        toggleFloorDrawer(false);
        initLevel();
        sfx('focus');
    }

    function startBossRush(silent) {
        clearTransientTimers();
        if (campaignLevel === null) campaignLevel = state.level;
        dailySeedActive = false;
        dailySeedStep = 0;
        dailyGauntletData = null;
        dailyStepResults = [];
        dailyStepHadNearMiss = false;
        mistakeReplayActive = false;
        mistakeReplayStep = 0;
        mistakeReplayQueue = [];
        mistakeReplayResults = [];
        topicDrillActive = false;
        topicDrillSlug = 'all';
        topicDrillStep = 0;
        topicDrillQueue = [];
        topicDrillResults = [];
        topicDrillHadNearMiss = false;
        topicDrillShuffled = false;
        topicDrillCompleted = false;
        resetDuelState();
        bossRushActive = true;
        bossRushStep = 0;
        bossRushResults = [];
        bossRushHearts = BOSS_RUSH_MAX_HEARTS;
        bossRushGameOver = false;
        bossRushLastScore = 0;
        runMissedSpells = [];
        state.level = BOSS_FLOORS[0];
        item = null;
        saveState();
        toggleFloorDrawer(false);
        initLevel();
        setStatus('⚔️ Boss Rush (5 Bosses) engaged! 3 Hearts · Defeat all 5 Act Guardians back-to-back.', '');
        trackCryptEvent('crypt_mode_started', { tool: 'boss_rush' });
        if (!silent) sfx('boss');
    }

    function toggleBossRush() {
        if (bossRushActive) {
            exitSpecialModeAndRestoreCampaign();
            setStatus('Exited Boss Rush. Returned to your campaign floor.', '');
            return;
        }
        startBossRush(false);
    }

    function startDailySeed(silent) {
        if (typeof L.dailyGauntlet !== 'function') return;
        clearTransientTimers();
        if (campaignLevel === null) campaignLevel = state.level;
        bossRushActive = false;
        bossRushStep = 0;
        bossRushResults = [];
        bossRushHearts = BOSS_RUSH_MAX_HEARTS;
        bossRushGameOver = false;
        bossRushLastScore = 0;
        mistakeReplayActive = false;
        mistakeReplayStep = 0;
        mistakeReplayQueue = [];
        mistakeReplayResults = [];
        topicDrillActive = false;
        topicDrillSlug = 'all';
        topicDrillStep = 0;
        topicDrillQueue = [];
        topicDrillResults = [];
        topicDrillHadNearMiss = false;
        topicDrillShuffled = false;
        topicDrillCompleted = false;
        resetDuelState();
        dailyGauntletData = L.dailyGauntlet();
        dailySeedActive = true;
        dailySeedStep = 0;
        dailyStepResults = [];
        dailyStepHadNearMiss = false;
        runMissedSpells = [];
        const firstStep = dailyGauntletData.steps[0];
        state.level = firstStep.floorIdx;
        item = firstStep.item;
        saveState();
        toggleFloorDrawer(false);
        initLevel(true);
        setStatus(`🎲 DAILY CRYPT · ${dailyGauntletData.seed} · 5-Room C1/C2 Gauntlet engaged!`, '');
        trackCryptEvent('crypt_mode_started', { tool: 'daily_seed', seed: dailyGauntletData.seed });
        if (!silent) sfx('epic');
    }

    function toggleDailySeed() {
        if (dailySeedActive) {
            exitSpecialModeAndRestoreCampaign();
            setStatus('Exited Daily Crypt Seed. Returned to your campaign floor.', '');
            return;
        }
        startDailySeed(false);
    }

    function startMistakeReplay(entries) {
        const list = Array.isArray(entries)
            ? entries.filter(e => e && typeof e.floorIdx === 'number' && e.item && levels[e.floorIdx])
            : [];
        if (list.length === 0) return false;
        clearTransientTimers();
        if (campaignLevel === null) campaignLevel = state.level;
        bossRushActive = false;
        bossRushStep = 0;
        bossRushResults = [];
        dailySeedActive = false;
        dailySeedStep = 0;
        dailyGauntletData = null;
        dailyStepResults = [];
        dailyStepHadNearMiss = false;
        resetDuelState();

        mistakeReplayQueue = list.map(e => ({ floorIdx: e.floorIdx, item: e.item }));
        mistakeReplayActive = true;
        mistakeReplayStep = 0;
        mistakeReplayResults = [];
        topicDrillActive = false;
        topicDrillSlug = 'all';
        topicDrillStep = 0;
        topicDrillQueue = [];
        topicDrillResults = [];
        topicDrillHadNearMiss = false;
        topicDrillShuffled = false;
        topicDrillCompleted = false;
        bossRushHearts = BOSS_RUSH_MAX_HEARTS;
        bossRushGameOver = false;
        runMissedSpells = [];

        const first = mistakeReplayQueue[0];
        state.level = first.floorIdx;
        item = first.item;
        saveState();
        toggleFloorDrawer(false);
        initLevel(true);
        setStatus(`🔁 Mistake Replay engaged: ${mistakeReplayQueue.length} missed rune${mistakeReplayQueue.length === 1 ? '' : 's'} to master cleanly!`, '');
        announceSR(`Mistake Replay started with ${mistakeReplayQueue.length} missed challenge${mistakeReplayQueue.length === 1 ? '' : 's'}.`);
        sfx('epic');
        return true;
    }

    function startDuel(duelSpec, silent) {
        if (!duelSpec || !Array.isArray(duelSpec.steps) || duelSpec.steps.length === 0) return false;
        clearTransientTimers();
        if (campaignLevel === null) campaignLevel = state.level;
        bossRushActive = false;
        bossRushStep = 0;
        bossRushResults = [];
        dailySeedActive = false;
        dailySeedStep = 0;
        dailyGauntletData = null;
        dailyStepResults = [];
        dailyStepHadNearMiss = false;
        mistakeReplayActive = false;
        mistakeReplayStep = 0;
        mistakeReplayQueue = [];
        mistakeReplayResults = [];
        topicDrillActive = false;
        topicDrillSlug = 'all';
        topicDrillStep = 0;
        topicDrillQueue = [];
        topicDrillResults = [];
        topicDrillHadNearMiss = false;
        topicDrillShuffled = false;
        topicDrillCompleted = false;
        resetDuelState();

        duelData = duelSpec;
        duelLastSpec = duelSpec;
        duelActive = true;
        duelStep = 0;
        duelStepResults = [];
        duelStepHadNearMiss = false;
        bossRushHearts = BOSS_RUSH_MAX_HEARTS;
        bossRushGameOver = false;
        runMissedSpells = [];

        const firstStep = duelData.steps[0];
        state.level = firstStep.floorIdx;
        item = firstStep.item;
        saveState();
        toggleFloorDrawer(false);
        initLevel(true);

        const total = duelData.steps.length;
        if (duelData.sec > 0) {
            const who = duelData.by ? duelData.by : 'the challenger';
            setStatus(`⚔️ Duel engaged! Beat ${who}'s ${duelData.clean}/${total} Clean (${formatDuration(duelData.sec)}).`, '');
        } else {
            setStatus(`⚔️ ${total}-Rune Duel engaged! Solve cleanly and set the benchmark.`, '');
        }
        trackCryptEvent('crypt_mode_started', {
            tool: 'duel_link',
            count: total,
            timed: duelData.sec > 0 ? 'yes' : 'no'
        });
        if (!silent) sfx('epic');
        return true;
    }

    function toggleDuelMode() {
        if (duelActive) {
            exitSpecialModeAndRestoreCampaign();
            setStatus('Exited Duel. Returned to your campaign floor.', '');
            return;
        }
        const drawerClosed = !floorDrawer || floorDrawer.classList.contains('hidden');
        const forgeBox = $('duel-forge-box');
        const forgeClosed = !forgeBox || !forgeBox.open;
        if (drawerClosed || forgeClosed) {
            openDuelForge();
        } else {
            toggleFloorDrawer(false);
        }
    }

    /* ---------------- BELFAST DESK SYNTAX AUTOPSY CARD ---------------- */

    function updateAutopsyCard(floorIdx, currentItem, solvedAnswer, revealFull) {
        if (!autopsyCard || !currentItem) return;
        const info = typeof L.autopsy === 'function'
            ? L.autopsy(floorIdx, currentItem, solvedAnswer || null)
            : {
                floor: floorIdx + 1,
                title: levels[floorIdx].title,
                cefr: levels[floorIdx].cefr,
                modelSentence: L.formatSentence(currentItem.answers[0]),
                altSentences: currentItem.answers.slice(1).map(L.formatSentence),
                formula: levels[floorIdx].formula || '',
                posChain: '',
                decoyDiagnosis: currentItem.explain,
                examTip: levels[floorIdx].examTip || '',
                bridge: currentItem.bridge || levels[floorIdx].bridge || null,
                darkAcademiaBridge: null
            };

        if ($('autopsy-floor-heading')) {
            $('autopsy-floor-heading').textContent = `Floor ${info.floor} · ${info.title}`;
        }
        if ($('autopsy-cefr-badge')) {
            $('autopsy-cefr-badge').textContent = info.cefr;
        }
        if ($('autopsy-formula')) {
            $('autopsy-formula').textContent = info.formula;
        }
        if ($('autopsy-pos-chain')) {
            $('autopsy-pos-chain').textContent = (locked || revealFull)
                ? `Token Map: ${info.posChain}`
                : 'Solve the sentence first to inspect the token-by-token map.';
        }
        if ($('autopsy-trap-text')) {
            $('autopsy-trap-text').textContent = locked
                ? info.decoyDiagnosis
                : 'Solve the sentence first to unlock the decoy diagnosis.';
        }
        if ($('autopsy-exam-text')) {
            $('autopsy-exam-text').textContent = info.examTip;
        }

        const modelOut = $('autopsy-model-output');
        const revealBtn = $('reveal-model-btn');
        const primarySentence = solvedAnswer ? L.formatSentence(solvedAnswer) : info.modelSentence;
        const allAlternatives = (info.altSentences || []).filter(s => s !== primarySentence);
        const altNote = allAlternatives.length > 0
            ? ` (Also accepted: ${allAlternatives.map(s => `"${s}"`).join(' · ')})`
            : '';

        const showModel = Boolean(locked || revealFull);
        if (modelOut) {
            modelOut.textContent = showModel
                ? `✔ Cambridge Model: "${primarySentence}" (${currentItem.explain})${altNote}`
                : '';
            modelOut.classList.toggle('hidden', !showModel);
        }

        const diffBanner = $('autopsy-diff-banner');
        if (diffBanner) {
            if (locked && lastWrongAttempt && lastWrongAttempt.sentence) {
                diffBanner.textContent = '';
                const wrongLine = document.createElement('div');
                wrongLine.className = 'autopsy-diff-line-wrong';
                wrongLine.textContent = `✕ Earlier slip: "${lastWrongAttempt.sentence}"`;
                const winLine = document.createElement('div');
                winLine.className = 'autopsy-diff-line-win';
                winLine.textContent = `✓ Winning structure: "${primarySentence}"`;
                diffBanner.append(wrongLine, winLine);
                diffBanner.classList.remove('hidden');
            } else {
                diffBanner.classList.add('hidden');
                diffBanner.textContent = '';
            }
        }

        const isBossFloor = !!bosses[floorIdx];
        if (revealBtn) {
            if (!locked && isBossFloor) {
                revealBtn.disabled = true;
                revealBtn.textContent = '🔒 Model Locked on Boss Floors';
                revealBtn.classList.remove('hidden');
            } else {
                revealBtn.disabled = false;
                revealBtn.textContent = '👁️ Reveal Cambridge Model';
                revealBtn.classList.toggle('hidden', showModel);
            }
        }

        // Cambridge C1 Part 4 micro-drill bridge (post-solve only)
        activeAutopsyInfo = {
            floorIdx,
            title: levels[floorIdx].title,
            cefr: info.cefr,
            formula: info.formula,
            bridge: info.bridge || null
        };
        const bridgeBox = $('autopsy-bridge-box');
        if (bridgeBox) {
            if (locked && info.bridge) {
                const b = info.bridge;
                const bridgeKey = `${floorIdx}:${b.keyword || ''}:${b.answer || ''}`;
                const isNewBridge = bridgeBox.dataset.activeBridgeKey !== bridgeKey;
                bridgeBox.dataset.activeBridgeKey = bridgeKey;
                bridgeBox.classList.remove('hidden');
                const promptEl = bridgeBox.querySelector('.bridge-prompt');
                const kwEl = bridgeBox.querySelector('.bridge-keyword-badge');
                const frameEl = bridgeBox.querySelector('.bridge-frame');
                const revealBridgeBtn = $('btn-reveal-bridge');
                const ansEl = bridgeBox.querySelector('.bridge-answer-reveal');
                const attemptInput = $('bridge-attempt-input');
                const attemptFb = $('bridge-attempt-feedback');
                if (promptEl) promptEl.textContent = b.prompt || '';
                if (kwEl) kwEl.textContent = b.keyword ? `KEY WORD: ${b.keyword}` : '';
                if (frameEl) frameEl.textContent = `${b.frameBefore || ''} ________ ${b.frameAfter || ''}`.trim();
                if (ansEl) {
                    ansEl.textContent = `✔ ${b.answer || ''}${b.note ? ` (${b.note})` : ''}`;
                    if (isNewBridge) ansEl.classList.add('hidden');
                }
                if (revealBridgeBtn && isNewBridge) {
                    revealBridgeBtn.classList.remove('hidden');
                    revealBridgeBtn.disabled = false;
                }
                if (attemptInput && isNewBridge) {
                    attemptInput.value = '';
                }
                if (attemptFb && isNewBridge) {
                    attemptFb.textContent = '';
                    attemptFb.className = 'bridge-attempt-feedback hidden';
                }
            } else {
                bridgeBox.dataset.activeBridgeKey = '';
                bridgeBox.classList.add('hidden');
            }
        }

        // Free Gothic Story Lesson link (post-solve & hidden in clean screenshare mode)
        const storyLink = $('autopsy-story-link');
        if (storyLink) {
            if (locked && info.darkAcademiaBridge && info.darkAcademiaBridge.href && !isCleanMode()) {
                storyLink.href = info.darkAcademiaBridge.href;
                storyLink.textContent = `📖 ${info.darkAcademiaBridge.title} →`;
                storyLink.classList.remove('hidden');
            } else {
                storyLink.href = '#';
                storyLink.textContent = '';
                storyLink.classList.add('hidden');
            }
        }
    }

    function toggleAutopsyCard(forceOpen, revealFull) {
        if (!autopsyCard) return;
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : autopsyCard.classList.contains('hidden');
        autopsyCard.classList.toggle('hidden', !willOpen);
        if (blueprintBtn) {
            blueprintBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            blueprintBtn.textContent = willOpen ? '🙈 Hide Structural Blueprint' : '👁️ Reveal Structural Blueprint';
        }
        if (willOpen) {
            updateAutopsyCard(state.level, item, locked ? item.answers[0] : null, locked || !!revealFull);
            if (!inSelfTest && typeof forceOpen !== 'boolean') {
                trackCryptEvent('crypt_autopsy_opened', { tool: `floor_${state.level + 1}`, solved: locked ? 'yes' : 'no' });
            }
        }
    }

    /* ---------------- LEVEL SETUP ---------------- */

    function initLevel(keepItem) {
        clearTransientTimers();
        if (duelActive && duelData && duelData.steps[duelStep]) {
            state.level = duelData.steps[duelStep].floorIdx;
        } else if (mistakeReplayActive && mistakeReplayQueue[mistakeReplayStep]) {
            state.level = mistakeReplayQueue[mistakeReplayStep].floorIdx;
        } else if (topicDrillActive && topicDrillQueue[topicDrillStep]) {
            state.level = topicDrillQueue[topicDrillStep].floorIdx;
        }
        const level = levels[state.level];
        locked = false;
        activeAutopsyInfo = {
            floorIdx: state.level,
            title: level.title,
            cefr: level.cefr,
            formula: level.formula || '',
            bridge: null
        };
        pendingRecapMode = null;
        dailyStepHadNearMiss = false;
        duelStepHadNearMiss = false;
        topicDrillHadNearMiss = false;
        clearFeedbackDiff();
        lastBossCrackedCount = 0;
        applyActAtmosphere(state.level);
        if (board) board.classList.remove('board-solved', 'board-clean-pulse', 'board-slip', 'shake');

        const boss = bosses[state.level];
        const bossIntroBanner = $('boss-intro-banner');
        if (boss) {
            document.body.classList.add('boss-mode');
            $('boss-arena').classList.remove('hidden', 'boss-defeated', 'ward-telegraph', 'boss-enraged');
            renderBossPortrait(state.level);
            $('boss-name').textContent = boss.name;
            $('boss-taunt').textContent = `"${boss.taunt}"`;
            if (bossIntroBanner) {
                bossIntroBanner.textContent = bossRushActive
                    ? `⚔️ Boss Rush ${bossRushStep + 1}/${BOSS_FLOORS.length} · ${formatHeartsDisplay(bossRushHearts)} (${bossRushHearts}/${BOSS_RUSH_MAX_HEARTS} Hearts) · Floor ${state.level + 1} (${level.cefr})`
                    : `⚔️ Guardian Encounter · Floor ${state.level + 1} (${level.cefr}) · Hints Disabled · +50 🪙 Bounty`;
                bossIntroBanner.classList.remove('hidden');
            }
            if (hintBtn) hintBtn.style.display = 'none';
            playBossVoice(state.level, false);
        } else {
            document.body.classList.remove('boss-mode');
            $('boss-arena').classList.add('hidden');
            $('boss-arena').classList.remove('boss-enraged', 'boss-defeated', 'ward-telegraph');
            if (bossIntroBanner) bossIntroBanner.classList.add('hidden');
            if (hintBtn) hintBtn.style.display = 'inline-block';
            stopBossVoice();
        }

        targetedZone = null;
        lastPlacedZoneEl = null;

        if (dailySeedActive && dailyGauntletData && dailyGauntletData.steps[dailySeedStep]) {
            item = dailyGauntletData.steps[dailySeedStep].item;
        } else if (duelActive && duelData && duelData.steps[duelStep]) {
            item = duelData.steps[duelStep].item;
        } else if (mistakeReplayActive && mistakeReplayQueue[mistakeReplayStep]) {
            item = mistakeReplayQueue[mistakeReplayStep].item;
        } else if (topicDrillActive && topicDrillQueue[topicDrillStep]) {
            item = topicDrillQueue[topicDrillStep].item;
        } else if (!keepItem || !item || !level.pool.includes(item)) {
            item = L.pickItem(state.level, item && item.id);
        }

        const modeTag = duelActive ? 'd' + duelStep
            : (dailySeedActive ? 's' + dailySeedStep
                : (bossRushActive ? 'b' + bossRushStep
                    : (mistakeReplayActive ? 'r' + mistakeReplayStep
                        : (topicDrillActive ? 't' + topicDrillSlug + '_' + topicDrillStep : 'c'))));
        const nextHintKey = `${state.level}:${item ? item.id : ''}:${modeTag}`;
        if (hintItemKey !== nextHintKey) {
            hintsUsed = 0;
            levelMistakes = 0;
            lastWrongAttempt = null;
            decoyPurgedThisFloor = false;
            aegisUsedThisFloor = false;
            hintItemKey = nextHintKey;
            hintLevel = state.level;
        }

        if (tipEl) tipEl.textContent = '';
        resumeDuelTimer();
        refreshHud();
        renderDuelTargetBanner();

        const cefrBadge = $('quest-cefr-badge');
        if (cefrBadge) {
            cefrBadge.textContent = level.cefr;
            const tierCls = level.cefr.startsWith('C2') ? 'cefr-c2'
                : (level.cefr.startsWith('C1') ? 'cefr-c1'
                    : (level.cefr.startsWith('B2') ? 'cefr-b2' : 'cefr-b1'));
            cefrBadge.className = `quest-cefr-badge ${tierCls}`;
        }

        $('quest-title').textContent = (dailySeedActive && dailyGauntletData)
            ? `DAILY CRYPT · ${dailyGauntletData.seed} · Room ${dailySeedStep + 1}/${dailyGauntletData.steps.length} · ${level.title} (${level.cefr})`
            : (bossRushActive)
                ? `⚔️ Boss Rush ${bossRushStep + 1}/${BOSS_FLOORS.length} · ${level.title} (${level.cefr})`
                : (duelActive && duelData)
                    ? `⚔️ Duel ${duelStep + 1}/${duelData.steps.length} · ${level.title} (${level.cefr})`
                    : (mistakeReplayActive && mistakeReplayQueue.length > 0)
                        ? `🔁 Mistake Replay ${mistakeReplayStep + 1}/${mistakeReplayQueue.length} · ${level.title} (${level.cefr})`
                        : (topicDrillActive && topicDrillQueue.length > 0)
                            ? `${getTopicMeta(topicDrillSlug).shortLabel} Drill · ${topicDrillStep + 1}/${topicDrillQueue.length} · ${level.title} (${level.cefr})`
                            : `${level.title} (${level.cefr})`;

        board.innerHTML = '';
        bank.innerHTML = '';
        nextBtn.disabled = true;
        nextBtn.textContent = dailySeedActive
            ? 'Next Seed ➔'
            : (duelActive
                ? 'Next Rune ➔'
                : (mistakeReplayActive
                    ? 'Next Missed Rune ➔'
                    : (topicDrillActive
                        ? 'Next Spell ➔'
                        : (bossRushActive ? 'Next Boss ➔' : 'Next Floor ➔'))));
        setStatus('Summon the sentence!', '');
        toggleAutopsyCard(false, false);

        item.slots.forEach((slot, i) => {
            const zone = document.createElement('div');
            const extraCls = slot.pos === 'any' ? ` ${(L.CSS && L.CSS.any) ? L.CSS.any : 'any-slot'}` : '';
            zone.className = 'drop-zone' + extraCls;
            zone.dataset.pos = slot.pos;
            zone.setAttribute('role', 'group');
            zone.setAttribute('aria-label', `Slot ${i + 1}: ${slot.label}`);
            const label = document.createElement('span');
            label.className = 'slot-label';
            label.textContent = slot.label;
            zone.appendChild(label);
            board.appendChild(zone);
        });

        const isCoarsePointer = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
        L.shuffledRunes(item).forEach((r, i) => {
            const block = document.createElement('div');
            block.className = `block ${L.CSS[r.pos] || ''}`;
            block.id = `rune-${i}`;
            block.draggable = !isCoarsePointer;
            block.tabIndex = 0;
            block.setAttribute('role', 'button');
            block.dataset.pos = r.pos;
            block.dataset.text = r.text;
            block.textContent = r.text;
            bank.appendChild(block);
        });

        if (boss) {
            renderBossSealPips(item.slots.length);
            updateBossWard('active');
        }
        refreshZones();
        refreshActiveRelicControls();
        clearLanternCue();
        if (floorDrawer && !floorDrawer.classList.contains('hidden')) {
            renderDrawerTopicGrid();
            renderFloorDrawer();
        }
        if (codexDrawer && codexDrawer.classList.contains('open')) renderCodexMap();
    }

    /* ---------------- INTERACTIVE ACT MAP & BOSS CODEX DRAWER ---------------- */

    function renderCodexMap() {
        const container = $('codex-acts-container');
        if (!container) return;

        const completedSet = new Set(state.completed || []);
        const clearedStat = $('codex-cleared-stat');
        if (clearedStat) clearedStat.textContent = `${completedSet.size} / ${levels.length}`;
        const bestStreakEl = $('codex-best-streak');
        if (bestStreakEl) bestStreakEl.textContent = `🔥 ${personalRecords.bestStreak || 0}`;
        const dailyBestEl = $('codex-daily-best');
        if (dailyBestEl) {
            dailyBestEl.textContent = `${personalRecords.dailyBestScore || 0}/5 · 🔥 ${personalRecords.dailyStreak || 0}`;
        }
        const bossBestEl = $('codex-boss-best');
        if (bossBestEl) {
            if (personalRecords.bossRushCleared) {
                bossBestEl.textContent = `👑 ${personalRecords.bossRushBestScore || 0} pts`;
            } else if ((personalRecords.bossRushBestScore || 0) > 0) {
                bossBestEl.textContent = `${personalRecords.bossRushBestScore} pts`;
            } else {
                bossBestEl.textContent = '--';
            }
        }
        const fastestEl = $('codex-fastest-clear');
        if (fastestEl) {
            fastestEl.textContent = personalRecords.fastestClearSec > 0
                ? formatDuration(personalRecords.fastestClearSec)
                : '--:--';
        }
        const codexDailyBtn = $('codex-daily-crypt-btn');
        if (codexDailyBtn) {
            const todaySeed = typeof L.getTodaySeed === 'function' ? L.getTodaySeed() : '';
            codexDailyBtn.classList.toggle('active', dailySeedActive);
            codexDailyBtn.textContent = dailySeedActive
                ? `⏹️ Exit Daily Crypt (${dailySeedStep + 1}/5)`
                : (todaySeed ? `🎲 Daily Crypt (5 Rooms) · ${todaySeed}` : '🎲 Daily Crypt (5 Rooms)');
        }
        const codexBossBtn = $('codex-boss-rush-btn');
        if (codexBossBtn) {
            codexBossBtn.classList.toggle('active', bossRushActive);
            codexBossBtn.textContent = bossRushActive
                ? `⏹️ Exit Boss Rush (${bossRushStep + 1}/${BOSS_FLOORS.length})`
                : '⚔️ Boss Rush (5 Bosses)';
        }
        syncSovereignBadges();
        refreshStudyNotesButtons();

        const currentActNum = Math.min(5, Math.max(1, Math.floor(state.level / 5) + 1));
        container.textContent = '';

        CODEX_ACTS.forEach((actDef) => {
            let clearedInAct = 0;
            for (let f = actDef.startFloor; f < actDef.startFloor + 5; f++) {
                if (completedSet.has(f)) clearedInAct++;
            }

            const card = document.createElement('section');
            card.className = 'codex-act-card'
                + (actDef.act === currentActNum ? ' is-current-act' : '')
                + (clearedInAct >= 5 ? ' is-complete-act' : '');

            const top = document.createElement('div');
            top.className = 'codex-act-top';

            const titleGroup = document.createElement('div');
            titleGroup.className = 'codex-act-title-group';

            const actBadge = document.createElement('span');
            actBadge.className = 'codex-act-badge';
            actBadge.textContent = `${actDef.roman} · ${actDef.cefr}`;

            const actName = document.createElement('h3');
            actName.className = 'codex-act-name';
            actName.textContent = actDef.name;

            titleGroup.append(actBadge, actName);

            const actProg = document.createElement('span');
            actProg.className = 'codex-act-progress';
            actProg.textContent = clearedInAct >= 5 ? '✓ 5 / 5 Cleared' : `${clearedInAct} / 5 Cleared`;

            top.append(titleGroup, actProg);
            card.appendChild(top);

            // Boss Guardian Card
            const boss = bosses[actDef.bossFloor];
            const relic = milestonePrizes[actDef.bossFloor];
            const bossDefeated = completedSet.has(actDef.bossFloor);
            if (boss) {
                const bossCard = document.createElement('div');
                bossCard.className = 'codex-boss-card' + (bossDefeated ? ' is-defeated' : '');

                const emoji = document.createElement('div');
                emoji.className = 'codex-boss-emoji';
                emoji.setAttribute('aria-hidden', 'true');
                emoji.innerHTML = buildBossPortraitSVG(actDef.bossFloor, 'codex');

                const details = document.createElement('div');
                details.className = 'codex-boss-details';

                const nameRow = document.createElement('div');
                nameRow.className = 'codex-boss-name-row';

                const bName = document.createElement('span');
                bName.className = 'codex-boss-name';
                bName.textContent = `Floor ${actDef.bossFloor + 1} Guardian: ${boss.name}`;

                const bStatus = document.createElement('span');
                bStatus.className = 'codex-boss-status';
                bStatus.textContent = bossDefeated ? 'Ward Shattered ✓' : 'Ward Active';

                nameRow.append(bName, bStatus);

                const tags = document.createElement('div');
                tags.className = 'codex-grammar-tags';
                actDef.structures.forEach((structName) => {
                    const tag = document.createElement('span');
                    tag.className = 'codex-grammar-tag';
                    tag.textContent = structName;
                    tags.appendChild(tag);
                });

                details.append(nameRow, tags);
                bossCard.append(emoji, details);

                if (relic) {
                    const relicEl = document.createElement('div');
                    relicEl.className = 'codex-boss-relic';
                    relicEl.textContent = `${relic.emoji} ${relic.name}`;
                    bossCard.appendChild(relicEl);
                }

                card.appendChild(bossCard);
            }

            // 5 Interactive Floor Nodes
            const strip = document.createElement('div');
            strip.className = 'codex-floor-strip';
            for (let f = actDef.startFloor; f < actDef.startFloor + 5; f++) {
                const fl = levels[f];
                if (!fl) continue;
                const isCleared = completedSet.has(f);
                const isCurrent = state.level === f;
                const isBoss = !!bosses[f];
                const starsCount = Math.min(3, Math.max(0, Number((state.floorStars && state.floorStars[f]) || 0)));

                const node = document.createElement('button');
                node.type = 'button';
                node.className = 'codex-floor-node'
                    + (isCleared ? ' is-cleared' : '')
                    + (isBoss ? ' is-boss-node' : '')
                    + (isCurrent ? ' is-current' : '');
                node.dataset.codexFloor = String(f);

                const head = document.createElement('span');
                head.className = 'codex-floor-head';
                const numSpan = document.createElement('span');
                numSpan.textContent = `F${f + 1}${isBoss ? ' ⚔️' : ''}`;
                const markSpan = document.createElement('span');
                markSpan.textContent = isCleared ? '✓' : (isCurrent ? '●' : fl.cefr);
                head.append(numSpan, markSpan);

                const titleSpan = document.createElement('span');
                titleSpan.className = 'codex-floor-title';
                titleSpan.textContent = fl.title;

                const starsSpan = document.createElement('span');
                starsSpan.className = 'codex-floor-stars';
                starsSpan.textContent = '★'.repeat(starsCount) + '☆'.repeat(3 - starsCount);

                node.append(head, titleSpan, starsSpan);
                node.addEventListener('click', () => {
                    toggleCodexMap(false);
                    trackCryptEvent('crypt_codex_jump', { tool: `floor_${f + 1}` });
                    jumpToFloor(f);
                });
                strip.appendChild(node);
            }

            card.appendChild(strip);
            container.appendChild(card);
        });
    }

    function toggleCodexMap(forceOpen) {
        if (!codexDrawer) return;
        const wasOpen = codexDrawer.classList.contains('open');
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !wasOpen;
        if (willOpen === wasOpen) return;

        if (willOpen) {
            codexReturnFocus = document.activeElement;
            renderCodexMap();
            codexDrawer.classList.add('open');
            codexDrawer.setAttribute('aria-hidden', 'false');
            if (codexBtn) codexBtn.setAttribute('aria-expanded', 'true');
            const closeBtn = $('codex-map-close');
            if (closeBtn) closeBtn.focus();
            sfx('focus');
        } else {
            codexDrawer.classList.remove('open');
            codexDrawer.setAttribute('aria-hidden', 'true');
            if (codexBtn) codexBtn.setAttribute('aria-expanded', 'false');
            if (codexReturnFocus && document.contains(codexReturnFocus)) {
                try { codexReturnFocus.focus(); } catch (_) {}
            } else if (codexBtn) {
                try { codexBtn.focus(); } catch (_) {}
            }
        }
    }

    const BANK_SHORTCUT_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

    function refreshZones() {
        const currentZones = zones();
        let filledCount = 0;
        let firstEmptyZone = null;
        currentZones.forEach(z => {
            const hasBlock = !!blockIn(z);
            if (hasBlock) filledCount++;
            else if (!firstEmptyZone) firstEmptyZone = z;
            z.classList.toggle('filled', hasBlock);
            z.classList.remove('wrong');
        });
        currentZones.forEach(z => {
            z.classList.toggle('is-next-slot', !locked && z === firstEmptyZone);
        });
        const anyPlaced = filledCount > 0;
        if (undoBtn) undoBtn.disabled = locked || !anyPlaced;

        const progressPill = $('slot-progress-pill');
        if (progressPill) {
            const total = currentZones.length;
            progressPill.textContent = locked
                ? `✓ ${total} / ${total} runes`
                : `${filledCount} / ${total} runes`;
            progressPill.classList.toggle('is-full', !locked && filledCount === total && total > 0);
            progressPill.classList.toggle('is-solved', locked);
        }

        if (!locked && bosses[state.level]) {
            updateBossWard('active');
        }
        if (!locked && activeWrongSlotIndex >= 0 && currentZones[activeWrongSlotIndex] && !blockIn(currentZones[activeWrongSlotIndex])) {
            clearFeedbackDiff();
        }

        board.querySelectorAll('.block').forEach(b => b.removeAttribute('data-key'));
        Array.from(bank.querySelectorAll('.block')).forEach((b, idx) => {
            if (!locked && idx < BANK_SHORTCUT_KEYS.length) {
                b.dataset.key = BANK_SHORTCUT_KEYS[idx];
            } else {
                b.removeAttribute('data-key');
            }
        });
    }

    function setTarget(zone) {
        if (targetedZone) targetedZone.classList.remove('targeted');
        targetedZone = zone;
        if (zone) {
            zone.classList.add('targeted');
            sfx('focus');
        }
    }

    const boardTexts = () => zones().map(z => (blockIn(z) ? blockIn(z).dataset.text : null));

    function getTipText(floorIdx, it, pos) {
        if (!pos) return '';
        if (typeof L.tipFor === 'function') return L.tipFor(floorIdx, it, pos) || '';
        return (L.TIPS && L.TIPS[pos]) || '';
    }

    function useHint() {
        if (locked) return;
        const slots = zones();
        const cost = hintsUsed === 0 ? 0 : 5;
        if (state.gold < cost) {
            setStatus('Not enough gold for another hint (5 🪙).', 'error');
            return;
        }

        const texts = boardTexts();
        const c = L.closest(item, texts);
        const firstWrongIndex = c.prefix;
        if (firstWrongIndex >= c.answer.length) return;

        const expectedText = c.answer[firstWrongIndex];
        const block = Array.from(bank.querySelectorAll('.block')).find(b => b.dataset.text === expectedText)
            || Array.from(board.querySelectorAll('.block')).find(b => b.dataset.text === expectedText && !slots[firstWrongIndex].contains(b));
        if (block) {
            block.classList.add('hint');
            if (hintGlowTimer) clearTimeout(hintGlowTimer);
            hintGlowTimer = setTimeout(() => {
                block.classList.remove('hint');
                hintGlowTimer = null;
            }, 2600);
        }

        state.gold -= cost;
        hintsUsed++;
        refreshHud();
        saveState();

        const slotInfo = item.slots && item.slots[firstWrongIndex];
        const expectedPos = (slotInfo && slotInfo.pos && slotInfo.pos !== 'any')
            ? slotInfo.pos
            : ((item.posOf && item.posOf[expectedText]) || 'any');
        setStatus(`Rune ${firstWrongIndex + 1} is glowing!` + (cost ? ' (-5 🪙)' : ' (first hint is free)'), '');
        if (tipEl) tipEl.textContent = getTipText(state.level, item, expectedPos);
        trackCryptEvent('crypt_hint_used', { tool: `floor_${state.level + 1}` });
        sfx('grab');
    }

    /* ---------------- MOVING RUNES ---------------- */

    function place(block, container) {
        const returningToBank = container === bank;
        container.appendChild(block);
        let slotIdx = 0;
        if (!returningToBank) {
            lastPlacedZoneEl = container;
            const allZones = zones();
            slotIdx = Math.max(0, allZones.indexOf(container));
        } else {
            lastPlacedZoneEl = null;
        }
        if (!inSelfTest) {
            block.classList.remove('rune-snap', 'rune-return');
            void block.offsetWidth;
            block.classList.add(returningToBank ? 'rune-return' : 'rune-snap');
            if (!returningToBank && container && container.classList.contains('drop-zone')) {
                container.classList.remove('zone-seated');
                void container.offsetWidth;
                container.classList.add('zone-seated');
                CryptFX.burstSnap(container, !!bosses[state.level]);
            }
        }
        sfx(returningToBank ? 'undo' : 'drop', slotIdx);
        announceSR(returningToBank
            ? `Returned ${block.dataset.text || 'rune'} to bank.`
            : `Placed ${block.dataset.text || 'rune'}.`);
    }

    function afterMove() {
        if (!inSelfTest && !firstMoveFired) {
            firstMoveFired = true;
            trackCryptEvent('crypt_first_move', { tool: `act_${Math.floor(state.level / 5) + 1}` });
        }
        refreshZones();
        validateBoard();
    }

    function undoLastRune() {
        if (locked) return false;
        const occupiedZones = zones().filter(z => !!blockIn(z));
        if (occupiedZones.length === 0) return false;
        const lastBlock = blockIn(occupiedZones[occupiedZones.length - 1]);
        if (!lastBlock) return false;
        place(lastBlock, bank);
        setTarget(null);
        afterMove();
        return true;
    }

    function activateBlock(block) {
        if (locked) return;
        const zone = block.closest('.drop-zone');
        if (zone) {
            place(block, bank);
        } else {
            const target = (targetedZone && !blockIn(targetedZone)) ? targetedZone : zones().find(z => !blockIn(z));
            if (!target) return;
            place(block, target);
        }
        setTarget(null);
        afterMove();
    }

    function clearActive(except) {
        document.querySelectorAll('.drop-zone.active, .block-bank.active').forEach(el => {
            if (el !== except) el.classList.remove('active');
        });
    }

    function dropOn(container) {
        const dragged = draggedBlock;
        if (!dragged || locked) return;
        if (container.classList.contains('drop-zone')) {
            const occupant = blockIn(container);
            if (occupant === dragged) return;
            if (occupant) place(occupant, dragged.parentElement);
            place(dragged, container);
        } else {
            place(dragged, bank);
        }
        setTarget(null);
        afterMove();
    }

    function bindInteractions() {
        const playArea = board.closest('.panel');

        playArea.addEventListener('click', (e) => {
            const block = e.target.closest('.block');
            if (block) { activateBlock(block); return; }
            const zone = e.target.closest('.drop-zone');
            if (zone && !locked && !blockIn(zone)) setTarget(zone === targetedZone ? null : zone);
        });

        // Starter Relic (Initiate's Lantern): mark first empty slot's syntactic cue on hover/focus
        playArea.addEventListener('mouseover', (e) => {
            if (!isRelicEquipped('lantern') || locked) return;
            const blk = e.target.closest && e.target.closest('#bank .block');
            const zone = e.target.closest && e.target.closest('.drop-zone');
            if (blk) updateLanternCue(true, blk);
            else if (zone && !blockIn(zone)) updateLanternCue(true, null);
        });
        playArea.addEventListener('mouseleave', () => {
            clearLanternCue();
        });
        playArea.addEventListener('focusin', (e) => {
            if (!isRelicEquipped('lantern') || locked) return;
            const blk = e.target.closest && e.target.closest('#bank .block');
            const zone = e.target.closest && e.target.closest('.drop-zone');
            if (blk) updateLanternCue(true, blk);
            else if (zone && !blockIn(zone)) updateLanternCue(true, null);
        });
        playArea.addEventListener('focusout', (e) => {
            if (!e.relatedTarget || !playArea.contains(e.relatedTarget)) {
                clearLanternCue();
            }
        });

        playArea.addEventListener('keydown', (e) => {
            const block = e.target.closest && e.target.closest('.block');
            if (block && !locked && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                e.stopPropagation();
                activateBlock(block);
            }
        });

        playArea.addEventListener('dragstart', (e) => {
            const block = e.target.closest && e.target.closest('.block');
            if (!block || locked) { e.preventDefault(); return; }
            draggedBlock = block;
            e.dataTransfer.setData('text/plain', block.id);
            e.dataTransfer.effectAllowed = 'move';
            block.classList.add('dragging');
            sfx('grab');
        });

        playArea.addEventListener('dragover', (e) => {
            if (!draggedBlock) return;
            const container = e.target.closest('.drop-zone, .block-bank');
            if (!container) { clearActive(); return; }
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            clearActive(container);
            container.classList.add('active');
        });

        playArea.addEventListener('drop', (e) => {
            const container = e.target.closest('.drop-zone, .block-bank');
            if (!container) return;
            e.preventDefault();
            clearActive();
            dropOn(container);
        });

        playArea.addEventListener('dragend', () => {
            if (draggedBlock) draggedBlock.classList.remove('dragging');
            draggedBlock = null;
            clearActive();
        });

        // Mobile Touch Drag & Drop (threshold > 10px, clean touchcancel separation)
        let touchDragEl = null;
        let touchStartX = 0;
        let touchStartY = 0;
        let isTouchDragging = false;
        let touchScrollSuppressed = false;
        let touchClone = null;

        const clearTouchDragVisuals = () => {
            if (touchClone) {
                touchClone.remove();
                touchClone = null;
            }
            if (touchDragEl) {
                touchDragEl.classList.remove('dragging');
            }
            clearActive();
        };

        const cancelTouchDrag = () => {
            clearTouchDragVisuals();
            draggedBlock = null;
            touchDragEl = null;
            isTouchDragging = false;
            touchScrollSuppressed = false;
        };

        playArea.addEventListener('touchstart', (e) => {
            if (locked || (e.touches && e.touches.length > 1)) {
                cancelTouchDrag();
                return;
            }
            const block = e.target.closest('.block');
            if (!block) return;
            const t = e.touches[0];
            touchDragEl = block;
            touchStartX = t.clientX;
            touchStartY = t.clientY;
            isTouchDragging = false;
            touchScrollSuppressed = false;
        }, { passive: true });

        playArea.addEventListener('touchmove', (e) => {
            if (!touchDragEl || locked || touchScrollSuppressed) return;
            const t = e.touches[0];
            const dx = t.clientX - touchStartX;
            const dy = t.clientY - touchStartY;
            const dist = Math.hypot(dx, dy);

            if (!isTouchDragging) {
                if (dist <= 10) return;
                if (!e.cancelable) {
                    touchScrollSuppressed = true;
                    touchDragEl = null;
                    return;
                }
                isTouchDragging = true;
                draggedBlock = touchDragEl;
                touchDragEl.classList.add('dragging');
                sfx('grab');

                touchClone = touchDragEl.cloneNode(true);
                touchClone.removeAttribute('id');
                touchClone.classList.add('touch-drag-proxy');
                touchClone.style.position = 'fixed';
                touchClone.style.pointerEvents = 'none';
                touchClone.style.zIndex = '9999';
                touchClone.style.opacity = '0.92';
                touchClone.style.transform = 'translate(-50%, -115%) scale(1.06)';
                touchClone.style.boxShadow = '0 12px 24px rgba(0,0,0,0.6)';
                document.body.appendChild(touchClone);
            }

            if (isTouchDragging) {
                if (!e.cancelable) {
                    cancelTouchDrag();
                    return;
                }
                e.preventDefault();
                if (touchClone) {
                    touchClone.style.left = t.clientX + 'px';
                    touchClone.style.top = t.clientY + 'px';
                }
                const elem = document.elementFromPoint(t.clientX, t.clientY);
                const container = elem ? elem.closest('.drop-zone, .block-bank') : null;
                clearActive();
                if (container) container.classList.add('active');
            }
        }, { passive: false });

        playArea.addEventListener('touchend', (e) => {
            const wasDragging = isTouchDragging;
            const block = touchDragEl;
            let container = null;
            if (wasDragging) {
                const t = e.changedTouches ? e.changedTouches[0] : null;
                if (t) {
                    const elem = document.elementFromPoint(t.clientX, t.clientY);
                    container = elem ? elem.closest('.drop-zone, .block-bank') : null;
                }
            }
            clearTouchDragVisuals();
            touchDragEl = null;
            isTouchDragging = false;
            touchScrollSuppressed = false;
            if (wasDragging && container && block) {
                draggedBlock = block;
                dropOn(container);
            }
            draggedBlock = null;
        }, { passive: true });

        playArea.addEventListener('touchcancel', cancelTouchDrag, { passive: true });
    }

    /* ---------------- VALIDATION ---------------- */

    function getCryptCategory(floorIdx, it) {
        const tokens = (it && Array.isArray(it.tokens)) ? it.tokens : [];
        if (floorIdx >= 0 && floorIdx <= 4) {
            return tokens.some(t => t.pos === 'part') ? 'phrasal_verbs' : 'prosody_cadence';
        }
        if (floorIdx >= 5 && floorIdx <= 9) return 'register_shift';
        if (floorIdx >= 10 && floorIdx <= 19) return 'inversion';
        if (floorIdx >= 20 && floorIdx <= 22) return 'cleft_clauses';
        if (floorIdx === 23) return 'nominalisation';
        if (tokens.some(t => t.pos === 'cleft' || t.pos === 'rel')) return 'cleft_clauses';
        if (tokens.some(t => t.pos === 'neg') || (tokens[0] && tokens[0].pos === 'aux')) return 'inversion';
        return 'register_shift';
    }

    function validateBoard() {
        const slots = zones();
        if (!slots.every(z => blockIn(z))) {
            if (!locked) setStatus('Summon the sentence!', '');
            return;
        }

        const currentTexts = boardTexts();
        const r = L.check(item, currentTexts);
        const questionText = levels[state.level] ? `${levels[state.level].title} (${levels[state.level].cefr})` : 'Grammar Crypt';
        const correctAns = L.formatSentence(r.answer || item.answers[0]);
        const chosenAns = L.formatSentence(currentTexts);
        const ruleExplanation = r.msg || item.explain || getTipText(state.level, item, r.expectedPos);

        if (r.result === 'correct') {
            clearFeedbackDiff();
            if (!inSelfTest) {
                window.CandidateDossier?.recordAttempt({
                    category: getCryptCategory(state.level, item),
                    correct: true,
                    game: 'Grammar Crypt',
                    prompt: questionText,
                    targetAnswer: correctAns,
                    userAttempt: chosenAns,
                    explanation: item.explain || ruleExplanation
                });
            }
            solveLevel(r.answer);
        } else if (r.result === 'near') {
            if (dailySeedActive) dailyStepHadNearMiss = true;
            if (duelActive) duelStepHadNearMiss = true;
            if (topicDrillActive) topicDrillHadNearMiss = true;
            setStatus('Almost! Shift to the target structure.', '');
            if (tipEl) tipEl.textContent = r.msg;
            if (!inSelfTest) renderFeedbackDiff(currentTexts, r, r.msg);
            sfx('near');
        } else {
            recordMissedSpell(state.level, item, chosenAns, ruleExplanation);
            if (!inSelfTest) {
                window.CandidateDossier?.recordAttempt({
                    category: getCryptCategory(state.level, item),
                    correct: false,
                    game: 'Grammar Crypt',
                    prompt: questionText,
                    targetAnswer: correctAns,
                    userAttempt: chosenAns,
                    explanation: ruleExplanation
                });
                lastWrongAttempt = { sentence: chosenAns, firstWrong: r.firstWrong, isDecoy: !!r.isDecoy };
                if (item && item.id) {
                    const existing = sessionMistakes.find(m => m.item && m.item.id === item.id);
                    if (existing) existing.wrongSentence = chosenAns;
                    else sessionMistakes.push({ floorIdx: state.level, item, wrongSentence: chosenAns });
                }
            }

            let shieldMsg = '';
            let shieldTriggered = false;
            let aegisTriggered = false;
            if (!bossRushActive && isRelicEquipped('aegis') && !aegisUsedThisFloor) {
                aegisUsedThisFloor = true;
                aegisTriggered = true;
                shieldTriggered = true;
                shieldMsg = '🛡️ Aegis of Belfast shimmered! Mistake absorbed (streak protected). ';
                refreshActiveRelicControls();
            } else if (!bossRushActive && state.streak > 0 && (state.streakShields || 0) > 0) {
                state.streakShields -= 1;
                shieldTriggered = true;
                shieldMsg = `🛡️ Streak Shield protected your ${state.streak}-streak! `;
            } else if (!bossRushActive) {
                state.streak = 0;
            }
            if (!aegisTriggered) {
                levelMistakes++;
            }

            if (bossRushActive) {
                bossRushHearts = Math.max(0, bossRushHearts - 1);
                refreshBossRushHeartsUI(true);
                showFloatingText('💔 -1 HEART', '#f87171', $('boss-rush-hearts') || $('boss-arena'), 'float-boss');
            }

            refreshHud();
            saveState();

            const firstWrongIndex = r.firstWrong;
            if (slots[firstWrongIndex]) slots[firstWrongIndex].classList.add('wrong');

            const baseMsg = r.isDecoy
                ? `Rune ${firstWrongIndex + 1} is a decoy: it does not belong in this sentence.`
                : `Rune ${firstWrongIndex + 1} is not right yet.`;

            if (bossRushActive && bossRushHearts <= 0) {
                bossRushGameOver = true;
                locked = true;
                pauseDuelTimer();
                board.querySelectorAll('.block').forEach(b => { b.draggable = false; });
                bank.querySelectorAll('.block').forEach(b => { b.draggable = false; b.tabIndex = -1; });
                refreshZones();

                bossRushResults[bossRushStep] = {
                    step: bossRushStep + 1,
                    floorIdx: state.level,
                    id: item ? item.id : '',
                    item,
                    cefr: levels[state.level].cefr,
                    title: levels[state.level].title,
                    sentence: L.formatSentence(item.answers[0]),
                    explain: item.explain,
                    emoji: '💀',
                    failed: true,
                    mistakes: levelMistakes,
                    hints: hintsUsed
                };

                const defeatedCount = bossRushResults.filter(s => s && !s.failed).length;
                const cleanCount = bossRushResults.filter(s => s && !s.failed && s.emoji === '🟩').length;
                const elapsedSec = Math.max(1, Math.round(getDuelActiveMs() / 1000));
                bossRushLastScore = recordBossRushResult({
                    cleared: false,
                    bossesDefeated: defeatedCount,
                    cleanCount,
                    heartsLeft: 0,
                    elapsedSec
                });

                const bossName = (bosses[state.level] && bosses[state.level].name) || `Floor ${state.level + 1} Guardian`;
                setStatus(`💔 Out of Hearts! Boss Rush ended at ${bossName} (${bossRushStep + 1}/${BOSS_FLOORS.length}).`, 'error');
                if (tipEl) tipEl.textContent = `Model: "${L.formatSentence(item.answers[0])}" ${item.explain}`;
                if (!inSelfTest) {
                    renderFeedbackDiff(currentTexts, r, ruleExplanation);
                    triggerPanelImpact('hit');
                    if (bosses[state.level]) updateBossWard('repelled', 25);
                }
                pendingRecapMode = 'boss_gameover';
                nextBtn.disabled = false;
                nextBtn.textContent = 'View Game Over Summary ➔';
                board.classList.remove('shake', 'board-slip');
                void board.offsetWidth;
                board.classList.add('shake', 'board-slip');
                sfx('error');
                announceSR(`Out of Hearts. Boss Rush ended at Guardian ${bossRushStep + 1} of ${BOSS_FLOORS.length}.`);
                if (!inSelfTest) {
                    if (gameOverTimer) clearTimeout(gameOverTimer);
                    gameOverTimer = setTimeout(() => {
                        gameOverTimer = null;
                        if (bossRushGameOver && recapModal && !recapModal.classList.contains('open')) {
                            openRecapModal('boss_gameover');
                        }
                    }, 550);
                }
                return;
            }

            const heartNote = bossRushActive ? ` (${bossRushHearts}/${BOSS_RUSH_MAX_HEARTS} Hearts left)` : '';
            setStatus(shieldMsg + baseMsg + heartNote, 'error');
            if (tipEl) tipEl.textContent = r.msg || getTipText(state.level, item, r.expectedPos);
            if (!inSelfTest) {
                renderFeedbackDiff(currentTexts, r, ruleExplanation);
                triggerPanelImpact('hit');
                if (bosses[state.level]) updateBossWard('repelled', 15);
            }

            board.classList.remove('shake', 'board-slip');
            void board.offsetWidth;
            board.classList.add('shake', 'board-slip');
            if (shieldTriggered) {
                sfx('shield');
                if (aegisTriggered) {
                    const panel = board ? board.closest('.panel') : null;
                    if (panel && !inSelfTest) {
                        panel.classList.remove('aegis-shimmer');
                        void panel.offsetWidth;
                        panel.classList.add('aegis-shimmer');
                    }
                    showFloatingText('🛡️ AEGIS ABSORBED!', '#38bdf8', $('active-relic-hud') || board, 'float-shield');
                } else {
                    showFloatingText('🛡️ SHIELD BLOCK!', '#38bdf8', $('streak-display'), 'float-shield');
                }
            } else {
                sfx('error');
            }
        }
    }

    function showFloatingText(text, color, element, variantClass) {
        if (inSelfTest || !element) return;
        const floater = document.createElement('div');
        floater.className = 'floating-text' + (variantClass ? ' ' + variantClass : '');
        floater.textContent = text;
        floater.style.color = color;
        const rect = element.getBoundingClientRect();
        const centerX = Math.min(Math.max(rect.left + rect.width / 2, 95), Math.max(95, window.innerWidth - 95));
        floater.style.left = (centerX + window.scrollX) + 'px';
        floater.style.top = (rect.top - 12 + window.scrollY) + 'px';
        document.body.appendChild(floater);
        const t = setTimeout(() => {
            floatTimers.delete(t);
            floater.remove();
        }, 1080);
        floatTimers.add(t);
    }

    function solveLevel(answer) {
        locked = true;
        clearFeedbackDiff();
        const isCleanClear = levelMistakes === 0 && hintsUsed === 0;
        if (board) {
            board.classList.remove('shake', 'board-slip', 'board-clean-pulse');
            board.classList.add('board-solved');
            if (isCleanClear && !inSelfTest) {
                void board.offsetWidth;
                board.classList.add('board-clean-pulse');
            }
        }
        if (duelActive || dailySeedActive || bossRushActive || topicDrillActive) {
            pauseDuelTimer();
        }
        syncStudyHabitDay();
        const solvedFloorIdx = state.level;
        const solvedOrder = answer || item.answers[0];
        board.querySelectorAll('.block').forEach((b, idx) => {
            b.style.setProperty('--rune-idx', String(idx));
            b.classList.add('correct');
            if (!inSelfTest) b.classList.add('rune-bloom');
            b.draggable = false;
        });
        bank.querySelectorAll('.block').forEach(b => { b.draggable = false; b.tabIndex = -1; });
        refreshZones();

        const isLast = solvedFloorIdx === lastLevel;
        const firstClear = !state.completed.includes(solvedFloorIdx);
        const actStart = Math.floor(solvedFloorIdx / 5) * 5;
        let actWasComplete = true;
        for (let f = actStart; f < actStart + 5; f++) {
            if (!state.completed.includes(f)) { actWasComplete = false; break; }
        }
        const stars = isCleanClear
            ? 3
            : ((levelMistakes <= 1 && hintsUsed <= 1) ? 2 : 1);

        if (!Array.isArray(state.solvedIds)) state.solvedIds = [];
        if (item && item.id && !state.solvedIds.includes(item.id)) {
            state.solvedIds.push(item.id);
        }
        if (!state.floorStars || typeof state.floorStars !== 'object') state.floorStars = {};
        if (stars > Number(state.floorStars[solvedFloorIdx] || 0)) {
            state.floorStars[solvedFloorIdx] = stars;
        }
        if (!inSelfTest && mistakeReplayActive && levelMistakes === 0 && item && item.id) {
            sessionMistakes = sessionMistakes.filter(m => !m.item || m.item.id !== item.id);
        }

        const boss = bosses[solvedFloorIdx];
        if (boss) {
            $('boss-taunt').textContent = '"Impossible! My syntax is broken!"';
            updateBossWard('defeated');
            if (!inSelfTest) {
                CryptFX.fireSpellVolley(board, $('boss-avatar') || $('boss-seal-pips'), 3, { palette: 'shatter', dur: 0.34 });
                triggerMicroShake();
            }
        }

        const hasHourglass = isRelicEquipped('hourglass');
        let hourglassBonusGold = 0;
        let hourglassBonusXp = 0;

        let newlyCompletedAct = false;
        if (firstClear) {
            state.completed.push(solvedFloorIdx);
            if (!actWasComplete) {
                let actNowComplete = true;
                for (let f = actStart; f < actStart + 5; f++) {
                    if (!state.completed.includes(f)) { actNowComplete = false; break; }
                }
                newlyCompletedAct = actNowComplete;
            }
            state.streak++;
            updateBestStreakRecord(state.streak);
            if (isCleanClear) state.perfect++;
            const goldEarned = 15 + Math.min(state.streak - 1, 5) * 3;
            const xpEarned = 20;
            if (isCleanClear && hasHourglass) {
                hourglassBonusGold = Math.max(4, Math.round(goldEarned * 0.25));
                hourglassBonusXp = Math.max(5, Math.round(xpEarned * 0.25));
            }
            state.gold += goldEarned + hourglassBonusGold;
            state.xp += xpEarned + hourglassBonusXp;

            if (boss) {
                state.gold += 50;
                triggerPanelImpact('crit');
                CryptFX.burstBossShatter($('boss-seal-pips') || $('boss-arena'));
                showFloatingText('WARD SHATTERED! +50 🪙', '#facc15', $('boss-avatar') || $('boss-arena'), 'float-boss');
                if (state.streak >= 3) {
                    const critT = setTimeout(() => {
                        floatTimers.delete(critT);
                        showFloatingText(`CRIT x${state.streak}!`, '#fb923c', $('streak-display') || board, 'float-crit');
                    }, 340);
                    floatTimers.add(critT);
                }
                const xpT = setTimeout(() => {
                    floatTimers.delete(xpT);
                    showFloatingText(`+${xpEarned + hourglassBonusXp} 🔮 XP`, '#d8b4fe', $('xp-counter'), 'float-xp');
                }, 520);
                floatTimers.add(xpT);
            } else {
                if (isCleanClear) {
                    CryptFX.burstCleanClear(board);
                    CryptFX.fireSpellBolt(board, $('gold-counter') || $('slot-progress-pill'), { palette: 'clean', dur: 0.36 });
                } else {
                    CryptFX.burstSolve(board);
                }
                if (stars === 3) {
                    triggerPanelImpact('crit');
                    const castLabel = state.streak >= 3
                        ? `CRIT x${state.streak}! +${goldEarned + hourglassBonusGold} 🪙`
                        : `CLEAN CAST! +${goldEarned + hourglassBonusGold} 🪙`;
                    showFloatingText(castLabel, '#34d399', board, 'float-crit');
                } else {
                    showFloatingText('+' + (goldEarned + hourglassBonusGold) + ' 🪙', '#facc15', $('gold-counter'), 'float-gold');
                }
                const xpT = setTimeout(() => {
                    floatTimers.delete(xpT);
                    showFloatingText(`+${xpEarned + hourglassBonusXp} 🔮`, '#d8b4fe', $('xp-counter'), 'float-xp');
                }, 260);
                floatTimers.add(xpT);
            }

            if (hourglassBonusGold > 0 || hourglassBonusXp > 0) {
                const hgT = setTimeout(() => {
                    floatTimers.delete(hgT);
                    showFloatingText(`⏳ +25% RELIC (+${hourglassBonusGold}🪙 +${hourglassBonusXp}🔮)`, '#fde047', $('active-relic-hud') || $('gold-counter'), 'float-crit');
                }, 680);
                floatTimers.add(hgT);
            }

            if (state.streak >= 5) {
                CryptFX.burstStreak($('streak-display') || board, state.streak);
            }

            if (state.streak >= 3 && !boss) {
                const comboT = setTimeout(() => {
                    floatTimers.delete(comboT);
                    showFloatingText(`🔥 ${state.streak}x COMBO!`, '#fb923c', $('streak-display'), 'float-combo');
                }, 520);
                floatTimers.add(comboT);
            }

            if (!inSelfTest && window.confetti) {
                confetti({
                    particleCount: boss ? 130 : 90,
                    spread: boss ? 95 : 75,
                    origin: { y: 0.6 },
                    colors: ['#22c55e', '#a855f7', '#facc15'],
                    disableForReducedMotion: true
                });
            }
        } else if (boss) {
            if (topicDrillActive) {
                state.streak++;
                updateBestStreakRecord(state.streak);
            }
            if (isCleanClear && hasHourglass) {
                hourglassBonusGold = 4;
                hourglassBonusXp = 5;
                state.gold += hourglassBonusGold;
                state.xp += hourglassBonusXp;
            }
            triggerPanelImpact('crit');
            CryptFX.burstBossShatter($('boss-seal-pips') || $('boss-arena'));
            showFloatingText('WARD SHATTERED!', '#4ade80', $('boss-avatar') || $('boss-arena'), 'float-boss');
            if (state.streak >= 3) {
                const comboT = setTimeout(() => {
                    floatTimers.delete(comboT);
                    showFloatingText(`CRIT x${state.streak}!`, '#fb923c', $('streak-display') || board, 'float-crit');
                }, 380);
                floatTimers.add(comboT);
            }
            if (hourglassBonusGold > 0) {
                const hgT = setTimeout(() => {
                    floatTimers.delete(hgT);
                    showFloatingText(`⏳ +25% RELIC (+${hourglassBonusGold}🪙 +${hourglassBonusXp}🔮)`, '#fde047', $('gold-counter'), 'float-crit');
                }, 620);
                floatTimers.add(hgT);
            }
        } else {
            if (topicDrillActive) {
                state.streak++;
                updateBestStreakRecord(state.streak);
            }
            if (isCleanClear && hasHourglass) {
                hourglassBonusGold = 4;
                hourglassBonusXp = 5;
                state.gold += hourglassBonusGold;
                state.xp += hourglassBonusXp;
            }
            if (isCleanClear) {
                CryptFX.burstCleanClear(board);
                CryptFX.fireSpellBolt(board, $('slot-progress-pill') || $('gold-counter'), { palette: 'clean', dur: 0.34 });
            } else {
                CryptFX.burstSolve(board);
            }
            if (state.streak >= 5) {
                CryptFX.burstStreak($('streak-display') || board, state.streak);
            }
            if (stars === 3) {
                triggerPanelImpact('crit');
                showFloatingText(state.streak >= 3 ? `CRIT x${state.streak}!` : 'CLEAN CAST!', '#34d399', board, 'float-crit');
            }
            if (hourglassBonusGold > 0) {
                const hgT = setTimeout(() => {
                    floatTimers.delete(hgT);
                    showFloatingText(`⏳ +25% RELIC (+${hourglassBonusGold}🪙 +${hourglassBonusXp}🔮)`, '#fde047', $('gold-counter'), 'float-crit');
                }, 480);
                floatTimers.add(hgT);
            }
        }

        const stepEmoji = levelMistakes >= 2
            ? '🟥'
            : ((levelMistakes === 0 && hintsUsed === 0 && !dailyStepHadNearMiss && !duelStepHadNearMiss && !topicDrillHadNearMiss) ? '🟩' : '🟨');

        if (dailySeedActive && dailyGauntletData) {
            dailyStepResults[dailySeedStep] = {
                step: dailySeedStep + 1,
                floorIdx: solvedFloorIdx,
                id: item ? item.id : '',
                item,
                cefr: levels[solvedFloorIdx].cefr,
                title: levels[solvedFloorIdx].title,
                sentence: L.formatSentence(solvedOrder),
                explain: item.explain,
                emoji: stepEmoji,
                mistakes: levelMistakes,
                hints: hintsUsed
            };
        }
        if (bossRushActive) {
            bossRushResults[bossRushStep] = {
                step: bossRushStep + 1,
                floorIdx: solvedFloorIdx,
                id: item ? item.id : '',
                item,
                cefr: levels[solvedFloorIdx].cefr,
                title: levels[solvedFloorIdx].title,
                sentence: L.formatSentence(solvedOrder),
                explain: item.explain,
                emoji: stepEmoji,
                mistakes: levelMistakes,
                hints: hintsUsed
            };
        }
        if (duelActive && duelData) {
            duelStepResults[duelStep] = {
                step: duelStep + 1,
                floorIdx: solvedFloorIdx,
                id: item ? item.id : '',
                item,
                cefr: levels[solvedFloorIdx].cefr,
                title: levels[solvedFloorIdx].title,
                sentence: L.formatSentence(solvedOrder),
                explain: item.explain,
                emoji: stepEmoji,
                mistakes: levelMistakes,
                hints: hintsUsed
            };
        }
        if (mistakeReplayActive && mistakeReplayQueue.length > 0) {
            mistakeReplayResults[mistakeReplayStep] = {
                step: mistakeReplayStep + 1,
                floorIdx: solvedFloorIdx,
                id: item ? item.id : '',
                item,
                cefr: levels[solvedFloorIdx].cefr,
                title: levels[solvedFloorIdx].title,
                sentence: L.formatSentence(solvedOrder),
                explain: item.explain,
                emoji: stepEmoji,
                mistakes: levelMistakes,
                hints: hintsUsed
            };
        }
        if (topicDrillActive && topicDrillQueue.length > 0) {
            topicDrillResults[topicDrillStep] = {
                step: topicDrillStep + 1,
                floorIdx: solvedFloorIdx,
                id: item ? item.id : '',
                item,
                cefr: levels[solvedFloorIdx].cefr,
                title: levels[solvedFloorIdx].title,
                sentence: L.formatSentence(solvedOrder),
                explain: item.explain,
                emoji: stepEmoji,
                mistakes: levelMistakes,
                hints: hintsUsed
            };
        }

        const isBossRushFinal = bossRushActive && bossRushStep >= BOSS_FLOORS.length - 1;
        const isDailyFinal = dailySeedActive && dailyGauntletData && dailySeedStep >= dailyGauntletData.steps.length - 1;
        const isDuelFinal = duelActive && duelData && duelStep >= duelData.steps.length - 1;
        const isReplayFinal = mistakeReplayActive && mistakeReplayStep >= mistakeReplayQueue.length - 1;
        const isTopicFinal = topicDrillActive && topicDrillQueue.length > 0 && topicDrillStep >= topicDrillQueue.length - 1;

        if (isDailyFinal) {
            const seed = dailyGauntletData.seed;
            const grid = dailyStepResults.map(s => s ? s.emoji : '🟩').join('');
            const cleanCount = dailyStepResults.filter(s => s && s.emoji === '🟩').length;
            const dailySec = Math.max(1, Math.round(getDuelActiveMs() / 1000));
            updateFastestClearRecord(dailySec);
            recordDailyCryptResult(seed, cleanCount, dailySec, grid);
            const firstDailyToday = state.lastDailyDate !== seed;
            if (firstDailyToday) {
                state.dailyStreak = personalRecords.dailyStreak || 1;
                state.lastDailyDate = seed;
                state.gold += 100;
                setStatus(`🎲 DAILY CRYPT · ${seed} Conquered! All 5 C1/C2 Rooms Mastered! (+100 🪙)`, 'success');
            } else {
                state.dailyStreak = Math.max(state.dailyStreak || 0, personalRecords.dailyStreak || 0);
                setStatus(`🎲 DAILY CRYPT · ${seed} Complete! (Today's +100 🪙 bonus already claimed)`, 'success');
            }
            state.lastDailyGrid = grid;
            pendingRecapMode = 'daily';
            trackCryptEvent('crypt_mode_completed', { tool: 'daily_seed', score: cleanCount, grid });
        } else if (isBossRushFinal) {
            const cleanCount = bossRushResults.filter(s => s && !s.failed && s.emoji === '🟩').length;
            const bossSec = Math.max(1, Math.round(getDuelActiveMs() / 1000));
            updateFastestClearRecord(bossSec);
            bossRushLastScore = recordBossRushResult({
                cleared: true,
                bossesDefeated: BOSS_FLOORS.length,
                cleanCount,
                heartsLeft: bossRushHearts,
                elapsedSec: bossSec
            });
            syncSovereignBadges();
            state.gold += 100;
            setStatus(`👑 CRYPT SOVEREIGN · BOSS RUSH CLEARED! Score: ${bossRushLastScore} pts (+100 🪙)`, 'success');
            pendingRecapMode = 'boss';
            if (!inSelfTest && window.confetti) {
                confetti({
                    particleCount: 160,
                    spread: 110,
                    origin: { y: 0.55 },
                    colors: ['#facc15', '#ef4444', '#4ade80', '#a855f7'],
                    disableForReducedMotion: true
                });
            }
            trackCryptEvent('crypt_mode_completed', { tool: 'boss_rush', score: bossRushLastScore, clean: cleanCount, hearts: bossRushHearts });
        } else if (isDuelFinal) {
            const cleanCount = duelStepResults.filter(s => s && s.emoji === '🟩').length;
            const finalSec = getDuelActiveSec();
            if (finalSec > 0) updateFastestClearRecord(finalSec);
            const total = duelData.steps.length;
            setStatus(`⚔️ Duel Complete! ${cleanCount}/${total} Clean in ${formatDuration(finalSec)}.`, 'success');
            pendingRecapMode = 'duel';
            trackCryptEvent('crypt_mode_completed', { tool: 'duel_link', score: cleanCount, sec: finalSec });
        } else if (isReplayFinal) {
            const cleanCount = mistakeReplayResults.filter(s => s && s.emoji === '🟩').length;
            setStatus(`🔁 Mistake Replay Complete! ${cleanCount}/${mistakeReplayQueue.length} mastered cleanly.`, 'success');
            pendingRecapMode = 'replay';
        } else if (isTopicFinal) {
            topicDrillCompleted = true;
            const tMeta = getTopicMeta(topicDrillSlug);
            const cleanCount = topicDrillResults.filter(s => s && s.emoji === '🟩').length;
            const topicSec = Math.max(1, Math.round(getDuelActiveMs() / 1000));
            setStatus(`🎯 ${tMeta.label} Drill Complete! ${cleanCount}/${topicDrillQueue.length} Clean in ${formatDuration(topicSec)}.`, 'success');
            pendingRecapMode = 'topic';
            if (!inSelfTest && window.confetti) {
                confetti({
                    particleCount: 140,
                    spread: 100,
                    origin: { y: 0.58 },
                    colors: ['#38bdf8', '#facc15', '#4ade80', '#a855f7'],
                    disableForReducedMotion: true
                });
            }
            trackCryptEvent('crypt_mode_completed', {
                tool: 'topic_drill',
                topic: topicDrillSlug,
                score: cleanCount,
                total: topicDrillQueue.length
            });
        } else {
            pendingRecapMode = (isLast && !dailySeedActive && !bossRushActive && !duelActive && !mistakeReplayActive && !topicDrillActive) ? 'campaign' : null;
            setStatus(isLast ? 'The Crypt is Conquered!' : (firstClear ? 'The incantation is complete!' : 'The incantation is complete! (Rewards already claimed)'), 'success');
        }

        if (tipEl) tipEl.textContent = '✔ "' + L.formatSentence(solvedOrder) + '" ' + item.explain;
        if (boss) {
            sfx('bossDefeat');
        } else if (newlyCompletedAct) {
            sfx('actClear');
        } else {
            sfx('success', state.streak);
        }
        if ((firstClear || topicDrillActive) && !inSelfTest && (state.streak === 3 || state.streak === 5 || state.streak === 8 || (state.streak > 8 && state.streak % 5 === 0))) {
            const streakAtSolve = state.streak;
            const chimeT = setTimeout(() => {
                floatTimers.delete(chimeT);
                sfx('streakChime', streakAtSolve);
            }, boss || newlyCompletedAct ? 440 : 230);
            floatTimers.add(chimeT);
        }
        announceSR(`Correct! ${L.formatSentence(solvedOrder)}`);

        trackCryptEvent('crypt_floor_solved', {
            tool: `act_${Math.floor(solvedFloorIdx / 5) + 1}`,
            floor: solvedFloorIdx + 1,
            cefr: levels[solvedFloorIdx].cefr,
            stars
        });

        // Reveal Belfast Desk Syntax Autopsy Card post-solve
        if (autopsyCard && !inSelfTest) {
            autopsyCard.classList.remove('hidden');
            if (blueprintBtn) {
                blueprintBtn.setAttribute('aria-expanded', 'true');
                blueprintBtn.textContent = '🙈 Hide Structural Blueprint';
            }
            updateAutopsyCard(solvedFloorIdx, item, solvedOrder, true);
        }

        nextBtn.disabled = false;
        if (dailySeedActive && !isDailyFinal) {
            nextBtn.textContent = `Next Seed (${dailySeedStep + 2}/${dailyGauntletData.steps.length}) ➔`;
        } else if (isDailyFinal) {
            nextBtn.textContent = 'Finish Daily Seed ✔';
        } else if (duelActive && !isDuelFinal) {
            nextBtn.textContent = `Next Rune (${duelStep + 2}/${duelData.steps.length}) ➔`;
        } else if (isDuelFinal) {
            nextBtn.textContent = 'Finish Duel ⚔️';
        } else if (mistakeReplayActive && !isReplayFinal) {
            nextBtn.textContent = `Next Missed (${mistakeReplayStep + 2}/${mistakeReplayQueue.length}) ➔`;
        } else if (isReplayFinal) {
            nextBtn.textContent = 'Finish Replay ✔';
        } else if (topicDrillActive && !isTopicFinal) {
            nextBtn.textContent = `Next Spell (${topicDrillStep + 2}/${topicDrillQueue.length}) ➔`;
        } else if (isTopicFinal) {
            nextBtn.textContent = 'Finish Topic Drill 🏆';
        } else if (bossRushActive && !isBossRushFinal) {
            nextBtn.textContent = `Next Boss (${bossRushStep + 2}/${BOSS_FLOORS.length}) ➔`;
        } else if (isBossRushFinal) {
            nextBtn.textContent = 'Finish Boss Rush 🏆';
        } else if (isLast) {
            nextBtn.textContent = 'Finish Crypt 🏆';
        } else {
            nextBtn.textContent = 'Next Floor ➔';
        }

        if (firstClear) {
            const loot = rollLoot();
            state.inventory.push(loot.name);
            announceLoot(loot);
            checkMilestone(solvedFloorIdx);
        }
        syncRelicUnlocks(true);
        updateInventoryUI();
        refreshActiveRelicControls();
        clearLanternCue();

        if (!bossRushActive && !dailySeedActive && !duelActive && !mistakeReplayActive && !topicDrillActive) {
            state.level = isLast ? state.level : state.level + 1;
        }
        saveState();
        refreshHud();
        if (floorDrawer && !floorDrawer.classList.contains('hidden')) {
            renderDrawerTopicGrid();
            renderFloorDrawer();
        }
        if (codexDrawer && codexDrawer.classList.contains('open')) renderCodexMap();
    }

    /* ---------------- LOOT & RELICS ---------------- */

    function rollLoot() {
        const total = lootTable.reduce((sum, l) => sum + l.chance, 0);
        let roll = Math.random() * total;
        for (const entry of lootTable) {
            roll -= entry.chance;
            if (roll < 0) return entry;
        }
        return lootTable[0];
    }

    function announceLoot(lootItem) {
        if (inSelfTest) return;
        const popup = $('loot-announcement');
        if (!popup) return;
        popup.textContent = '';
        const wrap = document.createElement('span');
        wrap.append('Uncovered: ');
        const name = document.createElement('span');
        name.style.color = lootItem.color;
        name.textContent = lootItem.name;
        wrap.append(name, '!');
        popup.appendChild(wrap);

        if (lootTimer) clearTimeout(lootTimer);
        lootTimer = setTimeout(() => {
            sfx('loot');
            popup.classList.add('show');
            lootTimer = setTimeout(() => {
                popup.classList.remove('show');
                lootTimer = null;
            }, 2200);
        }, 600);
    }

    function updateInventoryUI() {
        const list = $('inventory-list');
        if (!list) return;
        list.textContent = '';
        syncRelicUnlocks(false);

        const relics = Array.isArray(state.relics) ? state.relics : [];
        const inventory = Array.isArray(state.inventory) ? state.inventory : [];
        const equippedCountEl = $('relic-equipped-count');
        if (equippedCountEl) {
            equippedCountEl.textContent = `${activeRelicState.equipped.length} / ${MAX_EQUIPPED_RELICS} Equipped`;
        }
        const summaryEl = $('vault-summary-count');
        if (summaryEl) {
            const unlockedCount = ACTIVE_RELICS.filter(r => isRelicUnlocked(r.id)).length;
            summaryEl.textContent = `${unlockedCount}/${ACTIVE_RELICS.length} Perks · ${inventory.length} Loot`;
        }

        // 1. Active Equipable Relics (clickable cards with crisp gold EQUIPPED badge)
        ACTIVE_RELICS.forEach((def) => {
            const unlocked = isRelicUnlocked(def.id);
            const equipped = isRelicEquipped(def.id);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'relic-slot-btn'
                + (equipped ? ' is-equipped' : '')
                + (!unlocked ? ' is-locked' : '');
            btn.dataset.relicId = def.id;
            btn.disabled = !unlocked;
            btn.setAttribute('aria-pressed', equipped ? 'true' : 'false');
            btn.title = unlocked
                ? (equipped ? `${def.name} (Equipped: click to unequip)` : `${def.name} (Click to equip)`)
                : `Locked: ${def.unlockLabel}`;

            const icon = document.createElement('span');
            icon.className = 'relic-slot-icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = unlocked ? def.emoji : '🔒';

            const body = document.createElement('span');
            body.className = 'relic-slot-body';

            const top = document.createElement('span');
            top.className = 'relic-slot-top';

            const nameEl = document.createElement('span');
            nameEl.className = 'relic-slot-name';
            nameEl.textContent = def.name;

            const badge = document.createElement('span');
            badge.className = 'relic-badge' + (equipped ? ' is-equipped' : (!unlocked ? ' is-locked' : ''));
            badge.textContent = equipped ? 'EQUIPPED' : (unlocked ? 'EQUIP' : 'LOCKED');

            top.append(nameEl, badge);

            const desc = document.createElement('span');
            desc.className = 'relic-slot-desc';
            desc.textContent = unlocked ? def.perkShort : `Unlock: ${def.unlockLabel}`;

            body.append(top, desc);
            btn.append(icon, body);

            if (unlocked) {
                btn.addEventListener('click', () => {
                    toggleEquipRelic(def.id);
                });
            }
            list.appendChild(btn);
        });

        // 2. Boss Trophies & Uncovered Loot
        if (relics.length > 0 || inventory.length > 0) {
            const subHead = document.createElement('div');
            subHead.className = 'relic-section-heading';
            subHead.textContent = `Trophies & Loot (${relics.length + inventory.length})`;
            list.appendChild(subHead);
        }

        const milestoneList = Object.values(milestonePrizes || {});
        relics.slice().reverse().forEach((relicName) => {
            const prize = milestoneList.find(m => m.name === relicName);
            const row = document.createElement('div');
            row.className = 'loot-item boss-relic';
            const icon = document.createElement('span');
            icon.className = 'loot-icon relic-emoji-icon';
            icon.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;font-size:20px;background:#1e1b4b;';
            icon.textContent = prize ? prize.emoji : '🏆';
            icon.setAttribute('aria-hidden', 'true');
            const text = document.createElement('span');
            text.textContent = relicName;
            const rarity = document.createElement('span');
            rarity.className = 'loot-rarity';
            rarity.textContent = 'Boss Trophy';
            text.appendChild(rarity);
            row.append(icon, text);
            list.appendChild(row);
        });

        inventory.slice().reverse().forEach((itemName) => {
            const entry = lootTable.find(l => l.name === itemName);
            if (!entry) return;
            const row = document.createElement('div');
            row.className = `loot-item rarity-${String(entry.rarity || 'common').toLowerCase()}`;
            const icon = document.createElement('span');
            icon.className = 'loot-icon';
            icon.style.backgroundColor = entry.color;
            icon.setAttribute('aria-hidden', 'true');
            const text = document.createElement('span');
            text.textContent = entry.name;
            const rarity = document.createElement('span');
            rarity.className = 'loot-rarity';
            rarity.textContent = entry.rarity;
            text.appendChild(rarity);
            row.append(icon, text);
            list.appendChild(row);
        });
    }

    /* ---------------- MILESTONES ---------------- */

    function checkMilestone(solvedFloorIdx) {
        if (inSelfTest) return;
        const prize = milestonePrizes[solvedFloorIdx];
        if (!prize) return;
        if (!Array.isArray(state.relics)) state.relics = [];
        if (!state.relics.includes(prize.name)) {
            state.relics.push(prize.name);
        }
        $('prize-emoji').textContent = prize.emoji;
        $('prize-name').textContent = prize.name;
        $('prize-description').textContent = prize.desc;
        if (milestoneTimer) clearTimeout(milestoneTimer);
        milestoneTimer = setTimeout(() => {
            milestoneTimer = null;
            modalReturnFocus = document.activeElement;
            modal.classList.add('open');
            $('claim-btn').focus();
            sfx('epic');
        }, 1200);
    }

    function closePrizeModal() {
        modal.classList.remove('open');
        if (modalReturnFocus && document.contains(modalReturnFocus)) modalReturnFocus.focus();
    }

    /* ---------------- UNIFIED RECAP MODAL ---------------- */

    function computeDuelVerdict(playerClean, playerSec, challengerClean, challengerSec, challengerBy, totalSteps) {
        if (!(challengerSec > 0)) return null;
        const who = challengerBy || 'Challenger';
        const total = totalSteps || 5;
        if (playerClean > challengerClean) {
            return {
                outcome: 'victory',
                label: 'Victory',
                text: `🏆 Victory! You beat ${who}'s ${challengerClean}/${total} Clean (${formatDuration(challengerSec)}) with ${playerClean}/${total} Clean in ${formatDuration(playerSec)}.`
            };
        }
        if (playerClean < challengerClean) {
            return {
                outcome: 'defeat',
                label: 'Narrow Defeat',
                text: `⚔️ Narrow Defeat: ${who} scored ${challengerClean}/${total} Clean (${formatDuration(challengerSec)}) vs your ${playerClean}/${total} Clean (${formatDuration(playerSec)}).`
            };
        }
        if (playerSec < challengerSec) {
            return {
                outcome: 'victory',
                label: 'Victory',
                text: `🏆 Victory! Tied at ${playerClean}/${total} Clean, and you beat ${who} on time (${formatDuration(playerSec)} vs ${formatDuration(challengerSec)}).`
            };
        }
        if (playerSec > challengerSec) {
            return {
                outcome: 'defeat',
                label: 'Narrow Defeat',
                text: `⚔️ Narrow Defeat: tied at ${playerClean}/${total} Clean, and ${who} finished faster (${formatDuration(challengerSec)} vs ${formatDuration(playerSec)}).`
            };
        }
        return {
            outcome: 'tie',
            label: 'Tie',
            text: `🤝 Tie! Level pegging with ${who} at ${playerClean}/${total} Clean in ${formatDuration(playerSec)}.`
        };
    }

    function getRecapStats(mode) {
        if (mode === 'daily') {
            const steps = dailyStepResults.filter(Boolean);
            const cleanCount = steps.filter(s => s.emoji === '🟩').length;
            const activeMs = getDuelActiveMs();
            const duelSec = Math.min(3600, Math.max(activeMs > 0 ? 1 : 0, Math.round(activeMs / 1000)));
            return {
                score: cleanCount,
                maxScore: 5,
                grid: steps.map(s => s.emoji).join(''),
                steps,
                ids: steps.map(s => s.id).filter(Boolean),
                duelSec,
                seed: (dailyGauntletData && dailyGauntletData.seed) || state.lastDailyDate || L.getTodaySeed?.() || ''
            };
        }
        if (mode === 'boss' || mode === 'boss_gameover') {
            const steps = bossRushResults.filter(Boolean);
            const defeated = steps.filter(s => !s.failed).length;
            const cleanCount = steps.filter(s => !s.failed && s.emoji === '🟩').length;
            const activeMs = getDuelActiveMs();
            const duelSec = Math.min(3600, Math.max(activeMs > 0 ? 1 : 0, Math.round(activeMs / 1000)));
            const runScore = bossRushLastScore || (defeated * 100 + cleanCount * 50 + (mode === 'boss' ? bossRushHearts * 50 : 0));
            return {
                score: cleanCount,
                defeated,
                runScore,
                heartsLeft: bossRushHearts,
                maxScore: BOSS_FLOORS.length,
                steps,
                ids: steps.map(s => s.id).filter(Boolean),
                duelSec
            };
        }
        if (mode === 'duel') {
            const steps = duelStepResults.filter(Boolean);
            const cleanCount = steps.filter(s => s.emoji === '🟩').length;
            const total = (duelData && duelData.steps && duelData.steps.length) || steps.length || 5;
            const sec = getDuelActiveSec();
            const ids = (duelData && duelData.ids) ? duelData.ids.slice() : steps.map(s => s.id).filter(Boolean);
            const challengerClean = duelData ? duelData.clean : 0;
            const challengerSec = duelData ? duelData.sec : 0;
            const challengerBy = duelData ? duelData.by : '';
            const verdict = computeDuelVerdict(cleanCount, sec, challengerClean, challengerSec, challengerBy, total);
            return {
                score: cleanCount,
                maxScore: total,
                sec,
                timeText: formatDuration(sec),
                grid: steps.map(s => s.emoji).join(''),
                steps,
                ids,
                challengerClean,
                challengerSec,
                challengerBy,
                verdict
            };
        }
        if (mode === 'replay') {
            const steps = mistakeReplayResults.filter(Boolean);
            const cleanCount = steps.filter(s => s.emoji === '🟩').length;
            return {
                score: cleanCount,
                maxScore: mistakeReplayQueue.length || steps.length || 1,
                grid: steps.map(s => s.emoji).join(''),
                steps
            };
        }
        if (mode === 'topic') {
            const slug = topicDrillActive ? topicDrillSlug : topicDrillLastSlug;
            const meta = getTopicMeta(slug);
            const steps = topicDrillResults.filter(Boolean);
            const cleanCount = steps.filter(s => s.emoji === '🟩').length;
            const totalInTopic = topicDrillQueue.length || (topicBuckets[slug] || []).length || 1;
            const activeMs = getDuelActiveMs();
            const sec = Math.min(3600, Math.max(activeMs > 0 ? 1 : 0, Math.round(activeMs / 1000)));
            return {
                slug,
                topicLabel: meta.label,
                topicShortLabel: meta.shortLabel,
                dossierCategory: meta.dossierCategory,
                score: cleanCount,
                attempted: steps.length,
                maxScore: Math.max(steps.length, 1),
                totalInTopic,
                sec,
                timeText: formatDuration(sec),
                grid: steps.map(s => s.emoji).join(''),
                steps
            };
        }
        const totalItems = L.totalItems || levels.reduce((sum, fl) => sum + fl.pool.length, 0);
        const cleared = state.completed.length;
        const cleanScore = Math.min(levels.length, state.perfect || cleared);
        return { score: cleanScore, maxScore: levels.length, cleared, totalItems, steps: [] };
    }

    function renderRecapStats(tiles) {
        const grid = $('recap-stats-grid');
        if (!grid) return;
        grid.textContent = '';
        if (!Array.isArray(tiles) || tiles.length === 0) {
            grid.classList.add('hidden');
            return;
        }
        grid.classList.remove('hidden');
        tiles.forEach(({ value, label, isRecord }) => {
            const tile = document.createElement('div');
            tile.className = 'recap-stat-tile' + (isRecord ? ' is-record' : '');
            const valEl = document.createElement('span');
            valEl.className = 'recap-stat-value';
            valEl.textContent = value;
            const lblEl = document.createElement('span');
            lblEl.className = 'recap-stat-label';
            lblEl.textContent = label;
            tile.append(valEl, lblEl);
            grid.appendChild(tile);
        });
    }

    function collectMissedEntriesForRecap(mode, stats) {
        if (mode === 'campaign') {
            return sessionMistakes.slice();
        }
        const steps = (stats && Array.isArray(stats.steps)) ? stats.steps : [];
        const missed = [];
        const seen = new Set();
        steps.forEach((st) => {
            if (!st || (st.mistakes <= 0 && st.emoji === '🟩')) return;
            const resolvedItem = st.item || (st.id && typeof L.findItemById === 'function' ? (L.findItemById(st.id) || {}).item : null);
            if (!resolvedItem || seen.has(resolvedItem.id)) return;
            seen.add(resolvedItem.id);
            missed.push({ floorIdx: st.floorIdx, item: resolvedItem });
        });
        if (mode === 'topic') {
            runMissedSpells.forEach((m) => {
                if (!m || !m.item || seen.has(m.item.id)) return;
                seen.add(m.item.id);
                missed.push({ floorIdx: m.floorIdx, item: m.item });
            });
        }
        return missed;
    }

    function buildRecapStepRow(badgeText, sentence, explain) {
        const row = document.createElement('div');
        row.className = 'recap-step-row';
        const badge = document.createElement('span');
        badge.className = 'recap-step-badge';
        badge.style.flex = 'none';
        badge.textContent = badgeText;
        const body = document.createElement('div');
        body.style.cssText = 'display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;';
        const sent = document.createElement('strong');
        sent.className = 'recap-step-sentence';
        sent.textContent = sentence;
        const note = document.createElement('span');
        note.className = 'recap-step-note';
        note.style.cssText = 'color:#cbd5e1;font-size:12px;font-weight:500;';
        note.textContent = explain;
        body.append(sent, note);
        row.append(badge, body);
        return row;
    }

    function openRecapModal(mode) {
        if (!recapModal) return;
        activeRecapMode = mode;
        recapReturnFocus = document.activeElement;

        const kicker = $('recap-kicker');
        const heading = $('recap-heading');
        const summary = $('recap-summary');
        const dailyBadgeEl = $('recap-daily-badge');
        const sovereignBannerEl = $('recap-sovereign-banner');
        const verdictEl = $('recap-verdict');
        const listEl = $('recap-step-list');
        const retryBossBtn = $('btn-retry-boss-rush');
        const retryTopicBtn = $('btn-retry-topic-drill');
        const shareResultBtn = $('btn-share-result');
        const copyNotesBtn = $('btn-copy-study-notes');
        const copyBtn = $('btn-copy-daily');
        const copyDuelBtn = $('btn-copy-duel');
        const replayMistakesBtn = $('btn-replay-mistakes');
        const stats = getRecapStats(mode);

        recapModal.classList.toggle('is-gameover', mode === 'boss_gameover');
        if (dailyBadgeEl) {
            dailyBadgeEl.hidden = mode !== 'daily';
            if (mode === 'daily') dailyBadgeEl.textContent = `DAILY CRYPT · ${stats.seed}`;
        }
        if (sovereignBannerEl) {
            sovereignBannerEl.hidden = mode !== 'boss';
        }
        if (retryBossBtn) {
            retryBossBtn.classList.toggle('hidden', mode !== 'boss' && mode !== 'boss_gameover');
        }
        if (retryTopicBtn) {
            retryTopicBtn.classList.toggle('hidden', mode !== 'topic');
        }
        const supportsShareCard = mode === 'daily' || mode === 'boss' || mode === 'boss_gameover' || mode === 'campaign' || mode === 'topic';
        if (shareResultBtn) {
            shareResultBtn.classList.toggle('hidden', !supportsShareCard);
            shareResultBtn.textContent = '📤 Share Result Card';
            if (supportsShareCard) {
                shareResultBtn.dataset.shareMode = mode;
                shareResultBtn.dataset.lastShareCard = buildResultShareCard(mode);
            } else {
                shareResultBtn.removeAttribute('data-share-mode');
                shareResultBtn.removeAttribute('data-last-share-card');
            }
        }
        if (copyNotesBtn) {
            copyNotesBtn.classList.remove('hidden');
        }
        refreshStudyNotesButtons(mode);

        if (listEl) listEl.textContent = '';
        if (verdictEl) {
            verdictEl.className = 'recap-verdict hidden';
            verdictEl.textContent = '';
        }
        pendingDuelShareSpec = null;
        if (copyDuelBtn) {
            copyDuelBtn.classList.add('hidden');
            copyDuelBtn.removeAttribute('data-duel-url');
        }

        pendingMistakeReplayItems = collectMissedEntriesForRecap(mode, stats);
        if (replayMistakesBtn) {
            if (pendingMistakeReplayItems.length > 0) {
                replayMistakesBtn.classList.remove('hidden');
                replayMistakesBtn.textContent = `🔁 Replay Missed (${pendingMistakeReplayItems.length})`;
            } else {
                replayMistakesBtn.classList.add('hidden');
            }
        }

        const bestStreakTile = {
            value: `🔥 ${personalRecords.bestStreak || 0}`,
            label: justSetBestStreak ? 'Best Streak ★' : 'Best Streak',
            isRecord: justSetBestStreak
        };
        const fastestClearTile = {
            value: personalRecords.fastestClearSec > 0 ? formatDuration(personalRecords.fastestClearSec) : '--:--',
            label: justSetFastestClear ? 'Fastest Clear ★' : 'Fastest Clear',
            isRecord: justSetFastestClear
        };

        if (mode === 'daily') {
            if (kicker) kicker.textContent = 'Daily C1/C2 Gauntlet';
            if (heading) heading.textContent = '🎲 Daily Crypt Complete!';
            if (summary) summary.textContent = `${stats.score}/5 Clean · ${stats.grid} · Daily Best: ${personalRecords.dailyBestScore || stats.score}/5 · Streak: 🔥 ${personalRecords.dailyStreak || state.dailyStreak || 1}`;
            renderRecapStats([
                { value: `${stats.score}/5`, label: 'Clean Rooms' },
                { value: `${personalRecords.dailyBestScore || stats.score}/5`, label: 'Daily Best' },
                { value: `🔥 ${personalRecords.dailyStreak || state.dailyStreak || 1}`, label: 'Daily Streak' }
            ]);
            if (copyBtn) copyBtn.classList.add('hidden');
            if (copyDuelBtn && stats.ids.length >= 3 && stats.ids.length <= 5 && typeof L.encodeDuel === 'function') {
                pendingDuelShareSpec = { ids: stats.ids, clean: stats.score, sec: stats.duelSec, by: state.playerName || '' };
                pendingDuelShareLabel = '⚔️ Challenge a Friend on These 5 Runes';
                const tok = L.encodeDuel(pendingDuelShareSpec);
                if (tok) copyDuelBtn.dataset.duelUrl = buildDuelShareUrl(tok);
                copyDuelBtn.textContent = pendingDuelShareLabel;
                copyDuelBtn.classList.remove('hidden');
            }
            stats.steps.forEach((st) => {
                if (listEl) listEl.appendChild(buildRecapStepRow(`${st.emoji} ${st.cefr} · F${st.floorIdx + 1}`, st.sentence, st.explain));
            });
        } else if (mode === 'boss') {
            if (kicker) kicker.textContent = '5-Guardian Gauntlet · Victory';
            if (heading) heading.textContent = '🏆 5-Boss Rush Complete!';
            if (summary) summary.textContent = `All 5 Act Bosses defeated · ${stats.score}/5 Clean · ${formatHeartsDisplay(stats.heartsLeft)} · Score: ${stats.runScore} pts`;
            renderRecapStats([
                { value: `${stats.runScore} pts`, label: 'Boss Rush Score', isRecord: stats.runScore >= (personalRecords.bossRushBestScore || 0) },
                { value: `${formatHeartsDisplay(stats.heartsLeft)}`, label: 'Hearts Left' },
                { value: `${personalRecords.bossRushBestScore || stats.runScore} pts`, label: 'Best Score' }
            ]);
            if (copyBtn) copyBtn.classList.add('hidden');
            if (copyDuelBtn && stats.ids.length >= 3 && stats.ids.length <= 5 && typeof L.encodeDuel === 'function') {
                pendingDuelShareSpec = { ids: stats.ids, clean: stats.score, sec: stats.duelSec, by: state.playerName || '' };
                pendingDuelShareLabel = '⚔️ Challenge a Friend on These 5 Runes';
                const tok = L.encodeDuel(pendingDuelShareSpec);
                if (tok) copyDuelBtn.dataset.duelUrl = buildDuelShareUrl(tok);
                copyDuelBtn.textContent = pendingDuelShareLabel;
                copyDuelBtn.classList.remove('hidden');
            }
            stats.steps.forEach((st) => {
                if (listEl) listEl.appendChild(buildRecapStepRow(`${st.emoji} Boss F${st.floorIdx + 1} (${st.cefr})`, st.sentence, st.explain));
            });
        } else if (mode === 'boss_gameover') {
            if (kicker) kicker.textContent = 'Boss Rush · Game Over';
            if (heading) heading.textContent = `💔 Out of Hearts (Boss ${Math.min(BOSS_FLOORS.length, stats.defeated + 1)}/5)`;
            if (summary) summary.textContent = `Defeated ${stats.defeated}/${BOSS_FLOORS.length} Guardians · Score: ${stats.runScore} pts · Best: ${personalRecords.bossRushBestScore || stats.runScore} pts`;
            renderRecapStats([
                { value: `${stats.defeated}/${BOSS_FLOORS.length}`, label: 'Bosses Cleared' },
                { value: `${stats.runScore} pts`, label: 'Run Score' },
                { value: `${personalRecords.bossRushBestScore || stats.runScore} pts`, label: 'Best Score' }
            ]);
            if (copyBtn) copyBtn.classList.add('hidden');
            stats.steps.forEach((st) => {
                const tag = st.failed ? `💀 Fallen at F${st.floorIdx + 1} (${st.cefr})` : `${st.emoji} Boss F${st.floorIdx + 1} (${st.cefr})`;
                if (listEl) listEl.appendChild(buildRecapStepRow(tag, st.sentence, st.explain));
            });
        } else if (mode === 'duel') {
            if (kicker) kicker.textContent = 'Head-to-Head Rune Duel';
            if (heading) heading.textContent = `⚔️ ${stats.maxScore}-Rune Duel Complete!`;
            if (summary) summary.textContent = `${stats.score}/${stats.maxScore} Clean · ${stats.timeText} · ${stats.grid}`;
            renderRecapStats([
                { value: `${stats.score}/${stats.maxScore}`, label: 'Clean Runes' },
                { value: stats.timeText, label: 'Run Time' },
                fastestClearTile
            ]);
            if (copyBtn) copyBtn.classList.add('hidden');
            if (verdictEl) {
                verdictEl.classList.remove('hidden');
                if (stats.verdict) {
                    verdictEl.classList.add(stats.verdict.outcome);
                    verdictEl.textContent = stats.verdict.text;
                } else {
                    verdictEl.classList.add('benchmark');
                    verdictEl.textContent = `⚔️ Benchmark set: ${stats.score}/${stats.maxScore} Clean in ${stats.timeText}. Copy your link below to challenge someone!`;
                }
            }
            if (copyDuelBtn && stats.ids.length >= 3 && stats.ids.length <= 5 && typeof L.encodeDuel === 'function') {
                pendingDuelShareSpec = { ids: stats.ids, clean: stats.score, sec: stats.sec, by: state.playerName || '' };
                pendingDuelShareLabel = '⚔️ Copy Counter-Duel Link';
                const tok = L.encodeDuel(pendingDuelShareSpec);
                if (tok) copyDuelBtn.dataset.duelUrl = buildDuelShareUrl(tok);
                copyDuelBtn.textContent = pendingDuelShareLabel;
                copyDuelBtn.classList.remove('hidden');
            }
            stats.steps.forEach((st) => {
                if (listEl) listEl.appendChild(buildRecapStepRow(`${st.emoji} ${st.cefr} · F${st.floorIdx + 1}`, st.sentence, st.explain));
            });
        } else if (mode === 'replay') {
            if (kicker) kicker.textContent = 'Targeted Mistake Replay';
            if (heading) heading.textContent = '🔁 Mistake Replay Complete!';
            if (summary) summary.textContent = `${stats.score}/${stats.maxScore} mastered cleanly · ${stats.grid}`;
            renderRecapStats([
                { value: `${stats.score}/${stats.maxScore}`, label: 'Clean Mastery' },
                bestStreakTile,
                fastestClearTile
            ]);
            if (copyBtn) copyBtn.classList.add('hidden');
            stats.steps.forEach((st) => {
                if (listEl) listEl.appendChild(buildRecapStepRow(`${st.emoji} ${st.cefr} · F${st.floorIdx + 1}`, st.sentence, st.explain));
            });
        } else if (mode === 'topic') {
            if (kicker) kicker.textContent = 'Grammar Pattern Focus Drill';
            if (heading) heading.textContent = `🎯 ${stats.topicLabel} Drill`;
            if (summary) summary.textContent = `${stats.score}/${stats.attempted} Clean (${stats.attempted}/${stats.totalInTopic} spells completed) · Time: ${stats.timeText}`;
            renderRecapStats([
                { value: `${stats.score}/${stats.attempted}`, label: 'Clean Spells' },
                { value: `${stats.attempted}/${stats.totalInTopic}`, label: 'Topic Progress' },
                bestStreakTile
            ]);
            if (copyBtn) copyBtn.classList.add('hidden');
            if (stats.steps.length > 0) {
                stats.steps.forEach((st) => {
                    if (listEl) listEl.appendChild(buildRecapStepRow(`${st.emoji} ${st.cefr} · F${st.floorIdx + 1}`, st.sentence, st.explain));
                });
            } else if (runMissedSpells.length > 0) {
                runMissedSpells.forEach((m) => {
                    if (listEl) listEl.appendChild(buildRecapStepRow(`🟥 ${m.cefr} · F${m.floorNum}`, m.model, m.explain));
                });
            }
        } else {
            if (kicker) kicker.textContent = 'Campaign Complete';
            if (heading) heading.textContent = '👑 Crypt Floor 25 Conquered!';
            if (summary) summary.textContent = `Floors cleared: ${stats.cleared}/${levels.length} · Challenges solved: ${(state.solvedIds || []).length}/${stats.totalItems} · Flawless clears: ${state.perfect}`;
            renderRecapStats([
                { value: `${stats.cleared}/${levels.length}`, label: 'Floors Cleared' },
                bestStreakTile,
                fastestClearTile
            ]);
            if (copyBtn) copyBtn.classList.add('hidden');
            if (item && listEl) {
                listEl.appendChild(buildRecapStepRow(`👑 Final Floor 25 (${levels[lastLevel].cefr})`, L.formatSentence(item.answers[0]), item.explain));
            }
        }
        justSetBestStreak = false;
        justSetFastestClear = false;

        recapModal.classList.add('open');
        const firstFocus = (shareResultBtn && !shareResultBtn.classList.contains('hidden'))
            ? shareResultBtn
            : ((replayMistakesBtn && !replayMistakesBtn.classList.contains('hidden'))
                ? replayMistakesBtn
                : ((copyBtn && !copyBtn.classList.contains('hidden'))
                    ? copyBtn
                    : ((copyDuelBtn && !copyDuelBtn.classList.contains('hidden'))
                        ? copyDuelBtn
                        : ($('btn-open-diagnostic') || $('btn-close-recap')))));
        if (firstFocus) firstFocus.focus();
    }

    function closeRecapModal(restoreFocusAndMode = true) {
        if (!recapModal) return;
        const closedMode = activeRecapMode;
        recapModal.classList.remove('open', 'is-gameover');
        activeRecapMode = null;

        if (restoreFocusAndMode) {
            if (closedMode === 'daily' || closedMode === 'boss' || closedMode === 'boss_gameover' || closedMode === 'duel' || closedMode === 'replay' || (closedMode === 'topic' && topicDrillCompleted)) {
                exitSpecialModeAndRestoreCampaign();
            } else if (closedMode === 'topic' && topicDrillActive) {
                resumeDuelTimer();
            }
            if (recapReturnFocus && document.contains(recapReturnFocus)) {
                try { recapReturnFocus.focus(); } catch (_) {}
            }
        }
    }

    function copyDuelChallengeLink() {
        if (!pendingDuelShareSpec || typeof L.encodeDuel !== 'function') return;
        const spec = { ...pendingDuelShareSpec, by: state.playerName || pendingDuelShareSpec.by || '' };
        const token = L.encodeDuel(spec);
        if (!token) return;
        const url = buildDuelShareUrl(token);
        const copyDuelBtn = $('btn-copy-duel');
        const restoreLabel = pendingDuelShareLabel || '⚔️ Copy Counter-Duel Link';
        if (copyDuelBtn) copyDuelBtn.dataset.duelUrl = url;
        const markCopied = () => {
            if (copyDuelBtn) {
                copyDuelBtn.textContent = '✓ Duel Link Copied!';
                setTimeout(() => {
                    if (copyDuelBtn) copyDuelBtn.textContent = restoreLabel;
                }, 2200);
            }
            trackCryptEvent('crypt_duel_shared', { tool: activeRecapMode || 'duel', clean: spec.clean, sec: spec.sec });
            sfx('loot');
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(url).then(markCopied).catch(() => fallbackCopyText(url, markCopied));
        } else {
            fallbackCopyText(url, markCopied);
        }
    }

    function buildResultShareCard(mode) {
        const targetMode = mode || activeRecapMode || 'campaign';
        const stats = getRecapStats(targetMode);
        if (targetMode === 'daily') {
            const seed = stats.seed || (typeof L.getTodaySeed === 'function' ? L.getTodaySeed() : '');
            const streakVal = Math.max(1, personalRecords.dailyStreak || state.dailyStreak || 1);
            const grid = stats.grid || '🟩🟩🟩🟩🟩';
            const timePart = stats.duelSec > 0 ? ` | Time: ${formatDuration(stats.duelSec)}` : '';
            return stripEmDashes([
                `Grammar Crypt: Daily Crypt (${seed})`,
                `Score: ${stats.score}/5 Clean${timePart} | Streak: ${streakVal}`,
                grid,
                DAILY_SHARE_URL
            ].join('\n'));
        }
        if (targetMode === 'boss' || targetMode === 'boss_gameover') {
            const defeated = typeof stats.defeated === 'number' ? stats.defeated : BOSS_FLOORS.length;
            const heartsIcons = formatHeartsDisplay(stats.heartsLeft);
            const gridSlots = [];
            for (let i = 0; i < BOSS_FLOORS.length; i++) {
                const st = stats.steps && stats.steps[i];
                gridSlots.push(st ? (st.emoji || '🟩') : '⬜');
            }
            const headline = targetMode === 'boss'
                ? 'Grammar Crypt: Boss Rush Cleared (Crypt Sovereign)'
                : 'Grammar Crypt: Boss Rush Run';
            return stripEmDashes([
                headline,
                `Bosses: ${defeated}/${BOSS_FLOORS.length} | Clean: ${stats.score}/${BOSS_FLOORS.length} | Hearts: ${heartsIcons} | Score: ${stats.runScore} pts`,
                gridSlots.join(''),
                BOSS_RUSH_SHARE_URL
            ].join('\n'));
        }
        if (targetMode === 'topic') {
            const steps = stats.steps || [];
            const greenCount = steps.filter(s => s.emoji === '🟩').length;
            const yellowCount = steps.filter(s => s.emoji === '🟨').length;
            const redCount = steps.filter(s => s.emoji === '🟥').length;
            const gridLine = steps.length <= 15
                ? (stats.grid || '🟩')
                : `🟩x${greenCount} 🟨x${yellowCount} 🟥x${redCount}`;
            const timePart = stats.sec > 0 ? ` | Time: ${stats.timeText}` : '';
            return stripEmDashes([
                `Grammar Crypt: ${stats.topicLabel} Drill`,
                `Solved: ${stats.attempted}/${stats.totalInTopic} | Clean: ${stats.score}/${Math.max(stats.attempted, 1)}${timePart}`,
                gridLine,
                buildTopicShareUrl(stats.slug)
            ].join('\n'));
        }
        const completedSet = new Set(state.completed || []);
        const actSquares = [0, 1, 2, 3, 4].map((actIdx) => {
            let done = 0;
            for (let f = actIdx * 5; f < actIdx * 5 + 5; f++) {
                if (completedSet.has(f)) done++;
            }
            return done >= 5 ? '🟩' : (done > 0 ? '🟨' : '⬜');
        }).join('');
        return stripEmDashes([
            'Grammar Crypt: 25-Floor Campaign Complete',
            `Floors: ${stats.cleared}/${levels.length} | Flawless: ${state.perfect || 0} | Best Streak: ${personalRecords.bestStreak || state.streak || 0}`,
            `Acts I-V: ${actSquares}`,
            CAMPAIGN_SHARE_URL
        ].join('\n'));
    }

    function shareResultCard(mode, triggerBtn) {
        const targetMode = mode || activeRecapMode || 'campaign';
        const shareText = buildResultShareCard(targetMode);
        const btn = triggerBtn || $('btn-share-result');
        if (btn) btn.dataset.lastShareCard = shareText;
        const markCopied = () => {
            showToast('Copied result!');
            announceSR('Copied result card to clipboard.');
            if (btn) {
                btn.textContent = '✓ Copied result!';
                setTimeout(() => {
                    if (btn) btn.textContent = '📤 Share Result Card';
                }, 2200);
            }
            trackCryptEvent('crypt_result_card_shared', { tool: targetMode });
            sfx('loot');
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(shareText).then(markCopied).catch(() => fallbackCopyText(shareText, markCopied));
        } else {
            fallbackCopyText(shareText, markCopied);
        }
        return shareText;
    }

    function copyDailyResult() {
        return shareResultCard('daily', $('btn-share-result') || $('btn-copy-daily'));
    }

    function fallbackCopyText(text, onDone) {
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            try { ta.focus({ preventScroll: true }); } catch (_) { ta.focus(); }
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            if (onDone) onDone();
        } catch (_) {}
    }

    function openDiagnosticFromRecap() {
        const mode = activeRecapMode || 'campaign';
        const stats = getRecapStats(mode);
        closeRecapModal(false);

        const lastTopicMeta = getTopicMeta(topicDrillActive ? topicDrillSlug : topicDrillLastSlug);
        if (mode === 'daily' || mode === 'boss' || mode === 'boss_gameover' || mode === 'duel' || mode === 'replay' || mode === 'topic') {
            exitSpecialModeAndRestoreCampaign();
            stopBossVoice();
        }

        if (location.protocol.startsWith('http') && typeof window.showDiagnosticGate === 'function') {
            window.showDiagnosticGate({
                gameName: mode === 'daily'
                    ? 'Grammar Crypt (Daily Crypt)'
                    : ((mode === 'boss' || mode === 'boss_gameover')
                        ? 'Grammar Crypt (Boss Rush)'
                        : (mode === 'duel'
                            ? 'Grammar Crypt (5-Rune Duel)'
                            : (mode === 'replay'
                                ? 'Grammar Crypt (Mistake Replay)'
                                : (mode === 'topic' ? `Grammar Crypt (${lastTopicMeta.label} Drill)` : 'Grammar Crypt')))),
                score: stats.score,
                maxScore: stats.maxScore,
                category: mode === 'topic' ? lastTopicMeta.dossierCategory : 'inversion',
                weakArea: mode === 'topic' ? lastTopicMeta.label : 'C1/C2 Inverted Syntax & Question Word Order',
                examImpact: 'In Cambridge C1/C2 Use of English and IELTS Writing Task 2, word-order and inversion slips cost marks in the top grammatical bands.',
                onReplay: () => {
                    if (mode === 'daily') startDailySeed(false);
                    else if (mode === 'boss' || mode === 'boss_gameover') startBossRush(false);
                    else if (mode === 'duel' && duelLastSpec) startDuel(duelLastSpec, false);
                    else if (mode === 'topic') startTopicDrill(lastTopicMeta.slug, false);
                    else jumpToFloor(0);
                }
            });
        } else {
            window.location.href = 'index.html?offer=free_diagnostic_15#cal-booking-box';
        }
    }

    /* ---------------- NAVIGATION ---------------- */

    function resetBoard() {
        if (locked) return;
        initLevel(true);
    }

    function nextLevel() {
        if (!locked) return;
        clearTransientTimers();
        if (pendingRecapMode) {
            openRecapModal(pendingRecapMode);
            return;
        }
        if (dailySeedActive && dailyGauntletData) {
            if (dailySeedStep < dailyGauntletData.steps.length - 1) {
                dailySeedStep++;
                const nextStep = dailyGauntletData.steps[dailySeedStep];
                state.level = nextStep.floorIdx;
                item = nextStep.item;
                saveState();
                initLevel(true);
                return;
            }
            openRecapModal('daily');
            return;
        }
        if (duelActive && duelData) {
            if (duelStep < duelData.steps.length - 1) {
                duelStep++;
                const nextStep = duelData.steps[duelStep];
                state.level = nextStep.floorIdx;
                item = nextStep.item;
                saveState();
                initLevel(true);
                return;
            }
            openRecapModal('duel');
            return;
        }
        if (mistakeReplayActive && mistakeReplayQueue.length > 0) {
            if (mistakeReplayStep < mistakeReplayQueue.length - 1) {
                mistakeReplayStep++;
                const nextStep = mistakeReplayQueue[mistakeReplayStep];
                state.level = nextStep.floorIdx;
                item = nextStep.item;
                saveState();
                initLevel(true);
                return;
            }
            openRecapModal('replay');
            return;
        }
        if (topicDrillActive && topicDrillQueue.length > 0) {
            if (topicDrillStep < topicDrillQueue.length - 1) {
                topicDrillStep++;
                const nextStep = topicDrillQueue[topicDrillStep];
                state.level = nextStep.floorIdx;
                item = nextStep.item;
                saveState();
                initLevel(true);
                return;
            }
            openRecapModal('topic');
            return;
        }
        if (bossRushActive) {
            if (bossRushStep < BOSS_FLOORS.length - 1) {
                bossRushStep++;
                state.level = BOSS_FLOORS[bossRushStep];
                item = null;
                saveState();
                initLevel();
                return;
            }
            openRecapModal('boss');
            return;
        }
        initLevel();
    }

    /* ---------------- GOLD SHIELD PURCHASE ---------------- */

    function buyStreakShield() {
        const shields = state.streakShields || 0;
        if (shields >= 3) {
            setStatus('Streak Shields are already at the maximum (3/3).', '');
            return;
        }
        if (state.gold < 50) {
            setStatus('You need 50 🪙 to forge a Streak Shield.', 'error');
            return;
        }
        state.gold -= 50;
        state.streakShields = shields + 1;
        saveState();
        refreshHud();
        sfx('loot');
        setStatus(`🛡️ Streak Shield forged! (${state.streakShields}/3 active)`, 'success');
    }

    /* ---------------- URL DEEP-LINK ROUTER ---------------- */

    function applyUrlRoute() {
        const params = new URLSearchParams(location.search);
        if (params.get('success') === 'true') {
            state.leadSent = true;
            saveState();
            history.replaceState(null, '', location.pathname);
        }

        if (params.has('duel')) {
            const duelSpec = typeof L.decodeDuel === 'function' ? L.decodeDuel(params.get('duel')) : null;
            if (duelSpec && startDuel(duelSpec, true)) {
                trackCryptEvent('crypt_entry', { entry: 'duel', tier: 'c1', tool: 'duel_link' });
                return true;
            }
            deferredBootStatus = {
                text: 'That duel link could not be read; loaded your current floor instead.',
                kind: 'error'
            };
        }

        const mode = (params.get('mode') || '').toLowerCase();
        const dailyParam = (params.get('daily') || '').toLowerCase();
        const bossRushParam = (params.get('bossrush') || '').toLowerCase();
        if (mode === 'daily' || dailyParam === '1' || dailyParam === 'true') {
            startDailySeed(true);
            trackCryptEvent('crypt_entry', { entry: 'daily', tier: 'c1', tool: 'daily_seed' });
            return true;
        }
        if (mode === 'boss' || mode === 'bossrush' || bossRushParam === '1' || bossRushParam === 'true') {
            startBossRush(true);
            trackCryptEvent('crypt_entry', { entry: 'boss', tier: 'c1', tool: 'boss_rush' });
            return true;
        }
        if (params.has('topic')) {
            const rawTopic = params.get('topic') || '';
            const resolvedTopic = resolveTopicSlug(rawTopic);
            if (resolvedTopic && resolvedTopic !== 'all' && startTopicDrill(resolvedTopic, true)) {
                trackCryptEvent('crypt_entry', { entry: `topic_${resolvedTopic}`, tier: tierForFloor(state.level), tool: 'topic_drill' });
                return true;
            }
            if (!resolvedTopic && rawTopic.trim()) {
                deferredBootStatus = {
                    text: `Unknown grammar topic "${rawTopic.trim().slice(0, 24)}"; loaded your current floor instead.`,
                    kind: 'error'
                };
            }
        }

        if (params.get('forge') === '1') {
            deferredForgeOpen = true;
        }

        let targetFloor = null;
        let entryLabel = 'direct';
        if (params.has('floor')) {
            const f = parseInt(params.get('floor'), 10);
            if (!Number.isNaN(f) && f >= 1 && f <= levels.length) {
                targetFloor = f - 1;
                entryLabel = `floor_${f}`;
            }
        } else if (params.has('act')) {
            const a = parseInt(params.get('act'), 10);
            if (Object.prototype.hasOwnProperty.call(ACT_START_FLOORS, a)) {
                targetFloor = ACT_START_FLOORS[a];
                entryLabel = `act_${a}`;
            }
        } else if (params.has('tier')) {
            const t = (params.get('tier') || '').toLowerCase();
            if (Object.prototype.hasOwnProperty.call(TIER_START_FLOORS, t)) {
                targetFloor = TIER_START_FLOORS[t];
                entryLabel = `tier_${t}`;
            }
        }

        if (targetFloor !== null) {
            state.level = targetFloor;
            saveState();
        }
        trackCryptEvent('crypt_entry', {
            entry: entryLabel,
            tier: tierForFloor(state.level),
            tool: `floor_${state.level + 1}`
        });
        return false;
    }

    /* ---------------- ?selftest=1 (2D) ---------------- */

    function runSelfTest() {
        const out = document.createElement('pre');
        out.id = 'selftest';
        const res = L.dataTests();
        let pass = res.pass;
        const lines = ['GRAMMAR CRYPT 2D SELFTEST'].concat(res.lines);
        const saved = JSON.stringify(state);
        const savedCampaign = campaignLevel;
        const lsSnapshotBeforeSelfTest = (() => { try { return localStorage.getItem(L.store.KEY); } catch (_) { return null; } })();
        const lsBestBeforeSelfTest = (() => { try { return localStorage.getItem(CRYPT_BEST_KEY); } catch (_) { return null; } })();
        const lsLegacyBeforeSelfTest = (() => { try { return localStorage.getItem(RECORDS_KEY); } catch (_) { return null; } })();
        const lsRelicsBeforeSelfTest = (() => { try { return localStorage.getItem(ACTIVE_RELICS_KEY); } catch (_) { return null; } })();
        let testedItems = 0;

        inSelfTest = true;
        activeRelicState = { unlocked: [], equipped: [] };
        clearTransientTimers();

        try {
            levels.forEach((fl, f) => {
                fl.pool.forEach((poolItem) => {
                    testedItems++;
                    state.level = f;
                    item = poolItem;
                    initLevel(true);

                    if (zones().length !== poolItem.tokens.length) {
                        pass = false;
                        lines.push(`FAIL ${poolItem.id} (floor ${f + 1}): ${zones().length} zones for ${poolItem.tokens.length} tokens`);
                    }

                    const expectedAct = String(Math.min(5, Math.max(1, Math.floor(f / 5) + 1)));
                    if (document.body.dataset.act !== expectedAct) {
                        pass = false;
                        lines.push(`FAIL ${poolItem.id} (floor ${f + 1}): body data-act expected ${expectedAct}, got ${document.body.dataset.act}`);
                    }
                    if (bosses[f]) {
                        const sealPips = document.querySelectorAll('#boss-seal-pips .boss-seal-pip');
                        if (sealPips.length !== poolItem.tokens.length) {
                            pass = false;
                            lines.push(`FAIL ${poolItem.id} (boss floor ${f + 1}): expected ${poolItem.tokens.length} boss seal pips, got ${sealPips.length}`);
                        }
                    }

                    const target = poolItem.answers[poolItem.answers.length - 1];
                    const blocks = Array.from(bank.querySelectorAll('.block'));
                    zones().forEach((z, i) => {
                        const b = blocks.find(x => x.dataset.text === target[i] && !x.closest('.drop-zone'));
                        if (b) z.appendChild(b);
                    });
                    validateBoard();
                    if (!locked) {
                        pass = false;
                        lines.push(`FAIL ${poolItem.id} (floor ${f + 1}): alt answer not accepted by the 2D board`);
                    }
                    if (bosses[f]) {
                        const shatteredPips = document.querySelectorAll('#boss-seal-pips .boss-seal-pip.is-shattered');
                        if (shatteredPips.length !== poolItem.tokens.length || ($('boss-hp-pct') && $('boss-hp-pct').textContent !== '0%')) {
                            pass = false;
                            lines.push(`FAIL ${poolItem.id} (boss floor ${f + 1}): boss seals did not shatter cleanly on solve`);
                        }
                    }
                    if (typeof L.autopsy === 'function') {
                        const au = L.autopsy(f, poolItem, target);
                        if (!au || !au.modelSentence || !au.posChain) {
                            pass = false;
                            lines.push(`FAIL ${poolItem.id}: autopsy() incomplete`);
                        }
                    }
                });
            });

            // Verify dynamic 1-0 keycaps on a >10 rune sentence, Undo, and non-spoiler useHint
            const longFloorIdx = levels.findIndex(fl => fl.pool.some(p => (p.tokens.length + p.decoys.length) > 10));
            if (longFloorIdx >= 0) {
                const longItem = levels[longFloorIdx].pool.find(p => (p.tokens.length + p.decoys.length) > 10);
                state.level = longFloorIdx;
                item = longItem;
                initLevel(true);
                const keyedBefore = bank.querySelectorAll('.block[data-key]').length;
                if (keyedBefore !== 10) {
                    pass = false;
                    lines.push(`FAIL dynamic keycaps: expected 10 keyed bank runes on ${longItem.id}, got ${keyedBefore}`);
                }
                const firstBankBlock = bank.querySelector('.block');
                if (firstBankBlock) activateBlock(firstBankBlock);
                const keyedAfterPlace = bank.querySelectorAll('.block[data-key]').length;
                if (keyedAfterPlace !== Math.min(10, bank.querySelectorAll('.block').length)) {
                    pass = false;
                    lines.push(`FAIL dynamic keycaps after move: got ${keyedAfterPlace}`);
                }
                if (!undoLastRune()) {
                    pass = false;
                    lines.push('FAIL undoLastRune() did not return placed rune to bank');
                }
            }

            state.level = 1;
            item = levels[1].pool[0];
            initLevel(true);
            useHint();
            if (tipEl && item.explain && tipEl.textContent.includes(item.explain)) {
                pass = false;
                lines.push('FAIL useHint() leaked item.explain pre-solve');
            }

            // Verify Enter on last rune does NOT skip win state / Autopsy Card
            state.level = 0;
            item = levels[0].pool[0];
            initLevel(true);
            const ans0 = item.answers[0];
            for (let i = 0; i < ans0.length - 1; i++) {
                const b = Array.from(bank.querySelectorAll('.block')).find(x => x.dataset.text === ans0[i]);
                if (b) zones()[i].appendChild(b);
            }
            refreshZones();
            const lastB = Array.from(bank.querySelectorAll('.block')).find(x => x.dataset.text === ans0[ans0.length - 1]);
            if (lastB) {
                const titleBeforeEnter = $('quest-title') ? $('quest-title').textContent : '';
                lastB.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
                if (!locked || ($('quest-title') && $('quest-title').textContent !== titleBeforeEnter)) {
                    pass = false;
                    lines.push('FAIL Enter key on last rune skipped solved state');
                }
            }

            lines.push(`(2D) validated all ${testedItems}/${L.totalItems || testedItems} items across 25 floors + dynamic keys + undo + Enter lock`);

            // Verify Zero-Backend ?duel= Mode: startDuel, timer pause on solveLevel(), recap stats/verdict, campaignLevel restoration, localStorage isolation
            const lsBeforeDuel = (() => { try { return localStorage.getItem(L.store.KEY); } catch (_) { return null; } })();
            state.level = 3;
            campaignLevel = null;
            const duelToken = L.encodeDuel({ ids: ['f11a', 'f14b', 'f17f', 'f21g', 'f25a'], clean: 4, sec: 45, by: 'Challenger' });
            const duelSpec = L.decodeDuel(duelToken);
            if (!duelSpec || !startDuel(duelSpec, true)) {
                pass = false;
                lines.push('FAIL duel self-test: startDuel(duelSpec, true) did not activate');
            } else {
                if (!duelActive || campaignLevel !== 3 || state.level !== duelSpec.steps[0].floorIdx || duelTurnStartedAt === null) {
                    pass = false;
                    lines.push('FAIL duel self-test: initial state/campaignLevel/timer check failed');
                }
                const bannerText = $('duel-target-banner') ? $('duel-target-banner').textContent : '';
                if (!bannerText.includes('Challenger') || !bannerText.includes('4/5') || !bannerText.includes('0:45')) {
                    pass = false;
                    lines.push('FAIL duel self-test: target banner missing challenger info: ' + bannerText);
                }

                for (let si = 0; si < duelSpec.steps.length; si++) {
                    const stepItem = duelSpec.steps[si].item;
                    if (si === 0) duelTurnStartedAt = Date.now() - 5000;
                    else duelTurnStartedAt = Date.now() - 2000;
                    const targetAns = stepItem.answers[0];
                    const stepBlocks = Array.from(bank.querySelectorAll('.block'));
                    zones().forEach((z, zi) => {
                        const b = stepBlocks.find(x => x.dataset.text === targetAns[zi] && !x.closest('.drop-zone'));
                        if (b) z.appendChild(b);
                    });
                    validateBoard();
                    if (!locked || duelTurnStartedAt !== null) {
                        pass = false;
                        lines.push(`FAIL duel self-test: step ${si + 1} did not pause timer immediately on solveLevel()`);
                    }
                    if (si === 0) {
                        const pausedElapsed = duelElapsedMs;
                        if (pausedElapsed < 4800 || getDuelActiveMs() !== pausedElapsed) {
                            pass = false;
                            lines.push('FAIL duel self-test: solve timer did not accumulate or stay paused during autopsy');
                        }
                    }
                    if (si < duelSpec.steps.length - 1) {
                        nextLevel();
                        if (locked || duelStep !== si + 1 || duelTurnStartedAt === null) {
                            pass = false;
                            lines.push(`FAIL duel self-test: nextLevel() did not advance/resume timer for step ${si + 2}`);
                        }
                    }
                }

                if (pendingRecapMode !== 'duel' || nextBtn.textContent !== 'Finish Duel ⚔️') {
                    pass = false;
                    lines.push('FAIL duel self-test: final step pendingRecapMode or button label wrong: ' + nextBtn.textContent);
                }
                nextLevel(); // opens recap modal in 'duel' mode
                const dStats = getRecapStats('duel');
                const verdictText = $('recap-verdict') ? $('recap-verdict').textContent : '';
                const copyDuelBtnEl = $('btn-copy-duel');
                const counterTok = copyDuelBtnEl && copyDuelBtnEl.dataset.duelUrl
                    ? (new URL(copyDuelBtnEl.dataset.duelUrl)).searchParams.get('duel')
                    : '';
                const counterDec = counterTok ? L.decodeDuel(counterTok) : null;
                if (!recapModal.classList.contains('open') || dStats.score !== 5 || dStats.maxScore !== 5 ||
                    !dStats.verdict || dStats.verdict.outcome !== 'victory' ||
                    !verdictText.includes('Victory') || !copyDuelBtnEl || copyDuelBtnEl.classList.contains('hidden') ||
                    !counterDec || counterDec.clean !== 5 || counterDec.ids.join(',') !== duelSpec.ids.join(',')) {
                    pass = false;
                    lines.push('FAIL duel self-test: duel recap modal stats/verdict/counter-link check failed');
                }
                const vTie = computeDuelVerdict(4, 45, 4, 45, 'Challenger', 5);
                const vLossClean = computeDuelVerdict(3, 20, 4, 45, 'Challenger', 5);
                const vLossSec = computeDuelVerdict(4, 55, 4, 45, 'Challenger', 5);
                const vWinSec = computeDuelVerdict(4, 30, 4, 45, 'Challenger', 5);
                if (!vTie || vTie.outcome !== 'tie' || !vLossClean || vLossClean.outcome !== 'defeat' ||
                    !vLossSec || vLossSec.outcome !== 'defeat' || !vWinSec || vWinSec.outcome !== 'victory') {
                    pass = false;
                    lines.push('FAIL duel self-test: computeDuelVerdict tie-break cases failed');
                }

                closeRecapModal(true);
                if (duelActive || campaignLevel !== null || state.level !== 3 || duelTimerInterval !== null || duelTurnStartedAt !== null) {
                    pass = false;
                    lines.push('FAIL duel self-test: closeRecapModal(true) did not restore campaignLevel or clear timer');
                }
            }
            const lsAfterDuel = (() => { try { return localStorage.getItem(L.store.KEY); } catch (_) { return null; } })();
            if (lsBeforeDuel !== lsAfterDuel) {
                pass = false;
                lines.push('FAIL duel self-test: touched real localStorage during inSelfTest');
            }
            lines.push('(2D-duel) validated startDuel, guilt-free timer pause, duel recap verdict/counter-link, campaignLevel restoration & localStorage isolation');

            // Verify Wave 10: Daily Crypt 5-Room deterministic run, Boss Rush 3-Hearts Game Over & Sovereign Victory, Study Notes (zero em-dashes)
            state.level = 2;
            campaignLevel = null;
            allMissedSpells = [];
            runMissedSpells = [];
            startDailySeed(true);
            const expectedToday = L.getTodaySeed();
            const dailyBadgeText = $('daily-seed-badge') ? $('daily-seed-badge').textContent : '';
            if (!dailySeedActive || !dailyGauntletData || dailyGauntletData.steps.length !== 5 || !dailyBadgeText.includes(`DAILY CRYPT · ${expectedToday}`)) {
                pass = false;
                lines.push('FAIL daily crypt self-test: badge or 5-room setup invalid: ' + dailyBadgeText);
            } else {
                for (let di = 0; di < dailyGauntletData.steps.length; di++) {
                    const targetAns = dailyGauntletData.steps[di].item.answers[0];
                    const dBlocks = Array.from(bank.querySelectorAll('.block'));
                    zones().forEach((z, zi) => {
                        const b = dBlocks.find(x => x.dataset.text === targetAns[zi] && !x.closest('.drop-zone'));
                        if (b) z.appendChild(b);
                    });
                    validateBoard();
                    if (di < dailyGauntletData.steps.length - 1) nextLevel();
                }
                nextLevel(); // opens Daily Crypt recap
                const dailyRecapBadge = $('recap-daily-badge') ? $('recap-daily-badge').textContent : '';
                const shareDailyBtn = $('btn-share-result');
                const dailyShareCard = buildResultShareCard('daily');
                if (!recapModal.classList.contains('open') || !dailyRecapBadge.includes(`DAILY CRYPT · ${expectedToday}`) || personalRecords.dailyBestScore < 5 ||
                    !shareDailyBtn || shareDailyBtn.classList.contains('hidden') || !dailyShareCard.includes('?daily=1') || EM_DASH_RE.test(dailyShareCard)) {
                    pass = false;
                    lines.push('FAIL daily crypt self-test: recap, Share Result Card, or Daily Best tracking failed');
                }
                closeRecapModal(true);
            }

            // Boss Rush 3-Hearts Game Over + Missed Spell Study Notes check
            startBossRush(true);
            if (!bossRushActive || bossRushHearts !== 3 || state.level !== BOSS_FLOORS[0]) {
                pass = false;
                lines.push('FAIL boss rush self-test: did not start on Floor 5 with 3 Hearts');
            } else {
                for (let errAttempt = 0; errAttempt < 3; errAttempt++) {
                    const wrongOrder = item.answers[0].slice().reverse();
                    const bankBlocks = Array.from(bank.querySelectorAll('.block'));
                    zones().forEach((z, zi) => {
                        const b = bankBlocks.find(x => x.dataset.text === wrongOrder[zi] && !x.closest('.drop-zone'));
                        if (b) z.appendChild(b);
                    });
                    validateBoard();
                    if (errAttempt < 2) initLevel(true);
                }
                if (!bossRushGameOver || bossRushHearts !== 0 || pendingRecapMode !== 'boss_gameover' || allMissedSpells.length < 1) {
                    pass = false;
                    lines.push('FAIL boss rush self-test: 3 wrong answers did not trigger Game Over or missed spell capture');
                }
                const notes = buildStudyNotesText('boss_gameover');
                if (!notes.includes(L.formatSentence(item.answers[0])) || EM_DASH_RE.test(notes)) {
                    pass = false;
                    lines.push('FAIL study notes self-test: missing model or contains forbidden dash');
                }
                nextLevel(); // opens Game Over modal
                if (!recapModal.classList.contains('open') || !recapModal.classList.contains('is-gameover')) {
                    pass = false;
                    lines.push('FAIL boss rush self-test: Game Over modal failed to open');
                }
                closeRecapModal(true);
            }

            // Boss Rush 5-Boss Sovereign Victory check
            startBossRush(true);
            for (let bi = 0; bi < BOSS_FLOORS.length; bi++) {
                if (state.level !== BOSS_FLOORS[bi]) {
                    pass = false;
                    lines.push(`FAIL boss rush victory self-test: expected floor ${BOSS_FLOORS[bi] + 1}, got ${state.level + 1}`);
                }
                const targetAns = item.answers[0];
                const bBlocks = Array.from(bank.querySelectorAll('.block'));
                zones().forEach((z, zi) => {
                    const b = bBlocks.find(x => x.dataset.text === targetAns[zi] && !x.closest('.drop-zone'));
                    if (b) z.appendChild(b);
                });
                validateBoard();
                if (bi < BOSS_FLOORS.length - 1) nextLevel();
            }
            nextLevel(); // opens Boss Rush Victory modal
            const sovBanner = $('recap-sovereign-banner');
            const shareBossBtn = $('btn-share-result');
            const bossShareCard = buildResultShareCard('boss');
            const campaignShareCard = buildResultShareCard('campaign');
            if (!personalRecords.bossRushCleared || personalRecords.bossRushBestScore < 900 || !sovBanner || sovBanner.hidden || !sovBanner.textContent.includes('CRYPT SOVEREIGN') ||
                !shareBossBtn || shareBossBtn.classList.contains('hidden') || !bossShareCard.includes('?bossrush=1') || EM_DASH_RE.test(bossShareCard) ||
                !campaignShareCard.includes('grammar-crypt.html') || EM_DASH_RE.test(campaignShareCard)) {
                pass = false;
                lines.push('FAIL boss rush victory self-test: Sovereign banner, Share Result Card, or bossRushCleared/BestScore failed');
            }
            closeRecapModal(true);

            const lsBestAfterSelfTest = (() => { try { return localStorage.getItem(CRYPT_BEST_KEY); } catch (_) { return null; } })();
            const lsLegacyAfterSelfTest = (() => { try { return localStorage.getItem(RECORDS_KEY); } catch (_) { return null; } })();
            if (lsBestBeforeSelfTest !== lsBestAfterSelfTest || lsLegacyBeforeSelfTest !== lsLegacyAfterSelfTest) {
                pass = false;
                lines.push('FAIL wave10 self-test: mutated gm_crypt_best_v1 or legacy records in localStorage during inSelfTest');
            }
            lines.push('(2D-wave10) validated Daily Crypt 5-Room badge/best, Boss Rush 3-Hearts Game Over + 5-Boss Sovereign banner, Study Notes (0 em-dashes) & localStorage isolation');

            // Verify Wave 20: Topic Pattern Focus Filter (all 262 spells partitioned with 0 empty buckets, ?topic= aliases, live counter, share card, study notes, localStorage isolation)
            const lsStudyDaysBefore = (() => { try { return localStorage.getItem(STUDY_DAYS_KEY); } catch (_) { return null; } })();
            const topicSlugs = TOPIC_CATALOG.filter(t => t.slug !== 'all').map(t => t.slug);
            const seenTopicIds = new Set();
            let topicTotal = 0;
            topicSlugs.forEach((slug) => {
                const arr = topicBuckets[slug] || [];
                if (arr.length === 0) {
                    pass = false;
                    lines.push(`FAIL wave20 topic bucket "${slug}" is empty`);
                }
                topicTotal += arr.length;
                arr.forEach((e) => {
                    if (seenTopicIds.has(e.item.id)) {
                        pass = false;
                        lines.push(`FAIL wave20 duplicate item ${e.item.id} across topic buckets`);
                    }
                    seenTopicIds.add(e.item.id);
                });
            });
            if (topicTotal !== (L.totalItems || 262) || seenTopicIds.size !== (L.totalItems || 262)) {
                pass = false;
                lines.push(`FAIL wave20 topic partition count expected ${L.totalItems || 262}, got ${topicTotal} (${seenTopicIds.size} unique)`);
            }
            if (resolveTopicSlug('inversion') !== 'inversion' || resolveTopicSlug('inversions') !== 'inversion' ||
                resolveTopicSlug('clefts') !== 'clefts' || resolveTopicSlug('conditionals') !== 'conditionals' ||
                resolveTopicSlug('participles') !== 'modals' || resolveTopicSlug('passives') !== 'passives' ||
                resolveTopicSlug('questions') !== 'questions' || resolveTopicSlug('all') !== 'all' ||
                resolveTopicSlug('bogus-topic') !== null) {
                pass = false;
                lines.push('FAIL wave20 resolveTopicSlug alias resolution failed');
            }
            state.level = 4;
            campaignLevel = null;
            allMissedSpells = [];
            runMissedSpells = [];
            if (!startTopicDrill('inversion', true)) {
                pass = false;
                lines.push('FAIL wave20 startTopicDrill("inversion", true) failed');
            } else {
                const counterText = $('topic-drill-counter') ? $('topic-drill-counter').textContent : '';
                const expectedCount = topicBuckets.inversion.length;
                if (!topicDrillActive || campaignLevel !== 4 || !counterText.includes(`Inversion Drill · 1/${expectedCount}`)) {
                    pass = false;
                    lines.push('FAIL wave20 topic drill banner counter mismatch: ' + counterText);
                }
                for (let ti = 0; ti < 2; ti++) {
                    const targetAns = item.answers[0];
                    const tBlocks = Array.from(bank.querySelectorAll('.block'));
                    zones().forEach((z, zi) => {
                        const b = tBlocks.find(x => x.dataset.text === targetAns[zi] && !x.closest('.drop-zone'));
                        if (b) z.appendChild(b);
                    });
                    validateBoard();
                    if (ti === 0) nextLevel();
                }
                const counter2 = $('topic-drill-counter') ? $('topic-drill-counter').textContent : '';
                if (!counter2.includes(`Inversion Drill · 2/${expectedCount}`)) {
                    pass = false;
                    lines.push('FAIL wave20 topic drill step 2 counter mismatch: ' + counter2);
                }
                finishTopicDrillEarly();
                const topicShare = buildResultShareCard('topic');
                const topicNotes = buildStudyNotesText('topic');
                if (!recapModal.classList.contains('open') ||
                    !topicShare.includes('Inversion & Emphasis') || !topicShare.includes('?topic=inversion') ||
                    EM_DASH_RE.test(topicShare) || EM_DASH_RE.test(topicNotes)) {
                    pass = false;
                    lines.push('FAIL wave20 topic recap, Share Result Card, or Study Notes check failed');
                }
                topicDrillCompleted = true;
                closeRecapModal(true);
                if (topicDrillActive || campaignLevel !== null || state.level !== 4) {
                    pass = false;
                    lines.push('FAIL wave20 closeRecapModal(true) did not restore campaignLevel');
                }
            }
            const lsStudyDaysAfter = (() => { try { return localStorage.getItem(STUDY_DAYS_KEY); } catch (_) { return null; } })();
            if (lsStudyDaysBefore !== lsStudyDaysAfter) {
                pass = false;
                lines.push('FAIL wave20 self-test mutated gm_study_days_v1 during inSelfTest');
            }
            lines.push(`(2D-wave20) validated 6-family partition (${topicTotal}/262, 0 empty), ?topic= aliases, live counter, Share Card & Study Notes (0 em-dashes)`);

            // Verify Wave 21: 5 Gothic SVG Boss Portraits, Combat States (.boss-enraged & .boss-shattered), and Active Equipable Relics (2-slot cap + 4 perks + localStorage isolation)
            BOSS_FLOORS.forEach((bf, actIdx) => {
                state.level = bf;
                item = levels[bf].pool[0];
                initLevel(true);
                const svgEl = document.querySelector('#boss-avatar svg.boss-portrait-svg');
                if (!svgEl || svgEl.getAttribute('data-boss-act') !== String(actIdx + 1)) {
                    pass = false;
                    lines.push(`FAIL wave21 boss floor ${bf + 1}: bespoke SVG portrait missing for Act ${actIdx + 1}`);
                }
                const targetAns = item.answers[0];
                const half = Math.ceil(targetAns.length * 0.6);
                const bBlocks = Array.from(bank.querySelectorAll('.block'));
                for (let k = 0; k < half; k++) {
                    const b = bBlocks.find(x => x.dataset.text === targetAns[k] && !x.closest('.drop-zone'));
                    if (b) zones()[k].appendChild(b);
                }
                refreshZones();
                if (!$('boss-avatar').classList.contains('boss-enraged')) {
                    pass = false;
                    lines.push(`FAIL wave21 boss floor ${bf + 1}: .boss-enraged did not activate at <=50% integrity`);
                }
                for (let k = half; k < targetAns.length; k++) {
                    const b = bBlocks.find(x => x.dataset.text === targetAns[k] && !x.closest('.drop-zone'));
                    if (b) zones()[k].appendChild(b);
                }
                validateBoard();
                if (!$('boss-avatar').classList.contains('boss-shattered')) {
                    pass = false;
                    lines.push(`FAIL wave21 boss floor ${bf + 1}: .boss-shattered did not activate on boss defeat`);
                }
            });

            // Test Active Equipable Relics cap (max 2) + 4 real perks
            activeRelicState = { unlocked: ['lantern', 'mirror', 'hourglass', 'aegis'], equipped: [] };
            if (!toggleEquipRelic('lantern') || !toggleEquipRelic('mirror') || toggleEquipRelic('aegis') !== false || activeRelicState.equipped.length !== 2) {
                pass = false;
                lines.push('FAIL wave21 active relics: 2-slot equip cap failed');
            }
            // Test Mirror of Inversion decoy purge
            state.level = 0;
            item = levels[0].pool[0];
            initLevel(true);
            const countBeforePurge = bank.querySelectorAll('.block').length;
            if (!purgeOneDecoy() || bank.querySelectorAll('.block').length !== countBeforePurge - 1 || !decoyPurgedThisFloor || purgeOneDecoy() !== false) {
                pass = false;
                lines.push('FAIL wave21 Mirror of Inversion purgeOneDecoy() check failed');
            }
            // Test Initiate's Lantern syntactic cue
            updateLanternCue(true, null);
            const cueEl = $('lantern-cue-pill');
            if (!cueEl || cueEl.classList.contains('hidden') || !cueEl.textContent.includes('Slot 1')) {
                pass = false;
                lines.push('FAIL wave21 Initiate Lantern syntactic cue did not appear');
            }
            clearLanternCue();
            // Test Archivist's Hourglass +25% Gold & XP bonus + Aegis of Belfast 1-per-floor streak absorb
            toggleEquipRelic('lantern');
            toggleEquipRelic('mirror');
            toggleEquipRelic('hourglass');
            toggleEquipRelic('aegis');
            state.level = 1;
            state.completed = state.completed.filter(f => f !== 1);
            state.streak = 4;
            state.streakShields = 0;
            item = levels[1].pool[0];
            initLevel(true);
            // Wrong attempt absorbed by Aegis without breaking streak
            const badOrder = item.answers[0].slice().reverse();
            const rBlocks = Array.from(bank.querySelectorAll('.block'));
            zones().forEach((z, zi) => {
                const b = rBlocks.find(x => x.dataset.text === badOrder[zi] && !x.closest('.drop-zone'));
                if (b) z.appendChild(b);
            });
            validateBoard();
            if (!aegisUsedThisFloor || state.streak !== 4) {
                pass = false;
                lines.push(`FAIL wave21 Aegis of Belfast did not protect streak (streak=${state.streak}, used=${aegisUsedThisFloor})`);
            }
            // Now solve cleanly and verify Hourglass +25% XP (20 + 5 = 25)
            initLevel(true);
            const xpBeforeHg = state.xp;
            const goldBeforeHg = state.gold;
            const goodOrder = item.answers[0];
            const gBlocks = Array.from(bank.querySelectorAll('.block'));
            zones().forEach((z, zi) => {
                const b = gBlocks.find(x => x.dataset.text === goodOrder[zi] && !x.closest('.drop-zone'));
                if (b) z.appendChild(b);
            });
            validateBoard();
            if (state.xp - xpBeforeHg !== 25 || state.gold - goldBeforeHg <= 27) {
                pass = false;
                lines.push(`FAIL wave21 Archivist Hourglass +25% bonus mismatch (xpDelta=${state.xp - xpBeforeHg}, goldDelta=${state.gold - goldBeforeHg})`);
            }
            const lsRelicsAfterSelfTest = (() => { try { return localStorage.getItem(ACTIVE_RELICS_KEY); } catch (_) { return null; } })();
            if (lsRelicsBeforeSelfTest !== lsRelicsAfterSelfTest) {
                pass = false;
                lines.push('FAIL wave21 self-test mutated gc_active_relics_v1 during inSelfTest');
            }
            lines.push('(2D-wave21) validated 5 Gothic SVG Bosses, enraged/shattered states, 4 Active Equipable Relics (2-slot cap) & localStorage isolation');
        } catch (e) {
            pass = false;
            lines.push('FAIL 2D board: ' + e.message);
        }

        clearTransientTimers();
        inSelfTest = false;
        bossRushActive = false;
        bossRushStep = 0;
        bossRushResults = [];
        bossRushHearts = BOSS_RUSH_MAX_HEARTS;
        bossRushGameOver = false;
        bossRushLastScore = 0;
        dailySeedActive = false;
        dailySeedStep = 0;
        dailyGauntletData = null;
        dailyStepResults = [];
        mistakeReplayActive = false;
        mistakeReplayStep = 0;
        mistakeReplayQueue = [];
        mistakeReplayResults = [];
        topicDrillActive = false;
        topicDrillSlug = 'all';
        topicDrillStep = 0;
        topicDrillQueue = [];
        topicDrillResults = [];
        topicDrillHadNearMiss = false;
        topicDrillShuffled = false;
        topicDrillCompleted = false;
        pendingMistakeReplayItems = [];
        sessionMistakes = [];
        allMissedSpells = [];
        runMissedSpells = [];
        lastWrongAttempt = null;
        resetDuelState();
        duelLastSpec = null;
        pendingDuelShareSpec = null;
        pendingRecapMode = null;
        hintsUsed = 0;
        levelMistakes = 0;
        hintLevel = -1;
        hintItemKey = null;
        campaignLevel = savedCampaign;
        state = ensureStateShape(L.store.sanitize(JSON.parse(saved)));
        loadPersonalRecords();
        loadActiveRelics();
        decoyPurgedThisFloor = false;
        aegisUsedThisFloor = false;
        justSetBestStreak = false;
        justSetFastestClear = false;
        if (lsSnapshotBeforeSelfTest !== null) saveState();
        updateInventoryUI();
        refreshActiveRelicControls();
        item = null;
        initLevel();

        lines.push(pass ? 'RESULT: PASS' : 'RESULT: FAIL');
        out.textContent = lines.join('\n');
        out.dataset.pass = pass ? 'true' : 'false';
        out.style.cssText = 'white-space:pre-wrap;background:#000;color:#0f0;padding:1rem;font-size:12px;position:relative;z-index:9999';
        document.body.appendChild(out);
    }

    /* ---------------- BOOT ---------------- */

    document.addEventListener('DOMContentLoaded', () => {
        loadState();
        loadPersonalRecords();
        loadActiveRelics();
        CryptFX.init();
        syncCleanModeUI();

        try {
            new MutationObserver(syncCleanModeUI).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        } catch (_) {}
        window.addEventListener('storage', (e) => {
            if (e.key === 'gm_teacher_clean_screenshare') syncCleanModeUI();
            if (e.key === L.store.KEY && !inSelfTest) {
                loadState();
                refreshHud();
                updateInventoryUI();
                refreshActiveRelicControls();
            }
            if (e.key === ACTIVE_RELICS_KEY && !inSelfTest) {
                loadActiveRelics();
                updateInventoryUI();
                refreshActiveRelicControls();
            }
            if ((e.key === CRYPT_BEST_KEY || e.key === RECORDS_KEY) && !inSelfTest) {
                loadPersonalRecords();
                syncSovereignBadges();
                if (codexDrawer && codexDrawer.classList.contains('open')) renderCodexMap();
            }
        });
        window.addEventListener('gc:sfxchange', (e) => {
            if (e && e.detail && !e.detail.enabled) stopBossVoice();
        });

        bindInteractions();
        if (undoBtn) undoBtn.addEventListener('click', undoLastRune);
        if ($('btn-pop-wrong-rune')) $('btn-pop-wrong-rune').addEventListener('click', popWrongRune);
        if ($('btn-session-replay-mistakes')) {
            $('btn-session-replay-mistakes').addEventListener('click', () => {
                if (sessionMistakes.length > 0) startMistakeReplay(sessionMistakes.slice());
            });
        }
        if ($('btn-sidebar-copy-notes')) {
            $('btn-sidebar-copy-notes').addEventListener('click', (e) => {
                copyStudyNotes('sidebar', e.currentTarget);
            });
        }
        if ($('btn-replay-mistakes')) {
            $('btn-replay-mistakes').addEventListener('click', () => {
                const toReplay = pendingMistakeReplayItems.slice();
                if (toReplay.length === 0) return;
                closeRecapModal(false);
                startMistakeReplay(toReplay);
            });
        }
        $('reset-btn').addEventListener('click', resetBoard);
        if (hintBtn) hintBtn.addEventListener('click', useHint);
        if (purgeDecoyBtn) purgeDecoyBtn.addEventListener('click', purgeOneDecoy);
        nextBtn.addEventListener('click', nextLevel);
        $('claim-btn').addEventListener('click', closePrizeModal);

        // Floor Selector, Mode & Utility bindings
        if ($('level-display')) $('level-display').addEventListener('click', () => toggleFloorDrawer());
        if ($('progress-pill')) $('progress-pill').addEventListener('click', () => toggleFloorDrawer());
        if ($('floor-drawer-close')) $('floor-drawer-close').addEventListener('click', () => toggleFloorDrawer(false));
        if ($('boss-rush-btn')) $('boss-rush-btn').addEventListener('click', toggleBossRush);
        if ($('boss-rush-hud-btn')) $('boss-rush-hud-btn').addEventListener('click', toggleBossRush);
        if ($('daily-seed-btn')) $('daily-seed-btn').addEventListener('click', toggleDailySeed);
        if ($('daily-seed-hud-btn')) $('daily-seed-hud-btn').addEventListener('click', toggleDailySeed);
        if ($('duel-hud-btn')) $('duel-hud-btn').addEventListener('click', toggleDuelMode);
        if (codexBtn) codexBtn.addEventListener('click', () => toggleCodexMap());
        if ($('codex-map-close')) $('codex-map-close').addEventListener('click', () => toggleCodexMap(false));
        if ($('codex-daily-crypt-btn')) {
            $('codex-daily-crypt-btn').addEventListener('click', () => {
                toggleCodexMap(false);
                if (dailySeedActive) toggleDailySeed();
                else startDailySeed(false);
            });
        }
        if ($('codex-boss-rush-btn')) {
            $('codex-boss-rush-btn').addEventListener('click', () => {
                toggleCodexMap(false);
                if (bossRushActive) toggleBossRush();
                else startBossRush(false);
            });
        }
        if ($('codex-copy-notes-btn')) {
            $('codex-copy-notes-btn').addEventListener('click', (e) => {
                copyStudyNotes('codex', e.currentTarget);
            });
        }
        if (codexDrawer) {
            codexDrawer.addEventListener('click', (e) => {
                if (e.target === codexDrawer) toggleCodexMap(false);
            });
        }
        if ($('buy-shield-btn')) $('buy-shield-btn').addEventListener('click', buyStreakShield);

        // Duel Forge bindings inside #floor-drawer
        document.querySelectorAll('.duel-preset-pill[data-duel-preset]').forEach(btn => {
            btn.addEventListener('click', () => applyForgePreset(btn.getAttribute('data-duel-preset')));
        });
        if ($('duel-show-sentences-btn')) {
            $('duel-show-sentences-btn').addEventListener('click', () => {
                forgeShowSentences = !forgeShowSentences;
                renderDuelForge();
                sfx('grab');
            });
        }
        if ($('duel-copy-instant-btn')) $('duel-copy-instant-btn').addEventListener('click', copyInstantDuelLink);
        if ($('duel-play-forge-btn')) $('duel-play-forge-btn').addEventListener('click', playForgedDuel);

        if ($('drawer-player-name')) {
            const nameInput = $('drawer-player-name');
            nameInput.value = state.playerName || '';
            const updateName = () => {
                state.playerName = nameInput.value.trim().slice(0, 30);
                saveState();
                refreshHud();
            };
            nameInput.addEventListener('input', updateName);
            nameInput.addEventListener('change', updateName);
        }

        if ($('boss-voice-btn')) {
            $('boss-voice-btn').addEventListener('click', () => {
                if (bossAudio && !bossAudio.paused) {
                    stopBossVoice();
                } else {
                    playBossVoice(state.level, true);
                }
            });
        }

        document.querySelectorAll('.act-pill[data-jump-floor]').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-jump-floor'), 10);
                if (!Number.isNaN(idx)) {
                    trackCryptEvent('crypt_drawer_jump', { tool: `floor_${idx + 1}` });
                    jumpToFloor(idx);
                }
            });
        });

        // Non-blocking Tier Jump Bar
        if (tierJumpBar) {
            try {
                if (sessionStorage.getItem(TIER_BAR_DISMISS_KEY) === '1') {
                    tierJumpBar.classList.add('hidden');
                }
            } catch (_) {}
            tierJumpBar.querySelectorAll('.tier-pill[data-jump-tier]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const tier = btn.dataset.jumpTier;
                    if (Object.prototype.hasOwnProperty.call(TIER_START_FLOORS, tier)) {
                        const targetIdx = TIER_START_FLOORS[tier];
                        trackCryptEvent('crypt_drawer_jump', { tool: `tier_${tier}` });
                        jumpToFloor(targetIdx);
                    }
                });
            });
            const dailyBarBtn = tierJumpBar.querySelector('.tier-pill[data-jump-mode="daily"]');
            if (dailyBarBtn) {
                dailyBarBtn.addEventListener('click', () => {
                    trackCryptEvent('crypt_drawer_jump', { tool: 'tier_daily' });
                    startDailySeed(false);
                });
            }
            const bossBarBtn = tierJumpBar.querySelector('.tier-pill[data-jump-mode="boss"]');
            if (bossBarBtn) {
                bossBarBtn.addEventListener('click', () => {
                    trackCryptEvent('crypt_drawer_jump', { tool: 'tier_boss_rush' });
                    startBossRush(false);
                });
            }
            if ($('tier-bar-dismiss')) {
                $('tier-bar-dismiss').addEventListener('click', () => {
                    tierJumpBar.classList.add('hidden');
                    try { sessionStorage.setItem(TIER_BAR_DISMISS_KEY, '1'); } catch (_) {}
                });
            }
        }

        // Belfast Desk Syntax Autopsy Card bindings
        if (blueprintBtn) {
            blueprintBtn.addEventListener('click', () => toggleAutopsyCard());
        }
        if ($('reveal-model-btn')) {
            $('reveal-model-btn').addEventListener('click', () => {
                if (!locked && bosses[state.level]) return;
                if (!locked) hintsUsed = Math.max(hintsUsed, 99);
                updateAutopsyCard(state.level, item, null, true);
                sfx('grab');
            });
        }
        if ($('btn-reveal-bridge')) {
            $('btn-reveal-bridge').addEventListener('click', () => {
                const bridgeBox = $('autopsy-bridge-box');
                if (!bridgeBox) return;
                const ansEl = bridgeBox.querySelector('.bridge-answer-reveal');
                if (ansEl) ansEl.classList.remove('hidden');
                $('btn-reveal-bridge').classList.add('hidden');
                sfx('grab');
            });
        }

        function countCambridgeBridgeWords(text) {
            const cleaned = String(text || '').replace(/[\u2018\u2019\u02BC]/g, "'").replace(/\s+/g, ' ').trim();
            if (!cleaned) return 0;
            const nonPossBases = new Set(['it', 'that', 'there', 'what', 'who', 'where', 'how', 'he', 'she', 'let', 'here', 'this', 'when', 'why']);
            const tokens = cleaned.split(' ').map(t => t.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '')).filter(Boolean);
            let count = 0;
            for (const tok of tokens) {
                const w = tok.toLowerCase();
                if (/[a-z]n't$/.test(w) || /[a-z]'(ve|d|ll|re|m)$/.test(w)) {
                    count += 2;
                } else if (/'s$/.test(w) && nonPossBases.has(w.slice(0, -2))) {
                    count += 2;
                } else {
                    count += 1;
                }
            }
            return count;
        }

        function normaliseBridgeGap(text) {
            return String(text || '')
                .replace(/[\u2018\u2019\u02BC]/g, "'")
                .replace(/[.,;!?]+$/g, '')
                .replace(/\s+/g, ' ')
                .trim()
                .toLowerCase();
        }

        function checkBridgeAttempt() {
            const bridge = activeAutopsyInfo && activeAutopsyInfo.bridge;
            const attemptInput = $('bridge-attempt-input');
            const fbEl = $('bridge-attempt-feedback');
            const bridgeBox = $('autopsy-bridge-box');
            if (!bridge || !attemptInput || !fbEl) return;

            const raw = attemptInput.value.trim();
            const kw = String(bridge.keyword || '').trim();
            fbEl.classList.remove('hidden', 'is-ok', 'is-warn', 'is-bad');

            if (!raw) {
                fbEl.classList.add('is-warn');
                fbEl.textContent = `Type 3 to 6 words including the unchanged key word "${kw}".`;
                return;
            }

            const escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const hasExactKw = kw ? new RegExp(`\\b${escapedKw}\\b`, 'i').test(raw) : true;
            if (!hasExactKw) {
                const stem = kw.toLowerCase().replace(/(?:ed|ing|es|s)$/, '');
                const inflected = stem.length >= 3 && new RegExp(`\\b${stem}[a-z]*\\b`, 'i').test(raw);
                fbEl.classList.add('is-bad');
                fbEl.textContent = inflected
                    ? `Never change the key word "${kw}": keep its exact form unchanged.`
                    : `Include the exact unchanged key word "${kw}" in your gap.`;
                sfx('error');
                return;
            }

            const wc = countCambridgeBridgeWords(raw);
            if (wc < 3 || wc > 6) {
                fbEl.classList.add('is-warn');
                fbEl.textContent = `Cambridge Part 4 requires 3 to 6 words (your gap is ${wc} words; contractions count as 2).`;
                sfx('error');
                return;
            }

            const normUser = normaliseBridgeGap(raw);
            const normTarget = normaliseBridgeGap(bridge.answer || '');
            const normUserBritish = normUser.replace(/\brealize\b/g, 'realise');
            const normTargetBritish = normTarget.replace(/\brealize\b/g, 'realise');
            if (normUser === normTarget || normUserBritish === normTargetBritish) {
                fbEl.classList.add('is-ok');
                fbEl.textContent = `✓ Spot on! 2 / 2 Marks (${wc} words, unchanged "${kw}"): "${bridge.answer}"`;
                const ansEl = bridgeBox ? bridgeBox.querySelector('.bridge-answer-reveal') : null;
                if (ansEl) ansEl.classList.remove('hidden');
                if ($('btn-reveal-bridge')) $('btn-reveal-bridge').classList.add('hidden');
                sfx('success', state.streak);
                trackCryptEvent('crypt_bridge_solved', { floor: (activeAutopsyInfo.floorIdx || 0) + 1 });
            } else {
                fbEl.classList.add('is-bad');
                fbEl.textContent = `Not quite (${wc} words, "${kw}" intact). Check Tense Harmony, Voice Shift, or Preposition Lock, or click "👁️ Reveal Cambridge Model".`;
                sfx('error');
            }
        }

        if ($('btn-check-bridge')) {
            $('btn-check-bridge').addEventListener('click', checkBridgeAttempt);
        }
        if ($('bridge-attempt-input')) {
            $('bridge-attempt-input').addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    checkBridgeAttempt();
                }
            });
        }

        function syncCryptDeskContext() {
            const info = activeAutopsyInfo || {
                floorIdx: state.level,
                title: levels[state.level] ? levels[state.level].title : 'Grammar Crypt',
                cefr: levels[state.level] ? levels[state.level].cefr : 'C1',
                formula: levels[state.level] ? (levels[state.level].formula || '') : ''
            };
            const label = `Floor ${info.floorIdx + 1} (${info.cefr}) · ${info.title}`;
            const pillEl = $('crypt-desk-context-pill');
            const ctxHidden = $('crypt-desk-context-hidden');
            const dossierEl = $('crypt-desk-dossier');
            const attemptEl = $('bridge-attempt-input');
            const bridgeDraft = attemptEl && attemptEl.value.trim() ? ` | Part 4 attempt: ${attemptEl.value.trim()}` : '';
            if (pillEl) pillEl.textContent = label;
            if (ctxHidden) ctxHidden.value = `${label}${info.formula ? ` | Blueprint: ${info.formula}` : ''}${bridgeDraft}`;
            if (dossierEl) {
                try { dossierEl.value = localStorage.getItem('gm_active_dossier_summary') || ''; } catch (_) {}
            }
        }

        const toggleCryptDeskBtn = $('btn-toggle-crypt-desk');
        const cryptDeskDrawer = $('crypt-desk-drawer');
        if (toggleCryptDeskBtn && cryptDeskDrawer) {
            toggleCryptDeskBtn.addEventListener('click', () => {
                const willOpen = cryptDeskDrawer.classList.contains('hidden');
                cryptDeskDrawer.classList.toggle('hidden', !willOpen);
                toggleCryptDeskBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
                if (willOpen) {
                    syncCryptDeskContext();
                    const msgEl = $('crypt-desk-message');
                    if (msgEl) msgEl.focus();
                }
            });
        }

        const cryptDeskForm = $('crypt-desk-form');
        if (cryptDeskForm) {
            cryptDeskForm.addEventListener('submit', async (e) => {
                if (typeof window.fetch !== 'function' || typeof window.FormData !== 'function') return;
                e.preventDefault();
                if (cryptDeskForm.dataset.submitting === 'true') return;

                const gotcha = cryptDeskForm.querySelector('input[name="_gotcha"]');
                const statusBox = $('crypt-desk-status');
                const submitBtn = $('crypt-desk-submit');
                const origText = submitBtn ? submitBtn.textContent : 'Send to My Desk →';

                if (gotcha && gotcha.value.trim()) {
                    if (statusBox) {
                        statusBox.className = 'crypt-desk-status is-success';
                        statusBox.textContent = 'Sent to my desk. Thank you.';
                    }
                    return;
                }

                syncCryptDeskContext();
                cryptDeskForm.dataset.submitting = 'true';
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Sending...';
                }
                if (statusBox) {
                    statusBox.className = 'crypt-desk-status';
                    statusBox.textContent = '';
                }

                try {
                    const res = await fetch(cryptDeskForm.action || 'https://formspree.io/f/mvkgrwvj', {
                        method: 'POST',
                        body: new FormData(cryptDeskForm),
                        headers: { 'Accept': 'application/json' }
                    });
                    if (!res.ok) throw new Error('Request failed');
                    if (statusBox) {
                        statusBox.className = 'crypt-desk-status is-success';
                        statusBox.textContent = 'Received at my desk in Northern Ireland. I will reply with a personal red-pen note within 24 hours.';
                    }
                    if (submitBtn) submitBtn.textContent = 'Sent to My Desk ✓';
                    trackCryptEvent('desk_dropbox_submitted', { tool: 'grammar_crypt' });
                } catch (_) {
                    if (statusBox) {
                        statusBox.className = 'crypt-desk-status is-error';
                        statusBox.innerHTML = 'Something stopped the form from sending. Please try again, or email me at <a href="mailto:gareth@garethenglish.com?subject=Grammar%20Crypt%20Sentence%20Check" style="color:inherit;text-decoration:underline;font-weight:700;">gareth@garethenglish.com</a>.';
                    }
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = origText;
                    }
                } finally {
                    cryptDeskForm.dataset.submitting = 'false';
                }
            });
        }

        // Recap Modal bindings
        if ($('btn-retry-boss-rush')) {
            $('btn-retry-boss-rush').addEventListener('click', () => {
                closeRecapModal(false);
                startBossRush(false);
            });
        }
        if ($('btn-retry-topic-drill')) {
            $('btn-retry-topic-drill').addEventListener('click', () => {
                const retrySlug = topicDrillActive ? topicDrillSlug : topicDrillLastSlug;
                closeRecapModal(false);
                startTopicDrill(retrySlug || 'inversion', false, { shuffle: true });
            });
        }

        // Grammar Pattern Focus Filter (Topic Drill Mode) bindings
        populateTopicFocusControls();
        renderDrawerTopicGrid();
        if ($('topic-focus-select')) {
            $('topic-focus-select').addEventListener('change', (e) => {
                const slug = e.currentTarget.value;
                startTopicDrill(slug, false);
            });
        }
        document.querySelectorAll('.topic-pill[data-topic-slug]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const slug = btn.getAttribute('data-topic-slug');
                if (topicDrillActive && topicDrillSlug === slug) {
                    startTopicDrill('all', false);
                } else {
                    startTopicDrill(slug, false);
                }
            });
        });
        if ($('btn-topic-shuffle')) {
            $('btn-topic-shuffle').addEventListener('click', shuffleRemainingTopicDrill);
        }
        if ($('btn-topic-copy-link')) {
            $('btn-topic-copy-link').addEventListener('click', (e) => {
                copyTopicDeepLink(topicDrillSlug, e.currentTarget);
            });
        }
        if ($('btn-topic-finish')) {
            $('btn-topic-finish').addEventListener('click', finishTopicDrillEarly);
        }
        if ($('btn-topic-exit')) {
            $('btn-topic-exit').addEventListener('click', () => {
                startTopicDrill('all', false);
            });
        }
        if ($('btn-share-result')) {
            $('btn-share-result').addEventListener('click', (e) => {
                shareResultCard(activeRecapMode || 'campaign', e.currentTarget);
            });
        }
        if ($('btn-copy-study-notes')) {
            $('btn-copy-study-notes').addEventListener('click', (e) => {
                copyStudyNotes(activeRecapMode || 'campaign', e.currentTarget);
            });
        }
        if ($('btn-copy-daily')) $('btn-copy-daily').addEventListener('click', copyDailyResult);
        if ($('btn-copy-duel')) $('btn-copy-duel').addEventListener('click', copyDuelChallengeLink);
        if ($('btn-open-diagnostic')) $('btn-open-diagnostic').addEventListener('click', openDiagnosticFromRecap);
        if ($('btn-close-recap')) $('btn-close-recap').addEventListener('click', () => closeRecapModal(true));

        // Keyboard Accessibility: 1-0 place bank rune, Backspace undo, H hint, Enter next, Escape close drawers/modals
        document.addEventListener('keydown', (e) => {
            if (modal && modal.classList.contains('open')) {
                if (e.key === 'Escape') closePrizeModal();
                if (e.key === 'Tab') { e.preventDefault(); $('claim-btn').focus(); }
                return;
            }
            if (recapModal && recapModal.classList.contains('open')) {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    closeRecapModal(true);
                    return;
                }
                if (e.key === 'Tab') {
                    const focusables = Array.from(recapModal.querySelectorAll('button:not(.hidden):not([disabled]), a[href]:not(.hidden)'));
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
            if (codexDrawer && codexDrawer.classList.contains('open')) {
                if (e.key === 'Escape' || e.key === 'g' || e.key === 'G') {
                    e.preventDefault();
                    toggleCodexMap(false);
                    return;
                }
                if (e.key === 'Tab') {
                    const focusables = Array.from(codexDrawer.querySelectorAll('button:not([disabled]):not([hidden]), a[href]:not([hidden])'));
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
            if (floorDrawer && !floorDrawer.classList.contains('hidden') && e.key === 'Escape') {
                e.preventDefault();
                toggleFloorDrawer(false);
                if (drawerReturnFocus && document.contains(drawerReturnFocus)) {
                    drawerReturnFocus.focus();
                } else if ($('level-display')) {
                    $('level-display').focus();
                }
                return;
            }

            if (document.querySelector('.fullscreen-modal.open')) return;
            if (e.ctrlKey || e.altKey || e.metaKey) return;
            const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;

            if (/^[0-9]$/.test(e.key) && !locked) {
                const targetRune = bank.querySelector(`.block[data-key="${e.key}"]`);
                if (targetRune) {
                    e.preventDefault();
                    activateBlock(targetRune);
                }
                return;
            }
            if (e.key === 'Backspace' && !locked) {
                if (undoLastRune()) e.preventDefault();
                return;
            }
            if ((e.key === 'h' || e.key === 'H') && !locked) {
                if (!bosses[state.level]) {
                    e.preventDefault();
                    useHint();
                }
                return;
            }
            if (e.key === 'b' || e.key === 'B') {
                e.preventDefault();
                toggleAutopsyCard();
                sfx('focus');
                return;
            }
            if (e.key === 'g' || e.key === 'G') {
                e.preventDefault();
                toggleCodexMap();
                return;
            }
            if (e.key === 'm' || e.key === 'M') {
                e.preventDefault();
                if (window.GCAudio && typeof window.GCAudio.setSfxEnabled === 'function') {
                    const nextOn = window.GCAudio.setSfxEnabled(!isSoundEnabled());
                    announceSR(nextOn ? 'Sound effects enabled.' : 'Sound effects muted.');
                    if (nextOn) sfx('focus');
                } else if ($('audio-toggle')) {
                    $('audio-toggle').click();
                }
                return;
            }
            if (e.key === 'Escape' && targetedZone) {
                e.preventDefault();
                setTarget(null);
                return;
            }
            if ((e.key === 'Enter' || e.key === ' ') && locked && !nextBtn.disabled) {
                const isInteractiveControl = tag === 'BUTTON' || tag === 'A' || tag === 'SUMMARY';
                if (e.target !== nextBtn && !isInteractiveControl) {
                    e.preventDefault();
                    nextLevel();
                }
            }
        });

        updateInventoryUI();
        const startedMode = applyUrlRoute();
        if (!startedMode) {
            initLevel();
            if (deferredBootStatus) {
                setStatus(deferredBootStatus.text, deferredBootStatus.kind);
                deferredBootStatus = null;
            }
            if (deferredForgeOpen) {
                deferredForgeOpen = false;
                openDuelForge();
            }
        }
        if (/[?&]selftest=1\b/.test(location.search)) runSelfTest();
        requestAnimationFrame(() => {
            if (document.body) document.body.classList.add('act-ready');
        });
    });
})();
