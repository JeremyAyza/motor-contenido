import { Img } from "@motor/ui";
import { EASE, Sfx, clamp01, fade, lerp, popAt, useClock, useCue } from "@motor/video";
import { BrowserWindow, CommandPill, CursorArrow, OrdinalHeader } from "./_ui.tsx";

/**
 * Escena 3 (2º — Taste Skill):
 * - 0.0 a ~2.0 s: 2º "TASTE SKILL" + comando CLI grande con COPIED + resumen de referencias + avatar.
 * - ~2.0 s al cierre: Captura real tasteskill.dev con zoom + galería real (tasteskill.dev y github/taste-skill)
 *   sin truncar el dominio y con cursor activo para evitar cuadros estáticos.
 */
export default function TasteSkill() {
  const t = useClock();
  const webAt = useCue("desde");
  const galleryAt = useCue("Suma");

  const p1Out = fade(t, webAt - 0.14, 0.14);
  const galIn = popAt(t, galleryAt);

  const curX = lerp(120, 405, EASE.out(clamp01((t - 0.35) / 0.55)));
  const curY = lerp(375, 292, EASE.out(clamp01((t - 0.35) / 0.55)));
  const heroZoom = lerp(1, 1.1, EASE.inOut(clamp01((t - webAt) / 4.2)));
  const pointerX = lerp(95, 365, EASE.inOut(clamp01((t - galleryAt) / 2.8)));
  const pointerY = lerp(520, 465, EASE.inOut(clamp01((t - galleryAt) / 2.8)));

  return (
    <div className="relative flex flex-1 flex-col justify-between">
      <Sfx id="pop" at={0.08} volume={0.22} />
      <Sfx id="click" at={0.92} volume={0.26} />
      <Sfx id="blip" at={galleryAt} volume={0.22} />

      {/* Fase 1: 2º + comando npx skills add */}
      {p1Out < 1 ? (
        <div className="relative flex flex-1 flex-col pt-4" style={{ opacity: 1 - p1Out }}>
          <OrdinalHeader ordinal="2º" title="TASTE SKILL" at={0} />
          <div className="mt-6 flex flex-col gap-3">
            <CommandPill
              command="$ npx skills add Leonxlnx/taste-skill"
              at={0}
              selectAt={0.45}
              copiedAt={0.92}
              label="INSTALACIÓN"
            />
            <div data-ui className="flex items-center justify-between rounded-xl border border-ink/12 bg-surface px-4 py-3 font-mono text-[13px] text-muted">
              <span>247 sitios curados</span>
              <span className="font-bold text-accent">121.1k ★</span>
            </div>
          </div>
          <CursorArrow x={curX} y={curY} clickAt={0.92} />
        </div>
      ) : null}

      {/* Fase 2: tasteskill.dev real + galería curada real (sin truncar URLs) */}
      {t >= webAt ? (
        <div className="absolute inset-0 flex flex-col justify-between pb-1">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[40px] font-black leading-none tracking-tight text-ink">TASTE SKILL</h2>
            <span data-ui className="shrink-0 whitespace-nowrap rounded-full bg-accent px-3 py-1 font-mono text-[13px] font-bold text-accent-ink">
              121.1k ★ GITHUB
            </span>
          </div>

          <BrowserWindow url="tasteskill.dev" badge="Fuente real">
            <div style={{ transform: `scale(${heroZoom})`, transformOrigin: "50% 62%" }}>
              <Img src="img/taste-skill-home.png" alt="Web oficial de Taste Skill con comando npx skills add" className="h-[275px] w-full object-cover object-center" />
            </div>
          </BrowserWindow>

          <div
            className="grid grid-cols-2 gap-3"
            style={{ opacity: t >= galleryAt ? Math.max(0.92, Math.min(1, galIn * 2)) : 0.9 }}
          >
            <BrowserWindow url="tasteskill.dev">
              <Img src="img/taste-showcase.png" alt="Sitio de ejemplo curado en Taste Skill" className="h-[195px] w-full object-cover object-center" />
            </BrowserWindow>
            <BrowserWindow url="github/taste">
              <Img src="img/taste-github.png" alt="Repositorio oficial taste-skill en GitHub" className="h-[195px] w-full object-cover object-top" />
            </BrowserWindow>
          </div>
          <CursorArrow x={pointerX} y={pointerY} />
        </div>
      ) : null}
    </div>
  );
}
