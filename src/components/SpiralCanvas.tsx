import React, { useEffect, useRef } from 'react';

interface SpiralCanvasProps {
  isDefcon: boolean;
}

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

export const SpiralCanvas: React.FC<SpiralCanvasProps> = ({ isDefcon }) => {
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

    let targetX = -200;
    let targetY = -200;
    let smoothX = -200;
    let smoothY = -200;
    let hasMoved = false;

    const trail: TrailPoint[] = [];

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasMoved) {
        smoothX = targetX;
        smoothY = targetY;
        hasMoved = true;
      }
    };

    const onMouseLeave = () => {
      hasMoved = false;
    };

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', onResize);

    let animId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (hasMoved) {
        smoothX += (targetX - smoothX) * 0.22;
        smoothY += (targetY - smoothY) * 0.22;

        trail.push({ x: smoothX, y: smoothY, life: 1 });
        if (trail.length > 22) trail.shift();

        // Precision silk ribbon trail
        if (trail.length > 2) {
          for (let i = 1; i < trail.length; i++) {
            const prev = trail[i - 1];
            const curr = trail[i];
            curr.life *= 0.91;

            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            const alpha = Math.max(0, (i / trail.length) * 0.35 * curr.life);
            ctx.strokeStyle = isDefcon
              ? `rgba(251, 113, 133, ${alpha})`
              : `rgba(110, 231, 183, ${alpha})`;
            ctx.lineWidth = (i / trail.length) * 2.2;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }

        // Subtle precision ring
        ctx.beginPath();
        ctx.arc(smoothX, smoothY, 12, 0, Math.PI * 2);
        ctx.strokeStyle = isDefcon
          ? 'rgba(251, 113, 133, 0.28)'
          : 'rgba(229, 193, 122, 0.26)';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else if (trail.length > 0) {
        trail.shift();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [isDefcon]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
      aria-hidden="true"
    />
  );
};
