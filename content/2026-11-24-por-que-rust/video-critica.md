Paso 1 (en frío)
- De qué trata: Explica por qué cada vez más equipos eligen Rust para sistemas e infraestructura, comparando la velocidad con riesgo de memoria de C/C++ y el costo en latencia del garbage collector (Java, Go, C#, JS) frente a la verificación en compilación de Rust mediante ownership, borrowing y control de concurrencia.
- Tesis en una frase: Rust consigue el rendimiento de C y C++ sin garbage collector ni fallos graves de memoria porque obliga al compilador a verificar el ownership y los préstamos de RAM antes de ejecutar el programa.
- Me habría ido en: 0:03, porque en los primeros 4 segundos solo se lee "¿POR QUÉ RUST?" con una pregunta genérica ("¿Por qué todos están eligiendo Rust ahora?") y el logo de Rust girando sobre un fondo muy vacío; la promesa real ("velocidad de C o C++ sin bugs de RAM") tarda 6 segundos en llegar. Si pasas ese inicio, también cansa entre 1:51 y 2:16 cuando estira el cierre tras haber terminado la explicación técnica.
- Qué haría al final: pasar
- A quién se lo mandarías: A un desarrollador junior o estudiante que programa en JS, Python o Go y pregunta qué tiene de especial Rust o cómo funciona el borrow checker, porque los diagramas de puntero colgado y lectores/escritor se entienden fácil sin saber C++.

Paso 2 (con el brief)
- ¿Coincide la tesis? sí, porque la pieza no tiene brief (`paso-2-brief.md` indica juzgar la tesis con lo entendido en el paso 1) y la tesis captada en frío se sostiene de principio a fin desde el planteamiento hasta la síntesis comparativa del cierre.

| Punto | Peso | Puntaje | Por qué |
|---|---|---|---|
| Gancho | 15% | 2 | El cuadro 1 solo muestra "¿POR QUÉ RUST?" y un logo con mucho fondo vacío, la voz abre con una pregunta genérica sin tensión, y la promesa fuerte tarda 6 s en aparecer en una cajita apretada (`VELOCIDAD C / C++`). |
| Tesis | 15% | 4 | La tesis queda clara y coherente durante los 2:34, aunque sigue una estructura explicativa clásica más que aportar un ángulo propio. |
| Valor | 15% | 4 | Explica de forma visual y accesible `use-after-free`, ownership por scope y la regla de muchos lectores o un escritor, útil para quien se inicia en memoria y Rust. |
| Retención | 10% | 3 | Con 2:34 resulta largo para un Reel y tiene tramos estáticos de 4 a 6 s (`0:00-0:05`, `0:32-0:36`, `0:52-0:58`, `1:16-1:20`), además de un tramo estirado de 1:51 a 2:16 después del núcleo técnico. |
| Compartible | 10% | 4 | La síntesis final de los tres modelos de confianza (2:17-2:26) y la tarjeta de lectores contra escritor (1:22-1:26) se entienden por sí solas para mandar por DM. |
| Cierre y CTA | 10% | 4 | Cumple la promesa del título y cierra con un único debate específico del tema (borrow checker vs Go o TypeScript en comentarios), aunque no vuelve en bucle natural al gancho. |
| Voz y guion | 5% | 4 | Frases cortas, directas y claras; solo desentonan leer `&value` en medio de una frase (1:14) y mezclar "Sumale" (0:38) con el tuteo del resto del guion. |
| Legibilidad en el celular | 10% | 3 | Los subtítulos se leen bien, pero en `grilla.png` el subtítulo inicial queda cortado a la mitad, en 1:28-1:32 el sello `RECHAZADO AL COMPILAR` tapa el cubo `DATA RACE`, y en 1:42-1:50 el subrayado rojo pisa `x += 1; // error` en un bloque de código pequeño. |
| Recurso visual y composición | 10% | 3 | Buenos diagramas en puntero colgado, ownership y borrowing, pero hay huecos vacíos grandes en 0:00-0:06, 1:02-1:04 y sobre todo 2:02-2:10, donde además el avatar desaparece de golpe en toda la escena 11 y `MEMORIA VERIFICADA` salta a 50% en el GC. |

Promedio ponderado: 3.40

Tres arreglos, en orden de impacto (con el segundo del video):
1. Reescribir y rediseñar el gancho (0:00 a 0:08): abrir desde el segundo 0 con el contraste visual y verbal ("Velocidad de C++, sin bugs de RAM") en el centro del lienzo, quitar la pregunta genérica inicial, corregir la caja apretada de `VELOCIDAD C / C++` en 0:06 y ajustar el cuadro 0:00 para que `grilla.png` no corte el subtítulo por la mitad.
2. Recortar el cierre estirado y corregir huecos de composición (0:52-0:58 y 1:51-2:16): reducir la duración total eliminando relleno en `ESCALA EN PARALELO` (1:51-2:01) y `DE LINUX A LA NUBE` (2:02-2:16), mantener al avatar visible en la escena 11 para no dejar vacía la mitad inferior en 2:04-2:10, acelerar el fade-in del título en 2:02 y añadir cambio visual cada 2-3 s en 0:52-0:58.
3. Limpiar choques de texto y legibilidad en celular (1:28-1:32 y 1:42-1:50): mover el sello `RECHAZADO AL COMPILAR` fuera del cubo `DATA RACE` en 1:28-1:32 para que ambos se lean completos, y agrandar el bloque `main.rs` en 1:42-1:50 bajando el subrayado ondulado rojo para que no pise `x += 1; // error`.

Error grave: no
