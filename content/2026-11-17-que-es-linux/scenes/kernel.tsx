import { EASE, lerp, unit, useClock, useCue } from "@motor/video";
import { Chip, GlowTitle, Layer, LogoTile, useOn } from "../parts.tsx";
import { Beam, CAM, Kernel, proj, Pulse, WireBox, WireLayer, type Cam } from "../wire.tsx";

const APPS: Array<[string, string]> = [
  ["firefox", "Firefox"],
  ["spotify", "Spotify"],
  ["vlcmediaplayer", "VLC"],
  ["blender", "Blender"],
];

/**
 * The kernel: the cube comes back huge in the middle, with the avatar at the
 * bottom left. Memory, processes and hardware light around it; the apps drop
 * in above and wire down to it; a chip sits under it; and a pulse runs the
 * bridge from an app, through the cube, to the chip.
 */
export function KernelScene() {
  const t = useClock();
  const kernel = useCue("kernel");
  const memoria = useCue("memoria");
  const procesos = useCue("procesos");
  const hardware = useCue("hardware");
  const apps = useCue("apps");
  const puente = useCue("puente");
  const grow = EASE.out(unit(t, 0, 0.8));
  const cam: Cam = { ...CAM, cx: lerp(270, 300, grow), cy: 540, s: lerp(60, 92, grow) };
  const center = proj(cam, [0, 1.25, 0]);
  const titleOut = apps - 0.2;
  const chip: [number, number] = [center[0], 668];
  const appY = 196;
  const appX = (i: number) => 138 + i * 108;
  const bridge = unit(t, puente - 0.2, 1.4);
  return (
    <Layer>
      <GlowTitle text="Kernel" y={108} size={66} at={kernel - 0.1} until={titleOut} />
      <GlowTitle text="El núcleo del sistema operativo" y={186} size={22} at={kernel + 0.3} until={titleOut} typed={false} />
      <WireLayer id="g-kernel">
        {APPS.map((_, i) => (
          <Beam key={i} a={[appX(i), appY + 44]} b={center} p={useOn(apps + 0.3 + i * 0.1, 0.4)} glow="g-kernel" dashed opacity={0.8} />
        ))}
        <Beam a={center} b={[chip[0], chip[1] - 24]} p={useOn(hardware, 0.4)} glow="g-kernel" />
        <Kernel cam={cam} t={t + 4} y={0.1} size={2.3} glow="g-kernel" pulse={Math.max(0, 1 - Math.abs(t - kernel - 0.3) * 2) + (bridge > 0.35 && bridge < 0.65 ? 0.8 : 0)} />
        <WireBox cam={{ ...CAM, cx: chip[0], cy: chip[1] + 12, s: 46 }} b={{ x: 0, y: 0, z: 0, w: 1.6, h: 0.3 * useOn(hardware, 0.4), d: 1.6 }} glow="g-kernel" opacity={useOn(hardware, 0.3)} fill={0.15} />
        <Pulse pts={[[appX(1), appY + 44], center, [chip[0], chip[1] - 10]]} p={bridge} glow="g-kernel" r={7} />
      </WireLayer>
      {APPS.map(([slug, name], i) => (
        <LogoTile key={slug} slug={slug} name={name} x={appX(i)} y={appY} size={60} at={apps + i * 0.12} />
      ))}
      <Chip x={center[0] - 150} y={center[1] - 70} at={memoria}>Memoria</Chip>
      <Chip x={center[0] + 150} y={center[1] - 70} at={procesos}>Procesos</Chip>
      <Chip x={chip[0]} y={chip[1] + 36} at={hardware}>Hardware</Chip>
      <Chip x={center[0] + 150} y={center[1] + 40} at={apps + 0.6}>Software</Chip>
      <Chip x={center[0]} y={center[1] + 150} at={puente} solid color="var(--piece-accent)" size={15}>El puente</Chip>
    </Layer>
  );
}
