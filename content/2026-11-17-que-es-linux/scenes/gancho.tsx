import { Logo } from "@motor/ui";
import { EASE, popAt, unit, useClock, useCue } from "@motor/video";
import { Chip, glowText, Layer, useOn } from "../parts.tsx";
import { Beam, CAM, Globe, Kernel, proj, WireBox, WireLayer, type Cam } from "../wire.tsx";
import { G } from "../world.tsx";

const cam: Cam = { ...CAM, cy: 520, s: 78 };

/** A wire phone with the Android robot on its screen, centered on x, y. */
function WirePhone({ x, y, p }: { x: number; y: number; p: number }) {
  if (p <= 0) return null;
  return (
    <div className="absolute" style={{ left: x - 38, top: y - 70, width: 76, height: 140, opacity: Math.min(1, p * 2), transform: `scale(${0.7 + 0.3 * Math.min(1, p)}) rotate(6deg)` }}>
      <div className="absolute inset-0 rounded-[14px]" style={{ border: `2px solid ${G}`, boxShadow: `0 0 14px ${G}88, inset 0 0 14px ${G}33`, background: "rgba(60,255,138,0.06)" }} />
      <div className="absolute left-[30px] top-[6px] h-[3px] w-[16px] rounded-full" style={{ background: G }} />
      <div className="absolute left-0 right-0 top-[44px] flex justify-center">
        <Logo slug="android" size={38} ancla={false} />
      </div>
    </div>
  );
}

/**
 * The hook: the kernel cube turns in the middle of the room from frame 1,
 * under Tux and the question. Internet (a wire globe), an Android phone and
 * a server rack appear with the voice and wire themselves to the cube.
 */
export function Gancho() {
  const t = useClock();
  const internet = useCue("internet");
  const android = useCue("Android");
  const servidores = useCue("servidores");
  const cube = 0.92 + 0.08 * EASE.out(unit(t, 0, 0.6));
  const center = proj(cam, [0, 1.15, 0]);
  const pG = popAt(t, internet - 0.15);
  const pA = popAt(t, android - 0.15);
  const pS = popAt(t, servidores - 0.15);
  const globe: [number, number] = [112, 352];
  const phone: [number, number] = [440, 470];
  const rack: [number, number] = [112, 640];
  return (
    <Layer>
      <div className="absolute left-0 right-0 flex flex-col items-center" style={{ top: 104 }}>
        <Logo slug="linux" size={52} ancla={false} />
        <span className="mt-[10px] font-mono text-[24px] font-bold uppercase tracking-[0.08em]" style={glowText(G, 0.6)}>Exactamente, ¿qué es</span>
        <span className="font-mono text-[76px] font-bold leading-[1]" style={glowText(G, 1.2)}>LINUX?</span>
      </div>
      <WireLayer id="g-gancho">
        <Beam a={globe} b={center} p={useOn(internet, 0.5)} glow="g-gancho" dashed />
        <Beam a={phone} b={center} p={useOn(android, 0.5)} glow="g-gancho" dashed />
        <Beam a={[rack[0] + 10, rack[1] - 40]} b={center} p={useOn(servidores, 0.5)} glow="g-gancho" dashed />
        <Kernel cam={{ ...cam, s: cam.s * cube }} t={t + 2} y={0.15} size={2.1} glow="g-gancho" pulse={Math.max(0, 1 - Math.abs(t - servidores - 0.5) * 2)} />
        <Globe cx={globe[0]} cy={globe[1]} r={50 * Math.min(1, pG)} t={t} glow="g-gancho" opacity={Math.min(1, pG * 2)} />
        <WireBox cam={{ ...CAM, cx: rack[0], cy: rack[1] + 40, s: 60 }} b={{ x: 0, y: 0, z: 0, w: 0.9, h: 1.7 * Math.min(1, pS), d: 0.8 }} glow="g-gancho" opacity={Math.min(1, pS * 2)} fill={0.08} />
        {pS > 0.5
          ? [0.35, 0.7, 1.05, 1.4].map((h) => {
              const a = proj({ ...CAM, cx: rack[0], cy: rack[1] + 40, s: 60 }, [-0.45, h, 0.4]);
              const b = proj({ ...CAM, cx: rack[0], cy: rack[1] + 40, s: 60 }, [0.45, h, 0.4]);
              return <line key={h} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={G} strokeWidth={1.2} opacity={0.7} />;
            })
          : null}
      </WireLayer>
      <WirePhone x={phone[0]} y={phone[1]} p={pA} />
      <Chip x={globe[0]} y={globe[1] - 66} at={internet} size={13}>Internet</Chip>
      <Chip x={phone[0]} y={phone[1] - 92} at={android} size={13}>Android</Chip>
      <Chip x={rack[0] + 8} y={rack[1] - 118} at={servidores} size={13}>La nube</Chip>
    </Layer>
  );
}
