import { EASE, fade, lerp, unit, useClock, useCue } from "@motor/video";
import { Chip, GlowTitle, Layer, LogoTile, Term } from "../parts.tsx";
import { CAM, Kernel, proj, WireBox, WireLayer, type Cam } from "../wire.tsx";
import { G } from "../world.tsx";

const city: Cam = { yaw: -0.5, pitch: 0.42, cx: 270, cy: 520, s: 34, d: 14 };
const RACKS = Array.from({ length: 24 }, (_, i) => ({ x: (i % 6) * 2 - 5, z: Math.floor(i / 6) * 2.2 - 3.3, h: 2 + ((i * 37) % 5) * 0.45 }));

const dock: Cam = { ...CAM, cx: 270, cy: 470, s: 56 };
const CONTAINERS: Array<[string, number]> = [
  ["python", -1.5],
  ["nodedotjs", 0],
  ["nginx", 1.5],
];

/**
 * Servers: a city of wire racks under "SERVIDORES" and the three big clouds;
 * web, databases and containers name themselves, with the TOP500 line. Then
 * Docker: a platform with containers on it, all wired down to one kernel
 * cube; a terminal proves they share it; they shrink on "livianos"; and
 * Kubernetes takes the stage over them.
 */
export function Servidores() {
  const t = useClock();
  const nube = useCue("nube");
  const web = useCue("web");
  const bases = useCue("bases");
  const contenedores = useCue("contenedores");
  const docker = useCue("Docker");
  const comparten = useCue("comparten");
  const livianos = useCue("livianos");
  const k8s = useCue("Kubernetes");
  const devops = useCue("DevOps");
  const cityIn = EASE.out(unit(t, 0.2, 0.8));
  const cityOut = fade(t, docker - 0.4, 0.4);
  const dockIn = EASE.out(unit(t, docker - 0.1, 0.5));
  const share = EASE.out(unit(t, comparten, 0.5));
  const light = EASE.inOut(unit(t, livianos - 0.1, 0.5));
  const core = proj(dock, [0, -1.6, 0]);
  return (
    <Layer>
      {cityOut < 1 ? (
        <>
          <GlowTitle text="Servidores" y={104} size={62} at={0.1} until={docker - 0.4} />
          <WireLayer id="g-city" opacity={cityIn * (1 - cityOut)}>
            {RACKS.map((r, i) => {
              const p = EASE.out(unit(t, 0.2 + i * 0.03, 0.4));
              return <WireBox key={i} cam={city} b={{ x: r.x, y: 0, z: r.z, w: 1.2, h: r.h * p, d: 1.2 }} glow="g-city" fill={0.07} width={1.2} opacity={0.85} />;
            })}
            {RACKS.map((r, i) => {
              const [x, y] = proj(city, [r.x, r.h * 0.6, r.z + 0.6]);
              const on = Math.sin(t * 5 + i * 1.7) > 0.2;
              return <circle key={`l${i}`} cx={x} cy={y} r={2} fill={on ? "#E9FFF1" : G} opacity={on ? 1 : 0.4} />;
            })}
          </WireLayer>
          <LogoTile slug="aws" x={196} y={210} size={50} at={0.5} until={docker - 0.4} chip />
          <LogoTile slug="googlecloud" x={270} y={210} size={50} at={0.6} until={docker - 0.4} />
          <LogoTile slug="azure" x={344} y={210} size={50} at={0.7} until={docker - 0.4} />
          <LogoTile slug="nginx" name="Web" x={110} y={360} size={56} at={web - 0.1} until={docker - 0.4} />
          <LogoTile slug="postgresql" name="Base de datos" x={430} y={360} size={56} at={bases - 0.1} until={docker - 0.4} />
          <Chip x={270} y={300} at={contenedores} until={docker - 0.4} size={14}>Contenedores</Chip>
          <Chip x={270} y={700} at={nube + 0.2} until={docker - 0.4} solid size={14}>TOP500: 500 de 500 usan Linux</Chip>
        </>
      ) : null}
      {dockIn > 0 ? (
        <>
          <WireLayer id="g-dock" opacity={dockIn}>
            <WireBox cam={dock} b={{ x: 0, y: -0.3, z: 0, w: 5.4, h: 0.3, d: 2.4 }} glow="g-dock" fill={0.16} />
            {CONTAINERS.map(([slug, x], i) => {
              const p = EASE.out(unit(t, docker + 0.3 + i * 0.15, 0.4));
              const s = lerp(1, 0.72, light);
              const base = proj(dock, [x, 0, 0]);
              return (
                <g key={slug}>
                  <WireBox cam={dock} b={{ x, y: 0, z: 0, w: 1.1 * s, h: 1.3 * s * p, d: 1.1 * s }} glow="g-dock" opacity={p} fill={0.1} />
                  {share > 0 ? <line x1={base[0]} y1={base[1] + 14} x2={lerp(base[0], core[0], share)} y2={lerp(base[1] + 14, core[1] - 30, share)} stroke="#8B85FF" strokeWidth={2} filter="url(#g-dock)" /> : null}
                </g>
              );
            })}
            <Kernel cam={{ ...dock, cy: 640, s: 40 }} t={t + 3} y={0} size={2} glow="g-dock" opacity={EASE.out(unit(t, comparten - 0.3, 0.4))} pulse={share > 0.9 ? 0.4 + 0.3 * Math.sin(t * 5) : 0} />
          </WireLayer>
          <div className="absolute left-0 right-0 flex justify-center" style={{ top: 112, opacity: dockIn * (1 - fade(t, k8s - 0.3, 0.3)) }}>
            <div className="flex items-center gap-[10px] rounded-[8px] px-[14px] py-[6px]" style={{ border: `1.5px solid ${G}`, background: "rgba(4,16,10,0.9)", boxShadow: `0 0 16px ${G}55` }}>
              <LogoTile slug="docker" x={0} y={0} size={40} at={docker - 0.1} />
              <span className="ml-[30px] font-mono text-[34px] font-bold" style={{ color: G }}>DOCKER</span>
            </div>
          </div>
          {CONTAINERS.map(([slug, x], i) => {
            const [px, py] = proj(dock, [x, 1.3 * lerp(1, 0.72, light) + 0.2, 0]);
            return <LogoTile key={slug} slug={slug} x={px} y={py - 26} size={44} at={docker + 0.4 + i * 0.15} />;
          })}
          <Chip x={core[0] + 120} y={core[1] + 60} at={comparten + 0.3} solid color="var(--piece-accent)" size={14}>Un solo kernel</Chip>
          <Chip x={420} y={330} at={livianos} color="var(--piece-accent)" size={14}>Livianos</Chip>
          <Term x={36} y={700} w={468} h={86} at={comparten + 0.4} size={14} prompt="host$" lines={[{ at: comparten + 0.6, cmd: "docker run ubuntu uname -s" }, { at: comparten + 0.6, out: "Linux", color: "#E9FFF1" }]} />
          <LogoTile slug="kubernetes" name="Kubernetes" x={270} y={150} size={56} at={k8s - 0.1} />
          <Chip x={130} y={250} at={devops - 0.6} size={13}>La nube</Chip>
          <Chip x={410} y={250} at={devops} size={13}>DevOps</Chip>
        </>
      ) : null}
    </Layer>
  );
}
