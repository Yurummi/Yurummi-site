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
        const GARLAND_MODES = [
            'ny-garland--wave',
            'ny-garland--alternate',
            'ny-garland--chase',
            'ny-garland--twinkle',
            'ny-garland--ripple',
            'ny-garland--breathing'
        ];
        const MODE_SWITCH_MS = 10000;
        let lastCount = 0;
        let modeIdx = 0;

        function buildBulbs() {
            const count = Math.ceil(window.innerWidth / 38) + 2;
            if (count === lastCount) return;
            lastCount = count;

            const center = (count - 1) / 2;
            const frag = document.createDocumentFragment();
            for (let i = 0; i < count; i++) {
                const unit = document.createElement('div');
                unit.className = 'ny-bulb-unit';

                const colorClass = BULB_CLASSES[i % BULB_CLASSES.length];
                const twinkleDur = (1.7 + (i % 5) * 0.35).toFixed(2) + 's';
                const twinkleDelay = ((i * 0.43) % 2.6).toFixed(2) + 's';
                const swayDur = (3.4 + (i % 4) * 0.45).toFixed(2) + 's';
                const swayDelay = ((i * 0.31) % 2).toFixed(2) + 's';
                const centerDist = Math.abs(i - center).toFixed(1);

                unit.innerHTML =
                    '<svg class="ny-cord-svg" viewBox="0 0 38 10" preserveAspectRatio="none">' +
                        '<path d="M0,1 Q19,9 38,1" fill="none" stroke="rgba(45, 52, 66, 0.9)" stroke-width="1.5"/>' +
                    '</svg>' +
                    '<div class="ny-bulb-wrap" style="--sway-dur:' + swayDur + ';--sway-delay:' + swayDelay + ';">' +
                        '<span class="ny-bulb-socket"></span>' +
                        '<span class="ny-bulb ' + colorClass + '" style="--i:' + i + ';--step2:' + (i % 2) + ';--step4:' + (i % 4) + ';--center-dist:' + centerDist + ';--twinkle-dur:' + twinkleDur + ';--twinkle-delay:' + twinkleDelay + ';"></span>' +
                    '</div>';

                frag.appendChild(unit);
            }

            container.innerHTML = '';
            container.appendChild(frag);
        }

        function applyMode(nextMode, withFade) {
            const swap = () => {
                GARLAND_MODES.forEach((cls) => container.classList.remove(cls));
                container.classList.add(nextMode);
                container.dataset.mode = nextMode.replace('ny-garland--', '');
            };

            if (!withFade) {
                swap();
                return;
            }
            container.classList.add('is-switching');
            setTimeout(() => {
                swap();
                container.classList.remove('is-switching');
            }, 280);
        }

        const nav = document.querySelector('nav');
        function syncGarlandTop() {
            if (!nav) return;
            const rect = nav.getBoundingClientRect();
            container.style.top = Math.max(0, Math.round(rect.bottom) - 1) + 'px';
        }

        buildBulbs();
        syncGarlandTop();
        applyMode(GARLAND_MODES[modeIdx], false);

        if (!prefersReducedMotion) {
            setInterval(() => {
                modeIdx = (modeIdx + 1) % GARLAND_MODES.length;
                applyMode(GARLAND_MODES[modeIdx], true);
            }, MODE_SWITCH_MS);
        }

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
    // 3. ИНТЕРАКТИВНЫЙ СНЕГОВИК (КЛАССИКА + МЕГА-БОСС + УКЛОНЕНИЕ)
    // ==========================================
    function initKickableSnowman(spawnBurstFn) {
        const RESPAWN_DELAY_MS = 4200;
        const CLASSIC_NEEDED_FOR_MEGA = 3;
        const DODGE_CHANCE = 0.07; // 7% шанс уворота

        function rollClassicHits() {
            return 4 + Math.floor(Math.random() * 3); // от 4 до 6 ударов
        }

        function rollMegaHits() {
            return 7 + Math.floor(Math.random() * 3); // от 7 до 9 ударов для босса
        }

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
            '<div class="ny-sm-hp-bar" id="ny-sm-hp-bar" aria-hidden="true"></div>' +
            '<svg class="ny-snowman-svg" viewBox="0 0 96 124" xmlns="http://www.w3.org/2000/svg">' +
                '<ellipse cx="48" cy="115" rx="30" ry="6.5" fill="rgba(186, 230, 253, 0.28)"/>' +
                '<g class="ny-sm-part ny-sm-base">' +
                    '<circle cx="48" cy="94" r="22" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>' +
                    '<circle cx="48" cy="89" r="2.3" fill="#1e293b"/>' +
                    '<circle cx="48" cy="98" r="2.3" fill="#1e293b"/>' +
                '</g>' +
                /* Обычные ручки-веточки */
                '<g class="ny-sm-part ny-sm-normal-only ny-sm-arm-l">' +
                    '<path d="M29 67 L10 54 M17 59 L12 50" stroke="#78350f" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-normal-only ny-sm-arm-r">' +
                    '<path d="M67 67 L86 54 M79 59 L84 50" stroke="#78350f" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
                '</g>' +
                /* Мега-руки (бицепсы) для 2-й стадии */
                '<g class="ny-sm-part ny-sm-mega-only ny-sm-muscle-l">' +
                    '<path d="M28 63 C14 63 8 54 11 44 C13 39 20 40 20 46 C20 51 24 53 29 53" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/>' +
                    '<circle cx="14.5" cy="43" r="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-mega-only ny-sm-muscle-r">' +
                    '<path d="M68 63 C82 63 88 54 85 44 C83 39 76 40 76 46 C76 51 72 53 67 53" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/>' +
                    '<circle cx="81.5" cy="43" r="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-torso">' +
                    '<circle cx="48" cy="67" r="17" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
                    '<circle cx="48" cy="66" r="2.1" fill="#1e293b"/>' +
                    '<circle cx="48" cy="74" r="2.1" fill="#1e293b"/>' +
                    '<path d="M33 54 Q48 59.5 63 54 L62 60.5 Q48 65.5 34 60.5 Z" fill="#ff3385"/>' +
                    '<path d="M55 57 L62 70 L56 72 L51 59 Z" fill="#e11d74"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-head">' +
                    '<circle cx="48" cy="41" r="13.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>' +
                    /* Повязка бойца для Мега-стадии */
                    '<g class="ny-sm-mega-only">' +
                        '<path d="M34.5 34 Q48 36 61.5 34 L61 37.5 Q48 39.5 35 37.5 Z" fill="#ff3385"/>' +
                        '<path d="M61 35.5 L69 32 L67 36.5 Z" fill="#e11d74"/>' +
                        '<path d="M61 37 L69 39 L65 41 Z" fill="#be185d"/>' +
                    '</g>' +
                    '<circle cx="43.5" cy="39" r="2" fill="#0f172a"/>' +
                    '<circle cx="52.5" cy="39" r="2" fill="#0f172a"/>' +
                    /* Суровые брови в Мега-стадии */
                    '<g class="ny-sm-mega-only">' +
                        '<path d="M40 35.5 L46 37.8 M56 35.5 L50 37.8" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>' +
                    '</g>' +
                    '<ellipse cx="39" cy="43.5" rx="2.4" ry="1.5" fill="#ff66b2" opacity="0.65"/>' +
                    '<ellipse cx="57" cy="43.5" rx="2.4" ry="1.5" fill="#ff66b2" opacity="0.65"/>' +
                    '<polygon points="48,40.5 59.5,43 48,45.5" fill="#f97316"/>' +
                    '<path class="ny-sm-normal-only" d="M43 48 Q48 51.5 53 48" fill="none" stroke="#0f172a" stroke-width="1.9" stroke-linecap="round"/>' +
                    '<path class="ny-sm-mega-only" d="M43.5 49.5 Q48 47 52.5 49.5" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>' +
                    '<path class="ny-sm-cracks" d="M39 34 L43 40 L40 46 M53 46 L49 52 M40 62 L45 70 L42 77 M54 64 L50 71" fill="none" stroke="#64748b" stroke-width="1.4" stroke-linecap="round"/>' +
                '</g>' +
                '<g class="ny-sm-part ny-sm-hat">' +
                    '<rect x="36.5" y="13" width="23" height="17.5" rx="4.2" fill="#ffb020" stroke="#181410" stroke-width="1.8"/>' +
                    '<rect x="41.8" y="18" width="2.9" height="6.2" rx="1.4" fill="#181410"/>' +
                    '<rect x="51.3" y="18" width="2.9" height="6.2" rx="1.4" fill="#181410"/>' +
                    '<path d="M45.2 26 Q48 28 50.8 26" fill="none" stroke="#181410" stroke-width="1.6" stroke-linecap="round"/>' +
                '</g>' +
            '</svg>' +
            '<button type="button" class="ny-sm-rebuild" id="ny-sm-rebuild">❄️ Слепить заново</button>';

        document.body.appendChild(wrap);

        const svgEl = wrap.querySelector('.ny-snowman-svg');
        const bubbleEl = wrap.querySelector('#ny-sm-bubble');
        const hpBarEl = wrap.querySelector('#ny-sm-hp-bar');
        const rebuildBtn = wrap.querySelector('#ny-sm-rebuild');

        const NORMAL_PHRASES = [
            'Эй, я вообще-то мирный!',
            'Ай! Холодно же!',
            'За что?! Я просто стою тут!',
            'Ой! Поаккуратнее с тапками!',
            'Полегче с ботинками!!',
            'Ты чего пинаешься?!',
            'Хей, коробочка чуть не слетела!',
            'Больно вообще-то! ❄️',
            'Ой-ой, пошла трещина...',
            'Я же просто декор!!'
        ];

        const LAST_HIT_PHRASES = [
            'НЕЕЕЕТ, Я ЩАС РАССЫПЛЮСЬ—',
            'Пощади, скоро Новый год! 😭',
            'Последняя снежинка осталась...'
        ];

        const MEGA_SPAWN_PHRASES = [
            '😤 ТЫ СЛОМАЛ ТРЁХ БРАТЬЕВ! ПОГОВОРИМ?!',
            '💪 МЕГА-СНЕГОВИК ВЫШЕЛ НА ЗАЩИТУ!',
            '🔥 ХВАТИТ ОБИЖАТЬ МАЛЕНЬКИХ!'
        ];

        const MEGA_PHRASES = [
            'ХА! Даже не поцарапал! 🛡️',
            'Слишком плотный наст, бро!',
            'Ты сейчас ногу об меня отобьёшь!',
            'Ещё держусь! Бесполезно! 💪',
            'Уф... треснул бицепс, но стою!',
            'Ну ты упёртый! Бей сильнее!',
            'Мега-снег так просто не сдаётся!'
        ];

        const DODGE_PHRASES = [
            '💨 Мимо! Не попал!',
            '😜 Увернулся! Слишком медленно!',
            '💨 Ловкий шаг в сторону!',
            '❄️ Эй, косой!'
        ];

        const BREAK_PHRASES = [
            '💥 Рассыпался в сугроб!',
            '💥 Ладно, твоя взяла! ❄️',
            '💥 Критический пинок!',
            '💥 Ох... развалился на комки!'
        ];

        let classicBreaks = 0;
        let maxHits = rollClassicHits();
        let hits = 0;
        let isMega = false;
        let isBroken = false;
        let isDodging = false;
        let bubbleTimer = null;
        let respawnTimer = null;
        let dodgeTimer = null;
        let debrisList = [];
        let debrisRaf = null;
        let lastPhrase = '';

        function pickRandomPhrase(list) {
            if (!list || !list.length) return '';
            let candidate = list[Math.floor(Math.random() * list.length)];
            if (list.length > 1 && candidate === lastPhrase) {
                candidate = list[(list.indexOf(candidate) + 1) % list.length];
            }
            lastPhrase = candidate;
            return candidate;
        }

        function updateHpBar() {
            if (!isMega || isBroken) {
                hpBarEl.innerHTML = '';
                return;
            }
            const remaining = Math.max(0, maxHits - hits);
            let html = '';
            for (let i = 0; i < maxHits; i++) {
                html += '<span class="ny-sm-hp-pip' + (i >= remaining ? ' lost' : '') + '"></span>';
            }
            hpBarEl.innerHTML = html;
        }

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

            // Разные стили разлёта: фонтан, сильный отброс вправо, обвал, снежный вихрь
            const MODES = ['fountain', 'knockback', 'collapse', 'cyclone'];
            const mode = MODES[Math.floor(Math.random() * MODES.length)];

            const basePieces = [
                { w: 30, h: 30, svg: '<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="15" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><circle cx="12" cy="14" r="2" fill="#0f172a"/><circle cx="22" cy="14" r="2" fill="#0f172a"/><path d="M12 22 Q17 19 22 22" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/></svg>' },
                { w: 38, h: 38, svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M4 10 Q20 15 36 10 L35 16 Q20 21 5 16 Z" fill="#ff3385"/></svg>' },
                { w: 46, h: 46, svg: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/><circle cx="24" cy="19" r="2.4" fill="#1e293b"/><circle cx="24" cy="29" r="2.4" fill="#1e293b"/></svg>' },
                { w: 26, h: 22, svg: '<svg viewBox="0 0 28 22"><rect x="2" y="2" width="24" height="18" rx="4" fill="#ffb020" stroke="#181410" stroke-width="2"/><rect x="8" y="7" width="3" height="6" rx="1.5" fill="#181410"/><rect x="17" y="7" width="3" height="6" rx="1.5" fill="#181410"/></svg>' },
                { w: 18, h: 9, svg: '<svg viewBox="0 0 20 10"><polygon points="2,2 18,5 2,8" fill="#f97316"/></svg>' },
                { w: 26, h: 18, svg: '<svg viewBox="0 0 26 18"><path d="M24 16 L4 4 M11 8 L7 1" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>' },
                { w: 26, h: 18, svg: '<svg viewBox="0 0 26 18"><path d="M2 16 L22 4 M15 8 L19 1" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>' }
            ];

            // Добавляем лишние снежные комки и повязку для Мега-формы
            const extraSnowballs = 3 + Math.floor(Math.random() * 4);
            for (let s = 0; s < extraSnowballs; s++) {
                const sz = 12 + Math.floor(Math.random() * 12);
                basePieces.push({
                    w: sz,
                    h: sz,
                    svg: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/></svg>'
                });
            }

            basePieces.forEach(function (spec, idx) {
                let vx, vy, vr, gravity = 0.48;
                if (mode === 'fountain') {
                    vx = (Math.random() - 0.3) * 8.5;
                    vy = -(8 + Math.random() * 7.5);
                    vr = (Math.random() - 0.5) * 26;
                } else if (mode === 'knockback') {
                    vx = 3.5 + Math.random() * 10.5;
                    vy = -(4 + Math.random() * 7);
                    vr = 8 + Math.random() * 14;
                } else if (mode === 'collapse') {
                    vx = (Math.random() - 0.45) * 4.5;
                    vy = -(1.5 + Math.random() * 3.5);
                    vr = (Math.random() - 0.5) * 14;
                    gravity = 0.6;
                } else {
                    const a = (idx / basePieces.length) * Math.PI * 2;
                    vx = Math.cos(a) * (4 + Math.random() * 4) + 2;
                    vy = Math.sin(a) * 4 - 8.5;
                    vr = (idx % 2 === 0 ? 1 : -1) * (14 + Math.random() * 12);
                    gravity = 0.36;
                }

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
                    x: originX - spec.w / 2 + (Math.random() - 0.5) * 18,
                    y: originY - spec.h / 2 + (Math.random() - 0.5) * 16,
                    vx: vx,
                    vy: vy,
                    vr: vr,
                    rot: Math.random() * 40 - 20,
                    gravity: gravity,
                    h: spec.h,
                    alpha: 1
                });
            });

            if (typeof spawnBurstFn === 'function') {
                spawnBurstFn(originX, originY, 32);
            }

            let frames = 0;
            const floorY = window.innerHeight - 10;

            function stepDebris() {
                frames++;
                let active = 0;

                for (let i = debrisList.length - 1; i >= 0; i--) {
                    const d = debrisList[i];
                    d.vy += d.gravity;
                    d.x += d.vx;
                    d.y += d.vy;
                    d.rot += d.vr;

                    if (d.y + d.h >= floorY) {
                        d.y = floorY - d.h;
                        d.vy = -d.vy * (0.38 + Math.random() * 0.12);
                        d.vx *= 0.8;
                        d.vr *= 0.65;
                        if (Math.abs(d.vy) < 0.8) d.vy = 0;
                    }

                    if (d.x < 4) {
                        d.x = 4;
                        d.vx = Math.abs(d.vx) * 0.65;
                    } else if (d.x > window.innerWidth - 40) {
                        d.x = window.innerWidth - 40;
                        d.vx = -Math.abs(d.vx) * 0.65;
                    }

                    if (frames > 175) {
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
            if (dodgeTimer) {
                clearTimeout(dodgeTimer);
                dodgeTimer = null;
            }
            clearDebris();
            hits = 0;
            isBroken = false;
            isDodging = false;

            if (classicBreaks >= CLASSIC_NEEDED_FOR_MEGA) {
                isMega = true;
                maxHits = rollMegaHits();
                classicBreaks = 0;
            } else {
                isMega = false;
                maxHits = rollClassicHits();
            }

            wrap.dataset.hits = '0';
            wrap.dataset.variant = isMega ? 'mega' : 'classic';
            wrap.classList.remove('is-broken', 'is-kicked', 'is-dodging', 'is-mega', 'is-morphing', 'is-damaged-1', 'is-damaged-2', 'is-last-hit');
            if (isMega) {
                wrap.classList.add('is-mega', 'is-morphing');
                setTimeout(function () {
                    wrap.classList.remove('is-morphing');
                }, 500);
            } else {
                wrap.classList.add('is-respawning');
                setTimeout(function () {
                    wrap.classList.remove('is-respawning');
                }, 500);
            }

            svgEl.style.opacity = '1';
            svgEl.style.pointerEvents = 'auto';
            rebuildBtn.classList.remove('show');
            updateHpBar();

            if (isMega) {
                const rect = wrap.getBoundingClientRect();
                if (typeof spawnBurstFn === 'function') {
                    spawnBurstFn(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
                }
                showBubble(pickRandomPhrase(MEGA_SPAWN_PHRASES), 2400);
            } else {
                showBubble(pickRandomPhrase(['Я снова в строю! ⛄', 'Меня снова слепили!', 'Опять за старое? ❄️']), 1700);
            }
        }

        function handleKick(e) {
            if (e && e.target === rebuildBtn) return;
            if (isBroken || isDodging) return;

            // 7% шанс уворота (шаг в сторону)
            if (Math.random() < DODGE_CHANCE) {
                isDodging = true;
                wrap.classList.remove('is-kicked');
                wrap.classList.add('is-dodging');
                const rect = wrap.getBoundingClientRect();
                if (typeof spawnBurstFn === 'function') {
                    spawnBurstFn(rect.left + rect.width / 2, rect.top + rect.height / 2, 7);
                }
                showBubble(pickRandomPhrase(DODGE_PHRASES), 1300);
                dodgeTimer = setTimeout(function () {
                    wrap.classList.remove('is-dodging');
                    isDodging = false;
                }, 380);
                return;
            }

            hits++;
            wrap.dataset.hits = String(hits);

            const rect = wrap.getBoundingClientRect();
            if (typeof spawnBurstFn === 'function') {
                spawnBurstFn(rect.left + rect.width / 2, rect.top + rect.height / 2, isMega ? 16 : 10);
            }

            // Финальный удар — рассыпается!
            if (hits >= maxHits) {
                isBroken = true;
                if (!isMega) {
                    classicBreaks++;
                }
                wrap.classList.add('is-broken');
                svgEl.style.opacity = '0';
                svgEl.style.pointerEvents = 'none';
                updateHpBar();
                spawnDebrisExplosion();

                if (!isMega && classicBreaks >= CLASSIC_NEEDED_FOR_MEGA) {
                    showBubble('⚠️ 3/3 сломано... Сейчас выйдет КТО-ТО БОЛЬШОЙ!', 2400);
                } else {
                    showBubble(pickRandomPhrase(BREAK_PHRASES), 2200);
                }
                rebuildBtn.classList.add('show');

                if (respawnTimer) clearTimeout(respawnTimer);
                respawnTimer = setTimeout(rebuildSnowman, RESPAWN_DELAY_MS);
                return;
            }

            // Анимация отдачи
            wrap.classList.remove('is-kicked');
            void wrap.offsetWidth;
            wrap.classList.add('is-kicked');

            const progress = hits / maxHits;
            const remaining = maxHits - hits;
            if (progress >= 0.4) wrap.classList.add('is-damaged-1');
            if (progress >= 0.7) wrap.classList.add('is-damaged-2');
            if (remaining === 1) wrap.classList.add('is-last-hit');

            if (isMega) {
                updateHpBar();
                showBubble(pickRandomPhrase(MEGA_PHRASES), 1700);
            } else if (remaining === 1) {
                showBubble(pickRandomPhrase(LAST_HIT_PHRASES), 1600);
            } else {
                showBubble(pickRandomPhrase(NORMAL_PHRASES), 1600);
            }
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
