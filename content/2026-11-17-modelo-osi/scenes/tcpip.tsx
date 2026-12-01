import { EASE, lerp, unit, useClock, useCue } from "@motor/video";
import { layer, PlateLabel, Plates, rightCorner } from "../iso.tsx";
import { Layer, Pill } from "../parts.tsx";
import { overview, OVERVIEW } from "../stack.tsx";
import { ACCENT, INK } from "../world.tsx";

/** Where each plate goes when the seven layers regroup into TCP/IP's four. */
const GROUPED: Record<number, number> = { 7: 270, 6: 290, 5: 310, 4: 372, 3: 434, 2: 496, 1: 516 };
const GROUPS = [
  { name: "Aplicación", y: 290, color: layer(6).color },
  { name: "Transporte", y: 372, color: layer(4).color },
  { name: "Internet", y: 434, color: layer(3).color },
  { name: "Enlace", y: 506, color: layer(2).color },
];

/** The real internet uses TCP/IP: the seven plates slide together into four groups. */
export function Tcpip() {
  const t = useClock();
  const practica = useCue("práctica");
  const simple = useCue("simple");
  const g = EASE.inOut(unit(t, practica, 0.8));
  // It starts where the diagnosis left the stack, and moves left to make room for the group names.
  const x = lerp(OVERVIEW.x, 232, EASE.inOut(unit(t, 0, 0.6)));
  const plates = overview((n) => ({ x, y: lerp(440 + (7 - n - 3) * 40, GROUPED[n], g), lit: 0.25 }));
  const [cx] = rightCorner({ x, y: 0, w: OVERVIEW.w });
  return (
    <Layer>
      <Pill x={70} y={130} at={0.15} color={INK} size={18}>OSI · 7 capas</Pill>
      <Pill x={276} y={130} at={practica} color={ACCENT} size={18} solid>TCP/IP · 4 capas</Pill>
      <Plates plates={plates} id="tcp" />
      {plates.map((s) => (
        <PlateLabel key={s.n} s={s} text={`${s.n} ${layer(s.n).name}`} opacity={1 - g} />
      ))}
      {GROUPS.map((grp, i) => {
        const p = EASE.out(unit(t, practica + 0.6 + i * 0.2, 0.3));
        return (
          <div key={grp.name} className="absolute flex items-center whitespace-nowrap font-display text-[22px] font-extrabold" style={{ left: cx + 6, top: grp.y - 15, color: grp.color, opacity: p, transform: `translateX(${(1 - p) * 12}px)` }}>
            <span className="mr-[6px] inline-block h-[2px] w-[12px]" style={{ background: grp.color }} />
            {grp.name}
          </div>
        );
      })}
      <div className="absolute font-display text-[26px] font-bold" style={{ left: 36, top: 186, color: INK, opacity: EASE.out(unit(t, simple - 0.1, 0.3)) }}>
        Más simple
      </div>
    </Layer>
  );
}
