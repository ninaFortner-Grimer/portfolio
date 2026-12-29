"use client";

import { useEffect, useRef } from "react";
import type { RatyZone } from "@/types/ratyverse";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  layer: number;
  color: string;
}

const STAR_COLORS = [
  "238, 243, 251", // soft white
  "166, 203, 255", // icy blue
  "185, 167, 255", // subtle violet
  "212, 138, 184", // rare faint pink starlight
];

export function CosmicBackdrop({ zone }: { zone: RatyZone }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let animId = 0;
    let scrollY = window.scrollY;
    let pointerX = 0;
    let pointerY = 0;
    let stars: Star[] = [];

    const seedStars = () => {
      const isMobile = width < 768;
      const baseCount = zone === "admin" ? 40 : isMobile ? 75 : 155;
      const density = zone === "about" ? 0.8 : 1;
      const count = Math.round(baseCount * density);
      const next: Star[] = [];
      let seed = zone.split("").reduce((acc, ch) => acc + ch.charCodeAt(0) * 19, 77);
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let i = 0; i < count; i++) {
        const l = rand();
        const layer = l > 0.88 ? 2 : l > 0.48 ? 1 : 0;
        const c = rand();
        const color =
          c > 0.94 ? STAR_COLORS[3] : c > 0.78 ? STAR_COLORS[2] : c > 0.45 ? STAR_COLORS[1] : STAR_COLORS[0];

        next.push({
          x: rand() * width,
          y: rand() * height,
          r: layer === 2 ? rand() * 1.55 + 0.95 : layer === 1 ? rand() * 1.05 + 0.5 : rand() * 0.7 + 0.25,
          alpha: layer === 2 ? rand() * 0.42 + 0.48 : layer === 1 ? rand() * 0.36 + 0.34 : rand() * 0.28 + 0.16,
          twinkleSpeed: rand() * 0.0011 + 0.0004,
          twinkleOffset: rand() * Math.PI * 2,
          layer,
          color,
        });
      }
      stars = next;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
      if (reducedMotion) drawFrame(0);
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      if (zone !== "admin") {
        const anchors = stars.filter((s) => s.layer === 2).slice(0, 10);
        ctx.lineWidth = 0.6;
        for (let i = 0; i < anchors.length; i++) {
          for (let j = i + 1; j < anchors.length; j++) {
            const a = anchors[i];
            const b = anchors[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 165 && dist > 50) {
              const pY = reducedMotion ? 0 : scrollY * -0.02 + pointerY * 3;
              const pX = reducedMotion ? 0 : pointerX * 4;
              ctx.strokeStyle = `rgba(166, 203, 255, ${(1 - dist / 165) * 0.075})`;
              ctx.beginPath();
              ctx.moveTo(((a.x + pX) % width + width) % width, ((a.y + pY) % height + height) % height);
              ctx.lineTo(((b.x + pX) % width + width) % width, ((b.y + pY) % height + height) % height);
              ctx.stroke();
            }
          }
        }
      }

      for (const s of stars) {
        const parallaxFactor = s.layer === 2 ? 0.055 : s.layer === 1 ? 0.028 : 0.01;
        const px = ((s.x + (reducedMotion ? 0 : pointerX * (s.layer + 1) * 3)) % width + width) % width;
        const py = ((s.y + (reducedMotion ? 0 : scrollY * -parallaxFactor + pointerY * (s.layer + 1) * 2)) % height + height) % height;
        const twinkle = reducedMotion ? 1 : 0.74 + 0.26 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset);
        const alpha = s.alpha * twinkle;

        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      if (!document.hidden) drawFrame(t);
      animId = window.requestAnimationFrame(loop);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    if (!reducedMotion) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      animId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [zone]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 70% at 18% 6%, var(--zone-glow-a) 0%, transparent 56%), radial-gradient(90% 65% at 84% 16%, var(--zone-glow-b) 0%, transparent 60%), radial-gradient(50% 40% at 66% 88%, var(--zone-glow-c) 0%, transparent 65%), linear-gradient(180deg, #03060f 0%, #050914 48%, #02040a 100%)",
        }}
      />
      <div
        className="absolute -bottom-36 left-1/2 h-[480px] w-[130vw] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--zone-horizon) 0%, rgba(10,19,38,0.22) 48%, transparent 74%)",
        }}
      />
      {zone !== "admin" ? (
        <svg
          className="absolute inset-0 h-full w-full opacity-45"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <ellipse
            cx="760"
            cy="190"
            rx="1020"
            ry="220"
            transform="rotate(-9 760 190)"
            stroke="rgba(166, 203, 255, 0.06)"
            strokeWidth="1"
          />
          <circle
            cx="1140"
            cy="1030"
            r="640"
            stroke="rgba(123, 92, 245, 0.09)"
            strokeWidth="1"
            strokeDasharray="3 14"
          />
        </svg>
      ) : null}
      <div className="zone-grid-overlay absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="cosmic-grain absolute inset-0" />
    </div>
  );
}
