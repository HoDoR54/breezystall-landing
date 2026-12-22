"use client";

import { useEffect, useRef, useState } from "react";
import { SwooshCurve, type Point } from "./swoosh-line";

// Reference curve: x = 15 * (-y / 10)^2.5 for y in [-10, 0].
// Coordinates are authored in a 0..100 space where 1 unit = 1% of the
// viewport width; y is scaled by the measured aspect ratio at render time
// so the stroke never distorts when the viewport height changes (e.g. the
// mobile URL bar collapsing on scroll).
const SAMPLES = 92;
const T_MAX = 1.52; // extend past the origin so the thick tip exits the top edge

function sampleRay(scale = 1, dx = 0, tMax = T_MAX): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const t = (i / SAMPLES) * tMax;
    const u = 1 - t;
    pts.push({
      x:
        15 * Math.sign(u) * Math.pow(Math.abs(u), 2.5) * 6.4 * scale + dx,
      y: 10 * u * 9.6 * scale,
    });
  }
  return pts;
}

const RAY = sampleRay(1);
const RAY_COMPANION = sampleRay(1, 8);

const RAYS = [
  {
    points: RAY,
    core: { startWidth: 0.3, endWidth: 10, opacity: 0.95 },
    glow: { startWidth: 0.7, endWidth: 22, opacity: 0.3 },
  },
  {
    points: RAY_COMPANION,
    core: { startWidth: 0.15, endWidth: 1.5, opacity: 0.55 },
    glow: { startWidth: 0.35, endWidth: 4, opacity: 0.15 },
  },
];

export function Swoosh() {
  const ref = useRef<HTMLDivElement>(null);
  const [viewH, setViewH] = useState(100);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) setViewH((100 * h) / w);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.visualViewport?.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, []);

  const yScale = viewH / 100;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 h-lvh -z-10 overflow-hidden"
    >
      <svg
        viewBox={`0 0 100 ${viewH}`}
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="swoosh-grad" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#c9853a" stopOpacity="0" />
            <stop offset="40%" stopColor="#c9853a" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#5789d9" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#93b4ec" stopOpacity="0.95" />
          </linearGradient>
          <filter
            id="ray-glow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
          <filter
            id="ray-soft"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="0.45" />
          </filter>
        </defs>
        {RAYS.map((ray, i) => {
          const points = ray.points.map((p) => ({
            x: p.x,
            y: p.y * yScale,
          }));
          return (
            <g key={i}>
              {/* wide blurred glow pass */}
              <SwooshCurve
                points={points}
                startWidth={ray.glow.startWidth}
                endWidth={ray.glow.endWidth}
                opacity={ray.glow.opacity}
                filter="url(#ray-glow)"
              />
              {/* bright soft core */}
              <SwooshCurve
                points={points}
                startWidth={ray.core.startWidth}
                endWidth={ray.core.endWidth}
                opacity={ray.core.opacity}
                filter="url(#ray-soft)"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
