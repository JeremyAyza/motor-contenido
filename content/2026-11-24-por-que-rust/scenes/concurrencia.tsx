import { Sfx, Stamp, useClock, useCue } from "@motor/video";
import { DataCube, LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function ConcurrenciaScene() {
  const t = useClock();
  const threadsAt = useCue("threads");
  const editarAt = useCue("editar");
  const rechazaAt = useCue("rechaza");
  const compAt = useCue("compilación");

  const collision = t >= editarAt;
  const rejected = t >= rechazaAt;

  return (
    <>
      <SceneHeader kicker="CONCURRENCIA / 08" title="CERO DATA RACES" />
      <Sfx id="pop" at={threadsAt} volume={0.28} />
      <Sfx id="golpe" at={rechazaAt} volume={0.35} />

      <SpotStage>
        <div className="relative flex h-full w-full flex-col items-center justify-start gap-3 pt-2">
          {/* Two competing threads */}
          <div className="grid w-full grid-cols-2 gap-3">
            <LabBox at={threadsAt} tone={collision ? "alert" : "cyan"} className="text-center">
              <span className="font-mono text-[14px] font-bold">THREAD 1</span>
            </LabBox>
            <LabBox at={threadsAt} tone={collision ? "alert" : "cyan"} className="text-center">
              <span className="font-mono text-[14px] font-bold">THREAD 2</span>
            </LabBox>
          </div>

          {/* Collision arrows */}
          <svg aria-hidden width={260} height={40} viewBox="0 0 260 40">
            <path d="M 55 4 L 122 36" stroke={collision ? LAB_COLORS.alert : LAB_COLORS.cyan} strokeWidth={3} fill="none" />
            <path d="M 205 4 L 138 36" stroke={collision ? LAB_COLORS.alert : LAB_COLORS.cyan} strokeWidth={3} fill="none" />
          </svg>

          {/* Data cube stays completely uncovered */}
          <DataCube label={collision ? "DATA RACE" : "DATA"} tone={collision ? "alert" : "copper"} size={98} at={0} />

          {/* Dedicated slot below the cube for the stamp — inside 36px margin and never hides the cube */}
          <div className="relative flex h-[54px] w-full items-center justify-center">
            {rejected ? (
              <Stamp at={rechazaAt} x={154} y={27} color="#E05A52" rotate={-4} size={22} fill="#0F181B">
                NO COMPILA
              </Stamp>
            ) : null}
          </div>

          {/* Compile blocks bug before runtime */}
          {t >= compAt ? (
            <LabBox at={compAt} tone="accent" className="flex w-full items-center justify-between px-4 py-2.5">
              <span className="font-mono text-[14px] font-black" style={{ color: LAB_COLORS.lime }}>
                COMPILE ✓
              </span>
              <span className="font-mono text-[13px] text-muted">BUG BLOQUEADO</span>
              <span className="font-mono text-[14px] font-bold text-muted">RUN</span>
            </LabBox>
          ) : null}
        </div>
      </SpotStage>
    </>
  );
}
