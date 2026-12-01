import { Sfx, useCue } from "@motor/video";
import { LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function OtrosFallosScene() {
  const bufferAt = useCue("buffer");
  const nulosAt = useCue("nulos");
  const doblesAt = useCue("dobles");
  const threadsAt = useCue("threads");

  const bugs = [
    { name: "BUFFER OVERFLOW", code: "buf[64] = overflow;", at: bufferAt },
    { name: "NULL POINTER", code: "*ptr  // 0x00", at: nulosAt },
    { name: "DOUBLE FREE", code: "free(p); free(p);", at: doblesAt },
    { name: "DATA RACE", code: "t1 += x; t2 += x;", at: threadsAt },
  ];

  return (
    <>
      <SceneHeader kicker="MÁS RIESGOS / 04" title="MÁS FALLOS DE MEMORIA" />
      <Sfx id="golpe" at={bufferAt} volume={0.28} />
      <Sfx id="blip" at={doblesAt} volume={0.28} />

      <SpotStage>
        <div className="flex h-full w-full flex-col justify-start gap-4 pt-6">
          {bugs.map((b) => (
            <LabBox key={b.name} tone="alert" at={b.at} className="flex flex-col gap-1 px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[15px] font-black tracking-wide" style={{ color: LAB_COLORS.alertTop }}>
                  {b.name}
                </span>
                <span className="rounded bg-[#E05A52]/20 px-2 py-0.5 font-mono text-[12px] font-bold text-[#FFABA6]">
                  BUG
                </span>
              </div>
              <code className="font-mono text-[13px] text-muted">{b.code}</code>
            </LabBox>
          ))}
        </div>
      </SpotStage>
    </>
  );
}
