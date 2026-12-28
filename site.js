/* ==========================================================
   Shared behaviour for the tutor landing pages
   ========================================================== */
(() => {
    'use strict';

    /* ---------- Mobile menu (with aria-hidden sync & focus management) ---------- */
    const btn = document.getElementById('menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        const iconOpen = document.getElementById('menu-icon-open');
        const iconClose = document.getElementById('menu-icon-close');
        const MENU_OPEN_SVG = '<svg id="menu-icon-open" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>';
        const MENU_CLOSE_SVG = '<svg id="menu-icon-close" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
        const getMenuFocusables = () => [btn, ...menu.querySelectorAll('a[href], button:not([disabled])')]
            .filter((el) => el && !el.hasAttribute('hidden') && !el.closest('[hidden]'));

        const setOpen = (open, moveFocus = false) => {
            menu.classList.toggle('hidden', !open);
            menu.setAttribute('aria-hidden', String(!open));
            btn.setAttribute('aria-expanded', String(open));
            btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            if (iconOpen && iconClose) {
                iconOpen.classList.toggle('hidden', open);
                iconClose.classList.toggle('hidden', !open);
            } else {
                btn.innerHTML = open ? MENU_CLOSE_SVG : MENU_OPEN_SVG;
            }
            if (open && moveFocus) {
                const firstLink = menu.querySelector('a[href], button:not([disabled])');
                if (firstLink && typeof firstLink.focus === 'function') {
                    requestAnimationFrame(() => firstLink.focus());
                }
            }
        };

        btn.addEventListener('click', () => {
            const willOpen = menu.classList.contains('hidden');
            setOpen(willOpen, true);
        });
        menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
        document.addEventListener('click', (e) => {
            if (menu.classList.contains('hidden')) return;
            const target = e.target;
            if (target && !menu.contains(target) && !btn.contains(target)) {
                setOpen(false);
            }
        });
        document.addEventListener('keydown', (e) => {
            if (menu.classList.contains('hidden')) return;
            if (e.key === 'Escape' || e.key === 'Esc') {
                e.preventDefault();
                setOpen(false);
                if (typeof btn.focus === 'function') btn.focus();
            } else if (e.key === 'Tab') {
                const focusables = getMenuFocusables();
                if (!focusables.length) return;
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
        });
        const desktopMq = typeof window.matchMedia === 'function' ? window.matchMedia('(min-width: 1024px)') : null;
        if (desktopMq) {
            const handleDesktopMq = (e) => { if (e.matches) setOpen(false); };
            if (typeof desktopMq.addEventListener === 'function') {
                desktopMq.addEventListener('change', handleDesktopMq);
            } else if (typeof desktopMq.addListener === 'function') {
                desktopMq.addListener(handleDesktopMq);
            }
        }
    }

    /* ---------- Skip-Link Focus Management (ensures <main> receives focus cleanly) ---------- */
    const focusSkipTarget = (skipLink) => {
        if (!skipLink) return;
        const rawHref = skipLink.getAttribute('href') || '';
        const targetId = rawHref.startsWith('#') ? rawHref.slice(1) : '';
        const target = (targetId && document.getElementById(targetId)) || document.querySelector('main');
        if (!target) return;
        if (!target.hasAttribute('tabindex')) {
            target.setAttribute('tabindex', '-1');
        }
        const applyFocus = () => {
            try {
                target.focus({ preventScroll: false });
            } catch (_) {
                if (typeof target.focus === 'function') target.focus();
            }
        };
        applyFocus();
        requestAnimationFrame(applyFocus);
    };

    document.querySelectorAll('a.skip-link[href^="#"], a.lab-skip-link[href^="#"]').forEach((skipLink) => {
        skipLink.addEventListener('click', () => focusSkipTarget(skipLink));
    });

    /* ---------- Click-to-Load Vimeo Video Facade (Zero Cookie / Fast LCP) ---------- */
    const videoFacadeBtn = document.getElementById('video-facade-btn');
    const videoFacadeContainer = document.getElementById('video-facade-container');
    if (videoFacadeBtn && videoFacadeContainer) {
        videoFacadeBtn.addEventListener('click', () => {
            const vimeoSrc = videoFacadeBtn.getAttribute('data-vimeo-src') || 'https://player.vimeo.com/video/1117062710?autoplay=1&title=0&byline=0&portrait=0&dnt=1';
            const iframe = document.createElement('iframe');
            iframe.src = vimeoSrc;
            iframe.className = 'absolute top-0 left-0 w-full h-full border-0';
            iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media');
            iframe.setAttribute('allowfullscreen', '');
            iframe.setAttribute('title', 'Gareth Montgomery - English Tutor Introduction');
            videoFacadeContainer.innerHTML = '';
            videoFacadeContainer.appendChild(iframe);
        });
    }

    /* ---------- Legacy Anchor Hash Mapping (Home page only) ---------- */
    const pathName = (window.location.pathname || '').toLowerCase();
    const isHomePage = (pathName === '/' || /(^|\/)index\.html?$/.test(pathName)) && Boolean(document.getElementById('services'));
    const LEGACY_HASH_MAP = {
        '#writing-markup': '#gareth-writing-markup',
        '#sample-markup': '#gareth-writing-markup',
        '#coaching': '#services',
        '#courses': '#pricing',
        '#gothic-course': '#pricing',
        '#self-study-course': '#pricing',
        '#exam-lab': '#services',
        '#interactive-tools': '#services',
        '#cal-booking': '#cal-booking-box',
        '#cal-embed': '#contact',
        '#booking': '#contact',
        '#book': '#contact'
    };

    const resolveLegacyHash = (hash) => {
        if (!isHomePage || !hash || !LEGACY_HASH_MAP[hash]) return;
        const targetEl = document.querySelector(LEGACY_HASH_MAP[hash]);
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    if (isHomePage && window.location.hash && LEGACY_HASH_MAP[window.location.hash]) {
        setTimeout(() => resolveLegacyHash(window.location.hash), 100);
    }

    if (isHomePage) {
        document.addEventListener('click', (e) => {
            const link = e.target && typeof e.target.closest === 'function' ? e.target.closest('a[href^="#"]') : null;
            if (!link) return;
            const href = link.getAttribute('href');
            if (href && LEGACY_HASH_MAP[href] && !document.getElementById(href.slice(1))) {
                const mappedTarget = document.querySelector(LEGACY_HASH_MAP[href]);
                if (mappedTarget) {
                    e.preventDefault();
                    mappedTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    try { history.pushState(null, '', href); } catch (_) {}
                }
            }
        });
    }

    /* ---------- Copyright Year ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    /* ---------- Form Success Handling (?submitted=true) ---------- */
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('submitted') === 'true') {
        const successBanner = document.getElementById('form-success-banner');
        const formStatus = document.getElementById('form-status');
        const targetForm = document.getElementById('lead-form') || document.getElementById('contact-form');
        const successMsg = "Thank you! I've received your message and will reply within 24 hours to schedule your lesson.";

        if (successBanner) {
            successBanner.classList.remove('hidden');
        }

        const createAlertBox = () => {
            const div = document.createElement('div');
            div.className = 'bg-emerald-50 border border-emerald-200 text-emerald-800 px-5 py-4 rounded-xl mb-4 text-sm font-semibold shadow-sm flex items-center gap-3';
            div.innerHTML = '<svg class="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11.5 14.5 15.5 9.5"/></svg> <span>' + successMsg + '</span>';
            return div;
        };

        if (formStatus) {
            formStatus.textContent = '';
            formStatus.appendChild(createAlertBox());
        } else if (!successBanner && targetForm && targetForm.parentNode) {
            targetForm.parentNode.insertBefore(createAlertBox(), targetForm);
        }

        setTimeout(() => {
            const target = successBanner || document.getElementById('enquiry-card') || document.getElementById('contact') || targetForm;
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);

        // Clean up the URL query parameter while preserving hash
        try {
            window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
        } catch (_) {}
    }

    if (urlParams.get('subscribed') === 'true') {
        window.__GM_SUBSCRIBED = true;
        const existingBanner = document.getElementById('subscribed-success-banner');
        const hashId = (window.location.hash || '').replace('#', '');
        const targetSection = (hashId && document.getElementById(hashId)) || document.getElementById('cheat-sheet') || document.getElementById('arcade-signup');
        const targetForm = targetSection ? targetSection.querySelector('form') : null;

        const createSubAlertBox = () => {
            const div = document.createElement('div');
            div.setAttribute('role', 'status');
            div.setAttribute('aria-live', 'polite');
            div.className = 'bg-emerald-500/20 border border-emerald-400 text-emerald-100 px-5 py-4 rounded-xl mb-4 text-sm shadow-sm text-left max-w-lg mx-auto space-y-2.5';
            div.innerHTML =
                '<div class="flex items-center gap-2.5 font-bold text-emerald-300">' +
                '<svg class="w-4 h-4 text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11.5 14.5 15.5 9.5"/></svg>' +
                '<span>Check your inbox! You can also access your guides &amp; PDF immediately below:</span>' +
                '</div>' +
                '<div class="flex flex-wrap gap-2 pt-1 text-sm font-semibold">' +
                '<a href="cpe-inversion.html" class="px-3 py-1.5 rounded-lg bg-emerald-500/30 hover:bg-emerald-500/40 text-white border border-emerald-400/40 transition">C1/C2 Inversion Guide &rarr;</a>' +
                '<a href="c1-c2-common-mistakes.html" class="px-3 py-1.5 rounded-lg bg-emerald-500/30 hover:bg-emerald-500/40 text-white border border-emerald-400/40 transition">10 Common C1 Mistakes &rarr;</a>' +
                '<a href="ielts-7-syllabus.pdf" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-indigo-500/40 hover:bg-indigo-500/60 text-white border border-indigo-400/40 transition"><svg class="w-4 h-4 inline-block mr-1 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>Download Study Syllabus PDF</a>' +
                '</div>';
            return div;
        };

        if (existingBanner) {
            existingBanner.classList.remove('hidden');
        } else if (targetForm && targetForm.parentNode) {
            targetForm.parentNode.insertBefore(createSubAlertBox(), targetForm);
        }

        setTimeout(() => {
            if (targetSection) targetSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);

        // Clean up the URL after DOMContentLoaded so other scripts (e.g. lab.js) can read ?subscribed=true first
        const cleanSubscribedUrl = () => {
            try {
                window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
            } catch (_) {}
        };
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => setTimeout(cleanSubscribedUrl, 0), { once: true });
        } else {
            setTimeout(cleanSubscribedUrl, 0);
        }
    }

    /* ---------- Sticky Mobile CTA visibility ---------- */
    const stickyBar = document.getElementById('sticky-mobile-cta');
    const contactSection = document.getElementById('contact');
    if (stickyBar) {
        let isContactVisible = false;

        const updateStickyVisibility = () => {
            const scrollY = window.scrollY || window.pageYOffset;
            const heroThreshold = 320;
            const shouldHide = scrollY <= heroThreshold || isContactVisible;

            stickyBar.classList.toggle('translate-y-full', shouldHide);
            stickyBar.classList.toggle('opacity-0', shouldHide);
            stickyBar.classList.toggle('pointer-events-none', shouldHide);
            stickyBar.classList.toggle('translate-y-0', !shouldHide);
            stickyBar.classList.toggle('opacity-100', !shouldHide);
        };

        if (contactSection && 'IntersectionObserver' in window) {
            new IntersectionObserver(([entry]) => {
                isContactVisible = entry.isIntersecting;
                updateStickyVisibility();
            }, { threshold: 0.08 }).observe(contactSection);
        }

        window.addEventListener('scroll', updateStickyVisibility, { passive: true });
        updateStickyVisibility();
    }

    /* ---------- Desktop Sub-Nav ScrollSpy ---------- */
    const subnavLinks = document.querySelectorAll('.gs-subnav-link[href^="#"]');
    if (subnavLinks.length && 'IntersectionObserver' in window) {
        const setActiveSubnav = (id) => {
            subnavLinks.forEach((l) => {
                const isMatch = l.getAttribute('href') === '#' + id;
                l.classList.toggle('active', isMatch);
            });
        };
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && entry.target.id) {
                    setActiveSubnav(entry.target.id);
                }
            });
        }, { rootMargin: '-25% 0px -65% 0px' });

        subnavLinks.forEach((link) => {
            const targetId = link.getAttribute('href').slice(1);
            const sec = document.getElementById(targetId);
            if (sec) sectionObserver.observe(sec);
            link.addEventListener('click', () => setActiveSubnav(targetId));
        });
    }

    /* ---------- Option A Offers, Stripe Payment Links & Pre-fill Package Intent ---------- */
    const STRIPE_PAYMENT_LINKS = window.GARETH_STRIPE_LINKS || {
        single_50: 'https://buy.stripe.com/6oU5kC0CMcwI7Uped5b3q09',
        single_85: 'https://buy.stripe.com/6oU5kC0CMcwI7Uped5b3q09',
        single_65: 'https://buy.stripe.com/6oU5kC0CMcwI7Uped5b3q09',
        pack_5: 'https://buy.stripe.com/bJe00i5X6eEQ7Up8SLb3q0a',
        pack_5_375: 'https://buy.stripe.com/bJe00i5X6eEQ7Up8SLb3q0a',
        pack_5_275: 'https://buy.stripe.com/bJe00i5X6eEQ7Up8SLb3q0a',
        pack_10: 'https://buy.stripe.com/3cI14m1GQ2W80rXb0Tb3q0b',
        sprint_10_650: 'https://buy.stripe.com/3cI14m1GQ2W80rXb0Tb3q0b',
        sprint_10_500: 'https://buy.stripe.com/3cI14m1GQ2W80rXb0Tb3q0b',
        pack_12_780: 'https://buy.stripe.com/3cI14m1GQ2W80rXb0Tb3q0b',
        pack_12_600: 'https://buy.stripe.com/3cI14m1GQ2W80rXb0Tb3q0b',
        vip_12_600: 'https://buy.stripe.com/3cI14m1GQ2W80rXb0Tb3q0b',
        async_essay_audit_19: 'https://buy.stripe.com/4gM9AS71absEa2x7OHb3q0c',
        async_essay_audit_49: 'https://buy.stripe.com/00w7sK4T2fIU0rX8SLb3q0d',
        audit_async_29: 'https://buy.stripe.com/4gM9AS71absEa2x7OHb3q0c',
        audit_async_39: 'https://buy.stripe.com/4gM9AS71absEa2x7OHb3q0c',
        gothic_24: 'https://buy.stripe.com/9B63cuadm8gs5Mhc4Xb3q01',
        solo_49: 'https://buy.stripe.com/5kQ9ASdpy40cfmRed5b3q07',
        academy_149: 'https://buy.stripe.com/dRmfZgfxG0O0caF3yrb3q08'
    };

    const STRIPE_BUTTON_LABELS = {
        single_50: 'Pay £58 via Stripe \u2192',
        pack_5: 'Pay £275 via Stripe \u2192',
        pack_10: 'Pay £500 via Stripe \u2192',
        async_essay_audit_19: 'Pay £19 via Stripe \u2192',
        async_essay_audit_49: 'Pay £49 via Stripe \u2192'
    };

    const PACK_DETAILS = {
        single_50: {
            key: 'single_50',
            label: 'Single 50-Minute Session (£58)',
            goalHints: ['single 50-min session (£58)', 'single 50-minute session', 'single_50', '£58'],
            desc: 'Pay £58 directly via Stripe above, or share your goal and preferred days/times below to arrange scheduling or Wise/PayPal first.',
            isAudit: false,
            isWaitlist: false
        },
        pack_5: {
            key: 'pack_5',
            label: '5-Lesson Sprint (£275, £55/lesson + 2 essay mark-ups)',
            goalHints: ['5-lesson sprint (£275)', '5-lesson sprint', 'pack_5', '£275'],
            desc: 'Includes 5 x 50-minute 1-to-1 lessons plus 2 between-class Google Doc essay mark-ups. Pay £275 via Stripe above, or share your preferred days/times below first.',
            isAudit: false,
            isWaitlist: false
        },
        pack_10: {
            key: 'pack_10',
            label: '10-Lesson Exam / Fluency Pack (£500, £50/lesson + 5 essay mark-ups + 2 timed speaking mocks)',
            goalHints: ['10-lesson pack (£500)', '10-lesson exam', 'pack_10', '£500'],
            desc: 'Includes 10 x 50-minute lessons, 5 between-class Google Doc essay mark-ups, and 2 timed mock speaking assessments. Pay £500 via Stripe above, or confirm your schedule below first.',
            isAudit: false,
            isWaitlist: false
        },
        async_essay_audit_19: {
            key: 'async_essay_audit_19',
            label: 'Written Essay Audit: 1 Essay (£19, credited toward any pack)',
            goalHints: ['written essay audit: 1 essay (£19)', '1 essay (£19)', 'async_essay_audit_19', '£19'],
            desc: 'Paste your Google Doc link or essay draft (up to 350 words) below, then complete £19 payment via Stripe (or ask for Wise/PayPal). Marked doc returned inside 48 hours.',
            isAudit: true,
            isWaitlist: false
        },
        async_essay_audit_49: {
            key: 'async_essay_audit_49',
            label: 'Written Essay Audit: 3 Essays (£49)',
            goalHints: ['written essay audit: 3 essays (£49)', '3 essays (£49)', 'async_essay_audit_49', '£49'],
            desc: 'Paste your first Google Doc link or draft below, then complete £49 payment via Stripe covering 3 full essay mark-ups (48-hour turnaround per essay).',
            isAudit: true,
            isWaitlist: false
        },
        waitlist_free: {
            key: 'waitlist_free',
            label: 'General Question',
            goalHints: ['general question', 'general enquiry', 'waitlist_free'],
            desc: 'No payment needed. Leave your question or target exam details below and I will reply personally within 24 hours.',
            isAudit: false,
            isWaitlist: true
        }
    };

    const TIER_ALIASES = {
        single_50: 'single_50',
        single_85: 'single_50',
        single_65: 'single_50',
        pack_5: 'pack_5',
        pack_5_375: 'pack_5',
        pack_5_275: 'pack_5',
        pack_10: 'pack_10',
        sprint_10_650: 'pack_10',
        sprint_10_500: 'pack_10',
        pack_12_780: 'pack_10',
        pack_12_600: 'pack_10',
        vip_12_600: 'pack_10',
        async_essay_audit_19: 'async_essay_audit_19',
        audit_async_19: 'async_essay_audit_19',
        async_essay_audit_29: 'async_essay_audit_19',
        audit_async_29: 'async_essay_audit_19',
        audit_async_39: 'async_essay_audit_19',
        async_essay_audit_49: 'async_essay_audit_49',
        audit_async_49: 'async_essay_audit_49',
        waitlist_free: 'waitlist_free',
        free_paragraph_look: 'waitlist_free'
    };

    const resolvePackKey = (rawKey, pkgText) => {
        const cleanKey = String(rawKey || '').trim().toLowerCase();
        if (cleanKey && TIER_ALIASES[cleanKey]) return TIER_ALIASES[cleanKey];
        const lowerPkg = String(pkgText || '').toLowerCase();
        if (!lowerPkg) return '';
        if (lowerPkg.includes('3 essay') || lowerPkg.includes('£49')) return 'async_essay_audit_49';
        if (lowerPkg.includes('audit') || lowerPkg.includes('async') || lowerPkg.includes('essay feedback') || lowerPkg.includes('£19') || lowerPkg.includes('£29')) return 'async_essay_audit_19';
        if (lowerPkg.includes('waitlist') || lowerPkg.includes('free 1-paragraph') || lowerPkg.includes('general enquiry') || lowerPkg.includes('general question')) return 'waitlist_free';
        if (lowerPkg.includes('5-lesson')) return 'pack_5';
        if (lowerPkg.includes('10-lesson') || lowerPkg.includes('12-lesson')) return 'pack_10';
        if (lowerPkg.includes('single')) return 'single_50';
        return '';
    };

    const setGoalFieldValue = (goalInput, packMeta, fallbackText) => {
        if (!goalInput) return;
        const targetLabel = (packMeta && packMeta.label) || fallbackText || '';
        if (goalInput.tagName === 'SELECT') {
            const options = Array.from(goalInput.options || []);
            const hints = (packMeta && Array.isArray(packMeta.goalHints) ? packMeta.goalHints : []).concat([targetLabel.toLowerCase()]);
            let matched = null;
            for (const hint of hints) {
                if (!hint) continue;
                matched = options.find((opt) => {
                    const v = (opt.value || '').trim().toLowerCase();
                    const t = (opt.textContent || '').trim().toLowerCase();
                    return v === hint || t === hint || v.includes(hint) || t.includes(hint);
                });
                if (matched) break;
            }
            if (matched) {
                goalInput.value = matched.value;
            }
        } else {
            goalInput.value = (packMeta && packMeta.isWaitlist) ? targetLabel : ('Selected Package: ' + targetLabel);
        }
    };

    const buildLocalScanSummary = () => {
        const parts = [];
        try {
            const rawDossier = localStorage.getItem('gm_candidate_dossier_v1');
            if (rawDossier) {
                const d = JSON.parse(rawDossier);
                if (d && d.code) parts.push('Lab code: ' + d.code);
                if (d && d.weakestSkill) parts.push('Weakest skill: ' + d.weakestSkill);
            }
        } catch (_) {}
        try {
            const rawScan = localStorage.getItem('gm_last_essay_scan');
            if (rawScan) {
                const s = JSON.parse(rawScan);
                if (s && typeof s === 'object') {
                    const scanBits = [];
                    if (s.cefrLevel || s.cefr) scanBits.push(s.cefrLevel || s.cefr);
                    if (s.ieltsBand || s.band) scanBits.push('Band ' + (s.ieltsBand || s.band));
                    if (typeof s.ceilingScore === 'number') scanBits.push(s.ceilingScore + '/100');
                    if (typeof s.wordCount === 'number' && s.wordCount > 0) scanBits.push(s.wordCount + ' words');
                    if (scanBits.length) parts.push('Essay scan: ' + scanBits.join(', '));
                    if (Array.isArray(s.missingCategories) && s.missingCategories.length) {
                        parts.push('Missing pillars: ' + s.missingCategories.join(', '));
                    }
                    if (typeof s.draftText === 'string' && s.draftText.trim()) {
                        parts.push('Draft excerpt: ' + s.draftText.trim().slice(0, 600));
                    }
                }
            }
        } catch (_) {}
        return parts.join(' | ');
    };

    const BADGE_COMMENTS_SVG = '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
    const BADGE_BAG_SVG = '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
    const DEFAULT_STRIPE_BTN_CLASS = 'px-4 py-2 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition whitespace-nowrap';
    let activeTierKey = '';

    const setEssayUploadVisible = (visible) => {
        const essayUploadGroup = document.getElementById('essay-upload-group');
        const essayDocUrlInput = document.getElementById('essay-doc-url');
        const essayDraftInput = document.getElementById('essay-draft');
        if (essayUploadGroup) {
            essayUploadGroup.classList.toggle('hidden', !visible);
        }
        if (!visible) {
            if (essayDocUrlInput) essayDocUrlInput.value = '';
            if (essayDraftInput) essayDraftInput.value = '';
        }
    };

    const scrollToDiagnosticCallBox = () => {
        const calTarget = document.getElementById('cal-booking-box') || document.getElementById('cpe-book') || document.getElementById('contact');
        const diagName = document.getElementById('diag-name');
        if (calTarget && window.location.hash !== '#enquiry-card') {
            calTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (diagName) {
            setTimeout(() => diagName.focus({ preventScroll: true }), 260);
        }
    };

    const applyPackagePrefill = (pkg, tierKey) => {
        const resolvedTier = resolvePackKey(tierKey, pkg);
        const packMeta = resolvedTier ? PACK_DETAILS[resolvedTier] : null;
        const displayPkg = (packMeta && packMeta.label) || pkg;
        if (!displayPkg) return;

        const goalInput = document.getElementById('goal');
        const goalLabel = document.getElementById('goal-label');
        const messageInput = document.getElementById('message');
        const messageLabel = document.getElementById('message-label');
        const subjectInput = document.querySelector('#contact-form input[name="_subject"]');
        const nameInput = document.getElementById('name');
        const formTitle = document.getElementById('enquiry-form-title') || document.getElementById('enquiry-card-heading');
        const formSubtitle = document.getElementById('enquiry-form-subtitle');
        const formBadge = document.getElementById('enquiry-form-badge');
        const pkgBanner = document.getElementById('selected-package-banner');
        const pkgNameEl = document.getElementById('selected-package-title') || document.getElementById('selected-package-name');
        const pkgNextStepEl = document.getElementById('selected-package-desc') || document.getElementById('selected-package-next-step');
        const stripeBtn = document.getElementById('selected-package-stripe-link');
        const submitBtn = document.getElementById('contact-submit-btn') || document.getElementById('submit-btn');
        const enquiryCard = document.getElementById('enquiry-card');
        const supportBanner = document.getElementById('billing-support-banner');

        if (supportBanner) {
            supportBanner.classList.add('hidden');
        }
        if (messageInput && messageInput.value.startsWith('[Help with a receipt')) {
            messageInput.value = '';
        }

        const isAudit = Boolean((packMeta && packMeta.isAudit) || resolvedTier === 'async_essay_audit_19' || resolvedTier === 'async_essay_audit_49');
        const isWaitlist = Boolean((packMeta && packMeta.isWaitlist) || resolvedTier === 'waitlist_free');
        setEssayUploadVisible(isAudit);

        const stripeUrl = (resolvedTier && STRIPE_PAYMENT_LINKS[resolvedTier]) || '';
        activeTierKey = resolvedTier || '';

        if (goalLabel) {
            goalLabel.textContent = isWaitlist
                ? 'Topic or Target Exam'
                : isAudit
                    ? 'Selected Essay Audit'
                    : 'Selected Package or Learning Goal';
        }
        if (messageLabel) {
            messageLabel.textContent = isWaitlist
                ? 'Your Question or Target Exam Details'
                : isAudit
                    ? 'Exam Type, Draft (Up to 350 Words) & Payment Preference (Stripe / Wise / PayPal)'
                    : 'Preferred Days/Times, Exam Goal & Payment Preference (Stripe / Wise / PayPal)';
        }

        if (goalInput) {
            setGoalFieldValue(goalInput, packMeta, displayPkg);
            goalInput.classList.add('ring-2', 'ring-emerald-400', 'border-emerald-400');
        }
        if (subjectInput) {
            subjectInput.value = isWaitlist ? 'General Enquiry: ' + displayPkg : 'Package / Audit Enquiry: ' + displayPkg;
        }
        if (formTitle) {
            formTitle.textContent = isWaitlist ? 'Ask a Question' : 'Selected: ' + displayPkg;
        }
        if (formSubtitle) {
            formSubtitle.textContent = (packMeta && packMeta.desc) || 'Complete your details below and I will reply personally within 24 hours.';
        }
        if (formBadge) {
            formBadge.className = 'inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-sm font-bold bg-white text-emerald-800 border border-emerald-200 mb-2';
            formBadge.innerHTML = isWaitlist
                ? BADGE_COMMENTS_SVG + ' Direct Question &bull; No Payment Required'
                : BADGE_BAG_SVG + ' Selected Option';
        }
        if (pkgBanner && pkgNameEl) {
            if (isWaitlist) {
                pkgBanner.classList.add('hidden');
            } else {
                pkgNameEl.textContent = displayPkg;
                if (pkgNextStepEl) {
                    pkgNextStepEl.textContent = (packMeta && packMeta.desc) || 'Enter your name, email, and time zone below. I will reply within 24 hours with your payment link and schedule.';
                }
                if (stripeBtn) {
                    if (stripeUrl) {
                        stripeBtn.href = stripeUrl;
                        stripeBtn.className = DEFAULT_STRIPE_BTN_CLASS + ' inline-flex items-center justify-center min-h-[44px]';
                        stripeBtn.textContent = (resolvedTier && STRIPE_BUTTON_LABELS[resolvedTier]) || 'Pay via Stripe \u2192';
                        if (resolvedTier) stripeBtn.setAttribute('data-tier', resolvedTier);
                        stripeBtn.classList.remove('hidden');
                    } else {
                        stripeBtn.href = '#';
                        stripeBtn.removeAttribute('data-tier');
                        stripeBtn.classList.add('hidden');
                    }
                }
                pkgBanner.classList.remove('hidden');
            }
        }
        if (submitBtn) {
            submitBtn.innerHTML = isWaitlist
                ? 'Send Question &rarr;'
                : isAudit
                    ? 'Send Essay Audit Request &rarr;'
                    : 'Request Schedule &amp; Payment Link &rarr;';
        }
        if (enquiryCard) {
            enquiryCard.classList.add('border-emerald-400', 'ring-2', 'ring-emerald-400/25');
            enquiryCard.classList.remove('border-slate-200');
        }
        if (messageInput) {
            messageInput.placeholder = isWaitlist
                ? 'Tell me your target exam or goal, current level, and time zone...'
                : isAudit
                    ? 'Tell me which exam (IELTS, C1, C2) or work text this is, share your Google Doc link or paste your draft (up to 350 words), and note if you prefer Stripe, Wise, or PayPal...'
                    : 'Let me know your target exam or goal, your time zone, preferred days/times, and if you prefer Stripe, Wise, or PayPal...';
        }
        setTimeout(() => {
            if (enquiryCard) {
                enquiryCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            if (nameInput) nameInput.focus({ preventScroll: true });
        }, 250);
    };

    const applyBillingSupportPrefill = () => {
        const goalInput = document.getElementById('goal');
        const goalLabel = document.getElementById('goal-label');
        const messageInput = document.getElementById('message');
        const messageLabel = document.getElementById('message-label');
        const subjectInput = document.querySelector('#contact-form input[name="_subject"]');
        const nameInput = document.getElementById('name');
        const formTitle = document.getElementById('enquiry-form-title') || document.getElementById('enquiry-card-heading');
        const formSubtitle = document.getElementById('enquiry-form-subtitle');
        const formBadge = document.getElementById('enquiry-form-badge');
        const pkgBanner = document.getElementById('selected-package-banner');
        const submitBtn = document.getElementById('contact-submit-btn') || document.getElementById('submit-btn');
        const enquiryCard = document.getElementById('enquiry-card');
        if (!enquiryCard) return;

        activeTierKey = '';
        setEssayUploadVisible(false);
        if (pkgBanner) pkgBanner.classList.add('hidden');
        if (formBadge) formBadge.classList.add('hidden');
        if (goalLabel) goalLabel.textContent = 'Support Request';
        if (messageLabel) messageLabel.textContent = 'Order Email & Support Details';

        if (goalInput) {
            if (goalInput.tagName === 'SELECT') {
                const matchOpt = Array.from(goalInput.options || []).find((o) =>
                    /receipt|refund|billing|general/i.test(o.value + ' ' + o.textContent)
                );
                if (matchOpt) goalInput.value = matchOpt.value;
            } else {
                goalInput.value = 'Help with a receipt, access code or refund';
            }
            goalInput.classList.add('ring-2', 'ring-emerald-400', 'border-emerald-400');
        }
        if (subjectInput) {
            subjectInput.value = 'Help with a receipt, access code or refund';
        }
        if (formTitle) {
            formTitle.textContent = 'Help with a receipt, access code or refund';
        }
        if (formSubtitle) {
            formSubtitle.textContent = 'Send your details below and I will reply personally within 24 hours.';
        }
        if (submitBtn) {
            submitBtn.innerHTML = 'Send message (I will reply within 24 hours) &rarr;';
        }

        const prefillTemplate = '[Help with a receipt, access code or refund]\nEmail used at checkout:\nWhat you bought (£19/£49 Essay Audit / Lesson Pack / £24 Gothic Course):\nHow can I help? ';
        if (messageInput && !messageInput.value.trim()) {
            messageInput.value = prefillTemplate;
        }

        const bannerHtml = '<span class="text-emerald-900 font-extrabold text-sm sm:text-base leading-relaxed">✓ Help with a receipt, access code or refund: send your details below and I will reply within 24 hours.</span>';
        let supportBanner = document.getElementById('billing-support-banner');
        if (!supportBanner) {
            supportBanner = document.createElement('div');
            supportBanner.id = 'billing-support-banner';
            supportBanner.setAttribute('role', 'status');
            supportBanner.setAttribute('aria-live', 'polite');
            supportBanner.className = 'mb-6 p-4 sm:p-5 rounded-2xl gs-bento-surface-sage border border-emerald-300 text-emerald-900 flex items-start gap-3';
            enquiryCard.insertBefore(supportBanner, enquiryCard.firstChild);
        }
        supportBanner.innerHTML = bannerHtml;
        supportBanner.classList.remove('hidden');

        enquiryCard.classList.add('border-emerald-400', 'ring-2', 'ring-emerald-400/25');
        enquiryCard.classList.remove('border-slate-200');

        setTimeout(() => {
            enquiryCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (nameInput) nameInput.focus({ preventScroll: true });
        }, 200);
    };

    const urlSupport = (urlParams.get('support') || '').toLowerCase();
    const urlPkg = urlParams.get('package');
    const urlOffer = (urlParams.get('offer') || '').toLowerCase();
    const urlTier = (urlParams.get('tier') || '').toLowerCase();
    if (urlSupport === 'billing' || urlSupport === 'refund' || urlSupport === 'access') {
        applyBillingSupportPrefill();
    } else if (urlOffer === 'free_diagnostic_15' || urlOffer === 'live_diagnostic_35' || urlTier === 'free_diagnostic_15' || urlTier === 'starter_session_35') {
        setTimeout(scrollToDiagnosticCallBox, 200);
    } else if (urlPkg) {
        applyPackagePrefill(urlPkg, urlTier);
    } else {
        const resolvedUrlKey = resolvePackKey(urlOffer || urlTier, '');
        if (resolvedUrlKey && PACK_DETAILS[resolvedUrlKey]) {
            applyPackagePrefill(PACK_DETAILS[resolvedUrlKey].label, resolvedUrlKey);
        }
    }

    document.querySelectorAll('a[href*="support=billing"], a[href*="support=refund"], a[href*="support=access"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const enquiryCard = document.getElementById('enquiry-card');
            if (enquiryCard) {
                e.preventDefault();
                try { history.replaceState(null, '', '?support=billing#enquiry-card'); } catch (_) {}
                applyBillingSupportPrefill();
            }
        });
    });

    const clearPackageBtn = document.getElementById('clear-package-btn');
    if (clearPackageBtn) {
        clearPackageBtn.addEventListener('click', () => {
            const goalInput = document.getElementById('goal');
            const goalLabel = document.getElementById('goal-label');
            const messageInput = document.getElementById('message');
            const messageLabel = document.getElementById('message-label');
            const subjectInput = document.querySelector('#contact-form input[name="_subject"]');
            const formTitle = document.getElementById('enquiry-form-title') || document.getElementById('enquiry-card-heading');
            const formSubtitle = document.getElementById('enquiry-form-subtitle');
            const formBadge = document.getElementById('enquiry-form-badge');
            const pkgBanner = document.getElementById('selected-package-banner');
            const stripeBtn = document.getElementById('selected-package-stripe-link');
            const submitBtn = document.getElementById('contact-submit-btn') || document.getElementById('submit-btn');
            const enquiryCard = document.getElementById('enquiry-card');

            if (goalInput) {
                if (goalInput.tagName === 'SELECT') {
                    goalInput.selectedIndex = 0;
                } else {
                    goalInput.value = '';
                }
                goalInput.classList.remove('ring-2', 'ring-emerald-400', 'border-emerald-400', 'ring-sky-400', 'border-sky-400');
            }
            if (goalLabel) goalLabel.textContent = 'What can I help you with?';
            if (messageLabel) messageLabel.textContent = 'Your Question or Details';
            if (subjectInput) subjectInput.value = 'New Student Enquiry (Website)';
            if (formTitle) formTitle.textContent = 'Ask a Question or Order a £19 Essay Audit';
            if (formSubtitle) formSubtitle.textContent = 'Leave a quick question below, select a coaching pack, or request a 48-hour written essay audit (£19 for 1 essay, £49 for 3).';
            if (formBadge) {
                formBadge.className = 'hidden items-center gap-1.5 px-3.5 py-1 rounded-full text-sm font-bold bg-white text-emerald-800 border border-emerald-200 mb-2';
            }
            activeTierKey = '';
            if (stripeBtn) {
                stripeBtn.href = '#';
                stripeBtn.className = DEFAULT_STRIPE_BTN_CLASS;
                stripeBtn.classList.add('hidden');
            }
            if (pkgBanner) pkgBanner.classList.add('hidden');
            setEssayUploadVisible(false);
            if (submitBtn) submitBtn.innerHTML = 'Send Message &rarr;';
            if (enquiryCard) {
                enquiryCard.classList.remove('border-emerald-400', 'ring-2', 'ring-emerald-400/25');
                enquiryCard.classList.add('border-slate-200');
            }
            if (messageInput) {
                messageInput.placeholder = 'Tell me your target exam or goal, current level, and time zone...';
            }
        });
    }

    // Bind new Option A [data-select-package] buttons and legacy [data-prefill-package] links
    document.querySelectorAll('[data-select-package]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const key = btn.getAttribute('data-select-package') || '';
            const resolved = resolvePackKey(key, '');
            const meta = resolved ? PACK_DETAILS[resolved] : null;
            if (meta) {
                e.preventDefault();
                applyPackagePrefill(meta.label, resolved);
            }
        });
    });

    document.querySelectorAll('[data-prefill-package]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pkg = btn.getAttribute('data-prefill-package');
            const tierKey = btn.getAttribute('data-tier') || btn.getAttribute('data-select-package') || '';
            if (pkg) {
                e.preventDefault();
                applyPackagePrefill(pkg, tierKey);
            }
        });
    });

    // Show/hide #essay-upload-group when a user manually chooses an Essay Audit option in <select id="goal">
    const goalSelectEl = document.getElementById('goal');
    if (goalSelectEl && goalSelectEl.tagName === 'SELECT') {
        goalSelectEl.addEventListener('change', () => {
            const val = (goalSelectEl.value || '').toLowerCase();
            const isAuditOpt = val.includes('audit') || val.includes('essay') || val.includes('£19') || val.includes('£49');
            setEssayUploadVisible(isAuditOpt);
        });
    }

    // Smooth-scroll to #cal-booking-box (only focus manual fallback input if already expanded)
    document.querySelectorAll('a[href="#cal-booking-box"]').forEach(link => {
        link.addEventListener('click', () => {
            const fallback = document.getElementById('cal-manual-fallback');
            const diagName = document.getElementById('diag-name');
            if (diagName && (!fallback || fallback.open)) {
                setTimeout(() => diagName.focus({ preventScroll: true }), 320);
            }
        });
    });

    /* ---------- Free 15-Min Diagnostic Call AJAX Form (#diagnostic-call-form) ---------- */
    const diagForm = document.getElementById('diagnostic-call-form');
    if (diagForm) {
        const attachScanToDiagForm = () => {
            const summary = buildLocalScanSummary();
            if (!summary) return;
            let hidden = diagForm.querySelector('input[name="diagnostic_scan_summary"]');
            if (!hidden) {
                hidden = document.createElement('input');
                hidden.type = 'hidden';
                hidden.name = 'diagnostic_scan_summary';
                diagForm.appendChild(hidden);
            }
            hidden.value = summary;
        };
        attachScanToDiagForm();

        diagForm.addEventListener('submit', async (e) => {
            if (typeof window.fetch !== 'function' || typeof window.FormData !== 'function') return;
            if (diagForm.dataset.submitting === 'true') {
                e.preventDefault();
                return;
            }
            if (typeof diagForm.checkValidity === 'function' && !diagForm.checkValidity()) {
                return;
            }
            e.preventDefault();

            attachScanToDiagForm();
            const submitBtn = document.getElementById('diag-submit-btn') || diagForm.querySelector('button[type="submit"]');
            const statusEl = document.getElementById('diag-form-status');
            const goalField = document.getElementById('diag-goal');
            const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Request Free 15-Min Call &rarr;';

            diagForm.dataset.submitting = 'true';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending request...';
            }
            if (statusEl) {
                statusEl.setAttribute('role', 'status');
                statusEl.setAttribute('aria-live', 'polite');
                statusEl.textContent = '';
                statusEl.className = 'hidden mt-3 text-sm font-semibold';
            }

            try {
                const response = await fetch(diagForm.action || 'https://formspree.io/f/mvkgrwvj', {
                    method: 'POST',
                    body: new FormData(diagForm),
                    headers: { 'Accept': 'application/json' }
                });

                if (!response.ok) {
                    let errorMessage = 'Something stopped the request from sending.';
                    try {
                        const payload = await response.json();
                        if (payload && Array.isArray(payload.errors) && payload.errors.length) {
                            errorMessage = payload.errors.map(err => err.message).filter(Boolean).join(' ');
                        }
                    } catch (_) {}
                    throw new Error(errorMessage);
                }

                const goalVal = (goalField && goalField.value.trim()) || 'free_15min_diagnostic_call';
                if (typeof window.trackFunnelEvent === 'function') {
                    window.trackFunnelEvent('diagnostic_call_requested', { goal: goalVal });
                }
                diagForm.reset();
                if (statusEl) {
                    statusEl.className = 'mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold';
                    statusEl.textContent = 'Request received. I will reply personally from Northern Ireland within 24 hours with 2 or 3 time options for your free 15-minute diagnostic call.';
                    statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            } catch (_) {
                if (statusEl) {
                    statusEl.className = 'mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-semibold';
                    statusEl.innerHTML = 'Your request was not sent yet, and your details above are still saved. Please try again in a moment, or email me directly at <a href="mailto:gareth@garethenglish.com?subject=Free%2015-Min%20Diagnostic%20Call%20Request" class="underline font-bold">gareth@garethenglish.com</a>.';
                }
            } finally {
                delete diagForm.dataset.submitting;
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHtml;
                }
            }
        });
    }

    /* ---------- General Enquiry & Essay Audit AJAX Form (#contact-form) ---------- */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('reset', () => {
            activeTierKey = '';
            setEssayUploadVisible(false);
        });
        contactForm.addEventListener('submit', async (e) => {
            if (typeof window.fetch !== 'function' || typeof window.FormData !== 'function') return;
            if (contactForm.dataset.submitting === 'true') {
                e.preventDefault();
                return;
            }
            if (typeof contactForm.checkValidity === 'function' && !contactForm.checkValidity()) {
                return;
            }
            e.preventDefault();

            const submitBtn = document.getElementById('contact-submit-btn') || document.getElementById('submit-btn') || contactForm.querySelector('button[type="submit"]');
            const formStatus = document.getElementById('form-status');
            const successBanner = document.getElementById('form-success-banner');
            const goalInput = document.getElementById('goal');
            const pkgBanner = document.getElementById('selected-package-banner');
            const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send Message &rarr;';

            contactForm.dataset.submitting = 'true';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
            }
            if (formStatus) {
                formStatus.setAttribute('role', 'status');
                formStatus.setAttribute('aria-live', 'polite');
                formStatus.textContent = '';
                formStatus.className = 'text-center text-sm font-semibold';
            }

            try {
                const response = await fetch(contactForm.action || 'https://formspree.io/f/mvkgrwvj', {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: { 'Accept': 'application/json' }
                });

                if (!response.ok) {
                    let errorMessage = 'Something stopped the form from sending.';
                    try {
                        const payload = await response.json();
                        if (payload && Array.isArray(payload.errors) && payload.errors.length) {
                            errorMessage = payload.errors.map(err => err.message).filter(Boolean).join(' ');
                        }
                    } catch (_) {}
                    throw new Error(errorMessage);
                }

                const submittedGoal = (goalInput && goalInput.value.trim()) || 'general_enquiry';
                const submittedTierKey = activeTierKey || resolvePackKey('', submittedGoal);
                const isAuditSubmission = submittedTierKey === 'async_essay_audit_19' ||
                    submittedTierKey === 'async_essay_audit_49' ||
                    /\b(?:written essay|async|audit)\b|\u00a319|\u00a349/i.test(submittedGoal);
                const tierStripeUrl = (submittedTierKey && STRIPE_PAYMENT_LINKS[submittedTierKey]) || '';
                const auditStripeUrl = submittedTierKey === 'async_essay_audit_49'
                    ? (STRIPE_PAYMENT_LINKS.async_essay_audit_49 || '')
                    : (STRIPE_PAYMENT_LINKS.async_essay_audit_19 || '');
                const stripeBtnLabel = (submittedTierKey && STRIPE_BUTTON_LABELS[submittedTierKey]) || 'Complete Payment on Stripe \u2192';

                if (typeof window.trackFunnelEvent === 'function') {
                    window.trackFunnelEvent('contact_enquiry_succeeded', { goal: submittedGoal });
                }
                contactForm.reset();
                activeTierKey = '';
                if (goalInput) {
                    goalInput.classList.remove('ring-2', 'ring-emerald-400', 'border-emerald-400', 'ring-sky-400', 'border-sky-400');
                }
                if (pkgBanner) pkgBanner.classList.add('hidden');
                if (successBanner) {
                    const successHeading = document.getElementById('form-success-heading');
                    const successCopy = document.getElementById('form-success-copy');
                    let successStripeWrap = document.getElementById('form-success-stripe-wrap');
                    if (!successStripeWrap) {
                        const bodyContainer = document.getElementById('form-success-body') || successBanner.querySelector('.text-sm') || successBanner;
                        successStripeWrap = document.createElement('div');
                        successStripeWrap.id = 'form-success-stripe-wrap';
                        successStripeWrap.className = 'hidden mt-3';
                        bodyContainer.appendChild(successStripeWrap);
                    }

                    if (isAuditSubmission && auditStripeUrl) {
                        if (successHeading) {
                            successHeading.textContent = 'Step 1 complete: your essay details are with me.';
                        }
                        if (successCopy) {
                            successCopy.textContent = 'Complete payment on Stripe below so I can begin marking right away and return your Google Doc within 48 hours.';
                        }
                        successStripeWrap.innerHTML =
                            '<a id="form-success-stripe-cta" href="' + auditStripeUrl + '" target="_blank" rel="noopener noreferrer" data-tier="' + (submittedTierKey || 'async_essay_audit_19') + '" class="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-sm transition">' +
                            'Step 2: ' + stripeBtnLabel + '</a>' +
                            '<p class="text-xs text-slate-600 mt-2">Opens Stripe checkout in a new tab. Prefer Wise or PayPal? Reply to your confirmation email instead.</p>';
                        successStripeWrap.classList.remove('hidden');
                    } else if (isAuditSubmission) {
                        if (successHeading) {
                            successHeading.textContent = 'Essay audit request received.';
                        }
                        if (successCopy) {
                            successCopy.textContent = 'I have received your details and will reply personally within 24 hours with your Stripe, Wise, or PayPal payment link and return your marked Google Doc inside 48 hours.';
                        }
                        successStripeWrap.innerHTML = '';
                        successStripeWrap.classList.add('hidden');
                    } else if (tierStripeUrl) {
                        if (successHeading) {
                            successHeading.textContent = 'Thank you. Your enquiry has been sent.';
                        }
                        if (successCopy) {
                            successCopy.textContent = 'I will reply personally within 24 hours to confirm your schedule. If you already want to reserve your spot now, you can pay directly on Stripe below.';
                        }
                        successStripeWrap.innerHTML =
                            '<a id="form-success-stripe-cta" href="' + tierStripeUrl + '" target="_blank" rel="noopener noreferrer" data-tier="' + submittedTierKey + '" class="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-sm transition">' +
                            stripeBtnLabel + '</a>' +
                            '<p class="text-xs text-slate-600 mt-2">Optional instant checkout via Stripe. Prefer Wise, PayPal, or confirming times first? Just wait for my email reply.</p>';
                        successStripeWrap.classList.remove('hidden');
                    } else {
                        if (successHeading) {
                            successHeading.textContent = 'Thank you. Your message has been sent.';
                        }
                        if (successCopy) {
                            successCopy.textContent = 'I have received your enquiry and will reply personally from Northern Ireland within 24 hours with your study plan or payment link.';
                        }
                        successStripeWrap.innerHTML = '';
                        successStripeWrap.classList.add('hidden');
                    }

                    successBanner.classList.remove('hidden');
                    setTimeout(() => {
                        successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 100);
                } else if (formStatus) {
                    formStatus.textContent = isAuditSubmission
                        ? 'Essay audit request received. I will reply personally within 24 hours with your payment link and return your marked Google Doc within 48 hours.'
                        : 'Thank you. Your message has been sent. I will reply personally from Northern Ireland within 24 hours.';
                    formStatus.className = 'mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold';
                }
            } catch (err) {
                if (formStatus) {
                    formStatus.className = 'mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-semibold';
                    formStatus.innerHTML = 'Your message was not sent yet, and your text above is still saved. Please try again in a moment, or email me directly at <a href="mailto:gareth@garethenglish.com?subject=Website%20Enquiry" class="underline font-bold">gareth@garethenglish.com</a>.';
                }
            } finally {
                delete contactForm.dataset.submitting;
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHtml;
                }
            }
        });
    }
})();

/* === INTERACTIVE WRITING MARKUP SUITE ===
   Decoupled into writing-feedback.js and dedicated to how-i-mark.html
   for optimal landing page performance and modular architecture. === */
(() => {
  'use strict';
  const REDPEN_DATA = {
    ielts: {
      formula: 'Rather than + V-ing ..., Subject + ought to + Verb, thereby + V-ing ...',
      beforeLabel: 'Student draft',
      beforeMeta: 'Everyday Phrasing',
      beforeHtml: '&ldquo;Universities should focus more on practical skills instead of just theory, because this will help graduates find jobs much faster after they leave.&rdquo;',
      beforeNote: 'Relies on repetitive causal links (\u2018because this will help\u2019) and flat clause rhythm.',
      afterLabel: 'How I\u2019d improve it',
      afterMeta: 'C1 / Band 8.0 Standard',
      afterHtml: '&ldquo;<span class="bg-emerald-50 text-emerald-950 font-bold px-1 rounded">Rather than prioritising abstract theory</span>, universities ought to <span class="bg-emerald-50 text-emerald-950 font-bold px-1 rounded">anchor their curricula in practical training</span>, <span class="bg-emerald-50 text-emerald-950 font-bold px-1 rounded">thereby equipping graduates</span> to navigate an increasingly competitive job market.&rdquo;',
      tags: ['Fronted Contrast', 'Participle Clause', 'Precise Collocation']
    },
    part4: {
      formula: 'have / had + NO + INTENTION + of + V-ing (3\u20136 words \u2022 Keyword unchanged)',
      beforeLabel: 'Student draft',
      beforeMeta: 'Keyword: INTENTION',
      beforeHtml: '<span class="line-through text-slate-400">Sarah</span> <strong class="text-rose-700 not-italic">refused to apologise</strong> <span class="line-through text-slate-400">for the mistake she had made.</span><br><span class="text-sm font-mono text-slate-500 not-italic mt-1.5 block">Gap: Sarah ________________________ for the mistake she had made.</span>',
      beforeNote: 'Cross out the repeated words first: only \u201crefused to apologise\u201d (Past Simple) needs to be rewritten.',
      afterLabel: 'How I\u2019d improve it',
      afterMeta: '2/2 Marks \u2022 5 Words',
      afterHtml: 'Sarah <span class="bg-emerald-50 text-emerald-950 font-bold px-1.5 py-0.5 rounded border border-emerald-200 not-italic">had no INTENTION of apologising</span> for the mistake she had made.',
      tags: ['Repeated Words Crossed Out', 'Keyword Unchanged', 'Past Simple Harmony']
    },
    spoken: {
      formula: 'What + Clause + is + Noun Phrase (Emphatic What-Cleft)',
      beforeLabel: 'What you said in our conversation',
      beforeMeta: 'First-Pass Spoken Phrasing',
      beforeHtml: '&ldquo;In our clinic, the problem is that the new staff don\u2019t want to take responsibility when a patient complains, and it makes me very frustrated.&rdquo;',
      beforeNote: 'Stringing clauses together with \u2018and it makes me...\u2019 dilutes your point when speaking in meetings or discussions.',
      afterLabel: 'Live conversation upgrade',
      afterMeta: 'C1 / Executive Precision',
      afterHtml: '&ldquo;<span class="bg-emerald-50 text-emerald-950 font-bold px-1 rounded">What really holds the clinic back is</span> a <span class="bg-emerald-50 text-emerald-950 font-bold px-1 rounded">reluctance among newer staff to take ownership</span> when a patient raises a complaint.&rdquo;',
      tags: ['Live Conversation Review', 'What-Cleft Opening', 'Precise Collocation']
    }
  };

  let redpenRevealed = true;

  function setRedpenReveal(show) {
    redpenRevealed = show;
    const body = document.getElementById('redpen-after-body');
    const mask = document.getElementById('redpen-after-mask');
    const btn = document.getElementById('redpen-reveal-btn');
    if (!body || !mask || !btn) return;
    body.classList.toggle('hidden', !show);
    mask.classList.toggle('hidden', show);
    btn.setAttribute('aria-expanded', String(show));
    btn.innerHTML = show ? '<span>Try it yourself first</span>' : '<span>Show my version</span>';
  }

  function switchRedpenTab(key, maskFirst) {
    const item = REDPEN_DATA[key];
    if (!item) return;
    ['ielts', 'part4', 'spoken'].forEach((k) => {
      const tab = document.getElementById('redpen-tab-' + k);
      if (!tab) return;
      const active = k === key;
      tab.setAttribute('aria-selected', String(active));
      tab.className = active
        ? 'min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer'
        : 'min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer';
    });

    const elFormula = document.getElementById('redpen-formula');
    const elBeforeLabel = document.getElementById('redpen-before-label');
    const elBeforeMeta = document.getElementById('redpen-before-meta');
    const elBeforeText = document.getElementById('redpen-before-text');
    const elBeforeNote = document.getElementById('redpen-before-note');
    const elAfterLabel = document.getElementById('redpen-after-label');
    const elAfterMeta = document.getElementById('redpen-after-meta');
    const elAfterText = document.getElementById('redpen-after-text');
    const elTags = document.getElementById('redpen-tags');

    if (elFormula) elFormula.textContent = item.formula;
    if (elBeforeLabel) {
      elBeforeLabel.textContent = '';
      const dot = document.createElement('span');
      dot.className = 'w-2 h-2 rounded-full bg-[#a63226]';
      elBeforeLabel.appendChild(dot);
      elBeforeLabel.appendChild(document.createTextNode(' ' + item.beforeLabel));
    }
    if (elBeforeMeta) elBeforeMeta.textContent = item.beforeMeta;
    if (elBeforeText) elBeforeText.innerHTML = item.beforeHtml;
    if (elBeforeNote) elBeforeNote.textContent = item.beforeNote;
    if (elAfterLabel) {
      elAfterLabel.textContent = '';
      const dot = document.createElement('span');
      dot.className = 'w-2 h-2 rounded-full bg-[#175943]';
      elAfterLabel.appendChild(dot);
      elAfterLabel.appendChild(document.createTextNode(' ' + item.afterLabel));
    }
    if (elAfterMeta) elAfterMeta.textContent = item.afterMeta;
    if (elAfterText) elAfterText.innerHTML = item.afterHtml;
    if (elTags) {
      elTags.textContent = '';
      item.tags.forEach((t) => {
        const span = document.createElement('span');
        span.className = 'px-3 py-1 rounded-full font-semibold bg-white text-slate-800';
        span.textContent = t;
        elTags.appendChild(span);
      });
    }
    if (typeof maskFirst === 'boolean') {
      setRedpenReveal(!maskFirst);
    }
  }

  document.querySelectorAll('[data-redpen-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchRedpenTab(btn.getAttribute('data-redpen-tab'), false);
    });
  });

  document.querySelectorAll('[data-redpen-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      switchRedpenTab(link.getAttribute('data-redpen-jump'), true);
    });
  });

  const revealBtn = document.getElementById('redpen-reveal-btn');
  if (revealBtn) {
    revealBtn.addEventListener('click', () => setRedpenReveal(!redpenRevealed));
  }
  const unmaskBtn = document.getElementById('redpen-unmask-btn');
  if (unmaskBtn) {
    unmaskBtn.addEventListener('click', () => setRedpenReveal(true));
  }

  window.switchResourceTab = function switchResourceTab(tabKey) {
    const keys = ['modules', 'games', 'guides'];
    keys.forEach((key) => {
      const btn = document.getElementById('res-tab-' + key);
      const panel = document.getElementById('res-panel-' + key);
      const isActive = key === tabKey;
      if (btn) {
        btn.setAttribute('aria-selected', String(isActive));
        btn.className = isActive
          ? 'res-tab-btn px-4 py-2 rounded-xl text-sm font-bold transition-all bg-white text-slate-900 shadow-sm cursor-pointer'
          : 'res-tab-btn px-4 py-2 rounded-xl text-sm font-bold transition-all text-slate-600 hover:text-slate-900 cursor-pointer';
      }
      if (panel) {
        panel.classList.toggle('hidden', !isActive);
      }
    });
  };

  window.filterLabs = function filterLabs(level, btn) {
    document.querySelectorAll('.lab-filter-btn, #exam-lab .filter-btn').forEach(function(b) {
      b.classList.remove('active', 'bg-brand-600', 'text-white', 'shadow-sm');
      if (b.classList.contains('lab-filter-btn')) {
        b.classList.add('bg-white', 'text-slate-600', 'border', 'border-slate-200');
      }
    });
    if (btn) {
      btn.classList.add('active');
      if (btn.classList.contains('lab-filter-btn')) {
        btn.classList.remove('bg-white', 'text-slate-600', 'border', 'border-slate-200');
        btn.classList.add('bg-brand-600', 'text-white', 'shadow-sm');
      }
    }

    document.querySelectorAll('.lab-card').forEach(function(card) {
      const cardLevel = card.getAttribute('data-level') || '';
      if (level === 'all' || cardLevel === level || cardLevel.indexOf(level) !== -1) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  };

  // Automatically switch to the matching tab when navigating to #exam-lab or #interactive-tools
  document.querySelectorAll('a[href="#exam-lab"]').forEach(function(link) {
    link.addEventListener('click', function() {
      if (typeof window.switchResourceTab === 'function') window.switchResourceTab('modules');
    });
  });
  document.querySelectorAll('a[href="#interactive-tools"]').forEach(function(link) {
    link.addEventListener('click', function() {
      if (typeof window.switchResourceTab === 'function') window.switchResourceTab('games');
    });
  });

  if (window.location.hash === '#interactive-tools') {
    window.switchResourceTab('games');
  } else if (window.location.hash === '#study-guides') {
    window.switchResourceTab('guides');
  }
})();

// Live Cal.com inline embed for the Free 15-Minute Diagnostic Call
var CAL_FREE_15_URL = 'gareth-montgomery-jgaefz/15min';
(function() {
  const calEl = document.getElementById('my-cal-inline');
  const fallbackCard = document.getElementById('cal-fallback-card');
  const loadingPlaceholder = document.getElementById('cal-loading-placeholder');
  if (!calEl) return;

  if (!CAL_FREE_15_URL) {
    calEl.classList.add('hidden');
    if (fallbackCard) fallbackCard.classList.add('hidden');
    if (loadingPlaceholder) loadingPlaceholder.classList.add('hidden');
    return;
  }

  calEl.classList.remove('hidden', 'pointer-events-none');
  calEl.classList.add('pointer-events-auto');

  let calLoaded = false;

  function initCalEmbed() {
    if (calLoaded) return;
    calLoaded = true;
    calEl.classList.remove('pointer-events-none');
    calEl.classList.add('pointer-events-auto');

    (function (C, A, L) {
      let p = function (a, ar) { a.q.push(ar); };
      let d = C.document;
      C.Cal = C.Cal || function () {
        let cal = C.Cal;
        let ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement("script")).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () { p(api, arguments); };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ["initNamespace", namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    Cal("init", { origin: "https://app.cal.com" });
    var calConfig = { layout: "month_view", theme: "light" };
    try {
      var aiRef = sessionStorage.getItem('gm_ai_referrer') || localStorage.getItem('gm_ai_referrer') || '';
      var lastTool = localStorage.getItem('gm_last_free_tool') || '';
      if (aiRef) {
        calConfig.utm_source = aiRef;
        calConfig.utm_medium = 'ai_referral';
      }
      if (lastTool) {
        calConfig.utm_content = lastTool;
      }
    } catch (_) {}
    Cal("inline", {
      elementOrSelector: "#my-cal-inline",
      calLink: CAL_FREE_15_URL,
      layout: "month_view",
      config: calConfig
    });
    Cal("ui", {
      theme: "light",
      cssVarsPerTheme: {
        light: { "cal-brand": "#151614" }
      },
      hideEventTypeDetails: true,
      layout: "month_view"
    });
    Cal("on", {
      action: "bookingSuccessful",
      callback: function(e) {
        try {
          if (typeof window.trackFunnelEvent === 'function') {
            window.trackFunnelEvent('cal_booking_successful', {
              eventType: 'free_15min_diagnostic',
              detail: (e && e.detail && e.detail.data && e.detail.data.eventType && e.detail.data.eventType.slug) || '15min'
            });
          } else if (typeof window.__gmEnqueueGoatCounter === 'function') {
            window.__gmEnqueueGoatCounter('booking: cal_booking_successful (15min)', 'Cal.com Booking Successful');
          }
        } catch (_) {}
      }
    });

    const checkState = function() {
      const iframe = calEl.querySelector('iframe');
      const inlineEl = calEl.querySelector('cal-inline');
      const isReady = (inlineEl && inlineEl.getAttribute('loading') === 'done') || (iframe && iframe.getAttribute('src'));
      if (iframe && !iframe.getAttribute('title')) {
        iframe.setAttribute('title', 'Book a Free 15-Minute Diagnostic Call with Gareth Montgomery');
      }
      if (isReady) {
        calEl.classList.remove('pointer-events-none');
        calEl.classList.add('pointer-events-auto');
        if (loadingPlaceholder) loadingPlaceholder.classList.add('hidden');
        if (fallbackCard) fallbackCard.style.display = 'none';
      }
    };

    const mutationObserver = new MutationObserver(checkState);
    mutationObserver.observe(calEl, { childList: true, subtree: true, attributes: true, attributeFilter: ['loading', 'src'] });
    checkState();
  }

  if ('IntersectionObserver' in window) {
    const viewportObserver = new IntersectionObserver(function(entries) {
      if (entries[0].isIntersecting) {
        initCalEmbed();
        viewportObserver.disconnect();
      }
    }, { rootMargin: '400px 0px' });
    viewportObserver.observe(calEl);
  } else {
    initCalEmbed();
  }
})();
