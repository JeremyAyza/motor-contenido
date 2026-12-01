import { EASE, popAt, unit, useClock, useCue } from "@motor/video";
import { SceneHeader } from "./shared.tsx";

/**
 * Scene 4: Minimalist cyan clock sweeps around above a huge "30 SEGUNDOS" readout while avatar peeks from right.
 */
export function VelocidadScene() {
  const t = useClock();
  const hitAt = useCue("30");
  const sweep = EASE.out(unit(t, 0.05, 0.65));
  const angle = -90 + sweep * 270;
  const numPop = popAt(t, hitAt);

  return (
    <div className="flex flex-1 flex-col items-center pt-4">
      <SceneHeader prefix="LISTO" highlight="EN" size={44} />

      {/* Minimalist clock positioned in upper-center so right-side avatar sits clearly below */}
      <div className="mt-7 flex items-center justify-center">
        <svg width="210" height="210" viewBox="0 0 210 210">
          <circle cx="105" cy="105" r="88" fill="#0E2827" stroke="#26E0CE" strokeWidth="4" />
          {/* 12 tick marks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = ((i * 30 - 90) * Math.PI) / 180;
            const x1 = 105 + Math.cos(rad) * 72;
            const y1 = 105 + Math.sin(rad) * 72;
            const x2 = 105 + Math.cos(rad) * 80;
            const y2 = 105 + Math.sin(rad) * 80;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8CECE3" strokeWidth="2.5" strokeLinecap="round" />;
          })}
          {/* Sweep arc */}
          <path
            d={`M 105 105 L 105 27 A 78 78 0 ${sweep > 0.66 ? 1 : 0} 1 ${105 + Math.cos((angle * Math.PI) / 180) * 78} ${105 + Math.sin((angle * Math.PI) / 180) * 78} Z`}
            fill="rgba(38, 224, 206, 0.2)"
          />
          {/* Hand */}
          <line
            x1="105"
            y1="105"
            x2={105 + Math.cos((angle * Math.PI) / 180) * 64}
            y2={105 + Math.sin((angle * Math.PI) / 180) * 64}
            stroke="#F4F7F7"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="105" cy="105" r="7" fill="#26E0CE" />
        </svg>
      </div>

      {/* Giant 30 SEGUNDOS readout */}
      <div
        className="mt-6 flex items-baseline gap-3"
        style={{
          transform: `scale(${Math.max(0.75, numPop)})`,
          opacity: Math.min(1, numPop * 2),
        }}
      >
        <span
          className="font-display text-[74px] font-black leading-none text-accent"
          style={{ textShadow: "0 0 28px rgba(38,224,206,0.4)" }}
        >
          30
        </span>
        <span className="font-display text-[44px] font-black leading-none tracking-tight text-ink">
          SEGUNDOS
        </span>
      </div>
    </div>
  );
}
