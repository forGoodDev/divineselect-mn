"use client";

import { useEffect, useRef } from "react";

interface Orb {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  hue: "gold" | "plum";
  alpha: number;
}

export function GoldCausticsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const orbs: Orb[] = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 197) % 100) / 100,
      y: ((i * 131 + 29) % 100) / 100,
      r: 48 + (i % 5) * 34,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 4) * 0.00007)),
      vy: ((i % 3 === 0 ? -1 : 1) * (0.00014 + (i % 3) * 0.00006)),
      hue: i % 3 === 0 ? "plum" : "gold",
      alpha: 0.07 + (i % 4) * 0.025,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < -0.15) orb.x = 1.15;
        if (orb.x > 1.15) orb.x = -0.15;
        if (orb.y < -0.15) orb.y = 1.15;
        if (orb.y > 1.15) orb.y = -0.15;

        const cx = orb.x * width;
        const cy = orb.y * height;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.r);
        if (orb.hue === "gold") {
          grad.addColorStop(0, `rgba(245, 208, 142, ${orb.alpha})`);
          grad.addColorStop(0.5, `rgba(215, 158, 74, ${orb.alpha * 0.35})`);
          grad.addColorStop(1, "rgba(215, 158, 74, 0)");
        } else {
          grad.addColorStop(0, `rgba(170, 96, 224, ${orb.alpha * 1.15})`);
          grad.addColorStop(1, "rgba(110, 48, 168, 0)");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="caustics-canvas" aria-hidden="true" />;
}
