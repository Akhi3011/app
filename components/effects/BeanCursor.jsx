'use client';
import { useEffect, useRef } from 'react';

/**
 * BeanCursor — a canvas-rendered trail of tiny coffee beans following the cursor.
 * Each bean is an ellipse with a central groove, rotated to the cursor's travel direction.
 */
export default function BeanCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth * window.devicePixelRatio);
    let h = (canvas.height = window.innerHeight * window.devicePixelRatio);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    const dpr = window.devicePixelRatio;

    const beans = [];
    let mx = 0, my = 0, lx = 0, ly = 0;
    let lastSpawn = 0;

    const onResize = () => {
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    };
    const onMove = (e) => { mx = e.clientX * dpr; my = e.clientY * dpr; };
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove, { passive: true });

    const drawBean = (x, y, scale, angle, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;
      // bean body
      ctx.fillStyle = '#3C2A21';
      ctx.beginPath();
      ctx.ellipse(0, 0, 7 * scale * dpr, 4.5 * scale * dpr, 0, 0, Math.PI * 2);
      ctx.fill();
      // groove
      ctx.strokeStyle = '#1A120B';
      ctx.lineWidth = 1.1 * scale * dpr;
      ctx.beginPath();
      ctx.moveTo(-5 * scale * dpr, 0);
      ctx.bezierCurveTo(-2 * scale * dpr, -1.2 * scale * dpr, 2 * scale * dpr, 1.2 * scale * dpr, 5 * scale * dpr, 0);
      ctx.stroke();
      // sheen
      ctx.fillStyle = 'rgba(213,206,163,0.35)';
      ctx.beginPath();
      ctx.ellipse(-2 * scale * dpr, -1.5 * scale * dpr, 2 * scale * dpr, 0.9 * scale * dpr, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    let raf = 0;
    const loop = (t) => {
      // slight motion blur trail
      ctx.clearRect(0, 0, w, h);

      const dx = mx - lx, dy = my - ly;
      const moved = Math.hypot(dx, dy);
      if (moved > 4 && t - lastSpawn > 22) {
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.6;
        beans.push({
          x: mx + (Math.random() - 0.5) * 8 * dpr,
          y: my + (Math.random() - 0.5) * 8 * dpr,
          vx: dx * 0.06 + (Math.random() - 0.5) * 0.6,
          vy: dy * 0.06 + (Math.random() - 0.5) * 0.6 + 0.3,
          life: 0,
          ttl: 60 + Math.random() * 40,
          scale: 0.75 + Math.random() * 0.7,
          angle,
          spin: (Math.random() - 0.5) * 0.06,
        });
        lastSpawn = t;
      }
      lx = mx; ly = my;

      for (let i = beans.length - 1; i >= 0; i--) {
        const b = beans[i];
        b.life += 1;
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.06; // gentle gravity
        b.vx *= 0.985;
        b.angle += b.spin;
        const lifeR = b.life / b.ttl;
        const alpha = (1 - lifeR) * 0.85;
        drawBean(b.x, b.y, b.scale * (1 - lifeR * 0.2), b.angle, alpha);
        if (b.life > b.ttl) beans.splice(i, 1);
      }
      if (beans.length > 220) beans.splice(0, beans.length - 220);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[65]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
