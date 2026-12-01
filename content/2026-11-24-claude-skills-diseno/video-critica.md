Paso 1 (en frío)
- De qué trata: De un setup de 3 piezas para Claude Code (las skills de Emil Kowalski e Impeccable, `Leonxlnx/taste-skill`, y Figma MCP junto con Playwright) para dejar de generar webs genéricas con degradado morado y lograr interfaces con criterio editorial y pruebas reales en navegador.
- Tesis en una frase: Claude Code deja de producir plantillas genéricas cuando lo equipas con reglas de tipografía y animación, referencias visuales curadas y un ciclo conectado de Figma y Playwright en navegador real.
- Me habría ido en: lo vería entero porque dura solo 0:44 y da nombres y comandos útiles desde 0:05, aunque flaquea fuerte en 0:28 (la escena de Playwright se ve casi invisible al ~10% de opacidad) y entre 0:36 y 0:38 (promete ver cómo Claude ajusta el diseño en vivo, pero la pantalla queda casi estática en dos métricas de ejemplo).
- Qué haría al final: guardar (para tener a mano los repos y comandos)
- A quién se lo mandaría: A un desarrollador frontend o full-stack que arma landing pages o interfaces con Claude Code y siempre termina con el mismo layout genérico morado.

Paso 2 (con el brief)
- ¿Coincide la tesis? sí (sin brief en `paso-2-brief.md`; juzgada en el paso 1, la tesis es clara, concreta, se sostiene en las seis partes sin desviarse y no suena a comunicado de prensa).

| Punto | Peso | Puntaje | Por qué |
|---|---|---|---|
| Gancho | 15% | 4 | El primer cuadro se entiende sin sonido (`Webs en Claude: 3 piezas` + botón `Design`) y la frase entra en ~3 s, pero en 0:02 muestra `CON SETUP` justo al decir "a Claude sin setup" y `grilla.png` corta a la mitad la píldora `No pidas tu web`. |
| Tesis | 15% | 5 | Una idea única, directa y con postura ("Adiós plantillas moradas") que ordena todo el video de 0:00 a 0:44 sin relleno promocional. |
| Valor | 15% | 4 | Da herramientas concretas y aplicables (`/web-animation-design`, `npx skills add Leonxlnx/taste-skill`, `claude plugin install figma...`, `claude mcp add playwright...`), aunque falta el comando o regla concreta de Impeccable y el flujo de 0:36-0:38 no muestra un ajuste visual real. |
| Retención | 10% | 3 | Los 44 s y las 6 partes avanzan rápido, pero pierde fuerza en la entrada vacía de 0:22, el cuadro casi fantasma de 0:28, dos tramos casi inmóviles de ~2 s (`0:18-0:20` y `0:36-0:38`) y el lienzo vacío de 0:44. |
| Compartible | 10% | 4 | El dolor compartido de las "plantillas moradas" y la tarjeta resumen de 0:40-0:42 se mandan bien por DM; habría sido más compartible si la comparación `ANTES / DESPUÉS` de 0:12-0:14 se leyera completa sin cortarse. |
| Cierre y CTA | 10% | 4 | Resume las 3 piezas prometidas y pide una sola acción específica del tema (`Comenta DISEÑO` para el setup de comandos), pero en 0:44 desaparece todo dejando solo la insignia superior y la última frase no vuelve al gancho. |
| Voz y guion | 5% | 4 | Según `transcripcion.md` usa frases cortas, ritmo cómodo (103 palabras en 44 s) y buena sincronía con los subtítulos, aunque la voz es sintética y la enumeración "Primero / Segundo / Tercero" suena algo esquemática. |
| Legibilidad en el celular | 10% | 3 | Subtítulos y encabezados tienen buen tamaño, pero en 0:28 la tarjeta de Playwright está al ~10% de opacidad (casi ilegible), en 0:12-0:14 el divisor corta palabras a la mitad (`Bienven|quía`, `Degradado m|edido`), y los comandos de 0:24 son muy chicos para celular. |
| Recurso visual y composición | 10% | 3 | Combina sitios reales, estado de Figma MCP (`0:26`) y llenado real en Playwright (`0:30-0:32`), pero deja huecos vacíos grandes (`0:00`, `0:06`, `0:16`, `0:22`, `0:26`, `0:34`), no aplica el cambio `#B8400E` de 0:34 en `0:36-0:38` y cierra en blanco en 0:44. |

Promedio ponderado: 3.85

Tres arreglos, en orden de impacto (con el segundo del video):
1. En `0:28`, `0:12-0:14` y `0:24` (Legibilidad y Recurso visual): haz que la tarjeta de Playwright entre ya opaca desde el inicio de `0:28` para evitar el cuadro casi invisible, termina de barrer la cortina de `0:12-0:14` para que las tarjetas `ANTES` y `DESPUÉS` de Impeccable se lean enteras sin palabras partidas, y agranda los dos comandos de instalación en `0:24`.
2. En `0:34-0:38` (Retención, Valor y Recurso visual): el terminal de `0:34` anuncia `Cambio detectado: bg #0D0D0B -> #B8400E` y la voz dice que Claude ajusta el diseño en vivo, pero `0:36-0:38` muestra una tarjeta oscura estática con métricas de ejemplo (`+67%`, `4.8x`) donde solo avanza la barra verde; muestra el cambio visual real de color/layout sobre la página en esos segundos.
3. En `0:22`, `0:44` y `0:00-0:02` (Retención, Cierre y Gancho): llena la pantalla vacía de `0:22` mostrando los comandos desde el arranque de la sección, mantén la tarjeta resumen de `0:42` visible hasta el final en `0:44` sin borrar la escena a blanco, y en `0:02` muestra primero una web morada "sin setup" antes de enseñar la versión editorial (`grilla.png` también gana aire si subes o ajustas el subtítulo de portada).

Error grave: no