import { defineVideo } from "@motor/video";
import { LabWorld } from "./scenes/lab-ui.tsx";
import { GanchoScene } from "./scenes/gancho.tsx";
import { BajoNivelScene } from "./scenes/bajo-nivel.tsx";
import { PunteroColgadoScene } from "./scenes/puntero-colgado.tsx";
import { OtrosFallosScene } from "./scenes/otros-fallos.tsx";
import { GarbageCollectorScene } from "./scenes/garbage-collector.tsx";
import { OwnershipScene } from "./scenes/ownership.tsx";
import { BorrowingScene } from "./scenes/borrowing.tsx";
import { ConcurrenciaScene } from "./scenes/concurrencia.tsx";
import { CurvaAprendizajeScene } from "./scenes/curva-aprendizaje.tsx";
import { EscalaModernaScene } from "./scenes/escala-moderna.tsx";
import { IndustriaCliScene } from "./scenes/industria-cli.tsx";
import { CierreScene } from "./scenes/cierre.tsx";

export default defineVideo({
  music: { file: "audio/bed.mp3", volume: 0.06 },
  captions: "pill",
  chapters: true,
  avatar: {
    size: 196,
  },
  meter: {
    kind: "bar",
    label: "Memoria verificada",
    start: 0,
    max: 100,
    unit: "%",
    steps: [
      { scene: "garbage-collector", word: "runtime", value: 35 },
      { scene: "ownership", word: "compilar", value: 75 },
      { scene: "concurrencia", word: "compilación", value: 100 },
    ],
  },
  stage: {
    World: LabWorld,
    width: 540,
    height: 960,
    sfx: false,
    drift: 0.025,
    spots: {
      lab: { x: 0, y: 0, w: 540, h: 960 },
    },
  },
  scenes: [
    {
      id: "gancho",
      chapter: "Por qué Rust",
      hold: 0.3,
      camera: { focus: "lab", zoom: 1.0 },
      Visual: GanchoScene,
    },
    {
      id: "bajo-nivel",
      chapter: "Bajo nivel",
      hold: 0.3,
      camera: { focus: { x: 274, y: 480 }, zoom: 1.02 },
      Visual: BajoNivelScene,
    },
    {
      id: "puntero-colgado",
      chapter: "Use-after-free",
      hold: 0.6,
      drop: "fallo",
      camera: { focus: { x: 278, y: 478 }, zoom: 1.03 },
      Visual: PunteroColgadoScene,
    },
    {
      id: "otros-fallos",
      chapter: "Más riesgos",
      hold: 0.3,
      camera: { focus: { x: 272, y: 480 }, zoom: 1.01 },
      Visual: OtrosFallosScene,
    },
    {
      id: "garbage-collector",
      chapter: "Garbage Collector",
      hold: 0.5,
      camera: { focus: { x: 276, y: 482 }, zoom: 1.02 },
      Visual: GarbageCollectorScene,
    },
    {
      id: "ownership",
      chapter: "Ownership",
      hold: 0.5,
      camera: { focus: { x: 276, y: 478 }, zoom: 1.03 },
      Visual: OwnershipScene,
    },
    {
      id: "borrowing",
      chapter: "Borrowing",
      hold: 0.5,
      camera: { focus: { x: 274, y: 480 }, zoom: 1.02 },
      Visual: BorrowingScene,
    },
    {
      id: "concurrencia",
      chapter: "Concurrencia",
      hold: 0.6,
      drop: "rechaza",
      camera: { focus: { x: 278, y: 478 }, zoom: 1.04 },
      Visual: ConcurrenciaScene,
    },
    {
      id: "curva-aprendizaje",
      chapter: "Compilador",
      hold: 0.4,
      camera: { focus: { x: 274, y: 482 }, zoom: 1.02 },
      Visual: CurvaAprendizajeScene,
    },
    {
      id: "escala-moderna",
      chapter: "Escala",
      hold: 0.2,
      camera: { focus: { x: 276, y: 480 }, zoom: 1.03 },
      Visual: EscalaModernaScene,
    },
    {
      id: "industria-cli",
      chapter: "Ecosistema",
      hold: 0.2,
      camera: { focus: "lab", zoom: 1.0 },
      Visual: IndustriaCliScene,
    },
    {
      id: "cierre",
      chapter: "Veredicto",
      hold: 0.8,
      camera: { focus: { x: 274, y: 480 }, zoom: 1.02 },
      Visual: CierreScene,
    },
  ],
});
