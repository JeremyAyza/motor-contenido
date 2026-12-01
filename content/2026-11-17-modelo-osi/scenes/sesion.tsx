import { EASE, popAt, unit, useClock, useCue } from "@motor/video";
import { layer, Plates } from "../iso.tsx";
import { BigNumber, Layer, Panel, PhotoCard, Pill, Row } from "../parts.tsx";
import { useLayerStack } from "../stack.tsx";
import { INK } from "../world.tsx";

const C = layer(5).color;

/** A phone, bottom-centered at (x, y). */
function PhoneGlyph({ x, y, p }: { x: number; y: number; p: number }) {
  return (
    <svg className="absolute" width={34} height={58} viewBox="0 0 34 58" style={{ left: x - 17, top: y - 58, opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * Math.min(1, p)})`, transformOrigin: "50% 100%", filter: `drop-shadow(0 0 8px ${C})` }} aria-hidden>
      <rect x="2" y="2" width="30" height="54" rx="7" fill="#0B0F1E" stroke={INK} strokeWidth="2.5" />
      <rect x="12" y="6" width="10" height="3" rx="1.5" fill={INK} />
    </svg>
  );
}

/** A server, bottom-centered at (x, y). */
function ServerGlyph({ x, y, p }: { x: number; y: number; p: number }) {
  return (
    <svg className="absolute" width={50} height={60} viewBox="0 0 50 60" style={{ left: x - 25, top: y - 60, opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * Math.min(1, p)})`, transformOrigin: "50% 100%", filter: `drop-shadow(0 0 8px ${C})` }} aria-hidden>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="3" y={3 + i * 19} width="44" height="16" rx="3" fill="#0B0F1E" stroke={INK} strokeWidth="2.2" />
          <circle cx="11" cy={11 + i * 19} r="2.2" fill={C} />
          <line x1="20" y1={11 + i * 19} x2="40" y2={11 + i * 19} stroke={INK} strokeWidth="1.6" opacity="0.5" />
        </g>
      ))}
    </svg>
  );
}

/** Layer 5: the phone and the app's server open a conversation, like a call that stays open. */
export function Sesion() {
  const t = useClock();
  const { plates, x, y } = useLayerStack(5);
  const telefono = useCue("teléfono");
  const servidor = useCue("servidor");
  const conversacion = useCue("conversación");
  const llamada = useCue("llamada");
  const abierta = useCue("abierta");
  const left = { x: x - 150, y: y + 6 };
  const right = { x: x + 150, y: y + 6 };
  const line = EASE.inOut(unit(t, conversacion - 0.1, 0.6));
  const arc = `M ${left.x} ${left.y - 64} Q ${x} ${y - 230} ${right.x} ${right.y - 66}`;
  const pulse = t > llamada ? ((t - llamada) * 0.8) % 1 : -1;
  const pt = (k: number) => {
    const a = { x: left.x, y: left.y - 64 };
    const c = { x, y: y - 230 };
    const b = { x: right.x, y: right.y - 66 };
    return { x: (1 - k) ** 2 * a.x + 2 * (1 - k) * k * c.x + k * k * b.x, y: (1 - k) ** 2 * a.y + 2 * (1 - k) * k * c.y + k * k * b.y };
  };
  const secs = Math.max(0, Math.floor(t - conversacion + 1));
  return (
    <Layer>
      <BigNumber n={5} at={0.1} />
      <Plates plates={plates} id="l5" />
      <PhotoCard x={x} y={y - 6} size={74} color={C} scramble={1} lock={1} />
      <PhoneGlyph x={left.x} y={left.y} p={popAt(t, telefono)} />
      <ServerGlyph x={right.x} y={right.y} p={popAt(t, servidor)} />
      <svg className="absolute left-0 top-0" width={540} height={960} aria-hidden>
        <path d={arc} fill="none" stroke={C} strokeWidth={3} strokeDasharray={`${line * 520} 600`} style={{ filter: `drop-shadow(0 0 6px ${C})` }} />
        {pulse >= 0 ? <circle cx={pt(pulse).x} cy={pt(pulse).y} r={6} fill={INK} style={{ filter: `drop-shadow(0 0 8px ${C})` }} /> : null}
        {pulse >= 0 ? <circle cx={pt(1 - pulse).x} cy={pt(1 - pulse).y} r={4} fill={C} /> : null}
      </svg>
      <Pill x={194} y={452} at={abierta - 0.1} color={C} solid>Sesión abierta</Pill>
      <Panel x={36} y={510} w={468} h={150} title="Sesión" at={conversacion} color={C}>
        <Row k="Entre" v="teléfono ↔ servidor" />
        <Row k="Estado" v={t >= abierta - 0.1 ? "abierta" : "abriendo…"} lit={EASE.out(unit(t, abierta - 0.1, 0.3))} color={C} />
        <Row k="Duración" v={`00:0${Math.min(9, secs)}`} last />
      </Panel>
    </Layer>
  );
}
