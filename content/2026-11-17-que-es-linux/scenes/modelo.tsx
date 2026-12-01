import type { ReactNode } from "react";
import { EASE, popAt, unit, useClock, useCue } from "@motor/video";
import { GlowTitle, Layer } from "../parts.tsx";
import { Beam, CAM, Kernel, proj, WireLayer, type Cam } from "../wire.tsx";
import { BG, G } from "../world.tsx";

export const MODEL_CAM: Cam = { ...CAM, cx: 270, cy: 520, s: 66 };
export const MODEL_CENTER = proj(MODEL_CAM, [0, 1.1, 0]);

/** The seven pieces around the kernel: the word the voice says, its label, where it sits and its glyph. */
export const PIECES: Array<{ word: string; label: string; x: number; y: number; glyph: number }> = [
  { word: "hardware", label: "Hardware", x: 270, y: 668, glyph: 0 },
  { word: "distribución", label: "Distro", x: 270, y: 236, glyph: 1 },
  { word: "shell", label: "Shell", x: 440, y: 330, glyph: 2 },
  { word: "archivos", label: "Archivos", x: 440, y: 560, glyph: 3 },
  { word: "permisos", label: "Permisos", x: 100, y: 560, glyph: 4 },
  { word: "procesos", label: "Procesos", x: 100, y: 330, glyph: 5 },
  { word: "gestores", label: "Paquetes", x: 270, y: 236, glyph: 6 },
];

/** Line glyphs for the seven pieces: chip, stack, prompt, tree, lock, bars, box. */
export function PieceGlyph({ i }: { i: number }) {
  const s = { fill: "none", stroke: G, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (i) {
    case 0:
      return <><rect x="6" y="6" width="12" height="12" rx="1.5" {...s} /><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" {...s} /></>;
    case 1:
      return <><path d="M4 8 l8 -4 l8 4 l-8 4 z" {...s} /><path d="M4 12 l8 4 l8 -4 M4 16 l8 4 l8 -4" {...s} /></>;
    case 2:
      return <><rect x="3" y="4" width="18" height="16" rx="2" {...s} /><path d="M7 10 l3 2 l-3 2 M12 15 h5" {...s} /></>;
    case 3:
      return <><rect x="9" y="3" width="6" height="4" rx="1" {...s} /><rect x="3" y="17" width="6" height="4" rx="1" {...s} /><rect x="15" y="17" width="6" height="4" rx="1" {...s} /><path d="M12 7 v5 M6 17 v-5 h12 v5" {...s} /></>;
    case 4:
      return <><rect x="5" y="11" width="14" height="10" rx="2" {...s} /><path d="M8 11 V8 a4 4 0 0 1 8 0 v3" {...s} /></>;
    case 5:
      return <path d="M5 20 V13 M10 20 V8 M15 20 V11 M20 20 V4" {...s} />;
    default:
      return <><path d="M3 8 l9 -4 l9 4 v8 l-9 4 l-9 -4 z" {...s} /><path d="M3 8 l9 4 l9 -4 M12 12 v8" {...s} /></>;
  }
}

/** A piece of the model: a dark tile with its glyph and its label, centered on x, y. */
export function PieceTile({ x, y, p, glyph, label, dx = 0 }: { x: number; y: number; p: number; glyph: number; label: ReactNode; dx?: number }) {
  if (p <= 0) return null;
  return (
    <div className="absolute flex flex-col items-center" style={{ left: x + dx, top: y, opacity: Math.min(1, p * 2), transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * Math.min(1, p)})` }}>
      <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[12px]" style={{ background: "rgba(4,16,10,0.95)", border: `1.5px solid ${G}`, boxShadow: `0 0 14px ${G}66` }}>
        <svg width={32} height={32} viewBox="0 0 24 24" aria-hidden>
          <PieceGlyph i={glyph} />
        </svg>
      </div>
      <span data-ui="" className="mt-[4px] rounded-[3px] px-[5px] font-mono text-[13px] font-bold uppercase" style={{ color: BG, background: G }}>{label}</span>
    </div>
  );
}

/**
 * The mental model: the cube alone in the middle, and with each sentence one
 * piece comes in from its side and wires itself to it, while the HUD tabs
 * advance (world.tsx). At the end they all beat together.
 */
export function Modelo() {
  const t = useClock();
  const cues = PIECES.map((piece) => useCue(piece.word));
  const all = cues[6] + 0.8;
  const beat = t > all ? 0.3 + 0.3 * Math.sin((t - all) * 6) : 0;
  return (
    <Layer>
      <GlowTitle text="El modelo mental" y={112} size={40} at={0} />
      <WireLayer id="g-model">
        {PIECES.map((piece, i) => (
          <Beam key={i} a={MODEL_CENTER} b={[piece.x + (i === 1 ? -60 : i === 6 ? 60 : 0), piece.y]} p={EASE.out(unit(t, cues[i] + 0.15, 0.35))} glow="g-model" color={t > all ? "#8B85FF" : G} />
        ))}
        <Kernel cam={MODEL_CAM} t={t + 11} y={0} size={2.2} glow="g-model" pulse={beat + Math.max(0, ...cues.map((c) => 1 - Math.abs(t - c - 0.4) * 3))} />
      </WireLayer>
      {PIECES.map((piece, i) => (
        <PieceTile key={piece.label} x={piece.x} y={piece.y} dx={i === 1 ? -60 : i === 6 ? 60 : 0} p={popAt(t, cues[i] - 0.1)} glyph={piece.glyph} label={piece.label} />
      ))}
    </Layer>
  );
}
