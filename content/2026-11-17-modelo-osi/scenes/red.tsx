import { EASE, popAt, unit, useClock, useCue } from "@motor/video";
import { iso, layer, Plates } from "../iso.tsx";
import { BigNumber, Cube, Layer, Panel, Row, Sticker } from "../parts.tsx";
import { useLayerStack } from "../stack.tsx";
import { MUTED } from "../world.tsx";

const C = layer(3).color;

/** The 25 pieces on a plate, small and quiet, with one of them lifted. */
export function PieceGrid({ x, y, color, opacity = 0.45 }: { x: number; y: number; color: string; opacity?: number }) {
  const cubes = [];
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      const [dx, dy] = iso((i - 2) * 30, (j - 2) * 30);
      cubes.push({ k: i * 5 + j, x: x + dx, y: y + dy - 4 });
    }
  }
  cubes.sort((a, b) => a.y - b.y);
  return (
    <>
      {cubes.map((c) => (
        <Cube key={c.k} x={c.x} y={c.y} s={24} color={color} opacity={opacity} />
      ))}
    </>
  );
}

/** Layer 3: each piece gets a label with the destination IP, like the final address on a package. */
export function Red() {
  const t = useClock();
  const { plates, x, y } = useLayerStack(3);
  const etiqueta = useCue("etiqueta");
  const ip = useCue("IP");
  const paquete = useCue("paquete");
  const lift = EASE.out(unit(t, 0.4, 0.5));
  const cy = y - 40 * lift;
  return (
    <Layer>
      <BigNumber n={3} at={0.1} />
      <Plates plates={plates} id="l3" />
      <PieceGrid x={x} y={y} color={C} />
      <Cube x={x} y={cy} s={24 + 40 * lift} color={C} lit={1} />
      <Sticker x={x + 100} y={cy - 46} at={etiqueta} color={C}>PARA 203.0.113.7</Sticker>
      <Panel x={36} y={470} w={468} h={226} title="Encabezado IPv4" at={ip - 0.1} color={C}>
        <Row k="Para" v="203.0.113.7" lit={EASE.out(unit(t, ip + 0.4, 0.3)) * (1 - 0.3 * EASE.out(unit(t, paquete, 0.3)))} color={C} />
        <Row k="De" v="192.168.1.23 · Camila" />
        <Row k="Tiempo de vida" v="64 saltos" />
        <Row k="Verificación" v="0x1b0f" last />
        <div className="mt-[10px] font-mono text-[12px] tracking-[0.08em]" style={{ color: MUTED }}>EJEMPLO ILUSTRATIVO</div>
      </Panel>
      {t >= paquete - 0.2 ? (
        <div className="absolute font-display text-[26px] font-extrabold" style={{ left: 36, top: 708, color: C, opacity: popAt(t, paquete - 0.2) }}>
          La dirección final
        </div>
      ) : null}
    </Layer>
  );
}
