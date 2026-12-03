// ═══════════════════════════════════════════════════════════════════
// ═══ JAYYID JIDDAN — LIVING LUXURY PORTFOLIO ENGINE (v4.2) ═══
// ═══════════════════════════════════════════════════════════════════

const isTouch = window.matchMedia('(pointer: coarse)').matches;

// ─── 1. ATMOSPHERIC GENTLE RAIN + 3D HALILINTAR STORM CANVAS (CONSTANT TIME-LOCKED SPEED) ───
(function initLightningAndRainCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = null;
    let lastTime = performance.now();
    let w = 0, h = 0;

    function resizeCanvas() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // 1A. Serene Gentle Raindrops ("Hujan Rintik Tenang") + Soft Micro-Ripples
    const rainCount = isTouch ? 28 : 44;
    const ripples = [];

    function makeDrop(randomY) {
        const near = Math.random() > 0.55;
        const speedY = near ? (4.1 + Math.random() * 1.6) : (2.6 + Math.random() * 1.2);
        return {
            x: Math.random() * ((w || 1600) + 120) - 60,
            y: randomY ? Math.random() * (h || 900) : (-20 - Math.random() * 180),
            len: near ? (17 + Math.random() * 10) : (10 + Math.random() * 7),
            vy: speedY,
            vx: speedY * 0.09,
            alpha: near ? (0.15 + Math.random() * 0.09) : (0.08 + Math.random() * 0.05),
            width: near ? 1.1 : 0.75,
            emeraldTint: Math.random() > 0.74,
            near
        };
    }

    const raindrops = Array.from({ length: rainCount }, () => makeDrop(true));

    // 1B. Ambient glowing energy particles
    const particleColors = ['#00FFA3', '#FF2D9B', '#FFE066', '#00E5FF'];
    const particleCount = isTouch ? 12 : 18;
    const particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * (w || 1600),
        y: Math.random() * (h || 900),
        size: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.11,
        vy: -Math.random() * 0.09 - 0.02,
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
        alpha: Math.random() * 0.2 + 0.05,
        pulse: Math.random() * Math.PI * 2,
        ps: Math.random() * 0.014 + 0.005
    }));

    // 1C. Jagged Forked Halilintar / Lightning Bolts (Time-Delta Normalized)
    const boltColors = ['#00FFA3', '#00E5FF', '#FF2D9B'];

    class LightStreak {
        constructor(initialDelay) {
            this.reset();
            if (typeof initialDelay === 'number') this.timer = initialDelay;
        }
        reset() {
            this.active = false;
            this.timer = Math.random() * 95 + 75;
            this.segments = [];
            this.branches = [];
            this.life = 0;
            this.maxLife = 18;
            this.color = boltColors[Math.floor(Math.random() * boltColors.length)];
        }
        update(dt) {
            if (!this.active) {
                this.timer -= dt;
                if (this.timer <= 0) {
                    this.active = true;
                    this.life = 0;
                    this.generateBolt();
                }
                return;
            }
            this.life += dt;
            if (this.life >= this.maxLife) this.reset();
        }
        generateBolt() {
            this.segments = [];
            this.branches = [];

            let x;
            if (window.scrollY < h * 0.65) {
                x = Math.random() < 0.5
                    ? w * (0.06 + Math.random() * 0.26)
                    : w * (0.68 + Math.random() * 0.26);
            } else {
                x = w * (0.06 + Math.random() * 0.88);
            }

            let y = 0;
            const steps = 8;
            const stepY = h / steps;

            for (let i = 0; i < steps; i++) {
                const nx = x + (Math.random() - 0.5) * 76;
                const ny = y + stepY;
                this.segments.push({ x1: x, y1: y, x2: nx, y2: ny });

                if ((i === 2 || i === 4) && Math.random() < 0.75) {
                    let bx = nx;
                    let by = ny;
                    const dir = Math.random() < 0.5 ? -1 : 1;
                    for (let b = 0; b < 3; b++) {
                        const bnx = bx + dir * (18 + Math.random() * 34);
                        const bny = by + stepY * (0.55 + Math.random() * 0.35);
                        this.branches.push({ x1: bx, y1: by, x2: bnx, y2: bny });
                        bx = bnx;
                        by = bny;
                    }
                }
                x = nx;
                y = ny;
            }
        }
        strokeList(list) {
            ctx.beginPath();
            for (let i = 0; i < list.length; i++) {
                const s = list[i];
                ctx.moveTo(s.x1, s.y1);
                ctx.lineTo(s.x2, s.y2);
            }
            ctx.stroke();
        }
        draw() {
            if (!this.active) return;
            const progress = Math.max(0, 1 - this.life / this.maxLife);
            const flicker = (this.life >= 2.5 && this.life <= 4.5) ? 0.42 : 1;
            const a = progress * flicker;

            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            ctx.globalAlpha = a * 0.12;
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 8;
            this.strokeList(this.segments);

            ctx.globalAlpha = a * 0.28;
            ctx.lineWidth = 3.6;
            this.strokeList(this.segments);
            if (this.branches.length) {
                ctx.lineWidth = 2.2;
                this.strokeList(this.branches);
            }

            ctx.globalAlpha = a * 0.65;
            ctx.lineWidth = 1.6;
            this.strokeList(this.segments);
            if (this.branches.length) {
                ctx.globalAlpha = a * 0.45;
                ctx.lineWidth = 1;
                this.strokeList(this.branches);
            }

            ctx.globalAlpha = a * 0.95;
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 0.7;
            this.strokeList(this.segments);
            if (this.branches.length) {
                ctx.globalAlpha = a * 0.65;
                ctx.lineWidth = 0.45;
                this.strokeList(this.branches);
            }
        }
    }

    const streaks = [
        new LightStreak(18),
        new LightStreak(65),
        new LightStreak(115)
    ];

    function render(now) {
        rafId = null;
        if (document.hidden || ambientPaused) return;

        const cur = now || performance.now();
        const elapsedMs = cur - lastTime;
        // Cap redraws at 60fps so 120Hz/144Hz screens don't burn 2x+ CPU/GPU fill-rate
        if (elapsedMs < 15.2) {
            rafId = requestAnimationFrame(render);
            return;
        }

        // True elapsed time delta normalized to 60Hz (16.6667ms = 1.0) — speed NEVER drifts or stacks!
        const dt = Math.min(Math.max(elapsedMs / 16.6667, 0.1), 2.2);
        lastTime = cur;

        ctx.clearRect(0, 0, w, h);

        let stormFlash = 0;
        for (let i = 0; i < streaks.length; i++) {
            if (streaks[i].active) {
                stormFlash = Math.max(stormFlash, Math.max(0, 1 - streaks[i].life / streaks[i].maxLife) * 0.1);
            }
        }

        // Serene constant-speed drizzle ("hujan rintik tenang") — batched into just 3 strokes for zero jank
        ctx.lineCap = 'round';
        const farDrops = [];
        const nearDrops = [];
        const emeraldDrops = [];

        for (let i = 0; i < raindrops.length; i++) {
            const d = raindrops[i];
            d.x += d.vx * dt;
            d.y += d.vy * dt;

            if (d.y > h + 10) {
                if (d.near && ripples.length < 10 && Math.random() < 0.35) {
                    ripples.push({
                        x: d.x,
                        y: h * (0.86 + Math.random() * 0.12),
                        r: 1.5,
                        maxR: 12 + Math.random() * 9,
                        alpha: 0.22
                    });
                }
                Object.assign(d, makeDrop(false));
            }

            if (d.emeraldTint) emeraldDrops.push(d);
            else if (d.near) nearDrops.push(d);
            else farDrops.push(d);
        }

        if (farDrops.length) {
            ctx.globalAlpha = Math.min(0.11 + stormFlash, 0.34);
            ctx.strokeStyle = '#C8E6FA';
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            for (let i = 0; i < farDrops.length; i++) {
                const d = farDrops[i];
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(d.x - d.vx * (d.len / d.vy), d.y - d.len);
            }
            ctx.stroke();
        }
        if (nearDrops.length) {
            ctx.globalAlpha = Math.min(0.2 + stormFlash, 0.42);
            ctx.strokeStyle = '#C8E6FA';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            for (let i = 0; i < nearDrops.length; i++) {
                const d = nearDrops[i];
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(d.x - d.vx * (d.len / d.vy), d.y - d.len);
            }
            ctx.stroke();
        }
        if (emeraldDrops.length) {
            ctx.globalAlpha = Math.min(0.18 + stormFlash, 0.4);
            ctx.strokeStyle = '#8FFFD6';
            ctx.lineWidth = 0.95;
            ctx.beginPath();
            for (let i = 0; i < emeraldDrops.length; i++) {
                const d = emeraldDrops[i];
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(d.x - d.vx * (d.len / d.vy), d.y - d.len);
            }
            ctx.stroke();
        }

        // Delicate raindrop ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += 0.34 * dt;
            rp.alpha *= Math.pow(0.94, dt);
            if (rp.r >= rp.maxR || rp.alpha < 0.015) {
                ripples.splice(i, 1);
                continue;
            }
            ctx.globalAlpha = rp.alpha;
            ctx.strokeStyle = '#9CE8FF';
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.28, 0, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Ambient particles
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.pulse += p.ps * dt;
            if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
            if (p.x < -10) p.x = w + 10;
            if (p.x > w + 10) p.x = -10;

            const a = p.alpha * (0.6 + Math.sin(p.pulse) * 0.4);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = a;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = a * 0.22;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
            ctx.fill();
        }

        // Lightning / Halilintar streaks
        for (let i = 0; i < streaks.length; i++) {
            streaks[i].update(dt);
            streaks[i].draw();
        }

        ctx.globalAlpha = 1;
        rafId = requestAnimationFrame(render);
    }

    let ambientPaused = false;

    function startLoop() {
        if (rafId !== null || ambientPaused || document.hidden) return;
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
    }

    function stopLoop() {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    window.__setAmbientPaused = (paused) => {
        ambientPaused = Boolean(paused);
        if (ambientPaused) stopLoop();
        else startLoop();
    };

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopLoop();
        else startLoop();
    });
    window.addEventListener('focus', () => {
        lastTime = performance.now();
    }, { passive: true });

    startLoop();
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

// ─── 3. PRECISION RETICLE CURSOR & SPOTLIGHT ───
let setupInteractiveEnhancements = () => {};

(function initCursorAndSpotlight() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');

    const mobileFocusObs = isTouch
        ? new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                entry.target.classList.toggle('mobile-in-focus', entry.isIntersecting);
            });
        }, { rootMargin: '-25% 0px -25% 0px', threshold: 0.15 })
        : null;

    if (!isTouch && dot && ring) {
        let mx = -100, my = -100, rx = -100, ry = -100;
        let cursorRaf = null;

        function tickCursor() {
            cursorRaf = null;
            const dx = mx - rx;
            const dy = my - ry;
            rx += dx * 0.22;
            ry += dy * 0.22;
            ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%)`;
            if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
                cursorRaf = requestAnimationFrame(tickCursor);
            }
        }

        document.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
            if (!cursorRaf) cursorRaf = requestAnimationFrame(tickCursor);
        }, { passive: true });
    }

    const onEnter = () => { dot?.classList.add('hover'); ring?.classList.add('hover'); };
    const onLeave = () => { dot?.classList.remove('hover'); ring?.classList.remove('hover'); };

    setupInteractiveEnhancements = () => {
        if (!isTouch) {
            document.querySelectorAll('a, button, .work-teaser-card, .archive-row, .stat-card, .arsenal-keycap, .arsenal-module, .chronicle-plate, .edu-vault-card, .contact-card').forEach(el => {
                if (el.dataset.cursorBound) return;
                el.dataset.cursorBound = '1';
                el.addEventListener('mouseenter', onEnter);
                el.addEventListener('mouseleave', onLeave);
            });

            document.querySelectorAll('[data-spotlight]').forEach(card => {
                if (card.dataset.spotBound) return;
                card.dataset.spotBound = '1';
                let spotRaf = 0, lastX = 0, lastY = 0;
                card.addEventListener('mousemove', (e) => {
                    lastX = e.clientX;
                    lastY = e.clientY;
                    if (spotRaf) return;
                    spotRaf = requestAnimationFrame(() => {
                        spotRaf = 0;
                        const rect = card.getBoundingClientRect();
                        card.style.setProperty('--spot-x', `${lastX - rect.left}px`);
                        card.style.setProperty('--spot-y', `${lastY - rect.top}px`);
                    });
                }, { passive: true });
            });

            document.querySelectorAll('[data-tilt]').forEach(panel => {
                if (panel.dataset.tiltBound) return;
                panel.dataset.tiltBound = '1';
                let tiltRaf = 0, lx = 0, ly = 0;
                panel.addEventListener('mouseenter', () => {
                    panel.classList.add('is-tilting');
                }, { passive: true });
                panel.addEventListener('mousemove', (e) => {
                    lx = e.clientX;
                    ly = e.clientY;
                    if (tiltRaf) return;
                    tiltRaf = requestAnimationFrame(() => {
                        tiltRaf = 0;
                        const r = panel.getBoundingClientRect();
                        const px = (lx - r.left) / r.width - 0.5;
                        const py = (ly - r.top) / r.height - 0.5;
                        panel.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-3px)`;
                    });
                }, { passive: true });
                panel.addEventListener('mouseleave', () => {
                    if (tiltRaf) { cancelAnimationFrame(tiltRaf); tiltRaf = 0; }
                    panel.classList.remove('is-tilting');
                    panel.style.transform = '';
                }, { passive: true });
            });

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
            document.querySelectorAll('[data-spotlight], .work-teaser-card').forEach(el => {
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

let refreshScrollBounds = () => {};

function initScrollTelemetry() {
    const navbar = document.getElementById('navbar');
    const progress = document.getElementById('scroll-progress');
    const heroVideo = document.getElementById('hero-video');
    const marqueeTrack = document.querySelector('.arsenal-marquee-track');
    let ticking = false;
    let cachedMaxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    let cachedHeroLimit = window.innerHeight * 1.15;

    refreshScrollBounds = () => {
        cachedMaxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        cachedHeroLimit = window.innerHeight * 1.15;
    };
    window.addEventListener('resize', refreshScrollBounds, { passive: true });

    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const sy = window.scrollY;
            navbar?.classList.toggle('scrolled', sy > 36);
            if (progress) {
                progress.style.transform = `scaleX(${Math.min(sy / cachedMaxScroll, 1)})`;
            }
            if (!isTouch && heroVideo && sy < cachedHeroLimit) {
                heroVideo.style.transform = `translate3d(0, ${(sy * 0.18).toFixed(1)}px, 0)`;
            }
            ticking = false;
        });
    }, { passive: true });

    if (heroVideo) {
        new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) heroVideo.play().catch(() => {});
                else heroVideo.pause();
            });
        }, { threshold: 0.05 }).observe(heroVideo);
    }

    if (marqueeTrack) {
        new IntersectionObserver((entries) => {
            marqueeTrack.style.animationPlayState = entries[0].isIntersecting ? 'running' : 'paused';
        }, { rootMargin: '120px 0px' }).observe(marqueeTrack);
    }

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
    const gaugeFill = document.getElementById('edu-gauge-fill');
    const gaugeHalo = document.getElementById('edu-gauge-halo');
    const gaugeBloom = document.getElementById('edu-gauge-bloom');
    if (gpaEl) {
        new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !gpaAnimated) {
                gpaAnimated = true;
                const circumference = 2 * Math.PI * 68; // 427.26
                const targetOffset = circumference * (1 - 3.52 / 4.0);
                const start = performance.now();
                let lastGpaTxt = '';
                const tick = (now) => {
                    const p = Math.min((now - start) / 1400, 1);
                    const ease = 1 - Math.pow(1 - p, 4);
                    const nextTxt = (3.52 * ease).toFixed(2);
                    if (nextTxt !== lastGpaTxt) {
                        lastGpaTxt = nextTxt;
                        gpaEl.textContent = nextTxt;
                    }
                    const curOffset = `${(circumference - (circumference - targetOffset) * ease).toFixed(1)}`;
                    if (gaugeFill) gaugeFill.style.strokeDashoffset = curOffset;
                    if (gaugeHalo) gaugeHalo.style.strokeDashoffset = curOffset;
                    if (gaugeBloom) gaugeBloom.style.strokeDashoffset = curOffset;
                    if (p < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            }
        }, { threshold: 0.35 }).observe(gpaEl);
    }
}

function animateStats() {
    document.querySelectorAll('.stat-number').forEach(stat => {
        const target = parseFloat(stat.dataset.target || '0');
        const isDec = stat.dataset.decimal === 'true';
        const suffix = stat.dataset.suffix || '';
        const start = performance.now();
        const dur = 1300;
        let lastTxt = stat.textContent;
        function tick(now) {
            const p = Math.min((now - start) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 4);
            const val = isDec ? (target * ease).toFixed(2) : Math.round(target * ease);
            const nextTxt = `${val}${suffix}`;
            if (nextTxt !== lastTxt) {
                lastTxt = nextTxt;
                stat.textContent = nextTxt;
            }
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    });
}

// ─── 6. MOBILE MENU, SECRET FOOTER TRIGGER & SMOOTH NAVIGATION ───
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

// Stealth Gesture: Tap Footer Logo 5x rapidly to open Admin Gate (invisible to snoopers!)
(function initStealthFooterTap() {
    const logo = document.getElementById('footer-secret-logo');
    if (!logo) return;
    let taps = 0;
    let resetTimer = null;
    logo.addEventListener('click', () => {
        taps++;
        clearTimeout(resetTimer);
        if (taps >= 5) {
            taps = 0;
            window.adminPanel?.open();
        } else {
            resetTimer = setTimeout(() => { taps = 0; }, 2200);
        }
    });
})();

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
let _lastProfileSrc = '';
window.renderProfileImage = function() {
    const frame = document.getElementById('about-image-frame');
    if (!frame) return;
    const customImg = DataManager.getProfileImage();
    const src = customImg || 'images/profile/Jaydan.png';
    if (src === _lastProfileSrc && frame.querySelector('img')) return;
    _lastProfileSrc = src;
    frame.innerHTML = `<img src="${src}" alt="Jayyid Jiddan" loading="lazy" decoding="async">`;
};

// ─── 9. LIVING WORKS & ACTIVITY HUB (SHOWCASE & INDEX MODES) ───
let activeViewMode = 'showcase';
let currentOpenProjectId = null;
let _lastProjectsSig = '';

function updateWorkCounters(allProjects) {
    const total = allProjects.length;
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('nav-works-count', total);
    setTxt('hero-works-count', total);

    const statWorks = document.getElementById('stat-works-number');
    if (statWorks) {
        statWorks.dataset.target = String(total);
        statWorks.textContent = String(total);
    }
}

window.renderProjects = function(forceRender = false) {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    const rawProjects = DataManager.getProjects();
    updateWorkCounters(rawProjects);

    const sig = `${I18n.lang}|${activeViewMode}|` + rawProjects.map(p => `${p.id}:${p.updatedAt || p.order || 0}:${p.status || ''}:${p.stack || ''}:${(p.description || '').length}:${p.image ? p.image.length : 0}:${p.title}`).join(';');
    if (!forceRender && sig === _lastProjectsSig) return;
    _lastProjectsSig = sig;

    const items = rawProjects.map(p => I18n.localizeProject(p));

    if (items.length === 0) {
        container.innerHTML = `
            <div class="works-empty-state">
                <p>${escapeHtml(I18n.t('works.empty'))}</p>
            </div>`;
        return;
    }

    if (activeViewMode === 'archive') {
        let rowsHtml = '<div class="works-archive-list">';
        items.forEach((p, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const stackPreview = splitTechStack(p.stack).slice(0, 3).join(' · ');
            const statusClass = (p.status || 'LIVE').toLowerCase();
            const thumbHtml = p.image
                ? `<img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy" decoding="async">`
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
        // Architectural Blueprint Logo-Only Project Teaser Grid (Zero Empty Side Bars)
        let html = '<div class="works-teaser-grid">';
        items.forEach((p, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const statusClass = (p.status || 'LIVE').toLowerCase();
            const stackItems = splitTechStack(p.stack).slice(0, 3)
                .map(s => `<span class="tech-chip"><i class="kc-led"></i>${escapeHtml(s)}</span>`).join('');

            const logoInner = p.image
                ? `<img src="${p.image}" alt="${escapeHtml(p.title)}" class="work-logo-img" loading="lazy" decoding="async">`
                : `<div class="work-logo-monogram">${escapeHtml(p.title.slice(0, 2).toUpperCase())}</div>`;

            const liveQuickBtn = p.liveUrl
                ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="teaser-live-icon" onclick="event.stopPropagation()" title="${escapeHtml(I18n.t('works.btnLive'))}">
                       <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                   </a>`
                : '';

            html += `
            <article class="work-teaser-card reveal" data-spotlight data-tilt data-project-id="${p.id}" onclick="openFullscreenProject('${p.id}')">
                <span class="mod-corner mod-tl" aria-hidden="true"></span>
                <span class="mod-corner mod-br" aria-hidden="true"></span>
                <span class="mod-watermark" aria-hidden="true">${num}</span>

                <div class="work-teaser-top">
                    <div class="work-logo-emblem">
                        ${logoInner}
                    </div>
                    <div class="work-teaser-head">
                        <div class="work-meta-header">
                            <span class="work-serial-tag">PRJ // ${num}</span>
                            <span class="status-pill status-${statusClass}">
                                <span class="status-dot-mini"></span>
                                ${escapeHtml(p.resolvedStatusLabel)}
                            </span>
                        </div>
                        <h3 class="work-teaser-title">${escapeHtml(p.title)}</h3>
                        <div class="work-teaser-sub">${escapeHtml(p.resolvedCategoryLabel)} · ${escapeHtml(p.resolvedPeriod)}</div>
                    </div>
                </div>

                <p class="work-teaser-desc">${escapeHtml(p.resolvedDescription)}</p>

                <div class="work-teaser-footer">
                    <div class="work-teaser-chips">${stackItems}</div>
                    <div class="work-teaser-cta">
                        ${liveQuickBtn}
                        <span class="teaser-open-pill">
                            <span>${escapeHtml(I18n.t('works.btnCaseStudy'))}</span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                        </span>
                    </div>
                </div>
            </article>`;
        });
        html += '</div>';
        container.innerHTML = html;
    }

    setupScrollReveal();
    setupInteractiveEnhancements();
    refreshScrollBounds();
};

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

    const logoBadge = document.getElementById('fs-logo-badge');
    if (logoBadge) {
        logoBadge.innerHTML = p.image
            ? `<img src="${p.image}" alt="${escapeHtml(p.title)}">`
            : `<span class="work-logo-monogram">${escapeHtml(p.title.slice(0, 2).toUpperCase())}</span>`;
    }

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

    stageIndex = 0;
    stageMediaList = [];
    renderStageControls();

    const galSection = document.getElementById('fs-gallery-section');
    const galGrid = document.getElementById('fs-gallery');
    galSection.style.display = 'block';
    galGrid.innerHTML = `<div class="fs-gallery-loading">${escapeHtml(I18n.t('fs.loadingGallery'))}</div>`;

    if (scrollArea) scrollArea.scrollTop = 0;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    window.__setAmbientPaused?.(true);

    const docImages = await DataManager.getProjectGallery(id);
    if (currentOpenProjectId !== id) return;

    const cleanDocs = (docImages || []).filter(Boolean);
    stageMediaList = cleanDocs;
    renderStageControls();

    if (cleanDocs.length > 0) {
        galSection.style.display = 'block';
        galGrid.innerHTML = cleanDocs.map((imgSrc, idx) => `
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
    window.__setAmbientPaused?.(false);
}
window.closeFullscreenProject = closeFullscreenProject;

document.getElementById('project-fs-close')?.addEventListener('click', closeFullscreenProject);
document.getElementById('fs-stage-prev')?.addEventListener('click', (e) => { e.stopPropagation(); updateStageSlide(stageIndex - 1); });
document.getElementById('fs-stage-next')?.addEventListener('click', (e) => { e.stopPropagation(); updateStageSlide(stageIndex + 1); });
document.getElementById('fs-stage-zoom')?.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(stageIndex); });
document.getElementById('fs-main-img')?.addEventListener('click', () => openLightbox(stageIndex));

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

// ─── 11. FULLSCREEN LIGHTBOX ───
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

// ─── 13. CONTACT FORM ───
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
            const hasEmailJS = typeof ensureEmailJS === 'function' ? ensureEmailJS() : emailjsReady;
            if (hasEmailJS) {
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

// ─── 14. BOOTSTRAP ───
document.addEventListener('DOMContentLoaded', async () => {
    initLocalClock();
    I18n.init();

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
