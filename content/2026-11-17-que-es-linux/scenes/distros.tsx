import { EASE, fade, lerp, unit, useClock, useCue } from "@motor/video";
import { Chip, GlowTitle, Layer, LogoTile } from "../parts.tsx";
import { CAM, Kernel, proj, WireBox, WireLayer, type Cam } from "../wire.tsx";

const PLATES = ["herramientas", "librerías", "apps"] as const;
const DISTROS: Array<[string, string, number, number]> = [
  ["ubuntu", "Ubuntu", 312, 372],
  ["debian", "Debian", 448, 372],
  ["fedora", "Fedora", 312, 592],
  ["archlinux", "Arch", 448, 592],
];

/**
 * A kernel alone is not an OS: tools, libraries and apps fall onto the cube
 * as plates; the title becomes the equation; then the stack clones into four
 * dashed boxes, one per distro with its logo, whose cores beat together on
 * "el mismo kernel".
 */
export function Distros() {
  const t = useClock();
  const plates = PLATES.map((w) => useCue(w));
  const distro = useCue("distribuciones");
  const ubuntu = useCue("Ubuntu");
  const mismo = useCue("mismo");
  const names = DISTROS.map(([, word]) => useCue(word));
  const clone = EASE.inOut(unit(t, ubuntu - 0.3, 0.5));
  const cam: Cam = { ...CAM, cx: 300, cy: 600, s: lerp(64, 40, clone) };
  const beat = Math.max(0, 1 - Math.abs(t - mismo - 0.3) * 2.2) + (t > mismo ? 0.25 * (1 + Math.sin(t * 6)) : 0);
  return (
    <Layer>
      <GlowTitle text="Un kernel no basta" y={118} size={42} at={0} until={distro - 0.55} />
      {/* The signs go glued to their words: the equation has 5 words, not 9 tokens. */}
      <GlowTitle text="Distro=kernel" y={118} size={42} at={distro - 0.2} />
      <GlowTitle text="+herramientas +librerías +apps" y={168} size={24} at={distro + 0.3} typed />
      <WireLayer id="g-distros" opacity={1 - clone}>
        <Kernel cam={cam} t={t + 9} y={0} size={2} glow="g-distros" />
        {PLATES.map((_, i) => {
          const p = EASE.out(unit(t, plates[i] - 0.15, 0.35));
          return <WireBox key={i} cam={cam} b={{ x: 0, y: 2.25 + i * 0.5 + (1 - p) * 2.5, z: 0, w: 2.8, h: 0.3, d: 2.8 }} glow="g-distros" opacity={p} fill={0.14} />;
        })}
      </WireLayer>
      {clone < 1
        ? PLATES.map((label, i) => {
            const [, y] = proj(cam, [1.5, 2.4 + i * 0.5, 1.4]);
            return (
              <Chip key={label} x={150} y={y} at={plates[i]} until={ubuntu - 0.3}>
                {label}
              </Chip>
            );
          })
        : null}
      {clone > 0 ? (
        <WireLayer id="g-distros2" opacity={clone}>
          {DISTROS.map(([, , x, y], i) => {
            const c: Cam = { ...CAM, cx: x, cy: y + 52, s: 40 };
            const p = EASE.out(unit(t, names[i] - 0.2, 0.4));
            return (
              <g key={i} opacity={Math.max(0.15, p)}>
                <WireBox cam={c} b={{ x: 0, y: 0, z: 0, w: 2.4, h: 2.4, d: 2.4 }} glow="g-distros2" dashed fill={0.03} />
                <Kernel cam={c} t={t + i} y={0.55} size={1.2} glow="g-distros2" pulse={beat} />
              </g>
            );
          })}
        </WireLayer>
      ) : null}
      {DISTROS.map(([slug, name, x, y], i) => (
        <LogoTile key={slug} slug={slug} name={name} x={x} y={y - 74} size={46} at={names[i] - 0.1} />
      ))}
      <Chip x={380} y={712} at={mismo} solid color="var(--piece-accent)" size={15}>Mismo kernel</Chip>
    </Layer>
  );
}
