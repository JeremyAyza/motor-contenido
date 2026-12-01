import { Sfx, useClock, useCue } from "@motor/video";
import { LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

const CELLS = ["00", "01", "02", "03", "04", "05", "06", "07"];

export function BajoNivelScene() {
  const t = useClock();
  const ramAt = useCue("RAM");
  const cpuAt = useCue("CPU");
  const sistemasAt = useCue("sistemas");
  const basesAt = useCue("bases");
  const navAt = useCue("navegadores");
  const juegosAt = useCue("juegos");

  const activeCells = t < ramAt ? 2 : Math.min(8, 2 + Math.floor((t - ramAt) * 5));
  const cards = [
    { label: "SISTEMAS OS", sub: "Kernel", at: sistemasAt },
    { label: "BASES DE DATOS", sub: "SQL / KV", at: basesAt },
    { label: "NAVEGADORES", sub: "Render", at: navAt },
    { label: "MOTORES 3D", sub: "Física", at: juegosAt },
  ];

  return (
    <>
      <SceneHeader kicker="BAJO NIVEL / 02" title="CONTROL DE BAJO NIVEL" />
      <Sfx id="blip" at={ramAt} volume={0.28} />
      <Sfx id="pop" at={sistemasAt} volume={0.28} />

      <SpotStage>
        <div className="flex h-full w-full flex-col justify-center gap-5 pb-4">
          <LabBox className="flex flex-col gap-3 p-3.5">
            <div className="flex items-center justify-between">
              <span className="whitespace-nowrap font-mono text-[13px] font-bold tracking-wider" style={{ color: LAB_COLORS.cyan }}>
                C / C++ · RAM DIRECTA
              </span>
              <span
                className="rounded px-2 py-0.5 font-mono text-[12px] font-bold"
                style={{
                  background: t >= cpuAt ? LAB_COLORS.copper : "#1D3239",
                  color: t >= cpuAt ? "#0F181B" : LAB_COLORS.muted,
                }}
              >
                CPU + HW
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {CELLS.map((cell, i) => {
                const lit = i < activeCells;
                return (
                  <div
                    key={cell}
                    className="flex h-10 items-center justify-center rounded-md border font-mono text-[14px] font-bold"
                    style={{
                      borderColor: lit ? LAB_COLORS.lime : "#263F47",
                      background: lit ? "#1B332D" : "#0E1A1D",
                      color: lit ? LAB_COLORS.lime : LAB_COLORS.muted,
                    }}
                  >
                    {cell}
                  </div>
                );
              })}
            </div>
          </LabBox>

          <div className="flex flex-col gap-2.5">
            {cards.map((c) => (
              <LabBox key={c.label} at={c.at} className="flex items-center justify-between px-3.5 py-2.5">
                <span className="whitespace-nowrap font-mono text-[14px] font-bold text-ink">{c.label}</span>
                <span className="whitespace-nowrap font-sans text-[13px] text-muted">{c.sub}</span>
              </LabBox>
            ))}
          </div>
        </div>
      </SpotStage>
    </>
  );
}
