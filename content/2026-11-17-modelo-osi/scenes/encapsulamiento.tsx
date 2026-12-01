import { EASE, lerp, popAt, unit, useClock, useCue } from "@motor/video";
import { layer } from "../iso.tsx";
import { Layer, Lock, Noise, Pill } from "../parts.tsx";
import { INK, MUTED } from "../world.tsx";

/** A translucent isometric box, bottom-centered at (x, y), of side s: the faces tinted, the edges lit. */
function WireBox({ x, y, s, color, p }: { x: number; y: number; s: number; color: string; p: number }) {
  if (p <= 0) return null;
  const k = lerp(1.25, 1, Math.min(1, p));
  const w = s * 0.7071 * k;
  const h = s * 0.3536 * k;
  const tall = s * 0.8 * k;
  const top = y - tall - h * 2;
  const P = (px: number, py: number) => `${(x + px).toFixed(1)} ${(top + py).toFixed(1)}`;
  return (
    <svg className="absolute left-0 top-0" width={540} height={960} style={{ opacity: Math.min(1, p * 2) }} aria-hidden>
      <path d={`M ${P(-w, h)} L ${P(0, h * 2)} L ${P(0, h * 2 + tall)} L ${P(-w, h + tall)} Z`} fill={color} fillOpacity={0.1} stroke={color} strokeWidth={1.5} />
      <path d={`M ${P(w, h)} L ${P(0, h * 2)} L ${P(0, h * 2 + tall)} L ${P(w, h + tall)} Z`} fill={color} fillOpacity={0.06} stroke={color} strokeWidth={1.5} />
      <path d={`M ${P(0, 0)} L ${P(w, h)} L ${P(0, h * 2)} L ${P(-w, h)} Z`} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={2} style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
      <path d={`M ${P(-w, h)} L ${P(-w, h + tall)} L ${P(0, h * 2 + tall)} L ${P(w, h + tall)} L ${P(w, h)}`} fill="none" stroke={color} strokeWidth={2.2} style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
    </svg>
  );
}

const BOXES = [
  { word: "TCP", s: 104, color: layer(4).color },
  { word: "IP", s: 146, color: layer(3).color },
  { word: "MAC", s: 188, color: layer(2).color },
];

/** Encapsulation: the photo block goes into a TCP box, that one into an IP box, that one into a MAC box. */
export function Encapsulamiento() {
  const t = useClock();
  const cues = { TCP: useCue("TCP"), IP: useCue("IP"), MAC: useCue("MAC") };
  const enc = useCue("encapsulamiento");
  const x = 384;
  const y = 640;
  const title = popAt(t, enc - 0.1);
  const core = popAt(t, 0.1);
  return (
    <Layer>
      <div className="absolute flex items-center justify-center overflow-hidden rounded-[8px]" style={{ left: x - 30, top: y - 112, width: 60, height: 60, border: `2px solid ${INK}`, boxShadow: `0 0 16px ${INK}88`, opacity: Math.min(1, core * 2) }}>
        <Noise size={60} opacity={1} seed={Math.floor(t * 10)} />
        <Lock x={30} y={30} s={0.55} />
      </div>
      {BOXES.map((b) => (
        <WireBox key={b.word} x={x} y={y - 82 + b.s * 0.75} s={b.s} color={b.color} p={popAt(t, cues[b.word as keyof typeof cues] - 0.05)} />
      ))}
      {BOXES.map((b, i) => (
        <Pill key={b.word} x={x - 20 - i * 4} y={y - 82 - b.s * 0.75 - 30} at={cues[b.word as keyof typeof cues]} color={b.color} solid size={13}>{b.word}</Pill>
      ))}
      <div data-ui="" className="absolute font-mono text-[13px] font-bold tracking-[0.1em]" style={{ left: 272, top: 716, color: MUTED, opacity: EASE.out(unit(t, 0.1, 0.3)) }}>ETIQUETAS DEL VIAJE</div>
      {BOXES.map((b, i) => (
        <Pill key={`row-${b.word}`} x={272 + i * 76} y={742} at={0.2 + i * 0.12} color={b.color} size={15}>{b.word}</Pill>
      ))}
      {t >= enc - 0.1 ? (
        <div className="absolute left-0 right-0 text-center font-display font-black tracking-tight" style={{ top: 118, fontSize: 44, color: INK, opacity: Math.min(1, title * 2), transform: `scale(${0.75 + 0.25 * Math.min(1, title)})` }}>
          ENCAPSULAMIENTO
        </div>
      ) : null}
      <div className="absolute left-0 right-0 text-center font-display text-[26px] font-bold" style={{ top: 180, color: layer(4).color, opacity: EASE.out(unit(t, cues.MAC + 0.6, 0.3)) * (1 - EASE.out(unit(t, enc - 0.3, 0.2))) }}>
        Un paquete dentro de otro
      </div>
    </Layer>
  );
}
