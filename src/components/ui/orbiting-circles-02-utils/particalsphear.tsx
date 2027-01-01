"use client";

import React, { useEffect, useRef } from "react";

export default function ParticleSphereAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    const count = 420;
    const points: { theta: number; phi: number; size: number }[] = [];

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const goldenAngle = i * Math.PI * (3 - Math.sqrt(5));
      points.push({
        theta: goldenAngle,
        phi: Math.acos(y),
        size: i % 5 === 0 ? 1.8 : 1.1,
      });
      void radiusAtY;
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let angle = 0;
    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w && h) {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2;
        const r = Math.min(w, h) * 0.42;

        angle += 0.004;

        for (const p of points) {
          const sinPhi = Math.sin(p.phi);
          const x3 = sinPhi * Math.cos(p.theta + angle);
          const y3 = Math.cos(p.phi);
          const z3 = sinPhi * Math.sin(p.theta + angle);

          const depth = (z3 + 1) / 2;
          const px = cx + x3 * r;
          const py = cy + y3 * r;
          const alpha = 0.15 + depth * 0.75;

          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, p.size * (0.7 + depth * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block"
      aria-hidden="true"
    />
  );
}
