"use client";

import { useState } from "react";
import { TOUBKAL_PROFILE } from "@/lib/treks";

const W = 1000;
const H = 300;
const PAD_TOP = 40;
const PAD_BOTTOM = 36;
const MIN_ALT = 1500;
const MAX_ALT = 4400;
const TOTAL_KM = TOUBKAL_PROFILE[TOUBKAL_PROFILE.length - 1].km;

const x = (km: number) => (km / TOTAL_KM) * W;
const y = (alt: number) =>
  PAD_TOP + (1 - (alt - MIN_ALT) / (MAX_ALT - MIN_ALT)) * (H - PAD_TOP - PAD_BOTTOM);

// Smooth curve through the waypoints (Catmull-Rom converted to cubic Bézier).
function smoothPath(points: { x: number; y: number }[]) {
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export function ElevationProfile() {
  const [active, setActive] = useState(4); // summit
  const pts = TOUBKAL_PROFILE.map((p) => ({ x: x(p.km), y: y(p.alt) }));
  const line = smoothPath(pts);
  const area = `${line} L ${W} ${H - PAD_BOTTOM} L 0 ${H - PAD_BOTTOM} Z`;
  const a = TOUBKAL_PROFILE[active];
  const gridAlts = [2000, 3000, 4000];
  const dayStarts = [0, 13, 23];

  return (
    <figure className="relative">
      <figcaption className="sr-only">
        Elevation profile of the 3-day Toubkal summit trek, from Imlil at 1,740 m to the summit at 4,167 m.
      </figcaption>

      <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:overflow-visible sm:px-0">
      <div className="relative min-w-[680px] sm:min-w-0">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="slope" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E3A2F" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1E3A2F" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          {gridAlts.map((g) => (
            <g key={g}>
              <line x1="0" x2={W} y1={y(g)} y2={y(g)} stroke="#C9D0C8" strokeDasharray="2 6" />
              <text x={W} y={y(g) - 6} textAnchor="end" className="fill-shale text-[13px] tabular-nums">
                {g.toLocaleString("en-US")} m
              </text>
            </g>
          ))}

          {dayStarts.map((km, i) => (
            <g key={km}>
              <line x1={x(km)} x2={x(km)} y1={PAD_TOP - 24} y2={H - PAD_BOTTOM} stroke="#B9852A" strokeOpacity="0.5" />
              <text x={x(km) + 8} y={PAD_TOP - 12} className="fill-ochre text-[13px] font-semibold">
                Day {i + 1}
              </text>
            </g>
          ))}

          <path d={area} fill="url(#slope)" />
          <path d={line} fill="none" stroke="#142A21" strokeWidth="2.5" />

          <line x1={pts[active].x} x2={pts[active].x} y1={pts[active].y} y2={H - PAD_BOTTOM} stroke="#EDEFEA" strokeWidth="1.5" />
          {pts.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={i === active ? 9 : 5.5}
              className={i === active ? "fill-ochre stroke-limestone" : "fill-limestone stroke-juniper-deep"}
              strokeWidth={i === active ? 3 : 2}
            />
          ))}
        </svg>

        {/* Invisible buttons over each waypoint: hover, tap or tab to explore the route. */}
        <ol className="absolute inset-0">
          {TOUBKAL_PROFILE.map((p, i) => (
            <li key={i}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                aria-label={`Day ${p.day}, ${p.name}, ${p.alt.toLocaleString("en-US")} metres`}
                className="absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre"
                style={{ left: `${(pts[i].x / W) * 100}%`, top: `${(pts[i].y / H) * 100}%` }}
              />
            </li>
          ))}
        </ol>
      </div>
      </div>
      <p className="mt-1 text-sm text-shale sm:hidden">Swipe to see the whole route.</p>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-ridge pt-4" aria-live="polite">
        <p className="font-display text-2xl font-bold [font-stretch:75%] sm:text-3xl">
          {a.name}
          <span className="ml-3 tabular-nums text-ochre">{a.alt.toLocaleString("en-US")} m</span>
        </p>
        <p className="text-shale">
          Day {a.day}, km {a.km}. {a.note}.
        </p>
      </div>
    </figure>
  );
}
