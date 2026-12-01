import { Logo } from "@motor/ui";
import { Sfx, useClock, useCue } from "@motor/video";
import { LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function CierreScene() {
  const t = useClock();
  const progAt = useCue("programador");
  const runtimeAt = useCue("runtime");
  const compAt = useCue("compilador");
  const pelearAt = useCue("pelear");

  const showCta = t >= pelearAt;

  return (
    <>
      <SceneHeader
        kicker={showCta ? "DEBATE / 12" : "RESUMEN / 12"}
        title={showCta ? "¿VALE LA PENA RUST?" : "COMPRUEBA ANTES DE CORRER"}
      />
      <Sfx id="blip" at={progAt} volume={0.28} />
      <Sfx id="golpe" at={compAt} volume={0.34} />
      <Sfx id="pop" at={pelearAt} volume={0.3} />

      <SpotStage>
        <div className="flex h-full w-full flex-col gap-3.5 pt-3">
          {/* 3-model comparison table */}
          <LabBox at={0.15} className="flex items-center justify-between px-4 py-3" style={{ borderColor: t >= progAt ? LAB_COLORS.copper : "#2D4750" }}>
            <span className="font-mono text-[14px] font-bold text-muted">C / C++</span>
            <span className="font-mono text-[14px] font-bold text-ink">PROGRAMADOR</span>
          </LabBox>

          <LabBox at={runtimeAt} tone="cyan" className="flex items-center justify-between px-4 py-3">
            <span className="font-mono text-[14px] font-bold" style={{ color: LAB_COLORS.cyan }}>
              JAVA / GO / JS
            </span>
            <span className="font-mono text-[14px] font-bold text-ink">RUNTIME (GC)</span>
          </LabBox>

          <LabBox at={compAt} tone="accent" className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <Logo slug="rust" size={24} chip="#F5F3EC" ancla={false} />
              <span className="font-mono text-[15px] font-black" style={{ color: LAB_COLORS.lime }}>
                RUST
              </span>
            </div>
            <span className="font-mono text-[14px] font-black" style={{ color: LAB_COLORS.lime }}>
              COMPILADOR ✓
            </span>
          </LabBox>

          {/* Debate CTA card */}
          {showCta ? (
            <LabBox at={pelearAt} tone="accent" className="mt-2 flex flex-col gap-2 p-4">
              <span className="font-mono text-[12px] font-bold tracking-wider" style={{ color: LAB_COLORS.copper }}>
                TU TURNO
              </span>
              <p className="font-sans text-[19px] font-extrabold leading-snug text-ink">
                ¿Vale la pena el borrow checker o basta con Go / TypeScript?
              </p>
              <span className="font-mono text-[14px] font-black" style={{ color: LAB_COLORS.lime }}>
                Te leo en comentarios ↓
              </span>
            </LabBox>
          ) : null}
        </div>
      </SpotStage>
    </>
  );
}
