import { Img } from "remotion";
import { EASE, popAt, unit, useClock, useCue } from "@motor/video";
import { iso, layer, Plates } from "../iso.tsx";
import { BigNumber, CAT, Cube, Layer, Panel, PhotoCard, Pill } from "../parts.tsx";
import { useLayerStack } from "../stack.tsx";
import { GREEN, INK, MUTED, RED } from "../world.tsx";

const C = layer(4).color;

/** One numbered piece in a row: missing (dashed), arriving, or there. */
function Piece({ n, state, color }: { n: number; state: "on" | "missing" | "arrived" | "skipped"; color: string }) {
  const missing = state === "missing" || state === "skipped";
  const c = state === "arrived" ? GREEN : state === "skipped" ? RED : color;
  return (
    <div className="flex h-[34px] w-[42px] items-center justify-center rounded-[6px] font-mono text-[14px] font-bold" style={{ color: missing ? c : "#070A14", background: missing ? "transparent" : c, border: `2px ${missing ? "dashed" : "solid"} ${c}` }}>
      {state === "skipped" ? "✕" : `#${n}`}
    </div>
  );
}

/** Layer 4: the photo is cut into numbered pieces; TCP asks again for a lost one, UDP skips it. */
export function Transporte() {
  const t = useClock();
  const { plates, x, y } = useLayerStack(4);
  const corta = useCue("corta");
  const numerados = useCue("numerados");
  const tcp = useCue("TCP");
  const pedir = useCue("pedir");
  const importa = useCue("importa");
  const video = useCue("videollamada");
  const udp = useCue("UDP");
  const salta = useCue("salta");
  const split = EASE.out(unit(t, corta, 0.4));
  const cubes = [];
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      const k = i * 5 + j;
      const [dx, dy] = iso((i - 2) * 30, (j - 2) * 30);
      const p = popAt(t, corta + 0.05 + k * 0.025);
      const lost = k === 6 && t > tcp + 0.2 && t < pedir + 0.2;
      cubes.push({ k, x: x + dx, y: y + dy - 4, p, lost, lit: EASE.out(unit(t, numerados + k * 0.03, 0.2)) });
    }
  }
  cubes.sort((a, b) => a.y - b.y);
  const back = EASE.inOut(unit(t, pedir, 0.5));
  return (
    <Layer>
      <BigNumber n={4} at={0.1} />
      <Plates plates={plates} id="l4" />
      {split < 1 ? <PhotoCard x={x} y={y - 6} size={74} color={C} scramble={1} lock={1} opacity={1 - split} /> : null}
      {cubes.map((c) => (
        <Cube key={c.k} x={c.x} y={c.y - (1 - Math.min(1, c.p)) * 30 - (c.lost ? 60 : 0)} s={24} color={C} opacity={Math.min(1, c.p * 2) * (c.lost ? 0.25 : 1)} lit={c.lit} />
      ))}
      <Pill x={36} y={430} at={numerados} color={C}>25 pedazos · #1 a #25</Pill>
      <Panel x={36} y={492} w={226} h={270} title="TCP · la foto" at={tcp - 0.1} color={C}>
        <div className="flex gap-[6px]">
          <Piece n={5} state="on" color={C} />
          <Piece n={6} state="on" color={C} />
          <div style={{ transform: `translateY(${t < pedir ? 0 : (1 - back) * -16}px)` }}>
            <Piece n={7} state={t < pedir ? "missing" : "arrived"} color={C} />
          </div>
          <Piece n={8} state="on" color={C} />
        </div>
        <div className="mt-[8px] font-mono text-[14px] font-bold" style={{ color: t < pedir ? MUTED : GREEN }}>{t < pedir ? "Falta la #7…" : "↺ Pide la #7 de nuevo"}</div>
        <div className="relative mt-[10px] overflow-hidden rounded-[8px]" style={{ width: 96, height: 96, opacity: EASE.out(unit(t, importa - 0.3, 0.3)), border: `2px solid ${C}` }}>
          <Img src={CAT()} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div className="absolute" style={{ left: 38, top: 26, width: 22, height: 22, background: "#070A14", border: `1.5px dashed ${RED}` }} />
        </div>
        <div className="absolute font-mono text-[14px] leading-[1.25]" style={{ left: 122, top: 160, width: 92, color: INK, opacity: EASE.out(unit(t, importa - 0.3, 0.3)) }}>Sin la #7, falta un pedazo</div>
      </Panel>
      <Panel x={278} y={492} w={226} h={270} title="UDP · videollamada" at={video - 0.1} color={C}>
        <div className="relative overflow-hidden rounded-[8px]" style={{ width: 196, height: 92, border: `1.5px solid ${C}` }}>
          <Img src={CAT()} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }} />
          <span className="absolute left-[6px] top-[6px] rounded-[4px] px-[5px] font-mono text-[12px] font-bold" style={{ background: RED, color: INK }}>● EN VIVO</span>
        </div>
        <div className="mt-[10px] flex gap-[4px]" style={{ opacity: EASE.out(unit(t, udp, 0.3)) }}>
          <Piece n={5} state="on" color={C} />
          <Piece n={6} state="on" color={C} />
          <Piece n={7} state={t < salta ? "missing" : "skipped"} color={C} />
          <Piece n={8} state="on" color={C} />
        </div>
        <div className="mt-[8px] font-mono text-[14px] font-bold" style={{ color: t < salta ? MUTED : RED, opacity: EASE.out(unit(t, udp, 0.3)) }}>{t < salta ? "Falta la #7…" : "Se salta la #7"}</div>
      </Panel>
      <Pill x={386} y={472} at={udp + 0.2} color={GREEN} solid size={13}>Más rápido</Pill>
    </Layer>
  );
}
