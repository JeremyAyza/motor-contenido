import { EASE, unit, useClock, useCue } from "@motor/video";
import { layer, PlateLabel, Plates } from "../iso.tsx";
import { Layer, Pill } from "../parts.tsx";
import { overview } from "../stack.tsx";
import { INK, RED } from "../world.tsx";

/** If the photo never arrives, the layers are a checklist from the bottom up: each question lights its plate in red. */
export function Diagnostico() {
  const t = useClock();
  const llega = useCue("llega");
  const checks: Array<{ layers: number[]; at: number; symptom: string }> = [
    { layers: [1], at: useCue("señal"), symptom: "¿Sin señal?" },
    { layers: [2], at: useCue("router"), symptom: "¿No llega al router?" },
    { layers: [3], at: useCue("camino"), symptom: "¿Perdida en el camino?" },
    { layers: [4], at: useCue("pedazos"), symptom: "¿Faltan pedazos?" },
    { layers: [5, 6, 7], at: useCue("app"), symptom: "¿Error en la app?" },
  ];
  const active = [...checks].reverse().find((c) => t >= c.at - 0.15);
  const plates = overview((n) => {
    const c = checks.find((k) => k.layers.includes(n))!;
    const on = active === c;
    const done = t >= c.at - 0.15 && !on;
    return { y: 440 + (7 - n - 3) * 40, lit: on ? EASE.out(unit(t, c.at - 0.15, 0.25)) : 0.05, color: on ? RED : done ? "#4A5270" : undefined, opacity: done ? 0.7 : 1 };
  });
  return (
    <Layer>
      <Pill x={170} y={130} at={llega - 0.2} color={RED} size={18}>✕ Foto no entregada</Pill>
      <Plates plates={plates} id="diag" />
      {plates.map((s) => {
        const c = checks.find((k) => k.layers.includes(s.n))!;
        const on = active === c;
        const shown = t >= c.at - 0.15;
        return <PlateLabel key={s.n} s={s} text={`${s.n} ${layer(s.n).name}`} color={on ? RED : shown ? "#6A7290" : undefined} opacity={on ? 1 : 0.75} />;
      })}
      {active ? (
        <div key={active.symptom} className="absolute flex flex-col" style={{ left: 36, top: 178, opacity: EASE.out(unit(t, active.at - 0.15, 0.25)), transform: `translateX(${(1 - EASE.out(unit(t, active.at - 0.15, 0.25))) * 16}px)` }}>
          <span className="font-display text-[30px] font-extrabold leading-[1.05]" style={{ color: INK }}>{active.symptom}</span>
          <span className="font-display text-[26px] font-bold" style={{ color: RED }}>{active.layers.length > 1 ? "Capas 5 a 7" : `Capa ${active.layers[0]}`}</span>
        </div>
      ) : null}
    </Layer>
  );
}
