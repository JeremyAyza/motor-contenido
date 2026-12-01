import { Logo } from "@motor/ui";
import { DrawPath, Sfx, useClock, useCue } from "@motor/video";
import { LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function GarbageCollectorScene() {
  const t = useClock();
  const javaAt = useCue("Java");
  const goAt = useCue("Go");
  const jsAt = useCue("JavaScript");
  const runtimeAt = useCue("runtime");
  const simpleAt = useCue("simple");
  const cargaAt = useCue("carga");
  const latenciaAt = useCue("latencia");

  const langs = [
    { slug: "openjdk", label: "Java", at: javaAt },
    { slug: "go", label: "Go", at: goAt },
    { slug: "dotnet", label: "C#", at: goAt + 0.35 },
    { slug: "javascript", label: "JS", at: jsAt },
  ];

  const gcState =
    t >= latenciaAt
      ? "PAUSE · STOP-THE-WORLD"
      : t >= simpleAt
        ? "LIMPIEZA AUTOMÁTICA ✓"
        : t >= runtimeAt
          ? "ESCANEANDO HEAP..."
          : "Runtime decide cuándo limpiar";

  return (
    <>
      <SceneHeader kicker="OTRO ENFOQUE / 05" title="EL GARBAGE COLLECTOR" />
      <Sfx id="pop" at={javaAt} volume={0.28} />
      <Sfx id="switch" at={runtimeAt} volume={0.3} />
      <Sfx id="blip" at={simpleAt} volume={0.25} />

      <SpotStage>
        <div className="flex h-full w-full flex-col gap-3.5 pt-3">
          {/* Garbage collector top box with live state updates between 4s and 11s */}
          <LabBox
            tone={t >= simpleAt ? "accent" : t >= runtimeAt ? "cyan" : "default"}
            className="flex flex-col items-center gap-1 py-3 text-center"
          >
            <span className="font-mono text-[16px] font-black tracking-wider text-ink">
              GARBAGE COLLECTOR
            </span>
            <span
              className="font-mono text-[12px] font-bold"
              style={{
                color: t >= latenciaAt ? LAB_COLORS.copper : t >= simpleAt ? LAB_COLORS.lime : LAB_COLORS.cyan,
              }}
            >
              {gcState}
            </span>
          </LabBox>

          {/* 4 high-level language logo chips */}
          <div className="grid grid-cols-2 gap-2.5">
            {langs.map((l) => (
              <LabBox key={l.slug} at={l.at} className="flex items-center gap-2.5 px-3 py-2">
                <Logo slug={l.slug} size={28} chip="#F5F3EC" ancla={false} />
                <span className="font-mono text-[15px] font-bold text-ink">{l.label}</span>
              </LabBox>
            ))}
          </div>

          {/* Latency box enters early at "carga", spikes draw at "latencia" */}
          <LabBox at={cargaAt} tone="default" className="flex flex-col gap-2 p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[13px] font-bold" style={{ color: LAB_COLORS.copper }}>
                PAUSAS DE GC
              </span>
              <span className="font-mono text-[12px] text-muted">LATENCIA</span>
            </div>
            <svg width={264} height={90} viewBox="0 0 264 90">
              <line x1={8} y1={72} x2={256} y2={72} stroke="#28424A" strokeWidth={1.5} />
              <DrawPath
                d="M 10 66 L 46 66 L 54 30 L 62 66 L 106 66 L 116 12 L 128 66 L 178 66 L 188 22 L 198 66 L 252 66"
                at={latenciaAt}
                dur={1.1}
                stroke={LAB_COLORS.copper}
                strokeWidth={3}
              />
            </svg>
            <span className="whitespace-nowrap font-mono text-[12px] font-bold text-muted">
              OVERHEAD EN RUNTIME · MENOS CONTROL
            </span>
          </LabBox>
        </div>
      </SpotStage>
    </>
  );
}
