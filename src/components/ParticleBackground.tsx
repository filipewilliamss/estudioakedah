import React, { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  r: number;
  parallax: number;
}

const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollYRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let nodes: NodePoint[] = [];
    let waveY = -140;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    const buildNodes = () => {
      const area = width * height;
      const count = Math.max(42, Math.min(85, Math.round(area / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        r: 1.5 + Math.random() * 0.8,
        parallax: 0.08 + Math.random() * 0.18,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    const handleScroll = () => {
      const current = window.scrollY;
      const delta = current - lastScrollY;
      lastScrollY = current;
      scrollYRef.current = current;
      scrollBoost = Math.min(scrollBoost + Math.abs(delta) * 0.004, 0.22);

      // Gentle vertical parallax wrap on scroll
      if (!prefersReducedMotion && delta !== 0) {
        nodes.forEach((p) => {
          p.y -= delta * p.parallax;
          if (p.y < -20) p.y += height + 40;
          if (p.y > height + 20) p.y -= height + 40;
        });
      }
    };

    const connectionRadius = () => Math.max(150, Math.min(220, width * 0.16));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        waveY += 1.05;
        if (waveY > height + 180) waveY = -180;
        scrollBoost *= 0.94;

        nodes.forEach((p) => {
          p.x += p.vx;
          p.y += 0.06;
          if (p.y > height + 16) p.y = -16;
          if (p.y < -16) p.y = height + 16;
          if (p.x < -16) p.x = width + 16;
          if (p.x > width + 16) p.x = -16;
        });
      }

      const maxDist = connectionRadius();
      const waveBand = Math.max(130, height * 0.22);

      // Connection lines with smooth downward clarity wave
      ctx.lineWidth = 1.05;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const distFactor = 1 - dist / maxDist;
            const midY = (a.y + b.y) * 0.5;
            const waveDist = Math.abs(midY - waveY);
            const waveFactor = prefersReducedMotion ? 0 : Math.max(0, 1 - waveDist / waveBand);
            const alpha = distFactor * (0.15 + waveFactor * 0.52 + scrollBoost * 0.45);
            const r = Math.round(196 + waveFactor * 44);
            const g = Math.round(85 + waveFactor * 40);
            const bl = Math.round(10 + waveFactor * 28);

            ctx.strokeStyle = `rgba(${r}, ${g}, ${bl}, ${Math.min(alpha, 0.78)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Steady small nodes (no blinking/inflating)
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        const waveDist = Math.abs(p.y - waveY);
        const waveFactor = prefersReducedMotion ? 0 : Math.max(0, 1 - waveDist / waveBand);
        const alpha = Math.min(0.42 + waveFactor * 0.44, 0.9);
        const r = Math.round(196 + waveFactor * 50);
        const g = Math.round(85 + waveFactor * 45);
        const bl = Math.round(10 + waveFactor * 30);

        ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
    />
  );
};

export default ParticleBackground;
