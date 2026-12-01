import { Logo } from "@motor/ui";
import { Sfx, popAt, useClock, useCue } from "@motor/video";
import { LAB_COLORS, LabBox, SceneHeader, SpotStage, useRotate } from "./lab-ui.tsx";

export function GanchoScene() {
  const t = useClock();
  const rot = useRotate(24);
  const rustAt = useCue("Rust");
  const sistemasAt = useCue("sistemas");
  const cppAt = useCue("C++");
  const bugsAt = useCue("bugs");

  const ringPop = 0.94 + 0.06 * popAt(t, rustAt);
  const logoScale = t < rustAt ? 0.94 : 0.94 + 0.1 * popAt(t, rustAt);
  const cppLit = t >= cppAt;
  const bugsLit = t >= bugsAt;

  return (
    <>
      <SceneHeader kicker="MEMORIA / 01" title="¿POR QUÉ RUST?" instant />
      <Sfx id="pop" at={rustAt} volume={0.35} />
      <Sfx id="blip" at={cppAt} volume={0.3} />

      <SpotStage>
        <div className="relative flex h-full w-full flex-col items-center justify-start gap-5 pt-2">
          {/* Rotating dashed lime precision ring — positioned high so no vertical gap under title */}
          <div className="relative flex h-[220px] w-[220px] items-center justify-center">
            <svg
              aria-hidden
              width={220}
              height={220}
              viewBox="0 0 220 220"
              className="absolute inset-0"
              style={{ transform: `rotate(${rot}deg) scale(${ringPop})` }}
            >
              <circle
                cx={110}
                cy={110}
                r={98}
                fill="none"
                stroke={LAB_COLORS.lime}
                strokeWidth={3}
                strokeDasharray="16 10 4 10"
                strokeLinecap="round"
              />
              <circle cx={110} cy={110} r={84} fill="none" stroke="#2D4A43" strokeWidth={1.5} />
            </svg>

            <div style={{ transform: `scale(${logoScale})` }}>
              <Logo slug="rust" size={92} chip="#F5F3EC" />
            </div>
          </div>

          {/* Core promise visible from frame 1 so the hook lands immediately, highlighting with voice */}
          <div className="flex w-[288px] flex-col gap-2.5">
            <LabBox
              tone={cppLit ? "default" : "default"}
              className="flex items-center justify-between px-4 py-2.5"
              style={{ borderColor: cppLit ? LAB_COLORS.copper : t >= sistemasAt ? "#3B5B66" : "#2D4750" }}
            >
              <span className="whitespace-nowrap font-mono text-[13px] font-bold tracking-wider text-muted">
                SISTEMAS
              </span>
              <span
                className="whitespace-nowrap font-mono text-[14px] font-black"
                style={{ color: cppLit ? LAB_COLORS.copper : "#D8E2E5" }}
              >
                VELOCIDAD C / C++
              </span>
            </LabBox>

            <LabBox
              tone={bugsLit ? "accent" : "default"}
              className="flex items-center justify-between px-4 py-2.5"
            >
              <span className="whitespace-nowrap font-mono text-[13px] font-bold tracking-wider text-muted">
                MEMORIA
              </span>
              <span
                className="whitespace-nowrap font-mono text-[14px] font-black"
                style={{ color: bugsLit ? LAB_COLORS.lime : "#D8E2E5" }}
              >
                SIN BUGS EN RAM ✓
              </span>
            </LabBox>
          </div>
        </div>
      </SpotStage>
    </>
  );
}
