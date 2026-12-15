import React, { useEffect, useRef } from 'react';

interface InteractiveBackgroundProps {
  isDefcon: boolean;
}

interface StarNode {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  twinklePhase: number;
  hue: string;
}

interface AuroraOrb {
  baseX: number;
  baseY: number;
  radiusRatio: number;
  speedX: number;
  speedY: number;
  phase: number;
  color: string;
}

interface PulseWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const InteractiveBackground: React.FC<InteractiveBackgroundProps> = ({ isDefcon }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(115, Math.floor((width * height) / 13500));
    const stars: StarNode[] = [];
    const pulses: PulseWave[] = [];

    const starPalette = isDefcon
      ? ['251, 113, 133', '249, 115, 22', '239, 68, 68']
      : ['110, 231, 183', '229, 193, 122', '56, 189, 248', '165, 180, 252'];

    for (let i = 0; i < starCount; i++) {
      const z = Math.random() * 0.85 + 0.15;
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        vx: (Math.random() - 0.5) * 0.24 * z,
        vy: -0.12 - Math.random() * 0.25 * z,
        size: z * 1.65 + 0.4,
        twinklePhase: Math.random() * Math.PI * 2,
        hue: starPalette[Math.floor(Math.random() * starPalette.length)],
      });
    }

    const auroras: AuroraOrb[] = isDefcon
      ? [
          {
            baseX: 0.25,
            baseY: 0.28,
            radiusRatio: 0.55,
            speedX: 0.00032,
            speedY: 0.00024,
            phase: 0,
            color: 'rgba(225, 29, 72, 0.16)',
          },
          {
            baseX: 0.78,
            baseY: 0.65,
            radiusRatio: 0.6,
            speedX: 0.00025,
            speedY: 0.00031,
            phase: 2.1,
            color: 'rgba(234, 88, 12, 0.13)',
          },
        ]
      : [
          {
            baseX: 0.22,
            baseY: 0.22,
            radiusRatio: 0.52,
            speedX: 0.00024,
            speedY: 0.00018,
            phase: 0,
            color: 'rgba(20, 184, 166, 0.13)',
          },
          {
            baseX: 0.8,
            baseY: 0.35,
            radiusRatio: 0.58,
            speedX: 0.00019,
            speedY: 0.00023,
            phase: 2.2,
            color: 'rgba(99, 102, 241, 0.12)',
          },
          {
            baseX: 0.52,
            baseY: 0.82,
            radiusRatio: 0.56,
            speedX: 0.00021,
            speedY: 0.00017,
            phase: 4.1,
            color: 'rgba(229, 193, 122, 0.08)',
          },
        ];

    const mouse = { x: width * 0.5, y: height * 0.35, targetX: width * 0.5, targetY: height * 0.35, active: false };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onClick = (e: MouseEvent) => {
      pulses.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: Math.min(width, height) * 0.28,
        alpha: 0.45,
      });
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      scrollVelocity = Math.max(-18, Math.min(18, currentY - lastScrollY));
      lastScrollY = currentY;
    };

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let animId = 0;
    let time = 0;

    const render = () => {
      time += 16;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
      scrollVelocity *= 0.9;

      ctx.clearRect(0, 0, width, height);

      // 1. Volumetric Drifting Aurora Nebulae
      const minDim = Math.max(width, height);
      for (let i = 0; i < auroras.length; i++) {
        const orb = auroras[i];
        const ox = width * orb.baseX + Math.sin(time * orb.speedX + orb.phase) * (width * 0.12);
        const oy = height * orb.baseY + Math.cos(time * orb.speedY + orb.phase) * (height * 0.1);
        const rad = minDim * orb.radiusRatio;

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, rad);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(0.55, orb.color.replace(/0\.\d+\)/, '0.03)'));
        grad.addColorStop(1, 'rgba(3, 5, 10, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Soft Luminous Pointer Field
      if (mouse.active) {
        const pointerGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
        pointerGrad.addColorStop(
          0,
          isDefcon ? 'rgba(251, 113, 133, 0.11)' : 'rgba(110, 231, 183, 0.08)',
        );
        pointerGrad.addColorStop(1, 'rgba(3, 5, 10, 0)');
        ctx.fillStyle = pointerGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Subtle Horizon Flow Waves
      ctx.lineWidth = 1;
      for (let waveIdx = 0; waveIdx < 2; waveIdx++) {
        ctx.beginPath();
        const baseY = height * (0.38 + waveIdx * 0.34);
        for (let x = 0; x <= width; x += 28) {
          const y =
            baseY +
            Math.sin(x * 0.0032 + time * 0.00055 + waveIdx * 1.9) * 34 +
            Math.cos(x * 0.0014 - time * 0.00035) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isDefcon
          ? `rgba(251, 113, 133, ${0.06 - waveIdx * 0.02})`
          : `rgba(110, 231, 183, ${0.055 - waveIdx * 0.02})`;
        ctx.stroke();
      }

      // 4. Depth Telemetry Starfield (Parallax & Twinkle)
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy - scrollVelocity * 0.18 * s.z;
        s.twinklePhase += 0.025;

        if (s.x < -10) s.x = width + 10;
        else if (s.x > width + 10) s.x = -10;
        if (s.y < -10) s.y = height + 10;
        else if (s.y > height + 10) s.y = -10;

        if (mouse.active) {
          const dx = mouse.x - s.x;
          const dy = mouse.y - s.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 1) {
            const pull = (1 - dist / 160) * 0.45 * s.z;
            s.x -= (dx / dist) * pull;
            s.y -= (dy / dist) * pull;
          }
        }

        const twinkle = 0.45 + 0.55 * Math.sin(s.twinklePhase);
        const alpha = (0.18 + s.z * 0.45) * twinkle;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.hue}, ${alpha})`;
        ctx.fill();
      }

      // 5. Click Acoustic Pulse Waves
      for (let r = pulses.length - 1; r >= 0; r--) {
        const p = pulses[r];
        p.radius += 4.8;
        p.alpha *= 0.945;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDefcon
          ? `rgba(251, 113, 133, ${p.alpha})`
          : `rgba(229, 193, 122, ${p.alpha * 0.6})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        if (p.alpha <= 0.02 || p.radius >= p.maxRadius) {
          pulses.splice(r, 1);
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [isDefcon]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
