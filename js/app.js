// ═══════════════════════════════════════════════════════════════════
// ═══ JAYYID JIDDAN — LIVING LUXURY PORTFOLIO ENGINE (v4) ═══
// ═══════════════════════════════════════════════════════════════════

const isTouch = window.matchMedia('(pointer: coarse)').matches;

// ─── 1. SUBTLE AMBIENT AURORA DUST CANVAS (NO JAGGED LIGHTNING) ───
(function initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let active = true;
    let w = 0, h = 0;

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = isTouch ? 14 : 26;
    const motes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.5,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -Math.random() * 0.16 - 0.03,
        alpha: Math.random() * 0.28 + 0.06,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.012 + 0.004,
        emerald: Math.random() > 0.25
    }));

    document.addEventListener('visibilitychange', () => {
        active = !document.hidden;
        if (active) requestAnimationFrame(draw);
    });

    function draw() {
        if (!active) return;
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < motes.length; i++) {
            const m = motes[i];
            m.x += m.vx;
            m.y += m.vy;
            m.phase += m.speed;

            if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
            if (m.x < -10) m.x = w + 10;
            if (m.x > w + 10) m.x = -10;

            const a = m.alpha * (0.65 + Math.sin(m.phase) * 0.35);
            ctx.fillStyle = m.emerald ? `rgba(0, 255, 163, ${a})` : `rgba(148, 163, 184, ${a})`;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
            ctx.fill();
        }
        requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
})();

// ─── 2. REAL-TIME SUMATERA UTARA TELEMETRY CLOCK ───
function initLocalClock() {
    const el = document.getElementById('local-clock');
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    if (!el) return;

    const update = () => {
        try {
            const timeStr = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Jakarta',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            }).format(new Date());
            el.textContent = `${timeStr} WIB`;
        } catch {
            el.textContent = 'UTC+7 WIB';
        }
    };
    update();
    setInterval(update, 1000);
}

// ─── 3. PRECISION RETICLE CURSOR & MAGNETIC INTERACTIONS (DESKTOP) ───
let setupInteractiveEnhancements = () => {};

(function initCursorAndSpotlight() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');

    // Mobile Scroll-Focus Observer (Replaces Hover on Touchscreens!)
    const mobileFocusObs = isTouch
        ? new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                entry.target.classList.toggle('mobile-in-focus', entry.isIntersecting);
            });
        }, { rootMargin: '-25% 0px -25% 0px', threshold: 0.15 })
        : null;

    if (!isTouch && dot && ring) {
        let mx = -100, my = -100, rx = -100, ry = -100;
        document.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        }, { passive: true });

        (function tickCursor() {
            rx += (mx - rx) * 0.16;
            ry += (my - ry) * 0.16;
            ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(tickCursor);
        })();
    }

    const onEnter = () => { dot?.classList.add('hover'); ring?.classList.add('hover'); };
    const onLeave = () => { dot?.classList.remove('hover'); ring?.classList.remove('hover'); };

    setupInteractiveEnhancements = () => {
        if (!isTouch) {
            document.querySelectorAll('a, button, .work-showcase-visual, .archive-row, .filter-chip').forEach(el => {
                if (el.dataset.cursorBound) return;
                el.dataset.cursorBound = '1';
                el.addEventListener('mouseenter', onEnter);
                el.addEventListener('mouseleave', onLeave);
            });

            // Radial Spotlight Border/Surface Tracking
            document.querySelectorAll('[data-spotlight]').forEach(card => {
                if (card.dataset.spotBound) return;
                card.dataset.spotBound = '1';
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
                    card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
                }, { passive: true });
            });

            // Subtle Magnetic Pull on Primary Buttons
            document.querySelectorAll('[data-magnetic]').forEach(btn => {
                if (btn.dataset.magBound) return;
                btn.dataset.magBound = '1';
                btn.addEventListener('mousemove', (e) => {
                    const r = btn.getBoundingClientRect();
                    const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
                    const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
                    btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
                });
                btn.addEventListener('mouseleave', () => {
                    btn.style.transform = '';
                });
            });
        } else if (mobileFocusObs) {
            document.querySelectorAll('[data-spotlight], .work-showcase-card').forEach(el => {
                if (el.dataset.mobileFocusBound) return;
                el.dataset.mobileFocusBound = '1';
                mobileFocusObs.observe(el);
            });
        }
    };
})();

// ─── 4. SCROLL REVEAL & NAVIGATION ACTIVE SPY ───
const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObs.unobserve(e.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

function setupScrollReveal() {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObs.observe(el));
}

function initScrollTelemetry() {
    const navbar = document.getElementById('navbar');
    const progress = document.getElementById('scroll-progress');
    const heroVideo = document.getElementById('hero-video');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const sy = window.scrollY;
            const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

            navbar?.classList.toggle('scrolled', sy > 36);
            if (progress) {
                progress.style.transform = `scaleX(${Math.min(sy / maxScroll, 1)})`;
            }
            if (!isTouch && heroVideo && sy < window.innerHeight * 1.2) {
                heroVideo.style.transform = `translate3d(0, ${sy * 0.22}px, 0) scale(1.03)`;
            }
            ticking = false;
        });
    }, { passive: true });

    // Pause hero video offscreen to save battery & GPU
    if (heroVideo) {
        new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) heroVideo.play().catch(() => {});
                else heroVideo.pause();
            });
        }, { threshold: 0.05 }).observe(heroVideo);
    }

    // Active Section Spy for Mobile Dock & Desktop Nav
    const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'contact'];
    const dockItems = document.querySelectorAll('.dock-item[data-dock-section]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    const spyObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            const dockTarget = id === 'skills' ? 'about' : id;

            dockItems.forEach(item => {
                item.classList.toggle('active', item.getAttribute('data-dock-section') === dockTarget);
            });
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        });
    }, { rootMargin: '-35% 0px -50% 0px', threshold: 0 });

    sections.forEach(secId => {
        const el = document.getElementById(secId);
        if (el) spyObs.observe(el);
    });
}

// ─── 5. HERO SCRAMBLE & STAT COUNTERS ───
function scrambleElementText(el, targetText, speed = 32) {
    if (!el || !targetText) return;
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';
    let iter = 0;
    clearInterval(el._scrambleIv);
    el._scrambleIv = setInterval(() => {
        el.textContent = targetText
            .split('')
            .map((ch, idx) => {
                if (ch === ' ') return ' ';
                if (idx < iter) return targetText[idx];
                return glyphs[Math.floor(Math.random() * glyphs.length)];
            })
            .join('');
        if (iter >= targetText.length) clearInterval(el._scrambleIv);
        iter += 0.6;
    }, speed);
}

function initCounters() {
    let statsAnimated = false;
    const statsRow = document.getElementById('stats-row');
    if (statsRow) {
        new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateStats();
            }
        }, { threshold: 0.3 }).observe(statsRow);
    }

    let gpaAnimated = false;
    const gpaEl = document.getElementById('gpa-number');
    if (gpaEl) {
        new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !gpaAnimated) {
                gpaAnimated = true;
                const start = performance.now();
                const tick = (now) => {
                    const p = Math.min((now - start) / 1600, 1);
                    const ease = 1 - Math.pow(1 - p, 4);
                    gpaEl.textContent = (3.52 * ease).toFixed(2);
                    if (p < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            }
        }, { threshold: 0.4 }).observe(gpaEl);
    }
}

function animateStats() {
    document.querySelectorAll('.stat-number').forEach(stat => {
        const target = parseFloat(stat.dataset.target || '0');
        const isDec = stat.dataset.decimal === 'true';
        const suffix = stat.dataset.suffix || '';
        const start = performance.now();
        const dur = 1500;
        function tick(now) {
            const p = Math.min((now - start) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 4);
            const val = isDec ? (target * ease).toFixed(2) : Math.round(target * ease);
            stat.textContent = `${val}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    });
}

// ─── 6. MOBILE MENU & SMOOTH NAVIGATION ───
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileOverlay = document.getElementById('mobile-overlay');

function closeMenu() {
    hamburger?.classList.remove('active');
    mobileMenu?.classList.remove('active');
    mobileOverlay?.classList.remove('active');
    document.body.style.overflow = '';
}
window.closeMenu = closeMenu;

hamburger?.addEventListener('click', () => {
    const willOpen = !mobileMenu.classList.contains('active');
    hamburger.classList.toggle('active', willOpen);
    mobileMenu.classList.toggle('active', willOpen);
    mobileOverlay.classList.toggle('active', willOpen);
    document.body.style.overflow = willOpen ? 'hidden' : '';
});
document.getElementById('mobile-menu-close')?.addEventListener('click', closeMenu);
mobileOverlay?.addEventListener('click', closeMenu);
document.getElementById('mobile-admin-btn')?.addEventListener('click', () => {
    closeMenu();
    window.adminPanel?.open();
});
document.getElementById('footer-admin-btn')?.addEventListener('click', () => {
    window.adminPanel?.open();
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#admin') return;
        e.preventDefault();
        closeMenu();
        if (href === '#hero' || href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ─── 7. UTILITIES & TOAST ───
function escapeHtml(str = '') {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function splitTechStack(raw = '') {
    return String(raw)
        .split(/[,·•|/]+/)
        .map(s => s.trim())
        .filter(Boolean);
}

window.showToast = function(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._hideTimer);
    t._hideTimer = setTimeout(() => t.classList.remove('show'), 3000);
};

window.copyToClipboard = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        window.showToast(`${I18n.t('toast.copied')} ✓`);
    });
};

// ─── 8. PROFILE IMAGE RENDERER ───
window.renderProfileImage = function() {
    const frame = document.getElementById('about-image-frame');
    if (!frame) return;
    const customImg = DataManager.getProfileImage();
    const src = customImg || 'images/profile/Jaydan.png';
    frame.innerHTML = `<img src="${src}" alt="Jayyid Jiddan" loading="lazy">`;
};

// ─── 9. LIVING WORKS & ACTIVITY HUB (FILTERABLE + DUAL VIEW MODES) ───
let activeFilter = 'all';
let activeViewMode = 'showcase'; // 'showcase' | 'archive'
let currentOpenProjectId = null;

function updateWorkCounters(allProjects) {
    const total = allProjects.length;
    const countApp = allProjects.filter(p => I18n.localizeProject(p).resolvedCategory === 'app').length;
    const countWork = allProjects.filter(p => I18n.localizeProject(p).resolvedCategory === 'work').length;
    const countAct = allProjects.filter(p => I18n.localizeProject(p).resolvedCategory === 'activity').length;

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('nav-works-count', total);
    setTxt('hero-works-count', total);
    setTxt('count-all', total);
    setTxt('count-app', countApp);
    setTxt('count-work', countWork);
    setTxt('count-activity', countAct);

    const statWorks = document.getElementById('stat-works-number');
    if (statWorks) {
        statWorks.dataset.target = String(total);
        statWorks.textContent = String(total);
    }

    // Update Live Activity Pulse Bar with newest / ongoing entry
    const ongoing = allProjects.find(p => p.status === 'ONGOING' || p.status === 'DEV');
    const latest = ongoing || allProjects[0];
    if (latest) {
        const loc = I18n.localizeProject(latest);
        setTxt('pulse-project-name', loc.title);
        setTxt('pulse-project-meta', `· ${loc.resolvedCategoryLabel} (${loc.resolvedPeriod})`);
        const pulseBtn = document.getElementById('pulse-action-btn');
        if (pulseBtn) {
            pulseBtn.onclick = () => window.openFullscreenProject(loc.id);
        }
    }
}

window.renderProjects = function() {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    const rawProjects = DataManager.getProjects();
    updateWorkCounters(rawProjects);

    const localized = rawProjects.map(p => I18n.localizeProject(p));
    const filtered = activeFilter === 'all'
        ? localized
        : localized.filter(p => p.resolvedCategory === activeFilter);

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="works-empty-state">
                <p>${escapeHtml(I18n.t('works.empty'))}</p>
            </div>`;
        return;
    }

    if (activeViewMode === 'archive') {
        let rowsHtml = '<div class="works-archive-list">';
        filtered.forEach((p, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const stackPreview = splitTechStack(p.stack).slice(0, 3).join(' · ');
            const statusClass = (p.status || 'LIVE').toLowerCase();
            const thumbHtml = p.image
                ? `<img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy">`
                : `<span class="archive-monogram">${escapeHtml(p.title.slice(0, 2).toUpperCase())}</span>`;

            rowsHtml += `
            <article class="archive-row reveal" onclick="openFullscreenProject('${p.id}')">
                <span class="archive-idx">${num}</span>
                <div class="archive-thumb">${thumbHtml}</div>
                <div class="archive-main">
                    <h3 class="archive-title">${escapeHtml(p.title)}</h3>
                    <span class="archive-sub">${escapeHtml(p.resolvedCategoryLabel)} · ${escapeHtml(p.resolvedRole)}</span>
                </div>
                <div class="archive-stack">${escapeHtml(stackPreview)}</div>
                <div class="archive-period">${escapeHtml(p.resolvedPeriod)}</div>
                <div class="archive-status-col">
                    <span class="status-pill status-${statusClass}"><span class="status-dot-mini"></span>${escapeHtml(p.resolvedStatusLabel)}</span>
                </div>
                <div class="archive-arrow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                </div>
            </article>`;
        });
        rowsHtml += '</div>';
        container.innerHTML = rowsHtml;
    } else {
        // Grand Editorial Showcase Mode
        let html = '<div class="works-showcase-list">';
        filtered.forEach((p, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isReversed = idx % 2 !== 0 ? 'is-reversed' : '';
            const statusClass = (p.status || 'LIVE').toLowerCase();
            const stackItems = splitTechStack(p.stack).slice(0, 5)
                .map(s => `<span class="tech-chip">${escapeHtml(s)}</span>`).join('');
            const topicTags = (p.tags || []).slice(0, 3)
                .map(t => `<span class="topic-tag">#${escapeHtml(t)}</span>`).join('');

            const visualInner = p.image
                ? `<img src="${p.image}" alt="" class="work-visual-ambient" aria-hidden="true" loading="lazy">
                   <img src="${p.image}" alt="${escapeHtml(p.title)}" class="work-visual-img" loading="lazy">`
                : `<div class="work-visual-monogram">
                       <span class="monogram-index">${num}</span>
                       <span class="monogram-letters">${escapeHtml(p.title.slice(0, 3).toUpperCase())}</span>
                   </div>`;

            const liveBtn = p.liveUrl
                ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-work-ghost" onclick="event.stopPropagation()">
                       <span>${escapeHtml(I18n.t('works.btnLive'))}</span>
                       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                   </a>`
                : '';

            html += `
            <article class="work-showcase-card ${isReversed} reveal" data-spotlight data-project-id="${p.id}">
                <div class="work-showcase-visual" onclick="openFullscreenProject('${p.id}')">
                    <div class="work-visual-topbar">
                        <span class="browser-dots"><i></i><i></i><i></i></span>
                        <span class="visual-cat-tag">${escapeHtml(p.resolvedCategoryLabel)}</span>
                    </div>
                    <div class="work-visual-stage">
                        ${visualInner}
                        <div class="work-visual-hover">
                            <span class="hover-pill">
                                <span>${escapeHtml(I18n.t('works.btnCaseStudy'))}</span>
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                            </span>
                        </div>
                    </div>
                </div>

                <div class="work-showcase-body">
                    <div class="work-meta-header">
                        <span class="work-index-num">${num}</span>
                        <span class="status-pill status-${statusClass}">
                            <span class="status-dot-mini"></span>
                            ${escapeHtml(p.resolvedStatusLabel)}
                        </span>
                        <span class="work-period-label">${escapeHtml(p.resolvedPeriod)}</span>
                    </div>

                    <h3 class="work-title" onclick="openFullscreenProject('${p.id}')">${escapeHtml(p.title)}</h3>
                    <div class="work-role-line">${escapeHtml(p.resolvedRole)}</div>

                    <p class="work-desc">${escapeHtml(p.resolvedDescription)}</p>

                    <div class="work-tech-row">${stackItems}</div>
                    ${topicTags ? `<div class="work-topics-row">${topicTags}</div>` : ''}

                    <div class="work-actions-row">
                        <button type="button" class="btn-work-primary" onclick="openFullscreenProject('${p.id}')">
                            <span>${escapeHtml(I18n.t('works.btnCaseStudy'))}</span>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                        </button>
                        ${liveBtn}
                    </div>
                </div>
            </article>`;
        });
        html += '</div>';
        container.innerHTML = html;
    }

    setupScrollReveal();
    setupInteractiveEnhancements();
};

// Filter & View Mode Bindings
document.querySelectorAll('#works-filters .filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        document.querySelectorAll('#works-filters .filter-chip').forEach(b => b.classList.toggle('active', b === btn));
        window.renderProjects();
    });
});

document.querySelectorAll('.works-view-toggle .view-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        activeViewMode = btn.getAttribute('data-view-mode') || 'showcase';
        document.querySelectorAll('.works-view-toggle .view-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
        window.renderProjects();
    });
});

// ─── 10. FULLSCREEN CASE STUDY + TOUCH SWIPE STAGE + ZOOM LIGHTBOX ───
let stageMediaList = [];
let stageIndex = 0;

function updateStageSlide(idx) {
    if (!stageMediaList.length) return;
    stageIndex = (idx + stageMediaList.length) % stageMediaList.length;
    const src = stageMediaList[stageIndex];

    const mainImg = document.getElementById('fs-main-img');
    const blurImg = document.getElementById('fs-stage-blur');
    const counter = document.getElementById('fs-stage-counter');
    if (mainImg) mainImg.src = src;
    if (blurImg) blurImg.src = src;
    if (counter) counter.textContent = `${stageIndex + 1} / ${stageMediaList.length}`;

    document.querySelectorAll('#fs-thumb-strip .fs-thumb-btn').forEach((b, i) => {
        b.classList.toggle('active', i === stageIndex);
    });

    const showNav = stageMediaList.length > 1;
    const prevBtn = document.getElementById('fs-stage-prev');
    const nextBtn = document.getElementById('fs-stage-next');
    if (prevBtn) prevBtn.style.display = showNav ? 'flex' : 'none';
    if (nextBtn) nextBtn.style.display = showNav ? 'flex' : 'none';
}

function renderStageControls() {
    const stageWrap = document.getElementById('fs-stage-wrap');
    const strip = document.getElementById('fs-thumb-strip');
    if (!stageWrap || !strip) return;

    if (stageMediaList.length === 0) {
        stageWrap.style.display = 'none';
        return;
    }
    stageWrap.style.display = 'block';

    if (stageMediaList.length > 1) {
        strip.style.display = 'flex';
        strip.innerHTML = stageMediaList.map((src, i) => `
            <button type="button" class="fs-thumb-btn ${i === stageIndex ? 'active' : ''}" onclick="setStageSlide(${i})">
                <img src="${src}" alt="Slide ${i + 1}" loading="lazy">
            </button>
        `).join('');
    } else {
        strip.style.display = 'none';
        strip.innerHTML = '';
    }
    updateStageSlide(stageIndex);
}
window.setStageSlide = updateStageSlide;

window.openFullscreenProject = async function(id) {
    const all = DataManager.getProjects();
    const pIdx = all.findIndex(x => x.id === id);
    if (pIdx === -1) return;

    currentOpenProjectId = id;
    const p = I18n.localizeProject(all[pIdx]);
    const overlay = document.getElementById('project-fullscreen-overlay');
    const scrollArea = document.getElementById('project-fs-scrollarea');
    if (!overlay) return;

    // Populate Header & Specs Immediately
    document.getElementById('fs-index-pill').textContent = String(pIdx + 1).padStart(2, '0');
    const statusClass = (p.status || 'LIVE').toLowerCase();
    document.getElementById('fs-status').innerHTML = `
        <span class="status-pill status-${statusClass}">
            <span class="status-dot-mini"></span>
            ${escapeHtml(p.resolvedStatusLabel)}
        </span>`;

    document.getElementById('fs-cat-badge').textContent = p.resolvedCategoryLabel;
    document.getElementById('fs-period-badge').textContent = p.resolvedPeriod;
    document.getElementById('fs-title').textContent = p.title;
    document.getElementById('fs-tags').innerHTML = (p.tags || [])
        .map(t => `<span class="topic-tag">#${escapeHtml(t)}</span>`).join('');

    document.getElementById('fs-description').textContent = p.resolvedDescription;
    document.getElementById('fs-meta-cat').textContent = p.resolvedCategoryLabel;
    document.getElementById('fs-meta-period').textContent = p.resolvedPeriod;
    document.getElementById('fs-meta-role').textContent = p.resolvedRole;

    const stacks = splitTechStack(p.stack);
    document.getElementById('fs-stack').innerHTML = stacks.length
        ? stacks.map(s => `<span class="tech-chip">${escapeHtml(s)}</span>`).join('')
        : '<span class="tech-chip">Custom Solution</span>';

    let linksHtml = '';
    if (p.liveUrl) {
        linksHtml += `
            <a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                <span>${escapeHtml(I18n.t('works.btnLive'))}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
            </a>`;
    }
    if (p.githubUrl) {
        linksHtml += `
            <a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                <span>${escapeHtml(I18n.t('works.btnRepo'))}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>`;
    }
    document.getElementById('fs-links').innerHTML = linksHtml;

    // Show cover image immediately
    stageIndex = 0;
    stageMediaList = p.image ? [p.image] : [];
    renderStageControls();

    const galSection = document.getElementById('fs-gallery-section');
    const galGrid = document.getElementById('fs-gallery');
    galSection.style.display = 'block';
    galGrid.innerHTML = `<div class="fs-gallery-loading">${escapeHtml(I18n.t('fs.loadingGallery'))}</div>`;

    if (scrollArea) scrollArea.scrollTop = 0;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Lazy-load high-res documentation gallery from Cloud / IndexedDB
    const docImages = await DataManager.getProjectGallery(id);
    if (currentOpenProjectId !== id) return; // user closed or switched

    const combined = [p.image, ...docImages].filter(Boolean);
    stageMediaList = combined;
    renderStageControls();

    if (combined.length > 0) {
        galSection.style.display = 'block';
        galGrid.innerHTML = combined.map((imgSrc, idx) => `
            <button type="button" class="fs-gallery-item" onclick="openLightbox(${idx})">
                <img src="${imgSrc}" alt="${escapeHtml(p.title)} — ${idx + 1}" loading="lazy">
                <span class="gallery-zoom-badge">${String(idx + 1).padStart(2, '0')}</span>
            </button>
        `).join('');
    } else {
        galSection.style.display = 'none';
        galGrid.innerHTML = '';
    }

    setupInteractiveEnhancements();
};

function closeFullscreenProject() {
    const overlay = document.getElementById('project-fullscreen-overlay');
    if (!overlay) return;
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    currentOpenProjectId = null;
    document.body.style.overflow = '';
}
window.closeFullscreenProject = closeFullscreenProject;

document.getElementById('project-fs-close')?.addEventListener('click', closeFullscreenProject);
document.getElementById('fs-stage-prev')?.addEventListener('click', (e) => { e.stopPropagation(); updateStageSlide(stageIndex - 1); });
document.getElementById('fs-stage-next')?.addEventListener('click', (e) => { e.stopPropagation(); updateStageSlide(stageIndex + 1); });
document.getElementById('fs-stage-zoom')?.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(stageIndex); });
document.getElementById('fs-main-img')?.addEventListener('click', () => openLightbox(stageIndex));

// Touch Swipe on Stage
(function bindSwipe(el, onLeft, onRight) {
    if (!el) return;
    let sx = 0, sy = 0;
    el.addEventListener('touchstart', (e) => {
        sx = e.changedTouches[0].clientX;
        sy = e.changedTouches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) onLeft();
            else onRight();
        }
    }, { passive: true });
})(
    document.getElementById('fs-stage-main'),
    () => updateStageSlide(stageIndex + 1),
    () => updateStageSlide(stageIndex - 1)
);

// ─── 11. FULLSCREEN LIGHTBOX (WITH ZOOM & SWIPE) ───
let lbIndex = 0;
let lbZoomed = false;

window.openLightbox = function(index = 0) {
    if (!stageMediaList.length) return;
    lbIndex = (index + stageMediaList.length) % stageMediaList.length;
    lbZoomed = false;
    const lb = document.getElementById('lightbox-overlay');
    const img = document.getElementById('lightbox-img');
    const counter = document.getElementById('lightbox-counter');
    if (!lb || !img) return;

    img.classList.remove('zoomed');
    img.src = stageMediaList[lbIndex];
    if (counter) counter.textContent = `${lbIndex + 1} / ${stageMediaList.length}`;
    lb.classList.add('active');
    lb.setAttribute('aria-hidden', 'false');
};

function stepLightbox(delta) {
    if (!stageMediaList.length) return;
    lbIndex = (lbIndex + delta + stageMediaList.length) % stageMediaList.length;
    lbZoomed = false;
    const img = document.getElementById('lightbox-img');
    const counter = document.getElementById('lightbox-counter');
    if (img) {
        img.classList.remove('zoomed');
        img.src = stageMediaList[lbIndex];
    }
    if (counter) counter.textContent = `${lbIndex + 1} / ${stageMediaList.length}`;
    updateStageSlide(lbIndex);
}

function closeLightbox() {
    const lb = document.getElementById('lightbox-overlay');
    lb?.classList.remove('active');
    lb?.setAttribute('aria-hidden', 'true');
}

document.getElementById('lightbox-close-btn')?.addEventListener('click', closeLightbox);
document.getElementById('lightbox-prev')?.addEventListener('click', () => stepLightbox(-1));
document.getElementById('lightbox-next')?.addEventListener('click', () => stepLightbox(1));
document.getElementById('lightbox-zoom-btn')?.addEventListener('click', () => {
    lbZoomed = !lbZoomed;
    document.getElementById('lightbox-img')?.classList.toggle('zoomed', lbZoomed);
});
document.getElementById('lightbox-stage')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-stage') closeLightbox();
});

// Swipe inside Lightbox on Mobile
(function bindLbSwipe() {
    const stage = document.getElementById('lightbox-stage');
    if (!stage) return;
    let sx = 0, sy = 0;
    stage.addEventListener('touchstart', e => {
        sx = e.changedTouches[0].clientX;
        sy = e.changedTouches[0].clientY;
    }, { passive: true });
    stage.addEventListener('touchend', e => {
        if (lbZoomed) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            stepLightbox(dx < 0 ? 1 : -1);
        }
    }, { passive: true });
})();

document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox-overlay');
    const fs = document.getElementById('project-fullscreen-overlay');
    if (lb?.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') stepLightbox(1);
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        return;
    }
    if (fs?.classList.contains('active')) {
        if (e.key === 'Escape') closeFullscreenProject();
        if (e.key === 'ArrowRight') updateStageSlide(stageIndex + 1);
        if (e.key === 'ArrowLeft') updateStageSlide(stageIndex - 1);
    }
});

// ─── 12. DUAL-LANGUAGE CV DOWNLOAD ───
function initCVButton() {
    const btn = document.getElementById('download-cv-btn');
    if (!btn) return;
    btn.addEventListener('click', async (e) => {
        e.preventDefault();
        window.showToast(I18n.t('toast.cvDownloading'));
        try {
            const cv = await DataManager.downloadCVData(I18n.lang);
            if (cv && (cv.data || cv.url)) {
                const a = document.createElement('a');
                a.href = cv.data || cv.url;
                a.target = '_blank';
                a.download = cv.filename || 'CV_Jayyid_Jiddan.pdf';
                document.body.appendChild(a);
                a.click();
                a.remove();
            } else {
                window.showToast(I18n.t('toast.cvMissing'));
            }
        } catch {
            window.showToast(I18n.t('toast.cvMissing'));
        }
    });
}

// ─── 13. CONTACT FORM (EMAILJS + FALLBACK) ───
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('submit-btn');
        const btnText = btn.querySelector('.btn-text');
        const btnLoad = btn.querySelector('.btn-loading');
        const status = document.getElementById('form-status');

        btnText.style.display = 'none';
        btnLoad.style.display = 'inline-flex';
        btn.disabled = true;
        status.textContent = '';
        status.className = 'form-status';

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        try {
            if (emailjsReady) {
                await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
                    from_name: name,
                    from_email: email,
                    message,
                    to_email: 'jayyidjiddan87@gmail.com'
                });
                status.textContent = I18n.t('contact.sent');
                status.className = 'form-status success';
                contactForm.reset();
            } else {
                window.open(`mailto:jayyidjiddan87@gmail.com?subject=${encodeURIComponent('Portfolio Inquiry — ' + name)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message)}`, '_self');
                status.textContent = I18n.t('contact.sent');
                status.className = 'form-status success';
            }
        } catch {
            status.textContent = I18n.t('contact.error');
            status.className = 'form-status error';
        } finally {
            btnText.style.display = 'inline';
            btnLoad.style.display = 'none';
            btn.disabled = false;
            setTimeout(() => { status.textContent = ''; status.className = 'form-status'; }, 6000);
        }
    });
}

// ─── 14. BOOTSTRAP ON DOM READY (FAST — DOES NOT WAIT FOR VIDEO) ───
document.addEventListener('DOMContentLoaded', async () => {
    initLocalClock();
    I18n.init();

    // Language Toggle Binding
    const langBtn = document.getElementById('lang-switch');
    if (sessionStorage.getItem('jj_lang_noticed') === '1') {
        langBtn?.classList.remove('has-attention');
    }
    langBtn?.addEventListener('click', () => {
        langBtn.classList.remove('has-attention');
        sessionStorage.setItem('jj_lang_noticed', '1');
        I18n.toggle();
    });

    I18n.onChange((lang, isSwitch) => {
        window.renderProjects();
        if (currentOpenProjectId) {
            window.openFullscreenProject(currentOpenProjectId);
        }
        if (isSwitch) {
            scrambleElementText(document.getElementById('hero-display-name'), 'JAYYID JIDDAN', 26);
        }
    });

    setupScrollReveal();
    initScrollTelemetry();
    initCounters();
    initCVButton();
    initContactForm();
    setupInteractiveEnhancements();

    // Render immediately with local/fallback data, then update seamlessly when Cloud finishes
    window.renderProfileImage();
    window.renderProjects();
    scrambleElementText(document.getElementById('hero-display-name'), 'JAYYID JIDDAN', 36);

    await DataManager.init(() => {
        window.renderProfileImage();
        window.renderProjects();
    });
    window.renderProfileImage();
    window.renderProjects();
});
