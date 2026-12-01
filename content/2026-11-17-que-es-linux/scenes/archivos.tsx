import { EASE, fade, popAt, unit, useClock, useCue } from "@motor/video";
import { Chip, glowText, Layer, useOn } from "../parts.tsx";
import { CAM, WireBox, WireLayer, type Cam } from "../wire.tsx";
import { BG, G, INK, MUTED, PANEL } from "../world.tsx";

const DRIVES = ["C:\\", "D:\\", "E:\\"];
/** The folders under the root, in two rows; the first four are the ones the voice names. */
const DIRS: Array<[string, number, number]> = [
  ["home", 92, 380],
  ["etc", 207, 380],
  ["var", 322, 380],
  ["bin", 437, 380],
  ["usr", 150, 462],
  ["dev", 270, 462],
  ["boot", 390, 462],
];
const ROWS: Array<[string, string]> = [
  ["/home", "tus archivos"],
  ["/etc", "configuración"],
  ["/var", "registros y datos"],
  ["/bin", "comandos esenciales"],
];
const ROOT: [number, number] = [270, 262];

/** A folder plate: a flat wire slab with its name, centered on x, y. */
function Plate({ name, x, y, p, lit }: { name: string; x: number; y: number; p: number; lit: number }) {
  if (p <= 0) return null;
  return (
    <div
      data-ui=""
      className="absolute flex items-center justify-center rounded-[6px] font-mono text-[15px] font-bold"
      style={{
        left: x - 46,
        top: y - 17,
        width: 92,
        height: 34,
        color: lit > 0.5 ? BG : G,
        background: lit > 0.5 ? G : "rgba(4,16,10,0.9)",
        border: `1.5px solid ${G}`,
        boxShadow: `0 0 ${8 + 14 * lit}px ${G}${lit > 0.5 ? "cc" : "55"}`,
        opacity: Math.min(1, p * 2),
        transform: `translateY(${(1 - Math.min(1, p)) * -20}px) scale(${1 + 0.08 * lit})`,
      }}
    >
      {name}/
    </div>
  );
}

/**
 * The file system: Windows' drives in a row go dark; a root plate with a huge
 * "/" falls in its place and branches down to its folders. Each folder the
 * voice names lights up, and a card at the right adds its line.
 */
export function Archivos() {
  const t = useClock();
  const windows = useCue("Windows");
  const raiz = useCue("raíz");
  const cues = [useCue("home"), useCue("etc"), useCue("var"), useCue("bin")];
  const drivesOut = fade(t, raiz - 0.3, 0.35);
  const root = popAt(t, raiz - 0.1);
  const card = useOn(cues[0] - 0.1);
  return (
    <Layer>
      {drivesOut < 1 ? (
        <>
          <Chip x={270} y={140} at={windows - 0.1} until={raiz - 0.3} size={15}>Windows</Chip>
          <WireLayer id="g-drives" opacity={1 - drivesOut}>
            {DRIVES.map((_, i) => {
              const c: Cam = { ...CAM, cx: 130 + i * 140, cy: 270, s: 46 };
              const p = EASE.out(unit(t, Math.min(windows, 0.1) + i * 0.12, 0.3));
              return <WireBox key={i} cam={c} b={{ x: 0, y: 0, z: 0, w: 2.2, h: 0.7, d: 1.4 }} glow="g-drives" opacity={p} fill={0.1} />;
            })}
          </WireLayer>
          {DRIVES.map((d, i) => (
            <div key={d} className="absolute font-mono text-[30px] font-bold" style={{ left: 130 + i * 140 - 26, top: 186, opacity: EASE.out(unit(t, Math.min(windows, 0.1) + i * 0.12, 0.3)) * (1 - drivesOut), ...glowText(G, 0.6) }}>
              {d}
            </div>
          ))}
        </>
      ) : null}
      <svg className="absolute left-0 top-0" width={540} height={960} aria-hidden>
        {DIRS.map(([name, x, y], i) => {
          const p = EASE.out(unit(t, raiz + 0.2 + i * 0.08, 0.35));
          return <path key={name} d={`M ${ROOT[0]} ${ROOT[1] + 30} V ${ROOT[1] + 60} H ${x} V ${y - 17}`} fill="none" stroke={G} strokeOpacity={0.6} strokeWidth={1.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
        })}
      </svg>
      {root > 0 ? (
        <div className="absolute flex items-center justify-center rounded-[10px] font-mono font-bold" style={{ left: ROOT[0] - 60, top: ROOT[1] - 34, width: 120, height: 64, fontSize: 52, background: "rgba(4,16,10,0.95)", border: `2px solid ${G}`, boxShadow: `0 0 22px ${G}aa`, opacity: Math.min(1, root * 2), transform: `translateY(${(1 - Math.min(1, root)) * -30}px)`, ...glowText(G, 0.8) }}>
          /
        </div>
      ) : null}
      <Chip x={ROOT[0] + 120} y={ROOT[1]} at={raiz + 0.2} size={13}>La raíz</Chip>
      {DIRS.map(([name, x, y], i) => {
        const p = EASE.out(unit(t, raiz + 0.4 + i * 0.08, 0.3));
        const lit = i < 4 ? EASE.out(unit(t, cues[i] - 0.1, 0.2)) * (1 - (i < 3 ? EASE.out(unit(t, cues[i + 1] - 0.1, 0.2)) : 0)) : 0;
        return <Plate key={name} name={name} x={x} y={y} p={p} lit={lit} />;
      })}
      {card > 0 ? (
        <div data-ui="" className="absolute rounded-[12px] px-[14px] py-[10px]" style={{ left: 218, top: 540, width: 286, background: PANEL, border: `1.5px solid ${G}`, boxShadow: `0 0 18px ${G}33`, opacity: card, transform: `translateY(${(1 - card) * 16}px)` }}>
          {ROWS.map(([dir, what], i) => {
            const p = EASE.out(unit(t, cues[i] - 0.05, 0.25));
            return (
              <div key={dir} className="flex items-baseline gap-[10px] py-[3px] font-mono" style={{ opacity: p, transform: `translateX(${(1 - p) * 12}px)` }}>
                <span className="w-[62px] text-[17px] font-bold" style={{ color: G }}>{dir}</span>
                <span className="text-[16px]" style={{ color: i === cues.filter((c) => t >= c - 0.1).length - 1 ? INK : MUTED }}>{what}</span>
              </div>
            );
          })}
        </div>
      ) : null}
    </Layer>
  );
}
