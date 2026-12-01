import type { ReactNode } from "react";
import { EASE, useClock, useStage } from "@motor/video";

/**
 * Shared visual primitives for the dark-cyan SaaS world and scene cards.
 */

/** Persistent dark-teal radial atmosphere + subtle moving grid inside stage. */
export function ControlWorld() {
  const { ms, sceneIndex } = useStage();
  const t = ms / 1000;
  const pulse = 0.14 + Math.sin(t * 1.4) * 0.03;
  const driftY = (t * 8) % 36;
  const ringScale = 0.96 + Math.sin(t * 0.9 + sceneIndex) * 0.04;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#090C0C]">
      {/* Subtle radial cyan glow matching the reference atmosphere */}
      <div
        className="pointer-events-none absolute left-1/2 top-[44%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(38,224,206,${pulse}) 0%, rgba(14,43,42,0.16) 46%, rgba(9,12,12,0) 74%)`,
          transform: `scale(${ringScale})`,
        }}
      />
      {/* Faint animated coordinate grid that keeps background alive */}
      <div
        className="pointer-events-none absolute inset-[-40px] opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #26E0CE 1px, transparent 1px), linear-gradient(to bottom, #26E0CE 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          transform: `translateY(${driftY}px)`,
        }}
      />
      {/* Subtle ambient telemetry rings */}
      <svg viewBox="0 0 620 1080" className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]">
        <circle cx="310" cy="480" r="190" fill="none" stroke="#26E0CE" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="310" cy="480" r="275" fill="none" stroke="#26E0CE" strokeWidth="0.8" strokeDasharray="3 12" />
      </svg>
    </div>
  );
}

/** Uppercase scene title matching the reference's bold centered header with cyan highlight. */
export function SceneHeader({
  prefix,
  highlight,
  suffix,
  size = 44,
  at = 0,
}: {
  prefix?: string;
  highlight?: string;
  suffix?: string;
  size?: number;
  at?: number;
}) {
  const t = useClock();
  const p = at <= 0 ? 1 : Math.max(0, Math.min(1, (t - at) / 0.22));
  const ease = EASE.out(p);

  return (
    <h2
      className="text-center font-display font-black uppercase leading-[1.03] tracking-tight text-ink"
      style={{
        fontSize: size,
        opacity: ease,
        transform: `translateY(${(1 - ease) * 14}px)`,
      }}
    >
      {prefix ? <span>{prefix} </span> : null}
      {highlight ? (
        <span className="text-accent" style={{ textShadow: "0 0 22px rgba(38,224,206,0.38)" }}>
          {highlight}
        </span>
      ) : null}
      {suffix ? <span> {suffix}</span> : null}
    </h2>
  );
}

/** Dark SaaS card surface with subtle border and optional active cyan glow. */
export function DarkCard({
  active = false,
  dashed = false,
  children,
  className = "",
}: {
  active?: boolean;
  dashed?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-ui
      className={`rounded-2xl bg-[#131A1C] ${className}`}
      style={{
        border: dashed ? "1.5px dashed #35474B" : active ? "1.5px solid #26E0CE" : "1.5px solid #232E32",
        boxShadow: active ? "0 0 26px rgba(38,224,206,0.16), 0 12px 30px rgba(0,0,0,0.45)" : "0 12px 28px rgba(0,0,0,0.38)",
      }}
    >
      {children}
    </div>
  );
}

/** Animated pointer cursor rendered in crisp white SVG with dark outline. */
export function PointerCursor({ x, y, clicking = false }: { x: number; y: number; clicking?: boolean }) {
  const scale = clicking ? 0.84 : 1;
  return (
    <div
      className="pointer-events-none absolute z-30"
      style={{
        left: x,
        top: y,
        transform: `translate(-4px, -2px) scale(${scale})`,
      }}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 3L19 12L12 13.5L9 20L5 3Z"
          fill="#FFFFFF"
          stroke="#090C0C"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** Smooth vertical entrance wrapper inside a scene Visual that stays strictly inside horizontal margins. */
export function WhipSlide({ children, dur = 0.2 }: { children: ReactNode; from?: "left" | "right" | "up"; dur?: number }) {
  const t = useClock();
  const p = EASE.out(Math.max(0, Math.min(1, t / dur)));
  const q = 1 - p;

  return (
    <div style={{ transform: `translateY(${20 * q}px) scale(${0.96 + 0.04 * p})`, opacity: Math.min(1, p * 2.4) }}>
      {children}
    </div>
  );
}
