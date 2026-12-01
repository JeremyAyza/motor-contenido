import { EASE, lerp, popAt, unit, useClock, useCue } from "@motor/video";
import { layer, PlateLabel, Plates } from "../iso.tsx";
import { Layer, PhotoCard } from "../parts.tsx";
import { overview, OVERVIEW } from "../stack.tsx";
import { INK, MUTED } from "../world.tsx";

const WORDS: Array<[string, string, string]> = [
  ["O", "Open", "interconexion"],
  ["S", "Systems", "sistemas"],
  ["I", "Interconnection", "abiertos"],
];

/**
 * The protagonist arrives: seven plates fall one on top of the other, labeled
 * 7 to 1, and "OSI" spells itself out above. The photo floats down onto the
 * top plate when the voice says to follow it.
 */
export function Capas() {
  const t = useClock();
  const siete = useCue("siete");
  const osi = useCue("OSI");
  const cues = { interconexion: useCue("interconexión"), sistemas: useCue("sistemas"), abiertos: useCue("abiertos") };
  const sigamos = useCue("Sigámosla");
  const plates = overview((n) => {
    const at = Math.min(0.1, siete - 1.4) + (7 - n) * 0.2;
    const p = EASE.out(unit(t, at, 0.35));
    return { opacity: p, y: OVERVIEW.y + (7 - n - 3) * OVERVIEW.gap - (1 - p) * 60, lit: n === 7 ? EASE.out(unit(t, sigamos, 0.4)) * 0.8 : 0.15 };
  });
  const top = plates[0];
  const photo = EASE.out(unit(t, sigamos - 0.1, 0.6));
  return (
    <Layer>
      <div className="absolute left-0 right-0 flex justify-center gap-[26px]" style={{ top: 112 }}>
        {WORDS.map(([letter, word, cue]) => {
          const p = popAt(t, osi + (letter === "O" ? 0 : letter === "S" ? 0.12 : 0.24));
          const w = EASE.out(unit(t, cues[cue as keyof typeof cues], 0.3));
          return (
            <div key={letter} className="flex flex-col items-center" style={{ opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * Math.min(1, p)})` }}>
              <span className="font-display font-black leading-[0.9]" style={{ fontSize: 72, color: INK }}>{letter}</span>
              <span data-ui="" className="font-mono text-[13px] font-semibold" style={{ color: MUTED, opacity: w }}>{word}</span>
            </div>
          );
        })}
      </div>
      <Plates plates={plates} id="capas" />
      {plates.map((s) => (
        <PlateLabel key={s.n} s={s} text={`${s.n} ${layer(s.n).name}`} opacity={EASE.out(unit(t, siete + (7 - s.n) * 0.14, 0.3))} />
      ))}
      {photo > 0 ? <PhotoCard x={top.x} y={lerp(top.y - 80, top.y - 6, photo)} size={64} opacity={photo} /> : null}
    </Layer>
  );
}
