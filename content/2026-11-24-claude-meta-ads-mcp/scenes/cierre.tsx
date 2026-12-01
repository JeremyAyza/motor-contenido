import { Icono } from "@motor/ui";
import { popAt, unit, useClock, useCue } from "@motor/video";
import { DarkCard, SceneHeader, WhipSlide } from "./shared.tsx";

const SAMPLE_REPLY = "SOLO MÉTRICAS";

/**
 * Scene 9 (CTA): Two balanced debate cards (SOLO MÉTRICAS vs PILOTO AUTOMÁTICO) above an animated comment box,
 * staying neutral once the debate prompt starts and moving continuously until the end.
 */
export function CierreScene() {
  const t = useClock();
  const leftAt = useCue("lectura");
  const commentAt = useCue("Comenta");
  const metricasAt = useCue("métricas");
  const pilotoAt = useCue("Piloto");

  // Highlight tracks each option as spoken, then leaves both equal and balanced for the viewer's choice
  const bothNeutral = (t >= commentAt && t < metricasAt) || t >= pilotoAt + 0.85;
  const optLeftActive = (t >= leftAt && t < commentAt) || (t >= metricasAt && t < pilotoAt);
  const optRightActive = t < leftAt || (t >= pilotoAt && t < pilotoAt + 0.85);

  const cardPop = Math.min(1, popAt(t, 0.08));
  const boxPop = Math.min(1, popAt(t, Math.max(0.15, commentAt - 0.1)));
  const typedLen = Math.round(unit(t, commentAt + 0.25, 1.45) * SAMPLE_REPLY.length);
  const pulseSend = t >= commentAt + 1.8 ? 1 + Math.sin((t - commentAt) * 8) * 0.08 : 1;

  return (
    <div className="flex flex-1 flex-col items-center pt-3">
      <SceneHeader prefix="¿HASTA" highlight="DÓNDE?" size={44} />

      <div className="my-auto w-[424px] pb-4">
        <WhipSlide dur={0.18}>
          <div
            data-ui
            className="flex w-full flex-col gap-3.5"
            style={{ transform: `scale(${Math.max(0.94, cardPop)})`, opacity: Math.min(1, cardPop * 2) }}
          >
            {/* Two neutral posture options */}
            <div className="grid grid-cols-2 gap-3">
              <DarkCard active={bothNeutral || optLeftActive} className="flex flex-col items-center p-4 text-center">
                <div
                  className="flex size-11 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: optLeftActive ? "#26E0CE" : "#1B2528",
                    color: optLeftActive ? "#061414" : "#26E0CE",
                  }}
                >
                  <Icono name="eye" size={22} strokeWidth={2.2} ancla={false} />
                </div>
                <p className="mt-2.5 font-display text-[17px] font-black leading-tight text-ink">
                  SOLO MÉTRICAS
                </p>
                <p className="mt-1 text-[13px] text-[#B2C4C7]">Lectura y alertas</p>
              </DarkCard>

              <DarkCard active={bothNeutral || optRightActive} className="flex flex-col items-center p-4 text-center">
                <div
                  className="flex size-11 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: optRightActive ? "#26E0CE" : "#1B2528",
                    color: optRightActive ? "#061414" : "#26E0CE",
                  }}
                >
                  <Icono name="zap" size={22} strokeWidth={2.2} ancla={false} />
                </div>
                <p className="mt-2.5 font-display text-[17px] font-black leading-tight text-ink">
                  PILOTO AUTOMÁTICO
                </p>
                <p className="mt-1 text-[13px] text-[#B2C4C7]">Crear y lanzar</p>
              </DarkCard>
            </div>

            {/* Animated comment invitation bar */}
            <div style={{ transform: `scale(${Math.max(0.92, boxPop)})` }}>
              <DarkCard active={t >= commentAt} className="px-4 py-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#B2C4C7]">Comentarios</p>
                  {t >= commentAt + 1.8 ? (
                    <span className="font-mono text-[12px] font-bold text-accent">Tu turno</span>
                  ) : null}
                </div>
                <div className="mt-2 flex items-center justify-between rounded-full bg-[#0B1012] px-4 py-2.5 ring-1 ring-accent/50">
                  <span className="text-[15px] font-medium text-ink">
                    {t >= commentAt + 0.25 ? (
                      <>
                        <span>{SAMPLE_REPLY.slice(0, typedLen)}</span>
                        <span className="ml-0.5 inline-block h-4 w-[2px] bg-accent align-middle" />
                      </>
                    ) : (
                      "Escribe tu elección aquí..."
                    )}
                  </span>
                  <span
                    className="flex size-7 items-center justify-center rounded-full bg-accent text-accent-ink"
                    style={{ transform: `scale(${pulseSend})` }}
                  >
                    <Icono name="send" size={14} strokeWidth={2.5} ancla={false} />
                  </span>
                </div>
              </DarkCard>
            </div>
          </div>
        </WhipSlide>
      </div>
    </div>
  );
}
