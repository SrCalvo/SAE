import React, { useEffect, useRef } from 'react';
import { useAppContext } from '../../contexts/AppContext';

interface SakuraPetalsProps {
  enabled?: boolean;
  paused?: boolean;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  angularSpeed: number;
  swayAmplitude: number;
  swaySpeed: number;
  swayPhase: number;
  opacity: number;
  color: string;
}

const PETAL_COLORS = ['#FFB7C5', '#FFC0CB', '#F8C8DC', '#FFDAE9', '#F48FB1'];

export const SakuraPetals: React.FC<SakuraPetalsProps> = ({ enabled = true, paused = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { state } = useAppContext();

  const isMotionReduced = state.motion === 'motion-reduced';
  const isDensityNone = state.sakuraDensity === 'none';
  const shouldRender = enabled && state.sakuraEnabled && !paused && !isMotionReduced && !isDensityNone;

  useEffect(() => {
    if (!shouldRender) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Density calculation
    let baseCount = state.sakuraDensity === 'high' ? 45 : 25;
    const particleCount = width < 600 ? Math.floor(baseCount * 0.6) : baseCount;

    const createPetal = (isInitial = false): Petal => {
      const size = Math.random() * 6 + 6;
      return {
        x: Math.random() * width,
        y: isInitial ? Math.random() * height : -20,
        size,
        speedY: Math.random() * 0.8 + 0.5,
        speedX: Math.random() * 0.4 - 0.2,
        angle: Math.random() * Math.PI * 2,
        angularSpeed: (Math.random() - 0.5) * 0.02,
        swayAmplitude: Math.random() * 1.5 + 0.5,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayPhase: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.4 + 0.4,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      };
    };

    let petals: Petal[] = Array.from({ length: particleCount }, () => createPetal(true));

    const drawPetalShape = (ctx: CanvasRenderingContext2D, p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-p.size / 2, -p.size, -p.size, -p.size * 1.5, 0, -p.size * 2);
      ctx.bezierCurveTo(p.size, -p.size * 1.5, p.size / 2, -p.size, 0, 0);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    let isTabVisible = true;

    const render = () => {
      if (!isTabVisible) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.swayPhase += p.swaySpeed;
        p.x += Math.sin(p.swayPhase) * p.swayAmplitude + p.speedX;
        p.y += p.speedY;
        p.angle += p.angularSpeed;

        if (p.y > height + 20 || p.x < -20 || p.x > width + 20) {
          petals[i] = createPetal(false);
        }

        drawPetalShape(ctx, p);
      }

      animId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [shouldRender, state.sakuraDensity]);

  if (!shouldRender) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
};

export default SakuraPetals;
