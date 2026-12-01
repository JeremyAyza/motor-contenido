import { Sfx, useClock, useCue } from "@motor/video";
import { LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function CurvaAprendizajeScene() {
  const t = useClock();
  const estrictoAt = useCue("estricto");
  const borrowAt = useCue("borrow");
  const editorAt = useCue("editor");
  const prodAt = useCue("producción");

  const hasErr = t >= borrowAt;

  return (
    <>
      <SceneHeader kicker="EL COSTO / 09" title="COMPILADOR ESTRICTO" />
      <Sfx id="blip" at={borrowAt} volume={0.3} />
      <Sfx id="switch" at={editorAt} volume={0.3} />

      <SpotStage>
        <div className="flex h-full w-full flex-col gap-4 pt-2">
          {/* Larger main.rs code snippet with clean row highlight instead of overlapping underline */}
          <LabBox tone={hasErr ? "alert" : "default"} className="flex flex-col gap-2.5 p-4">
            <div className="flex items-center justify-between border-b border-[#243B42] pb-2">
              <span className="font-mono text-[14px] font-bold text-muted">main.rs</span>
              <span className="font-mono text-[12px] font-bold" style={{ color: hasErr ? LAB_COLORS.alertTop : LAB_COLORS.lime }}>
                {hasErr ? "BORROW ERROR" : "rustc"}
              </span>
            </div>

            <div className="flex flex-col gap-1 font-mono text-[15px] leading-[1.45] text-ink">
              <div>let mut x = 1;</div>
              <div>let r = &amp;x;</div>
              <div
                className={hasErr ? "rounded-r border-l-[3px] border-[#E05A52] bg-[#E05A52]/20 px-2 py-0.5 font-bold text-[#FFABA6]" : ""}
              >
                x += 1; // error
              </div>
              <div>{'println!("{r}");'}</div>
            </div>

            {t >= estrictoAt ? (
              <div className="mt-1 rounded-md bg-[#E05A52]/15 px-2.5 py-1.5 font-mono text-[12px] font-bold text-[#FFABA6]">
                cannot assign to `x` while borrowed
              </div>
            ) : null}
          </LabBox>

          {/* Timeline: DEVELOPMENT -> PRODUCTION */}
          <LabBox at={editorAt} tone="accent" className="flex flex-col gap-2.5 p-4">
            <div className="flex items-center justify-between">
              <span className="rounded bg-[#1B332D] px-2.5 py-1 font-mono text-[13px] font-black" style={{ color: LAB_COLORS.lime }}>
                DEV ✓
              </span>
              <span className="font-mono text-[13px] text-muted">──────►</span>
              <span
                className="rounded px-2.5 py-1 font-mono text-[13px] font-bold"
                style={{
                  background: t >= prodAt ? "#122126" : "#122126",
                  color: LAB_COLORS.muted,
                }}
              >
                PROD
              </span>
            </div>
            <span className="font-sans text-[14px] font-semibold text-ink">
              El fallo muere en tu editor, antes de desplegar.
            </span>
          </LabBox>
        </div>
      </SpotStage>
    </>
  );
}
