/**
 * winter-fx.js — Новогодняя атмосфера сайта:
 *   1. Мерцающая гирлянда под верхней панелью навигации (#ny-garland)
 *   2. Мягкий падающий снег на фоне (#ny-snow-canvas)
 *   3. Праздничный след за курсором для ПК (морозные звёздочки и искры)
 */
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ==========================================
    // 1. МЕРЦАЮЩАЯ ГИРЛЯНДА ПОД НАВИГАЦИЕЙ
    // ==========================================
    function initGarland() {
        const container = document.getElementById('ny-garland');
        if (!container) return;

        const BULB_CLASSES = ['ny-bulb--gold', 'ny-bulb--pink', 'ny-bulb--cyan', 'ny-bulb--mint'];
        let lastCount = 0;

        function buildBulbs() {
            const count = Math.ceil(window.innerWidth / 38) + 2;
            if (count === lastCount) return;
            lastCount = count;

            const frag = document.createDocumentFragment();
            for (let i = 0; i < count; i++) {
                const unit = document.createElement('div');
                unit.className = 'ny-bulb-unit';

                const colorClass = BULB_CLASSES[i % BULB_CLASSES.length];
                const twinkleDur = (1.7 + (i % 5) * 0.35).toFixed(2) + 's';
                const twinkleDelay = ((i * 0.43) % 2.6).toFixed(2) + 's';
                const swayDur = (3.4 + (i % 4) * 0.45).toFixed(2) + 's';
                const swayDelay = ((i * 0.31) % 2).toFixed(2) + 's';

                unit.innerHTML =
                    '<svg class="ny-cord-svg" viewBox="0 0 38 10" preserveAspectRatio="none">' +
                        '<path d="M0,1 Q19,9 38,1" fill="none" stroke="rgba(45, 52, 66, 0.9)" stroke-width="1.5"/>' +
                    '</svg>' +
                    '<div class="ny-bulb-wrap" style="--sway-dur:' + swayDur + ';--sway-delay:' + swayDelay + ';">' +
                        '<span class="ny-bulb-socket"></span>' +
                        '<span class="ny-bulb ' + colorClass + '" style="--twinkle-dur:' + twinkleDur + ';--twinkle-delay:' + twinkleDelay + ';"></span>' +
                    '</div>';

                frag.appendChild(unit);
            }

            container.innerHTML = '';
            container.appendChild(frag);
        }

        const nav = document.querySelector('nav');
        function syncGarlandTop() {
            if (!nav) return;
            const rect = nav.getBoundingClientRect();
            container.style.top = Math.max(0, Math.round(rect.bottom) - 1) + 'px';
        }

        buildBulbs();
        syncGarlandTop();
        window.addEventListener('resize', function () {
            buildBulbs();
            syncGarlandTop();
        }, { passive: true });
        if ('ResizeObserver' in window && nav) {
            new ResizeObserver(syncGarlandTop).observe(nav);
        }
    }

    // ==========================================
    // 2. СНЕГ НА ФОНЕ + СЛЕД ЗА КУРСОРОМ (ДЛЯ ПК)
    // ==========================================
    function initSnowAndTrail() {
        if (prefersReducedMotion) return;

        const canvas = document.createElement('canvas');
        canvas.id = 'ny-snow-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas, { passive: true });

        // Снежинки фона
        const isCompact = width < 768;
        const flakeCount = isCompact ? 24 : 52;
        const flakes = [];

        function createFlake(randomY) {
            const radius = 1.2 + Math.random() * 2.5;
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : -10,
                r: radius,
                speedY: 0.35 + (radius / 3.7) * 0.85 + Math.random() * 0.25,
                driftFreq: 0.008 + Math.random() * 0.014,
                driftAmp: 0.25 + Math.random() * 0.55,
                phase: Math.random() * Math.PI * 2,
                alpha: 0.22 + (radius / 3.7) * 0.42,
                isCrystal: radius > 2.9 && Math.random() > 0.45
            };
        }

        for (let i = 0; i < flakeCount; i++) {
            flakes.push(createFlake(true));
        }

        // След за курсором — только на устройствах с точной мышью (ПК)
        const isDesktopPointer = window.matchMedia &&
            window.matchMedia('(hover: hover) and (pointer: fine)').matches;

        const TRAIL_COLORS = ['#7dd3fc', '#ff66b2', '#fde047', '#ffffff', '#bae6fd'];
        const trailParticles = [];
        let lastSpawnX = -999;
        let lastSpawnY = -999;

        function spawnTrailParticle(x, y, burst) {
            if (trailParticles.length > 140) return;
            const angle = burst
                ? Math.random() * Math.PI * 2
                : (Math.random() - 0.5) * Math.PI * 1.4;
            const speed = burst ? (0.8 + Math.random() * 2.2) : (0.18 + Math.random() * 0.55);
            const color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
            const size = burst ? (2.6 + Math.random() * 2.8) : (2.2 + Math.random() * 2.6);

            trailParticles.push({
                x: x + (Math.random() - 0.5) * 6,
                y: y + (Math.random() - 0.5) * 6,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed + (burst ? 0.1 : 0.35),
                size: size,
                alpha: 1,
                decay: burst ? (0.022 + Math.random() * 0.015) : (0.025 + Math.random() * 0.018),
                rot: Math.random() * Math.PI,
                vRot: (Math.random() - 0.5) * 0.12,
                color: color,
                kind: Math.random() > 0.35 ? 'star' : 'orb'
            });
        }

        if (isDesktopPointer) {
            window.addEventListener('mousemove', function (e) {
                const dx = e.clientX - lastSpawnX;
                const dy = e.clientY - lastSpawnY;
                if (dx * dx + dy * dy < 36) return; // шаг >= 6px
                lastSpawnX = e.clientX;
                lastSpawnY = e.clientY;
                spawnTrailParticle(e.clientX, e.clientY, false);
                if (Math.random() > 0.55) {
                    spawnTrailParticle(e.clientX, e.clientY, false);
                }
            }, { passive: true });

            window.addEventListener('mousedown', function (e) {
                for (let i = 0; i < 8; i++) {
                    spawnTrailParticle(e.clientX, e.clientY, true);
                }
            }, { passive: true });
        }

        function drawSparkleStar(x, y, r, rot, color, alpha) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rot);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = color;
            ctx.shadowColor = color;
            ctx.shadowBlur = 8;

            ctx.beginPath();
            const inner = r * 0.32;
            for (let i = 0; i < 8; i++) {
                const rad = (i % 2 === 0) ? r : inner;
                const a = (i * Math.PI) / 4;
                const px = Math.cos(a) * rad;
                const py = Math.sin(a) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        function drawCrystalFlake(x, y, r, alpha) {
            ctx.save();
            ctx.translate(x, y);
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = '#e0f2fe';
            ctx.lineWidth = 1;
            for (let i = 0; i < 3; i++) {
                ctx.rotate(Math.PI / 3);
                ctx.beginPath();
                ctx.moveTo(-r, 0);
                ctx.lineTo(r, 0);
                ctx.stroke();
            }
            ctx.restore();
        }

        let tick = 0;
        let rafId = null;

        function frame() {
            if (document.hidden) {
                rafId = null;
                return;
            }

            tick++;
            ctx.clearRect(0, 0, width, height);

            // Рисуем и двигаем фоновый снег
            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                f.y += f.speedY;
                f.x += Math.sin(tick * f.driftFreq + f.phase) * f.driftAmp;

                if (f.y > height + 10) {
                    flakes[i] = createFlake(false);
                    continue;
                }
                if (f.x > width + 8) f.x = -8;
                if (f.x < -8) f.x = width + 8;

                if (f.isCrystal) {
                    drawCrystalFlake(f.x, f.y, f.r * 1.15, f.alpha);
                } else {
                    ctx.beginPath();
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(232, 245, 255, ' + f.alpha.toFixed(3) + ')';
                    ctx.fill();
                }
            }

            // Рисуем и обновляем частицы следа курсора
            for (let j = trailParticles.length - 1; j >= 0; j--) {
                const p = trailParticles[j];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.012; // лёгкая гравитация
                p.rot += p.vRot;
                p.alpha -= p.decay;

                if (p.alpha <= 0.02) {
                    trailParticles.splice(j, 1);
                    continue;
                }

                if (p.kind === 'star') {
                    drawSparkleStar(p.x, p.y, p.size * (0.65 + p.alpha * 0.55), p.rot, p.color, p.alpha);
                } else {
                    ctx.save();
                    ctx.globalAlpha = p.alpha;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * 0.45 * p.alpha, 0, Math.PI * 2);
                    ctx.fillStyle = p.color;
                    ctx.shadowColor = p.color;
                    ctx.shadowBlur = 7;
                    ctx.fill();
                    ctx.restore();
                }
            }

            rafId = requestAnimationFrame(frame);
        }

        function startLoop() {
            if (!rafId && !document.hidden) {
                rafId = requestAnimationFrame(frame);
            }
        }

        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) startLoop();
        });

        startLoop();

        return function spawnBurst(x, y, count) {
            const n = count || 12;
            for (let i = 0; i < n; i++) {
                spawnTrailParticle(x, y, true);
            }
        };
    }

    // ==========================================
    // 3. ИНТЕРАКТИВНЫЙ СНЕГОВИК (ПИНАЕМ ДО РАСПАДА)
    // ==========================================
    function initKickableSnowman(spawnBurstFn) {
        const MAX_HITS = 5;
        const RESPAWN_DELAY_MS = 4500;

        const wrap = document.createElement('div');
        wrap.id = 'ny-snowman';
        wrap.className = 'ny-snowman-wrap';
        wrap.setAttribute('role', 'button');
        wrap.setAttribute('tabindex', '0');
        wrap.setAttribute('aria-label', 'Снеговик — кликни, чтобы пнуть!');
        wrap.setAttribute('title', 'Пни снеговика!');
        wrap.dataset.hits = '0';

        wrap.innerHTML =
            '<div class="ny-sm-bubble" id="ny-sm-bubble"></div>' +
            '<svg class="ny-snowman-svg" viewBox="0 0 90 120" xmlns="http://www.w3.org/2000/svg">' +
                '<ellipse cx="45" cy="112" rx="28" ry="6" fill="rgba(186, 230, 253, 0.25)"/>' +
                '<g class="ny-sm-part ny-sm-base">' +
                    '<circle cx="45" cy="92" r="21" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>' +
                    '<circle cx="45" cy="87" r="2.2" fill="#1e293b"/>' +
                    '<circle cx="45" cy="96" r="2.2" fill="#1e293b"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-arm-l">' +
                    '<path d="M27 65 L10 53 M16 57 L12 49" stroke="#78350f" stroke-width="3" stroke-linecap="round" fill="none"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-arm-r">' +
                    '<path d="M63 65 L80 53 M74 57 L78 49" stroke="#78350f" stroke-width="3" stroke-linecap="round" fill="none"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-torso">' +
                    '<circle cx="45" cy="65" r="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
                    '<circle cx="45" cy="64" r="2" fill="#1e293b"/>' +
                    '<circle cx="45" cy="72" r="2" fill="#1e293b"/>' +
                    '<path d="M31 53 Q45 58 59 53 L58 59 Q45 64 32 59 Z" fill="#ff3385"/>' +
                    '<path d="M51 56 L58 68 L52 70 L47 58 Z" fill="#e11d74"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-head">' +
                    '<circle cx="45" cy="40" r="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>' +
                    '<circle cx="40.5" cy="37" r="1.9" fill="#0f172a"/>' +
                    '<circle cx="49.5" cy="37" r="1.9" fill="#0f172a"/>' +
                    '<ellipse cx="36.5" cy="41.5" rx="2.3" ry="1.4" fill="#ff66b2" opacity="0.65"/>' +
                    '<ellipse cx="53.5" cy="41.5" rx="2.3" ry="1.4" fill="#ff66b2" opacity="0.65"/>' +
                    '<polygon points="45,39 56,41.5 45,44" fill="#f97316"/>' +
                    '<path d="M40.5 46 Q45 49.5 49.5 46" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>' +
                    '<path class="ny-sm-cracks" d="M37 33 L41 39 L38 44 M50 45 L46 50 M38 61 L43 68 L40 74" fill="none" stroke="#64748b" stroke-width="1.3" stroke-linecap="round"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-hat">' +
                    '<rect x="34" y="13" width="22" height="17" rx="4" fill="#ffb020" stroke="#181410" stroke-width="1.8"/>' +
                    '<rect x="39" y="18" width="2.8" height="6" rx="1.4" fill="#181410"/>' +
                    '<rect x="48.2" y="18" width="2.8" height="6" rx="1.4" fill="#181410"/>' +
                    '<path d="M42.5 25.5 Q45 27.5 47.5 25.5" fill="none" stroke="#181410" stroke-width="1.6" stroke-linecap="round"/>' +
                '</g>' +
            '</svg>' +
            '<button type="button" class="ny-sm-rebuild" id="ny-sm-rebuild">❄️ Слепить заново</button>';

        document.body.appendChild(wrap);

        const svgEl = wrap.querySelector('.ny-snowman-svg');
        const bubbleEl = wrap.querySelector('#ny-sm-bubble');
        const rebuildBtn = wrap.querySelector('#ny-sm-rebuild');

        const KICK_PHRASES = [
            ['Эй, я вообще-то мирный!', 'Ай! Холодно же!'],
            ['Полегче с ботинками!!', 'Ты чего пинаешься?!'],
            ['Ой-ой, пошла трещина...', 'Кажется, шляпа съехала!'],
            ['НЕЕЕЕТ, Я РАССЫПЛЮСЬ—', 'Пощади, скоро Новый год!']
        ];

        let hits = 0;
        let isBroken = false;
        let bubbleTimer = null;
        let respawnTimer = null;
        let debrisList = [];
        let debrisRaf = null;

        function showBubble(text, duration) {
            bubbleEl.textContent = text;
            bubbleEl.classList.add('show');
            if (bubbleTimer) clearTimeout(bubbleTimer);
            bubbleTimer = setTimeout(function () {
                bubbleEl.classList.remove('show');
            }, duration || 1800);
        }

        function spawnDebrisExplosion() {
            const rect = wrap.getBoundingClientRect();
            const originX = rect.left + rect.width / 2;
            const originY = rect.top + rect.height / 2;

            const pieces = [
                { w: 28, h: 28, vx: -4.2, vy: -9.5, vr: -9, svg: '<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="15" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><circle cx="12" cy="14" r="2" fill="#0f172a"/><circle cx="22" cy="14" r="2" fill="#0f172a"/><path d="M12 22 Q17 19 22 22" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/></svg>' },
                { w: 34, h: 34, vx: 3.8, vy: -7.5, vr: 7, svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M4 10 Q20 15 36 10 L35 16 Q20 21 5 16 Z" fill="#ff3385"/></svg>' },
                { w: 42, h: 42, vx: -1.8, vy: -5.2, vr: -5, svg: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/><circle cx="24" cy="19" r="2.4" fill="#1e293b"/><circle cx="24" cy="29" r="2.4" fill="#1e293b"/></svg>' },
                { w: 24, h: 20, vx: 1.6, vy: -11.5, vr: 13, svg: '<svg viewBox="0 0 28 22"><rect x="2" y="2" width="24" height="18" rx="4" fill="#ffb020" stroke="#181410" stroke-width="2"/><rect x="8" y="7" width="3" height="6" rx="1.5" fill="#181410"/><rect x="17" y="7" width="3" height="6" rx="1.5" fill="#181410"/></svg>' },
                { w: 16, h: 8, vx: 6.2, vy: -8.8, vr: 16, svg: '<svg viewBox="0 0 20 10"><polygon points="2,2 18,5 2,8" fill="#f97316"/></svg>' },
                { w: 22, h: 16, vx: -6.0, vy: -8.2, vr: -15, svg: '<svg viewBox="0 0 26 18"><path d="M24 16 L4 4 M11 8 L7 1" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>' },
                { w: 22, h: 16, vx: 5.5, vy: -6.5, vr: 14, svg: '<svg viewBox="0 0 26 18"><path d="M2 16 L22 4 M15 8 L19 1" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>' }
            ];

            pieces.forEach(function (spec, idx) {
                const el = document.createElement('div');
                el.className = 'ny-sm-debris';
                el.style.width = spec.w + 'px';
                el.style.height = spec.h + 'px';
                el.style.left = '0px';
                el.style.top = '0px';
                el.innerHTML = spec.svg;
                document.body.appendChild(el);

                debrisList.push({
                    el: el,
                    x: originX - spec.w / 2 + (idx - 3) * 4,
                    y: originY - spec.h / 2 - 8,
                    vx: spec.vx + (Math.random() - 0.5) * 2.2,
                    vy: spec.vy - Math.random() * 2,
                    rot: 0,
                    vr: spec.vr,
                    h: spec.h,
                    alpha: 1
                });
            });

            if (typeof spawnBurstFn === 'function') {
                spawnBurstFn(originX, originY, 26);
            }

            let frames = 0;
            const floorY = window.innerHeight - 10;

            function stepDebris() {
                frames++;
                let active = 0;

                for (let i = debrisList.length - 1; i >= 0; i--) {
                    const d = debrisList[i];
                    d.vy += 0.48; // гравитация
                    d.x += d.vx;
                    d.y += d.vy;
                    d.rot += d.vr;

                    if (d.y + d.h >= floorY) {
                        d.y = floorY - d.h;
                        d.vy = -d.vy * 0.42;
                        d.vx *= 0.78;
                        d.vr *= 0.65;
                        if (Math.abs(d.vy) < 0.8) d.vy = 0;
                    }

                    if (d.x < 4) {
                        d.x = 4;
                        d.vx = Math.abs(d.vx) * 0.6;
                    } else if (d.x > window.innerWidth - 40) {
                        d.x = window.innerWidth - 40;
                        d.vx = -Math.abs(d.vx) * 0.6;
                    }

                    if (frames > 170) {
                        d.alpha -= 0.035;
                    }

                    if (d.alpha <= 0.02) {
                        d.el.remove();
                        debrisList.splice(i, 1);
                        continue;
                    }

                    d.el.style.opacity = d.alpha.toFixed(2);
                    d.el.style.transform = 'translate3d(' + d.x.toFixed(1) + 'px,' + d.y.toFixed(1) + 'px,0) rotate(' + d.rot.toFixed(1) + 'deg)';
                    active++;
                }

                if (active > 0) {
                    debrisRaf = requestAnimationFrame(stepDebris);
                } else {
                    debrisRaf = null;
                }
            }

            if (debrisRaf) cancelAnimationFrame(debrisRaf);
            debrisRaf = requestAnimationFrame(stepDebris);
        }

        function clearDebris() {
            if (debrisRaf) {
                cancelAnimationFrame(debrisRaf);
                debrisRaf = null;
            }
            debrisList.forEach(function (d) { d.el.remove(); });
            debrisList = [];
        }

        function rebuildSnowman() {
            if (respawnTimer) {
                clearTimeout(respawnTimer);
                respawnTimer = null;
            }
            clearDebris();
            hits = 0;
            isBroken = false;
            wrap.dataset.hits = '0';
            wrap.classList.remove('is-broken', 'is-kicked');
            wrap.classList.add('is-respawning');
            svgEl.style.opacity = '1';
            svgEl.style.pointerEvents = 'auto';
            rebuildBtn.classList.remove('show');
            showBubble('Я снова в строю! ⛄', 1700);
            setTimeout(function () {
                wrap.classList.remove('is-respawning');
            }, 500);
        }

        function handleKick(e) {
            if (e && e.target === rebuildBtn) return;
            if (isBroken) return;

            hits++;
            wrap.dataset.hits = String(hits);

            const rect = wrap.getBoundingClientRect();
            if (typeof spawnBurstFn === 'function') {
                spawnBurstFn(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
            }

            if (hits >= MAX_HITS) {
                isBroken = true;
                wrap.classList.add('is-broken');
                svgEl.style.opacity = '0';
                svgEl.style.pointerEvents = 'none';
                spawnDebrisExplosion();
                showBubble('💥 Рассыпался на снежки!', 2200);
                rebuildBtn.classList.add('show');

                if (respawnTimer) clearTimeout(respawnTimer);
                respawnTimer = setTimeout(rebuildSnowman, RESPAWN_DELAY_MS);
                return;
            }

            // Перезапускаем анимацию удара
            wrap.classList.remove('is-kicked');
            void wrap.offsetWidth;
            wrap.classList.add('is-kicked');

            const pool = KICK_PHRASES[hits - 1] || ['Ой!'];
            showBubble(pool[Math.floor(Math.random() * pool.length)], 1600);
        }

        wrap.addEventListener('click', handleKick);
        wrap.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleKick(e);
            }
        });
        rebuildBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            rebuildSnowman();
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initGarland();
        const burstFn = initSnowAndTrail();
        initKickableSnowman(burstFn);
    });
}());
