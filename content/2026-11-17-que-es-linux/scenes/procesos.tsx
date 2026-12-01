import { EASE, lerp, unit, useClock, useCue } from "@motor/video";
import { Chip, Layer, Term } from "../parts.tsx";
import { CAM, proj, WireBox, WireLayer, type Cam } from "../wire.tsx";
import { G, MUTED, RED } from "../world.tsx";

/** The example processes: pid, name, %CPU, %MEM (illustrative, like the terminal says). */
const PROCS: Array<[number, string, number, number]> = [
  [1, "systemd", 0.0, 0.3],
  [642, "sshd", 0.0, 0.2],
  [711, "nginx", 0.3, 0.4],
  [1203, "bash", 0.0, 0.1],
  [1844, "firefox", 12.6, 9.8],
  [2041, "python3", 38.1, 2.4],
];
const X0 = 258;
const STEP = 42;
const BASE = 650;

const row = ([pid, name, cpu, mem]: (typeof PROCS)[number]) => `${String(pid).padStart(5)} ${name.padEnd(8)} ${cpu.toFixed(1).padStart(5)} ${mem.toFixed(1).padStart(5)}`;

/**
 * Processes: a row of small cubes, one per running app. ps lists them in the
 * terminal, top turns them into CPU bars (python3 shoots up), kill strikes it
 * out and its bar falls. systemd lights as PID 1 with lines to its services,
 * and systemctl shows nginx active.
 */
export function Procesos() {
  const t = useClock();
  const proceso = useCue("proceso");
  const ps = useCue("ps");
  const top = useCue("top");
  const kill = useCue("kill");
  const systemd = useCue("systemd");
  const nginx = useCue("nginx");
  const bars = EASE.out(unit(t, top, 0.8));
  const killed = EASE.in(unit(t, kill + 0.6, 0.4));
  const svc = EASE.out(unit(t, systemd, 0.4));
  return (
    <Layer>
      <Term
        x={36}
        y={104}
        w={468}
        h={226}
        at={ps - 0.3}
        until={systemd - 0.3}
        size={15}
        lines={[
          { at: ps, cmd: "ps -e -o pid,comm,%cpu,%mem" },
          { at: ps, out: "  PID COMMAND   %CPU  %MEM" },
          ...PROCS.map((p, i) => ({ at: ps + 0.1 * i, out: row(p), color: i === 5 && t >= top ? RED : MUTED, strike: i === 5 ? kill + 0.6 : undefined })),
          { at: kill, cmd: "kill 2041" },
        ]}
      />
      <Term
        x={36}
        y={104}
        w={468}
        h={150}
        at={systemd - 0.1}
        size={15}
        lines={[
          { at: nginx - 0.5, cmd: "systemctl status nginx" },
          { at: nginx - 0.5, out: "● nginx.service - A high performance web server", color: "#E9FFF1" },
          { at: nginx - 0.5, out: "     Active: active (running)", color: G },
        ]}
      />
      <WireLayer id="g-procs">
        {PROCS.map(([, name, cpu], i) => {
          const c: Cam = { ...CAM, yaw: -0.35, pitch: 0.28, cx: X0 + i * STEP, cy: BASE, s: 30 };
          const p = EASE.out(unit(t, Math.min(proceso - 0.2, 0.3) + i * 0.12, 0.35));
          let h = lerp(0.9, 0.9 + cpu * 0.12, bars);
          if (name === "python3") h *= 1 - killed;
          const hot = name === "nginx" ? EASE.out(unit(t, nginx, 0.3)) : 0;
          return <WireBox key={name} cam={c} b={{ x: 0, y: 0, z: 0, w: 0.9, h: Math.max(0.02, h), d: 0.9 }} glow="g-procs" opacity={p * (name === "python3" ? 1 - killed * 0.7 : 1)} color={hot > 0.5 ? "#8B85FF" : name === "python3" && t >= top ? RED : G} fill={0.16} />;
        })}
        {svc > 0
          ? [1, 2].map((i) => {
              const c: Cam = { ...CAM, yaw: -0.35, pitch: 0.28, cx: X0 + i * STEP, cy: BASE, s: 30 };
              const [x, y] = proj(c, [0, 1, 0]);
              return <line key={i} x1={372} y1={410} x2={lerp(372, x, svc)} y2={lerp(410, y - 6, svc)} stroke={G} strokeWidth={1.5} strokeDasharray="5 4" filter="url(#g-procs)" />;
            })
          : null}
      </WireLayer>
      {PROCS.map(([, name], i) => (
        <div key={name} data-ui="" className="absolute text-center font-mono text-[12px] font-bold" style={{ left: X0 + i * STEP - 30, width: 60, top: BASE + 12 + (i % 2) * 16, color: name === "python3" && t >= top ? RED : G, opacity: EASE.out(unit(t, Math.min(proceso, 0.5) + i * 0.12, 0.3)) * (name === "python3" ? 1 - killed * 0.6 : 1) }}>
          {name}
        </div>
      ))}
      <Chip x={372} y={398} at={systemd} solid size={14}>PID 1 · systemd</Chip>
      <Chip x={X0 + 2 * STEP} y={BASE - 92} at={nginx} solid color="var(--piece-accent)" size={13}>Active</Chip>
      <span data-ui="" className="absolute font-mono text-[12px] font-bold tracking-[0.08em]" style={{ left: 248, top: 712, color: MUTED, opacity: EASE.out(unit(t, top + 0.3, 0.3)) }}>%CPU · EJEMPLO ILUSTRATIVO</span>
    </Layer>
  );
}
