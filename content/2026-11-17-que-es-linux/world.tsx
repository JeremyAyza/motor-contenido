import { EASE, unit, useStage, useStageCue } from "@motor/video";

/*
 * The world of "Qué es Linux", a replica of @rick.theengineer's Reel: a black
 * room lit in phosphor green, with a grid floor in perspective that drifts
 * toward the viewer and a green haze on the horizon. From the kernel on, a HUD
 * of seven tabs (one per concept) sits under the frame's tab and lights the
 * concept of the moment, like Rick's chapter row. The objects of each scene
 * live in its Visual; the room and the HUD last the whole video.
 */

export const BG = "#030806";
export const G = "#3CFF8A";
export const G2 = "#1F9E57";
export const GD = "#0E3F25";
export const PANEL = "rgba(4,16,10,0.94)";
export const INK = "#E9FFF1";
export const MUTED = "#7FBF98";
export const ACCENT = "#8B85FF";
export const RED = "#FF4D5E";

/** The seven concepts, in the order the HUD lists them. */
export const TABS = ["KERNEL", "DISTRO", "ARCHIVOS", "SHELL", "PERMISOS", "PROCESOS", "PAQUETES"] as const;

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

const ACTIVE: Record<string, number> = { kernel: 0, distros: 1, archivos: 2, terminal: 3, permisos: 4, procesos: 5, paquetes: 6 };
const TITLE: Record<string, string> = {
  kernel: "01 · KERNEL",
  distros: "02 · DISTRO",
  archivos: "03 · ARCHIVOS",
  terminal: "04 · SHELL",
  permisos: "05 · PERMISOS",
  procesos: "06 · PROCESOS",
  paquetes: "07 · PAQUETES",
  servidores: "08 · SERVIDORES",
  modelo: "09 · EL MODELO",
  cierre: "10 · LO ESENCIAL",
};

/** The floor: a green grid in perspective that drifts slowly toward the viewer, fading into a haze at the horizon. */
function Floor({ t }: { t: number }) {
  const horizon = 330;
  const lines = [];
  for (let i = -14; i <= 14; i++) {
    const x0 = 270 + i * 20;
    const x1 = 270 + i * 140;
    lines.push(<line key={`v${i}`} x1={x0} y1={horizon} x2={x1} y2={960} stroke={G} strokeOpacity={0.3} strokeWidth={1} />);
  }
  const shift = (t * 0.08) % 1;
  for (let k = 0; k < 16; k++) {
    const d = (k + shift) / 16;
    const y = horizon + (960 - horizon) * d * d;
    lines.push(<line key={`h${k}`} x1={0} y1={y} x2={540} y2={y} stroke={G} strokeOpacity={0.08 + 0.3 * d} strokeWidth={1} />);
  }
  return (
    <svg className="absolute left-0 top-0" width={540} height={960} aria-hidden>
      <defs>
        <linearGradient id="floor-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={BG} stopOpacity="1" />
          <stop offset="0.28" stopColor={BG} stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines}
      <rect x={0} y={horizon} width={540} height={260} fill="url(#floor-fade)" />
    </svg>
  );
}

/** Rick's chapter row with our seven concepts: the active tab lit, the rest dim, and the chapter's number on the right. */
function Hud({ lit, all, title, opacity }: { lit: number; all: number; title: string; opacity: number }) {
  return (
    <div data-screen="" data-ui="" className="absolute" style={{ left: 36, top: 50, width: 468, opacity }}>
      <div className="flex justify-between">
        {TABS.map((tab, i) => {
          const on = i === lit ? 1 : all > i ? 0.55 : 0;
          return (
            <span
              key={tab}
              className="rounded-[4px] px-[3px] py-[2px] text-center font-mono text-[12px] font-bold leading-none"
              style={{
                width: 63,
                color: on === 1 ? BG : on > 0 ? G : MUTED,
                background: on === 1 ? G : "transparent",
                border: `1px solid ${on > 0 ? G : "rgba(60,255,138,0.18)"}`,
                boxShadow: on === 1 ? `0 0 12px ${G}88` : "none",
                opacity: on > 0 ? 1 : 0.7,
              }}
            >
              {tab}
            </span>
          );
        })}
      </div>
      <div className="mt-[6px] text-right font-mono text-[12px] font-bold tracking-[0.12em]" style={{ color: G }}>{title}</div>
    </div>
  );
}

export function World() {
  const { ms, sceneId } = useStage();
  const t = ms / 1000;
  const id = sceneId || "gancho";
  const hudStart = useSceneStart("kernel");
  const hudOn = EASE.out(unit(t, hudStart + 0.3, 0.4));
  // In the mental model the tabs light one by one with the voice; in the close, all of them.
  const model = [
    useStageCue("modelo", "kernel"),
    useStageCue("modelo", "distribución"),
    useStageCue("modelo", "shell"),
    useStageCue("modelo", "archivos"),
    useStageCue("modelo", "permisos"),
    useStageCue("modelo", "procesos"),
    useStageCue("modelo", "gestores"),
  ];
  let lit = ACTIVE[id] ?? -1;
  let all = lit;
  if (id === "modelo") {
    lit = model.filter((cue) => t >= cue).length - 1;
    all = lit;
  } else if (id === "cierre") {
    lit = -1;
    all = 7;
  } else if (id === "servidores") {
    all = 7;
  }
  const glow = 0.19 + 0.03 * Math.sin(t * 1.3);
  return (
    <div className="absolute left-0 top-0 overflow-hidden" style={{ width: 540, height: 960, background: BG }}>
      <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 36%, rgba(60,255,138,${glow}) 0%, rgba(3,8,6,0) 58%)` }} />
      <Floor t={t} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)" }} />
      {hudOn > 0 && TITLE[id] ? <Hud lit={lit} all={all} title={TITLE[id]} opacity={hudOn} /> : null}
    </div>
  );
}
