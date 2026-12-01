import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { clamp01, DUR, EASE, fade, lerp, popAt, unit, useClock } from "@motor/video";
import { layer, type PlateState } from "./iso.tsx";
import { INK, LINE, MUTED, PANEL } from "./world.tsx";

/** The whole 540×960 canvas, from its top-left corner, for a scene's Visual. */
export function Layer({ children }: { children: ReactNode }) {
  return (
    <AbsoluteFill className="pointer-events-none" style={{ top: -42, bottom: "auto", height: 960 }}>
      {children}
    </AbsoluteFill>
  );
}

/** Pop-in progress and opacity for something that enters at `at` and leaves at `until`. */
export function usePresence(at: number, until?: number): { p: number; o: number; on: boolean } {
  const t = useClock();
  const p = popAt(t, at);
  const out = until === undefined ? 0 : fade(t, until, DUR.quick);
  return { p, o: Math.min(1, p * 2) * (1 - out), on: t >= at && out < 1 };
}

/** 0 → 1 from `at` over `dur`, eased. */
export function useOn(at: number, dur = 0.3): number {
  const t = useClock();
  return EASE.out(unit(t, at, dur));
}

/** The cat photo of the piece (img/gato.jpg, made with agy for this Reel). */
export const CAT = () => staticFile("piece/img/gato.jpg");

/**
 * The layer's number, huge, with "CAPA" and its name beside it, top left,
 * like Rick's "7 APPLICATION". It slides in from the left.
 */
export function BigNumber({ n, at = 0 }: { n: number; at?: number }) {
  const t = useClock();
  const p = EASE.out(unit(t, at, 0.4));
  const l = layer(n);
  return (
    <div className="absolute flex items-start gap-[10px]" style={{ left: 36, top: 96, opacity: p, transform: `translateX(${(1 - p) * 20}px)` }}>
      <span className="font-display font-black leading-[0.82]" style={{ fontSize: 96, color: l.color, textShadow: `0 0 24px ${l.color}66` }}>{l.n}</span>
      <div className="flex flex-col pt-[8px]">
        <span className="font-mono text-[22px] font-semibold tracking-[0.14em]" style={{ color: MUTED }}>CAPA</span>
        <span className="font-display text-[30px] font-extrabold uppercase leading-[1] tracking-tight" style={{ color: INK, borderBottom: `3px solid ${l.color}`, paddingBottom: 4, maxWidth: 300 }}>{l.name}</span>
      </div>
    </div>
  );
}

/** A dark data card like the terminal panels under Rick's stack: a small mono title and its rows. */
export function Panel({ x, y, w, h, title, at, until, color, children, style }: { x: number; y: number; w: number; h?: number; title?: string; at: number; until?: number; color?: string; children?: ReactNode; style?: CSSProperties }) {
  const { p, o, on } = usePresence(at, until);
  if (!on && o <= 0) return null;
  return (
    <div
      data-ui=""
      className="absolute overflow-hidden rounded-[12px]"
      style={{
        left: x,
        top: y,
        width: w,
        height: h,
        background: PANEL,
        border: `1px solid ${color ? `${color}88` : LINE}`,
        boxShadow: `0 16px 40px rgba(0,0,0,0.6)${color ? `, 0 0 18px ${color}22` : ""}`,
        opacity: o,
        transform: `translateY(${(1 - Math.min(1, p)) * 22}px) scale(${0.94 + 0.06 * Math.min(1, p)})`,
        transformOrigin: "50% 100%",
        padding: "10px 14px",
        ...style,
      }}
    >
      {title ? <div className="mb-[6px] font-mono text-[14px] font-bold uppercase tracking-[0.1em]" style={{ color: color ?? MUTED }}>{title}</div> : null}
      {children}
    </div>
  );
}

/** A small mono pill, like Rick's HTTP / COMPRESS / AES-256 chips. */
export function Pill({ x, y, at, until, color, children, size = 14, solid }: { x: number; y: number; at: number; until?: number; color: string; children: ReactNode; size?: number; solid?: boolean }) {
  const { p, o, on } = usePresence(at, until);
  if (!on && o <= 0) return null;
  return (
    <div
      data-ui=""
      className="absolute whitespace-nowrap rounded-[7px] font-mono font-bold uppercase tracking-[0.06em]"
      style={{ left: x, top: y, fontSize: size, padding: "4px 9px", color: solid ? "#070A14" : color, background: solid ? color : "rgba(10,14,30,0.92)", border: `1.5px solid ${color}`, boxShadow: `0 0 12px ${color}44`, opacity: o, transform: `scale(${0.7 + 0.3 * Math.min(1, p)})`, transformOrigin: "0% 50%" }}
    >
      {children}
    </div>
  );
}

/** The photo standing upright on a plate: a glowing card, bottom-centered at (x, y). */
export function PhotoCard({ x, y, size = 92, opacity = 1, scramble = 0, lock = 0, color = "#FFFFFF" }: { x: number; y: number; size?: number; opacity?: number; scramble?: number; lock?: number; color?: string }) {
  const t = useClock();
  const bob = Math.sin(t * 2.2) * 3;
  return (
    <div className="absolute" style={{ left: x - size / 2, top: y - size + bob, width: size, height: size, opacity }}>
      <div className="absolute inset-0 overflow-hidden rounded-[10px]" style={{ border: `2px solid ${color}`, boxShadow: `0 0 22px ${color}aa, 0 0 4px ${color}`, background: "#111" }}>
        <Img src={CAT()} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 1 - scramble }} />
        {scramble > 0 ? <Noise size={size} opacity={scramble} seed={Math.floor(t * 12)} /> : null}
      </div>
      {lock > 0 ? <Lock x={size / 2} y={size / 2} s={0.6 + 0.4 * lock} opacity={lock} /> : null}
    </div>
  );
}

/** Encrypted bytes: a grid of gray cells that flicker. */
export function Noise({ size, opacity, seed }: { size: number; opacity: number; seed: number }) {
  const n = 12;
  const cell = size / n;
  const cells = [];
  for (let i = 0; i < n * n; i++) {
    const r = Math.abs(Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453) % 1;
    cells.push(<rect key={i} x={(i % n) * cell} y={Math.floor(i / n) * cell} width={cell} height={cell} fill={`hsl(230, 10%, ${18 + r * 62}%)`} />);
  }
  return (
    <svg className="absolute inset-0" width={size} height={size} style={{ opacity }} aria-hidden>
      {cells}
    </svg>
  );
}

/** A padlock, centered at (x, y). */
export function Lock({ x, y, s = 1, opacity = 1, color = "#FFD166" }: { x: number; y: number; s?: number; opacity?: number; color?: string }) {
  return (
    <svg className="absolute" width={44} height={52} viewBox="0 0 44 52" style={{ left: x - 22, top: y - 26, opacity, transform: `scale(${s})`, filter: `drop-shadow(0 0 8px ${color})` }} aria-hidden>
      <path d="M11 22 V15 a11 11 0 0 1 22 0 V22" fill="none" stroke={color} strokeWidth={5} />
      <rect x="4" y="21" width="36" height="28" rx="6" fill={color} />
      <circle cx="22" cy="33" r="4" fill="#070A14" />
      <rect x="20.5" y="34" width="3" height="8" rx="1.5" fill="#070A14" />
    </svg>
  );
}

/** An isometric cube, bottom-centered at (x, y), of side `s`. */
export function Cube({ x, y, s, color, label, opacity = 1, lit = 0 }: { x: number; y: number; s: number; color: string; label?: string; opacity?: number; lit?: number }) {
  const w = s * 0.7071;
  const h = s * 0.3536;
  const tall = s * 0.62;
  return (
    <svg className="absolute" width={w * 2 + 4} height={h * 2 + tall + 4} style={{ left: x - w - 2, top: y - tall - h * 2 - 2, opacity, overflow: "visible" }} aria-hidden>
      <g transform="translate(2,2)">
        <path d={`M0 ${h} L${w} ${h * 2} L${w} ${h * 2 + tall} L0 ${h + tall} Z`} fill={`color-mix(in srgb, ${color} ${40 + 20 * lit}%, #0A0E1E)`} stroke={color} strokeOpacity={0.7} strokeWidth={1} />
        <path d={`M${w * 2} ${h} L${w} ${h * 2} L${w} ${h * 2 + tall} L${w * 2} ${h + tall} Z`} fill={`color-mix(in srgb, ${color} ${25 + 20 * lit}%, #070A14)`} stroke={color} strokeOpacity={0.7} strokeWidth={1} />
        <path d={`M${w} 0 L${w * 2} ${h} L${w} ${h * 2} L0 ${h} Z`} fill={`color-mix(in srgb, ${color} ${60 + 30 * lit}%, #1A1F3A)`} stroke={color} strokeWidth={1.2} />
        {label ? (
          <text x={w * 1.5} y={h * 1.5 + tall * 0.55} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={Math.max(8, s * 0.22)} fill="#FFFFFF">
            {label}
          </text>
        ) : null}
      </g>
    </svg>
  );
}

/** A sticker-like label stuck on a thing, as Rick's "TO 203.0.113.7". */
export function Sticker({ x, y, at, color, children, rotate = -4 }: { x: number; y: number; at: number; color: string; children: ReactNode; rotate?: number }) {
  const t = useClock();
  const p = popAt(t, at);
  if (t < at) return null;
  return (
    <div data-ui="" className="absolute whitespace-nowrap rounded-[6px] font-mono text-[14px] font-bold" style={{ left: x, top: y, padding: "3px 8px", color: "#070A14", background: color, boxShadow: `0 0 14px ${color}88`, opacity: Math.min(1, p * 2), transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${lerp(1.6, 1, clamp01(p))})` }}>
      {children}
    </div>
  );
}

/** A full-width row of a panel: a muted key and its value. */
export function Row({ k, v, lit = 0, color, last }: { k: string; v: ReactNode; lit?: number; color?: string; last?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-[10px] rounded-[4px] font-mono text-[16px]" style={{ padding: "4px 6px", borderBottom: last ? undefined : `1px solid ${LINE}`, background: lit > 0 && color ? `color-mix(in srgb, ${color} ${Math.round(lit * 28)}%, transparent)` : undefined }}>
      <span style={{ color: MUTED }}>{k}</span>
      <span style={{ color: INK }}>{v}</span>
    </div>
  );
}

export type { PlateState };
