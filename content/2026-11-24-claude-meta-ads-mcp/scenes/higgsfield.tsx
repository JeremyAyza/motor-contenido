import { Logo } from "@motor/ui";
import { Stamp, popAt, unit, useClock, useCue } from "@motor/video";
import { DarkCard, SceneHeader, WhipSlide } from "./shared.tsx";

const AD_CREATIVES = [
  { tag: "DEMO", accent: "#26E0CE", kind: "card" },
  { tag: "HOOK", accent: "#D97757", kind: "split" },
  { tag: "PROBAR", accent: "#26E0CE", kind: "video" },
  { tag: "OFERTA", accent: "#60A5FA", kind: "card" },
  { tag: "CASO", accent: "#26E0CE", kind: "split" },
  { tag: "GUÍA", accent: "#D97757", kind: "video" },
  { tag: "ANTES", accent: "#60A5FA", kind: "card" },
  { tag: "VER", accent: "#26E0CE", kind: "split" },
  { tag: "NUEVO", accent: "#D97757", kind: "video" },
  { tag: "LISTO", accent: "#26E0CE", kind: "card" },
] as const;

/**
 * Scene 8: Higgsfield + Claude generates 10 ad creatives in a 2x5 grid, then assembles a published Meta Ads campaign bar.
 */
export function HiggsfieldScene() {
  const t = useClock();
  const gridAt = useCue("diez");
  const campaignAt = useCue("arma");
  const inCampaign = t >= campaignAt;

  const filledSlots = Math.round(unit(t, campaignAt + 0.06, 0.38) * 10);
  const stampAt = campaignAt + 0.4;

  return (
    <div className="flex flex-1 flex-col items-center pt-3">
      <SceneHeader
        prefix={inCampaign ? "CAMPAÑA" : undefined}
        highlight={inCampaign ? "ENTERA" : "10 ANUNCIOS"}
        suffix={inCampaign ? undefined : "LISTOS"}
        size={42}
      />

      <div className="my-auto flex w-full flex-col items-center pb-4">
        <WhipSlide dur={0.2}>
          {/* Header: higgsfield + Claude with crisp 1-line workflow bridge */}
          <div data-ui className="flex flex-col items-center">
            <div className="flex items-center justify-center gap-3">
              <span className="font-display text-[28px] font-black tracking-tight text-ink">higgsfield</span>
              <span className="font-display text-[28px] font-black text-accent">+</span>
              <div className="flex items-center gap-2">
                <Logo slug="claude" size={26} ancla={false} />
                <span className="font-display text-[26px] font-black text-ink">Claude</span>
              </div>
            </div>
            <p className="mt-1.5 font-mono text-[13px] text-[#B2C4C7]">
              Genera creatividades y las pasa al conector MCP
            </p>
          </div>

          {/* Phase 1: 2x5 ad creative miniature layouts */}
          {!inCampaign ? (
            <div data-ui className="mt-6 grid w-[444px] grid-cols-5 gap-3.5">
              {AD_CREATIVES.map((ad, idx) => {
                const cardAt = 0.08 + idx * 0.07;
                const p = popAt(t, cardAt);
                if (t < cardAt) return <div key={idx} className="h-[158px] rounded-xl border border-[#1B2629] bg-[#0D1315]" />;
                return (
                  <div
                    key={idx}
                    className="flex h-[158px] flex-col justify-between rounded-xl border border-[#243438] bg-[#131A1C] p-2.5"
                    style={{
                      transform: `scale(${Math.min(1.06, p)})`,
                      opacity: Math.min(1, p * 2),
                    }}
                  >
                    {/* Top micro headline bar */}
                    <div className="space-y-1">
                      <span className="block h-1.5 w-4/5 rounded-full bg-[#DCE6E7]" />
                      <span className="block h-1.5 w-1/2 rounded-full bg-[#4A6166]" />
                    </div>
                    {/* Distinct ad media frame */}
                    <div className="flex h-[68px] w-full items-center justify-center rounded-lg bg-[#0A0F11] ring-1 ring-white/5">
                      {ad.kind === "video" ? (
                        <span
                          className="flex size-8 items-center justify-center rounded-full"
                          style={{ backgroundColor: `${ad.accent}25`, border: `1.5px solid ${ad.accent}` }}
                        >
                          <span
                            className="ml-0.5 block size-0 border-y-[5px] border-l-[8px] border-y-transparent"
                            style={{ borderLeftColor: ad.accent }}
                          />
                        </span>
                      ) : ad.kind === "split" ? (
                        <div className="flex h-10 w-12 gap-1">
                          <span className="h-full flex-1 rounded bg-[#27383C]" />
                          <span className="h-full flex-1 rounded" style={{ backgroundColor: ad.accent }} />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5">
                          <span className="size-6 rounded-md" style={{ backgroundColor: ad.accent }} />
                          <span className="h-1.5 w-9 rounded-full bg-[#DCE6E7]/70" />
                        </div>
                      )}
                    </div>
                    {/* Miniature CTA pill */}
                    <div
                      className="rounded-md py-1 text-center font-mono text-[12px] font-bold leading-none text-[#061414]"
                      style={{ backgroundColor: ad.accent }}
                    >
                      {ad.tag}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Phase 2: Campaign bar with 10 slots + summary + PUBLICADA stamp */
            <div className="relative mt-7 w-[444px]">
              <DarkCard active className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Logo slug="meta" size={24} ancla={false} />
                    <span className="font-display text-[21px] font-bold text-ink">Campaña · Meta Ads</span>
                  </div>
                  <span className="rounded-full bg-accent/15 px-3 py-1 font-mono text-[14px] font-bold text-accent">
                    {filledSlots}/10
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-5 gap-2.5">
                  {Array.from({ length: 10 }).map((_, i) => {
                    const lit = i < filledSlots;
                    return (
                      <div
                        key={i}
                        className="flex h-16 flex-col items-center justify-between rounded-lg p-2"
                        style={{
                          backgroundColor: lit ? "#123434" : "#0B1012",
                          border: lit ? "1.5px solid #26E0CE" : "1px solid #1E282B",
                        }}
                      >
                        <span className="size-4 rounded-full" style={{ backgroundColor: lit ? "#F4F7F7" : "#253135" }} />
                        <span className="h-2 w-full rounded-full" style={{ backgroundColor: lit ? "#26E0CE" : "#253135" }} />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#1F2C30] pt-4 font-mono text-[13px] text-[#B2C4C7]">
                  <span>10 creatividades activas</span>
                  <span className="font-semibold text-accent">Ejemplo ilustrativo</span>
                </div>
              </DarkCard>

              <Stamp at={stampAt} x={324} y={178} rotate={-7} size={34} fill="#090C0C">
                PUBLICADA
              </Stamp>
            </div>
          )}
        </WhipSlide>
      </div>
    </div>
  );
}
