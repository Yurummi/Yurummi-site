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
    }

    document.addEventListener('DOMContentLoaded', function () {
        initGarland();
        initSnowAndTrail();
    });
}());
