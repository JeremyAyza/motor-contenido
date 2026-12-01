import { EASE, unit, useClock, useCue } from "@motor/video";
import { GlowTitle, Layer, LogoTile } from "../parts.tsx";
import { CAM, Kernel, WireLayer, type Cam } from "../wire.tsx";
import { G } from "../world.tsx";

const cam: Cam = { ...CAM, cy: 520, s: 78 };

/** A fixed pseudo-random number in [0, 1) for each index: the pixels land in the same places every render. */
function rand(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const PIXELS = Array.from({ length: 190 }, (_, i) => ({
  a: rand(i) * Math.PI * 2,
  r: 40 + rand(i + 500) * 330,
  s: 6 + rand(i + 900) * 11,
  white: rand(i + 1300) < 0.18,
  delay: rand(i + 1700) * 0.5,
}));

const DISTROS: Array<[string, string, string]> = [
  ["ubuntu", "Ubuntu", "Ubuntu"],
  ["debian", "Debian", "Debian"],
  ["fedora", "Fedora", "Fedora"],
  ["archlinux", "Arch", "Arch"],
  ["kalilinux", "Kali", "Kali"],
];

/**
 * Hundreds of versions: the cube bursts into a rain of green pixels that
 * fills the frame, and the five names fall in as tiles with their official
 * logos, one per name.
 */
export function Versiones() {
  const t = useClock();
  const cientos = useCue("cientos");
  const burst = EASE.out(unit(t, cientos - 0.3, 1.2));
  const cues = DISTROS.map(([, word]) => useCue(word));
  return (
    <Layer>
      <WireLayer id="g-versiones">
        <Kernel cam={cam} t={t + 7} y={0.15} size={2.1 * (1 - 0.5 * burst)} glow="g-versiones" opacity={1 - burst} />
        {PIXELS.map((px, i) => {
          const p = EASE.out(unit(t, cientos - 0.3 + px.delay * 0.6, 1.1));
          if (p <= 0) return null;
          const x = 270 + Math.cos(px.a) * px.r * p;
          const y = 420 + Math.sin(px.a) * px.r * 0.9 * p + Math.sin(t * 2 + i) * 4;
          // The rain stays above the logo tiles, so their names read clean.
          if (y > 570 && y < 700) return null;
          return <rect key={i} x={x - px.s / 2} y={y - px.s / 2} width={px.s} height={px.s} fill={px.white ? "#E9FFF1" : G} opacity={0.35 + 0.55 * rand(i + 2100)} filter="url(#g-versiones)" />;
        })}
      </WireLayer>
      <GlowTitle text="Cientos" y={140} size={56} at={cientos - 0.1} />
      <GlowTitle text="de versiones" y={204} size={44} at={cientos + 0.15} />
      {DISTROS.map(([slug, , name], i) => (
        <LogoTile key={slug} slug={slug} name={name} x={74 + i * 98} y={640} size={70} at={cues[i] - 0.1} />
      ))}
    </Layer>
  );
}
