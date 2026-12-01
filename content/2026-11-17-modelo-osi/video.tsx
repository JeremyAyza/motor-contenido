import { defineVideo } from "@motor/video";
import { World } from "./world.tsx";
import { Aplicacion } from "./scenes/aplicacion.tsx";
import { Capas } from "./scenes/capas.tsx";
import { Cierre } from "./scenes/cierre.tsx";
import { Diagnostico } from "./scenes/diagnostico.tsx";
import { Encapsulamiento } from "./scenes/encapsulamiento.tsx";
import { Enlace } from "./scenes/enlace.tsx";
import { Fisica } from "./scenes/fisica.tsx";
import { Gancho } from "./scenes/gancho.tsx";
import { Presentacion } from "./scenes/presentacion.tsx";
import { Red } from "./scenes/red.tsx";
import { Reversa } from "./scenes/reversa.tsx";
import { Ruta } from "./scenes/ruta.tsx";
import { Segundo } from "./scenes/segundo.tsx";
import { Sesion } from "./scenes/sesion.tsx";
import { Tcpip } from "./scenes/tcpip.tsx";
import { Transporte } from "./scenes/transporte.tsx";

/*
 * El modelo OSI, con una foto: a paraphrased replica of @rick.theengineer's
 * Reel (135.4 s), with Camila in Seoul sending her cat's photo to her
 * boyfriend in New York (Jeremy's gate A). The protagonist is an isometric
 * stack of seven neon plates drawn in code (iso.tsx); the photo goes down it,
 * crosses the planet and climbs the stack on the other side. The meter counts
 * the layers as the photo passes them. The avatar stands where Rick does: in
 * the overview, the encapsulation, the diagnosis, TCP/IP and the close.
 */
export default defineVideo({
  voice: { tempo: 1.4 },
  captions: "highlight",
  stage: { World, drift: 0, sfx: false },
  avatar: { scenes: ["capas", "encapsulamiento", "diagnostico", "tcpip", "cierre"] },
  meter: {
    kind: "slots",
    max: 7,
    start: 0,
    steps: [
      { scene: "aplicacion", word: "capa", value: 1 },
      { scene: "presentacion", word: "capa", value: 2 },
      { scene: "sesion", word: "capa", value: 3 },
      { scene: "transporte", word: "capa", value: 4 },
      { scene: "red", word: "capa", value: 5 },
      { scene: "enlace", word: "capa", value: 6 },
      { scene: "fisica", word: "capa", value: 7 },
    ],
  },
  scenes: [
    { id: "gancho", Visual: Gancho, sfx: [{ asset: "pop", at: "Seúl", volume: 0.2 }, { asset: "whoosh", at: "Nueva", volume: 0.2 }] },
    { id: "segundo", Visual: Segundo, sfx: [{ asset: "click", at: "enviar", volume: 0.3 }, { asset: "whoosh", at: "segundo", volume: 0.25 }, { asset: "pop", at: "ve", volume: 0.3 }] },
    { id: "capas", Visual: Capas, sfx: [{ asset: "golpe", at: "siete", volume: 0.25 }, { asset: "blip", at: "OSI", volume: 0.25 }, { asset: "whoosh", at: "Sigámosla", volume: 0.2 }] },
    { id: "aplicacion", Visual: Aplicacion, sfx: [{ asset: "whoosh", at: 0.05, volume: 0.2 }, { asset: "pop", at: "mandarle", volume: 0.2 }, { asset: "blip", at: "HTTP", volume: 0.2 }, { asset: "blip", at: "DNS", volume: 0.2 }] },
    { id: "presentacion", Visual: Presentacion, sfx: [{ asset: "whoosh", at: 0.05, volume: 0.2 }, { asset: "switch", at: "comprime", volume: 0.25 }, { asset: "click", at: "candado", volume: 0.35 }] },
    { id: "sesion", Visual: Sesion, sfx: [{ asset: "whoosh", at: 0.05, volume: 0.2 }, { asset: "pop", at: "teléfono", volume: 0.2 }, { asset: "pop", at: "servidor", volume: 0.2 }, { asset: "blip", at: "llamada", volume: 0.2 }] },
    { id: "transporte", Visual: Transporte, sfx: [{ asset: "whoosh", at: 0.05, volume: 0.2 }, { asset: "golpe", at: "corta", volume: 0.25 }, { asset: "blip", at: "pedir", volume: 0.25 }, { asset: "whip", at: "UDP", volume: 0.2 }] },
    { id: "red", Visual: Red, sfx: [{ asset: "whoosh", at: 0.05, volume: 0.2 }, { asset: "blip", at: "IP", volume: 0.2 }] },
    { id: "enlace", Visual: Enlace, sfx: [{ asset: "whoosh", at: 0.05, volume: 0.2 }, { asset: "pop", at: "router", volume: 0.2 }, { asset: "golpe", at: "MAC", volume: 0.25 }] },
    { id: "fisica", Visual: Fisica, sfx: [{ asset: "whoosh", at: 0.05, volume: 0.2 }, { asset: "whip", at: "deja", volume: 0.25 }, { asset: "blip", at: "luz", volume: 0.2 }] },
    { id: "ruta", Visual: Ruta, sfx: [{ asset: "whoosh", at: 0.05, volume: 0.2 }, { asset: "blip", at: "Salto", volume: 0.2 }, { asset: "golpe", at: "York", volume: 0.25 }] },
    { id: "encapsulamiento", Visual: Encapsulamiento, sfx: [{ asset: "golpe", at: "TCP", volume: 0.2 }, { asset: "golpe", at: "IP", volume: 0.2 }, { asset: "golpe", at: "MAC", volume: 0.2 }, { asset: "pop", at: "encapsulamiento", volume: 0.25 }] },
    { id: "reversa", Visual: Reversa, sfx: [{ asset: "whoosh", at: 0.05, volume: 0.2 }, { asset: "click", at: "descifra", volume: 0.3 }, { asset: "moneda", at: "gato", volume: 0.25 }] },
    { id: "diagnostico", Visual: Diagnostico, sfx: [{ asset: "golpe", at: "llega", volume: 0.25 }, { asset: "blip", at: "señal", volume: 0.2 }, { asset: "blip", at: "router", volume: 0.2 }, { asset: "blip", at: "camino", volume: 0.2 }, { asset: "blip", at: "pedazos", volume: 0.2 }] },
    { id: "tcpip", Visual: Tcpip, sfx: [{ asset: "whoosh", at: "práctica", volume: 0.25 }] },
    { id: "cierre", Visual: Cierre, hold: 1.2, sfx: [{ asset: "pop", at: "siete", volume: 0.2 }, { asset: "moneda", at: "foto", volume: 0.25 }, { asset: "click", at: "Guárdalo", volume: 0.35 }, { asset: "whoosh", at: "mándaselo", volume: 0.25 }] },
  ],
});
