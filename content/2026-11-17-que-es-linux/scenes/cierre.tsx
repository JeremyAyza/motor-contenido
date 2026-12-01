import { EASE, fade, lerp, popAt, unit, useClock, useCue } from "@motor/video";
import { Chip, GlowTitle, Layer, RetroPc } from "../parts.tsx";
import { CAM, Kernel, WireLayer } from "../wire.tsx";
import { MODEL_CAM, PIECES, PieceTile } from "./modelo.tsx";
import { BG, G } from "../world.tsx";

const COMMANDS = ["sed", "kill", "mkdir", "chmod", "grep", "awk", "cd", "top", "ls", "ps", "sudo", "tar", "ssh", "curl", "find", "chown"];
function rand(i: number): number {
  const x = Math.sin(i * 91.3 + 17.1) * 43758.5453;
  return x - Math.floor(x);
}
// Kept off the avatar's corner (bottom left) so the words never cross it.
const CLOUD = COMMANDS.map((c, i) => {
  const x = 50 + rand(i) * 350;
  const y = 170 + rand(i + 40) * 520;
  return { c, x, y: x < 230 && y > 540 ? y - 330 : y, size: 16 + rand(i + 80) * 14 };
});

/**
 * The close: a cloud of commands floats around the finished model and is
 * blown away on "no necesitas"; "7 CONCEPTOS" lands and the model beats; the
 * retro PC rises with the model small on its screen and VPS, Docker and the
 * cloud light above it; the send card comes last.
 */
export function Cierre() {
  const t = useClock();
  const necesitas = useCue("necesitas");
  const siete = useCue("siete");
  const vps = useCue("VPS");
  const docker = useCue("Docker");
  const nube = useCue("nube");
  const manda = useCue("Mándaselo");
  const blow = EASE.in(unit(t, necesitas + 0.2, 0.9));
  const modelOut = fade(t, vps - 0.5, 0.4);
  const pc = EASE.out(unit(t, vps - 0.3, 0.6));
  const beat = t > siete ? 0.35 + 0.35 * Math.sin((t - siete) * 6) : 0;
  const cta = popAt(t, manda - 0.1);
  return (
    <Layer>
      {CLOUD.map((w, i) => {
        const dx = (w.x - 270) * blow * 1.6;
        const dy = (w.y - 470) * blow * 1.6;
        // They are gone before they reach the edge: the blow only starts them off.
        const o = (0.55 + 0.35 * rand(i + 9)) * (1 - Math.min(1, blow * 4));
        if (o <= 0) return null;
        return (
          <span key={w.c} data-ui="" className="absolute font-mono font-bold" style={{ left: w.x + dx, top: w.y + dy, fontSize: w.size, color: G, opacity: o, textShadow: `0 0 8px ${G}` }}>
            {w.c}
          </span>
        );
      })}
      {modelOut < 1 ? (
        <>
          <WireLayer id="g-cierre" opacity={1 - modelOut}>
            <Kernel cam={MODEL_CAM} t={t + 25} y={0} size={2.2} glow="g-cierre" pulse={beat} color={t > siete ? "#8B85FF" : G} />
          </WireLayer>
          {PIECES.map((piece, i) => (
            <div key={piece.label} style={{ opacity: 1 - modelOut }}>
              <PieceTile x={piece.x} y={piece.y} dx={i === 1 ? -60 : i === 6 ? 60 : 0} p={1} glyph={piece.glyph} label={piece.label} />
            </div>
          ))}
        </>
      ) : null}
      <GlowTitle text="7 conceptos" y={112} size={52} at={siete - 0.1} />
      <Chip x={150} y={232} at={vps} solid size={16}>VPS</Chip>
      <Chip x={270} y={232} at={docker} solid size={16}>Docker</Chip>
      <Chip x={392} y={232} at={nube} solid size={16}>La nube</Chip>
      <RetroPc
        x={60}
        y={lerp(640, 268, pc)}
        w={420}
        opacity={pc}
        screen={
          <svg width={105} height={130} aria-hidden style={{ overflow: "visible" }}>
            <defs>
              <filter id="g-screen">
                <feGaussianBlur stdDeviation={1.6} result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id="g-screen-core">
                <stop offset="0" stopColor="#E9FFF1" />
                <stop offset="0.35" stopColor={G} stopOpacity="0.9" />
                <stop offset="1" stopColor={G} stopOpacity="0" />
              </radialGradient>
            </defs>
            <Kernel cam={{ ...CAM, cx: 52, cy: 92, s: 18 }} t={t + 25} y={0} size={2} glow="g-screen" pulse={beat} />
          </svg>
        }
      />
      {cta > 0 ? (
        <div className="absolute left-0 right-0 flex justify-center" style={{ top: 712 }}>
          <div className="flex items-center gap-[12px] rounded-[14px] px-[18px] py-[10px]" style={{ background: "var(--piece-accent)", boxShadow: "0 0 30px var(--piece-accent)", opacity: Math.min(1, cta * 2), transform: `translateY(${(1 - Math.min(1, cta)) * 24}px) scale(${0.85 + 0.15 * Math.min(1, cta)})` }}>
            <svg width={30} height={30} viewBox="0 0 24 24" aria-hidden style={{ transform: `translate(${Math.max(0, t - manda - 0.6) * 30}px, ${-Math.max(0, t - manda - 0.6) * 30}px)`, opacity: 1 - fade(t, manda + 1.1, 0.3) }}>
              <path d="M22 2 L11 13 M22 2 L15 22 L11 13 L2 9 Z" fill="none" stroke={BG} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" />
            </svg>
            <span className="font-display text-[30px] font-extrabold leading-none" style={{ color: BG }}>Mándaselo a ese amigo</span>
          </div>
        </div>
      ) : null}
    </Layer>
  );
}
