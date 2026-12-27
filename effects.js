/**
 * PixiJS WebGL Particle & Fireworks Engine (with automatic HTML5 Canvas 2D fallback)
 * Palette: Rich Red (#D60425), Golden Yellow (#FFB703), Sky Blue (#8ECAE5),
 *          Deep Jade (#068F55), Warm White (#FFF8E7)
 */
window.FestiveFX = (function () {
  const PALETTE_HEX = [0xD60425, 0xFFB703, 0x8ECAE5, 0x068F55, 0xFFF3B0, 0xFFFFFF];
  const PALETTE_CSS = ['#D60425', '#FFB703', '#8ECAE5', '#068F55', '#FFF3B0', '#FFFFFF'];

  let containerEl = null;
  let width = 400;
  let height = 800;
  let mode = 'canvas2d'; // 'pixi' or 'canvas2d'
  let pixiApp = null;
  let pixiGraphics = null;
  let canvas2d = null;
  let ctx2d = null;

  const particles = [];
  let autoShowTimer = null;
  let isNightShow = false;

  function init(el) {
    containerEl = el;
    updateBounds();

    // Attempt PixiJS WebGL initialization first (per Technical Specs: HTML5 / WebGL PixiJS)
    if (window.PIXI && typeof window.PIXI.Application === 'function') {
      try {
        pixiApp = new window.PIXI.Application({
          width,
          height,
          backgroundAlpha: 0,
          antialias: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          autoDensity: true
        });
        containerEl.innerHTML = '';
        containerEl.appendChild(pixiApp.view);
        pixiGraphics = new window.PIXI.Graphics();
        pixiApp.stage.addChild(pixiGraphics);
        mode = 'pixi';
        pixiApp.ticker.add((delta) => stepAndRender(delta));
      } catch (err) {
        setupCanvas2DFallback();
      }
    } else {
      setupCanvas2DFallback();
    }

    window.addEventListener('resize', handleResize);
    // Gentle ambient sparkles on load
    spawnAmbientSparkles(12);
  }

  function setupCanvas2DFallback() {
    mode = 'canvas2d';
    containerEl.innerHTML = '';
    canvas2d = document.createElement('canvas');
    containerEl.appendChild(canvas2d);
    ctx2d = canvas2d.getContext('2d');
    resizeCanvas2D();

    let last = performance.now();
    function loop(now) {
      const dt = Math.min((now - last) / 16.667, 2.2);
      last = now;
      stepAndRender(dt);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  function updateBounds() {
    if (!containerEl) return;
    const rect = containerEl.getBoundingClientRect();
    width = Math.max(300, Math.round(rect.width || 400));
    height = Math.max(500, Math.round(rect.height || 800));
  }

  function resizeCanvas2D() {
    if (!canvas2d || !ctx2d) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas2d.width = Math.round(width * dpr);
    canvas2d.height = Math.round(height * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function handleResize() {
    updateBounds();
    if (mode === 'pixi' && pixiApp) {
      pixiApp.renderer.resize(width, height);
    } else {
      resizeCanvas2D();
    }
  }

  function getLocalCoords(clientX, clientY) {
    if (!containerEl) return { x: width * 0.5, y: height * 0.4 };
    const rect = containerEl.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function spawnFirework(x, y, options = {}) {
    const count = options.count || 42;
    const colorIdx = Math.floor(Math.random() * PALETTE_HEX.length);
    const secondaryIdx = (colorIdx + 1 + Math.floor(Math.random() * 2)) % PALETTE_HEX.length;
    const power = options.power || 4.8;

    // Outer explosive burst ring
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = (0.45 + Math.random() * 0.85) * power;
      const idx = i % 3 === 0 ? secondaryIdx : colorIdx;
      particles.push({
        kind: 'spark',
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.065,
        drag: 0.965,
        size: 2.2 + Math.random() * 2.6,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.012,
        colorHex: PALETTE_HEX[idx],
        colorCss: PALETTE_CSS[idx]
      });
    }

    // Bright golden core flash
    for (let i = 0; i < 12; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 2.1;
      particles.push({
        kind: 'spark',
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.03,
        drag: 0.94,
        size: 3.2,
        alpha: 1,
        decay: 0.032,
        colorHex: 0xFFF8D6,
        colorCss: '#FFF8D6'
      });
    }
  }

  function spawnConfetti(x, y, count = 34) {
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * PALETTE_HEX.length);
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
      const speed = 2.6 + Math.random() * 6.2;
      particles.push({
        kind: 'confetti',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        gravity: 0.14,
        drag: 0.985,
        w: 5 + Math.random() * 5,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        alpha: 1,
        decay: 0.009 + Math.random() * 0.007,
        colorHex: PALETTE_HEX[idx],
        colorCss: PALETTE_CSS[idx]
      });
    }
  }

  function spawnSparklerSpray(x, y, count = 24) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 4.4;
      const isGold = Math.random() > 0.25;
      particles.push({
        kind: 'spark',
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        gravity: 0.1,
        drag: 0.95,
        size: 1.8 + Math.random() * 2,
        alpha: 1,
        decay: 0.024 + Math.random() * 0.015,
        colorHex: isGold ? 0xFFB703 : 0xFFFFFF,
        colorCss: isGold ? '#FFB703' : '#FFFFFF'
      });
    }
  }

  function spawnAmbientSparkles(count = 8) {
    for (let i = 0; i < count; i++) {
      const idx = Math.random() > 0.4 ? 1 : 2;
      particles.push({
        kind: 'ambient',
        x: Math.random() * width,
        y: Math.random() * height * 0.7,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.25 - Math.random() * 0.35,
        size: 1.5 + Math.random() * 2.2,
        alpha: 0.75,
        decay: 0.006 + Math.random() * 0.005,
        colorHex: PALETTE_HEX[idx],
        colorCss: PALETTE_CSS[idx]
      });
    }
  }

  function launchFireworkShow(active) {
    isNightShow = active;
    if (autoShowTimer) {
      clearInterval(autoShowTimer);
      autoShowTimer = null;
    }
    if (!active) return;

    // Immediate celebratory volley
    spawnFirework(width * 0.28, height * 0.22, { count: 44, power: 4.8 });
    setTimeout(() => spawnFirework(width * 0.72, height * 0.25, { count: 44, power: 4.8 }), 280);
    setTimeout(() => spawnFirework(width * 0.5, height * 0.17, { count: 54, power: 5.4 }), 620);

    autoShowTimer = setInterval(() => {
      if (!isNightShow) return;
      const rx = width * (0.16 + Math.random() * 0.68);
      const ry = height * (0.12 + Math.random() * 0.34);
      spawnFirework(rx, ry, { count: 38, power: 4.5 });
    }, 1450);
  }

  function stepAndRender(delta) {
    const dt = delta || 1;
    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      if (p.kind === 'spark') {
        p.px = p.x;
        p.py = p.y;
        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;
      } else if (p.kind === 'confetti') {
        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;
        p.alpha -= p.decay * dt;
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;
      }

      if (p.alpha <= 0.02 || p.y > height + 40) {
        particles.splice(i, 1);
      }
    }

    // Cap particle pool for silky 60fps on mobile devices
    if (particles.length > 420) {
      particles.splice(0, particles.length - 420);
    }

    if (mode === 'pixi' && pixiGraphics) {
      pixiGraphics.clear();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.kind === 'spark') {
          pixiGraphics.lineStyle(p.size * 0.9, p.colorHex, Math.max(0, p.alpha));
          pixiGraphics.moveTo(p.px, p.py);
          pixiGraphics.lineTo(p.x, p.y);
          pixiGraphics.lineStyle(0);
          pixiGraphics.beginFill(p.colorHex, Math.max(0, p.alpha));
          pixiGraphics.drawCircle(p.x, p.y, p.size * 0.65);
          pixiGraphics.endFill();
        } else if (p.kind === 'confetti') {
          pixiGraphics.beginFill(p.colorHex, Math.max(0, p.alpha));
          const cos = Math.cos(p.rot);
          const w = Math.max(1.5, Math.abs(p.w * cos));
          pixiGraphics.drawRoundedRect(p.x - w * 0.5, p.y - p.h * 0.5, w, p.h, 1.5);
          pixiGraphics.endFill();
        } else {
          pixiGraphics.beginFill(p.colorHex, Math.max(0, p.alpha));
          pixiGraphics.drawCircle(p.x, p.y, p.size);
          pixiGraphics.endFill();
        }
      }
    } else if (ctx2d) {
      ctx2d.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx2d.globalAlpha = Math.max(0, p.alpha);
        if (p.kind === 'spark') {
          ctx2d.strokeStyle = p.colorCss;
          ctx2d.lineWidth = p.size * 0.9;
          ctx2d.lineCap = 'round';
          ctx2d.beginPath();
          ctx2d.moveTo(p.px, p.py);
          ctx2d.lineTo(p.x, p.y);
          ctx2d.stroke();

          ctx2d.fillStyle = p.colorCss;
          ctx2d.beginPath();
          ctx2d.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
          ctx2d.fill();
        } else if (p.kind === 'confetti') {
          ctx2d.save();
          ctx2d.translate(p.x, p.y);
          ctx2d.rotate(p.rot);
          ctx2d.fillStyle = p.colorCss;
          ctx2d.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
          ctx2d.restore();
        } else {
          ctx2d.fillStyle = p.colorCss;
          ctx2d.beginPath();
          ctx2d.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
      ctx2d.globalAlpha = 1;
    }
  }

  return {
    init,
    getLocalCoords,
    spawnFirework,
    spawnConfetti,
    spawnSparklerSpray,
    spawnAmbientSparkles,
    launchFireworkShow,
    getRendererMode: () => mode,
    getDimensions: () => ({ width, height })
  };
})();
