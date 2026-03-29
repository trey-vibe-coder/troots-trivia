'use client';
import { useRef, useCallback } from 'react';

export function useConfetti(canvasRef) {
  const partsRef = useRef([]);
  const runningRef = useRef(false);
  const rafRef = useRef(null);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const parts = partsRef.current;
    if (!parts.length) {
      runningRef.current = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.09; p.rot += p.rv; p.life -= 0.003;
      if (p.y > canvas.height + 30 || p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.col;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    rafRef.current = requestAnimationFrame(animate);
  }, [canvasRef]);

  const fire = useCallback((n = 120, dur = 3500) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cols = ['#DAA520','#CC5500','#6B8E23','#33FF33','#FFB000','#FF2222','#00DDFF','#FF00FF','#88CC44'];
    for (let i = 0; i < n; i++) {
      partsRef.current.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 250,
        w: 4 + Math.random() * 7,
        h: 6 + Math.random() * 12,
        vx: (Math.random() - 0.5) * 5,
        vy: 2 + Math.random() * 5,
        rot: Math.random() * 360,
        rv: (Math.random() - 0.5) * 14,
        col: cols[Math.floor(Math.random() * cols.length)],
        life: 1,
      });
    }
    if (!runningRef.current) {
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(animate);
    }
    setTimeout(() => { partsRef.current = []; }, dur);
  }, [canvasRef, animate]);

  return { fire };
}
