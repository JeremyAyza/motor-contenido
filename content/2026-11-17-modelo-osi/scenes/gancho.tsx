import { Img } from "remotion";
import { EASE, popAt, unit, useClock, useCue } from "@motor/video";
import { CAT, Layer, Pill } from "../parts.tsx";
import { ACCENT, INK, LINE, MUTED } from "../world.tsx";

/**
 * The hook: Camila's chat open on her phone, the cat photo ready to go, and
 * the hook as a label over it. Seoul and New York get their tags, with a
 * dotted line leaving the phone toward the right.
 */
export function Gancho() {
  const t = useClock();
  const seul = useCue("Seúl");
  const nueva = useCue("Nueva");
  const foto = useCue("foto", 2);
  const gato = useCue("gato");
  const rise = popAt(t, -0.15);
  const reply = popAt(t, 0.5);
  const ready = EASE.out(unit(t, foto - 0.3, 0.4));
  const press = Math.sin(Math.PI * unit(t, gato + 0.1, 0.3));
  return (
    <Layer>
      <div className="absolute left-[36px] right-[36px] text-center font-display font-extrabold leading-[1.02] tracking-tight" style={{ top: 150, fontSize: 46, color: INK }}>
        El modelo <span style={{ color: ACCENT }}>OSI</span>,<br />con una foto
      </div>
      <div
        data-ui=""
        className="absolute overflow-hidden rounded-[30px]"
        style={{ left: 160, top: 290, width: 220, height: 440, background: "#0B0F1E", border: "2px solid #2A3355", boxShadow: `0 30px 60px rgba(0,0,0,0.6), 0 0 40px ${ACCENT}33`, transform: `translateY(${(1 - Math.min(1, rise)) * 40}px)` }}
      >
        <div className="absolute left-1/2 top-[8px] h-[16px] w-[70px] -translate-x-1/2 rounded-full" style={{ background: "#000" }} />
        <div className="absolute left-0 right-0 flex items-center gap-[8px] px-[12px]" style={{ top: 34, height: 44, borderBottom: `1px solid ${LINE}` }}>
          <div className="flex h-[28px] w-[28px] items-center justify-center rounded-full text-[13px] font-bold" style={{ background: "#3B4C9A", color: INK }}>N</div>
          <div className="flex flex-col leading-[1.1]">
            <span className="text-[14px] font-semibold" style={{ color: INK }}>Novio</span>
            <span className="text-[12px]" style={{ color: MUTED }}>Nueva York</span>
          </div>
        </div>
        <div className="absolute left-[12px] rounded-[14px] rounded-bl-[4px] px-[10px] py-[6px] text-[14px]" style={{ top: 96, background: "#1C2340", color: INK, opacity: Math.min(1, reply * 2), transform: `scale(${0.8 + 0.2 * Math.min(1, reply)})`, transformOrigin: "0 100%" }}>
          ¿Y el michi? 🐱
        </div>
        <div className="absolute right-[12px] overflow-hidden rounded-[14px] rounded-br-[4px]" style={{ top: 150, width: 150, height: 150, border: `2px solid ${ACCENT}`, opacity: 0.35 + 0.65 * ready, transform: `translateY(${(1 - ready) * 60}px)` }}>
          <Img src={CAT()} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div className="absolute left-[10px] right-[10px] flex items-center gap-[8px]" style={{ top: 386, height: 38 }}>
          <div className="flex-1 rounded-full px-[12px] py-[7px] text-[12px]" style={{ background: "#151B33", color: MUTED }}>Mensaje</div>
          <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full" style={{ background: ACCENT, transform: `scale(${1 - 0.15 * press})`, boxShadow: `0 0 ${10 + 14 * ready}px ${ACCENT}` }}>
            <svg width={16} height={16} viewBox="0 0 16 16"><path d="M2 8 L14 2 L10 14 L8 9 Z" fill="#070A14" /></svg>
          </div>
        </div>
      </div>
      <Pill x={128} y={262} at={seul} color={ACCENT} solid>Camila · Seúl</Pill>
      <svg className="absolute left-0 top-0" width={540} height={960} aria-hidden>
        {Array.from({ length: 12 }, (_, i) => {
          const k = i / 11;
          const x = 380 + (476 - 380) * k;
          const y = 468 - 140 * Math.sin((k * Math.PI) / 2);
          return <circle key={i} cx={x} cy={y} r={2.6} fill={INK} opacity={EASE.out(unit(t, nueva - 0.1 + i * 0.05, 0.15))} />;
        })}
      </svg>
      <Pill x={392} y={290} at={nueva + 0.4} color={INK} size={13}>Nueva York</Pill>
    </Layer>
  );
}
