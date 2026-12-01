import { clamp01, EASE, keys, lerp, popAt, unit, useClock, useCue } from "@motor/video";
import { layer, PlateLabel, Plates } from "../iso.tsx";
import { Cube, Layer, PhotoCard, Pill } from "../parts.tsx";
import { overview, OVERVIEW } from "../stack.tsx";
import { INK, MUTED } from "../world.tsx";

/** In New York the same seven layers run backwards: the piece climbs from 1 to 7, the labels come off, the photo is unlocked. */
export function Reversa() {
  const t = useClock();
  const senales = useCue("señales");
  const salen = useCue("salen");
  const ordenan = useCue("ordenan");
  const descifra = useCue("descifra");
  const gato = useCue("gato");
  // The layer the piece is at, climbing with the voice.
  const level = keys(t, [
    [0.4, 1],
    [senales + 0.6, 1.6],
    [salen + 0.2, 2],
    [salen + 1.4, 3],
    [ordenan - 0.2, 4],
    [ordenan + 0.8, 5],
    [descifra, 6],
    [gato - 0.1, 7],
  ]);
  const plates = overview((n) => ({ lit: 1 - clamp01(Math.abs(n - level)) }));
  const yAt = OVERVIEW.y + (7 - level - 3) * OVERVIEW.gap;
  const reveal = EASE.out(unit(t, gato - 0.2, 0.5));
  const title = popAt(t, 0);
  const chips = [
    { text: "MAC fuera", at: salen, color: layer(2).color },
    { text: "IP fuera", at: salen + 0.5, color: layer(3).color },
    { text: "TCP fuera", at: salen + 1.0, color: layer(4).color },
    { text: "AES-256 · abierto", at: descifra, color: layer(6).color },
  ];
  return (
    <Layer>
      <div className="absolute font-display font-black tracking-tight" style={{ left: 36, top: 104, fontSize: 56, lineHeight: 1, color: INK, opacity: Math.min(1, title * 2) }}>
        NUEVA YORK
      </div>
      <div className="absolute font-display text-[24px] font-semibold" style={{ left: 36, top: 166, color: MUTED, opacity: EASE.out(unit(t, 0.3, 0.3)) }}>
        Las mismas 7 capas, al revés
      </div>
      <Plates plates={plates} id="rev" />
      {plates.map((s) => (
        <PlateLabel key={s.n} s={s} text={`${s.n} ${layer(s.n).name}`} opacity={0.5 + 0.5 * (s.lit ?? 0)} />
      ))}
      {reveal < 1 ? <Cube x={OVERVIEW.x} y={yAt - 4} s={lerp(30, 40, EASE.out(unit(t, ordenan, 0.4)))} color={layer(Math.round(level)).color} lit={1} opacity={1 - reveal} /> : null}
      {reveal > 0 ? <PhotoCard x={OVERVIEW.x} y={yAt - 6} size={lerp(40, 72, reveal)} opacity={reveal} color={layer(7).color} /> : null}
      {chips.map((c, i) => (
        <Pill key={c.text} x={36 + (i % 2) * 234} y={672 + Math.floor(i / 2) * 44} at={c.at} color={c.color} size={15}>{c.text}</Pill>
      ))}
    </Layer>
  );
}
