import { EASE, lerp, popAt, unit, useClock, useCue } from "@motor/video";
import { layer, Plates } from "../iso.tsx";
import { BigNumber, Layer, Panel, PhotoCard, Pill } from "../parts.tsx";
import { useLayerStack } from "../stack.tsx";
import { INK, MUTED } from "../world.tsx";

const C = layer(7).color;

/** Simple line glyphs of everyday apps: chat, mail, music, maps, camera, search, video, web. */
function AppGlyph({ i }: { i: number }) {
  const s = { fill: "none", stroke: INK, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (i) {
    case 0:
      return <path d="M5 6 h14 a2 2 0 0 1 2 2 v7 a2 2 0 0 1 -2 2 h-8 l-4 3 v-3 h-2 a2 2 0 0 1 -2 -2 v-7 a2 2 0 0 1 2 -2 z" {...s} />;
    case 1:
      return <><rect x="3" y="6" width="18" height="12" rx="2" {...s} /><path d="M3 7 l9 6 l9 -6" {...s} /></>;
    case 2:
      return <><path d="M9 17 V6 l10 -2 v11" {...s} /><circle cx="7" cy="17" r="2.2" {...s} /><circle cx="17" cy="15" r="2.2" {...s} /></>;
    case 3:
      return <><path d="M12 21 s-6 -6 -6 -11 a6 6 0 0 1 12 0 c0 5 -6 11 -6 11 z" {...s} /><circle cx="12" cy="10" r="2" {...s} /></>;
    case 4:
      return <><rect x="3" y="7" width="18" height="12" rx="2" {...s} /><circle cx="12" cy="13" r="3.2" {...s} /><path d="M8 7 l1.5 -2 h5 l1.5 2" {...s} /></>;
    case 5:
      return <><circle cx="10.5" cy="10.5" r="5.5" {...s} /><path d="M15 15 l5 5" {...s} /></>;
    case 6:
      return <><rect x="3" y="6" width="13" height="12" rx="2" {...s} /><path d="M16 10 l5 -3 v10 l-5 -3" {...s} /></>;
    default:
      return <><circle cx="12" cy="12" r="8.5" {...s} /><path d="M3.5 12 h17 M12 3.5 c3 3 3 14 0 17 M12 3.5 c-3 3 -3 14 0 17" {...s} /></>;
  }
}

/** Layer 7: the photo on the lit top plate, the apps of every day, HTTP and DNS. */
export function Aplicacion() {
  const t = useClock();
  const { plates, x, y } = useLayerStack(7);
  const grow = EASE.inOut(unit(t, 0, 0.7));
  const mandar = useCue("mandarle");
  const apps = useCue("apps");
  const http = useCue("HTTP");
  const dns = useCue("DNS");
  const bubble = popAt(t, mandar - 0.1);
  return (
    <Layer>
      <BigNumber n={7} at={0.1} />
      <Plates plates={plates} id="l7" />
      <PhotoCard x={x} y={y - 6} size={lerp(64, 92, grow)} color={C} />
      {t >= mandar - 0.1 ? (
        <div data-ui="" className="absolute whitespace-nowrap rounded-[12px] rounded-bl-[3px] px-[10px] py-[6px] font-mono text-[14px] font-bold" style={{ left: x + 54, top: y - 128, background: C, color: "#070A14", opacity: Math.min(1, bubble * 2), transform: `scale(${0.7 + 0.3 * Math.min(1, bubble)})`, transformOrigin: "0 100%" }}>
          Enviar a: Novio
        </div>
      ) : null}
      <div className="absolute flex gap-[12px]" style={{ left: 68, top: 452 }}>
        {Array.from({ length: 8 }, (_, i) => {
          const p = popAt(t, apps - 0.1 + i * 0.08);
          return (
            <div key={i} className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px]" style={{ background: "rgba(10,14,30,0.92)", border: `1.5px solid ${C}`, boxShadow: `0 0 10px ${C}55`, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - Math.min(1, p)) * 14}px)` }}>
              <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden>
                <AppGlyph i={i} />
              </svg>
            </div>
          );
        })}
      </div>
      <Pill x={68} y={512} at={http} color={C}>HTTP</Pill>
      <Pill x={140} y={512} at={http + 0.15} color={C}>HTTPS</Pill>
      <Pill x={224} y={512} at={dns} color={C}>DNS</Pill>
      <Panel x={36} y={566} w={226} h={150} title="HTTP · webs" at={http + 0.1} color={C}>
        <div className="rounded-[6px] px-[8px] py-[5px] font-mono text-[14px]" style={{ background: "#151B33", color: INK }}>🔒 https://example.com</div>
        <div className="mt-[8px] h-[8px] w-[80%] rounded-full" style={{ background: `${C}88` }} />
        <div className="mt-[6px] h-[8px] w-[60%] rounded-full" style={{ background: "#2A3355" }} />
        <div className="mt-[6px] h-[8px] w-[70%] rounded-full" style={{ background: "#2A3355" }} />
      </Panel>
      <Panel x={278} y={566} w={226} h={150} title="DNS · direcciones" at={dns} color={C}>
        <div className="font-mono text-[14px] leading-[1.45]" style={{ color: INK }}>
          <div><span style={{ color: MUTED }}>$</span> dig api.chat.example</div>
          <div style={{ color: MUTED, opacity: EASE.out(unit(t, dns + 0.5, 0.3)) }}>;; ANSWER</div>
          <div className="text-[18px] font-bold" style={{ color: C, opacity: EASE.out(unit(t, dns + 0.7, 0.3)) }}>203.0.113.7</div>
          <div className="mt-[4px] text-[12px] tracking-[0.08em]" style={{ color: MUTED }}>EJEMPLO ILUSTRATIVO</div>
        </div>
      </Panel>
    </Layer>
  );
}
