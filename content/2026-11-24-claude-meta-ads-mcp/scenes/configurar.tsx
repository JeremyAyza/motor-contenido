import { Icono, Logo } from "@motor/ui";
import { keys, popAt, unit, useClock, useCue } from "@motor/video";
import { DarkCard, PointerCursor, SceneHeader, WhipSlide } from "./shared.tsx";

const MODAL_URL = "https://mcp.facebook.com/ads";

/**
 * Scene 6: Claude sidebar Personalizar -> Conectores -> (+) -> custom connector modal -> Meta Ads ON.
 */
export function ConfigurarScene() {
  const t = useClock();
  const p1At = useCue("Personalizar");
  const p2At = useCue("Conectores");
  const modalAt = useCue("Toca");
  const toggleAt = useCue("más");

  const inConectores = t >= p2At;
  const showModal = t >= modalAt && t < toggleAt + 0.15;
  const added = t >= toggleAt + 0.15;

  const modalPop = popAt(t, modalAt);
  const urlProgress = unit(t, modalAt + 0.12, 0.4);
  const shownUrl = MODAL_URL.slice(0, Math.round(urlProgress * MODAL_URL.length));

  const cursorX = keys(t, [
    [0, 110],
    [p1At, 88],
    [p2At, 88],
    [modalAt - 0.15, 404],
    [modalAt + 0.25, 345],
    [toggleAt, 370],
    [toggleAt + 0.2, 402],
  ]);
  const cursorY = keys(t, [
    [0, 180],
    [p1At, 222],
    [p2At, 274],
    [modalAt - 0.15, 84],
    [modalAt + 0.25, 250],
    [toggleAt, 326],
    [toggleAt + 0.2, 314],
  ]);
  const clicking =
    (t >= p1At && t <= p1At + 0.12) ||
    (t >= p2At && t <= p2At + 0.12) ||
    (t >= toggleAt && t <= toggleAt + 0.12);

  return (
    <div className="flex flex-1 flex-col items-center pt-3">
      <SceneHeader prefix="CONFIGURAS EN" highlight="CLAUDE" size={42} />

      <div className="my-auto w-[448px] pb-4">
        <WhipSlide dur={0.2}>
          <div className="relative w-full">
            <DarkCard className="grid min-h-[380px] grid-cols-[156px_1fr] overflow-hidden">
              {/* Left sidebar */}
              <div className="border-r border-[#232E32] bg-[#0E1315] p-5">
                <div className="mb-6 flex items-center gap-2">
                  <Logo slug="claude" size={22} ancla={false} />
                  <span className="font-display text-[19px] font-black text-ink">Claude</span>
                </div>

                <div className="flex flex-col gap-3 font-sans text-[15px]">
                  <span className="px-3 py-2 text-muted">Chats</span>
                  <span className="px-3 py-2 text-muted">Proyectos</span>
                  <span
                    className="rounded-lg px-3 py-2 font-semibold"
                    style={{
                      backgroundColor: t >= p1At && !inConectores ? "#123434" : "transparent",
                      color: t >= p1At ? "#26E0CE" : "#8FA3A6",
                      border: t >= p1At && !inConectores ? "1px solid #26E0CE" : "1px solid transparent",
                    }}
                  >
                    Personalizar
                  </span>
                  <span
                    className="rounded-lg px-3 py-2 font-semibold"
                    style={{
                      backgroundColor: inConectores ? "#123434" : "transparent",
                      color: inConectores ? "#26E0CE" : "#8FA3A6",
                      border: inConectores ? "1px solid #26E0CE" : "1px solid transparent",
                    }}
                  >
                    Conectores
                  </span>
                </div>
              </div>

              {/* Right connectors list */}
              <div className="flex flex-col p-5">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-display text-[20px] font-bold text-ink">Conectores</span>
                  <span
                    className="flex size-9 items-center justify-center rounded-lg font-display text-[22px] font-black"
                    style={{
                      backgroundColor: inConectores ? "#26E0CE" : "#1D282B",
                      color: inConectores ? "#061414" : "#8FA3A6",
                    }}
                  >
                    +
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between rounded-xl bg-[#0C1113] px-3.5 py-3 ring-1 ring-[#1F2B2E]">
                    <span className="text-[15px] text-muted">Calendario</span>
                    <span className="h-4 w-8 rounded-full bg-[#222E32]" />
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-[#0C1113] px-3.5 py-3 ring-1 ring-[#1F2B2E]">
                    <span className="text-[15px] text-muted">Archivos</span>
                    <span className="h-4 w-8 rounded-full bg-[#222E32]" />
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-[#0C1113] px-3.5 py-3 ring-1 ring-[#1F2B2E]">
                    <span className="text-[15px] text-muted">GitHub</span>
                    <span className="h-4 w-8 rounded-full bg-[#222E32]" />
                  </div>

                  {added ? (
                    <div
                      className="flex items-center justify-between rounded-xl bg-[#0F2626] px-3.5 py-3.5 ring-1 ring-accent"
                      style={{ transform: `scale(${popAt(t, toggleAt + 0.15)})` }}
                    >
                      <div className="flex items-center gap-2.5">
                        <Logo slug="meta" size={20} ancla={false} />
                        <span className="text-[16px] font-bold text-ink">Meta Ads</span>
                      </div>
                      <div className="flex h-5 w-9 items-center justify-end rounded-full bg-accent px-0.5">
                        <span className="size-4 rounded-full bg-[#061414]" />
                      </div>
                    </div>
                  ) : null}
                </div>

                <p className="mt-auto pt-4 font-mono text-[12px] text-[#B2C4C7]">Ejemplo ilustrativo</p>
              </div>
            </DarkCard>

            {/* Modal overlay */}
            {showModal ? (
              <div
                data-ui
                className="absolute inset-x-4 top-10 z-20 rounded-2xl border border-accent/60 bg-[#151D20] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                style={{ transform: `scale(${Math.max(0.85, modalPop)})`, opacity: Math.min(1, modalPop * 2) }}
              >
                <p className="font-display text-[18px] font-black text-ink">Agregar conector personalizado</p>

                <p className="mt-3.5 text-[12px] text-muted">Nombre</p>
                <div className="mt-1 rounded-lg border border-accent bg-[#0B1012] px-3 py-2 text-[15px] font-semibold text-ink">
                  Meta Ads
                </div>

                <p className="mt-3 text-[12px] text-muted">URL del servidor (ejemplo ilustrativo)</p>
                <div className="mt-1 truncate rounded-lg border border-[#2B3B3E] bg-[#0B1012] px-3 py-2 font-mono text-[14px] text-accent">
                  {shownUrl || "https://..."}
                </div>

                <div className="mt-4 flex justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-[14px] font-bold text-accent-ink">
                    <Icono name="plus" size={14} strokeWidth={2.8} ancla={false} />
                    Agregar
                  </span>
                </div>
              </div>
            ) : null}

            <PointerCursor x={cursorX} y={cursorY} clicking={clicking} />
          </div>
        </WhipSlide>
      </div>
    </div>
  );
}
