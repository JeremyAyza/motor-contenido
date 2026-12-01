import type { ReactNode } from "react";
import { EASE, popAt, unit, useClock, useCue } from "@motor/video";
import { layer, Plates } from "../iso.tsx";
import { BigNumber, Cube, Layer, Panel, Sticker } from "../parts.tsx";
import { useLayerStack } from "../stack.tsx";
import { INK, MUTED } from "../world.tsx";
import { PieceGrid } from "./red.tsx";

const C = layer(2).color;
const IP = layer(3).color;

/** A small round node of the route, with its name under it. */
function Stop({ x, y, label, lit, children }: { x: number; y: number; label: string; lit: number; children: ReactNode }) {
  return (
    <div className="absolute flex flex-col items-center" style={{ left: x - 40, top: y - 22, width: 80 }}>
      <div className="flex h-[44px] w-[44px] items-center justify-center rounded-full" style={{ background: "#0B0F1E", border: `2px solid ${lit > 0.5 ? C : "#3A4266"}`, boxShadow: lit > 0.5 ? `0 0 14px ${C}` : undefined }}>
        {children}
      </div>
      <span className="mt-[4px] whitespace-nowrap font-mono text-[12px] font-semibold" style={{ color: lit > 0.5 ? INK : MUTED }}>{label}</span>
    </div>
  );
}

/** Layer 2: first to the home router, with a second label (the MAC address), like the post office on the corner. */
export function Enlace() {
  const t = useClock();
  const { plates, x, y } = useLayerStack(2);
  const router = useCue("router");
  const mac = useCue("MAC");
  const correos = useCue("correos");
  const cy = y - 40;
  const near = EASE.out(unit(t, correos - 0.2, 0.4));
  const hop = EASE.inOut(unit(t, correos, 0.8));
  const ry = 600;
  return (
    <Layer>
      <BigNumber n={2} at={0.1} />
      <Plates plates={plates} id="l2" />
      <PieceGrid x={x} y={y} color={C} />
      <Cube x={x} y={cy} s={64} color={C} lit={1} />
      <Sticker x={x + 100} y={cy - 46} at={-1} color={IP}>PARA 203.0.113.7</Sticker>
      <Sticker x={x + 104} y={cy - 12} at={mac - 0.1} color={C} rotate={3}>MAC 3C:22:FB:9A:41:07</Sticker>
      <Panel x={36} y={500} w={468} h={204} title="Primera parada: el router de casa" at={router - 0.15} color={C}>
        <div />
      </Panel>
      {t >= router - 0.15 ? (
        <div data-ui="" className="absolute" style={{ left: 36, top: 500, width: 468, height: 204, opacity: EASE.out(unit(t, router, 0.3)) }}>
          <svg className="absolute left-0 top-0" width={468} height={204} aria-hidden>
            <line x1={70} y1={ry - 500} x2={190} y2={ry - 500} stroke={C} strokeWidth={near > 0 ? 4 : 2} strokeOpacity={0.4 + 0.6 * near} style={{ filter: near > 0 ? `drop-shadow(0 0 6px ${C})` : undefined }} />
            <line x1={232} y1={ry - 500} x2={392} y2={ry - 500} stroke={IP} strokeWidth={2} strokeDasharray="5 7" />
            <circle cx={70 + 120 * hop} cy={ry - 500} r={hop > 0 && hop < 1 ? 6 : 0} fill={INK} />
            {t > router + 0.3 && t < correos ? <circle cx={70 + 120 * (((t - router - 0.3) * 0.9) % 1)} cy={ry - 500} r={4} fill={C} style={{ filter: `drop-shadow(0 0 6px ${C})` }} /> : null}
          </svg>
          <Stop x={48} y={ry - 500} label="Teléfono" lit={1}>
            <svg width={16} height={26} viewBox="0 0 16 26"><rect x="1.5" y="1.5" width="13" height="23" rx="3" fill="none" stroke={INK} strokeWidth="2" /></svg>
          </Stop>
          <Stop x={210} y={ry - 500} label="Router" lit={EASE.out(unit(t, router, 0.3))}>
            <svg width={26} height={20} viewBox="0 0 26 20"><rect x="2" y="9" width="22" height="9" rx="2" fill="none" stroke={INK} strokeWidth="2" /><path d="M7 9 L5 2 M19 9 L21 2" stroke={INK} strokeWidth="2" /></svg>
          </Stop>
          <Stop x={414} y={ry - 500} label="Nueva York" lit={0}>
            <svg width={20} height={20} viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="none" stroke={MUTED} strokeWidth="2" /></svg>
          </Stop>
          <div className="absolute font-mono text-[13px] font-bold" style={{ left: 64, top: 152, color: C, opacity: EASE.out(unit(t, mac, 0.3)) }}>MAC: el próximo paso</div>
          <div className="absolute font-mono text-[13px] font-bold" style={{ left: 250, top: 152, color: IP, opacity: EASE.out(unit(t, mac + 0.4, 0.3)) }}>IP: el destino final</div>
        </div>
      ) : null}
      {t >= correos - 0.2 ? (
        <div className="absolute font-display text-[26px] font-extrabold" style={{ left: 36, top: 716, color: C, opacity: popAt(t, correos - 0.2) }}>
          El correo de la esquina
        </div>
      ) : null}
    </Layer>
  );
}
