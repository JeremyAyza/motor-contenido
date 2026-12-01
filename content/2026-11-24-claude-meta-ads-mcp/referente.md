# Referente: Claude + Meta Ads MCP

## 1. Ficha

- **Cuenta:** `@martinpereiraa.ia` (visible en la tarjeta de DM de cierre, 27.5–30.5 s)
- **Origen:** archivo `meta.mp4` subido directamente por Jeremy
- **Duración:** 31,1 s (`933` cuadros a 30 fps, `720×1280`, 9:16)
- **Idioma original:** español rioplatense (voseo: *conectás, buscás, copiás, pedile, sumás, comentá*)

## 2. El gancho (0 a 3 s)

- **0,0–1,0 s:** Fondo oscuro `#090C0C`. En la mitad superior (`y = 200..440`), la mascota naranja de Claude (`#D97757`) sostiene un sable luminoso cyan (`#26E0CE`) frente al logo azul de Meta (`#0064E0`). En la mitad inferior (`y = 480..960`), close-up del presentador animado mirando a cámara con micrófono. Título superior: `CLAUDE ACABA`.
- **1,0–2,2 s:** Flash blanco breve en `1,0 s`; un corte diagonal con chispas cyan parte el logo de Meta mientras la mascota avanza hacia la derecha. El título cambia a dos líneas: `CLAUDE ACABA DE MATAR A` (blanco ~32 px) y `META.` (cyan gigante ~64 px con glow). El presentador abre los ojos en sorpresa (`1,0 s`) y luego levanta una ceja cómplice (`1,5 s`).
- **2,3–3,0 s:** Se limpia el gancho; aparece la vista completa del presentador sentado en su escritorio (`y = 480..960`) y en la zona superior arranca el primer diagrama (`Claude` conectado por puntos cyan a un recuadro punteado).
- **Voz (0,0–2,2 s):** *"¡Claude acaba de matar a Meta!"*

## 3. El mundo y el aspecto (en lienzo de 540×960 px)

- **Fondo:** Negro carbón `#090C0C` con resplandor radial tenue teal `#0E2B2A` detrás del escenario UI y detrás del presentador.
- **Zonas (en el referente):**
  - `y = 18 a 95`: Título de escena centrado en mayúsculas, 2 a 4 palabras, blanco con una palabra o cifra resaltada en acento cyan.
  - `y = 105 a 460` (~37 % del cuadro): Escenario UI / tarjetas oscuras centradas (~450 px de ancho, márgenes ~45 px por lado).
  - `y = 465 a 500`: Subtítulos centrados en mayúsculas (`~18–20 px`), blancos con palabra activa en acento.
  - `y = 490 a 960` (~49 % del cuadro): Presentador animado en escritorio con micrófono, termo y mate sobre una línea de neón cyan. *(Adaptación solicitada por Jeremy para `@jacket.dev`: reemplazar este presentador fijo de media pantalla por el avatar de la cuenta apareciendo por momentos/partes y ocupando máximo 1/3 del alto, para dar más espacio y claridad al escenario UI).*
- **Qué persiste:** El fondo oscuro con resplandor teal, la zona fija de títulos arriba, el estilo coherente de tarjetas dark SaaS y la posición del presentador/marco. En cada bloque se limpia la tarjeta UI anterior (con transición rápida tipo barrido horizontal o zoom-pop) para dar paso a la siguiente pantalla del flujo.
- **Títulos:** Sans-serif bold/extra-bold, centrado, mayúsculas, ~34–40 px (`64 px` en `"META."` del gancho y `"30"` del reloj), blanco `#FFFFFF` con palabra clave en `#26E0CE` y sutil glow.
- **Texto de interfaz:** Rótulos concisos de `14–18 px` dentro de tarjetas oscuras (`Claude`, `Meta Ads`, `tu_cuenta`, `Personalizar`, `Conectores`, `Agregar conector personalizado`, prompt del chat y comentario/DM). Máximo una idea corta por tarjeta.
- **Colores con función:**
  - `#090C0C`: fondo principal.
  - `#13181A` / `#161D20`: tarjetas, barras de búsqueda y modales dark.
  - `#232E32`: borde fino `1 px` de tarjetas inactivas.
  - `#26E0CE` (cyan/teal luminoso): acento funcional para palabras clave, conexiones activas, estado seleccionado, botones primarios (`Copiar link`, `Agregar`, `Guía`), cursor, curva de tendencia y sello `PUBLICADA`.
  - `#D97757`: naranja de marca/mascota Claude.
  - `#0064E0`: azul de Meta.
  - `#FFFFFF` / `#9CA3AF`: texto principal e información secundaria.
- **Materiales y acabado:** Ilustración flat limpia + UI dark mode moderna de esquinas redondeadas (`12–16 px`), bordes finos (`1 px`), glow discreto en elementos activos y un sello inclinado con doble borde (`PUBLICADA`) en el remate.
- **Cuadros del aspecto (12 segundos):** `0.5, 1.5, 3.5, 6.0, 7.5, 9.5, 12.0, 15.0, 16.5, 21.5, 24.5, 29.0`

## 4. Escena por escena

| Tiempo | Qué se ve | Qué se dice (resumido) | Recurso visual | Entrada |
|---|---|---|---|---|
| 0,0–2,2 s | Mascota Claude con sable cyan parte el logo de Meta tras flash blanco (`1,0 s`); título gigante `META.`; close-up sorprendido | "¡Claude acaba de matar a Meta!" | Mascota + logo + corte luminoso | Corte + flash + zoom |
| 2,2–5,1 s | Pill `Claude`, puntos cyan que conectan con tarjeta `Meta Ads / tu_cuenta` pasando de punteada a `CONECTADO` | "Ahora conectás tu cuenta de Meta Ads adentro de Claude" | Diagrama de conexión + tarjeta estado | Zoom-out escritorio + pop |
| 5,1–8,6 s | Tres tarjetas apiladas una por una: `CAMPAÑAS (en marcha)`, `ANUNCIOS (todos a la vez)`, `MÉTRICAS (leídas por Claude)` | "...y te crea campañas, maneja tus anuncios y te lee las métricas." | Lista de 3 tarjetas con íconos en badge cyan | Pop secuencial vertical |
| 8,6–10,3 s | Reloj circular minimalista con aguja girando y cifra gigante `30 SEGUNDOS` | "Se hace en 30 segundos." | Reloj vector + cifra grande | Fade + giro rápido + barrido |
| 10,3–13,6 s | Barra oscura de Google tipeando `Meta Ads MCP`; resultado `mcp.facebook.com > ads`; cursor pulsa `Copiar link` → píldora `Link copiado` | "Buscás en Google Meta Ads MCP y copiás el link." | Interfaz navegador / buscador | Pop + tipeo + click + barrido |
| 13,6–17,7 s | Panel lateral de Claude (`Personalizar` → `Conectores` → `+`) → modal `Agregar conector personalizado` (`Meta Ads`, `https://mcp.facebook.com/ads`) → toggle activo | "Vas a Claude, Personalizar, Conectores, el más y pegás el link." | Interfaz app Claude + modal formulario | Cursor + apertura modal + toggle |
| 17,7–21,9 s | Ventana de chat Claude tipeando el prompt; arriba aparece píldora `Meta Ads`; debajo tarjeta `Tendencia oculta en tus anuncios` con curva ascendente y rótulo `esto no lo veías` | "Ahora pedile: Encontrá tendencias en mis anuncios que yo nunca vería." | Chat UI + gráfico de líneas ascendente | Tipeo + trazo animado + barrido |
| 21,9–26,5 s | Encabezado `higgsfield + Claude`; grilla de 10 creatividades (`2×5`); luego barra `Campaña · Meta Ads` con 10 ranuras llenándose y sello `PUBLICADA` | "Y si le sumás Higgsfield, te diseña 10 anuncios y te arma la campaña entera." | Grilla de 10 tarjetas + barra de campaña + sello | Pop rápido en cadena + golpe de sello |
| 26,5–31,1 s | Caja de comentarios (`Agregá un comentario...`), burbuja `vos META · Enviado`, y debajo tarjeta DM `@martinpereiraa.ia · te mandé la guía completa` + botón `Guía` + corazón | "Comentá META y te mando la guía completa por DM." | Interfaz comentarios + notificación DM | Aparición secuencial + hold final |

## 5. El ritmo

- **10 a 12 cambios visuales cada 10 s** (aprox. 1 microcambio cada 0,8–1,2 s).
- Nunca queda quieto más de 1,5 s: incluso en las explicaciones cortas hay cursores moviéndose, texto escribiéndose letra por letra, tarjetas apilándose o la aguja del reloj avanzando.
- Usa barridos horizontales veloces (`whip` / motion blur) al cambiar de gran bloque (`9,9 s`, `13,0 s`, `22,0 s`).

## 6. El cierre

- Muestra visualmente el flujo completo del CTA: caja de comentario + comentario enviado (`META`) + tarjeta de mensaje directo con el recurso (`Guía`).
- Pide una sola acción directa: `"Comentá META y te mando la guía completa por DM"`.

## 7. Para copiar

- **Lo que se lleva:**
  - La estructura de 9 bloques en ~31 s (`target: 31`).
  - El fondo oscuro con resplandor teal, tarjetas dark SaaS con bordes finos de 1 px y un único color acento brillante para conexiones, selección, curva, sello y palabra clave.
  - La progresión visual paso a paso (conexión → 3 capacidades → 30 s → búsqueda → conector → prompt+gráfico → grilla 10 anuncios+campaña → cierre interactivo) con un cambio cada ~1 s.
  - Los logos/interfaces reales (Claude, Meta, Google, Higgsfield) recreados fieles por la regla 6 de `AGENTS.md`, sin dibujar tachaduras ni cortes encima del isotipo de ninguna marca (`docs/referencia/kit-video.md`).
- **Lo que no se copia / se adapta:**
  - El personaje, nombre (`@martinpereiraa.ia`), firma y voseo argentino: pasa a `@jacket.dev` (marco, pestaña, puntos, firma, voz Rada en español neutro).
  - El presentador fijo ocupando el 50 % inferior: se reemplaza por el avatar de Jeremy por partes/momentos (`≤ 1/3` del alto de pantalla), dando mayor área y claridad a las interfaces.
