import { Icono, Logo } from "@motor/ui";
import { popAt, useClock, useCue } from "@motor/video";
import { DarkCard, SceneHeader, WhipSlide } from "./shared.tsx";

/**
 * Scene 2: Claude parent pill sends pulsing cyan nodes down into the Meta Ads card, turning it Connected.
 */
export function ConectaScene() {
  const t = useClock();
  const dotsAt = useCue("cuenta");
  const connectedAt = useCue("Directo");
  const connected = t >= connectedAt;
  const claudePop = popAt(t, 0.05);
  const cardPop = popAt(t, Math.max(0.2, dotsAt - 0.15));

  return (
    <div className="flex flex-1 flex-col items-center pt-3">
      <SceneHeader prefix="CONECTAS TU" highlight="CUENTA" size={44} />

      <div className="my-auto flex w-full flex-col items-center pb-4">
        <WhipSlide dur={0.2}>
          <div className="flex flex-col items-center">
            {/* Claude pill */}
            <div
              data-ui
              className="flex items-center gap-3.5 rounded-full bg-[#131A1C] px-8 py-4 ring-1 ring-[#2B373B]"
              style={{ transform: `scale(${claudePop})`, boxShadow: "0 10px 28px rgba(0,0,0,0.4)" }}
            >
              <Logo slug="claude" size={30} ancla={false} />
              <span className="font-display text-[26px] font-black text-ink">Claude</span>
            </div>

            {/* Cascading cyan dots */}
            <div className="my-5 flex flex-col items-center gap-3.5">
              {[0, 1, 2, 3, 4].map((idx) => {
                const lit = t >= dotsAt + idx * 0.1;
                return (
                  <span
                    key={idx}
                    className="block size-3.5 rounded-full transition-colors"
                    style={{
                      backgroundColor: lit ? "#26E0CE" : "#243033",
                      boxShadow: lit ? "0 0 12px rgba(38,224,206,0.7)" : "none",
                      transform: `scale(${lit ? popAt(t, dotsAt + idx * 0.1) : 0.7})`,
                    }}
                  />
                );
              })}
            </div>

            {/* Meta Ads target card turning from dashed to solid connected */}
            <div style={{ transform: `scale(${Math.max(0.85, cardPop)})`, opacity: Math.min(1, cardPop * 2) }}>
              <DarkCard active={connected} dashed={!connected} className="relative w-[390px] px-7 py-7">
                {connected ? (
                  <div
                    className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3.5 py-1.5 text-accent ring-1 ring-accent/50"
                    style={{ transform: `scale(${popAt(t, connectedAt)})` }}
                  >
                    <Icono name="check" size={16} strokeWidth={2.5} ancla={false} />
                    <span className="font-mono text-[13px] font-bold uppercase tracking-wider">Conectado</span>
                  </div>
                ) : (
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#1B2528] px-3.5 py-1.5 text-muted">
                    <span className="font-mono text-[13px] font-bold uppercase tracking-wider">Esperando enlace</span>
                  </div>
                )}

                <div className="flex items-center gap-4">
                  <div className="flex size-[60px] items-center justify-center rounded-2xl bg-[#0D1214] ring-1 ring-white/10">
                    <Logo slug="meta" size={38} ancla={false} />
                  </div>
                  <div>
                    <p className="font-display text-[28px] font-black leading-tight text-ink">Meta Ads</p>
                    <p className="font-mono text-[16px] text-muted">tu_cuenta</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#202B2E] pt-4 font-mono text-[13px] text-muted">
                  <span>Permisos: campañas · métricas</span>
                  <span className={connected ? "font-bold text-accent" : "text-muted"}>{connected ? "MCP OK" : "..."}</span>
                </div>
              </DarkCard>
            </div>
          </div>
        </WhipSlide>
      </div>
    </div>
  );
}
