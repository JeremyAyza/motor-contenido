import type { ReactNode } from "react";
import { G } from "./world.tsx";

/*
 * The wireframe 3D of the piece, in plain SVG with a projection of its own
 * (no CSS 3D), so every label lands on coordinates we know. A scene picks a
 * camera (`Cam`) and draws boxes, cubes and spheres in world units (y up);
 * `proj` turns a point into canvas px for the labels.
 */

export type Cam = { yaw: number; pitch: number; cx: number; cy: number; s: number; d?: number };
export type P3 = [number, number, number];

/** The camera most scenes share: a little from the right and above, like Rick's. */
export const CAM: Cam = { yaw: -0.55, pitch: 0.38, cx: 270, cy: 460, s: 80, d: 9 };

function rotY([x, y, z]: P3, a: number): P3 {
  const c = Math.cos(a), s = Math.sin(a);
  return [x * c - z * s, y, x * s + z * c];
}
function rotX([x, y, z]: P3, a: number): P3 {
  const c = Math.cos(a), s = Math.sin(a);
  return [x, y * c - z * s, y * s + z * c];
}

/** A point of the world on the canvas, in px. */
export function proj(cam: Cam, p: P3): [number, number] {
  const [x, y, z] = rotX(rotY(p, cam.yaw), cam.pitch);
  const d = cam.d ?? 9;
  const k = d / (d + z);
  return [cam.cx + x * k * cam.s, cam.cy - y * k * cam.s];
}

/** The glow every wire uses: a blur under the line. One per SVG, with its own id. */
export function GlowDefs({ id, blur = 2.6 }: { id: string; blur?: number }) {
  return (
    <defs>
      <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={blur} result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <radialGradient id={`${id}-core`}>
        <stop offset="0" stopColor="#E9FFF1" stopOpacity="1" />
        <stop offset="0.35" stopColor={G} stopOpacity="0.9" />
        <stop offset="1" stopColor={G} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** A full-canvas SVG layer for wires, with its glow filter. */
export function WireLayer({ id, children, opacity = 1 }: { id: string; children: ReactNode; opacity?: number }) {
  return (
    <svg className="absolute left-0 top-0" width={540} height={960} style={{ opacity, overflow: "visible" }} aria-hidden>
      <GlowDefs id={id} />
      {children}
    </svg>
  );
}

const EDGES: Array<[number, number]> = [
  [0, 1], [1, 3], [3, 2], [2, 0],
  [4, 5], [5, 7], [7, 6], [6, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];
const FACES: number[][] = [
  [0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5],
];

export type BoxSpec = { x: number; y: number; z: number; w: number; h: number; d: number; spin?: number };

/** The 8 corners of a box (centered on x, z; standing on y), turned `spin` radians around its own vertical axis. */
export function boxCorners(b: BoxSpec): P3[] {
  const pts: P3[] = [];
  for (const sx of [-1, 1]) for (const sy of [0, 1]) for (const sz of [-1, 1]) {
    const local = rotY([(sx * b.w) / 2, sy * b.h, (sz * b.d) / 2], b.spin ?? 0);
    pts.push([b.x + local[0], b.y + local[1], b.z + local[2]]);
  }
  // order: index = sx*4 + sy*2 + sz → matches EDGES and FACES above
  return pts;
}

/** A wireframe box: edges with glow, faint faces, optional dashed lines and vertex dots. */
export function WireBox({ cam, b, glow, color = G, opacity = 1, fill = 0.07, dashed = false, dots = false, width = 1.6 }: { cam: Cam; b: BoxSpec; glow: string; color?: string; opacity?: number; fill?: number; dashed?: boolean; dots?: boolean; width?: number }) {
  if (opacity <= 0) return null;
  const pts = boxCorners(b).map((p) => proj(cam, p));
  return (
    <g opacity={opacity} filter={`url(#${glow})`}>
      {FACES.map((f, i) => (
        <polygon key={`f${i}`} points={f.map((k) => pts[k].join(",")).join(" ")} fill={color} fillOpacity={fill} stroke="none" />
      ))}
      {EDGES.map(([a, c], i) => (
        <line key={`e${i}`} x1={pts[a][0]} y1={pts[a][1]} x2={pts[c][0]} y2={pts[c][1]} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "6 5" : undefined} strokeLinecap="round" />
      ))}
      {dots ? pts.map((p, i) => <circle key={`d${i}`} cx={p[0]} cy={p[1]} r={3.2} fill={color} />) : null}
    </g>
  );
}

/**
 * The kernel: a glowing wire cube that turns slowly, with a smaller cube
 * inside turning the other way and a bright core that breathes. `size` is the
 * side in world units; it floats `y` above the floor.
 */
export function Kernel({ cam, t, x = 0, y = 0, z = 0, size = 2, glow, opacity = 1, pulse = 0, color = G }: { cam: Cam; t: number; x?: number; y?: number; z?: number; size?: number; glow: string; opacity?: number; pulse?: number; color?: string }) {
  if (opacity <= 0) return null;
  const spin = t * 0.45;
  const outer: BoxSpec = { x, y, z, w: size, h: size, d: size, spin };
  const inner: BoxSpec = { x, y: y + size * 0.3, z, w: size * 0.4, h: size * 0.4, d: size * 0.4, spin: -spin * 1.6 };
  const [cx, cy] = proj(cam, [x, y + size / 2, z]);
  const k = proj(cam, [x + size / 2, y + size / 2, z])[0] - cx;
  const breathe = 1 + 0.08 * Math.sin(t * 2.4) + 0.35 * pulse;
  return (
    <g opacity={opacity}>
      <circle cx={cx} cy={cy} r={Math.abs(k) * 1.5 * breathe} fill={`url(#${glow}-core)`} opacity={0.22 + 0.3 * pulse} />
      <WireBox cam={cam} b={outer} glow={glow} color={color} fill={0.06} dots width={2} />
      <WireBox cam={cam} b={inner} glow={glow} color={color} fill={0.12} width={1.2} opacity={0.8} />
      <circle cx={cx} cy={cy} r={Math.abs(k) * 0.42 * breathe} fill={`url(#${glow}-core)`} />
    </g>
  );
}

/** A wire globe: meridians and parallels as ellipses, turning. Center and radius in px. */
export function Globe({ cx, cy, r, t, glow, opacity = 1 }: { cx: number; cy: number; r: number; t: number; glow: string; opacity?: number }) {
  if (opacity <= 0) return null;
  const meridians = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = ((i / 6) * Math.PI + t * 0.5) % Math.PI;
    return Math.abs(Math.cos(a)) * r;
  });
  return (
    <g opacity={opacity} filter={`url(#${glow})`} fill="none" stroke={G} strokeWidth={1.3}>
      <circle cx={cx} cy={cy} r={r} fill={G} fillOpacity={0.05} />
      {meridians.map((rx, i) => <ellipse key={`m${i}`} cx={cx} cy={cy} rx={rx} ry={r} strokeOpacity={0.7} />)}
      {[-0.66, -0.33, 0, 0.33, 0.66].map((f, i) => (
        <ellipse key={`p${i}`} cx={cx} cy={cy + f * r} rx={r * Math.sqrt(1 - f * f)} ry={r * Math.sqrt(1 - f * f) * 0.22} strokeOpacity={0.7} />
      ))}
    </g>
  );
}

/** A glowing line between two canvas points, drawn from a to b by `p` (0 to 1). */
export function Beam({ a, b, p, glow, color = G, width = 1.6, dashed = false, opacity = 1 }: { a: [number, number]; b: [number, number]; p: number; glow: string; color?: string; width?: number; dashed?: boolean; opacity?: number }) {
  if (p <= 0 || opacity <= 0) return null;
  const x = a[0] + (b[0] - a[0]) * p;
  const y = a[1] + (b[1] - a[1]) * p;
  return <line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "5 5" : undefined} opacity={opacity} filter={`url(#${glow})`} strokeLinecap="round" />;
}

/** A bright dot traveling along a polyline by `p` (0 to 1): a pulse of light. */
export function Pulse({ pts, p, glow, color = "#E9FFF1", r = 5 }: { pts: Array<[number, number]>; p: number; glow: string; color?: string; r?: number }) {
  if (p <= 0 || p >= 1) return null;
  const lens = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  let d = p * total;
  let i = 0;
  while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
  const f = lens[i] ? d / lens[i] : 0;
  const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f;
  const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
  return <circle cx={x} cy={y} r={r} fill={color} filter={`url(#${glow})`} />;
}
