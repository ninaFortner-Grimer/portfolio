"use client";

import { useEffect, useRef } from "react";
import type { RatyZone } from "@/types/content";

interface CosmicBackdropProps {
  zone: RatyZone;
}

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  layer: number; // 0 far, 1 mid, 2 foreground dust
  color: string;
}

const STAR_COLORS = [
  "232, 238, 247", // crisp white
  "178, 210, 255", // icy blue
  "148, 190, 255", // electric tint
  "224, 214, 196", // rare warm distant star
];

/**
 * Layered deep-space atmosphere engine:
 * - Multi-depth DPR-capped Canvas 2D starfield & subtle constellation ties
 * - Painted nebula washes driven by zone CSS variables
 * - Distant celestial horizon arcs & orbital architecture SVG
 * - Subtle tactile film grain & zone blueprint grid
 * Respects prefers-reduced-motion and pauses when tab is hidden.
 */
export function CosmicBackdrop({ zone }: CosmicBackdropProps) {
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
      const baseCount = isMobile ? 85 : 170;
      const densityFactor = zone === "identity" || zone === "journal" ? 0.72 : 1;
      const count = Math.round(baseCount * densityFactor);
      const next: Star[] = [];
      let seed = zone.split("").reduce((acc, ch) => acc + ch.charCodeAt(0) * 13, 42);
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let i = 0; i < count; i++) {
        const layerRand = rand();
        const layer = layerRand > 0.88 ? 2 : layerRand > 0.45 ? 1 : 0;
        const colorPick = rand();
        const color =
          colorPick > 0.9
            ? STAR_COLORS[3]
            : colorPick > 0.62
              ? STAR_COLORS[2]
              : colorPick > 0.3
                ? STAR_COLORS[1]
                : STAR_COLORS[0];

        next.push({
          x: rand() * width,
          y: rand() * height,
          r: layer === 2 ? rand() * 1.6 + 1.0 : layer === 1 ? rand() * 1.15 + 0.5 : rand() * 0.75 + 0.3,
          alpha: layer === 2 ? rand() * 0.45 + 0.52 : layer === 1 ? rand() * 0.38 + 0.38 : rand() * 0.3 + 0.2,
          twinkleSpeed: rand() * 0.0012 + 0.0004,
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

      // Subtle constellation lines among a handful of bright mid-layer stars
      const anchors = stars.filter((s) => s.layer === 2).slice(0, 12);
      ctx.lineWidth = 0.6;
      for (let i = 0; i < anchors.length; i++) {
        for (let j = i + 1; j < anchors.length; j++) {
          const a = anchors[i];
          const b = anchors[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 175 && dist > 48) {
            const pShiftA = reducedMotion ? 0 : (scrollY * -0.02 + pointerY * 4) * 0.6;
            ctx.strokeStyle = `rgba(130, 180, 255, ${(1 - dist / 175) * 0.085})`;
            ctx.beginPath();
            ctx.moveTo(a.x + (reducedMotion ? 0 : pointerX * 5), ((a.y + pShiftA) % height + height) % height);
            ctx.lineTo(b.x + (reducedMotion ? 0 : pointerX * 5), ((b.y + pShiftA) % height + height) % height);
            ctx.stroke();
          }
        }
      }

      for (const s of stars) {
        const parallaxFactor = s.layer === 2 ? 0.065 : s.layer === 1 ? 0.032 : 0.012;
        const pY = reducedMotion ? 0 : scrollY * -parallaxFactor;
        const mX = reducedMotion ? 0 : pointerX * (s.layer + 1) * 3.5;
        const mY = reducedMotion ? 0 : pointerY * (s.layer + 1) * 2.5;
        const px = ((s.x + mX) % width + width) % width;
        const py = ((s.y + pY + mY) % height + height) % height;

        const twinkle = reducedMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset);
        const alpha = s.alpha * twinkle;

        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.layer === 2 && s.r > 1.55) {
          const halo = ctx.createRadialGradient(px, py, 0, px, py, s.r * 5);
          halo.addColorStop(0, `rgba(158, 197, 255, ${(alpha * 0.35).toFixed(3)})`);
          halo.addColorStop(1, "rgba(158, 197, 255, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, s.r * 5, 0, Math.PI * 2);
          ctx.fill();
        }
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
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Layer 1: Deep space base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 18% 8%, var(--zone-glow-a) 0%, transparent 56%), radial-gradient(90% 70% at 86% 18%, var(--zone-glow-b) 0%, transparent 60%), linear-gradient(180deg, #040914 0%, #060c1a 48%, #02050c 100%)",
        }}
      />

      {/* Layer 2: Soft atmospheric horizon wash */}
      <div
        className="absolute -bottom-36 left-1/2 h-[540px] w-[140vw] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--zone-horizon) 0%, rgba(12, 24, 52, 0.25) 48%, transparent 74%)",
        }}
      />

      {/* Layer 3: Zone-specific distant orbital geometry */}
      <svg
        className="absolute inset-0 h-full w-full opacity-55"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="orb-arc-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9ec5ff" stopOpacity="0" />
            <stop offset="45%" stopColor="#9ec5ff" stopOpacity="0.22" />
            <stop offset="75%" stopColor="#2f7cf6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#452e6b" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Distant planetary horizon arc */}
        <circle
          cx={zone === "engineering" ? "1180" : "1090"}
          cy={zone === "identity" ? "1060" : "1020"}
          r="620"
          stroke="url(#orb-arc-grad)"
          strokeWidth="1"
        />
        <circle
          cx={zone === "engineering" ? "1180" : "1090"}
          cy={zone === "identity" ? "1060" : "1020"}
          r="705"
          stroke="rgba(158, 197, 255, 0.06)"
          strokeWidth="1"
          strokeDasharray="3 12"
        />

        {/* Upper sweeping orbital meridian */}
        <ellipse
          cx="760"
          cy="180"
          rx="980"
          ry="210"
          transform="rotate(-9 760 180)"
          stroke="rgba(158, 197, 255, 0.065)"
          strokeWidth="1"
        />
      </svg>

      {/* Layer 4: Subtle architectural blueprint grid (brighter in observatory/archive) */}
      <div className="zone-grid-overlay absolute inset-0" />

      {/* Layer 5: Live starfield canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Layer 6: Faint photographic grain */}
      <div className="cosmic-grain absolute inset-0" />
    </div>
  );
}
