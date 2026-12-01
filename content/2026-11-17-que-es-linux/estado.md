# Estado: 2026-11-17-que-es-linux

Réplica para @jacket.dev del Reel de @rick.theengineer que explica qué es Linux (147,1 s). Jeremy pasó el video como archivo (`Downloads/b.mp4`), no como URL: el análisis se hizo con whisper.cpp y cuadros de ffmpeg, sin el subagente `analista-referente` (ver `referente.md`).

## Fase

**Aprobado, sin publicar.** `out/video.mp4`, 2:34 (154,6 s, un 5 % sobre el `target`), con la voz de Rada a `tempo` 1,4. sha256 `09a89cf696710a0a91be9ed3d9b6b458fff179a6cbf91e83e4f590ede5f75f5d`. Puerta B (2026-11-17): Jeremy dijo "apruebo no publiquees"; `gateB` anotada con ese sha256. Ya se usaron los dos renders completos.

Aviso del inspector que queda, defendido:
- "10 palabras en pantalla en 76,0 s": es la cadena `-rw-r--r--`, dibujada letra por letra para encender r, w y x; el inspector cuenta cada carácter como una palabra.

## Paso siguiente

1. No publicar hasta que Jeremy lo pida.
2. Cuando lo pida: `npm run video:publicar -- content/2026-11-17-que-es-linux` (la puerta B ya tiene el sha256).
3. Si pide cambios: por escena y con `video:render --forzar`.
4. Después: `npm run video:cosechar -- content/2026-11-17-que-es-linux` y las métricas a las 48 horas y a los 7 días.
5. Nada commiteado. `img/linus.jpg` está en el `.gitignore` de la pieza (es de terceros); en otra máquina se baja de nuevo desde `assets/catalog.json → linus-torvalds`.

## Crítico ciego (ronda 1, sobre el render 1)

3,65 de promedio, sin error grave y sin puntos bajo 3, así que no corresponde una segunda ronda (`video-critica.md`). Gancho, retención y legibilidad sacaron 3; lo demás, 4.

Arreglado antes del render final:
- **Legibilidad:** el título de distros bajó y ya no choca con "02 · DISTRO"; "Mismo kernel" bajó bajo las cajas y ya no tapa los logos; la lluvia de píxeles ya no pasa sobre los nombres de las distros; los discos de Windows aparecen al empezar archivos; la terminal suma Shell, Bash y Zsh mientras la voz los nombra, antes del primer comando.
- **Inspector del render 1:** la pantalla de la PC retro como interfaz (`data-ui`), los rótulos de las placas de distros dentro del margen, la ecuación de distros a 24 px y con los signos pegados (5 palabras), python3 dentro del margen, la nube de comandos del cierre se apaga antes de llegar al borde y "Todo al día" se dispara en "mantienen", lejos del corte.

Sin arreglar, a propósito:
- **Adelantar la tesis (Linux es un kernel) al gancho:** en una réplica manda el gancho del referente.
- **Recortar archivos, comandos y el modelo mental para bajar a 2:00:** una réplica sigue la estructura y dura lo que su referente.
- **La barra de pestañas chica (12 px):** es interfaz, como la de Rick; con 7 pestañas en 468 px no entra más grande.

## Decisiones de Jeremy (puerta A, 2026-11-17)

- Pedido: "Quiero copiar ese video con nuestro branding y avatar. Espero poder alcanzar el mismo arte visual sin complicarnos tantos. Espero no perder perder la claridad. Dame una sugerenia de CTA para disaparar mas el reel." Si hace falta una imagen con IA, con su suscripción de Antigravity (`agy -p ...`).
- **Arte 3D:** "Alambre en código + PC con agy (Recomendada)".
- **Linus Torvalds:** "Foto libre de Wikimedia".
- **CTA:** "Enviar a un amigo (Recomendada)": "Mándaselo a ese amigo que todavía le tiene miedo a la terminal".
- **Color:** "Mundo verde, violeta en lo clave (Recomendada)".

## Decisiones de esta pieza

- **Estructura de Rick, en 13 escenas y en su orden:** gancho, versiones, origen, kernel, distros, archivos, terminal, permisos, procesos, paquetes, servidores, modelo mental y cierre.
- **El mundo** (`world.tsx`): negro con grilla verde fósforo en perspectiva y neblina verde; desde el kernel, el HUD de Rick con siete pestañas (KERNEL a PAQUETES) que encienden el concepto del momento y avanzan una por una en el modelo mental.
- **El 3D, en código** (`wire.tsx`): una proyección propia en SVG para el cubo-kernel de alambre (con cubo interior y núcleo que late), las cajas, el globo y los racks. Sin CSS 3D.
- **Imágenes:** la PC retro verde, generada con `agy -p` el 2026-11-17 (`img/pc-retro.png`, revisada, sin texto); la foto de Linus Torvalds de Wikimedia Commons (Krd, CC BY-SA 4.0), con su crédito en pantalla y en el post, en el catálogo como `linus-torvalds`.
- **Logos:** Simple Icons, más AWS y Azure, que no están ahí: se sumaron al catálogo desde selfh.st/icons (CC BY 4.0).
- **Color:** de Rick, el verde fósforo para todo el mundo y el rojo para "Permission denied". De @jacket.dev: el violeta en los subtítulos, los sellos (Root, Sin papelera, Todo al día), "El puente", "Mismo kernel", "Un solo kernel", los contenedores conectados al kernel, el medidor "Conceptos" (7 casillas) y la tarjeta del CTA. El ámbar del sello ROOT de Rick pasó al violeta.
- **Avatar** en el lugar de Rick: de kernel a paquetes y en el cierre hasta "VPS".
- **Terminales:** todas rotuladas "Ejemplo ilustrativo"; los comandos son reales, las salidas son de ejemplo. No se usó `video:capture` porque los comandos son de Linux y la máquina es Windows.
- **Datos:** solo los del Reel de Rick (1991, Finlandia, Unix, distros, comandos, systemd, apt/dnf/pacman, Docker, Kubernetes, TOP500 500 de 500).
- **Gancho en pantalla:** "Exactamente, ¿qué es Linux?" (la voz dice "¿Qué es Linux, exactamente?"), para repetir el diseño de Rick: línea chica arriba y "LINUX?" enorme.
- **Comparación con el referente** (`out/comparar.png`, sobre la voz): coinciden el fondo negro, la grilla verde, el HUD de pestañas, el cubo-kernel al centro, el árbol de carpetas, la terminal arriba con el árbol abajo, las barras de CPU, las cajas de distros y paquetes, Docker sobre el kernel y la PC retro del cierre. Diferencias aceptadas: lo de Rick es más brillante y con objetos más grandes; su PC es más grande; su presentador es de cuerpo entero y el avatar es un busto.

## Anclaje

- Cambios del guion visual después de emparejar: 0.
- Biblioteca vacía: todas las escenas son nuevas; 0 % del tiempo en pantalla sale de la biblioteca.
