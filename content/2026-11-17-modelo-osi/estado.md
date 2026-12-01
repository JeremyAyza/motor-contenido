# Estado: 2026-11-17-modelo-osi

Réplica para @jacket.dev del Reel de @rick.theengineer que explica el modelo OSI siguiendo el viaje de una foto (135,4 s). Jeremy pasó el video como archivo (`Downloads/a.mp4`), no como URL: el análisis se hizo con whisper.cpp y cuadros de ffmpeg, sin el subagente `analista-referente` (ver `referente.md`).

## Fase

**Aprobado, sin publicar.** `out/video.mp4`, 2:14 con la voz de Rada, sha256 `210235f35ff63d551b7d0e9c06f691dfb5c14671595823148677cd277e7646b6`. Puerta B (2026-11-17): primero "Todavía no" y después "aprobada, pero no la publiques". `gateB` anotada con ese sha256. Ya se usaron los dos renders completos.

Avisos del inspector que quedan, defendidos:
- "7 palabras en pantalla en 0,0 s": las 6 del gancho más el texto de la interfaz del teléfono.
- "Imagen quieta 2,5 s desde 65,5 s" (escena enlace): un punto chico corre del teléfono al router mientras la voz explica la MAC; el inspector no lo cuenta como cambio.

## Paso siguiente

1. No publicar hasta que Jeremy lo pida. Cuando lo pida: `npm run video:publicar -- content/2026-11-17-modelo-osi` (la puerta B ya tiene el sha256).
2. Si pide cambios: por escena y con `video:render --forzar`.
3. `npm run video:cosechar -- content/2026-11-17-modelo-osi` y, cuando se publique, las métricas a las 48 horas y a los 7 días.
4. Nada commiteado todavía: la pieza, `accounts/dev.json` (Rada) y `docs/reel.md` (voz y licencia) esperan a que Jeremy pida el commit.

## Crítico ciego (ronda 1, sobre el render 1)

3,65 de promedio, sin error grave y sin puntos bajo 3, así que no corresponde una segunda ronda (`video-critica.md`). Gancho, retención y legibilidad sacaron 3; lo demás, 4.

Arreglado antes del render final:
- **Legibilidad:** texto de los paneles más grande (filas de 16 px y títulos de 14 px), DNS y TCP/UDP más legibles, "Ejemplo ilustrativo" dentro del panel DNS en vez de detrás de las placas. En el mapa, "Ruta ilustrativa" pasó al panel de abajo (chocaba con "NUEVA YORK") y la etiqueta "PARA 203.0.113.7" ya no tapa "Seúl".
- **Retención:** el cierre ya no queda quieto: dos pulsos de luz recorren el cable hasta el último cuadro. El mapa suma un panel con los saltos que cuenta en vivo.
- **Inspector del render 1:** "RUTA ILUSTRATIVA" fuera del margen al entrar el mapa (error), el vacío bajo los teléfonos de "segundo" (más altos), el vacío bajo el mapa (panel nuevo) y 2,5 s quietos en "enlace" (un punto que corre del teléfono al router).

Sin arreglar, a propósito:
- **El gancho hablado:** Jeremy eligió "Gancho como el original".
- **La duración (2:14):** una réplica dura lo que su referente (`target` 135,4 s).
- **Los dos pedidos del CTA:** Jeremy pidió guardar o compartir.
- **Los 2 s por capa del diagnóstico:** van con la voz del original.

## Decisiones de Jeremy (puerta A, 2026-11-17)

- Pedido: "Quiero copiar ese video con nuestro branding y avatar. Sin perder la claridad. el CTA debe ser una recomendacion a guardar o compartir el video para la proxima vez que tengas una entrevista o algo así". Si hace falta una imagen con IA, con su suscripción de Antigravity (`agy -p ...`).
- **Historia:** "Camila le manda una foto de Seul (Corea Sur) a New York a su novio". La foto sigue siendo la de su gato.
- **Isométrico:** "Isométrica en código (Recomendada)".
- **Gancho y CTA:** "Gancho como el original (Recomendada)". El CTA va solo al final: "Guárdalo para tu próxima entrevista, o mándaselo a quien esté preparando una". `video:script` avisa de dos pedidos en el post; se mantiene porque Jeremy pidió "guardar o compartir".
- **Voz (2026-11-17):** Jeremy sacó el plan Starter de ElevenLabs (licencia comercial) y pidió poner la clave en `.env` ("ponla en el .env"). De tres voces latinas con muestras (Rada, Juan, Fernando Martínez) y Eric, eligió "Rada". Quedó como voz de la cuenta (`accounts/dev.json`, `docs/reel.md`), con Juan de respaldo. El post ya no lleva "Voz con IA: elevenlabs.io".
- **Foto del gato:** "Generada con agy (Recomendada)". Quedó en `img/gato.jpg` (480×480), generada con `agy -p` el 2026-11-17 y revisada: un gato atigrado en un sofá, sin texto.

## Decisiones de esta pieza

- **Estructura de Rick, en 16 escenas y en su orden:** gancho, segundo, capas, las siete capas (aplicación a física), ruta, encapsulamiento, reversa, diagnóstico, TCP/IP y cierre.
- **El mundo:** fondo azul noche con grilla en perspectiva (`world.tsx`) y el HUD de Rick con "SEÚL" y "NUEVA YORK", la línea del viaje y el título del momento en el color de la capa. La pila de siete placas está en `iso.tsx` (SVG con proyección propia, no CSS 3D, para que las etiquetas caigan en coordenadas conocidas) y `stack.tsx` (dónde está la pila en cada momento: vista general o capa activa grande, que sube una placa por escena).
- **Colores por capa:** 7 naranja, 6 rojo, 5 rosa, 4 violeta, 3 índigo, 2 azul, 1 turquesa, como Rick. De @jacket.dev: el acento `#8B85FF` en el HUD de las escenas sin capa, los subtítulos, el CTA, el marco, la firma, el medidor "Capas" (7 casillas, una por capa) y el avatar en lugar de Rick en capas, encapsulamiento, diagnóstico, TCP/IP y cierre.
- **Ruta Seúl → Nueva York:** Seúl, Busan, cable bajo el Pacífico, Los Ángeles, Chicago y Nueva York, en un mapa esquemático rotulado "Ruta ilustrativa" (no se dibujan costas reales).
- **Datos:** solo los del Reel de Rick (HTTP, DNS, 7.680.000 → 312.680 bytes, 24,6×, AES-256, TCP/UDP, 203.0.113.7, 192.168.1.23, 64 saltos, MAC, fibra, cobre y acero). Los paneles con cifras llevan "Ejemplo ilustrativo". La MAC `3C:22:FB:9A:41:07` es de ejemplo.
- **Voz:** Rada a `tempo` 1,4 (el tope), porque el guion en español tiene 462 palabras contra unas 370 del original. Salió en 134,1 s.
- **Comparación con el referente** (`out/comparar.png`, sobre el storyboard): coinciden el fondo oscuro, la pila neón, el número grande arriba a la izquierda, el HUD, los paneles de datos bajo la pila, la cuadrícula de pedazos y las dos pilas del cierre. Diferencias aceptadas: las placas de Rick son algo más grandes y con más brillo; su mapa es real y el nuestro esquemático; el avatar es un busto y Rick está de cuerpo entero.

## Anclaje

- Cambios del guion visual después de emparejar: 0.
- Biblioteca vacía: todas las escenas son nuevas; 0 % del tiempo en pantalla sale de la biblioteca.
