'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DUO_EASE,
  DUO_SPRING,
  DuoButton,
  DuoConfettiBurst
} from '@/components/ui/DuoMotions';

interface Props {
  onClose: () => void;
}

const LANE_COUNT = 7;
const KAYAK_W = 34;
const KAYAK_H = 54;
const OBSTACLE_W = 54;
const OBSTACLE_H = 36;
const COIN_R = 14;
const INITIAL_SPEED = 6.2;
const SPEED_INC = 0.0014;
const BEST_STORAGE_KEY = 'kayak-dash-best-v1';

interface Dim {
  w: number;
  h: number;
  laneW: number;
}

interface Obstacle {
  lane: number;
  x: number;
  y: number;
  type: 'rock' | 'log';
  seed: number;
}

interface Collectible {
  lane: number;
  x: number;
  y: number;
  kind: 'coin' | 'shield';
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  color: string;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

// ── Smooth Vector Drawing Helpers ────────────────────────────────────────────

function drawWater(
  ctx: CanvasRenderingContext2D,
  { w, h, laneW }: Dim,
  offset: number
) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#021024');
  grad.addColorStop(0.55, '#052659');
  grad.addColorStop(1, '#0a3a73');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle alternating lane depth
  for (let l = 0; l < LANE_COUNT; l++) {
    if (l % 2 === 0) {
      ctx.fillStyle = 'rgba(193, 232, 255, 0.025)';
      ctx.fillRect(l * laneW, 0, laneW, h);
    }
  }

  // Smooth flowing current streaks
  const colStep = 44;
  for (let col = 18; col < w; col += colStep) {
    const ci = Math.floor(col / colStep);
    const period = 120 + ((ci * 37) % 90);
    const phase = (ci * 53) % period;
    const len = 26 + ((ci * 17) % 26);
    const alpha = 0.07 + ((ci * 7) % 5) * 0.02;

    ctx.strokeStyle = `rgba(193, 232, 255, ${alpha})`;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    for (let y = -((offset * 0.9 + phase) % period); y < h + len; y += period) {
      ctx.beginPath();
      ctx.moveTo(col, y);
      ctx.quadraticCurveTo(
        col + Math.sin((y + offset) * 0.02) * 4,
        y + len * 0.5,
        col,
        y + len
      );
      ctx.stroke();
    }
  }

  // Soft lane dividers
  ctx.strokeStyle = 'rgba(193, 232, 255, 0.06)';
  ctx.lineWidth = 1;
  ctx.setLineDash([10, 14]);
  ctx.lineDashOffset = -offset * 0.8;
  for (let l = 1; l < LANE_COUNT; l++) {
    const lx = l * laneW;
    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx, h);
    ctx.stroke();
  }
  ctx.setLineDash([]);
}

function drawRock(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  seed: number,
  t: number
) {
  const cx = x + OBSTACLE_W / 2;
  const cy = y + OBSTACLE_H / 2;

  ctx.save();
  ctx.translate(cx, cy);

  // Pulsing water foam ring
  const pulse = 1 + Math.sin(t * 0.08 + seed) * 0.07;
  ctx.beginPath();
  ctx.ellipse(0, 3, (OBSTACLE_W / 2 + 8) * pulse, (OBSTACLE_H / 2 + 6) * pulse, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(193, 232, 255, 0.28)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Drop shadow
  ctx.beginPath();
  ctx.ellipse(3, 6, OBSTACLE_W / 2 - 2, OBSTACLE_H / 2 - 2, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(2, 10, 24, 0.45)';
  ctx.fill();

  // Smooth boulder shape
  const rockGrad = ctx.createLinearGradient(-16, -16, 18, 16);
  rockGrad.addColorStop(0, '#8fa6c2');
  rockGrad.addColorStop(0.5, '#5b728e');
  rockGrad.addColorStop(1, '#2b3d54');

  ctx.beginPath();
  ctx.moveTo(-22, 4);
  ctx.quadraticCurveTo(-24, -12, -8, -16);
  ctx.quadraticCurveTo(10, -18, 22, -6);
  ctx.quadraticCurveTo(26, 8, 12, 15);
  ctx.quadraticCurveTo(-10, 18, -22, 4);
  ctx.closePath();
  ctx.fillStyle = rockGrad;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#182538';
  ctx.stroke();

  // Highlight facet
  ctx.beginPath();
  ctx.ellipse(-7, -7, 8, 4, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(219, 238, 255, 0.35)';
  ctx.fill();

  ctx.restore();
}

function drawLog(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  seed: number,
  t: number
) {
  const cx = x + OBSTACLE_W / 2;
  const cy = y + OBSTACLE_H / 2;
  const w = OBSTACLE_W + 6;
  const h = 22;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(t * 0.05 + seed) * 0.04);

  // Foam wake around log
  ctx.beginPath();
  ctx.roundRect(-w / 2 - 5, -h / 2 - 3, w + 10, h + 6, 14);
  ctx.strokeStyle = 'rgba(193, 232, 255, 0.24)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Shadow
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 2, -h / 2 + 5, w, h, 10);
  ctx.fillStyle = 'rgba(2, 10, 24, 0.42)';
  ctx.fill();

  // Log cylinder
  const logGrad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
  logGrad.addColorStop(0, '#c48a4f');
  logGrad.addColorStop(0.5, '#8c5a2a');
  logGrad.addColorStop(1, '#4f2e12');

  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 10);
  ctx.fillStyle = logGrad;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#2d1807';
  ctx.stroke();

  // End grain ring
  ctx.beginPath();
  ctx.ellipse(w / 2 - 6, 0, 5, h / 2 - 2, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#d4a36e';
  ctx.fill();

  // Moss accent
  ctx.beginPath();
  ctx.ellipse(-8, -h / 2 + 3, 9, 2.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(125, 209, 166, 0.55)';
  ctx.fill();

  ctx.restore();
}

function drawCollectible(
  ctx: CanvasRenderingContext2D,
  item: Collectible,
  t: number
) {
  const bob = Math.sin(t * 0.1 + item.phase) * 3;
  ctx.save();
  ctx.translate(item.x, item.y + bob);

  if (item.kind === 'coin') {
    const scaleX = 0.65 + 0.35 * Math.abs(Math.cos(t * 0.08 + item.phase));
    // Glow
    ctx.beginPath();
    ctx.arc(0, 0, COIN_R + 6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(224, 179, 65, 0.20)';
    ctx.fill();

    ctx.scale(scaleX, 1);
    ctx.beginPath();
    ctx.arc(0, 0, COIN_R, 0, Math.PI * 2);
    ctx.fillStyle = '#E0B341';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#9c781d';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(-3, -3, COIN_R * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 245, 200, 0.55)';
    ctx.fill();
  } else {
    // Shield orb
    ctx.beginPath();
    ctx.arc(0, 0, COIN_R + 7, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(125, 209, 166, 0.22)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, COIN_R, 0, Math.PI * 2);
    ctx.fillStyle = '#7DD1A6';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#2d6e4e';
    ctx.stroke();

    // Inner cross/spark
    ctx.strokeStyle = '#021024';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(5, 0);
    ctx.moveTo(0, -5);
    ctx.lineTo(0, 5);
    ctx.stroke();
  }

  ctx.restore();
}

function drawKayak(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  tilt: number,
  bob: number,
  strokePhase: number,
  shielded: boolean
) {
  ctx.save();
  ctx.translate(cx, cy + bob);
  ctx.rotate(tilt);

  // Shield aura
  if (shielded) {
    ctx.beginPath();
    ctx.arc(0, 0, 38 + Math.sin(strokePhase * 2) * 2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(125, 209, 166, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(125, 209, 166, 0.8)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  // Animated paddle
  const paddleAngle = Math.sin(strokePhase) * 0.32;
  ctx.save();
  ctx.rotate(paddleAngle);
  // Shaft
  ctx.strokeStyle = '#E0B341';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-30, 0);
  ctx.lineTo(30, 0);
  ctx.stroke();
  // Left blade
  ctx.beginPath();
  ctx.ellipse(-32, 0, 8, 4.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f5d273';
  ctx.fill();
  ctx.strokeStyle = '#9c781d';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // Right blade
  ctx.beginPath();
  ctx.ellipse(32, 0, 8, 4.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f5d273';
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Hull shadow
  ctx.beginPath();
  ctx.ellipse(4, 7, KAYAK_W / 2 - 2, KAYAK_H / 2, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(2, 10, 24, 0.42)';
  ctx.fill();

  // Sleek kayak hull
  const hullGrad = ctx.createLinearGradient(-KAYAK_W / 2, 0, KAYAK_W / 2, 0);
  hullGrad.addColorStop(0, '#ff6b6b');
  hullGrad.addColorStop(0.5, '#e03e3e');
  hullGrad.addColorStop(1, '#9e1c1c');

  ctx.beginPath();
  ctx.moveTo(0, -KAYAK_H / 2); // pointed bow
  ctx.quadraticCurveTo(KAYAK_W / 2 + 4, -8, KAYAK_W / 2 - 2, 14);
  ctx.quadraticCurveTo(0, KAYAK_H / 2 + 4, -KAYAK_W / 2 + 2, 14);
  ctx.quadraticCurveTo(-KAYAK_W / 2 - 4, -8, 0, -KAYAK_H / 2);
  ctx.closePath();
  ctx.fillStyle = hullGrad;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#5a0c0c';
  ctx.stroke();

  // Cockpit
  ctx.beginPath();
  ctx.ellipse(0, 2, 7.5, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#04173a';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#C1E8FF';
  ctx.stroke();

  // Paddler shoulders & helmet/head
  ctx.beginPath();
  ctx.ellipse(0, 3, 6.5, 4.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#C1E8FF';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, -1, 5.2, 0, Math.PI * 2);
  ctx.fillStyle = '#E0B341';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#021024';
  ctx.stroke();

  ctx.restore();
}

// ── Component ────────────────────────────────────────────────────────────────

export default function KayakGame({ onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dimRef = useRef<Dim>({ w: 0, h: 0, laneW: 0 });

  const [phase, setPhase] = useState<'ready' | 'playing' | 'dead'>('ready');
  const [hudScore, setHudScore] = useState(0);
  const [hudBest, setHudBest] = useState(0);
  const [hudCoins, setHudCoins] = useState(0);
  const [hasShield, setHasShield] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);

  const stateRef = useRef({
    running: false,
    started: false,
    dead: false,
    score: 0,
    best: 0,
    coins: 0,
    shielded: false,
    shake: 0,
    speed: INITIAL_SPEED,
    playerLane: 3,
    playerX: 0,
    targetX: 0,
    bobT: 0,
    waterOffset: 0,
    obstacles: [] as Obstacle[],
    collectibles: [] as Collectible[],
    particles: [] as Particle[],
    floats: [] as FloatingText[],
    nextSpawn: 42,
    nextCollectible: 70,
    raf: 0,
    frame: 0
  });

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(BEST_STORAGE_KEY) || '0');
      if (saved > 0) {
        stateRef.current.best = saved;
        setHudBest(Math.floor(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const spawnSplash = useCallback((x: number, y: number, color: string, count = 8) => {
    const s = stateRef.current;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 1.2 + Math.random() * 3.2;
      s.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 1,
        maxLife: 22 + Math.random() * 14,
        r: 2 + Math.random() * 3,
        color
      });
    }
  }, []);

  const spawnObstacle = useCallback(() => {
    const { laneW } = dimRef.current;
    const s = stateRef.current;
    const count = Math.random() < 0.16 ? 3 : Math.random() < 0.48 ? 2 : 1;
    const usedLanes = new Set<number>();
    for (let n = 0; n < count; n++) {
      const available = Array.from({ length: LANE_COUNT }, (_, idx) => idx).filter(
        (l) => !usedLanes.has(l)
      );
      if (available.length === 0) break;
      const lane = available[Math.floor(Math.random() * available.length)];
      usedLanes.add(lane);
      const type: 'rock' | 'log' = Math.random() < 0.55 ? 'rock' : 'log';
      s.obstacles.push({
        lane,
        x: lane * laneW + (laneW - OBSTACLE_W) / 2,
        y: -OBSTACLE_H - 10,
        type,
        seed: Math.random() * 10
      });
    }
  }, []);

  const spawnCollectible = useCallback(() => {
    const { laneW } = dimRef.current;
    const s = stateRef.current;
    const lane = Math.floor(Math.random() * LANE_COUNT);
    const kind: 'coin' | 'shield' =
      !s.shielded && Math.random() < 0.18 ? 'shield' : 'coin';
    s.collectibles.push({
      lane,
      x: (lane + 0.5) * laneW,
      y: -30,
      kind,
      phase: Math.random() * Math.PI * 2
    });
  }, []);

  const restart = useCallback(() => {
    const { laneW } = dimRef.current;
    const s = stateRef.current;
    s.started = true;
    s.dead = false;
    s.score = 0;
    s.coins = 0;
    s.shielded = false;
    s.shake = 0;
    s.speed = INITIAL_SPEED;
    s.playerLane = 3;
    s.playerX = (3 + 0.5) * laneW;
    s.targetX = s.playerX;
    s.obstacles = [];
    s.collectibles = [];
    s.particles = [];
    s.floats = [];
    s.nextSpawn = 40;
    s.nextCollectible = 65;
    s.frame = 0;
    s.waterOffset = 0;
    s.bobT = 0;

    setHudScore(0);
    setHudCoins(0);
    setHasShield(false);
    setIsNewBest(false);
    setPhase('playing');
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const el = canvas;
    const ctx = el.getContext('2d')!;
    const s = stateRef.current;
    s.running = true;

    const dpr = window.devicePixelRatio || 1;

    function applySize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const laneW = w / LANE_COUNT;
      dimRef.current = { w, h, laneW };

      el.width = w * dpr;
      el.height = h * dpr;
      el.style.width = w + 'px';
      el.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;

      s.playerX = (s.playerLane + 0.5) * laneW;
      s.targetX = s.playerX;
      for (const o of s.obstacles) {
        o.x = o.lane * laneW + (laneW - OBSTACLE_W) / 2;
      }
      for (const c of s.collectibles) {
        c.x = (c.lane + 0.5) * laneW;
      }
    }

    applySize();
    const { laneW } = dimRef.current;
    s.playerX = (3 + 0.5) * laneW;
    s.targetX = s.playerX;

    function loop() {
      if (!s.running) return;
      s.raf = requestAnimationFrame(loop);
      const d = dimRef.current;
      const { w, h } = d;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;

      if (!s.started || s.dead) {
        drawWater(ctx, d, s.waterOffset);
        s.waterOffset += 1.4;
        const t = Date.now() / 1000;
        drawKayak(
          ctx,
          w / 2,
          h / 2 + 120,
          Math.sin(t * 2) * 0.04,
          Math.sin(t * 3) * 4,
          t * 3,
          false
        );
        return;
      }

      // ── Tick ──
      s.frame++;
      s.score += s.speed * 0.05;
      s.speed = INITIAL_SPEED + s.frame * SPEED_INC;
      s.waterOffset += s.speed * 1.15;
      s.bobT += 0.14;
      if (s.shake > 0) s.shake *= 0.84;

      const prevX = s.playerX;
      s.playerX += (s.targetX - s.playerX) * 0.22;
      const tilt = Math.max(-0.28, Math.min(0.28, (s.playerX - prevX) * 0.025));

      // Wake trail particles
      if (s.frame % 3 === 0) {
        s.particles.push({
          x: s.playerX + (Math.random() - 0.5) * 10,
          y: h - 82,
          vx: (Math.random() - 0.5) * 0.7,
          vy: 1.5 + Math.random() * 1.2,
          life: 1,
          maxLife: 24,
          r: 2 + Math.random() * 2.5,
          color: 'rgba(193, 232, 255, 0.55)'
        });
      }

      s.nextSpawn--;
      if (s.nextSpawn <= 0) {
        spawnObstacle();
        s.nextSpawn = Math.max(18, 52 - s.frame * 0.07);
      }

      s.nextCollectible--;
      if (s.nextCollectible <= 0) {
        spawnCollectible();
        s.nextCollectible = 55 + Math.floor(Math.random() * 45);
      }

      for (const o of s.obstacles) o.y += s.speed;
      s.obstacles = s.obstacles.filter((o) => o.y < h + 80);

      for (const c of s.collectibles) c.y += s.speed * 0.96;
      s.collectibles = s.collectibles.filter((c) => c.y < h + 60);

      for (const p of s.particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1 / p.maxLife;
      }
      s.particles = s.particles.filter((p) => p.life > 0);

      for (const f of s.floats) {
        f.y -= 1.2;
        f.life -= 0.025;
      }
      s.floats = s.floats.filter((f) => f.life > 0);

      const py = h - 110;

      // Collectibles collision
      s.collectibles = s.collectibles.filter((c) => {
        const dx = c.x - s.playerX;
        const dy = c.y - py;
        if (dx * dx + dy * dy < 34 * 34) {
          if (c.kind === 'coin') {
            s.coins += 1;
            s.score += 25;
            setHudCoins(s.coins);
            spawnSplash(c.x, c.y, '#E0B341', 10);
            s.floats.push({ x: c.x, y: c.y - 10, text: '+25m', color: '#E0B341', life: 1 });
          } else {
            s.shielded = true;
            setHasShield(true);
            spawnSplash(c.x, c.y, '#7DD1A6', 12);
            s.floats.push({ x: c.x, y: c.y - 10, text: 'SHIELD!', color: '#7DD1A6', life: 1 });
          }
          return false;
        }
        return true;
      });

      // Obstacles collision
      const margin = 10;
      for (let i = s.obstacles.length - 1; i >= 0; i--) {
        const o = s.obstacles[i];
        if (
          s.playerX - KAYAK_W / 2 + margin < o.x + OBSTACLE_W - margin &&
          s.playerX + KAYAK_W / 2 - margin > o.x + margin &&
          py - KAYAK_H / 2 + margin < o.y + OBSTACLE_H - margin &&
          py + KAYAK_H / 2 - margin > o.y + margin
        ) {
          if (s.shielded) {
            s.shielded = false;
            setHasShield(false);
            s.shake = 10;
            s.obstacles.splice(i, 1);
            spawnSplash(s.playerX, py, '#7DD1A6', 18);
            s.floats.push({ x: s.playerX, y: py - 24, text: 'SAVED!', color: '#7DD1A6', life: 1 });
            continue;
          }

          s.dead = true;
          s.shake = 14;
          spawnSplash(s.playerX, py, '#C1E8FF', 20);
          let beatBest = false;
          if (s.score > s.best) {
            s.best = s.score;
            beatBest = true;
            try {
              localStorage.setItem(BEST_STORAGE_KEY, String(Math.floor(s.best)));
            } catch {
              // ignore
            }
          }
          setHudScore(Math.floor(s.score));
          setHudBest(Math.floor(s.best));
          setIsNewBest(beatBest);
          setPhase('dead');
          return;
        }
      }

      if (s.frame % 4 === 0) {
        setHudScore(Math.floor(s.score));
      }

      // ── Render ──
      if (s.shake > 0.4) {
        ctx.translate(
          (Math.random() - 0.5) * s.shake,
          (Math.random() - 0.5) * s.shake
        );
      }

      drawWater(ctx, d, s.waterOffset);

      for (const p of s.particles) {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (const c of s.collectibles) {
        drawCollectible(ctx, c, s.frame);
      }

      for (const o of s.obstacles) {
        if (o.type === 'rock') drawRock(ctx, o.x, o.y, o.seed, s.frame);
        else drawLog(ctx, o.x, o.y, o.seed, s.frame);
      }

      drawKayak(
        ctx,
        s.playerX,
        py,
        tilt,
        Math.sin(s.bobT) * 2.5,
        s.bobT * 1.4,
        s.shielded
      );

      // Floating score popups
      ctx.textAlign = 'center';
      ctx.font = '700 14px "Space Mono", monospace';
      for (const f of s.floats) {
        ctx.globalAlpha = Math.max(0, f.life);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;
      ctx.textAlign = 'left';
    }

    s.raf = requestAnimationFrame(loop);

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (!s.started || s.dead) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          restart();
        }
        return;
      }
      const { laneW } = dimRef.current;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        if (s.playerLane > 0) {
          s.playerLane--;
          s.targetX = (s.playerLane + 0.5) * laneW;
          spawnSplash(s.playerX + 16, dimRef.current.h - 100, 'rgba(193,232,255,0.7)', 5);
        }
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        if (s.playerLane < LANE_COUNT - 1) {
          s.playerLane++;
          s.targetX = (s.playerLane + 0.5) * laneW;
          spawnSplash(s.playerX - 16, dimRef.current.h - 100, 'rgba(193,232,255,0.7)', 5);
        }
      }
    }

    function onResize() {
      applySize();
    }

    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      s.running = false;
      cancelAnimationFrame(s.raf);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [onClose, restart, spawnCollectible, spawnObstacle, spawnSplash]);

  function moveLeft() {
    const s = stateRef.current;
    const { laneW } = dimRef.current;
    if (!s.started || s.dead) {
      restart();
      return;
    }
    if (s.playerLane > 0) {
      s.playerLane--;
      s.targetX = (s.playerLane + 0.5) * laneW;
    }
  }

  function moveRight() {
    const s = stateRef.current;
    const { laneW } = dimRef.current;
    if (!s.started || s.dead) {
      restart();
      return;
    }
    if (s.playerLane < LANE_COUNT - 1) {
      s.playerLane++;
      s.targetX = (s.playerLane + 0.5) * laneW;
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[200] select-none">
      <canvas ref={canvasRef} style={{ display: 'block' }} />

      {/* Top HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2.5">
          <div
            className="px-4 py-2 rounded-full font-mono font-bold text-[13px] text-white"
            style={{
              background: 'rgba(4, 18, 42, 0.8)',
              border: '1px solid rgba(193, 232, 255, 0.2)',
              backdropFilter: 'blur(8px)'
            }}
          >
            {hudScore} m
          </div>

          {hudCoins > 0 && (
            <motion.div
              key={hudCoins}
              initial={{ scale: 1.25 }}
              animate={{ scale: 1 }}
              transition={DUO_SPRING}
              className="px-3.5 py-2 rounded-full font-mono font-bold text-[12px]"
              style={{
                background: 'rgba(224, 179, 65, 0.16)',
                border: '1px solid rgba(224, 179, 65, 0.35)',
                color: '#E0B341'
              }}
            >
              +{hudCoins * 25} bonus
            </motion.div>
          )}

          {hasShield && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-3.5 py-2 rounded-full font-mono font-bold text-[12px]"
              style={{
                background: 'rgba(125, 209, 166, 0.18)',
                border: '1px solid rgba(125, 209, 166, 0.45)',
                color: '#7DD1A6'
              }}
            >
              SHIELD ON
            </motion.div>
          )}
        </div>

        <div className="flex items-center gap-2.5 pointer-events-auto">
          <div
            className="hidden sm:block px-4 py-2 rounded-full font-mono font-bold text-[12px] text-label"
            style={{
              background: 'rgba(4, 18, 42, 0.8)',
              border: '1px solid rgba(193, 232, 255, 0.16)'
            }}
          >
            BEST {hudBest} m
          </div>

          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.08, rotate: 90 }}
            whileTap={{ scale: 0.92 }}
            transition={DUO_SPRING}
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-pale"
            style={{
              background: 'rgba(4, 18, 42, 0.85)',
              border: '1px solid rgba(193, 232, 255, 0.22)'
            }}
            aria-label="Close game"
          >
            ✕
          </motion.button>
        </div>
      </div>

      {/* Start / Game Over Duolingo-style modal overlay */}
      <AnimatePresence>
        {phase !== 'playing' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center p-6"
            style={{
              background: 'rgba(2, 16, 36, 0.68)',
              backdropFilter: 'blur(6px)'
            }}
          >
            <motion.div
              initial={{ y: 24, scale: 0.94, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 16, scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.45, ease: DUO_EASE }}
              className="w-full max-w-[420px] rounded-[28px] p-8 text-center"
              style={{
                background: '#06224a',
                border: '1px solid rgba(193, 232, 255, 0.2)',
                boxShadow: '0 8px 0 #020e22, 0 30px 80px rgba(0,0,0,0.6)'
              }}
            >
              {phase === 'ready' ? (
                <>
                  <p className="font-mono font-bold text-[11px] uppercase tracking-[3px] text-label mb-2">
                    Secret Mini-Game
                  </p>
                  <h2
                    className="font-clash font-semibold text-white mb-3"
                    style={{ fontSize: '36px', lineHeight: 1.05, letterSpacing: '-1px' }}
                  >
                    Kayak Dash
                  </h2>
                  <p className="font-sans text-[15px] leading-[1.6] text-pale mb-6">
                    Dodge river rocks and logs, grab gold coins (+25m), and
                    catch green shields. Steer with{' '}
                    <strong className="text-white">← →</strong> or{' '}
                    <strong className="text-white">A / D</strong>.
                  </p>
                  <DuoButton
                    onClick={restart}
                    variant="pale"
                    className="w-full py-3.5 text-[15px]"
                  >
                    Start Paddling
                  </DuoButton>
                </>
              ) : (
                <>
                  <DuoConfettiBurst trigger={isNewBest} />
                  <p
                    className="font-mono font-bold text-[11px] uppercase tracking-[3px] mb-2"
                    style={{ color: isNewBest ? '#E0B341' : '#ff7b7b' }}
                  >
                    {isNewBest ? 'New Personal Best!' : 'Capsized'}
                  </p>
                  <h2
                    className="font-clash font-semibold text-white mb-4"
                    style={{ fontSize: '36px', lineHeight: 1.05, letterSpacing: '-1px' }}
                  >
                    {hudScore} m
                  </h2>
                  <div
                    className="grid grid-cols-2 gap-3 rounded-[18px] p-3.5 mb-6"
                    style={{
                      background: '#04173a',
                      border: '1px solid rgba(193,232,255,0.12)'
                    }}
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[1.5px] text-label">
                        Best Run
                      </p>
                      <p className="font-clash font-semibold text-[20px] text-pale">
                        {hudBest} m
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[1.5px] text-label">
                        Coins
                      </p>
                      <p className="font-clash font-semibold text-[20px] text-gold">
                        {hudCoins}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <DuoButton
                      onClick={restart}
                      variant="pale"
                      className="flex-1 py-3.5 text-[15px]"
                    >
                      Paddle Again
                    </DuoButton>
                    <DuoButton
                      onClick={onClose}
                      variant="ghost"
                      className="px-5 py-3.5 text-[14px]"
                    >
                      Exit
                    </DuoButton>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Touch controls for tablet/mobile */}
      <div
        className="absolute bottom-0 left-0 right-0 flex justify-between items-center px-6 py-4 md:hidden"
        style={{
          background: 'rgba(2, 16, 36, 0.72)',
          backdropFilter: 'blur(8px)'
        }}
      >
        <motion.button
          whileTap={{ scale: 0.92, y: 2 }}
          onPointerDown={moveLeft}
          className="w-16 h-14 rounded-2xl flex items-center justify-center text-xl font-bold text-pale"
          style={{
            background: '#06224a',
            border: '1px solid rgba(193, 232, 255, 0.2)',
            boxShadow: '0 4px 0 #020e22'
          }}
        >
          ◀
        </motion.button>
        <span className="font-mono text-xs text-label">ESC to close</span>
        <motion.button
          whileTap={{ scale: 0.92, y: 2 }}
          onPointerDown={moveRight}
          className="w-16 h-14 rounded-2xl flex items-center justify-center text-xl font-bold text-pale"
          style={{
            background: '#06224a',
            border: '1px solid rgba(193, 232, 255, 0.2)',
            boxShadow: '0 4px 0 #020e22'
          }}
        >
          ▶
        </motion.button>
      </div>
    </div>,
    document.body
  );
}
