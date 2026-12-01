import type { ReactNode } from "react";
import { interpolate } from "remotion";
import { cx } from "@motor/ui";
import { CLAMP, DUR, EASE, fade, popAt, useClock, useStage, wobble } from "@motor/video";

/**
 * Shared visual primitives for the dark technical laboratory world (#0F181B).
 * Reused across all 12 scenes so geometry, palette semantics and motion stay unified.
 */
export const LAB_COLORS = {
  bg: "#0F181B",
  spotlight: "#16262B",
  floor: "#152328",
  copper: "#D98245",
  copperTop: "#E89C62",
  copperSide: "#9B4E1E",
  lime: "#C3ED7B",
  limeDark: "#6A8F34",
  alert: "#E05A52",
  alertTop: "#EE7A73",
  alertSide: "#982E28",
  cyan: "#63C5DA",
  muted: "#8FA3A8",
} as const;

/** Continuous laboratory stage backdrop: subtle circuits, isometric floor and glowing right spotlight. */
export function LabWorld() {
  const { ms } = useStage();
  const t = ms / 1000;
  const breath = 1 + 0.025 * Math.sin(t * 1.4);
  const pulseY = (t * 48) % 680;

  return (
    <div className="relative h-full w-full overflow-hidden bg-bg">
      {/* Subtle architectural circuit traces on left and right margins */}
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-35" width={540} height={960} viewBox="0 0 540 960">
        <g stroke="#294047" strokeWidth={1.2} fill="none">
          <path d="M 18 110 L 18 320 L 34 336 L 34 760" />
          <path d="M 30 140 L 30 290 L 48 308 L 48 640" />
          <path d="M 522 120 L 522 360 L 506 376 L 506 760" />
          <path d="M 510 170 L 510 330 L 494 346 L 494 690" />
          <line x1={36} y1={780} x2={504} y2={780} stroke="#233940" />
        </g>
        {/* Subtle travelling data spark along the circuit rails */}
        <circle cx={34} cy={120 + pulseY} r={2.5} fill={LAB_COLORS.lime} opacity={0.55} />
        <circle cx={506} cy={780 - pulseY} r={2.5} fill={LAB_COLORS.cyan} opacity={0.45} />
        {/* Isometric dark laboratory floor trapezoid */}
        <polygon points="70,796 130,756 410,756 470,796" fill={LAB_COLORS.floor} stroke="#243A42" strokeWidth={1.2} />
      </svg>

      {/* Right oval spotlight zone where diagrams live */}
      <div
        aria-hidden
        className="absolute rounded-full"
        style={{
          left: 170,
          top: 235,
          width: 344,
          height: 495,
          background: "radial-gradient(ellipse at center, #192B30 0%, #132125 68%, transparent 100%)",
          transform: `scale(${breath})`,
          opacity: 0.92,
        }}
      />
    </div>
  );
}

/** Left-aligned uppercase headline inside the frame margin, optional kicker in data-ui. */
export function SceneHeader({
  kicker,
  title,
  instant = false,
}: {
  kicker: string;
  title: string;
  instant?: boolean;
}) {
  const t = useClock();
  const p = instant ? 1 : fade(t, 0, DUR.quick);
  const y = instant ? 0 : (1 - EASE.out(p)) * 10;
  return (
    <header
      className="absolute left-9 right-9 top-[108px] z-10 flex flex-col gap-1"
      style={{ opacity: p, transform: `translateY(${y}px)` }}
    >
      <span data-ui className="font-mono text-[13px] font-bold uppercase tracking-[0.12em]" style={{ color: LAB_COLORS.copper }}>
        {kicker}
      </span>
      <h2 className="font-display text-[42px] font-black uppercase leading-[0.98] tracking-tight text-ink">
        {title}
      </h2>
    </header>
  );
}

/** Positioned diagram container on the right spotlight (clears the bottom-left avatar). */
export function SpotStage({
  wide = false,
  children,
}: {
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className="absolute z-10"
      style={{
        left: wide ? 36 : 196,
        top: 224,
        width: wide ? 468 : 308,
        height: 556,
      }}
    >
      {children}
    </div>
  );
}

/** Dark laboratory UI card (marked data-ui so diagram chrome stays sharp at 13–18 px). */
export function LabBox({
  tone = "default",
  at,
  className,
  style,
  children,
}: {
  tone?: "default" | "accent" | "alert" | "cyan";
  at?: number;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}) {
  const t = useClock();
  const p = at === undefined ? 1 : popAt(t, at);
  if (at !== undefined && t < at) return null;
  const border =
    tone === "accent"
      ? "border-[#C3ED7B]/70"
      : tone === "alert"
        ? "border-[#E05A52]/80"
        : tone === "cyan"
          ? "border-[#63C5DA]/75"
          : "border-[#2D4750]";
  const bg =
    tone === "alert"
      ? "bg-[#231417]"
      : tone === "accent"
        ? "bg-[#15241D]"
        : "bg-[#112024]";

  return (
    <div
      data-ui
      className={cx("rounded-xl border-[1.5px] px-3 py-2 text-ink shadow-[0_8px_20px_rgba(0,0,0,0.35)]", border, bg, className)}
      style={{
        opacity: Math.min(1, p * 2),
        transform: `scale(${0.86 + 0.14 * p})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Isometric 2.5D memory block (DATA / FREED / SAFE) in SVG. */
export function DataCube({
  label = "DATA",
  tone = "copper",
  size = 96,
  at = 0,
  floatSeed,
  className,
}: {
  label?: string;
  tone?: "copper" | "alert" | "lime";
  size?: number;
  at?: number;
  floatSeed?: string;
  className?: string;
}) {
  const t = useClock();
  const p = at <= 0 ? 1 : popAt(t, at);
  if (t < at) return null;
  const w = floatSeed ? wobble(t, floatSeed, 2.5, 0.7) : { x: 0, y: 0, rotate: 0 };
  const palette =
    tone === "alert"
      ? { top: LAB_COLORS.alertTop, left: LAB_COLORS.alert, right: LAB_COLORS.alertSide, stroke: "#F7A6A1" }
      : tone === "lime"
        ? { top: "#D9F7A1", left: LAB_COLORS.lime, right: LAB_COLORS.limeDark, stroke: "#EFFCE0" }
        : { top: LAB_COLORS.copperTop, left: LAB_COLORS.copper, right: LAB_COLORS.copperSide, stroke: "#F5C29B" };

  return (
    <div
      data-ui
      className={cx("relative inline-flex items-center justify-center", className)}
      style={{
        width: size,
        height: size,
        opacity: Math.min(1, p * 2),
        transform: `translate(${w.x}px, ${w.y}px) scale(${0.7 + 0.3 * p})`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100">
        {/* Top isometric diamond */}
        <polygon points="50,10 90,28 50,46 10,28" fill={palette.top} stroke={palette.stroke} strokeWidth={1.2} />
        {/* Left face */}
        <polygon points="10,28 50,46 50,88 10,70" fill={palette.left} stroke={palette.stroke} strokeWidth={1.2} />
        {/* Right face */}
        <polygon points="90,28 50,46 50,88 90,70" fill={palette.right} stroke={palette.stroke} strokeWidth={1.2} />
      </svg>
      <span
        className="pointer-events-none absolute font-mono text-[14px] font-black uppercase tracking-wider"
        style={{ top: size * 0.56, color: tone === "lime" ? "#0F181B" : "#FFF8F0" }}
      >
        {label}
      </span>
    </div>
  );
}

/** Progress meter interpolation helper for dashed progress bars or rings. */
export function useRotate(degPerSec = 24): number {
  const t = useClock();
  return interpolate(t, [0, 10], [0, degPerSec * 10], { ...CLAMP, extrapolateRight: "extend" });
}
