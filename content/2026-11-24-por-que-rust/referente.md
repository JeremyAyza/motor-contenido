# Referente: Why Rust? (parodia estilo Rick's Memory Lab)

## 1. Ficha

- **Archivo:** `reel_(1).mp4` (subido por Jeremy el 2026-11-24)
- **Duración:** 146,9 s (~2 min 27 s, 720×1280 a 30 fps)
- **Formato equivalente:** `largo` (130–160 s)
- **Tema:** Por qué todos están usando Rust: control de bajo nivel sin bugs de memoria ni overhead de garbage collector (ownership, borrow checker y comprobación en compilación).

## 2. El gancho (0 a 3 s)

- **Cuadro 1 (0–1,8 s):** Fondo oscuro `#0F181B`. Arriba a la izquierda kicker naranja/ocre `MEMORY LAB / 01`, título grande blanco `WHY RUST?` y subtítulo gris `Speed. Control. A different approach to memory.`. A la izquierda el presentador (Rick de pie con laptop). A la derecha un círculo con borde punteado amarillo-lima girando, donde aparece con pop el logo oficial de Rust dentro de una tarjeta crema redondeada.
- **Voz (0,0–5,4 s):** "Why is everyone suddenly using Rust? Because Rust is trying to solve a problem systems programmers have had for decades."
- **Subtítulos:** Píldora oscura centrada abajo con la palabra dicha en verde lima (`#C3ED7B`) y el resto en blanco.

## 3. El mundo y el aspecto (en lienzo 540×960)

- **Fondo:** Oscuro azul-petróleo casi negro (`#0F181B`), con líneas sutiles de circuito/bastidor vertical a izquierda y derecha, y un trapecio en perspectiva en el piso (`#1A292F`, de y 835 a 865). Un óvalo/foco más claro (`#1A2B2E`) ilumina la zona derecha donde ocurre el diagrama.
- **Zonas (de arriba abajo en 540×960):**
  - Kicker de capítulo: y 52 a 65, izquierda (x 36), monoespaciado chico (~10–11 px), color ocre `#C89B54`, formato `SECCIÓN / 01` (25 pasos en total).
  - Título de escena: y 72 a 155, izquierda (x 36), bold uppercase blanco (`#F3F5F2`), 28–34 px, 1 o 2 líneas cortas.
  - Subtítulo descriptivo del capítulo: y 165 a 185, izquierda (x 36), gris apagado (`#6B7E82`), 12 px, una oración corta.
  - Presentador: a la izquierda (x 15 a 135, y 250 a 620, ~25 % del ancho). En nuestro caso irá el busto del avatar de `@jacket.dev` abajo a la izquierda sin fondo (`avatar: {}`), o integrado en esa misma columna izquierda sin tapar el escenario.
  - Escenario principal (diagrama/objetos): zona derecha y centro-derecha (x 150 a 504, y 220 a 680), dentro del foco ovalado.
  - Subtítulos: píldora oscura semitransparente con borde fino, centrada en y 710 a 765 (en nuestro motor van en la zona estándar de y 812 a 880).
  - Firma del referente: abajo a la izquierda (`RICK'S MEMORY LAB` + mini barra de progreso naranja debajo). En nuestra réplica va el marco de `@jacket.dev` (pestaña, puntos y firma).
- **Qué persiste:** El escenario oscuro, las líneas de circuito laterales, el piso en perspectiva, el foco ovalado de la derecha y la columna del presentador se mantienen continuos todo el video. Solo cambia el diagrama dentro del foco (cajas, cubos de memoria, tarjetas de código, logos) con transiciones limpias entre conceptos.
- **Títulos:** Sans geométrica pesada (tipo Geist / Inter / Archivo Bold), todo en mayúsculas, alineado a la izquierda, blanco puro. Sin resaltar palabra dentro del título, el foco está en el ritmo de 2 líneas cortas.
- **Texto de interfaz:** Etiquetas monoespaciadas en tarjetas (`HEAP`, `DATA`, `pointer`, `FREED`, `GARBAGE COLLECTOR`, `COMPILE`, `RUN`, `THREAD 1`, `THREAD 2`, `OWNER`). Tamaños chicos en el original; en nuestra réplica deben respetar el mínimo del inspector (`>= 22 px` para etiquetas sueltas y `>= 12 px` dentro de `data-ui`).
- **Colores con función:**
  - `#0F181B`: fondo base laboratorio oscuro.
  - `#1A2B2E`: foco ovalado y piso.
  - `#C89B54` / `#B86A2E`: kicker, cubo `DATA` (naranja/cobre isométrico), resaltes cálidos.
  - `#C3ED7B`: palabra activa en subtítulos y estados `ok` / `COMPILE` / `SAFE` (verde lima).
  - `#D9534F`: alerta / fallo (`FREED`, `INVALID ACCESS`, `DATA RACE`, `ERROR / CORRUPTION`, `REJECTED AT COMPILE TIME`).
  - `#5BC0DE`: punteros y referencias (`pointer`, `&value`, `borrow`, `owner`).
- **Materiales y acabado:** Vector plano limpio con un toque isométrico simple (el cubo `DATA` en vista 2.5D con caras sombreadas), tarjetas oscuras `#112024` con borde fino de 1 px, esquinas de 6–8 px, líneas conectores finas con flechas y chips de código con sintaxis coloreada.
- **Cuadros del aspecto (12 segundos):** `1, 3, 12, 24, 30, 45, 57, 72, 87, 105, 123, 144`

## 4. Escena por escena (resumen de estructura y voz)

| Tramo | Qué dice la voz (resumido) | Qué se ve en el foco derecho | Recurso |
|---|---|---|---|
| 0–10 s | "¿Por qué todos usan Rust? Resuelve el problema de décadas: velocidad de C/C++ sin sus bugs de memoria." | Anillo lima + logo Rust -> badge `SYSTEMS PROGRAMMING` -> ficha `C / C++ LOW LEVEL CONTROL`. | Logo / Ficha |
| 10–21 s | "C y C++ dan control de bajo nivel para OS, bases de datos, navegadores y motores, pero con riesgo." | Grilla de celdas de memoria `00..07` + chip `RAM` -> pila de tarjetas (`OPERATING SYSTEMS`, `DATABASES`, `BROWSERS`, `GAME ENGINES`). | Capas / Matriz |
| 21–41 s | "Asignas memoria, guardas un puntero, la liberas y el puntero queda vivo: use-after-free, crashes o bugs silenciosos en producción, además de buffer overflows, null pointers, double frees y data races." | Cubo `DATA` en `HEAP` conectado a `pointer` -> cubo se vuelve caja roja `FREED` + `INVALID ACCESS` -> lista roja de 4 fallos (`BUFFER OVERFLOW`, `NULL POINTER`, `DOUBLE FREE`, `DATA RACE`). | Anatomía / Proceso |
| 41–58 s | "Java, Go, C# y JS usan Garbage Collector. Más fácil, pero el runtime agrega overhead, latencia impredecible y menos control." | Caja `GARBAGE COLLECTOR` conectada a logos (`Java`, `Go`, `C#`, `JS`) -> gráfica de picos de latencia (`LESS PREDICTABLE LATENCY`, `OVERHEAD / CONTROL`). | Datos / Comparación |
| 58–77 s | "Rust previene errores al compilar. Ownership: cada valor tiene un dueño; al salir de scope se limpia sin GC. Puedes prestar datos (borrowing) y el compilador sigue las reglas: muchos lectores o un escritor." | Flujo `COMPILE -> RUN` (check verde en compile) -> snippet `scope {}` con cubo `DATA` -> `END OF SCOPE` -> grafo `owner` -> `DATA` <- `&value` (`borrow`) -> regla `many readers` vs `one writer`. | Proceso / Anatomía |
| 77–93 s | "En concurrencia, si dos hilos modifican la misma memoria, Rust lo rechaza antes de correr. Mueve bugs de runtime a compilación." | `THREAD 1` y `THREAD 2` chocando en `DATA RACE` -> sello `REJECTED AT COMPILE TIME` -> timeline `COMPILE -> RUN` atrapando el `BUG` antes de `BEFORE PRODUCTION`. | Línea de tiempo / Comparación |
| 93–104 s | "El costo: el compilador es estricto, el borrow checker rechaza código que parece normal, cuesta aprenderlo, pero arreglas en desarrollo y no en producción." | Snippet `main.rs` con error en rojo del borrow checker -> diagrama `DEVELOPMENT -> PRODUCTION` ("FIX THE CAUSE EARLY"). | Captura anotada / Línea de tiempo |
| 104–114 s | "Hoy el software es concurrente, la seguridad importa y la escala es enorme." | Muchos hilos apuntando a un cubo `DATA` -> badge `MEMORY SAFETY MATTERS` -> multiplicación de cubos. | Escala |
| 114–132 s | "Por eso está en cloud, bases, navegadores, Linux Kernel, Microsoft, Google, AWS y Cloudflare, y en CLIs por su binario nativo sin intérprete." | Stack vertical (`CLOUD`, `DATABASES`, `BROWSERS`, `NETWORKING`, `DEV TOOLS`, `OS`) -> tarjetas blancas con logos (`Linux Kernel`, `Microsoft`, `Google`, `AWS`, `Cloudflare`) -> `main.rs` compilando a `BINARY` (`FAST STARTUP / LOW MEMORY FOOTPRINT`). | Capas / Artefacto |
| 132–147 s | "¿Por qué Rust ahora? Antes elegías rápido y peligroso o seguro y pesado. C/C++ confían en el dev; GC en el runtime; Rust obliga al compilador a probar la seguridad antes de correr." | Balanza/barras `SPEED + CONTROL` vs `MEMORY SAFETY` -> 3 filas finales (`C/C++ -> THE PROGRAMMER`, `GC -> THE RUNTIME`, `RUST -> THE COMPILER`). Cierre: `CHECK FIRST. THEN RUN.` | Comparación / Cierre |

## 5. El ritmo

- Cambia un elemento o capítulo cada 2–4 segundos (~25 micro-capítulos en 147 s), con cambios internos dentro de cada capítulo cada 1–1,5 s (celdas que se encienden, flechas, tarjetas que entran, cubos).
- Nunca se queda quieto más de 2 segundos porque la cámara o los diagramas van revelando pieza por pieza al ritmo de la voz.

## 6. El cierre

- Comparativa de 3 modelos mentales (quién verifica la memoria) + logo de Rust sobre caja `THE COMPILER / BEFORE THE PROGRAM RUNS` + `PERFORMANCE + SAFETY`.
- El referente no incluye un CTA explícito de comentarios/guardado en el video. (Jeremy pidió agregar un CTA polémico / que genere debate y comentarios).

## 7. Para copiar

- **Se lleva:** La estructura completa en bloques (~145 s, formato `largo`), el mundo oscuro de laboratorio (`#0F181B`), el foco ovalado a la derecha, los títulos cortos alineados a la izquierda con kicker superior, los diagramas de memoria (cubo 2.5D `DATA`, puntero `FREED`, picos de latencia del GC, borrow checker `many readers / one writer`, logos de industria y tabla final de 3 enfoques).
- **Se cambia por marca `@jacket.dev`:** Se quita a Rick y `RICK'S MEMORY LAB`; entra el avatar de Jeremy a la izquierda, la pestaña y firma de `@jacket.dev`, la voz de Rada (`tempo` 1,12–1,25 según duración) y el acento cálido/lima adaptado a la paleta y al contraste 4.5:1 del inspector. Los logos (Rust, Java, Go, C#, JS, Linux, Microsoft, Google, AWS, Cloudflare) van con `<Logo>` fiel al original (regla 6).
