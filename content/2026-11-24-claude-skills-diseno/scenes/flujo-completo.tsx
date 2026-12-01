import { EASE, Sfx, Terminal, clamp01, fade, lerp, useClock, useCue } from "@motor/video";
import { BrowserWindow, CursorArrow } from "./_ui.tsx";

/**
 * Escena 5 (flujo-completo, tone: invert):
 * - 0.0 a ~3.2 s: Terminal figma-remote-mcp detectando cambio #0D0D0B -> #B8400E y editando HTML.
 * - ~3.2 s al cierre: La vista previa arranca en el estilo oscuro antiguo (#0D0D0B) y, al decir "ajusta",
 *   cambia EN VIVO al diseño editorial claro/terracota (#F2F2EE + #B8400E) mientras Playwright pasa a PASS ✓.
 */
export default function FlujoCompleto() {
  const t = useClock();
  const claudeAt = useCue("Claude");
  const ajustaAt = useCue("ajusta");
  const pruebaAt = useCue("prueba");

  const termOut = fade(t, claudeAt - 0.14, 0.14);
  const updated = t >= ajustaAt + 0.25;
  const morphP = EASE.out(clamp01((t - ajustaAt) / 0.45));
  const barProgress = lerp(0.18, 1, clamp01((t - pruebaAt) / 0.9));
  const curX = lerp(120, 355, EASE.inOut(clamp01((t - claudeAt) / 2.2)));
  const curY = lerp(320, 445, EASE.inOut(clamp01((t - claudeAt) / 2.2)));

  return (
    <div className="relative flex flex-1 flex-col justify-between">
      <Sfx id="blip" at={claudeAt} volume={0.22} />
      <Sfx id="switch" at={ajustaAt + 0.25} volume={0.26} />
      <Sfx id="moneda" at={pruebaAt + 0.35} volume={0.2} />

      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-[38px] font-black leading-none tracking-tight text-bg">FLUJO EN VIVO</h2>
        <span data-ui className="shrink-0 whitespace-nowrap rounded-full bg-accent px-3 py-1 font-mono text-[12px] font-bold text-accent-ink">
          DISEÑO + TEST
        </span>
      </div>

      {/* Parte 1: Terminal figma-remote-mcp editando HTML */}
      {termOut < 1 ? (
        <div className="my-auto flex flex-col gap-4" style={{ opacity: 1 - termOut }}>
          <Terminal
            title="claude-code · figma-remote-mcp"
            small
            wrap
            lines={[
              { text: "figma-remote-mcp · get_design_context", kind: "cmd", at: 0.1 },
              { text: "Cambio detectado: #0D0D0B -> #B8400E", kind: "ok", at: 0.7 },
              { text: "Actualizando landing.html y tokens CSS...", kind: "out", at: 1.25 },
              { text: "Listo para prueba en Chrome", kind: "ok", at: 1.9 },
            ]}
          />
          <div data-ui className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 font-mono text-[14px] text-bg">
            <span>1. Prompt → 2. Figma → 3. Código</span>
            <span className="font-bold text-[#3FB950]">EN CURSO</span>
          </div>
        </div>
      ) : null}

      {/* Parte 2: Transformación visual en vivo (#0D0D0B -> #F2F2EE + #B8400E) + Playwright PASS */}
      {t >= claudeAt ? (
        <div className="mt-4 flex flex-1 flex-col justify-between pb-1">
          <BrowserWindow url="preview · landing.html" badge="Ejemplo ilustrativo">
            {!updated ? (
              <div className="flex h-[340px] flex-col justify-between bg-[#0D0D0B] p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[13px] font-semibold text-white/50">VERSIÓN ANTERIOR (#0D0D0B)</span>
                  <span className="rounded bg-white/10 px-2.5 py-1 font-mono text-[12px] text-white/75">V1</span>
                </div>
                <div>
                  <p className="font-display text-[32px] font-black leading-tight text-white/90">Studio Digital</p>
                  <p className="mt-2 text-[15px] text-white/60">Contraste plano antes de aplicar tokens de Figma.</p>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[13px] text-white/55">
                  <span>Esperando actualización...</span>
                  <span>0.0s</span>
                </div>
              </div>
            ) : (
              <div
                className="flex h-[340px] flex-col justify-between bg-[#F2F2EE] p-6 text-[#141413]"
                style={{ transform: `scale(${0.97 + 0.03 * morphP})` }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[13px] font-bold tracking-wider text-[#B8400E]">ACTUALIZADO · #B8400E</span>
                  <span className="rounded-full bg-[#B8400E] px-3 py-1 font-mono text-[12px] font-bold text-white">V2 EN VIVO</span>
                </div>
                <div className="rounded-2xl bg-[#B8400E] p-5 text-white shadow-sm">
                  <p className="font-display text-[30px] font-black leading-[1.05]">Diseño editorial listo</p>
                  <p className="mt-1.5 text-[14px] text-white/90">Tokens de Figma aplicados directo al HTML.</p>
                </div>
                <div className="flex items-center justify-between border-t border-black/10 pt-3 font-mono text-[13px] font-semibold text-[#141413]">
                  <span>Tipografía + contraste OK</span>
                  <span className="text-[#1A7F37]">✓ VALIDADO</span>
                </div>
              </div>
            )}
          </BrowserWindow>

          <CursorArrow x={curX} y={curY} />

          <div data-ui className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center justify-between font-mono text-[14px] text-bg">
              <span>Playwright · Chrome 1100×800</span>
              <span className="font-bold text-[#3FB950]">{barProgress >= 0.99 ? "PASS ✓" : "PROBANDO"}</span>
            </div>
            <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-[#3FB950]" style={{ width: `${barProgress * 100}%` }} />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
