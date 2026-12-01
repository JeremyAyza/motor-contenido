import { bump, EASE, Stamp, unit, useClock, useCue } from "@motor/video";
import { Chip, glowText, Layer, Term } from "../parts.tsx";
import { BG, G, MUTED, RED } from "../world.tsx";

const WHO = ["DUEÑO", "GRUPO", "OTROS"];
const CHAR = 34;

/**
 * Permissions: the mode string, huge, with owner, group and others under it;
 * r, w and x light with the voice. chmod turns the x's on, sudo whoami says
 * root with a stamp, and /etc/shadow gets a red cage: permission denied.
 */
export function Permisos() {
  const t = useClock();
  const leer = useCue("leerlo");
  const escribir = useCue("escribirlo");
  const ejecutar = useCue("ejecutarlo");
  const chmod = useCue("chmod");
  const sudo = useCue("sudo");
  const ninguna = useCue("ninguna");
  const after = t >= chmod + 0.9;
  const mode = after ? "-rwxr-xr-x" : "-rw-r--r--";
  const start = 270 - (mode.length * CHAR) / 2;
  const cage = EASE.out(unit(t, ninguna, 0.35));
  return (
    <Layer>
      <div className="absolute flex font-mono font-bold" style={{ left: start, top: 112, fontSize: 58 }}>
        {mode.split("").map((ch, i) => {
          const slot = i === 0 ? -1 : (i - 1) % 3;
          const hot = slot === 0 ? bump(t, leer - 0.1, 0.9) : slot === 1 ? bump(t, escribir - 0.1, 0.9) : slot === 2 ? bump(t, ejecutar - 0.1, 0.9) : 0;
          const fresh = after && ch === "x" ? 1 - EASE.out(unit(t, chmod + 0.9, 1.4)) * 0.6 : 0;
          const color = hot > 0.2 || fresh > 0.4 ? "var(--piece-accent)" : i === 0 ? MUTED : G;
          return (
            <span key={i} className="inline-block text-center" style={{ width: CHAR, ...glowText(color, 0.7), transform: `translateY(${-10 * hot}px) scale(${1 + 0.25 * hot})` }}>
              {ch}
            </span>
          );
        })}
      </div>
      {WHO.map((w, g) => (
        <div key={w} data-ui="" className="absolute text-center font-mono text-[13px] font-bold tracking-[0.1em]" style={{ left: start + CHAR * (1 + g * 3), width: CHAR * 3, top: 186, color: G, borderTop: `2px solid ${G}88`, paddingTop: 4 }}>
          {w}
        </div>
      ))}
      <Term
        x={36}
        y={236}
        w={468}
        h={196}
        at={chmod - 0.4}
        size={15}
        lines={[
          { at: chmod, cmd: "chmod +x deploy.sh" },
          { at: chmod + 0.6, cmd: "ls -l deploy.sh" },
          { at: chmod + 0.6, out: "-rwxr-xr-x 1 linus linus 412 deploy.sh" },
          { at: sudo, cmd: "sudo whoami" },
          { at: sudo, out: "root", color: "#E9FFF1" },
          { at: ninguna - 0.6, cmd: "cat /etc/shadow" },
          { at: ninguna - 0.6, out: "cat: /etc/shadow: Permission denied", color: RED },
        ]}
      />
      <Stamp at={sudo + 0.6} x={414} y={480} size={36} rotate={-7} fill={BG}>Root</Stamp>
      {cage > 0 ? (
        <div className="absolute" style={{ left: 252, top: 540, width: 220, height: 150 }}>
          <div data-ui="" className="absolute left-[30px] right-[30px] top-[54px] flex h-[44px] items-center justify-center rounded-[8px] font-mono text-[17px] font-bold" style={{ background: "rgba(4,16,10,0.95)", border: `1.5px solid ${G}`, color: G }}>
            /etc/shadow
          </div>
          <svg className="absolute left-0 top-0" width={220} height={150} aria-hidden style={{ transform: `translateY(${(1 - cage) * -60}px)`, opacity: cage }}>
            <rect x={14} y={30} width={192} height={92} fill="rgba(255,77,94,0.10)" stroke={RED} strokeWidth={2} />
            {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={14 + i * 24} y1={30} x2={14 + i * 24} y2={122} stroke={RED} strokeWidth={1.5} />)}
            {[60, 92].map((y) => <line key={y} x1={14} y1={y} x2={206} y2={y} stroke={RED} strokeWidth={1.2} strokeOpacity={0.6} />)}
          </svg>
        </div>
      ) : null}
      <Chip x={362} y={712} at={ninguna + 0.3} color={RED} solid size={15}>Permiso denegado</Chip>
    </Layer>
  );
}
