import { Icono } from "@motor/ui";
import { popAt, useClock, useCue } from "@motor/video";
import { DarkCard, SceneHeader } from "./shared.tsx";

const CARDS = [
  { id: "campanas", icon: "megaphone", title: "CAMPAÑAS", sub: "nuevas y en marcha" },
  { id: "anuncios", icon: "layers", title: "ANUNCIOS", sub: "todos a la vez" },
  { id: "metricas", icon: "bar-chart", title: "MÉTRICAS", sub: "leídas por Claude" },
] as const;

/**
 * Scene 3: Three dark SaaS capability cards pop in sequentially synced to Crea / Gestiona / lee.
 */
export function CapacidadesScene() {
  const t = useClock();
  const c1 = useCue("Crea");
  const c2 = useCue("Gestiona");
  const c3 = useCue("lee");
  const cues = [c1, c2, c3];

  const activeIdx = t >= c3 ? 2 : t >= c2 ? 1 : 0;

  return (
    <div className="flex flex-1 flex-col items-center pt-3">
      <h2 className="text-center font-display text-[40px] font-black uppercase leading-[1.03] tracking-tight text-ink">
        <span className={activeIdx === 0 ? "text-accent" : undefined}>CREA</span>
        <span> · </span>
        <span className={activeIdx === 1 ? "text-accent" : undefined}>MANEJA</span>
        <span> · </span>
        <span className={activeIdx === 2 ? "text-accent" : undefined}>LEE</span>
      </h2>

      <div className="my-auto flex w-[424px] flex-col gap-5 pb-4">
        {CARDS.map((card, i) => {
          const at = cues[i];
          const p = popAt(t, at);
          if (t < at - 0.05) return <div key={card.id} className="h-[108px]" />;
          const active = i === activeIdx;
          return (
            <div
              key={card.id}
              style={{
                transform: `translateY(${(1 - Math.min(1, p)) * 28}px) scale(${0.92 + 0.08 * Math.min(1, p)})`,
                opacity: Math.min(1, p * 2),
              }}
            >
              <DarkCard active={active} className="flex items-center gap-5 px-6 py-6">
                <div
                  className="flex size-[60px] shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: active ? "#26E0CE" : "#1D282B",
                    color: active ? "#061414" : "#26E0CE",
                  }}
                >
                  <Icono name={card.icon} size={30} strokeWidth={2.2} ancla={false} />
                </div>
                <div>
                  <p className="font-display text-[28px] font-black leading-none tracking-tight text-ink">
                    {card.title}
                  </p>
                  <p className="mt-1.5 font-sans text-[18px] text-muted">{card.sub}</p>
                </div>
              </DarkCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}
