import type { ReactNode } from "react";
import { cx } from "@motor/ui";
import { DUR, clamp01, fade, popAt, useClock } from "@motor/video";

/** Classic crisp macOS pointer SVG with optional click ripple. */
export function CursorArrow({ x, y, clickAt, scale = 1 }: { x: number; y: number; clickAt?: number; scale?: number }) {
  const t = useClock();
  const press = clickAt !== undefined && t >= clickAt && t < clickAt + 0.22;
  const ripple = clickAt !== undefined ? clamp01((t - clickAt) / 0.35) : 0;
  const pressScale = press ? 0.84 : 1;
  return (
    <div className="pointer-events-none absolute z-30" style={{ left: x, top: y, transform: `translate(-2px, -2px) scale(${scale * pressScale})` }}>
      {clickAt !== undefined && ripple > 0 && ripple < 1 ? (
        <span
          className="absolute -left-3 -top-3 size-8 rounded-full border-[3px] border-accent"
          style={{ opacity: 1 - ripple, transform: `scale(${0.4 + ripple * 1.4})` }}
        />
      ) : null}
      <svg width="32" height="36" viewBox="0 0 28 32" fill="none" className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.28)]">
        <path
          d="M3 2L3 24.5L9.2 18.8L13.6 28.2L17.4 26.4L13 17L21.5 16.5L3 2Z"
          fill="#FFFFFF"
          stroke="#141413"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** Clean studio browser chrome (all internal labels marked data-ui). */
export function BrowserWindow({
  url,
  badge,
  children,
  className,
}: {
  url: string;
  badge?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-ui className={cx("overflow-hidden rounded-2xl border border-ink/12 bg-surface shadow-[0_18px_40px_rgba(20,20,19,0.12)]", className)}>
      <div className="flex items-center gap-2 border-b border-ink/10 bg-[#F7F7F4] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <i className="block size-2.5 rounded-full bg-[#FF5F56]" />
          <i className="block size-2.5 rounded-full bg-[#FFBD2E]" />
          <i className="block size-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <div className="mx-2 flex min-w-0 flex-1 items-center justify-between rounded-md bg-white px-2.5 py-1 ring-1 ring-ink/10">
          <span className="truncate font-mono text-[13px] font-medium text-ink/80">{url}</span>
          {badge ? (
            <span className="ml-2 shrink-0 rounded bg-accent/12 px-1.5 py-0.5 font-mono text-[12px] font-semibold text-accent">{badge}</span>
          ) : null}
        </div>
      </div>
      <div className="relative overflow-hidden">{children}</div>
    </div>
  );
}

/** Dark CLI command pill with animated blue selection sweep like the reference. */
export function CommandPill({
  command,
  at = 0,
  selectAt,
  copiedAt,
  label,
  className,
}: {
  command: string;
  at?: number;
  selectAt?: number;
  copiedAt?: number;
  label?: string;
  className?: string;
}) {
  const t = useClock();
  const p = at === 0 ? 1 : popAt(t, at);
  if (t < at) return null;
  const sel = selectAt === undefined ? 0 : clamp01((t - selectAt) / 0.45);
  const copied = copiedAt !== undefined && t >= copiedAt;
  return (
    <div
      data-ui
      className={cx("relative overflow-hidden rounded-2xl bg-[#141413] px-5 py-4 shadow-[0_14px_30px_rgba(20,20,19,0.22)] ring-1 ring-white/10", className)}
      style={{ opacity: at === 0 ? 1 : Math.min(1, p * 2), transform: `scale(${0.94 + 0.06 * Math.min(1, p)})` }}
    >
      {label ? (
        <div className="mb-1.5 flex items-center justify-between">
          <span className="font-mono text-[12px] font-bold uppercase tracking-wider text-white/75">{label}</span>
          {copied ? (
            <span className="rounded bg-[#16A34A] px-2 py-0.5 font-mono text-[12px] font-bold text-white">COPIED</span>
          ) : null}
        </div>
      ) : null}
      <div className="relative flex items-center justify-between gap-2">
        <div className="relative min-w-0 flex-1 overflow-hidden rounded">
          {sel > 0 ? (
            <div
              className="absolute inset-y-0 left-0 rounded bg-[#1D4ED8]/85"
              style={{ width: `${sel * 100}%` }}
            />
          ) : null}
          <p className="relative break-words font-mono text-[17px] font-semibold leading-snug text-[#F2F2EE]">{command}</p>
        </div>
        {!label && copied ? (
          <span className="shrink-0 rounded bg-[#16A34A] px-2.5 py-1 font-mono text-[12px] font-bold text-white">COPIED</span>
        ) : null}
      </div>
    </div>
  );
}

/** Glowing ordinal badge ("1º", "2º", "3º") + crisp display title (<= 3 words). */
export function OrdinalHeader({
  ordinal,
  title,
  at = 0,
  until,
}: {
  ordinal: string;
  title: string;
  at?: number;
  until?: number;
}) {
  const t = useClock();
  const p = popAt(t, at);
  const out = until === undefined ? 0 : fade(t, until, DUR.instant);
  if (t < at || out >= 1) return null;
  return (
    <div
      className="flex flex-col items-center text-center"
      style={{ opacity: Math.min(1, p * 2) * (1 - out), transform: `translateY(${(1 - Math.min(1, p)) * 18}px) scale(${0.86 + 0.14 * Math.min(1, p)})` }}
    >
      <span
        className="font-display text-[68px] font-black italic leading-none text-accent"
        style={{ textShadow: "0 8px 26px rgba(184, 64, 14, 0.28)" }}
      >
        {ordinal}
      </span>
      <h2 className="mt-1 font-display text-[44px] font-black uppercase leading-[1.02] tracking-tight text-ink">{title}</h2>
    </div>
  );
}
