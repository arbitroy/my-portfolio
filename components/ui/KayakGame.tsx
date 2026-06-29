'use client';

import { useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

interface Props {
  onClose: () => void;
}

// Stardew Valley-inspired palette
const C = {
  waterDeep:   '#164d8e',
  waterMid:    '#1e6ab0',
  waterShim:   '#3a94d4',
  foamMid:     '#7ab8e0',
  foamLight:   '#b8dcf2',
  rockOutline: '#1a1410',
  rockDark:    '#483c30',
  rockBase:    '#786a5a',
  rockLight:   '#a89e92',
  logOutline:  '#180c04',
  logDark:     '#5a3014',
  logBase:     '#8c5a2a',
  logLight:    '#c08040',
  hullOutline: '#780e0e',
  hullDark:    '#a01818',
  hullBase:    '#cc2020',
  hullLight:   '#e84848',
  padDark:     '#966010',
  padBase:     '#c89018',
  padLight:    '#f0d040',
  skin:        '#f0a060',
  hair:        '#28180a',
  shirt:       '#c03030',
  ui:          '#e8dfc0',
  uiDim:       '#98a080',
  danger:      '#e03030',
  overlay:     'rgba(8,22,46,0.90)'
} as const;

const PIXEL        = 4;
const LANE_COUNT   = 7;
const KAYAK_W      = 38;
const KAYAK_H      = 24;
const OBSTACLE_W   = 48;
const OBSTACLE_H   = 32;
const INITIAL_SPEED = 6.5;
const SPEED_INC    = 0.0012;

interface Dim { w: number; h: number; laneW: number }
interface Obstacle {
  lane: number;
  x:    number;
  y:    number;
  type: 'rock' | 'log';
}

function snap(v: number) { return Math.round(v / PIXEL) * PIXEL; }

function px(
  ctx:   CanvasRenderingContext2D,
  x:     number, y: number,
  w:     number, h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(snap(x), snap(y), Math.max(PIXEL, snap(Math.abs(w))), Math.max(PIXEL, snap(Math.abs(h))));
}

// ── Water ─────────────────────────────────────────────────────────────────────

function drawWater(ctx: CanvasRenderingContext2D, { w, h, laneW }: Dim, offset: number) {
  // Base coat
  ctx.fillStyle = C.waterDeep;
  ctx.fillRect(0, 0, w, h);

  // Alternating lane tint (very subtle depth)
  for (let l = 0; l < LANE_COUNT; l++) {
    if (l % 2 === 0) {
      ctx.fillStyle = 'rgba(22, 90, 168, 0.30)';
      ctx.fillRect(snap(l * laneW), 0, snap(laneW), h);
    }
  }

  // Vertical flow streaks — organic, irregular spacing per column
  const SXG = PIXEL * 7;  // column spacing = 28 px

  for (let col = 0; col < w; col += SXG) {
    const ci = Math.floor(col / SXG);
    const nearDiv = [1, 2, 3, 4].some((d) => Math.abs(col - d * laneW) < PIXEL * 2);
    if (nearDiv) continue;

    // Each column gets its own pseudo-random period, phase, height, and opacity
    // so no two columns repeat at the same rhythm
    const period  = PIXEL * (10 + ((ci * 7 + 3)  % 8));   // 40–68 px between streaks
    const phase   = PIXEL * (((ci * 13 + 11) % period));   // unique start offset
    const sh      = PIXEL * (2 + ((ci * 5 + 2)  % 3));    // 8, 12, or 16 px tall
    const opacity = 0.13 + ((ci * 3 + 1) % 5) * 0.03;     // 0.13 – 0.25

    for (let row = -((offset * 0.85 + phase) % period); row < h + sh; row += period) {
      ctx.fillStyle = `rgba(190, 228, 255, ${opacity})`;
      ctx.fillRect(snap(col + PIXEL), snap(row), PIXEL, sh);
    }
  }

  // Lane dividers — single faint dark line
  for (let l = 1; l < LANE_COUNT; l++) {
    ctx.fillStyle = 'rgba(10, 50, 110, 0.50)';
    ctx.fillRect(snap(l * laneW), 0, PIXEL, h);
  }
}

// ── Rock ──────────────────────────────────────────────────────────────────────

function drawRock(ctx: CanvasRenderingContext2D, x: number, y: number) {
  const W = OBSTACLE_W, H = OBSTACLE_H;
  const P = PIXEL;

  // Drop shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(snap(x + P * 2), snap(y + H - P), snap(W - P * 2), P * 3);

  // Outline silhouette (irregular rocky shape)
  px(ctx, x + P * 2, y,           W - P * 4, H - P * 2, C.rockOutline);
  px(ctx, x + P,     y + P * 2,   W - P * 2, H - P * 4, C.rockOutline);
  // Jagged top bumps
  px(ctx, x + P * 4, y - P,       P * 3,     P * 2,     C.rockOutline);
  px(ctx, x + P * 9, y - P,       P * 2,     P * 2,     C.rockOutline);

  // Rock body
  px(ctx, x + P * 2, y + P,       W - P * 5, H - P * 4, C.rockBase);
  px(ctx, x + P * 3, y,           W - P * 6, P * 2,     C.rockBase);
  px(ctx, x + P * 4, y - P,       P * 3,     P,         C.rockBase);
  px(ctx, x + P * 9, y,           P * 2,     P * 2,     C.rockBase);

  // Dark shadow area (bottom-right of rock)
  px(ctx, x + P * 7, y + P * 3,   P * 3,     H - P * 6, C.rockDark);
  px(ctx, x + P * 4, y + H - P*4, P * 5,     P * 2,     C.rockDark);

  // Top highlight (top-left catch-light)
  px(ctx, x + P * 2, y + P,       P * 2,     P * 2,     C.rockLight);
  px(ctx, x + P * 4, y,           P * 2,     P,         C.rockLight);

  // Foam ring
  ctx.fillStyle = 'rgba(140, 208, 245, 0.60)';
  ctx.fillRect(snap(x - P * 2), snap(y + H - P * 3), snap(W + P * 4), P * 2);
  ctx.fillStyle = 'rgba(200, 238, 255, 0.35)';
  ctx.fillRect(snap(x - P), snap(y + H - P * 2), snap(W + P * 2), P);
}

// ── Log ───────────────────────────────────────────────────────────────────────

function drawLog(ctx: CanvasRenderingContext2D, x: number, y: number) {
  const W = OBSTACLE_W, H = OBSTACLE_H;
  const P = PIXEL;

  // Drop shadow
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(snap(x + P), snap(y + H - P), snap(W - P * 2), P * 3);

  // Outline
  px(ctx, x,      y + P * 2, W,      H - P * 4, C.logOutline);

  // Cylinder body
  px(ctx, x + P,  y + P * 3, W - P * 2, H - P * 6, C.logBase);

  // Top rounded highlight
  px(ctx, x + P * 2, y + P * 2, W - P * 4, P * 2, C.logLight);

  // Bottom shadow
  px(ctx, x + P * 2, y + H - P * 5, W - P * 4, P * 2, C.logDark);

  // Left end cap (shows grain rings)
  px(ctx, x,      y + P * 2, P * 3,  H - P * 4, C.logDark);
  px(ctx, x + P,  y + P * 3, P * 2,  H - P * 6, '#9a6030');  // mid ring
  px(ctx, x + P,  y + P * 3, P,      H - P * 6, C.logLight); // center dot

  // Right end cap
  px(ctx, x + W - P * 3, y + P * 2, P * 3,  H - P * 4, C.logDark);
  px(ctx, x + W - P * 3, y + P * 3, P * 2,  H - P * 6, '#9a6030');
  px(ctx, x + W - P * 2, y + P * 3, P,      H - P * 6, C.logLight);

  // Bark grain lines across the body
  for (let i = 0; i < 4; i++) {
    const gx = x + P * 4 + i * P * 3;
    ctx.fillStyle = i % 2 === 0 ? C.logDark : '#aa7038';
    ctx.fillRect(snap(gx), snap(y + P * 3), P, snap(H - P * 6));
  }

  // Moss streak (a little green detail — SV loves this)
  ctx.fillStyle = 'rgba(80,140,60,0.45)';
  ctx.fillRect(snap(x + P * 5), snap(y + P * 2), P * 3, P);

  // Foam
  ctx.fillStyle = 'rgba(140, 208, 245, 0.55)';
  ctx.fillRect(snap(x - P * 2), snap(y + H - P * 2), snap(W + P * 4), P * 2);
}

// ── Kayak sprite (top-down, bow pointing UP toward obstacles) ─────────────────

function drawKayak(ctx: CanvasRenderingContext2D, cx: number, cy: number, bob: number) {
  const P = PIXEL;
  const x = snap(cx);
  const y = snap(cy + bob);

  // Hull: vertical orientation — tall & narrow, bow at top
  const hW = P * 6;    // 24 px wide
  const hH = P * 12;   // 48 px tall (bow to stern)
  const hx = x - hW / 2;
  const hy = y - hH / 2;

  // ── Paddle (behind hull, drawn first) ──────────────────────────────────────
  const padY = y;

  // LEFT blade — lozenge shape, tapers to a point on the left
  //   col:  tip …narrow… wide …narrow… shaft
  //   ht:    P    P*3    P*5    P*3      P*2
  // Outline (dark)
  px(ctx, hx - P*11, padY,        P,    P,    C.padDark);  // far tip
  px(ctx, hx - P*10, padY - P,    P,    P*3,  C.padDark);  // near-tip taper
  px(ctx, hx - P*9,  padY - P*2,  P*6,  P*5,  C.padDark);  // main body
  px(ctx, hx - P*3,  padY - P,    P,    P*3,  C.padDark);  // inner taper
  // Fill (gold)
  px(ctx, hx - P*10, padY,        P,    P,    C.padBase);  // near-tip
  px(ctx, hx - P*9,  padY - P,    P,    P*3,  C.padBase);  // taper fill
  px(ctx, hx - P*8,  padY - P*2,  P*5,  P*4,  C.padBase);  // wide body fill
  px(ctx, hx - P*3,  padY - P,    P,    P*2,  C.padBase);  // inner fill
  // Highlight (bright stripe on upper face)
  px(ctx, hx - P*8,  padY - P*2,  P*4,  P,    C.padLight);
  // Underside shadow
  px(ctx, hx - P*8,  padY + P,    P*4,  P,    C.padDark);
  // Shaft connecting to hull
  ctx.fillStyle = C.padBase;
  ctx.fillRect(snap(hx - P*2), snap(padY - P), P*2, P*2);

  // RIGHT blade — mirror of left
  const rx = hx + hW;
  // Outline
  px(ctx, rx + P*10, padY,        P,    P,    C.padDark);
  px(ctx, rx + P*9,  padY - P,    P,    P*3,  C.padDark);
  px(ctx, rx + P*3,  padY - P*2,  P*6,  P*5,  C.padDark);
  px(ctx, rx + P*2,  padY - P,    P,    P*3,  C.padDark);
  // Fill
  px(ctx, rx + P*9,  padY,        P,    P,    C.padBase);
  px(ctx, rx + P*8,  padY - P,    P,    P*3,  C.padBase);
  px(ctx, rx + P*3,  padY - P*2,  P*5,  P*4,  C.padBase);
  px(ctx, rx + P*2,  padY - P,    P,    P*2,  C.padBase);
  // Highlight
  px(ctx, rx + P*4,  padY - P*2,  P*4,  P,    C.padLight);
  // Underside shadow
  px(ctx, rx + P*4,  padY + P,    P*4,  P,    C.padDark);
  // Shaft
  ctx.fillStyle = C.padBase;
  ctx.fillRect(snap(rx), snap(padY - P), P*2, P*2);

  // ── Hull shadow ─────────────────────────────────────────────────────────────
  ctx.fillStyle = 'rgba(0,0,0,0.20)';
  ctx.fillRect(snap(hx + P), snap(hy + hH + P), snap(hW - P * 2), P * 2);

  // ── Hull outline (dark red silhouette) ──────────────────────────────────────
  px(ctx, hx,       hy + P * 2, hW,       hH - P * 4, C.hullOutline);
  // Bow (top, pointed)
  px(ctx, hx + P,   hy + P,     hW - P*2, P * 2,      C.hullOutline);
  px(ctx, hx + P*2, hy,         hW - P*4, P * 2,      C.hullOutline);
  // Stern (bottom, slightly rounded)
  px(ctx, hx + P,   hy + hH - P * 3, hW - P*2, P * 2, C.hullOutline);
  px(ctx, hx + P*2, hy + hH - P * 2, hW - P*4, P * 2, C.hullOutline);

  // ── Hull fill (red) ─────────────────────────────────────────────────────────
  px(ctx, hx + P,   hy + P * 3,    hW - P*2, hH - P * 6, C.hullBase);
  px(ctx, hx + P*2, hy + P * 2,    hW - P*4, P * 2,      C.hullBase);
  px(ctx, hx + P*3, hy + P,        hW - P*6, P * 2,      C.hullBase);
  px(ctx, hx + P*2, hy + hH - P*4, hW - P*4, P * 2,      C.hullBase);
  px(ctx, hx + P*3, hy + hH - P*3, hW - P*6, P * 2,      C.hullBase);

  // Left highlight stripe
  ctx.fillStyle = C.hullLight;
  ctx.fillRect(snap(hx + P),        snap(hy + P*3), P, snap(hH - P*6));
  // Right shadow stripe
  ctx.fillStyle = C.hullDark;
  ctx.fillRect(snap(hx + hW - P*2), snap(hy + P*3), P, snap(hH - P*6));

  // ── Cockpit opening ─────────────────────────────────────────────────────────
  const ckW = P * 2;
  const ckH = P * 4;
  const ckX = x - ckW / 2;
  const ckY = y - ckH / 2 - P;

  px(ctx, ckX - P, ckY - P, ckW + P*2, ckH + P*2, C.hullDark);
  px(ctx, ckX,     ckY,     ckW,       ckH,        '#6a0e0e');

  // ── Person (top-down: head toward bow = top of cockpit) ─────────────────────
  px(ctx, ckX, ckY, ckW, P * 2, C.skin);
  ctx.fillStyle = C.hair;
  ctx.fillRect(snap(ckX), snap(ckY), ckW, P);

  // ── Wake at stern ───────────────────────────────────────────────────────────
  ctx.fillStyle = 'rgba(120, 195, 240, 0.42)';
  ctx.fillRect(snap(hx - P*2), snap(hy + hH + P), snap(hW + P*4), P*2);
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function KayakGame({ onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dimRef    = useRef<Dim>({ w: 0, h: 0, laneW: 0 });

  const stateRef = useRef({
    running:     false,
    started:     false,
    dead:        false,
    score:       0,
    best:        0,
    speed:       INITIAL_SPEED,
    playerLane:  3,
    playerX:     0,
    targetX:     0,
    bobT:        0,
    waterOffset: 0,
    obstacles:   [] as Obstacle[],
    nextSpawn:   45,
    raf:         0,
    frame:       0
  });

  const spawnObstacle = useCallback(() => {
    const { laneW } = dimRef.current;
    const s = stateRef.current;
    const count = Math.random() < 0.15 ? 3 : Math.random() < 0.45 ? 2 : 1;
    const usedLanes = new Set<number>();
    for (let n = 0; n < count; n++) {
      const available = Array.from({ length: LANE_COUNT }, (_, idx) => idx).filter(l => !usedLanes.has(l));
      if (available.length === 0) break;
      const lane = available[Math.floor(Math.random() * available.length)];
      usedLanes.add(lane);
      const type: 'rock' | 'log' = Math.random() < 0.55 ? 'rock' : 'log';
      s.obstacles.push({
        lane,
        x: lane * laneW + (laneW - OBSTACLE_W) / 2,
        y: -OBSTACLE_H - 4,
        type
      });
    }
  }, []);

  const restart = useCallback(() => {
    const { laneW } = dimRef.current;
    const s = stateRef.current;
    s.started     = true;
    s.dead        = false;
    s.score       = 0;
    s.speed       = INITIAL_SPEED;
    s.playerLane  = 3;
    s.playerX     = (3 + 0.5) * laneW;
    s.targetX     = s.playerX;
    s.obstacles   = [];
    s.nextSpawn   = 45;
    s.frame       = 0;
    s.waterOffset = 0;
    s.bobT        = 0;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const el  = canvas;
    const ctx = el.getContext('2d')!;
    const s   = stateRef.current;
    s.running = true;

    const dpr = window.devicePixelRatio || 1;

    function applySize() {
      const w     = window.innerWidth;
      const h     = window.innerHeight;
      const laneW = w / LANE_COUNT;
      dimRef.current = { w, h, laneW };

      el.width  = w * dpr;
      el.height = h * dpr;
      el.style.width  = w + 'px';
      el.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;

      s.playerX = (s.playerLane + 0.5) * laneW;
      s.targetX = s.playerX;
      for (const o of s.obstacles) {
        o.x = o.lane * laneW + (laneW - OBSTACLE_W) / 2;
      }
    }

    applySize();
    const { laneW } = dimRef.current;
    s.playerX = (3 + 0.5) * laneW;
    s.targetX = s.playerX;

    function drawHUD(w: number) {
      ctx.textAlign    = 'left';
      ctx.font         = 'bold 15px monospace';
      // Score pill
      ctx.fillStyle    = 'rgba(8,22,46,0.65)';
      ctx.fillRect(12, 12, 110, 28);
      ctx.fillStyle    = C.ui;
      ctx.fillText(`${Math.floor(s.score)} m`, 20, 31);
      // Best pill
      ctx.fillStyle    = 'rgba(8,22,46,0.65)';
      ctx.fillRect(w - 130, 12, 118, 28);
      ctx.textAlign    = 'right';
      ctx.fillStyle    = C.uiDim;
      ctx.fillText(`best  ${Math.floor(s.best)} m`, w - 18, 31);
      ctx.textAlign    = 'left';
    }

    function loop() {
      if (!s.running) return;
      s.raf = requestAnimationFrame(loop);
      const d = dimRef.current;
      const { w, h } = d;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;

      if (!s.started || s.dead) {
        drawWater(ctx, d, s.waterOffset);
        s.waterOffset += 1.2;
        const bob = Math.sin(Date.now() / 400) * 3;
        drawKayak(ctx, w / 2, h / 2 + 20, bob);

        ctx.fillStyle = C.overlay;
        ctx.fillRect(0, 0, w, h);

        ctx.textAlign = 'center';
        if (!s.started) {
          ctx.fillStyle = C.ui;
          ctx.font      = 'bold 34px monospace';
          ctx.fillText('KAYAK DASH', w / 2, h / 2 - 68);
          ctx.font      = '15px monospace';
          ctx.fillStyle = C.uiDim;
          ctx.fillText('Navigate the river — dodge rocks & logs', w / 2, h / 2 - 24);
          ctx.fillText('← → Arrow keys  or  A / D  to steer', w / 2, h / 2 + 6);
          ctx.fillStyle = C.foamLight;
          ctx.font      = 'bold 17px monospace';
          ctx.fillText('[ SPACE ]  or  [ ENTER ]  to start', w / 2, h / 2 + 52);
        } else {
          ctx.fillStyle = C.danger;
          ctx.font      = 'bold 38px monospace';
          ctx.fillText('CAPSIZED!', w / 2, h / 2 - 68);
          ctx.fillStyle = C.ui;
          ctx.font      = '17px monospace';
          ctx.fillText(`Score: ${Math.floor(s.score)} m   Best: ${Math.floor(s.best)} m`, w / 2, h / 2 - 18);
          ctx.fillStyle = C.foamLight;
          ctx.font      = 'bold 17px monospace';
          ctx.fillText('[ SPACE ]  or  [ ENTER ]  to retry', w / 2, h / 2 + 32);
        }
        ctx.textAlign = 'left';
        return;
      }

      // ── Tick ──
      s.frame++;
      s.score       += s.speed * 0.05;
      s.speed        = INITIAL_SPEED + s.frame * SPEED_INC;
      s.waterOffset += s.speed * 1.1;
      s.bobT        += 0.13;

      s.playerX += (s.targetX - s.playerX) * 0.20;

      s.nextSpawn--;
      if (s.nextSpawn <= 0) {
        spawnObstacle();
        s.nextSpawn = Math.max(18, 55 - s.frame * 0.07);
      }

      for (const o of s.obstacles) o.y += s.speed;
      s.obstacles = s.obstacles.filter((o) => o.y < h + 80);

      const py     = h - 110;
      const margin = 8;
      for (const o of s.obstacles) {
        if (
          s.playerX - KAYAK_W / 2 + margin < o.x + OBSTACLE_W - margin &&
          s.playerX + KAYAK_W / 2 - margin > o.x + margin &&
          py - KAYAK_H / 2 + margin < o.y + OBSTACLE_H - margin &&
          py + KAYAK_H / 2 - margin > o.y + margin
        ) {
          s.dead = true;
          if (s.score > s.best) s.best = s.score;
          return;
        }
      }

      // ── Render ──
      drawWater(ctx, d, s.waterOffset);

      for (const o of s.obstacles) {
        if (o.type === 'rock') drawRock(ctx, o.x, o.y);
        else                   drawLog(ctx, o.x, o.y);
      }

      drawKayak(ctx, s.playerX, py, Math.sin(s.bobT) * 2);
      drawHUD(w);
    }

    s.raf = requestAnimationFrame(loop);

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { onClose(); return; }
      if (!s.started || s.dead) {
        if (e.key === ' ' || e.key === 'Enter') restart();
        return;
      }
      const { laneW } = dimRef.current;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        if (s.playerLane > 0) { s.playerLane--; s.targetX = (s.playerLane + 0.5) * laneW; }
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        if (s.playerLane < LANE_COUNT - 1) { s.playerLane++; s.targetX = (s.playerLane + 0.5) * laneW; }
      }
    }

    function onResize() { applySize(); }

    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      s.running = false;
      cancelAnimationFrame(s.raf);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [onClose, restart, spawnObstacle]);

  function moveLeft() {
    const s = stateRef.current;
    const { laneW } = dimRef.current;
    if (!s.started || s.dead) { restart(); return; }
    if (s.playerLane > 0) { s.playerLane--; s.targetX = (s.playerLane + 0.5) * laneW; }
  }

  function moveRight() {
    const s = stateRef.current;
    const { laneW } = dimRef.current;
    if (!s.started || s.dead) { restart(); return; }
    if (s.playerLane < LANE_COUNT - 1) { s.playerLane++; s.targetX = (s.playerLane + 0.5) * laneW; }
  }

  return createPortal(
    <div className="fixed inset-0 z-[200]">
      <canvas
        ref={canvasRef}
        style={{ display: 'block', imageRendering: 'pixelated' }}
      />

      {/* close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
        style={{
          background: 'rgba(232,223,192,0.12)',
          color: '#e8dfc0',
          border: '1px solid rgba(232,223,192,0.22)'
        }}
        aria-label="Close game"
      >
        ✕
      </button>

      {/* tablet / touch controls */}
      <div
        className="absolute bottom-0 left-0 right-0 flex justify-between items-center px-6 py-4 md:hidden"
        style={{
          background: 'rgba(8,22,46,0.72)',
          backdropFilter: 'blur(8px)'
        }}
      >
        <button
          onPointerDown={moveLeft}
          className="w-16 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold active:scale-95"
          style={{
            background: 'rgba(232,223,192,0.1)',
            color: '#e8dfc0',
            border: '1px solid rgba(232,223,192,0.18)'
          }}
        >
          ◀
        </button>
        <span className="font-mono text-xs" style={{ color: '#5483B3' }}>ESC to close</span>
        <button
          onPointerDown={moveRight}
          className="w-16 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold active:scale-95"
          style={{
            background: 'rgba(232,223,192,0.1)',
            color: '#e8dfc0',
            border: '1px solid rgba(232,223,192,0.18)'
          }}
        >
          ▶
        </button>
      </div>
    </div>,
    document.body
  );
}
