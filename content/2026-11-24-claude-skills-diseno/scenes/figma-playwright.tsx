import { AppCard, EASE, Sfx, Terminal, clamp01, fade, lerp, popAt, useClock, useCue } from "@motor/video";
import { BrowserWindow, CommandPill, CursorArrow, OrdinalHeader } from "./_ui.tsx";

/**
 * Escena 4 (3º — Figma MCP + Playwright):
 * - 0.0 a ~3.3 s: 3º "FIGMA + PLAYWRIGHT" + ambas píldoras CLI visibles desde el inicio a 17px.
 * - ~3.3 a ~6.1 s: AppCard Figma + Terminal /mcp.
 * - ~6.1 s al cierre: Navegador Playwright ya opaco al 100% desde el cuadro 1 de la fase,
 *   rellenando formulario en vivo + captura con flash y obturador.
 */
export default function FigmaPlaywright() {
  const t = useClock();
  const conAt = useCue("Con", 2);
  const pwAt = useCue("Playwright", 2);
  const chromeAt = useCue("Chrome");

  // Phase 1: 3º + 2 CLI pills (1st pill visible at t=0, 2nd at 0.15s)
  const p1Out = fade(t, conAt - 0.14, 0.14);
  const cur1X = lerp(90, 420, EASE.inOut(clamp01((t - 0.4) / 0.6)));
  const cur1Y = lerp(290, 405, EASE.inOut(clamp01((t - 0.4) / 0.6)));

  // Phase 2: Figma MCP terminal
  const p2In = fade(t, conAt, 0.15);
  const p2Out = fade(t, pwAt - 0.14, 0.14);

  // Phase 3: Playwright checkout automation (100% opaque immediately on pwAt!)
  const p3In = popAt(t, pwAt);
  const fillP = clamp01((t - (pwAt + 0.3)) / Math.max(0.8, chromeAt - pwAt));
  const nameText = "Ana Pérez".slice(0, Math.round(clamp01(fillP * 2.2) * 9));
  const mailText = "ana@demo.dev".slice(0, Math.round(clamp01((fillP - 0.45) * 2.1) * 12));
  const btnX = lerp(240, 315, EASE.out(clamp01((t - (chromeAt - 0.3)) / 0.45)));
  const btnY = lerp(495, 575, EASE.out(clamp01((t - (chromeAt - 0.3)) / 0.45)));
  const shotAt = chromeAt + 0.55;
  const flash = t >= shotAt && t < shotAt + 0.22 ? 1 - (t - shotAt) / 0.22 : 0;
  const captured = t >= shotAt;

  return (
    <div className="relative flex flex-1 flex-col justify-between">
      <Sfx id="pop" at={0.08} volume={0.22} />
      <Sfx id="click" at={0.9} volume={0.22} />
      <Sfx id="click" at={chromeAt + 0.15} volume={0.25} />
      <Sfx id="obturador" at={shotAt} volume={0.3} />

      {/* Fase 1: 3º + comandos CLI grandes y legibles desde t=0 */}
      {p1Out < 1 ? (
        <div className="relative flex flex-1 flex-col pt-2" style={{ opacity: 1 - p1Out }}>
          <OrdinalHeader ordinal="3º" title="FIGMA + PLAYWRIGHT" at={0} />
          <div className="mt-5 flex flex-col gap-3">
            <CommandPill
              command="claude plugin install figma@claude-plugins-official"
              at={0}
              selectAt={0.45}
              label="1 · FIGMA MCP"
            />
            <CommandPill
              command="claude mcp add playwright npx @playwright/mcp@latest"
              at={0}
              selectAt={1.15}
              label="2 · PLAYWRIGHT MCP"
            />
          </div>
          <CursorArrow x={cur1X} y={cur1Y} clickAt={0.9} />
        </div>
      ) : null}

      {/* Fase 2: Figma MCP en Claude Code */}
      {t >= conAt && p2Out < 1 ? (
        <div className="absolute inset-0 flex flex-col justify-between pb-1" style={{ opacity: p2In * (1 - p2Out) }}>
          <h2 className="font-display text-[40px] font-black leading-none tracking-tight text-ink">FIGMA MCP</h2>

          <AppCard logo="figma" domain="figma.com" label="Diseño conectado en vivo" at={conAt}>
            <div className="flex items-center justify-between border-t border-ink/10 pt-2.5 font-mono text-[13px]">
              <span className="text-muted">Archivo: Landing-v3</span>
              <span className="font-bold text-[#1A7F37]">● CONECTADO</span>
            </div>
          </AppCard>

          <Terminal
            title="claude-code · /mcp"
            small
            wrap
            lines={[
              { text: "/mcp", kind: "cmd", at: conAt + 0.15 },
              { text: "Connected: plugin:figma:figma", kind: "ok", at: conAt + 0.6 },
              { text: "get_design_context(nodeId: '2:2')", kind: "cmd", at: conAt + 0.95 },
              { text: "Tokens: #F2F2EE · #B8400E · Archivo", kind: "out", at: conAt + 1.45 },
              { text: "Componentes listos para generar HTML", kind: "ok", at: conAt + 1.9 },
            ]}
          />
        </div>
      ) : null}

      {/* Fase 3: Playwright probando checkout + captura (siempre opaco al 100%) */}
      {t >= pwAt ? (
        <div
          className="absolute inset-0 flex flex-col justify-between pb-1"
          style={{ transform: `translateY(${(1 - Math.min(1, p3In)) * 12}px)` }}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[40px] font-black leading-none tracking-tight text-ink">PLAYWRIGHT</h2>
            <span
              data-ui
              className={`rounded-full px-3 py-1 font-mono text-[13px] font-bold ${captured ? "bg-[#1A7F37] text-white" : "bg-ink text-bg"}`}
            >
              {captured ? "CAPTURA OK" : "PROBANDO"}
            </span>
          </div>

          <BrowserWindow url="localhost:3000/checkout" badge="Ejemplo ilustrativo" className="mt-4 flex-1">
            <div className="relative flex h-[495px] flex-col justify-between bg-[#FAFAF8] p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-[24px] font-black text-ink">TechShop · Checkout</span>
                  <span className="rounded-full bg-accent/15 px-3 py-1 font-mono text-[13px] font-bold text-accent">Paso 2/2</span>
                </div>

                <div className="mt-5 flex flex-col gap-4">
                  <div>
                    <p className="font-mono text-[13px] font-semibold text-muted">NOMBRE</p>
                    <div className="mt-1.5 flex h-12 items-center rounded-xl border border-ink/15 bg-white px-4 font-sans text-[18px] font-medium text-ink">
                      {nameText || <span className="text-ink/25">Tu nombre...</span>}
                    </div>
                  </div>
                  <div>
                    <p className="font-mono text-[13px] font-semibold text-muted">CORREO</p>
                    <div className="mt-1.5 flex h-12 items-center rounded-xl border border-ink/15 bg-white px-4 font-sans text-[18px] font-medium text-ink">
                      {mailText || <span className="text-ink/25">correo@ejemplo.com</span>}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-bg px-4 py-3">
                    <span className="text-[16px] font-semibold text-ink">Plan Studio</span>
                    <span className="font-mono text-[16px] font-bold text-ink">Ejemplo · $0</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4">
                <span className="font-mono text-[13px] text-muted">
                  {captured ? "✓ 0 errores visuales" : "Playwright rellenando..."}
                </span>
                <div
                  className={`rounded-xl px-6 py-3 text-[17px] font-bold text-white transition-colors ${captured ? "bg-[#1A7F37]" : "bg-[#2563EB]"}`}
                >
                  {captured ? "Validado ✓" : "Continuar"}
                </div>
              </div>

              {flash > 0 ? (
                <div className="pointer-events-none absolute inset-0 bg-white" style={{ opacity: flash * 0.75 }} />
              ) : null}
            </div>
          </BrowserWindow>

          {!captured ? <CursorArrow x={btnX} y={btnY} clickAt={chromeAt + 0.15} /> : null}
        </div>
      ) : null}
    </div>
  );
}
