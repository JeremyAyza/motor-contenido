import type { ReactNode } from "react";
import { Img } from "remotion";
import { EASE, lerp, popAt, unit, useClock, useCue } from "@motor/video";
import { CAT, Layer } from "../parts.tsx";
import { ACCENT, INK, LINE, MUTED } from "../world.tsx";

/** A small phone with a chat header, its top-left at (x, y). */
function MiniPhone({ x, y, name, place, children }: { x: number; y: number; name: string; place: string; children?: ReactNode }) {
  return (
    <div data-ui="" className="absolute overflow-hidden rounded-[22px]" style={{ left: x, top: y, width: 176, height: 390, background: "#0B0F1E", border: "2px solid #2A3355", boxShadow: "0 24px 50px rgba(0,0,0,0.6)" }}>
      <div className="absolute left-0 right-0 flex flex-col px-[12px] leading-[1.15]" style={{ top: 24, height: 40, borderBottom: `1px solid ${LINE}` }}>
        <span className="text-[13px] font-semibold" style={{ color: INK }}>{name}</span>
        <span className="text-[12px]" style={{ color: MUTED }}>{place}</span>
      </div>
      {children}
    </div>
  );
}

/** Send, and one second later he sees it: two phones and a one-second bar between them. */
export function Segundo() {
  const t = useClock();
  const enviar = useCue("enviar");
  const segundo = useCue("segundo");
  const ve = useCue("ve");
  const fly = EASE.inOut(unit(t, enviar + 0.1, Math.max(0.5, ve - enviar - 0.1)));
  const land = popAt(t, ve);
  const big = popAt(t, segundo - 0.15);
  const x = lerp(140, 400, fly);
  const y = lerp(470, 470, fly) - Math.sin(Math.PI * fly) * 170;
  const flying = t > enviar + 0.1 && t < ve;
  return (
    <Layer>
      <div className="absolute left-0 right-0 text-center font-display font-black tracking-tight" style={{ top: 128, fontSize: 64, color: INK, opacity: Math.min(1, big * 2), transform: `scale(${0.7 + 0.3 * Math.min(1, big)})` }}>
        1 SEGUNDO
      </div>
      <div className="absolute rounded-full" style={{ left: 90, top: 222, width: 360, height: 6, background: "rgba(255,255,255,0.12)" }}>
        <div className="h-full rounded-full" style={{ width: `${100 * EASE.inOut(unit(t, enviar + 0.1, Math.max(0.5, ve - enviar - 0.1)))}%`, background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
      </div>
      <div data-ui="" className="absolute font-mono text-[12px]" style={{ left: 90, top: 234, color: MUTED }}>0 s</div>
      <div data-ui="" className="absolute font-mono text-[12px]" style={{ left: 428, top: 234, color: MUTED }}>1 s</div>
      <MiniPhone x={40} y={300} name="Camila" place="Seúl">
        <div className="absolute right-[10px] overflow-hidden rounded-[12px]" style={{ top: 150, width: 100, height: 100, border: `2px solid ${ACCENT}`, opacity: t < enviar + 0.1 ? 1 : 0.35 }}>
          <Img src={CAT()} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </MiniPhone>
      <MiniPhone x={324} y={300} name="Novio" place="Nueva York">
        <div className="absolute left-[10px] overflow-hidden rounded-[12px]" style={{ top: 150, width: 100, height: 100, opacity: Math.min(1, land * 2), transform: `scale(${0.6 + 0.4 * Math.min(1, land)})` }}>
          <Img src={CAT()} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div className="absolute left-[10px] font-mono text-[13px] font-bold" style={{ top: 256, color: "#4FC3F7", opacity: Math.min(1, land) }}>✓✓ visto</div>
      </MiniPhone>
      {flying ? (
        <div className="absolute overflow-hidden rounded-[12px]" style={{ left: x - 36, top: y - 36, width: 72, height: 72, border: `2px solid ${INK}`, boxShadow: `0 0 26px ${ACCENT}` }}>
          <Img src={CAT()} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      ) : null}
    </Layer>
  );
}
