import { Icono, Logo } from "@motor/ui";
import { EASE, keys, popAt, unit, useClock, useCue } from "@motor/video";
import { DarkCard, PointerCursor, SceneHeader, WhipSlide } from "./shared.tsx";

const QUERY = "Meta Ads MCP";

/**
 * Scene 5: Dark browser search typing "Meta Ads MCP", cursor clicking "Copiar enlace" and showing confirmation.
 */
export function BuscarScene() {
  const t = useClock();
  const resAt = useCue("Meta");
  const clickAt = useCue("Copia");

  const typedCount = Math.round(unit(t, 0.15, Math.max(0.55, resAt - 0.1)) * QUERY.length);
  const queryText = QUERY.slice(0, typedCount);
  const showResult = t >= resAt;
  const resPop = popAt(t, resAt);
  const clicked = t >= clickAt + 0.12;
  const copiedPop = popAt(t, clickAt + 0.15);

  const cursorX = keys(t, [
    [0, 390],
    [Math.max(0.4, clickAt - 0.5), 372],
    [clickAt, 382],
  ]);
  const cursorY = keys(t, [
    [0, 380],
    [Math.max(0.4, clickAt - 0.5), 348],
    [clickAt, 318],
  ]);
  const clicking = t >= clickAt && t <= clickAt + 0.14;

  return (
    <div className="flex flex-1 flex-col items-center pt-3">
      <SceneHeader prefix="BUSCAS Y" highlight="COPIAS" size={44} />

      <div className="my-auto w-[444px] pb-4">
        <WhipSlide dur={0.2}>
          <div className="relative w-full">
            <DarkCard className="overflow-hidden p-6">
              {/* Window traffic dots */}
              <div className="mb-5 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="size-3 rounded-full bg-[#2B373B]" />
                  <span className="size-3 rounded-full bg-[#2B373B]" />
                  <span className="size-3 rounded-full bg-[#2B373B]" />
                </div>
                <span className="font-mono text-[12px] text-[#B2C4C7]">Ejemplo ilustrativo</span>
              </div>

              {/* Google search input */}
              <div className="flex items-center gap-3 rounded-full border border-accent/60 bg-[#0B1012] px-4 py-3.5">
                <Logo slug="google" size={24} ancla={false} />
                <Icono name="search" size={18} strokeWidth={2.2} ancla={false} className="text-muted" />
                <span className="font-sans text-[20px] font-medium text-ink">
                  {queryText}
                  {t < resAt ? <span className="ml-0.5 inline-block h-5 w-[2px] bg-accent align-middle" /> : null}
                </span>
              </div>

              {/* Search result card */}
              {showResult ? (
                <div
                  className="mt-5 rounded-xl border border-[#233236] bg-[#0D1315] p-5"
                  style={{
                    transform: `translateY(${(1 - Math.min(1, resPop)) * 18}px)`,
                    opacity: Math.min(1, resPop * 2),
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <Logo slug="meta" size={22} ancla={false} />
                    <span className="font-mono text-[14px] text-muted">mcp.facebook.com &gt; ads</span>
                  </div>
                  <p className="mt-2.5 font-display text-[22px] font-bold leading-snug text-ink">
                    Meta Ads MCP · Conecta tu cuenta
                  </p>
                  <p className="mt-1.5 text-[14px] text-muted">
                    Conector oficial para gestionar campañas y métricas en Claude.
                  </p>
                  <div className="mt-4 flex justify-end">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-sans text-[15px] font-bold"
                      style={{
                        backgroundColor: clicked ? "#26E0CE" : "#123434",
                        color: clicked ? "#061414" : "#26E0CE",
                        border: "1px solid #26E0CE",
                      }}
                    >
                      {clicked ? "Copiado" : "Copiar enlace"}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mt-5 h-[176px] rounded-xl border border-dashed border-[#1E292C]" />
              )}

              {/* Subtle muted secondary placeholder result for vertical balance */}
              <div className="mt-4 rounded-xl border border-[#1B2528] bg-[#0B1012]/70 p-4 opacity-55">
                <div className="h-2.5 w-32 rounded-full bg-[#243236]" />
                <div className="mt-2.5 h-3 w-64 rounded-full bg-[#1F2C30]" />
              </div>
            </DarkCard>

            {/* Animated cursor */}
            <PointerCursor x={cursorX} y={cursorY} clicking={clicking} />

            {/* Confirmation pill */}
            {clicked ? (
              <div
                data-ui
                className="mt-5 flex justify-center"
                style={{ transform: `scale(${copiedPop})`, opacity: Math.min(1, copiedPop * 2) }}
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-[#131A1C] px-5 py-2.5 ring-1 ring-accent/60">
                  <span className="flex size-5 items-center justify-center rounded-full bg-accent text-accent-ink">
                    <Icono name="check" size={14} strokeWidth={3} ancla={false} />
                  </span>
                  <span className="font-sans text-[16px] font-bold text-ink">Enlace copiado</span>
                </div>
              </div>
            ) : (
              <div className="mt-5 h-[44px]" />
            )}
          </div>
        </WhipSlide>
      </div>
    </div>
  );
}
