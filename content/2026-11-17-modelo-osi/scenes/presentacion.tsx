import { EASE, lerp, unit, useClock, useCue } from "@motor/video";
import { layer, Plates } from "../iso.tsx";
import { BigNumber, Layer, Panel, PhotoCard, Pill } from "../parts.tsx";
import { useLayerStack } from "../stack.tsx";
import { INK, MUTED } from "../world.tsx";

const C = layer(6).color;

/** Layer 6: the photo gets smaller (compressed) and unreadable (encrypted), and leaves packed and locked. */
export function Presentacion() {
  const t = useClock();
  const { plates, x, y } = useLayerStack(6);
  const comprime = useCue("comprime");
  const cifra = useCue("cifra");
  const empacada = useCue("empacada");
  const candado = useCue("candado");
  const shrink = EASE.inOut(unit(t, comprime + 0.2, 0.6));
  const scramble = EASE.inOut(unit(t, cifra, 0.7));
  const lock = EASE.out(unit(t, candado - 0.15, 0.3));
  return (
    <Layer>
      <BigNumber n={6} at={0.1} />
      <Plates plates={plates} id="l6" />
      <PhotoCard x={x} y={y - 6} size={lerp(92, 74, shrink)} color={C} scramble={scramble} lock={lock} />
      <Pill x={36} y={452} at={comprime} color={C}>Comprimir</Pill>
      <Pill x={164} y={452} at={cifra} color={C}>🔒 Cifrar · AES-256</Pill>
      <Panel x={36} y={510} w={468} h={196} title="La foto, antes de salir" at={comprime - 0.1} color={C}>
        <div className="font-mono text-[14px]" style={{ color: INK }}>
          <div className="flex justify-between"><span style={{ color: MUTED }}>Píxeles</span><span>7.680.000 bytes</span></div>
          <div className="mt-[4px] h-[10px] rounded-full" style={{ background: "#3A4266" }} />
          <div className="mt-[12px] flex justify-between" style={{ opacity: EASE.out(unit(t, comprime + 0.3, 0.3)) }}><span style={{ color: MUTED }}>JPEG</span><span>312.680 bytes</span></div>
          <div className="mt-[4px] h-[10px] rounded-full" style={{ width: `${lerp(100, 4.1, shrink)}%`, background: C, boxShadow: `0 0 10px ${C}` }} />
          <div className="mt-[12px] flex justify-between" style={{ opacity: EASE.out(unit(t, cifra + 0.2, 0.3)) }}><span style={{ color: MUTED }}>Cifrado</span><span>AES-256 · ilegible</span></div>
        </div>
        <div className="mt-[10px] font-display text-[26px] font-extrabold" style={{ color: C, opacity: EASE.out(unit(t, empacada - 0.1, 0.3)) }}>24,6× más chica</div>
      </Panel>
      <div data-ui="" className="absolute font-mono text-[12px] tracking-[0.08em]" style={{ left: 36, top: 716, color: MUTED, opacity: EASE.out(unit(t, comprime + 0.3, 0.3)) }}>EJEMPLO ILUSTRATIVO</div>
    </Layer>
  );
}
