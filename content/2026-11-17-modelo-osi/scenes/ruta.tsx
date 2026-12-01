import { EASE, lerp, popAt, unit, useClock, useCue } from "@motor/video";
import { layer } from "../iso.tsx";
import { Cube, Layer, Sticker } from "../parts.tsx";
import { INK, MUTED } from "../world.tsx";

const C = layer(3).color;
const FIBER = layer(1).color;

const NODES = [
  { name: "Seúl", x: 82, y: 372 },
  { name: "Busan", x: 128, y: 432 },
  { name: "Los Ángeles", x: 372, y: 476 },
  { name: "Chicago", x: 432, y: 388 },
  { name: "Nueva York", x: 480, y: 336 },
];

/** Where the packet is along the route, from 0 (Seoul) to 1 (New York). */
function along(k: number): { x: number; y: number } {
  const seg = Math.min(NODES.length - 2, Math.floor(k * (NODES.length - 1)));
  const f = k * (NODES.length - 1) - seg;
  const a = NODES[seg];
  const b = NODES[seg + 1];
  // The ocean crossing dips south.
  const dip = seg === 1 ? Math.sin(Math.PI * f) * 70 : 0;
  return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f) + dip };
}

/** The trip: an illustrative route from Seoul to New York, where every router reads the IP label and passes the piece on. */
export function Ruta() {
  const t = useClock();
  const router = useCue("router");
  const ip = useCue("IP");
  const salto = useCue("Salto");
  const york = useCue("York");
  const map = EASE.out(unit(t, 0, 0.6));
  const hop = EASE.inOut(unit(t, salto - 0.6, Math.max(0.8, york - salto + 0.4)));
  const hopIndex = hop * (NODES.length - 1);
  const p = along(hop);
  const title = popAt(t, york - 0.05);
  return (
    <Layer>
      <div className="absolute" style={{ left: 0, top: 0, width: 540, height: 960, opacity: map, transform: `scale(${1.08 - 0.08 * map})` }}>
        <svg className="absolute left-0 top-0" width={540} height={960} aria-hidden>
          <path d="M -20 230 C 60 210, 130 250, 160 300 C 190 350, 150 380, 170 430 C 190 480, 150 540, 90 560 C 40 580, -20 560, -20 560 Z" fill="#141B36" stroke="#2C3766" strokeWidth={1.5} />
          <path d="M 340 220 C 400 190, 480 200, 560 210 L 560 560 C 500 540, 420 520, 380 500 C 340 480, 330 440, 350 400 C 370 360, 320 300, 340 220 Z" fill="#141B36" stroke="#2C3766" strokeWidth={1.5} />
          <path d={`M ${NODES[0].x} ${NODES[0].y} L ${NODES[1].x} ${NODES[1].y} C 200 560, 300 560, ${NODES[2].x} ${NODES[2].y} L ${NODES[3].x} ${NODES[3].y} L ${NODES[4].x} ${NODES[4].y}`} fill="none" stroke={C} strokeOpacity={0.35} strokeWidth={2.5} strokeDasharray="6 6" />
          <path d={`M ${NODES[1].x} ${NODES[1].y} C 200 560, 300 560, ${NODES[2].x} ${NODES[2].y}`} fill="none" stroke={FIBER} strokeOpacity={0.6} strokeWidth={2} />
        </svg>
        <div data-ui="" className="absolute font-mono text-[12px] tracking-[0.12em]" style={{ left: 194, top: 584, color: FIBER }}>CABLE BAJO EL PACÍFICO</div>
        {NODES.map((n, i) => {
          const on = popAt(t, router + i * 0.12);
          const reached = hopIndex >= i - 0.05;
          return (
            <div key={n.name}>
              <div className="absolute rounded-full" style={{ left: n.x - 9, top: n.y - 9, width: 18, height: 18, background: reached ? C : "#0B0F1E", border: `2.5px solid ${C}`, boxShadow: reached ? `0 0 14px ${C}` : undefined, opacity: Math.min(1, on * 2), transform: `scale(${Math.min(1.2, on)})` }} />
              <div data-ui="" className="absolute whitespace-nowrap font-mono text-[13px] font-bold" style={{ left: Math.min(n.x - 40, 504 - 96), top: n.y + 14, width: n.x + 40 > 504 ? 96 : 80, textAlign: n.x + 40 > 504 ? "right" : "center", color: reached ? INK : MUTED, opacity: Math.min(1, on * 2) }}>{n.name}</div>
            </div>
          );
        })}
      </div>
      <Cube x={p.x} y={p.y + 8} s={26} color={C} lit={1} opacity={map} />
      <div data-ui="" className="absolute rounded-[12px]" style={{ left: 36, top: 660, width: 468, height: 112, background: "rgba(12,16,32,0.94)", border: `1px solid ${C}88`, padding: "10px 14px", opacity: EASE.out(unit(t, router - 0.2, 0.3)) }}>
        <div className="flex justify-between font-mono text-[13px] font-bold uppercase tracking-[0.08em]"><span style={{ color: C }}>Cada router lee la IP</span><span style={{ color: MUTED }}>Ruta ilustrativa</span></div>
        <div className="mt-[8px] flex items-center gap-[6px] font-mono text-[14px] font-bold">
          {NODES.map((n, i) => (
            <span key={n.name} className="flex items-center gap-[6px]">
              <span style={{ color: hopIndex >= i - 0.05 ? INK : MUTED }}>{n.name === "Los Ángeles" ? "L.A." : n.name === "Nueva York" ? "NY" : n.name}</span>
              {i < NODES.length - 1 ? <span style={{ color: hopIndex > i + 0.5 ? C : MUTED }}>→</span> : null}
            </span>
          ))}
        </div>
        <div className="mt-[6px] font-mono text-[14px]" style={{ color: MUTED }}>
          Saltos: <span style={{ color: INK }}>{Math.max(0, Math.min(4, Math.round(hopIndex)))}</span> · destino 203.0.113.7
        </div>
      </div>
      {[1, 2, 3].map((i) => (t >= ip && hopIndex > i - 0.3 && hopIndex < i + 0.5 ? <Sticker key={i} x={NODES[i].x} y={NODES[i].y - 40} at={ip} color={C} rotate={0}>PARA 203.0.113.7</Sticker> : null))}
      {t < salto - 0.6 && t >= ip ? <Sticker x={NODES[1].x + 90} y={NODES[1].y + 54} at={ip} color={C} rotate={0}>PARA 203.0.113.7</Sticker> : null}
      {t >= york - 0.05 ? (
        <div className="absolute font-display font-black tracking-tight" style={{ left: 36, top: 150, fontSize: 56, color: INK, opacity: Math.min(1, title * 2), transform: `scale(${0.7 + 0.3 * Math.min(1, title)})`, transformOrigin: "0 50%" }}>
          NUEVA YORK
        </div>
      ) : null}
    </Layer>
  );
}
