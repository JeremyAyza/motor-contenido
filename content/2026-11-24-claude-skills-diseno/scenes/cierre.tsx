import { Gesto, Logo } from "@motor/ui";
import { DataTable, Stamp, popAt, useClock, useCue } from "@motor/video";

/**
 * Escena 6 (cierre):
 * - Arriba: tarjeta resumen guardable con las 3 piezas del setup + sello DISEÑO en el acento.
 * - Tercio inferior: avatar de Jeremy abajo a la izquierda + píldora CTA "COMENTA DISEÑO" a la derecha.
 */
export default function Cierre() {
  const t = useClock();
  const disenoAt = useCue("DISEÑO");
  const setupAt = useCue("setup");
  const ctaPop = popAt(t, setupAt);

  return (
    <div className="relative flex flex-1 flex-col justify-between pb-1">
      {/* Encabezado capturable (3 palabras) */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <h2 className="font-display text-[42px] font-black leading-none tracking-tight text-ink">SETUP DE DISEÑO</h2>
        <Logo slug="claudecode" size={34} chip ancla={false} />
      </div>

      {/* Tarjeta resumen de los 3 pilares (data-ui para captura limpia) */}
      <div className="relative mt-3">
        <DataTable
          title="3 piezas en Claude Code"
          rows={[
            { label: "1. Skills", value: "Kowalski + Impeccable", tone: "ink", at: 0.1 },
            { label: "2. Criterio", value: "Leonxlnx/taste-skill", tone: "ink", at: 0.3 },
            { label: "3. Flujo", value: "Figma MCP + Playwright", tone: "accent", at: 0.5 },
          ]}
        />
        <Stamp at={disenoAt} x={355} y={248} rotate={-7} size={38} fill="#F2F2EE">
          DISEÑO
        </Stamp>
      </div>

      {/* Bloque CTA a la derecha del avatar (deja libre el tercio inferior izquierdo para el busto) */}
      <div className="mt-auto flex justify-end pb-5 pt-6">
        <div
          data-ui
          className="flex w-[280px] flex-col gap-1.5 rounded-2xl bg-accent px-4 py-4 text-accent-ink shadow-[0_16px_36px_rgba(184,64,14,0.28)]"
          style={{ opacity: Math.min(1, ctaPop * 2), transform: `scale(${0.9 + 0.1 * Math.min(1, ctaPop)})` }}
        >
          <div className="flex items-center gap-2">
            <Gesto accion="comentar" size={22} />
            <span className="whitespace-nowrap font-display text-[21px] font-black leading-none">COMENTA DISEÑO</span>
          </div>
          <p className="font-mono text-[13px] font-semibold opacity-90">Te paso el setup completo</p>
        </div>
      </div>
    </div>
  );
}
