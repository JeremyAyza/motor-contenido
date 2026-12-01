import { defineVideo } from "@motor/video";
import { AbsorbeScene } from "./scenes/absorbe.tsx";
import { BuscarScene } from "./scenes/buscar.tsx";
import { CapacidadesScene } from "./scenes/capacidades.tsx";
import { CierreScene } from "./scenes/cierre.tsx";
import { ConectaScene } from "./scenes/conecta.tsx";
import { ConfigurarScene } from "./scenes/configurar.tsx";
import { HiggsfieldScene } from "./scenes/higgsfield.tsx";
import { ControlWorld } from "./scenes/shared.tsx";
import { TendenciasScene } from "./scenes/tendencias.tsx";
import { VelocidadScene } from "./scenes/velocidad.tsx";

export default defineVideo({
  voice: { tempo: 1.3 },
  music: { file: "audio/bed.mp3", volume: 0.045 },
  captions: "highlight",
  chapters: true,
  stage: {
    World: ControlWorld,
    width: 620,
    height: 1080,
    drift: 0.03,
    sfx: false,
    spots: {
      centro: { x: 40, y: 60, w: 540, h: 960 },
      norte: { x: 52, y: 20, w: 516, h: 920 },
      sur: { x: 30, y: 90, w: 560, h: 970 },
    },
  },
  meter: {
    kind: "slots",
    label: "Flujo",
    start: 0,
    max: 3,
    steps: [
      { scene: "conecta", word: "Directo", value: 1 },
      { scene: "tendencias", word: "tendencias", value: 2 },
      { scene: "higgsfield", word: "arma", value: 3 },
    ],
  },
  avatar: {
    size: 236,
    scenes: [],
  },
  scenes: [
    {
      id: "absorbe",
      chapter: "Control",
      camera: { focus: "centro" },
      hold: 0.1,
      avatar: { size: 232, x: 92, y: 704 },
      sfx: [
        { asset: "whoosh", at: 0.05, volume: 0.16 },
        { asset: "pop", at: "controla", volume: 0.25 },
      ],
      Visual: AbsorbeScene,
    },
    {
      id: "conecta",
      chapter: "Conexión",
      camera: { focus: "norte" },
      hold: 0.15,
      sfx: [
        { asset: "blip", at: "cuenta", volume: 0.22 },
        { asset: "switch", at: "Directo", volume: 0.28 },
      ],
      Visual: ConectaScene,
    },
    {
      id: "capacidades",
      chapter: "Funciones",
      camera: { focus: "centro" },
      hold: 0.15,
      sfx: [
        { asset: "pop", at: "Crea", volume: 0.22 },
        { asset: "pop", at: "Gestiona", volume: 0.22 },
        { asset: "pop", at: "lee", volume: 0.22 },
      ],
      Visual: CapacidadesScene,
    },
    {
      id: "velocidad",
      chapter: "Tiempo",
      camera: { focus: "sur" },
      hold: 0.7,
      avatar: { from: "right", at: 0.05, size: 228, x: 448, y: 706 },
      sfx: [
        { asset: "whoosh", at: 0.05, volume: 0.16 },
        { asset: "golpe", at: "30", volume: 0.25 },
      ],
      Visual: VelocidadScene,
    },
    {
      id: "buscar",
      chapter: "Buscar",
      camera: { focus: "norte" },
      hold: 0.15,
      sfx: [
        { asset: "blip", at: "Meta", volume: 0.22 },
        { asset: "click", at: "Copia", volume: 0.28 },
      ],
      Visual: BuscarScene,
    },
    {
      id: "configurar",
      chapter: "Conectar",
      camera: { focus: "centro" },
      hold: 0.15,
      sfx: [
        { asset: "click", at: "Personalizar", volume: 0.22 },
        { asset: "pop", at: "Toca", volume: 0.24 },
        { asset: "switch", at: "más", volume: 0.28 },
      ],
      Visual: ConfigurarScene,
    },
    {
      id: "tendencias",
      chapter: "Señales",
      camera: { focus: "sur" },
      hold: 0.15,
      avatar: { from: "left", at: "tendencias", size: 230, x: 92, y: 704 },
      sfx: [
        { asset: "pop", at: 0.1, volume: 0.22 },
        { asset: "page-turn", at: "tendencias", volume: 0.25 },
      ],
      Visual: TendenciasScene,
    },
    {
      id: "higgsfield",
      chapter: "Campaña",
      camera: { focus: "centro" },
      drop: "diez",
      hold: 0.35,
      sfx: [
        { asset: "pop", at: "diez", volume: 0.25 },
        { asset: "golpe", at: "arma", volume: 0.28 },
      ],
      Visual: HiggsfieldScene,
    },
    {
      id: "cierre",
      chapter: "Debate",
      camera: { focus: "norte" },
      hold: 0.15,
      avatar: { from: "left", at: 0.1, size: 238, x: 94, y: 700 },
      sfx: [
        { asset: "pop", at: 0.2, volume: 0.22 },
        { asset: "blip", at: "Comenta", volume: 0.25 },
      ],
      Visual: CierreScene,
    },
  ],
});
