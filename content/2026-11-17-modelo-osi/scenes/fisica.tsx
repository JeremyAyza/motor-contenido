import { EASE, unit, useClock, useCue } from "@motor/video";
import { layer, Plates } from "../iso.tsx";
import { BigNumber, Cube, Layer, Panel } from "../parts.tsx";
import { useLayerStack } from "../stack.tsx";

const C = layer(1).color;
const BITS = ["10011010 00101101 11100100", "01101100 10010011 00011110", "11010001 01110010 10101001"];

/** The cross-section of a submarine cable: glass fibers in the middle, copper, steel. */
function CableSection({ light, t }: { light: number; t: number }) {
  const fibers = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    fibers.push({ x: 75 + Math.cos(a) * 15, y: 75 + Math.sin(a) * 15 });
  }
  fibers.push({ x: 75, y: 75 });
  return (
    <svg width={150} height={150} viewBox="0 0 150 150" aria-hidden>
      <circle cx="75" cy="75" r="70" fill="#141A30" stroke="#5A6488" strokeWidth="3" />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <circle key={i} cx={75 + Math.cos(a) * 56} cy={75 + Math.sin(a) * 56} r="7" fill="#2A3150" stroke="#8A93B5" strokeWidth="1.5" />;
      })}
      <circle cx="75" cy="75" r="40" fill="none" stroke="#E08A3C" strokeWidth="9" />
      <circle cx="75" cy="75" r="28" fill="#0B0F1E" />
      {fibers.map((f, i) => {
        const glow = light * (0.5 + 0.5 * Math.sin(t * 9 + i * 1.7));
        return <circle key={i} cx={f.x} cy={f.y} r="5" fill={glow > 0.3 ? "#E9FFFD" : "#5FD9CF"} style={{ filter: glow > 0.3 ? `drop-shadow(0 0 6px ${C})` : undefined }} />;
      })}
    </svg>
  );
}

/** Layer 1: the photo stops being a photo: radio waves, electrical signals, light in a fiber under the ocean; ones and zeros. */
export function Fisica() {
  const t = useClock();
  const { plates, x, y } = useLayerStack(1);
  const deja = useCue("deja");
  const radio = useCue("radio");
  const electricas = useCue("eléctricas");
  const luz = useCue("luz");
  const ceros = useCue("ceros");
  const burst = EASE.out(unit(t, deja, 0.8));
  const particles = Array.from({ length: 26 }, (_, i) => {
    const a = (i * 137.5 * Math.PI) / 180;
    const r = 20 + burst * (60 + (i % 5) * 18);
    return { x: x + Math.cos(a) * r * 1.4, y: y - 40 + Math.sin(a) * r * 0.6 - burst * 30, o: (1 - burst * 0.7) * (burst > 0 ? 1 : 0) };
  });
  const pulse = t > electricas ? ((t - electricas) * 0.9) % 1 : -1;
  return (
    <Layer>
      <BigNumber n={1} at={0.1} />
      <Plates plates={plates} id="l1" />
      {burst < 0.6 ? <Cube x={x} y={y - 70} s={64} color={C} lit={1} opacity={1 - burst / 0.6} /> : null}
      <svg className="absolute left-0 top-0" width={540} height={960} aria-hidden>
        {particles.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={2.5} fill="#E9FFFD" opacity={p.o} style={{ filter: `drop-shadow(0 0 4px ${C})` }} />
        ))}
        {[0, 1, 2].map((k) => {
          const w = t > radio ? (((t - radio) * 0.7 + k / 3) % 1) : -1;
          if (w < 0) return null;
          const r = 30 + w * 150;
          return <path key={k} d={`M ${x - r} ${y - 60 - r * 0.25} A ${r} ${r * 0.55} 0 0 1 ${x + r} ${y - 60 - r * 0.25}`} fill="none" stroke={C} strokeWidth={3} opacity={(1 - w) * 0.9} />;
        })}
        {pulse >= 0 ? (
          <>
            <line x1={36} y1={454} x2={504} y2={454} stroke={C} strokeOpacity={0.35} strokeWidth={2} />
            <path d={`M ${36 + pulse * 420} 454 v -18 h 24 v 18 h 24 v -18 h 24 v 18`} fill="none" stroke={C} strokeWidth={3} style={{ filter: `drop-shadow(0 0 6px ${C})` }} />
          </>
        ) : null}
      </svg>
      <Panel x={36} y={480} w={468} h={186} title="Cable submarino · corte" at={Math.min(luz - 0.2, radio + 0.3)} color={C}>
        <div className="flex items-center gap-[16px]">
          <CableSection light={EASE.out(unit(t, luz, 0.3))} t={t} />
          <div className="flex flex-col gap-[10px] font-mono text-[14px] font-semibold">
            <span style={{ color: "#E9FFFD" }}>● Fibras de vidrio: luz</span>
            <span style={{ color: "#E08A3C" }}>● Cobre: energía</span>
            <span style={{ color: "#AEB6D3" }}>● Acero: protección</span>
          </div>
        </div>
      </Panel>
      <Panel x={36} y={680} w={468} h={110} title="Unos y ceros" at={ceros - 0.3} color={C}>
        <div className="font-mono text-[16px] leading-[1.4]" style={{ color: C }}>
          {BITS.map((row, i) => {
            const n = Math.floor(row.length * EASE.out(unit(t, ceros - 0.2 + i * 0.25, 0.6)));
            return <div key={i}>{row.slice(0, n)}</div>;
          })}
        </div>
      </Panel>
    </Layer>
  );
}
