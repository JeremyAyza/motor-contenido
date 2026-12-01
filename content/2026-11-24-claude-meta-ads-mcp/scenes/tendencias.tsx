import { Logo } from "@motor/ui";
import { DrawPath, Tag, popAt, unit, useClock, useCue } from "@motor/video";
import { DarkCard, SceneHeader, WhipSlide } from "./shared.tsx";

const PROMPT = "Encuentra tendencias ocultas en mis anuncios";

/**
 * Scene 7: Claude chat prompt + active Meta Ads chip + animated ascending trend line with bottom-left avatar.
 */
export function TendenciasScene() {
  const t = useClock();
  const promptDoneAt = useCue("descubrir");
  const chartAt = useCue("tendencias");
  const tagAt = useCue("escapan");

  const typed = Math.round(unit(t, 0.08, Math.max(0.45, promptDoneAt - 0.05)) * PROMPT.length);
  const showChart = t >= chartAt;
  const chartPop = popAt(t, chartAt);

  return (
    <div className="flex flex-1 flex-col items-center pt-3">
      <SceneHeader prefix="LO QUE" highlight="NO VEÍAS" size={44} />

      <WhipSlide dur={0.22}>
        {/* Positioned in upper 420px so bottom-left avatar peeks in cleanly below at y ~ 585..812 */}
        <DarkCard active={showChart} className="mt-6 w-[444px] p-4">
          {/* Header with active Meta Ads pill */}
          <div className="flex items-center justify-between border-b border-[#232E32] pb-3">
            <div className="flex items-center gap-2">
              <Logo slug="claude" size={20} ancla={false} />
              <span className="font-display text-[17px] font-black text-ink">Claude</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-accent/60 bg-[#0D2324] px-3 py-1">
              <Logo slug="meta" size={14} ancla={false} />
              <span className="font-mono text-[12px] font-bold text-accent">Meta Ads</span>
            </div>
          </div>

          {/* Prompt bubble */}
          <div className="mt-3 rounded-xl bg-[#0B1012] px-3.5 py-2.5 ring-1 ring-[#253336]">
            <p className="font-sans text-[15px] leading-snug text-ink">{PROMPT.slice(0, typed)}</p>
          </div>

          {/* Hidden trend chart */}
          {showChart ? (
            <div
              className="relative mt-3 rounded-xl bg-[#0B1113] p-3.5 ring-1 ring-[#1F2D30]"
              style={{ opacity: Math.min(1, chartPop * 2), transform: `translateY(${(1 - Math.min(1, chartPop)) * 14}px)` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[13px] font-semibold text-[#D6E3E5]">Retención por formato · anuncios</span>
                <span className="font-mono text-[12px] text-[#B2C4C7]">Ejemplo ilustrativo</span>
              </div>

              <svg viewBox="0 0 380 144" className="mt-2 h-[140px] w-full overflow-visible">
                {/* Muted baseline */}
                <path
                  d="M 12 118 C 95 114, 180 108, 260 102 C 310 99, 345 96, 368 92"
                  fill="none"
                  stroke="#375156"
                  strokeWidth="3"
                  strokeDasharray="5 5"
                />
                {/* Breakout cyan trend curve */}
                <DrawPath
                  d="M 12 120 C 85 116, 165 104, 225 78 C 280 54, 324 34, 368 18"
                  at={chartAt + 0.08}
                  dur={0.75}
                  stroke="#26E0CE"
                  strokeWidth="5"
                />
                {/* Highlight dot at peak */}
                {t >= chartAt + 0.7 ? (
                  <circle cx="368" cy="18" r={7 * Math.min(1, popAt(t, chartAt + 0.7))} fill="#26E0CE" />
                ) : null}
              </svg>

              {/* Floating annotation tag placed cleanly in open space above curve without touching header */}
              <Tag at={tagAt} x={138} y={76} color="#123434">
                <span className="text-[14px] text-accent">Esto no lo veías</span>
              </Tag>
            </div>
          ) : (
            <div className="mt-3 h-[155px] rounded-xl border border-dashed border-[#1E2A2D]" />
          )}
        </DarkCard>
      </WhipSlide>
    </div>
  );
}
