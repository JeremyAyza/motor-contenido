import { EASE, Stamp, unit, useClock, useCue } from "@motor/video";
import { Chip, Layer, LogoTile, Term } from "../parts.tsx";
import { CAM, Pulse, WireBox, WireLayer, type Cam } from "../wire.tsx";
import { BG, G } from "../world.tsx";

/** The three families: logo, word the voice says, its manager and where its box stands. */
const FAMILIES: Array<[string, string, string, number]> = [
  ["ubuntu", "apt", "apt", 262],
  ["fedora", "dnf", "dnf", 368],
  ["archlinux", "pacman", "pacman", 466],
];
const REPO: [number, number] = [364, 352];
const BOX_Y = 600;

/**
 * Installing software: a terminal types the three commands as the voice names
 * each manager, three wire boxes stand with their distro's logo, a repository
 * floats above them, and packages travel down to each box, dragging their
 * dependencies. "Todo al día" lands as a stamp.
 */
export function Paquetes() {
  const t = useClock();
  const cues = FAMILIES.map(([, word]) => useCue(word));
  const bajan = useCue("bajan");
  const deps = useCue("dependencias");
  const dia = useCue("mantienen");
  const repo = EASE.out(unit(t, bajan - 0.3, 0.4));
  return (
    <Layer>
      <Term
        x={36}
        y={104}
        w={468}
        h={142}
        at={0}
        size={15}
        prompt="$"
        lines={[
          { at: cues[0], cmd: "sudo apt install nginx", prompt: "ubuntu$" },
          { at: cues[1], cmd: "sudo dnf install nginx", prompt: "fedora$" },
          { at: cues[2], cmd: "sudo pacman -S nginx", prompt: "arch$" },
        ]}
      />
      <WireLayer id="g-pkgs">
        <WireBox cam={{ ...CAM, cx: REPO[0], cy: REPO[1], s: 40 }} b={{ x: 0, y: 0, z: 0, w: 5.2, h: 0.25, d: 1.6 }} glow="g-pkgs" opacity={repo} fill={0.18} />
        {FAMILIES.map(([slug, , , x], i) => {
          const c: Cam = { ...CAM, cx: x, cy: BOX_Y, s: 34 };
          const p = EASE.out(unit(t, Math.min(cues[i] - 0.3, 0.3 + i * 0.25), 0.4));
          const drops = [0, 1, 2].map((k) => unit(t, bajan + 0.2 + i * 0.25 + k * 0.9, 0.9));
          return (
            <g key={slug}>
              <WireBox cam={c} b={{ x: 0, y: 0, z: 0, w: 2.2, h: 2 * p, d: 2.2 }} glow="g-pkgs" opacity={p} dashed fill={0.05} />
              {repo > 0 ? <line x1={REPO[0]} y1={REPO[1] + 6} x2={x} y2={BOX_Y - 80} stroke={G} strokeOpacity={0.35 * repo} strokeWidth={1.4} strokeDasharray="4 5" /> : null}
              {drops.map((d, k) => (
                <Pulse key={k} pts={[[REPO[0], REPO[1] + 6], [x, BOX_Y - 80]]} p={d} glow="g-pkgs" r={k === 0 || t < deps ? 7 : 4} color={k === 0 || t < deps ? "#E9FFF1" : G} />
              ))}
            </g>
          );
        })}
      </WireLayer>
      <Chip x={REPO[0]} y={REPO[1] - 26} at={bajan - 0.2} size={13}>Repositorio</Chip>
      {FAMILIES.map(([slug, , manager, x], i) => (
        <div key={slug}>
          <LogoTile slug={slug} x={x} y={BOX_Y - 118} size={44} at={cues[i] - 0.2} />
          <Chip x={x} y={BOX_Y + 30} at={cues[i]} solid={t >= dia} size={15}>{manager}</Chip>
        </div>
      ))}
      <Chip x={378} y={BOX_Y + 64} at={deps} color="var(--piece-accent)" size={13}>+ dependencias</Chip>
      <Stamp at={dia} x={380} y={724} size={32} rotate={-5} fill={BG}>Todo al día</Stamp>
    </Layer>
  );
}
