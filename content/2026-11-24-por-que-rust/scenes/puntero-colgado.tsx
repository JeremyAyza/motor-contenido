import { DrawPath, Sfx, Tag, useClock, useCue } from "@motor/video";
import { DataCube, LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function PunteroColgadoScene() {
  const t = useClock();
  const heapAt = useCue("heap");
  const punteroAt = useCue("puntero");
  const liberaAt = useCue("libera");
  const falloAt = useCue("fallo");
  const prodAt = useCue("producción");

  const freed = t >= liberaAt;
  const broken = t >= falloAt;

  return (
    <>
      <SceneHeader kicker="FALLO DE MEMORIA / 03" title="EL PUNTERO COLGADO" />
      <Sfx id="pop" at={heapAt} volume={0.3} />
      <Sfx id="golpe" at={liberaAt} volume={0.35} />
      <Sfx id="blip" at={falloAt} volume={0.35} />

      <SpotStage>
        <div className="relative flex h-full w-full flex-col items-center justify-start pt-4">
          {/* Alert banner */}
          {broken ? (
            <LabBox tone="alert" at={falloAt} className="mb-3 w-full text-center">
              <span className="whitespace-nowrap font-mono text-[13px] font-black tracking-wide text-[#FF9C96]">
                INVALID ACCESS · USE AFTER FREE
              </span>
            </LabBox>
          ) : (
            <div className="mb-3 h-[40px]" />
          )}

          {/* HEAP dashed region */}
          <div
            data-ui
            className="relative flex h-[230px] w-[280px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-4"
            style={{
              borderColor: freed ? LAB_COLORS.alert : t >= 0.8 ? LAB_COLORS.copper : "#314F58",
              background: freed ? "rgba(224,90,82,0.08)" : "rgba(17,32,36,0.55)",
            }}
          >
            <span
              className="absolute left-3.5 top-2.5 font-mono text-[13px] font-bold tracking-wider"
              style={{ color: freed ? LAB_COLORS.alert : LAB_COLORS.muted }}
            >
              {freed ? "HEAP · MEMORIA LIBERADA" : "HEAP · 0x40"}
            </span>

            {t < heapAt ? (
              <span className="font-mono text-[14px] font-bold tracking-wider text-muted" style={{ opacity: t >= 0.6 ? 0.85 : 0.35 }}>
                [ BLOQUE RESERVADO ]
              </span>
            ) : null}

            <DataCube
              label={freed ? "FREED" : "DATA"}
              tone={freed ? "alert" : "copper"}
              size={112}
              at={heapAt}
              floatSeed="heap-cube"
            />
          </div>

          {/* Pointer cable connecting pointer node to cube */}
          <svg aria-hidden width={280} height={84} viewBox="0 0 280 84" className="overflow-visible">
            <DrawPath
              d="M 140 78 L 140 8"
              at={punteroAt}
              dur={0.45}
              stroke={broken ? LAB_COLORS.alert : LAB_COLORS.cyan}
              strokeWidth={3.5}
              strokeDasharray={freed ? "7 6" : undefined}
            />
            {t >= punteroAt + 0.4 ? (
              <polygon
                points="140,2 132,16 148,16"
                fill={broken ? LAB_COLORS.alert : LAB_COLORS.cyan}
              />
            ) : null}
          </svg>

          {/* Live pointer badge */}
          <LabBox at={punteroAt} tone={broken ? "alert" : "cyan"} className="flex w-[220px] items-center justify-between px-4 py-2.5">
            <span className="font-mono text-[15px] font-bold">pointer</span>
            <span className="font-mono text-[13px]" style={{ color: broken ? "#FF9C96" : LAB_COLORS.cyan }}>
              {freed ? "→ 0x40 (?)" : "→ 0x40"}
            </span>
          </LabBox>

          {t >= prodAt ? (
            <div className="relative mt-4 h-10 w-full">
              <Tag at={prodAt} x={154} y={20} color="#C93B34">
                FALLA EN PRODUCCIÓN
              </Tag>
            </div>
          ) : null}
        </div>
      </SpotStage>
    </>
  );
}
