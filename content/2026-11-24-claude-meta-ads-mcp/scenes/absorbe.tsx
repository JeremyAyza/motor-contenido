import { Logo } from "@motor/ui";
import { EASE, bump, popAt, unit, useClock, useCue } from "@motor/video";
import { DarkCard } from "./shared.tsx";

/**
 * Scene 1 (Hook): Claude absorbs a clean Meta Ads card into its workspace without cutting any logo.
 * Hook text "Claude ya controla Meta Ads" is 100% visible at frame 0 inside the center 3:4 grid crop.
 */
export function AbsorbeScene() {
  const t = useClock();
  const lockAt = useCue("controla");
  const absorb = EASE.inOut(unit(t, Math.max(0.15, lockAt - 0.35), 0.5));
  const flash = bump(t, lockAt + 0.05, 0.28);
  const pulse = 1 + Math.sin(t * 5) * 0.025;
  const metaX = 48 * (1 - absorb);
  const metaScale = 1 - 0.1 * absorb;
  const locked = t >= lockAt + 0.1;

  return (
    <div className="relative flex flex-1 flex-col items-center pt-4">
      {/* Hook headline in two balanced lines: META ADS stays unbroken on line 2 */}
      <h2 className="text-center font-display font-black uppercase leading-[1.0] tracking-tight text-ink">
        <span className="block whitespace-nowrap text-[34px]">Claude ya controla</span>
        <span
          className="mt-1 block whitespace-nowrap text-[52px] text-accent"
          style={{ textShadow: "0 0 26px rgba(38,224,206,0.45)" }}
        >
          Meta Ads
        </span>
      </h2>

      {/* Moving absorption composition positioned cleanly above bottom-left avatar */}
      <div className="relative mt-7 flex h-[320px] w-full items-center justify-center">
        {/* Flash ring on lock */}
        {flash > 0.02 ? (
          <div
            className="pointer-events-none absolute rounded-full border-2 border-accent"
            style={{
              width: 240 + flash * 120,
              height: 240 + flash * 120,
              opacity: flash * 0.75,
            }}
          />
        ) : null}

        {/* Claude main workspace capsule (moving from frame 0) */}
        <div
          data-ui
          className="relative flex w-[416px] flex-col gap-4 rounded-3xl bg-[#131A1C] px-6 py-6"
          style={{
            border: locked ? "2px solid #26E0CE" : "1.5px solid #2A383C",
            boxShadow: locked ? "0 0 38px rgba(38,224,206,0.24)" : "0 14px 36px rgba(0,0,0,0.45)",
            transform: `translateX(${-14 * (1 - absorb)}px) scale(${pulse})`,
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex size-[62px] items-center justify-center rounded-2xl bg-[#1D2528] ring-1 ring-white/10">
                <Logo slug="claude" size={38} ancla />
              </div>
              <div>
                <p className="font-display text-[23px] font-black leading-none text-ink">Claude</p>
                <p className="mt-1 font-mono text-[14px] text-accent">
                  {locked ? "CONTROL ACTIVO" : "CONECTANDO..."}
                </p>
              </div>
            </div>

            {/* Clean Meta Ads card pulled right inside the Claude capsule */}
            <div
              className="flex items-center gap-2 rounded-2xl bg-[#0D1214] px-3.5 py-3"
              style={{
                border: locked ? "1.5px solid #26E0CE" : "1.5px solid #263236",
                transform: `translateX(${metaX}px) scale(${metaScale})`,
              }}
            >
              <Logo slug="meta" size={28} ancla={false} />
              <div>
                <p className="text-[15px] font-bold leading-none text-ink">Meta Ads</p>
                <p className="mt-0.5 font-mono text-[12px] text-[#B2C4C7]">MCP</p>
              </div>
            </div>
          </div>

          {/* Crisp capability chips so the frame 0 card feels substantial in the 3:4 grid crop */}
          <div className="grid grid-cols-3 gap-2 border-t border-[#202C30] pt-3.5 text-center font-mono text-[12px] font-semibold">
            <span className="rounded-lg bg-[#0D1315] py-1.5 text-[#B2C4C7]">Campañas</span>
            <span className="rounded-lg bg-[#0D1315] py-1.5 text-[#B2C4C7]">Anuncios</span>
            <span className="rounded-lg bg-[#0D1315] py-1.5 text-[#B2C4C7]">Métricas</span>
          </div>
        </div>

        {/* Status badge popping under the unified card */}
        {locked ? (
          <DarkCard
            active
            className="absolute bottom-1 flex items-center gap-2 px-4 py-2"
          >
            <span
              className="size-2.5 rounded-full bg-accent"
              style={{ transform: `scale(${popAt(t, lockAt + 0.1)})` }}
            />
            <span className="font-mono text-[14px] font-bold uppercase text-accent">
              Todo en un solo lugar
            </span>
          </DarkCard>
        ) : null}
      </div>
    </div>
  );
}
