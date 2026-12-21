import { useEffect, useRef } from 'react';
import lillyPetalUrl from './assets/lilly-petal.webp';
import lillyPistilUrl from './assets/lilly-pistil.webp';
import lillyStamenUrl from './assets/lilly-stamen.webp';

/**
 * FallingJasmine – gentle fall of white lily flowers built directly from the
 * uploaded lily textures (lilly-petal.webp, lilly-pistil.webp, lilly-stamen.webp).
 *
 * Four sprites are pre-rendered once onto small offscreen canvases:
 *   bloom  – 6-petal open lily bloom with central stamens & pistil
 *   side   – open lily seen at a gentle side fan angle
 *   bud    – slim folded lily bud with cream inner fold
 *   petal  – single loose lily petal
 *
 * Plays a lush opening shower right after the intro animation finishes, then
 * continues with a delicate trickle where every fallen flower stays floating
 * permanently along the bottom of the screen.
 */

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawImgPetal(g, img, length, width) {
  const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  const h = length;
  const w = Math.min(width, h * aspect * 1.15);
  g.drawImage(img, -w / 2, -h, w, h);
}

function buildLilySprite(kind, size, tex) {
  const { petal, pistil, stamen } = tex;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const r = size / 2 - size * 0.05;
  g.translate(size / 2, size / 2);
  g.shadowColor = 'rgba(73, 53, 44, 0.22)';
  g.shadowBlur = r * 0.08;

  if (kind === 'bloom') {
    // Back whorl (3 wider petals)
    for (let i = 0; i < 3; i++) {
      g.save();
      g.rotate((i / 3) * Math.PI * 2 + 0.18);
      drawImgPetal(g, petal, r * 0.94, r * 0.56);
      g.restore();
    }
    // Front whorl (3 offset petals)
    for (let i = 0; i < 3; i++) {
      g.save();
      g.rotate(((i + 0.5) / 3) * Math.PI * 2 + 0.18);
      drawImgPetal(g, petal, r * 0.88, r * 0.5);
      g.restore();
    }
    g.shadowColor = 'transparent';
    // Real stamens & pistil radiating delicately from center
    for (const a of [-0.55, -0.18, 0.22, 0.58]) {
      g.save();
      g.rotate(a);
      const sh = r * 0.44;
      const sw = sh * (stamen.naturalWidth / Math.max(1, stamen.naturalHeight));
      g.drawImage(stamen, -sw / 2, -sh * 0.95, sw, sh);
      g.restore();
    }
    const ph = r * 0.5;
    const pw = ph * (pistil.naturalWidth / Math.max(1, pistil.naturalHeight));
    g.drawImage(pistil, -pw / 2, -ph * 0.95, pw, ph);
  } else if (kind === 'side') {
    g.translate(0, r * 0.34);
    // Gentle side fan of 5 petals
    for (const [deg, sc] of [
      [-60, 0.82],
      [60, 0.82],
      [-32, 0.9],
      [32, 0.9],
      [0, 0.96],
    ]) {
      g.save();
      g.rotate((deg * Math.PI) / 180);
      drawImgPetal(g, petal, r * 1.12 * sc, r * 0.52 * sc);
      g.restore();
    }
    g.shadowColor = 'transparent';
    // Stamens peeking from the flower throat
    for (const a of [-0.28, 0.12, 0.38]) {
      g.save();
      g.rotate(a);
      const sh = r * 0.58;
      const sw = sh * (stamen.naturalWidth / Math.max(1, stamen.naturalHeight));
      g.drawImage(stamen, -sw / 2, -sh, sw, sh);
      g.restore();
    }
  } else if (kind === 'bud') {
    g.translate(0, r * 0.44);
    // Slim folded bud made from 3 layered petals
    g.save();
    g.rotate(-0.14);
    drawImgPetal(g, petal, r * 1.32, r * 0.4);
    g.restore();
    g.save();
    g.rotate(0.14);
    drawImgPetal(g, petal, r * 1.32, r * 0.4);
    g.restore();
    drawImgPetal(g, petal, r * 1.4, r * 0.42);
    g.shadowColor = 'transparent';
    // Tiny green base stem
    g.fillStyle = '#5F8A3E';
    g.beginPath();
    g.ellipse(0, 0, r * 0.08, r * 0.14, 0, 0, Math.PI * 2);
    g.fill();
  } else {
    // Single loose drifting lily petal
    g.translate(0, r * 0.48);
    drawImgPetal(g, petal, r * 1.42, r * 0.72);
  }

  return c;
}

/* ---------- component ---------- */
const MIX = [
  ['bloom', 0.42],
  ['side', 0.18],
  ['bud', 0.14],
  ['petal', 0.26],
];

export default function FallingJasmine({ runId, columnStyle }) {
  const canvasRef = useRef(null);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!runId || reduced) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let W = canvas.clientWidth;
    let H = canvas.clientHeight;
    const fit = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    fit();
    window.addEventListener('resize', fit);

    let raf = 0;
    let stopped = false;

    Promise.all([
      loadImage(lillyPetalUrl),
      loadImage(lillyPistilUrl),
      loadImage(lillyStamenUrl),
    ])
      .then(([petal, pistil, stamen]) => {
        if (stopped) return;
        const SPR = Math.round(96 * dpr);
        const tex = { petal, pistil, stamen };
        const sprites = Object.fromEntries(
          MIX.map(([k]) => [k, buildLilySprite(k, SPR, tex)])
        );

        const pick = () => {
          let r = Math.random();
          for (const [k, w] of MIX) if ((r -= w) <= 0) return k;
          return 'bloom';
        };
        const rand = (a, b) => a + Math.random() * (b - a);

        // Lush opening shower right after intro animation, then continuous gentle trickle
        // Every fallen flower stays permanently floating at the bottom of the screen
        const FIRST_BURST_COUNT = isMobile ? 28 : 44;
        const FIRST_BURST_SPREAD_PX = isMobile ? 520 : 680;
        const MAX_FALLING = isMobile ? 10 : 16;
        const SPAWN_INTERVAL = isMobile ? 0.65 : 0.45;

        const falling = [];
        const floating = [];

        const createParticle = (startAbove = true, extraTopOffset = 0) => {
          const kind = pick();
          const z = rand(0.62, 1);
          const base =
            kind === 'bloom'
              ? rand(18, 26)
              : kind === 'side'
                ? rand(18, 25)
                : kind === 'bud'
                  ? rand(16, 23)
                  : rand(12, 18);
          const size = base * (0.76 + 0.24 * z) * (isMobile ? 0.9 : 1);
          return {
            kind,
            z,
            x: rand(0.04, 0.96) * W,
            y: startAbove ? -size - rand(4, 30) - extraTopOffset : rand(0, H * 0.72),
            size,
            vy: rand(36, 62) * (0.78 + 0.22 * z),
            drift: rand(-7, 10),
            amp: rand(10, 24),
            w: rand(0.7, 1.4),
            ph: rand(0, Math.PI * 2),
            rot: rand(0, Math.PI * 2),
            spin: rand(-0.7, 0.7),
            tilt: rand(0.9, 1.9),
            a: rand(0.84, 0.98) * (0.76 + 0.24 * z),
            age: 0,
            bottomOffset: rand(10, isMobile ? 40 : 50) + size * 0.15,
            floatDir: Math.random() < 0.5 ? -1 : 1,
            bobAmp: rand(1.4, 3.0),
            bobSpeed: rand(1.1, 1.9),
          };
        };

        for (let i = 0; i < FIRST_BURST_COUNT; i++) {
          const stagger = (i / FIRST_BURST_COUNT) * FIRST_BURST_SPREAD_PX + rand(0, 40);
          falling.push(createParticle(true, stagger));
        }

        let last = 0;
        let spawnAcc = 0;

        const drawFlower = (p, x, y, rot, squash, alpha) => {
          if (alpha < 0.02) return;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(x * dpr, y * dpr);
          ctx.rotate(rot);
          ctx.scale(p.kind === 'bloom' ? 1 : squash, p.kind === 'bloom' ? squash : 1);
          const s = p.size * dpr;
          ctx.drawImage(sprites[p.kind], -s / 2, -s / 2, s, s);
          ctx.restore();
        };

        const frame = (now) => {
          if (stopped) return;
          if (!last) last = now;
          const dt = Math.min((now - last) / 1000, 0.05);
          last = now;

          ctx.clearRect(0, 0, canvas.width, canvas.height);

          spawnAcc += dt;
          if (spawnAcc >= SPAWN_INTERVAL && falling.length < MAX_FALLING) {
            spawnAcc = 0;
            falling.push(createParticle(true));
          }

          // Fallen flowers rest peacefully where they landed (no drifting or bobbing)
          for (let i = 0; i < floating.length; i++) {
            const p = floating[i];
            const baseY = Math.min(H - p.bottomOffset, H - 8);
            drawFlower(p, p.x, baseY, p.landRot, p.landSquash, p.a);
          }

          // Continuously falling flowers
          for (let i = falling.length - 1; i >= 0; i--) {
            const p = falling[i];
            p.age += dt;
            p.y += p.vy * dt;
            p.x += (Math.sin(p.age * p.w + p.ph) * p.amp * 0.55 + p.drift) * dt;

            if (p.x < -p.size) p.x = W + p.size * 0.5;
            if (p.x > W + p.size) p.x = -p.size * 0.5;

            const rot = p.rot + p.age * p.spin + Math.sin(p.age * p.w) * 0.32;
            const tumble = Math.cos(p.age * p.tilt + p.ph);
            const squash =
              p.kind === 'bloom'
                ? 0.34 + 0.66 * Math.abs(tumble)
                : 0.62 + 0.38 * Math.abs(tumble);

            const targetY = Math.min(H - p.bottomOffset, H - 8);
            if (p.y >= targetY) {
              p.y = targetY;
              p.landRot = rot;
              p.landSquash = p.kind === 'bloom' ? Math.max(0.75, squash) : Math.max(0.85, squash);
              floating.push(p);
              falling.splice(i, 1);
              continue;
            }

            const fadeIn = Math.min(1, (p.y + p.size) / 60);
            drawFlower(p, p.x, p.y, rot, squash, p.a * fadeIn);
          }

          raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
      })
      .catch(() => {
        // Silently skip if texture decode fails
      });

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', fit);
    };
  }, [runId, reduced]);

  if (!runId || reduced) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        ...columnStyle,
        position: 'fixed',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        height: '100dvh',
        pointerEvents: 'none',
        zIndex: 45,
      }}
    />
  );
}
