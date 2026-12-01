import type { ReactNode } from "react";

/*
 * The protagonist of "El modelo OSI, con una foto": a stack of seven rounded
 * plates seen from above at an angle (an isometric-like dimetric view, as in
 * @rick.theengineer's Reel), drawn in SVG with plain math so every corner and
 * every label lands on known screen coordinates. One neon color per layer,
 * from warm at the top (7, application) to cool at the bottom (1, physical).
 */

export type LayerInfo = { n: number; name: string; short: string; color: string };

export const LAYERS: LayerInfo[] = [
  { n: 7, name: "Aplicación", short: "APLICACIÓN", color: "#FF9F43" },
  { n: 6, name: "Presentación", short: "PRESENTACIÓN", color: "#FF5C6C" },
  { n: 5, name: "Sesión", short: "SESIÓN", color: "#FF4FB0" },
  { n: 4, name: "Transporte", short: "TRANSPORTE", color: "#B36BFF" },
  { n: 3, name: "Red", short: "RED", color: "#7E73FF" },
  { n: 2, name: "Enlace de datos", short: "ENLACE DE DATOS", color: "#4C8DFF" },
  { n: 1, name: "Física", short: "FÍSICA", color: "#2ED3C6" },
];

export const layer = (n: number): LayerInfo => LAYERS[7 - n];

/** The plane (u, v), centered on the plate, to the screen: a 45° turn, squashed to half height. */
export function iso(u: number, v: number): [number, number] {
  return [(u - v) * 0.7071, (u + v) * 0.3536];
}

/** The outline of a rounded square plate of side `w` and corner `r`, projected, as an SVG path around (cx, cy). */
export function platePath(cx: number, cy: number, w: number, r = w * 0.11): string {
  const h = w / 2;
  const pts: Array<[number, number]> = [];
  const corners: Array<[number, number, number]> = [
    [h - r, h - r, 0],
    [-h + r, h - r, 90],
    [-h + r, -h + r, 180],
    [h - r, -h + r, 270],
  ];
  for (const [ox, oy, a0] of corners) {
    for (let i = 0; i <= 6; i++) {
      const a = ((a0 + (i * 90) / 6) * Math.PI) / 180;
      const [x, y] = iso(ox + r * Math.cos(a), oy + r * Math.sin(a));
      pts.push([cx + x, cy + y]);
    }
  }
  return `M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} Z`;
}

/** Where a plate is drawn and how: its center on screen, its side, and how lit it is. */
export type PlateState = {
  n: number;
  x: number;
  y: number;
  w: number;
  /** 0 is a quiet outline, 1 is the lit layer of the moment. */
  lit?: number;
  /** Multiplies everything: 0 hides the plate. */
  opacity?: number;
  /** Over the layer's own color (red for a failing layer). */
  color?: string;
};

function Plate({ s, id }: { s: PlateState; id: string }) {
  const lit = s.lit ?? 0;
  const o = s.opacity ?? 1;
  if (o <= 0.001) return null;
  const c = s.color ?? layer(s.n).color;
  const thick = Math.max(4, s.w * 0.028);
  const top = platePath(s.x, s.y, s.w);
  const edge = platePath(s.x, s.y + thick, s.w);
  const inner = platePath(s.x, s.y, s.w * 0.72, s.w * 0.06);
  const [ix, iy] = iso(s.w * 0.36, 0);
  return (
    <g opacity={o}>
      <path d={edge} fill={`color-mix(in srgb, ${c} ${18 + 22 * lit}%, #05070F)`} stroke={c} strokeOpacity={0.35 + 0.3 * lit} strokeWidth={1.2} />
      <path d={top} fill={c} opacity={0.18 + 0.5 * lit} filter={`url(#${id}-glow)`} />
      <path d={top} fill={`color-mix(in srgb, ${c} ${6 + 22 * lit}%, #0A0E1E)`} fillOpacity={0.94} stroke={c} strokeWidth={1.6 + 1.2 * lit} strokeOpacity={0.55 + 0.45 * lit} />
      <path d={inner} fill="none" stroke={c} strokeOpacity={0.12 + 0.2 * lit} strokeWidth={1} strokeDasharray="5 6" />
      <line x1={s.x - ix * 0.55} y1={s.y + iy * 0.55} x2={s.x + ix * 0.2} y2={s.y - iy * 0.2} stroke={c} strokeOpacity={0.14 + 0.2 * lit} strokeWidth={1} />
      <circle cx={s.x + ix * 0.2} cy={s.y - iy * 0.2} r={2} fill={c} opacity={0.3 + 0.5 * lit} />
    </g>
  );
}

/**
 * The plates, bottom one first so the upper ones cover it, in one SVG the size
 * of the canvas. Give them in any order; each needs its own center.
 */
export function Plates({ plates, id = "st" }: { plates: PlateState[]; id?: string }) {
  const sorted = [...plates].sort((a, b) => b.y - a.y);
  return (
    <svg className="absolute left-0 top-0" width={540} height={960} style={{ overflow: "visible" }} aria-hidden>
      <defs>
        <filter id={`${id}-glow`} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      {sorted.map((s) => (
        <Plate key={s.n} s={s} id={id} />
      ))}
    </svg>
  );
}

/** The rightmost corner of a plate on screen, where its label goes. */
export function rightCorner(s: { x: number; y: number; w: number }): [number, number] {
  return [s.x + s.w * 0.7071, s.y];
}

/** A small label beside a plate's right corner, with a short leader: "7 Aplicación". */
export function PlateLabel({ s, text, opacity = 1, color, size = 12 }: { s: PlateState; text: ReactNode; opacity?: number; color?: string; size?: number }) {
  const [x, y] = rightCorner(s);
  const c = color ?? layer(s.n).color;
  return (
    <div data-ui="" className="absolute flex items-center whitespace-nowrap font-semibold" style={{ left: x + 4, top: y - 9, height: 18, fontSize: size, color: c, opacity: opacity * (s.opacity ?? 1) }}>
      <span className="mr-[4px] inline-block h-[1.5px] w-[8px]" style={{ background: c }} />
      {text}
    </div>
  );
}

/** The seven plates of a full stack, 7 on top, centered at (x, y) with `gap` between them. */
export function fullStack(x: number, y: number, w: number, gap: number, extra?: (n: number) => Partial<PlateState>): PlateState[] {
  return LAYERS.map((l) => ({ n: l.n, x, y: y + (7 - l.n - 3) * gap, w, ...(extra ? extra(l.n) : {}) }));
}
