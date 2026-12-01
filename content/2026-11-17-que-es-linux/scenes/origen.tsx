import { Img } from "remotion";
import { EASE, fade, lerp, popAt, unit, useClock, useCue } from "@motor/video";
import { glowText, Layer, LINUS, RetroPc, useOn } from "../parts.tsx";
import { CAM, WireBox, WireLayer, type Cam } from "../wire.tsx";
import { BG, G, INK, MUTED } from "../world.tsx";

const YEARS = ["1969", "1991", "2008", "2013", "HOY"];

/** Tiny line glyphs for the timeline: a mainframe, a PC, a phone, a server and a cloud. */
function Glyph({ i }: { i: number }) {
  const s = { fill: "none", stroke: G, strokeWidth: 1.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (i) {
    case 0:
      return <><rect x="7" y="3" width="10" height="18" rx="1" {...s} /><path d="M9 7 h6 M9 10 h6 M10 15 a1 1 0 1 0 0.01 0 M14 15 a1 1 0 1 0 0.01 0" {...s} /></>;
    case 1:
      return <><rect x="4" y="4" width="16" height="11" rx="1.5" {...s} /><path d="M8 19 h8 M12 15 v4" {...s} /></>;
    case 2:
      return <><rect x="7" y="3" width="10" height="18" rx="2" {...s} /><path d="M11 18 h2" {...s} /></>;
    case 3:
      return <><rect x="5" y="4" width="14" height="5" rx="1" {...s} /><rect x="5" y="10" width="14" height="5" rx="1" {...s} /><rect x="5" y="16" width="14" height="5" rx="1" {...s} /></>;
    default:
      return <path d="M7 18 h10 a4 4 0 0 0 0 -8 a5 5 0 0 0 -9.6 -1 a4 4 0 0 0 -0.4 9 z" {...s} />;
  }
}

/** The mainframe Unix ran on: a tall wire cabinet with tape reels. */
const mainCam: Cam = { ...CAM, cx: 270, cy: 470, s: 64 };

/**
 * 1991: a huge year over a timeline that lights its stop; the year turns into
 * UNIX and a mainframe rises with a price tag hanging from it; the retro PC
 * comes in and types; then the card with Linus Torvalds and his name typed.
 */
export function Origen() {
  const t = useClock();
  const year = useCue("1991");
  const unix = useCue("Unix");
  const caro = useCue("costaba");
  const suyo = useCue("escribió");
  const regalo = useCue("regaló");
  const linus = useCue("Linus");
  const travel = EASE.inOut(unit(t, year - 0.2, 0.8));
  const toUnix = EASE.inOut(unit(t, unix - 0.15, 0.3));
  const mainframe = EASE.out(unit(t, unix, 0.6)) * (1 - fade(t, suyo - 0.2, 0.3));
  const timeline = 1 - fade(t, suyo - 0.2, 0.3);
  const tag = popAt(t, caro);
  const pcIn = EASE.out(unit(t, suyo - 0.1, 0.6));
  const pcOut = fade(t, linus - 0.35, 0.3);
  const card = popAt(t, linus - 0.2);
  const name = "LINUS TORVALDS";
  const typed = Math.max(0, Math.min(name.length, Math.floor((t - linus) / 0.05)));
  const free = popAt(t, regalo - 0.1);
  const credit = useOn(linus + 0.2);
  const place = useOn(linus + 0.8);
  return (
    <Layer>
      {timeline > 0 ? (
        <>
          <div className="absolute left-0 right-0 text-center font-mono font-bold leading-none" style={{ top: 118, fontSize: 112, opacity: (1 - toUnix) * timeline, ...glowText(G, 1.3) }}>1991</div>
          <div className="absolute left-0 right-0 text-center font-mono font-bold leading-none" style={{ top: 126, fontSize: 96, opacity: toUnix * timeline, ...glowText(G, 1.2) }}>UNIX</div>
          <div className="absolute" style={{ left: 56, top: 640, width: 428, opacity: timeline }}>
            <div className="absolute left-[16px] right-[16px] top-[38px] h-[2px]" style={{ background: `${G}55` }} />
            <div className="absolute left-[16px] top-[38px] h-[2px]" style={{ width: lerp(0, 107, travel), background: G, boxShadow: `0 0 8px ${G}` }} />
            {YEARS.map((y, i) => {
              const lit = i === 1 ? travel : i === 0 ? 1 : 0;
              return (
                <div key={y} className="absolute flex flex-col items-center" style={{ left: 16 + i * 99 - 30, width: 60, top: 0 }}>
                  <svg width={26} height={26} viewBox="0 0 24 24" style={{ opacity: 0.5 + 0.5 * lit }}><Glyph i={i} /></svg>
                  <div className="mt-[4px] h-[12px] w-[12px] rounded-full" style={{ background: lit > 0.5 ? G : BG, border: `2px solid ${G}`, boxShadow: lit > 0.5 ? `0 0 12px ${G}` : "none", transform: `scale(${1 + 0.4 * lit * (i === 1 ? 1 : 0)})` }} />
                  <span data-ui="" className="mt-[6px] font-mono text-[14px] font-bold" style={{ color: lit > 0.5 ? G : MUTED }}>{y}</span>
                </div>
              );
            })}
          </div>
        </>
      ) : null}
      <WireLayer id="g-origen">
        <WireBox cam={mainCam} b={{ x: 0, y: 0, z: 0, w: 1.4, h: 3.2 * mainframe, d: 1.1 }} glow="g-origen" opacity={Math.min(1, mainframe * 2)} fill={0.08} />
        {mainframe > 0.8
          ? [0.9, 1.6].map((h, i) => (
              <g key={i} filter="url(#g-origen)" fill="none" stroke={G} strokeWidth={1.4}>
                <circle cx={248} cy={470 - h * 64 - 6} r={13} />
                <circle cx={286} cy={470 - h * 64 - 4} r={13} />
              </g>
            ))
          : null}
      </WireLayer>
      {tag > 0 && mainframe > 0 ? (
        <div className="absolute flex items-center" style={{ left: 340, top: 300, opacity: Math.min(1, tag * 2) * mainframe, transform: `rotate(${8 + 6 * Math.sin(t * 3) * (1 - Math.min(1, t - caro))}deg)`, transformOrigin: "0 50%" }}>
          <div className="h-[2px] w-[22px]" style={{ background: G }} />
          <div className="rounded-[6px] px-[10px] py-[4px] font-mono text-[30px] font-bold" style={{ background: "var(--piece-accent)", color: BG, boxShadow: "0 0 16px var(--piece-accent)" }}>$$$</div>
        </div>
      ) : null}
      <RetroPc
        x={70}
        y={lerp(560, 250, pcIn)}
        w={400}
        opacity={pcIn * (1 - pcOut)}
        screen={
          <div data-ui="" className="p-[8px] font-mono text-[13px] leading-[1.3]" style={{ color: G }}>
            {["> _", ">> __", "> ___"].slice(0, Math.max(0, Math.floor((t - suyo) / 0.45))).map((l, i) => <div key={i}>{l}</div>)}
          </div>
        }
      />
      {free > 0 && pcOut < 1 ? (
        <div className="absolute rounded-[8px] px-[12px] py-[5px] font-mono text-[26px] font-bold" style={{ left: 330, top: 236, background: "var(--piece-accent)", color: BG, opacity: Math.min(1, free * 2) * (1 - pcOut), transform: `rotate(-6deg) scale(${0.7 + 0.3 * Math.min(1, free)})` }}>GRATIS</div>
      ) : null}
      {card > 0 ? (
        <div className="absolute flex flex-col items-center" style={{ left: 0, right: 0, top: 150 }}>
          <div className="relative overflow-hidden rounded-[10px]" style={{ width: 210, height: 292, border: `2px solid ${G}`, boxShadow: `0 0 22px ${G}88`, opacity: Math.min(1, card * 2), transform: `scale(${0.8 + 0.2 * Math.min(1, card)}) rotate(${(1 - Math.min(1, card)) * -8}deg)` }}>
            <Img src={LINUS()} style={{ width: 210, height: 292, objectFit: "cover", objectPosition: "50% 20%" }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(60,255,138,0.0) 60%, rgba(3,8,6,0.75) 100%)" }} />
          </div>
          <span data-ui="" className="mt-[6px] font-mono text-[12px]" style={{ color: MUTED, opacity: credit }}>Foto: Krd · CC BY-SA 4.0 · Wikimedia Commons</span>
          <span className="mt-[22px] font-mono text-[40px] font-bold" style={glowText(INK, 0.5)}>
            {name.slice(0, typed)}
            <span style={{ opacity: Math.floor(t * 2.5) % 2 === 0 ? 1 : 0, color: G }}>_</span>
          </span>
          <span data-ui="" className="mt-[8px] font-mono text-[16px] font-bold tracking-[0.12em]" style={{ color: G, opacity: place }}>FINLANDIA · 1991</span>
        </div>
      ) : null}
    </Layer>
  );
}
