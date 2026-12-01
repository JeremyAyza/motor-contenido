# Estado: 2026-11-24-claude-skills-diseno

- **Fase:** Puerta B pendiente (`out/video.mp4` listo para aprobación final de Jeremy).
- **Paso siguiente:** Esperar el sí de Jeremy en la Puerta B. Si aprueba, anotar `video.json → gateB { approved: true, date: "2026-11-24", video: "580c134bc9e00d3cf86d25b32a3b7ac0119f25a487e9ecb3acdb4f35d4bddd3c" }` y correr `npm run video:publicar -- content/2026-11-24-claude-skills-diseno`.
- **Render final:**
  - Archivo: `content/2026-11-24-claude-skills-diseno/out/video.mp4` (`1080×1920`, `44,1 s`, `1322` cuadros exactos).
  - `sha256`: `580c134bc9e00d3cf86d25b32a3b7ac0119f25b32a3b7ac0119f25a487e9ecb3acdb4f35d4bddd3c`.
  - Inspector: `✓ Sin problemas` (0 errores, 0 avisos).
- **Medición de anclaje y biblioteca:**
  - `0 %` del tiempo en pantalla proviene de la biblioteca (biblioteca vacía; las 6 escenas son nuevas).
  - `0` cambios al guion visual después de `video:congelar`.
  - Distinta de las piezas recientes en dirección (`captura-anotada` con préstamos de `terminal`, `antes-despues` y `personaje`).
- **Decisiones de Jeremy (Puerta A, 2026-11-24):**
  - Mantener Claude Code y exactamente las cuatro herramientas y comandos del referente (Emil Kowalski `/web-animation-design`, Impeccable, `Leonxlnx/taste-skill`, Figma MCP y Playwright).
  - Combinar código limpio en Remotion (terminales, comparador Antes/Después, cursores y formulario de checkout) con capturas reales vía Playwright (`tasteskill.dev`, `impeccable.style`, `animations.dev`, `github.com/Leonxlnx/taste-skill`) y mockups propios rotulados `"Ejemplo ilustrativo"`.
  - Reemplazar a la persona real con el avatar de `@jacket.dev` por momentos en el tercio inferior (máximo ~25 % a 27 % del alto, debajo de 1/3) en gancho, entradas de 1º/2º/3º y cierre, desapareciendo en terminales, capturas y comparador.
  - CTA: `"Comenta DISEÑO. Te paso el setup completo de los comandos."`
- **Crítica ciega (ronda 1, promedio 3,85, `Error grave: no`) y arreglos en el render final:**
  1. Arreglados los 3 focos del crítico: en `0:02` el gancho muestra primero la plantilla morada `SIN SETUP` antes de cambiar a `CON SETUP` y el avatar entra desde el cuadro 1; en `0:12-0:14` la cortina `ANTES/DESPUÉS` barre rápido y limpio sin partir palabras e incluye `/impeccable polish`; en `0:22-0:24` los dos comandos salen grandes a 17 px desde el inicio; en `0:28` Playwright entra al 100 % opaco; en `0:34-0:38` se muestra en vivo la transformación `#0D0D0B -> #B8400E` sobre la página; y en `0:44` se eliminó el cuadro vacío final.
  2. Corregido también el único error previo del inspector (`"github.com/Leonxlnx"` -> `"github/taste"`).
  3. Sin cambiar de la crítica: la voz sintética (decisión vigente de la cuenta) y la estructura `Primero / Segundo / Tercero` (propia de la réplica del referente).
- **Pendiente para el motor:** nada.
