import { Img } from "@motor/ui";
import { EASE, Sfx, Terminal, clamp01, fade, lerp, popAt, useClock, useCue } from "@motor/video";
import { BrowserWindow, CursorArrow, OrdinalHeader } from "./_ui.tsx";

/**
 * Escena 2 (1º — Emil Kowalski + Impeccable):
 * - 0.0 a ~1.8 s: Numeral 1º "LAS SKILLS" + tarjeta del paquete de skills (SKILL.md + motion.md) + cursor + avatar.
 * - ~1.8 a ~4.8 s: Terminal Claude Code corriendo /web-animation-design + web real animations.dev.
 * - ~4.8 s al cierre: Comparador Antes -> barrido rápido 0.35 s -> Después completo con /impeccable polish
 *   sin palabras partidas + captura real impeccable.style con zoom continuo.
 */
export default function SkillsDiseno() {
  const t = useClock();
  const emilAt = useCue("Emil");
  const tipoAt = useCue("tipografía");

  // Phase 1: 1º + zip card + file preview (0 .. emilAt)
  const p1Out = fade(t, emilAt - 0.14, 0.14);
  const zipPop = popAt(t, 0.18);
  const curX = lerp(290, 226, EASE.out(clamp01((t - 0.25) / 0.55)));
  const curY = lerp(375, 290, EASE.out(clamp01((t - 0.25) / 0.55)));

  // Phase 2: Terminal Emil Kowalski + animations.dev (emilAt .. tipoAt)
  const p2In = fade(t, emilAt, 0.15);
  const p2Out = fade(t, tipoAt - 0.14, 0.14);

  // Phase 3: Clean full-width Before -> fast 0.35s wipe -> full readable After (/impeccable polish)
  const wipeStart = tipoAt + 0.65;
  const wipePct = lerp(0, 100, EASE.inOut(clamp01((t - wipeStart) / 0.35)));
  const impScale = lerp(1, 1.07, clamp01((t - tipoAt) / 4.2));
  const impPointerX = lerp(110, 325, EASE.inOut(clamp01((t - (tipoAt + 1.0)) / 2.2)));
  const impPointerY = lerp(580, 520, EASE.inOut(clamp01((t - (tipoAt + 1.0)) / 2.2)));

  return (
    <div className="relative flex flex-1 flex-col justify-between">
      <Sfx id="pop" at={0.08} volume={0.22} />
      <Sfx id="click" at={0.85} volume={0.25} />
      <Sfx id="switch" at={wipeStart} volume={0.26} />

      {/* Fase 1: 1º + archivo zip + contenido del paquete */}
      {p1Out < 1 ? (
        <div
          className="relative flex flex-1 flex-col items-center pt-4"
          style={{ opacity: 1 - p1Out }}
        >
          <OrdinalHeader ordinal="1º" title="LAS SKILLS" at={0} />
          <div
            data-ui
            className="mt-6 flex w-full max-w-[380px] flex-col items-center rounded-2xl border border-ink/12 bg-bg px-6 py-5 shadow-[0_14px_30px_rgba(20,20,19,0.08)]"
            style={{ opacity: Math.min(1, zipPop * 2), transform: `scale(${0.92 + 0.08 * Math.min(1, zipPop)})` }}
          >
            <div className="flex h-16 w-14 flex-col items-center justify-center rounded-xl border border-ink/15 bg-white shadow-sm">
              <div className="h-4 w-2 rounded-full bg-ink/25" />
              <span className="mt-1.5 font-mono text-[12px] font-bold text-ink/70">ZIP</span>
            </div>
            <span className="mt-3 rounded bg-[#1D4ED8] px-3 py-1 font-mono text-[14px] font-semibold text-white">
              web-animation-design.zip
            </span>
            <div className="mt-4 flex w-full flex-col gap-1.5 border-t border-ink/10 pt-3 font-mono text-[13px] text-muted">
              <div className="flex justify-between">
                <span>SKILL.md</span>
                <span className="text-ink">Emil Kowalski</span>
              </div>
              <div className="flex justify-between">
                <span>impeccable/</span>
                <span className="text-accent">/impeccable polish</span>
              </div>
            </div>
          </div>
          <CursorArrow x={curX} y={curY} clickAt={0.85} />
        </div>
      ) : null}

      {/* Fase 2: Emil Kowalski (/web-animation-design) + animations.dev */}
      {t >= emilAt && p2Out < 1 ? (
        <div
          className="absolute inset-0 flex flex-col justify-between pb-1"
          style={{ opacity: p2In * (1 - p2Out) }}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[36px] font-black leading-none tracking-tight text-ink">EMIL KOWALSKI</h2>
            <span data-ui className="shrink-0 whitespace-nowrap rounded-full bg-accent px-3 py-1 font-mono text-[12px] font-bold text-accent-ink">
              /web-animation-design
            </span>
          </div>

          <Terminal
            title="claude-code · animations.dev"
            small
            wrap
            lines={[
              { text: "/web-animation-design", kind: "cmd", at: emilAt },
              { text: "Reglas de Emil Kowalski activas:", kind: "ok", at: emilAt + 0.6 },
              { text: "- duration <= 220ms · ease-out natural", kind: "out", at: emilAt + 1.0 },
              { text: "- @media (prefers-reduced-motion: reduce)", kind: "out", at: emilAt + 1.45 },
            ]}
          />

          <BrowserWindow url="animations.dev" badge="Fuente real">
            <Img src="img/animations-dev.png" alt="Web oficial de animations.dev por Emil Kowalski" className="h-[225px] w-full object-cover object-center" />
          </BrowserWindow>
        </div>
      ) : null}

      {/* Fase 3: Antes -> barrido rápido -> Después completo con /impeccable polish */}
      {t >= tipoAt ? (
        <div className="absolute inset-0 flex flex-col justify-between pb-1">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[40px] font-black leading-none tracking-tight text-ink">IMPECCABLE</h2>
            <span data-ui className="shrink-0 whitespace-nowrap rounded-full bg-ink px-3 py-1 font-mono text-[13px] font-bold text-bg">
              /impeccable polish
            </span>
          </div>

          {/* Tarjeta interactiva Antes -> barrido limpio -> Después entero */}
          <div data-ui className="relative h-[255px] overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-[0_14px_34px_rgba(20,20,19,0.12)]">
            {/* Capa ANTES (100% legible antes del barrido) */}
            {wipePct < 100 ? (
              <div
                className="absolute inset-0 flex flex-col justify-between bg-[#F3EEFF] p-5"
                style={{ clipPath: `inset(0 ${wipePct}% 0 0)` }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded bg-ink/10 px-2.5 py-1 font-mono text-[12px] font-bold text-ink/75">ANTES · GENÉRICO</span>
                  <span className="rounded bg-[#7C3AED] px-2.5 py-1 font-mono text-[12px] font-bold text-white">SLOP IA</span>
                </div>
                <div className="rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] p-4 text-white shadow">
                  <p className="text-[19px] font-bold">Bienvenido a la plataforma</p>
                  <p className="mt-1 text-[13px] opacity-90">Degradado morado y cartas sobre cartas.</p>
                </div>
                <span className="font-mono text-[12px] font-semibold text-[#7C3AED]">SIN REGLAS VISUALES</span>
              </div>
            ) : null}

            {/* Capa DESPUÉS (100% legible al terminar el barrido rápido) */}
            {wipePct > 0 ? (
              <div
                className="absolute inset-0 flex flex-col justify-between bg-white p-5"
                style={{ clipPath: `inset(0 0 0 ${100 - wipePct}%)` }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded bg-ink/8 px-2.5 py-1 font-mono text-[12px] font-bold text-ink">$ /impeccable polish</span>
                  <span className="rounded bg-accent px-2.5 py-1 font-mono text-[12px] font-bold text-accent-ink">DESPUÉS · LIMPIO</span>
                </div>
                <div className="border-l-4 border-accent pl-4">
                  <p className="font-display text-[26px] font-black leading-tight text-ink">Jerarquía y aire reales</p>
                  <p className="mt-1 text-[14px] text-muted">Contraste medido, tipografía limpia y cero plantillas.</p>
                </div>
                <div className="flex items-center justify-between font-mono text-[12px] font-bold">
                  <span className="text-[#1A7F37]">✓ 0 anti-patrones</span>
                  <span className="text-accent">CON REGLAS DE DISEÑO</span>
                </div>
              </div>
            ) : null}

            {/* Divisor mientras barre */}
            {wipePct > 0 && wipePct < 100 ? (
              <div className="absolute inset-y-0 w-[3px] bg-accent shadow" style={{ left: `${100 - wipePct}%` }} />
            ) : null}
          </div>

          <BrowserWindow url="impeccable.style" badge="Fuente real">
            <div className="overflow-hidden">
              <div style={{ transform: `scale(${impScale})`, transformOrigin: "50% 30%" }}>
                <Img
                  src="img/impeccable-home.png"
                  alt="Sitio oficial de Impeccable"
                  className="h-[220px] w-full object-cover object-top"
                />
              </div>
            </div>
          </BrowserWindow>

          {t >= tipoAt + 1.0 ? <CursorArrow x={impPointerX} y={impPointerY} /> : null}
        </div>
      ) : null}
    </div>
  );
}
