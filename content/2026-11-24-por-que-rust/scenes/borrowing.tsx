import { Sfx, useClock, useCue } from "@motor/video";
import { DataCube, LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function BorrowingScene() {
  const t = useClock();
  const prestadoAt = useCue("prestado");
  const refAt = useCue("referencia");
  const lectoresAt = useCue("lectores");
  const escritorAt = useCue("escritor");
  const insegurasAt = useCue("inseguras");

  const writerMode = t >= escritorAt;

  return (
    <>
      <SceneHeader kicker="BORROWING / 07" title="PRESTAR SIN COPIAR" />
      <Sfx id="pop" at={prestadoAt} volume={0.28} />
      <Sfx id="switch" at={escritorAt} volume={0.32} />

      <SpotStage>
        <div className="flex h-full w-full flex-col items-center gap-3.5 pt-2">
          <LabBox tone="cyan" className="px-4 py-1.5">
            <span className="font-mono text-[14px] font-bold">owner</span>
          </LabBox>

          <DataCube label="DATA" tone="copper" size={88} at={0} floatSeed="borrow-cube" />

          <LabBox at={prestadoAt} tone={t >= refAt ? "accent" : "default"} className="px-4 py-1.5">
            <span className="font-mono text-[14px] font-bold" style={{ color: LAB_COLORS.lime }}>
              {t >= refAt ? "rustc rastrea &value ✓" : "&value (préstamo)"}
            </span>
          </LabBox>

          <div className="mt-1 grid w-full grid-cols-2 gap-2.5">
            <LabBox
              at={lectoresAt}
              tone={!writerMode ? "accent" : "default"}
              className="flex flex-col items-center gap-1.5 py-3 text-center"
              style={{ opacity: writerMode ? 0.45 : 1 }}
            >
              <span className="font-mono text-[13px] font-black" style={{ color: LAB_COLORS.lime }}>
                LECTORES
              </span>
              <div className="flex gap-1.5">
                {["&r1", "&r2", "&r3"].map((r) => (
                  <span key={r} className="rounded bg-[#1B332D] px-1.5 py-0.5 font-mono text-[12px] font-bold text-[#C3ED7B]">
                    {r}
                  </span>
                ))}
              </div>
              <span className="font-sans text-[12px] text-muted">Varios a la vez</span>
            </LabBox>

            <LabBox
              at={escritorAt}
              tone="default"
              className="flex flex-col items-center gap-1.5 py-3 text-center"
              style={{ borderColor: writerMode ? LAB_COLORS.copper : "#2D4750" }}
            >
              <span className="font-mono text-[13px] font-black" style={{ color: LAB_COLORS.copper }}>
                ESCRITOR
              </span>
              <span className="rounded bg-[#2B1D13] px-2.5 py-0.5 font-mono text-[12px] font-bold text-[#F5C29B]">
                &amp;mut w1
              </span>
              <span className="font-sans text-[12px] text-muted">Uno exclusivo</span>
            </LabBox>
          </div>

          {t >= insegurasAt ? (
            <LabBox at={insegurasAt} tone="alert" className="w-full text-center">
              <span className="whitespace-nowrap font-mono text-[12px] font-bold text-[#FFABA6]">
                ✕ NUNCA LECTORES + ESCRITOR
              </span>
            </LabBox>
          ) : null}
        </div>
      </SpotStage>
    </>
  );
}
