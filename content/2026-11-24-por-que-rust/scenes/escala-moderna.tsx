import { Sfx, useClock, useCue } from "@motor/video";
import { DataCube, LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function EscalaModernaScene() {
  const t = useClock();
  const paraleloAt = useCue("paralelo");
  const cpusAt = useCue("CPUs");
  const cloudAt = useCue("cloud");
  const seguraAt = useCue("segura");

  const gridReady = t >= cpusAt;

  return (
    <>
      <SceneHeader kicker="POR QUÉ HOY / 10" title="ESCALA EN PARALELO" />
      <Sfx id="pop" at={paraleloAt} volume={0.28} />
      <Sfx id="blip" at={seguraAt} volume={0.3} />

      <SpotStage>
        <div className="flex h-full w-full flex-col items-center gap-4 pt-3">
          {/* Parallel CPU rails */}
          <div className="grid w-full grid-cols-4 gap-2">
            {["CPU 1", "CPU 2", "CPU 3", "CPU 4"].map((cpu, i) => (
              <LabBox key={cpu} at={paraleloAt + i * 0.12} tone="cyan" className="px-1 py-1.5 text-center">
                <span className="font-mono text-[12px] font-bold">{cpu}</span>
              </LabBox>
            ))}
          </div>

          {/* Single cube multiplying to 2x2 parallel grid */}
          {!gridReady ? (
            <div className="flex h-[210px] items-center justify-center">
              <DataCube label="DATA" tone="copper" size={116} at={0} floatSeed="scale-1" />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 py-2">
              <DataCube label="SYNC" tone="lime" size={92} at={cpusAt} floatSeed="s1" />
              <DataCube label="SAFE" tone="copper" size={92} at={cpusAt + 0.12} floatSeed="s2" />
              <DataCube label="FAST" tone="copper" size={92} at={cloudAt} floatSeed="s3" />
              <DataCube label="SCALE" tone="lime" size={92} at={cloudAt + 0.12} floatSeed="s4" />
            </div>
          )}

          {t >= seguraAt ? (
            <LabBox at={seguraAt} tone="accent" className="w-full text-center">
              <span className="font-mono text-[14px] font-black tracking-wide" style={{ color: LAB_COLORS.lime }}>
                VELOCIDAD + MEMORIA SEGURA
              </span>
            </LabBox>
          ) : null}
        </div>
      </SpotStage>
    </>
  );
}
