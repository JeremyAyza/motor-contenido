import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Logo } from "@motor/ui";
import { DUR, EASE, fade, popAt, unit, useClock } from "@motor/video";
import { BG, G, INK, MUTED, PANEL } from "./world.tsx";

/** The whole 540×960 canvas, from its top-left corner, for a scene's Visual. */
export function Layer({ children }: { children: ReactNode }) {
  return (
    <AbsoluteFill className="pointer-events-none" style={{ top: -42, bottom: "auto", height: 960 }}>
      {children}
    </AbsoluteFill>
  );
}

/** 0 → 1 from `at` over `dur`, eased. */
export function useOn(at: number, dur = 0.3): number {
  const t = useClock();
  return EASE.out(unit(t, at, dur));
}

/** Pop-in progress and opacity for something that enters at `at` and leaves at `until`. */
export function usePresence(at: number, until?: number): { p: number; o: number; on: boolean } {
  const t = useClock();
  const p = popAt(t, at);
  const out = until === undefined ? 0 : fade(t, until, DUR.quick);
  return { p, o: Math.min(1, p * 2) * (1 - out), on: t >= at && out < 1 };
}

export const glowText = (color = G, k = 1): CSSProperties => ({ color, textShadow: `0 0 ${10 * k}px ${color}, 0 0 ${26 * k}px ${color}66` });

/**
 * A mono title with phosphor glow, centered, like Rick's "KERNEL" or
 * "SERVERS". It types itself in from `at` (one letter every 30 ms) and
 * leaves at `until`.
 */
export function GlowTitle({ text, y, size = 56, at = 0, until, color = G, typed = true, className = "" }: { text: string; y: number; size?: number; at?: number; until?: number; color?: string; typed?: boolean; className?: string }) {
  const t = useClock();
  if (t < at) return null;
  const out = until === undefined ? 0 : fade(t, until, 0.25);
  if (out >= 1) return null;
  const n = typed ? Math.min(text.length, Math.floor((t - at) / 0.03) + 1) : text.length;
  return (
    <div className={`absolute left-[36px] right-[36px] text-center font-mono font-bold uppercase leading-[1.05] ${className}`} style={{ top: y, fontSize: size, opacity: 1 - out, ...glowText(color) }}>
      {text.slice(0, n)}
      <span style={{ opacity: 0 }}>{text.slice(n)}</span>
    </div>
  );
}

/** A small system label with a green border, like Rick's "TOOLS" or "SAME KERNEL". Centered on x, y. */
export function Chip({ x, y, at, until, children, color = G, solid = false, size = 13 }: { x: number; y: number; at: number; until?: number; children: ReactNode; color?: string; solid?: boolean; size?: number }) {
  const { p, o, on } = usePresence(at, until);
  if (!on && o <= 0) return null;
  return (
    <div
      data-ui=""
      className="absolute whitespace-nowrap rounded-[4px] px-[7px] py-[3px] font-mono font-bold uppercase leading-none tracking-[0.08em]"
      style={{
        left: x,
        top: y,
        fontSize: size,
        color: solid ? BG : color,
        background: solid ? color : "rgba(3,8,6,0.85)",
        border: `1.5px solid ${color}`,
        boxShadow: `0 0 10px ${color}55`,
        opacity: o,
        transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * Math.min(1, p)})`,
      }}
    >
      {children}
    </div>
  );
}

/** A dark tile with a green glowing border and an official logo inside, with its name under it. Centered on x, y. */
export function LogoTile({ slug, x, y, at, until, size = 64, name, chip }: { slug: string; x: number; y: number; at: number; until?: number; size?: number; name?: string; chip?: boolean | string }) {
  const { p, o, on } = usePresence(at, until);
  if (!on && o <= 0) return null;
  return (
    <div className="absolute flex flex-col items-center" style={{ left: x, top: y, opacity: o, transform: `translate(-50%, -50%) translateY(${(1 - Math.min(1, p)) * 16}px) scale(${0.75 + 0.25 * Math.min(1, p)})` }}>
      <div className="flex items-center justify-center rounded-[12px]" style={{ width: size, height: size, background: "rgba(4,16,10,0.95)", border: `1.5px solid ${G}`, boxShadow: `0 0 14px ${G}66, inset 0 0 12px ${G}22` }}>
        <Logo slug={slug} size={size * 0.6} chip={chip} ancla={false} />
      </div>
      {name ? (
        <span data-ui="" className="mt-[5px] font-mono text-[12px] font-bold uppercase tracking-[0.08em]" style={{ color: G }}>
          {name}
        </span>
      ) : null}
    </div>
  );
}

export type TermLine = { at: number; cmd?: string; out?: string; color?: string; strike?: number; prompt?: string };

/**
 * A dark terminal like Rick's "bash · linus@ubuntu": each line types its
 * command from `at` (a letter every 35 ms) and its output appears after.
 * Example screens carry the label from rule 3 in the title bar.
 */
export function Term({ x, y, w, h, title = "bash · linus@ubuntu", prompt = "linus@ubuntu:~$", lines, at, until, note = "EJEMPLO ILUSTRATIVO", size = 14 }: { x: number; y: number; w: number; h: number; title?: string; prompt?: string; lines: TermLine[]; at: number; until?: number; note?: string | null; size?: number }) {
  const t = useClock();
  const { p, o, on } = usePresence(at, until);
  if (!on && o <= 0) return null;
  const last = [...lines].reverse().find((l) => l.cmd && t >= l.at);
  const typing = last && t - last.at < (last.cmd?.length ?? 0) * 0.035 + 0.1;
  return (
    <div
      data-ui=""
      className="absolute overflow-hidden rounded-[10px]"
      style={{ left: x, top: y, width: w, height: h, background: PANEL, border: `1.5px solid ${G}`, boxShadow: `0 0 18px ${G}44, 0 16px 40px rgba(0,0,0,0.7)`, opacity: o, transform: `translateY(${(1 - Math.min(1, p)) * 18}px)` }}
    >
      <div className="flex items-center justify-between px-[10px] py-[5px]" style={{ borderBottom: `1px solid ${G}55` }}>
        <span className="font-mono text-[12px] font-bold" style={{ color: G }}>{title}</span>
        {note ? <span className="font-mono text-[12px] font-bold tracking-[0.06em]" style={{ color: MUTED }}>{note}</span> : null}
      </div>
      <div className="px-[10px] py-[7px] font-mono leading-[1.45]" style={{ fontSize: size, color: INK }}>
        {lines.map((l, i) => {
          if (t < l.at) return null;
          if (l.cmd !== undefined) {
            const n = Math.min(l.cmd.length, Math.floor((t - l.at) / 0.035));
            return (
              <div key={i} className="whitespace-pre" style={{ textDecoration: l.strike !== undefined && t >= l.strike ? "line-through" : undefined }}>
                <span style={{ color: G }}>{l.prompt ?? prompt}</span> {l.cmd.slice(0, n)}
                {l === last && Math.floor(t * 2.5) % 2 === 0 ? <span style={{ background: G }}>&nbsp;</span> : null}
              </div>
            );
          }
          const cmdBefore = [...lines.slice(0, i)].reverse().find((q) => q.cmd !== undefined);
          const ready = cmdBefore ? cmdBefore.at + (cmdBefore.cmd?.length ?? 0) * 0.035 + 0.12 : l.at;
          if (t < Math.max(ready, l.at)) return null;
          return (
            <div key={i} className="whitespace-pre" style={{ color: l.color ?? MUTED, textDecoration: l.strike !== undefined && t >= l.strike ? "line-through" : undefined, opacity: l.strike !== undefined && t >= l.strike ? 0.5 : 1 }}>
              {l.out}
            </div>
          );
        })}
        {!typing && !last ? <span style={{ color: G }}>{prompt} </span> : null}
      </div>
    </div>
  );
}

/** The retro PC of the piece (img/pc-retro.png, made with agy for this Reel), on black so it blends with the room. */
export const PC = () => staticFile("piece/img/pc-retro.png");
/** Linus Torvalds at LinuxCon Europe 2014, by Krd (CC BY-SA 4.0, Wikimedia Commons): assets/catalog.json → linus-torvalds. */
export const LINUS = () => staticFile("piece/img/linus.jpg");

/** The PC as a picture of `w` px wide, its top-left corner at x, y; `screen` is drawn inside its monitor. */
export function RetroPc({ x, y, w, opacity = 1, screen }: { x: number; y: number; w: number; opacity?: number; screen?: ReactNode }) {
  if (opacity <= 0) return null;
  return (
    <div className="absolute" style={{ left: x, top: y, width: w, height: w, opacity }}>
      <Img src={PC()} style={{ width: w, height: w, mixBlendMode: "screen" }} />
      {screen ? (
        <div className="absolute overflow-hidden" style={{ left: w * 0.355, top: w * 0.215, width: w * 0.25, height: w * 0.31, transform: "skewY(4deg)" }}>
          {screen}
        </div>
      ) : null}
    </div>
  );
}
