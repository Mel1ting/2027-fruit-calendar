import React, { useEffect, useRef, useState } from 'react';
import { HolidayDefinition } from '../data/holidays';
import { HolidayIcon } from './HolidayIcons';
import { playPaperRustle, playSoftChime, playSparklePop, playWaterDrop } from '../utils/sound';

interface StageProps {
  holiday: HolidayDefinition;
  soundEnabled: boolean;
}

/* 1. SPRING FESTIVAL: Interactive Copperplate Fireworks Night Sky */
const FireworksStage: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [burstCount, setBurstCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
      size: number;
      decay: number;
    }

    const particles: Particle[] = [];
    const palette = ['#F4D891', '#E36A53', '#D4A857', '#FBEAC0', '#C94436', '#FFE5B4'];

    const spawnBurst = (x: number, y: number) => {
      const count = 42 + Math.floor(Math.random() * 24);
      const baseColor = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
        const speed = 1.2 + Math.random() * 3.4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          alpha: 1,
          color: Math.random() > 0.35 ? baseColor : '#FFF3D1',
          size: 1.2 + Math.random() * 1.9,
          decay: 0.011 + Math.random() * 0.01,
        });
      }
    };

    const rect = canvas.getBoundingClientRect();
    spawnBurst(rect.width * 0.32, rect.height * 0.36);
    setTimeout(() => spawnBurst(rect.width * 0.68, rect.height * 0.32), 450);

    const autoTimer = window.setInterval(() => {
      const r = canvas.getBoundingClientRect();
      spawnBurst(r.width * (0.2 + Math.random() * 0.6), r.height * (0.2 + Math.random() * 0.42));
    }, 2400);

    const onPointerDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      spawnBurst(e.clientX - r.left, e.clientY - r.top);
      setBurstCount((c) => c + 1);
      if (soundEnabled) playSparklePop();
    };

    canvas.addEventListener('pointerdown', onPointerDown);

    const render = () => {
      const r = canvas.getBoundingClientRect();
      ctx.fillStyle = 'rgba(25, 14, 16, 0.22)';
      ctx.fillRect(0, 0, r.width, r.height);

      // Subtle classical rooftop silhouettes at bottom
      ctx.fillStyle = '#140B0C';
      ctx.beginPath();
      ctx.moveTo(0, r.height);
      ctx.lineTo(0, r.height - 22);
      ctx.quadraticCurveTo(r.width * 0.15, r.height - 34, r.width * 0.28, r.height - 20);
      ctx.lineTo(r.width * 0.68, r.height - 20);
      ctx.quadraticCurveTo(r.width * 0.84, r.height - 38, r.width, r.height - 24);
      ctx.lineTo(r.width, r.height);
      ctx.closePath();
      ctx.fill();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + 0.045;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    ctx.fillStyle = '#190E10';
    ctx.fillRect(0, 0, rect.width, rect.height);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(autoTimer);
      canvas.removeEventListener('pointerdown', onPointerDown);
    };
  }, [soundEnabled]);

  return (
    <div className="relative w-full h-full cursor-crosshair select-none overflow-hidden rounded-lg">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] tracking-widest text-[#F4D891]/90 bg-black/30 border border-[#D4A857]/30 backdrop-blur-sm">
        岁朝烟花 · {burstCount > 0 ? `已燃放 ${burstCount} 簇` : '点击夜空'}
      </div>
    </div>
  );
};

/* 2. MID-AUTUMN: Luminous Moon & Floating Sky Lanterns */
const MidAutumnStage: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [lanternCount, setLanternCount] = useState(3);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let mouseX = rect.width * 0.5;
    let mouseY = rect.height * 0.35;

    interface SkyLantern {
      x: number;
      y: number;
      vy: number;
      swayPhase: number;
      scale: number;
      alpha: number;
    }

    const lanterns: SkyLantern[] = [
      { x: rect.width * 0.25, y: rect.height * 0.68, vy: 0.35, swayPhase: 0.2, scale: 0.85, alpha: 0.95 },
      { x: rect.width * 0.72, y: rect.height * 0.58, vy: 0.42, swayPhase: 2.1, scale: 0.72, alpha: 0.9 },
      { x: rect.width * 0.48, y: rect.height * 0.76, vy: 0.3, swayPhase: 4.0, scale: 1.0, alpha: 1 },
    ];

    const stars = Array.from({ length: 40 }, () => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height * 0.72,
      r: 0.6 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
    }));

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouseX = e.clientX - r.left;
      mouseY = e.clientY - r.top;
    };

    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      lanterns.push({
        x: e.clientX - r.left,
        y: Math.min(e.clientY - r.top, r.height * 0.8),
        vy: 0.35 + Math.random() * 0.28,
        swayPhase: Math.random() * Math.PI * 2,
        scale: 0.75 + Math.random() * 0.45,
        alpha: 1,
      });
      setLanternCount((c) => c + 1);
      if (soundEnabled) playSoftChime(440 + Math.random() * 180, 0.8);
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onDown);

    let t = 0;
    const render = () => {
      t += 0.018;
      const w = rect.width;
      const h = rect.height;

      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0F1828');
      bg.addColorStop(0.7, '#1B2D45');
      bg.addColorStop(1, '#121E2E');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Twinkling stars
      stars.forEach((s) => {
        const a = 0.3 + 0.5 * Math.sin(t * 1.4 + s.phase);
        ctx.fillStyle = `rgba(248, 232, 188, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Full harvest moon subtly reacting to cursor parallax
      const moonX = w * 0.5 + (mouseX - w * 0.5) * 0.04;
      const moonY = h * 0.33 + (mouseY - h * 0.35) * 0.03;

      const halo = ctx.createRadialGradient(moonX, moonY, 18, moonX, moonY, 95);
      halo.addColorStop(0, 'rgba(246, 214, 138, 0.36)');
      halo.addColorStop(0.55, 'rgba(218, 173, 88, 0.1)');
      halo.addColorStop(1, 'rgba(218, 173, 88, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 95, 0, Math.PI * 2);
      ctx.fill();

      const moonGrad = ctx.createRadialGradient(moonX - 10, moonY - 10, 6, moonX, moonY, 38);
      moonGrad.addColorStop(0, '#FFF8DF');
      moonGrad.addColorStop(0.65, '#F2CE7D');
      moonGrad.addColorStop(1, '#C79645');
      ctx.fillStyle = moonGrad;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 36, 0, Math.PI * 2);
      ctx.fill();

      // Water horizon shimmer
      const horizonY = h * 0.78;
      ctx.fillStyle = 'rgba(13, 21, 34, 0.72)';
      ctx.fillRect(0, horizonY, w, h - horizonY);
      for (let i = 0; i < 9; i++) {
        const ry = horizonY + 6 + i * 7;
        const rw = 44 - i * 3 + Math.sin(t * 2 + i) * 6;
        ctx.fillStyle = `rgba(242, 206, 125, ${0.24 - i * 0.022})`;
        ctx.fillRect(moonX - rw / 2, ry, rw, 2);
      }

      // Sky lanterns
      for (let i = lanterns.length - 1; i >= 0; i--) {
        const l = lanterns[i];
        l.y -= l.vy;
        l.x += Math.sin(t + l.swayPhase) * 0.25;
        if (l.y < -30) {
          l.y = h * 0.82;
          l.x = w * (0.15 + Math.random() * 0.7);
        }

        const lw = 15 * l.scale;
        const lh = 20 * l.scale;

        ctx.save();
        ctx.translate(l.x, l.y);

        // Warm outer lantern glow
        const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 26 * l.scale);
        g.addColorStop(0, 'rgba(255, 206, 120, 0.45)');
        g.addColorStop(1, 'rgba(255, 180, 90, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, 26 * l.scale, 0, Math.PI * 2);
        ctx.fill();

        // Lantern paper silhouette
        const bodyGrad = ctx.createLinearGradient(0, -lh / 2, 0, lh / 2);
        bodyGrad.addColorStop(0, '#D97236');
        bodyGrad.addColorStop(0.65, '#F2B863');
        bodyGrad.addColorStop(1, '#FFF4CC');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.moveTo(-lw * 0.42, -lh * 0.5);
        ctx.quadraticCurveTo(-lw * 0.65, 0, -lw * 0.32, lh * 0.5);
        ctx.lineTo(lw * 0.32, lh * 0.5);
        ctx.quadraticCurveTo(lw * 0.65, 0, lw * 0.42, -lh * 0.5);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [soundEnabled]);

  return (
    <div className="relative w-full h-full cursor-pointer select-none overflow-hidden rounded-lg">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] tracking-widest text-[#F5DFAB] bg-black/30 border border-[#DFB86B]/30 backdrop-blur-sm">
        放天灯 · 已升起 {lanternCount} 盏
      </div>
    </div>
  );
};

/* 3. CHRISTMAS: Antique Brass & Glass Snow Globe */
const SnowGlobeStage: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shakeRef = useRef(1.2);
  const [shaken, setShaken] = useState(0);

  const triggerShake = () => {
    shakeRef.current = 3.8;
    setShaken((s) => s + 1);
    if (soundEnabled) playSoftChime(880, 0.9);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = rect.width / 2;
    const cy = rect.height * 0.46;
    const R = Math.min(rect.width, rect.height) * 0.37;

    const flakes = Array.from({ length: 85 }, () => {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.random() * (R - 8);
      return {
        x: cx + Math.cos(ang) * rad,
        y: cy + Math.sin(ang) * rad,
        vx: (Math.random() - 0.5) * 0.4,
        vy: 0.35 + Math.random() * 0.65,
        r: 1 + Math.random() * 2.1,
        alpha: 0.45 + Math.random() * 0.5,
      };
    });

    let lastX = 0;
    const onMove = (e: PointerEvent) => {
      const dx = Math.abs(e.clientX - lastX);
      lastX = e.clientX;
      if (dx > 8) {
        shakeRef.current = Math.min(3.5, shakeRef.current + dx * 0.04);
      }
    };
    canvas.addEventListener('pointermove', onMove);

    let t = 0;
    const render = () => {
      t += 0.025;
      const w = rect.width;
      const h = rect.height;

      const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, w * 0.7);
      bg.addColorStop(0, '#1D332B');
      bg.addColorStop(1, '#0F1C17');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Shake decay
      shakeRef.current = Math.max(0.2, shakeRef.current * 0.975);
      const energy = shakeRef.current;

      // Brass pedestal base
      const baseGrad = ctx.createLinearGradient(cx - R * 0.6, cy + R * 0.8, cx + R * 0.6, cy + R * 1.15);
      baseGrad.addColorStop(0, '#DFBD77');
      baseGrad.addColorStop(0.5, '#A97E3D');
      baseGrad.addColorStop(1, '#6E4E1E');
      ctx.fillStyle = baseGrad;
      ctx.beginPath();
      ctx.moveTo(cx - R * 0.55, cy + R * 0.84);
      ctx.lineTo(cx + R * 0.55, cy + R * 0.84);
      ctx.lineTo(cx + R * 0.68, cy + R * 1.14);
      ctx.lineTo(cx - R * 0.68, cy + R * 1.14);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#F6DF9E';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Clip to glass globe
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      const innerBg = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, 10, cx, cy, R);
      innerBg.addColorStop(0, '#2B5344');
      innerBg.addColorStop(1, '#12271F');
      ctx.fillStyle = innerBg;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Snow hill
      ctx.fillStyle = '#ECF2EE';
      ctx.beginPath();
      ctx.ellipse(cx, cy + R * 0.85, R * 1.05, R * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();

      // Evergreen pine tree
      ctx.fillStyle = '#3C6E56';
      ctx.beginPath();
      ctx.moveTo(cx, cy - R * 0.52);
      ctx.lineTo(cx - R * 0.34, cy + R * 0.05);
      ctx.lineTo(cx + R * 0.34, cy + R * 0.05);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#2F5C47';
      ctx.beginPath();
      ctx.moveTo(cx, cy - R * 0.2);
      ctx.lineTo(cx - R * 0.44, cy + R * 0.44);
      ctx.lineTo(cx + R * 0.44, cy + R * 0.44);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#734B2C';
      ctx.fillRect(cx - 5, cy + R * 0.44, 10, 14);

      // Warm twinkling ornaments & star topper
      const ornaments = [
        { x: cx, y: cy - R * 0.54, c: '#F8DF95', r: 5.5 },
        { x: cx - 14, y: cy - 8, c: '#C9443A', r: 3.2 },
        { x: cx + 16, y: cy + 8, c: '#F5D582', r: 3.2 },
        { x: cx - 20, y: cy + 22, c: '#F5D582', r: 3 },
        { x: cx + 8, y: cy - 20, c: '#C9443A', r: 2.8 },
        { x: cx + 22, y: cy + 28, c: '#C9443A', r: 3 },
      ];
      ornaments.forEach((o, idx) => {
        const pulse = 0.7 + 0.3 * Math.sin(t * 2.5 + idx);
        ctx.fillStyle = o.c;
        ctx.shadowColor = o.c;
        ctx.shadowBlur = 10 * pulse;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      // Swirling snow particles
      flakes.forEach((f) => {
        if (energy > 1.2) {
          const angle = Math.atan2(f.y - cy, f.x - cx) + 0.9;
          f.vx += Math.cos(angle) * 0.14 * energy + (Math.random() - 0.5) * 0.4;
          f.vy += Math.sin(angle) * 0.12 * energy - 0.15 * energy;
        } else {
          f.vx = f.vx * 0.96 + Math.sin(t + f.y * 0.03) * 0.04;
          f.vy = Math.min(0.85, f.vy + 0.025);
        }
        f.vx = Math.max(-3.5, Math.min(3.5, f.vx));
        f.vy = Math.max(-3.5, Math.min(2.2, f.vy));
        f.x += f.vx;
        f.y += f.vy;

        const dist = Math.hypot(f.x - cx, f.y - cy);
        if (dist > R - 5) {
          const a = Math.atan2(f.y - cy, f.x - cx);
          f.x = cx + Math.cos(a) * (R - 6);
          f.y = cy + Math.sin(a) * (R - 6);
          f.vx *= -0.4;
          f.vy *= -0.3;
        }
        if (f.y > cy + R * 0.72 && energy <= 1.2) {
          f.y = cy - R * 0.85 + Math.random() * 14;
          f.x = cx + (Math.random() - 0.5) * R * 1.4;
        }

        ctx.fillStyle = `rgba(255, 253, 248, ${f.alpha})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();

      // Glass rim & specular highlight
      ctx.strokeStyle = 'rgba(222, 189, 122, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, R - 8, -Math.PI * 0.82, -Math.PI * 0.58);
      ctx.stroke();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      onClick={triggerShake}
      className="relative w-full h-full cursor-pointer select-none overflow-hidden rounded-lg"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          triggerShake();
        }}
        className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-[11px] tracking-widest text-[#F6DF9E] bg-black/40 border border-[#D4B06A]/40 hover:bg-black/60 transition"
      >
        摇晃雪球 {shaken > 0 ? `· ${shaken}` : ''}
      </button>
    </div>
  );
};

/* 4. QINGMING & DRAGON BOAT: Interactive Celadon Water Pond */
const WaterPondStage: React.FC<{ mode: 'qingming' | 'dragon_boat'; soundEnabled: boolean }> = ({
  mode,
  soundEnabled,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    interface Ripple {
      x: number;
      y: number;
      r: number;
      maxR: number;
      alpha: number;
    }

    const ripples: Ripple[] = [];
    const petals = Array.from({ length: 14 }, () => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      vx: 0.25 + Math.random() * 0.3,
      vy: 0.1 + Math.random() * 0.25,
      rot: Math.random() * Math.PI,
      size: 4 + Math.random() * 4,
    }));

    const boat = {
      x: rect.width * 0.45,
      y: rect.height * 0.55,
      tx: rect.width * 0.55,
      ty: rect.height * 0.5,
      angle: 0,
    };

    const addRipple = (x: number, y: number, maxR = 64) => {
      ripples.push({ x, y, r: 2, maxR, alpha: 0.65 });
    };

    const rainTimer = window.setInterval(() => {
      addRipple(Math.random() * rect.width, Math.random() * rect.height, 42 + Math.random() * 28);
    }, mode === 'qingming' ? 520 : 1200);

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      addRipple(px, py, 78);
      boat.tx = px;
      boat.ty = py;
      if (e.type === 'pointerdown' && soundEnabled) playWaterDrop();
    };

    canvas.addEventListener('pointerdown', onPointer);
    canvas.addEventListener('pointermove', (e) => {
      if (Math.random() > 0.72) onPointer(e);
    });

    const render = () => {
      const w = rect.width;
      const h = rect.height;

      const bg = ctx.createLinearGradient(0, 0, w, h);
      if (mode === 'qingming') {
        bg.addColorStop(0, '#DCE7E1');
        bg.addColorStop(1, '#B8CEC2');
      } else {
        bg.addColorStop(0, '#1D3C34');
        bg.addColorStop(1, '#122822');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 0.95;
        rp.alpha *= 0.972;
        if (rp.alpha < 0.02 || rp.r > rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle =
          mode === 'qingming'
            ? `rgba(61, 96, 80, ${rp.alpha})`
            : `rgba(176, 214, 195, ${rp.alpha * 0.7})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.62, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (mode === 'qingming') {
        // Drifting apricot petals
        petals.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += 0.015;
          if (p.x > w + 10) p.x = -10;
          if (p.y > h + 10) p.y = -10;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = 'rgba(218, 148, 156, 0.85)';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      } else {
        // Steering classical river boat
        const dx = boat.tx - boat.x;
        const dy = boat.ty - boat.y;
        boat.x += dx * 0.035;
        boat.y += dy * 0.035;
        if (Math.hypot(dx, dy) > 2) {
          boat.angle = Math.atan2(dy, dx);
        }
        ctx.save();
        ctx.translate(boat.x, boat.y);
        ctx.rotate(boat.angle);
        ctx.fillStyle = '#D7B26B';
        ctx.strokeStyle = '#593E1B';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(24, 0);
        ctx.quadraticCurveTo(4, -10, -22, 0);
        ctx.quadraticCurveTo(4, 10, 24, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#5D927B';
        ctx.beginPath();
        ctx.ellipse(0, 0, 8, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(rainTimer);
    };
  }, [mode, soundEnabled]);

  return (
    <div className="relative w-full h-full cursor-pointer select-none overflow-hidden rounded-lg">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div
        className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] tracking-widest backdrop-blur-sm border"
        style={{
          color: mode === 'qingming' ? '#2A473A' : '#E8D5A8',
          backgroundColor: mode === 'qingming' ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.3)',
          borderColor: mode === 'qingming' ? 'rgba(61,96,80,0.25)' : 'rgba(215,178,107,0.3)',
        }}
      >
        {mode === 'qingming' ? '点水起涟漪' : '划波引兰舟'}
      </div>
    </div>
  );
};

/* 5. QIXI: Celestial Star Chart */
const QixiStage: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [links, setLinks] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;
    const altair = { x: w * 0.24, y: h * 0.66, name: '牛郎 · Altair' };
    const vega = { x: w * 0.76, y: h * 0.3, name: '织女 · Vega' };
    const bridgeNodes: Array<{ x: number; y: number }> = [
      { x: w * 0.42, y: h * 0.54 },
      { x: w * 0.58, y: h * 0.42 },
    ];
    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.4,
      p: Math.random() * Math.PI * 2,
    }));

    let mx = w / 2;
    let my = h / 2;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      bridgeNodes.push({ x: e.clientX - r.left, y: e.clientY - r.top });
      if (bridgeNodes.length > 14) bridgeNodes.shift();
      setLinks((n) => n + 1);
      if (soundEnabled) playSoftChime(659.25 + Math.random() * 240, 0.75);
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onDown);

    let t = 0;
    const render = () => {
      t += 0.02;
      const bg = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.75);
      bg.addColorStop(0, '#1D294A');
      bg.addColorStop(1, '#0E1529');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Antique astronomical chart rings
      ctx.strokeStyle = 'rgba(216, 179, 106, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Background stars
      stars.forEach((s) => {
        const dist = Math.hypot(s.x - mx, s.y - my);
        const boost = dist < 65 ? 0.55 : 0;
        const alpha = 0.25 + 0.35 * Math.sin(t + s.p) + boost;
        ctx.fillStyle = `rgba(250, 232, 182, ${Math.min(1, alpha)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r + (boost > 0 ? 0.8 : 0), 0, Math.PI * 2);
        ctx.fill();
      });

      // Golden constellation threads from Altair -> bridgeNodes -> Vega
      const ordered = [
        altair,
        ...[...bridgeNodes].sort((a, b) => a.x - b.x),
        vega,
      ];
      ctx.strokeStyle = 'rgba(232, 200, 134, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ordered.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();

      bridgeNodes.forEach((n) => {
        ctx.fillStyle = '#FCE6B0';
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Twin primary stars
      [altair, vega].forEach((star) => {
        const g = ctx.createRadialGradient(star.x, star.y, 2, star.x, star.y, 24);
        g.addColorStop(0, 'rgba(255, 240, 196, 0.95)');
        g.addColorStop(0.5, 'rgba(220, 180, 102, 0.3)');
        g.addColorStop(1, 'rgba(220, 180, 102, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(star.x, star.y, 24, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6DA';
        ctx.beginPath();
        ctx.arc(star.x, star.y, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '11px "Noto Serif SC", Georgia, serif';
        ctx.fillStyle = 'rgba(245, 224, 175, 0.9)';
        ctx.fillText(star.name, star.x - 28, star.y + 20);
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [soundEnabled]);

  return (
    <div className="relative w-full h-full cursor-crosshair select-none overflow-hidden rounded-lg">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] tracking-widest text-[#F5DFAB] bg-black/30 border border-[#D9B36C]/30">
        点击织星桥 {links > 0 ? `· +${links}` : ''}
      </div>
    </div>
  );
};

/* 6. WINTER SOLSTICE: 九九消寒图 (Interactive Plum Blossoms) */
const WinterSolsticeStage: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const [bloomed, setBloomed] = useState<number[]>([0, 2]);
  const buds = [
    { x: 96, y: 170 },
    { x: 142, y: 148 },
    { x: 185, y: 122 },
    { x: 224, y: 102 },
    { x: 266, y: 80 },
    { x: 170, y: 86 },
    { x: 204, y: 66 },
    { x: 256, y: 128 },
    { x: 306, y: 64 },
  ];

  const toggleBud = (idx: number) => {
    setBloomed((prev) =>
      prev.includes(idx) ? prev : [...prev, idx]
    );
    if (soundEnabled) playSoftChime(440 + idx * 42, 0.7);
  };

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-br from-[#F2F5F7] to-[#E3E9EE] flex items-center justify-center select-none">
      <svg viewBox="0 0 380 230" className="w-full h-full">
        {/* Subtle vintage snow circle */}
        <circle cx="195" cy="115" r="88" fill="#FAFBFD" stroke="#B7C6D1" strokeWidth="1" strokeDasharray="3 3" />
        {/* Ink plum branches */}
        <path
          d="M36 204 C98 172, 165 138, 326 52"
          stroke="#2E2623"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M150 144 C162 110, 184 84, 214 56"
          stroke="#2E2623"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M214 108 C236 118, 250 124, 272 132"
          stroke="#2E2623"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {buds.map((b, i) => {
          const isOpen = bloomed.includes(i);
          return (
            <g
              key={i}
              transform={`translate(${b.x}, ${b.y})`}
              onClick={() => toggleBud(i)}
              className="cursor-pointer transition-transform duration-300 hover:scale-115"
            >
              <circle r="16" fill="transparent" />
              {isOpen ? (
                <g>
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <circle
                      key={deg}
                      cx={Math.cos((deg * Math.PI) / 180) * 6.5}
                      cy={Math.sin((deg * Math.PI) / 180) * 6.5}
                      r="5.6"
                      fill="#B53833"
                      opacity="0.92"
                    />
                  ))}
                  <circle r="3" fill="#F6DC94" />
                </g>
              ) : (
                <g>
                  <circle r="6" fill="#FFFFFF" stroke="#8C9EAB" strokeWidth="1.4" />
                  <circle r="2" fill="#C97370" opacity="0.6" />
                </g>
              )}
            </g>
          );
        })}
      </svg>

      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] tracking-widest text-[#3B4E5C] bg-white/70 border border-[#B7C6D1]">
        数九消寒 · 已点 {bloomed.length}/9 枝
      </div>
      {bloomed.length === 9 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs text-[#9E3E3B] bg-white/85 border border-[#C98A87] shadow-sm">
          九九寒尽，春意已至
        </div>
      )}
    </div>
  );
};

/* 7. NEW YEAR: Spinning Brass Astrolabe & Fortune Draw */
const NewYearStage: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const fortunes = [
    { tag: '上上签 · 岁首启明', cn: '万事顺遂，常有清风与星光入怀。', en: 'Clear skies and quiet fortune attend every turn.' },
    { tag: '大吉 · 锦书频来', cn: '所念皆如愿，所行皆坦途。', en: 'Good tidings arrive sealed in gold.' },
    { tag: '清雅 · 岁物丰成', cn: '四季有花可赏，案头常伴书香。', en: 'Every season blooms with calm abundance.' },
    { tag: '启新 · 远行有光', cn: '旧历翻篇，新岁自有山海相逢。', en: 'A luminous horizon opens before your steps.' },
  ];
  const [angle, setAngle] = useState(0);
  const [index, setIndex] = useState(0);

  const spin = () => {
    setAngle((a) => a + 180 + Math.floor(Math.random() * 180));
    setIndex((i) => (i + 1) % fortunes.length);
    if (soundEnabled) playSoftChime(587.33, 0.85);
  };

  const cur = fortunes[index];

  return (
    <div
      onClick={spin}
      className="relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-br from-[#192434] to-[#26354A] flex flex-col items-center justify-center px-6 text-center cursor-pointer select-none"
    >
      <div
        className="w-28 h-28 mb-4 transition-transform duration-1000 ease-out"
        style={{ transform: `rotate(${angle}deg)` }}
      >
        <HolidayIcon id="new_year" className="w-full h-full drop-shadow-[0_0_18px_rgba(232,201,136,0.35)]" />
      </div>
      <span className="text-[11px] tracking-[0.22em] text-[#E6C57D] uppercase mb-1.5">
        {cur.tag}
      </span>
      <p className="text-base font-serifCn text-[#FAF4E8] tracking-wider mb-1">{cur.cn}</p>
      <p className="text-xs font-display italic text-[#C5D1DE]">{cur.en}</p>
      <span className="mt-4 px-3 py-1 rounded-full text-[11px] text-[#E6C57D] border border-[#D4AF6A]/40 bg-black/20">
        轻触星盘 · 再抽一签
      </span>
    </div>
  );
};

/* 8. LANTERN FESTIVAL: Interactive Hanging Silk Lanterns & Riddles */
const LanternFestivalStage: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const riddles = [
    { q: '有时落在山腰，有时挂在树梢，有时像面圆镜，有时像把镰刀。', a: '月亮' },
    { q: '白白胖胖水里游，元宵夜里暖心头。', a: '汤圆' },
    { q: '千条线，万条线，落到水里看不见。', a: '春雨' },
  ];
  const [lit, setLit] = useState<number[]>([1]);
  const [active, setActive] = useState(1);
  const [revealed, setRevealed] = useState(false);

  const clickLantern = (i: number) => {
    if (!lit.includes(i)) setLit((prev) => [...prev, i]);
    if (active === i) {
      setRevealed((r) => !r);
    } else {
      setActive(i);
      setRevealed(false);
    }
    if (soundEnabled) playSoftChime(520 + i * 70, 0.7);
  };

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-b from-[#1B1524] via-[#261D33] to-[#1A1422] flex flex-col items-center justify-between py-5 px-5 select-none">
      <div className="flex items-start justify-center gap-8">
        {[0, 1, 2].map((i) => {
          const isLit = lit.includes(i);
          const isSel = active === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => clickLantern(i)}
              className="group flex flex-col items-center focus:outline-none transition-transform duration-300 hover:-translate-y-1"
              style={{ marginTop: i === 1 ? '10px' : '0px' }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500"
                style={{
                  filter: isLit
                    ? 'drop-shadow(0 0 18px rgba(242, 184, 99, 0.65))'
                    : 'brightness(0.55) saturate(0.5)',
                  transform: isSel ? 'scale(1.1)' : 'scale(0.95)',
                }}
              >
                <HolidayIcon id="lantern_festival" className="w-16 h-16" />
              </div>
              <span className="text-[10px] tracking-widest text-[#E8C582]/80 mt-1">
                {isLit ? `灯谜 · 拾${i + 1}` : '点击点灯'}
              </span>
            </button>
          );
        })}
      </div>

      <div
        onClick={() => setRevealed((r) => !r)}
        className="w-full max-w-sm rounded-md px-4 py-3 text-center cursor-pointer border border-[#DFB668]/35 bg-[#FAF2E4]/10 backdrop-blur-sm"
      >
        <p className="text-xs sm:text-sm font-serifCn text-[#FAF1E0] leading-relaxed">
          「{riddles[active].q}」
        </p>
        <p className="mt-1.5 text-[11px] tracking-widest text-[#F0C878]">
          {revealed ? `谜底：${riddles[active].a}` : '点击灯笺揭晓谜底'}
        </p>
      </div>
    </div>
  );
};

/* 9. VALENTINE'S DAY: Wax-Sealed Botanical Love Note */
const ValentinesStage: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const [opened, setOpened] = useState(false);

  const toggle = () => {
    setOpened((o) => !o);
    if (soundEnabled) {
      playPaperRustle();
      playSoftChime(622, 0.7);
    }
  };

  return (
    <div
      onClick={toggle}
      className="relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-br from-[#FBF2F2] to-[#F2E2E3] flex flex-col items-center justify-center p-6 cursor-pointer select-none"
    >
      <div className="relative w-full max-w-xs rounded border border-[#C99FA5] bg-[#FFFDFC] px-6 py-5 text-center shadow-md transition-all duration-500">
        {!opened ? (
          <div className="flex flex-col items-center py-2">
            <HolidayIcon id="valentines" className="w-20 h-20 mb-2 animate-gentle-float" />
            <p className="font-display italic text-sm text-[#7C4C54] mb-3">
              A Copperplate Botanical Note
            </p>
            <span className="px-3.5 py-1.5 rounded-full text-xs tracking-widest text-[#FAF5F5] bg-[#A64252] shadow-sm">
              轻触火漆印 · 启封
            </span>
          </div>
        ) : (
          <div className="py-1">
            <span className="text-[10px] tracking-[0.22em] text-[#A65B67] uppercase">
              XIV · FEBRUARY
            </span>
            <p className="mt-2 font-serifCn text-sm text-[#3E2429] leading-7">
              寄你一页春信，<br />
              愿每一日寻常晨昏，皆有温柔回响。
            </p>
            <p className="mt-2 font-display italic text-xs text-[#8D6169]">
              “Pressed like a rose between quiet pages of time.”
            </p>
            <span className="inline-block mt-3 text-[10px] tracking-widest text-[#A65B67]/80">
              再次点击合上花笺
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

/* 10. HALLOWEEN: Candlelit Copperplate Discovery */
const HalloweenStage: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [sparks, setSparks] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  const onClick = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setSparks((prev) => [...prev.slice(-10), { id: Date.now(), x, y }]);
    if (soundEnabled) playSoftChime(392, 0.7);
  };

  return (
    <div
      onPointerMove={onMove}
      onClick={onClick}
      className="relative w-full h-full rounded-lg overflow-hidden bg-[#140F16] flex items-center justify-center cursor-none select-none"
    >
      {/* Hidden botanical etching revealed by candlelight */}
      <div className="flex flex-col items-center text-center px-6 opacity-80">
        <HolidayIcon id="halloween" className="w-24 h-24 mb-2" />
        <p className="font-display italic text-base text-[#E6BA7A]">
          All Hallows&apos; Autumn Candlelight
        </p>
        <p className="font-serifCn text-xs text-[#C7A687] mt-1">
          黄铜烛影摇曳处，星火落满旧铜版
        </p>
      </div>

      {sparks.map((s) => (
        <span
          key={s.id}
          className="pointer-events-none absolute w-2 h-2 rounded-full bg-[#FAD98B] shadow-[0_0_12px_#F0A854]"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
        />
      ))}

      {/* Candlelight radial darkness mask */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          background: `radial-gradient(circle 105px at ${pos.x}% ${pos.y}%, rgba(245, 186, 98, 0.14) 0%, rgba(20, 15, 22, 0.55) 55%, rgba(12, 9, 14, 0.92) 100%)`,
        }}
      />
      <div
        className="pointer-events-none absolute w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-[#FFF0BE] shadow-[0_0_20px_6px_rgba(240,164,74,0.75)]"
        style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      />
    </div>
  );
};

export const HolidayInteractiveStage: React.FC<StageProps> = ({ holiday, soundEnabled }) => {
  switch (holiday.id) {
    case 'spring_festival':
      return <FireworksStage soundEnabled={soundEnabled} />;
    case 'mid_autumn':
      return <MidAutumnStage soundEnabled={soundEnabled} />;
    case 'christmas':
      return <SnowGlobeStage soundEnabled={soundEnabled} />;
    case 'qingming':
      return <WaterPondStage mode="qingming" soundEnabled={soundEnabled} />;
    case 'dragon_boat':
      return <WaterPondStage mode="dragon_boat" soundEnabled={soundEnabled} />;
    case 'qixi':
      return <QixiStage soundEnabled={soundEnabled} />;
    case 'winter_solstice':
      return <WinterSolsticeStage soundEnabled={soundEnabled} />;
    case 'new_year':
      return <NewYearStage soundEnabled={soundEnabled} />;
    case 'lantern_festival':
      return <LanternFestivalStage soundEnabled={soundEnabled} />;
    case 'valentines':
      return <ValentinesStage soundEnabled={soundEnabled} />;
    case 'halloween':
      return <HalloweenStage soundEnabled={soundEnabled} />;
  }
};
