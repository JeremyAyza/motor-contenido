import { defineVideo } from "@motor/video";
import { World } from "./world.tsx";
import { Archivos } from "./scenes/archivos.tsx";
import { Cierre } from "./scenes/cierre.tsx";
import { Distros } from "./scenes/distros.tsx";
import { Gancho } from "./scenes/gancho.tsx";
import { KernelScene } from "./scenes/kernel.tsx";
import { Modelo } from "./scenes/modelo.tsx";
import { Origen } from "./scenes/origen.tsx";
import { Paquetes } from "./scenes/paquetes.tsx";
import { Permisos } from "./scenes/permisos.tsx";
import { Procesos } from "./scenes/procesos.tsx";
import { Servidores } from "./scenes/servidores.tsx";
import { Terminal } from "./scenes/terminal.tsx";
import { Versiones } from "./scenes/versiones.tsx";

/*
 * Qué es Linux: a paraphrased replica of @rick.theengineer's Reel (147 s),
 * with the look of his: a phosphor-green hologram over a grid floor, a wire
 * cube as the kernel and a HUD of seven tabs, one per concept. Drawn in code
 * (wire.tsx projects the wireframes), except the retro PC, made with agy, and
 * Linus Torvalds' photo, from Wikimedia Commons (CC BY-SA 4.0). Our violet
 * marks what matters (Jeremy's gate A); the avatar stands where Rick does,
 * from the kernel to the packages and in the close.
 */
export default defineVideo({
  voice: { tempo: 1.4 },
  captions: "highlight",
  stage: { World, drift: 0, sfx: false },
  avatar: { scenes: ["kernel", "distros", "archivos", "terminal", "permisos", "procesos", "paquetes", "cierre"] },
  meter: {
    kind: "slots",
    max: 7,
    start: 0,
    steps: [
      { scene: "kernel", word: "kernel", value: 1 },
      { scene: "distros", word: "distribuciones", value: 2 },
      { scene: "archivos", word: "archivos", value: 3 },
      { scene: "terminal", word: "terminal", value: 4 },
      { scene: "permisos", word: "permisos", value: 5 },
      { scene: "procesos", word: "procesos", value: 6 },
      { scene: "paquetes", word: "software", value: 7 },
    ],
  },
  scenes: [
    { id: "gancho", Visual: Gancho, sfx: [{ asset: "pop", at: "internet", volume: 0.2 }, { asset: "pop", at: "Android", volume: 0.2 }, { asset: "pop", at: "servidores", volume: 0.2 }] },
    { id: "versiones", Visual: Versiones, sfx: [{ asset: "whoosh", at: "cientos", volume: 0.25 }, { asset: "blip", at: "Ubuntu", volume: 0.15 }, { asset: "blip", at: "Fedora", volume: 0.15 }, { asset: "blip", at: "Kali", volume: 0.15 }] },
    { id: "origen", Visual: Origen, sfx: [{ asset: "golpe", at: "1991", volume: 0.25 }, { asset: "whoosh", at: "Unix", volume: 0.2 }, { asset: "click", at: "escribió", volume: 0.25 }, { asset: "pop", at: "Linus", volume: 0.25 }] },
    { id: "kernel", Visual: KernelScene, sfx: [{ asset: "golpe", at: "kernel", volume: 0.25 }, { asset: "pop", at: "apps", volume: 0.2 }, { asset: "whoosh", at: "puente", volume: 0.2 }] },
    { id: "distros", Visual: Distros, sfx: [{ asset: "golpe", at: "herramientas", volume: 0.2 }, { asset: "golpe", at: "librerías", volume: 0.2 }, { asset: "golpe", at: "apps", volume: 0.2 }, { asset: "whoosh", at: "Ubuntu", volume: 0.2 }] },
    { id: "archivos", Visual: Archivos, sfx: [{ asset: "switch", at: "raíz", volume: 0.25 }, { asset: "blip", at: "home", volume: 0.15 }, { asset: "blip", at: "bin", volume: 0.15 }] },
    { id: "terminal", Visual: Terminal, sfx: [{ asset: "click", at: "pwd", volume: 0.2 }, { asset: "click", at: "mkdir", volume: 0.2 }, { asset: "whip", at: "rm", volume: 0.2 }] },
    { id: "permisos", Visual: Permisos, sfx: [{ asset: "click", at: "chmod", volume: 0.2 }, { asset: "golpe", at: "ninguna", volume: 0.25 }] },
    { id: "procesos", Visual: Procesos, sfx: [{ asset: "whoosh", at: "top", volume: 0.2 }, { asset: "whip", at: "kill", volume: 0.25 }, { asset: "blip", at: "systemd", volume: 0.2 }] },
    { id: "paquetes", Visual: Paquetes, hold: 0.6, sfx: [{ asset: "click", at: "apt", volume: 0.2 }, { asset: "click", at: "dnf", volume: 0.2 }, { asset: "click", at: "pacman", volume: 0.2 }] },
    { id: "servidores", Visual: Servidores, sfx: [{ asset: "golpe", at: "servidores", volume: 0.25 }, { asset: "whoosh", at: "Docker", volume: 0.25 }, { asset: "pop", at: "Kubernetes", volume: 0.2 }] },
    { id: "modelo", Visual: Modelo, sfx: [{ asset: "blip", at: "hardware", volume: 0.15 }, { asset: "blip", at: "shell", volume: 0.15 }, { asset: "blip", at: "permisos", volume: 0.15 }, { asset: "blip", at: "gestores", volume: 0.15 }] },
    { id: "cierre", Visual: Cierre, hold: 1.4, avatar: { until: "VPS" }, sfx: [{ asset: "whoosh", at: "necesitas", volume: 0.25 }, { asset: "pop", at: "VPS", volume: 0.2 }, { asset: "whoosh", at: "Mándaselo", volume: 0.25 }] },
  ],
});
