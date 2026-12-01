import { defineVideo } from "@motor/video";
import Cierre from "./scenes/cierre.tsx";
import FigmaPlaywright from "./scenes/figma-playwright.tsx";
import FlujoCompleto from "./scenes/flujo-completo.tsx";
import Gancho from "./scenes/gancho.tsx";
import SkillsDiseno from "./scenes/skills-diseno.tsx";
import TasteSkill from "./scenes/taste-skill.tsx";

export default defineVideo({
  captions: "pill",
  chapters: true,
  music: { file: "audio/bed.mp3", volume: 0.06 },
  avatar: { size: 245, scenes: [] },
  meter: {
    kind: "slots",
    max: 3,
    start: 0,
    steps: [
      { scene: "skills-diseno", word: "Impeccable", value: 1 },
      { scene: "taste-skill", word: "Skill", value: 2 },
      { scene: "figma-playwright", word: "Playwright", value: 3 },
    ],
  },
  scenes: [
    {
      id: "gancho",
      tone: "base",
      chapter: "El problema",
      hold: 0.2,
      avatar: { x: 108, size: 245, until: "sin" },
      Visual: Gancho,
    },
    {
      id: "skills-diseno",
      tone: "surface",
      chapter: "1 · Skills",
      background: "grid",
      transition: "blur",
      hold: 0.3,
      avatar: { from: "left", x: 92, size: 235, at: 0, until: "Emil" },
      Visual: SkillsDiseno,
    },
    {
      id: "taste-skill",
      tone: "base",
      chapter: "2 · Taste",
      transition: "slide",
      hold: 0.2,
      avatar: { from: "right", x: 448, size: 235, at: 0, until: "desde" },
      Visual: TasteSkill,
    },
    {
      id: "figma-playwright",
      tone: "surface",
      chapter: "3 · MCP",
      background: "grid",
      transition: "zoom",
      hold: 0.3,
      avatar: { from: "left", x: 92, size: 235, at: 0, until: "Playwright" },
      Visual: FigmaPlaywright,
    },
    {
      id: "flujo-completo",
      tone: "invert",
      chapter: "En vivo",
      transition: "whip",
      hold: 0.2,
      Visual: FlujoCompleto,
    },
    {
      id: "cierre",
      tone: "base",
      chapter: "Setup",
      transition: "blur",
      hold: 0.36,
      avatar: { from: "bottom", x: 108, size: 255, at: 0.1 },
      Visual: Cierre,
    },
  ],
});
