import { Sfx, useClock, useCue } from "@motor/video";
import { DataCube, LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function OwnershipScene() {
  const t = useClock();
  const compilarAt = useCue("compilar");
  const ownerAt = useCue("ownership");
  const duenoAt = useCue("dueño");
  const scopeAt = useCue("scope");
  const limpiaAt = useCue("limpia");

  const compiled = t >= compilarAt;
  const cleaned = t >= limpiaAt;

  return (
    <>
      <SceneHeader kicker="LA IDEA BASE / 06" title="EL OWNERSHIP" />
      <Sfx id="switch" at={compilarAt} volume={0.3} />
      <Sfx id="pop" at={ownerAt} volume={0.3} />
      <Sfx id="blip" at={limpiaAt} volume={0.32} />

      <SpotStage>
        <div className="flex h-full w-full flex-col gap-4 pt-3">
          {/* COMPILE -> RUN bar */}
          <LabBox className="flex items-center justify-between px-4 py-3">
            <div
              className="rounded-lg border px-3 py-1.5 font-mono text-[14px] font-black"
              style={{
                borderColor: compiled ? LAB_COLORS.lime : "#2D4750",
                background: compiled ? "#1A3227" : "#0F181B",
                color: compiled ? LAB_COLORS.lime : LAB_COLORS.muted,
              }}
            >
              COMPILE {compiled ? "✓" : ""}
            </div>
            <span className="font-mono text-[16px] text-muted">→</span>
            <div className="rounded-lg border border-[#2D4750] px-3 py-1.5 font-mono text-[14px] font-bold text-muted">
              RUN
            </div>
          </LabBox>

          {/* Scope block with owner + DATA cube */}
          <LabBox at={ownerAt} tone={cleaned ? "accent" : "default"} className="flex flex-col items-center gap-3 p-4">
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-[15px] font-bold" style={{ color: LAB_COLORS.cyan }}>
                {"scope {"}
              </span>
              <span className="rounded bg-[#1A2E35] px-2 py-0.5 font-mono text-[12px] font-bold text-ink">
                {t >= duenoAt ? "1 DUEÑO ÚNICO" : "VALOR"}
              </span>
            </div>

            <div className="flex h-[150px] w-full flex-col items-center justify-center">
              {!cleaned ? (
                <DataCube label="DATA" tone="copper" size={108} at={ownerAt} floatSeed="own-cube" />
              ) : (
                <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-[#C3ED7B]/70 px-5 py-4 text-center">
                  <span className="font-mono text-[15px] font-black" style={{ color: LAB_COLORS.lime }}>
                    DROP AUTOMÁTICO ✓
                  </span>
                  <span className="font-mono text-[13px] text-muted">Sin garbage collector</span>
                </div>
              )}
            </div>

            <div className="flex w-full items-center justify-between">
              <span
                className="font-mono text-[15px] font-bold"
                style={{ color: t >= scopeAt ? LAB_COLORS.lime : LAB_COLORS.cyan }}
              >
                {"}"}
              </span>
              <span className="font-mono text-[12px] text-muted">
                {t >= scopeAt ? "FIN DEL SCOPE" : "EN USO"}
              </span>
            </div>
          </LabBox>
        </div>
      </SpotStage>
    </>
  );
}
