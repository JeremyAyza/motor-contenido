import { Icono, Img, Logo } from "@motor/ui";
import { CLAMP, DUR, EASE, Sfx, clamp01, fade, lerp, popAt, useClock, useCue, wobble } from "@motor/video";
import { interpolate } from "remotion";
import { BrowserWindow, CursorArrow } from "./_ui.tsx";

/**
 * Escena 1 (gancho):
 * - 0.0 a ~1.3 s (cuadro 1): rótulo del gancho ("Webs en Claude: 3 piezas") + botón "Design" con cursor
 *   + avatar de Jeremy ya presente en el tercio inferior izquierdo (y sin hueco vacío).
 * - ~1.3 a ~3.3 s: tarjeta web que arranca como plantilla morada genérica ("SIN SETUP" mientras la voz
 *   dice "sin setup") y cambia en "Estas" a la versión editorial real ("CON SETUP").
 * - ~3.3 s al cierre: entran las 3 fichas [1] [2] [3] anunciando las tres piezas.
 */
export default function Gancho() {
  const t = useClock();
  const swapAt = useCue("sin");
  const estasAt = useCue("Estas");
  const cardsAt = useCue("cambian");
  const clickAt = 0.65;

  // Phase 1: Design pill + hook label (visible from frame 0, exits cleanly before swapAt)
  const pillExit = fade(t, swapAt - 0.14, 0.14);
  const cursorX = lerp(290, 224, EASE.out(clamp01(t / 0.55)));
  const cursorY = lerp(285, 225, EASE.out(clamp01(t / 0.55)));

  // Phase 2: Generic purple "SIN SETUP" -> Editorial "CON SETUP" right on "Estas"
  const webIn = fade(t, swapAt, 0.12);
  const webOut = fade(t, cardsAt - 0.14, 0.14);
  const themeFlip = clamp01((t - estasAt) / 0.2);
  const drift = wobble(t, "gancho-web", 2.2, 0.7);
  const webBg = interpolate(themeFlip, [0, 1], [0, 1], CLAMP);

  // Phase 3: 1 - 2 - 3 numbered cards (cardsAt .. end)
  const p1 = popAt(t, cardsAt);
  const p2 = popAt(t, cardsAt + 0.14);
  const p3 = popAt(t, cardsAt + 0.28);

  return (
    <div className="relative flex flex-1 flex-col justify-between">
      <Sfx id="click" at={clickAt} />
      <Sfx id="switch" at={estasAt} volume={0.28} />
      <Sfx id="pop" at={cardsAt} volume={0.24} />
      <Sfx id="pop" at={cardsAt + 0.14} volume={0.22} />
      <Sfx id="pop" at={cardsAt + 0.28} volume={0.22} />

      {/* Rótulo del gancho: visible desde el cuadro 1 en el centro 3:4, nunca data-scene-title */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <h2 className="font-display text-[40px] font-black leading-[1.03] tracking-tight text-ink">
          Webs en Claude: <span className="text-accent">3 piezas</span>
        </h2>
        <Logo slug="claudecode" size={40} chip ancla={false} />
      </div>

      {/* Fase 1: Botón Design con cursor (cuadro 1 y primer segundo) */}
      {pillExit < 1 ? (
        <div
          className="relative flex flex-1 flex-col items-center justify-start pt-12"
          style={{ opacity: 1 - pillExit, transform: `scale(${1 + pillExit * 0.06})` }}
        >
          <div className="relative flex items-center gap-4 rounded-full border-2 border-ink/15 bg-surface px-11 py-6 shadow-[0_20px_48px_rgba(20,20,19,0.14)]">
            <Icono name="palette" size={38} strokeWidth={2.2} ancla={false} className="text-accent" />
            <span className="font-display text-[50px] font-bold tracking-tight text-ink">Design</span>
          </div>
          <CursorArrow x={cursorX} y={cursorY} clickAt={clickAt} scale={1.15} />
          <div data-ui className="mt-6 flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 ring-1 ring-ink/10">
            <span className="font-mono text-[13px] font-semibold text-muted">CLAUDE CODE · SETUP UI</span>
          </div>
          {/* Tarjeta inferior derecha junto al avatar para equilibrar grilla.png desde frame 0 */}
          <div
            data-ui
            className="ml-auto mt-auto mb-4 flex w-[238px] flex-col gap-1.5 rounded-2xl border border-ink/12 bg-surface px-4 py-3 shadow-sm"
          >
            <span className="font-mono text-[12px] font-bold text-accent">HOY EN CLAUDE CODE</span>
            <span className="text-[15px] font-semibold leading-snug text-ink">De plantilla morada a web real en 3 pasos.</span>
          </div>
        </div>
      ) : null}

      {/* Fase 2: Plantilla morada "SIN SETUP" -> web curada "CON SETUP" */}
      {t >= swapAt && webOut < 1 ? (
        <div
          className="absolute inset-x-0 top-[96px] bottom-[24px] flex flex-col justify-center"
          style={{
            opacity: webIn * (1 - webOut),
            transform: `translate(${drift.x}px, ${drift.y}px)`,
          }}
        >
          <BrowserWindow
            url={webBg > 0.5 ? "tasteskill.dev · editorial" : "plantilla-ia.local"}
            badge={webBg > 0.5 ? "CON SETUP" : "SIN SETUP"}
          >
            {webBg < 0.5 ? (
              <div className="flex h-[420px] flex-col justify-between bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] p-6 text-white">
                <div className="flex items-center justify-between text-[14px] font-semibold opacity-90">
                  <span>GENÉRICO AI</span>
                  <span className="rounded bg-white/15 px-2.5 py-0.5 font-mono text-[12px]">SIN SETUP</span>
                </div>
                <div>
                  <p className="font-display text-[40px] font-black leading-[1.02]">PLANTILLA MORADA</p>
                  <p className="mt-2 text-[17px] opacity-85">Mismo degradado y mismas tarjetas de siempre.</p>
                </div>
                <div className="flex gap-3">
                  <span className="rounded-lg bg-white px-4 py-2 text-[15px] font-bold text-[#4C1D95]">Empezar</span>
                  <span className="rounded-lg border border-white/40 px-4 py-2 text-[15px] font-semibold">Demo</span>
                </div>
              </div>
            ) : (
              <div className="relative h-[420px] bg-[#141413]">
                <Img src="img/taste-showcase.png" alt="Ejemplo real de diseño web curado" className="h-[420px] w-full object-cover object-top" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-3.5 pt-8 text-white">
                  <span className="font-mono text-[13px] font-semibold">ACABADO EDITORIAL</span>
                  <span className="rounded bg-accent px-2.5 py-0.5 font-mono text-[12px] font-bold">CON SETUP</span>
                </div>
              </div>
            )}
          </BrowserWindow>
        </div>
      ) : null}

      {/* Fase 3: Las 3 fichas numeradas (1, 2, 3) */}
      {t >= cardsAt ? (
        <div className="absolute inset-x-0 top-[115px] bottom-[20px] flex flex-col justify-between pb-2">
          <div className="grid grid-cols-3 gap-3 pt-4">
            {[
              { n: "1", tag: "Skills", p: p1 },
              { n: "2", tag: "Taste", p: p2 },
              { n: "3", tag: "MCP", p: p3 },
            ].map((item) => (
              <div
                key={item.n}
                data-ui
                className="flex flex-col items-center justify-center rounded-2xl border border-ink/12 bg-surface py-7 shadow-[0_14px_30px_rgba(20,20,19,0.12)]"
                style={{ opacity: Math.min(1, item.p * 2), transform: `translateY(${(1 - Math.min(1, item.p)) * 24}px) scale(${0.84 + 0.16 * Math.min(1, item.p)})` }}
              >
                <span className="font-display text-[56px] font-black leading-none text-accent">{item.n}</span>
                <span className="mt-2 font-mono text-[14px] font-bold uppercase text-ink/80">{item.tag}</span>
              </div>
            ))}
          </div>

          <div
            data-ui
            className="flex items-center justify-between rounded-2xl border border-ink/12 bg-surface px-5 py-4 shadow-sm"
            style={{ opacity: fade(t, cardsAt + 0.2, DUR.quick) }}
          >
            <span className="font-mono text-[14px] font-semibold text-ink">claude-code · 3 piezas clave</span>
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[13px] font-bold text-accent-ink">SETUP</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
