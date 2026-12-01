import { EASE, lerp, unit, useStage } from "@motor/video";
import { layer } from "./iso.tsx";

/*
 * The world of "El modelo OSI, con una foto", a replica of @rick.theengineer's
 * Reel: a deep navy night with a grid floor in perspective and a soft glow,
 * and a HUD on top that goes from Camila, in Seoul, to New York, with the
 * title of the moment in the color of its layer. The stack itself lives in the
 * scenes (iso.tsx), always at the same place, so the cuts between layers read
 * as one stack the photo goes down.
 */

export const BG = "#070A14";
export const SURFACE = "#0F1426";
export const PANEL = "rgba(12,16,32,0.94)";
export const LINE = "rgba(150,170,255,0.16)";
export const INK = "#F2F4FA";
export const MUTED = "#8890A8";
export const DIM = "#4A5270";
export const ACCENT = "#8B85FF";
export const RED = "#FF4D5E";
export const GREEN = "#3EE08F";

/** Where a scene starts, in seconds of the whole video. */
export function useSceneStart(id: string): number {
  const { scenes } = useStage();
  let offset = 0;
  for (const scene of scenes) {
    if (scene.id === id) return offset / 1000;
    offset += scene.durationMs;
  }
  throw new Error(`No scene "${id}"`);
}

/** The HUD title of each scene and its color: the layer's while the photo goes down. */
const HUD: Record<string, { title: string; color: string }> = {
  aplicacion: { title: "Capa 7 · Aplicación", color: layer(7).color },
  presentacion: { title: "Capa 6 · Presentación", color: layer(6).color },
  sesion: { title: "Capa 5 · Sesión", color: layer(5).color },
  transporte: { title: "Capa 4 · Transporte", color: layer(4).color },
  red: { title: "Capa 3 · Red", color: layer(3).color },
  enlace: { title: "Capa 2 · Enlace de datos", color: layer(2).color },
  fisica: { title: "Capa 1 · Física", color: layer(1).color },
  ruta: { title: "Salto a salto", color: layer(3).color },
  encapsulamiento: { title: "Encapsulamiento", color: ACCENT },
  reversa: { title: "Nueva York · al revés", color: layer(7).color },
  diagnostico: { title: "Si nunca llega", color: RED },
  tcpip: { title: "OSI · TCP/IP", color: ACCENT },
  cierre: { title: "7 capas · 1 segundo", color: ACCENT },
};

/** The floor: a grid in perspective that drifts slowly toward the viewer. */
function Floor({ t }: { t: number }) {
  const horizon = 380;
  const lines = [];
  for (let i = -12; i <= 12; i++) {
    const x0 = 270 + i * 22;
    const x1 = 270 + i * 150;
    lines.push(<line key={`v${i}`} x1={x0} y1={horizon} x2={x1} y2={960} stroke="#3B4C9A" strokeOpacity={0.22} strokeWidth={1} />);
  }
  const shift = (t * 0.06) % 1;
  for (let k = 0; k < 14; k++) {
    const d = (k + shift) / 14;
    const y = horizon + (960 - horizon) * d * d;
    lines.push(<line key={`h${k}`} x1={0} y1={y} x2={540} y2={y} stroke="#3B4C9A" strokeOpacity={0.08 + 0.2 * d} strokeWidth={1} />);
  }
  return (
    <svg className="absolute left-0 top-0" width={540} height={960} aria-hidden>
      <defs>
        <linearGradient id="floor-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={BG} stopOpacity="1" />
          <stop offset="0.3" stopColor={BG} stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines}
      <rect x={0} y={horizon} width={540} height={300} fill="url(#floor-fade)" />
    </svg>
  );
}

/** Rick's HUD, with our names: CAMILA · SEÚL on the left, NUEVA YORK on the right, the trip between them and the title of the moment. */
function Hud({ title, color, progress, opacity }: { title: string; color: string; progress: number; opacity: number }) {
  return (
    <div data-screen="" data-ui="" className="absolute" style={{ left: 36, top: 52, width: 468, height: 34, opacity }}>
      <div className="absolute inset-0 rounded-[8px]" style={{ background: "rgba(10,14,30,0.75)", border: `1px solid ${LINE}` }} />
      <span className="absolute font-mono text-[12px] font-bold tracking-[0.06em]" style={{ left: 10, top: 4, color: INK }}>SEÚL</span>
      <span className="absolute font-mono text-[12px] font-bold tracking-[0.06em]" style={{ right: 10, top: 4, color: INK }}>NUEVA YORK</span>
      <span className="absolute left-0 right-0 text-center font-mono text-[12px] font-bold uppercase tracking-[0.12em]" style={{ top: 3, color }}>{title}</span>
      <div className="absolute" style={{ left: 10, right: 10, top: 23, height: 2, background: "rgba(255,255,255,0.12)" }} />
      <div className="absolute" style={{ left: 10, top: 23, width: 448 * progress, height: 2, background: color, boxShadow: `0 0 8px ${color}` }} />
      <div className="absolute rounded-full" style={{ left: 10 + 448 * progress - 4, top: 20, width: 8, height: 8, background: INK, boxShadow: `0 0 10px ${color}` }} />
    </div>
  );
}

export function World() {
  const { ms, sceneId, sceneIndex, scenes } = useStage();
  const t = ms / 1000;
  const id = sceneId || "gancho";
  const total = scenes.reduce((a, s) => a + s.durationMs, 0) / 1000;
  const hudStart = useSceneStart("aplicacion");
  const hudOn = EASE.out(unit(t, hudStart, 0.4));
  const hud = HUD[id] ?? HUD.aplicacion;
  const prev = sceneIndex > 0 ? HUD[scenes[sceneIndex - 1].id] : undefined;
  const swap = EASE.inOut(unit(t, useSceneStart(id), 0.35));
  const color = prev && swap < 1 ? `color-mix(in srgb, ${hud.color} ${Math.round(swap * 100)}%, ${prev.color})` : hud.color;
  const progress = lerp(0, 1, unit(t, hudStart, Math.max(1, total - hudStart - 2)));
  const glow = hud.color;
  return (
    <div className="absolute left-0 top-0 overflow-hidden" style={{ width: 540, height: 960, background: BG }}>
      <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 55% 38%, color-mix(in srgb, ${glow} 14%, transparent) 0%, rgba(7,10,20,0) 60%)` }} />
      <Floor t={t} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      {hudOn > 0 ? <Hud title={hud.title} color={color} progress={progress} opacity={hudOn} /> : null}
    </div>
  );
}
