import { clamp01, EASE, popAt, unit, useClock, useCue } from "@motor/video";
import { fullStack, Plates } from "../iso.tsx";
import { Layer, PhotoCard, Pill } from "../parts.tsx";
import { ACCENT, INK, LINE, MUTED, PANEL } from "../world.tsx";

/** Instagram's save gesture: a bookmark. */
function SaveIcon({ color }: { color: string }) {
  return (
    <svg width={34} height={34} viewBox="0 0 24 24" aria-hidden>
      <path d="M6 3 h12 v18 l-6 -5 l-6 5 z" fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </svg>
  );
}

/** Instagram's send gesture: a paper plane. */
function SendIcon({ color }: { color: string }) {
  return (
    <svg width={34} height={34} viewBox="0 0 24 24" aria-hidden>
      <path d="M22 3 L2 10 l8 3 l3 8 z M10 13 L22 3" fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </svg>
  );
}

/** The close: Camila's stack and her boyfriend's, joined by a cable, the photo on top of his, and the CTA for the next interview. */
export function Cierre() {
  const t = useClock();
  const mapa = useCue("mapa");
  const siete = useCue("siete");
  const segundo = useCue("segundo");
  const foto = useCue("foto");
  const guardalo = useCue("Guárdalo");
  const mandaselo = useCue("mándaselo");
  const rise = EASE.out(unit(t, 0, 0.6));
  const sweep = clamp01((t - mapa) / 1.6);
  const lit = (n: number, side: 0 | 1) => {
    // The light runs down the left stack and up the right one.
    const pos = side === 0 ? (7 - n) / 13 : (6 + n) / 13;
    return Math.max(0, 1 - Math.abs(sweep - pos) * 6) + (side === 1 && n === 7 ? EASE.out(unit(t, foto - 0.2, 0.4)) : 0);
  };
  const left = fullStack(150, 360 + (1 - rise) * 40, 92, 24, (n) => ({ lit: lit(n, 0), opacity: rise }));
  const right = fullStack(390, 360 + (1 - rise) * 40, 92, 24, (n) => ({ lit: Math.min(1, lit(n, 1)), opacity: rise }));
  const cable = EASE.inOut(unit(t, mapa, 0.8));
  const title = popAt(t, siete - 0.1);
  const cta = popAt(t, guardalo - 0.15);
  const send = popAt(t, mandaselo - 0.1);
  return (
    <Layer>
      {t >= siete - 0.1 ? (
        <div className="absolute left-0 right-0 text-center font-display font-black tracking-tight" style={{ top: 110, fontSize: 42, lineHeight: 1, color: INK, opacity: Math.min(1, title * 2), transform: `scale(${0.75 + 0.25 * Math.min(1, title)})` }}>
          7 capas, <span style={{ color: ACCENT }}>7 trabajos</span>
        </div>
      ) : null}
      <svg className="absolute left-0 top-0" width={540} height={960} aria-hidden>
        <path d="M 150 470 C 150 540, 390 540, 390 470" fill="none" stroke={ACCENT} strokeWidth={3} strokeDasharray={`${cable * 320} 400`} style={{ filter: `drop-shadow(0 0 6px ${ACCENT})` }} />
        {cable >= 1
          ? [0, 0.5].map((off) => {
              const k = ((t - mapa - 0.8) * 0.7 + off) % 1;
              const u = 1 - k;
              const px = u ** 3 * 150 + 3 * u * u * k * 150 + 3 * u * k * k * 390 + k ** 3 * 390;
              const py = u ** 3 * 470 + 3 * u * u * k * 540 + 3 * u * k * k * 540 + k ** 3 * 470;
              return <circle key={off} cx={px} cy={py} r={5} fill={INK} style={{ filter: `drop-shadow(0 0 8px ${ACCENT})` }} />;
            })
          : null}
      </svg>
      <Plates plates={left} id="cl" />
      <Plates plates={right} id="cr" />
      <Pill x={250} y={514} at={segundo - 0.1} color={ACCENT} solid size={16}>1 s</Pill>
      <div data-ui="" className="absolute font-mono text-[12px] font-bold tracking-[0.1em]" style={{ left: 60, top: 482, color: MUTED, opacity: rise }}>CAMILA</div>
      <div data-ui="" className="absolute font-mono text-[12px] font-bold tracking-[0.1em]" style={{ left: 410, top: 482, color: MUTED, opacity: rise }}>SU NOVIO</div>
      {t >= foto - 0.3 ? <PhotoCard x={390} y={286} size={60} opacity={EASE.out(unit(t, foto - 0.3, 0.4))} /> : null}
      {t >= guardalo - 0.15 ? (
        <div className="absolute rounded-[16px]" style={{ left: 268, top: 586, width: 236, height: 196, background: PANEL, border: `1.5px solid ${ACCENT}`, boxShadow: `0 0 24px ${ACCENT}44`, opacity: Math.min(1, cta * 2), transform: `translateY(${(1 - Math.min(1, cta)) * 30}px)` }}>
          <div className="px-[16px] pt-[14px] font-display text-[24px] font-extrabold leading-[1.05]" style={{ color: INK }}>
            Para tu próxima entrevista
          </div>
          <div data-ui="" className="mt-[14px] flex justify-around">
            <div className="flex flex-col items-center gap-[4px]" style={{ transform: `scale(${1 + 0.15 * Math.sin(Math.PI * unit(t, guardalo, 0.4))})` }}>
              <SaveIcon color={INK} />
              <span className="font-mono text-[13px] font-bold" style={{ color: INK }}>Guardar</span>
            </div>
            <div className="flex flex-col items-center gap-[4px]" style={{ opacity: 0.4 + 0.6 * Math.min(1, send), transform: `scale(${1 + 0.15 * Math.sin(Math.PI * unit(t, mandaselo, 0.4))})` }}>
              <SendIcon color={INK} />
              <span className="font-mono text-[13px] font-bold" style={{ color: INK }}>Enviar</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[3px] rounded-b-[16px]" style={{ background: LINE }} />
        </div>
      ) : null}
    </Layer>
  );
}
