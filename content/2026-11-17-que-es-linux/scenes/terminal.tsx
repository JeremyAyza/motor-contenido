import { EASE, popAt, Stamp, unit, useClock, useCue } from "@motor/video";
import { Chip, Layer, Term } from "../parts.tsx";
import { BG, G, INK } from "../world.tsx";

/** A node of the folder tree under the terminal: a small plate, centered on x, y. */
function Node({ name, x, y, p, lit = 0, gone = 0, fresh = false }: { name: string; x: number; y: number; p: number; lit?: number; gone?: number; fresh?: boolean }) {
  if (p <= 0 || gone >= 1) return null;
  return (
    <div
      data-ui=""
      className="absolute flex items-center justify-center whitespace-nowrap rounded-[6px] px-[8px] font-mono text-[14px] font-bold"
      style={{
        left: x,
        top: y,
        height: 30,
        transform: `translate(-50%, -50%) scale(${(0.6 + 0.4 * Math.min(1, p)) * (1 + 0.08 * lit)}) translateY(${gone * 40}px)`,
        color: lit > 0.5 ? BG : fresh ? INK : G,
        background: lit > 0.5 ? G : "rgba(4,16,10,0.92)",
        border: `1.5px solid ${fresh ? "var(--piece-accent)" : G}`,
        boxShadow: `0 0 ${8 + 12 * lit}px ${fresh ? "var(--piece-accent)" : G}66`,
        opacity: Math.min(1, p * 2) * (1 - gone),
      }}
    >
      {name}
    </div>
  );
}

function Link({ a, b, p }: { a: [number, number]; b: [number, number]; p: number }) {
  if (p <= 0) return null;
  const mid = (a[1] + b[1]) / 2;
  return <path d={`M ${a[0]} ${a[1]} V ${mid} H ${b[0]} V ${b[1]}`} fill="none" stroke={G} strokeOpacity={0.55 * Math.min(1, p)} strokeWidth={1.5} />;
}

/**
 * The terminal: a bash window types the five commands with the voice, and the
 * folder tree under it reacts to each one: pwd lights home, ls shows its
 * folders, cd lights Documentos, mkdir grows a new folder and rm drops a file.
 * "No hay papelera" lands as a stamp.
 */
export function Terminal() {
  const t = useClock();
  const pwd = useCue("pwd");
  const ls = useCue("ls");
  const cd = useCue("cd");
  const mkdir = useCue("mkdir");
  const rm = useCue("rm");
  const papelera = useCue("papelera");
  const shell = useCue("shell");
  const bash = useCue("Bash");
  const zsh = useCue("Zsh");
  const home: [number, number] = [270, 430];
  const docs: [number, number] = [380, 520];
  const kids: Array<[string, number]> = [["Descargas/", 140], ["deploy.sh", 260], ["Documentos/", 380]];
  const grow = EASE.out(unit(t, ls + 0.5, 0.3));
  const proyectos = popAt(t, mkdir + 0.5);
  const borrador = popAt(t, cd + 0.5);
  const gone = EASE.in(unit(t, rm + 0.4, 0.5));
  return (
    <Layer>
      <Term
        x={36}
        y={104}
        w={468}
        h={250}
        at={0}
        size={16}
        prompt="linus@ubuntu:~$"
        lines={[
          { at: pwd, cmd: "pwd" },
          { at: pwd, out: "/home/linus" },
          { at: ls, cmd: "ls" },
          { at: ls, out: "Documentos  Descargas  deploy.sh" },
          { at: cd, cmd: "cd Documentos" },
          { at: mkdir, cmd: "mkdir proyectos", prompt: "linus@ubuntu:~/Documentos$" },
          { at: rm, cmd: "rm borrador.txt", prompt: "linus@ubuntu:~/Documentos$" },
        ]}
      />
      <svg className="absolute left-0 top-0" width={540} height={960} aria-hidden>
        {kids.map(([name, x]) => <Link key={name} a={[home[0], home[1] + 15]} b={[x, 505]} p={grow} />)}
        <Link a={[docs[0], docs[1] + 15]} b={[310, 590]} p={borrador * (1 - gone)} />
        <Link a={[docs[0], docs[1] + 15]} b={[430, 590]} p={proyectos} />
      </svg>
      <Node name="linus/" x={home[0]} y={home[1]} p={popAt(t, 0.3)} lit={EASE.out(unit(t, pwd, 0.2)) * (1 - EASE.out(unit(t, cd, 0.2)))} />
      {kids.map(([name, x], i) => (
        <Node key={name} name={name} x={x} y={520} p={popAt(t, ls + 0.4 + i * 0.1)} lit={i === 2 ? EASE.out(unit(t, cd + 0.2, 0.2)) : 0} />
      ))}
      <Node name="borrador.txt" x={310} y={604} p={borrador} gone={gone} />
      <Node name="proyectos/" x={430} y={604} p={proyectos} fresh />
      {gone > 0 && gone < 1 ? <div className="absolute font-mono text-[22px] font-bold" style={{ left: 300, top: 560 + gone * 50, color: "#FF4D5E", opacity: 1 - gone }}>✕</div> : null}
      <Chip x={365} y={600} at={shell} until={pwd - 0.1} size={15}>Shell</Chip>
      <Chip x={305} y={656} at={bash} until={pwd - 0.1} solid size={18}>Bash</Chip>
      <Chip x={425} y={656} at={zsh} until={pwd - 0.1} solid size={18}>Zsh</Chip>
      <Stamp at={papelera} x={370} y={712} size={34} rotate={-5} fill={BG}>Sin papelera</Stamp>
    </Layer>
  );
}
