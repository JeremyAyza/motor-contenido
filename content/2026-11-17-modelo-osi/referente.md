# Referente: el modelo OSI explicado con una foto, de @rick.theengineer

Análisis hecho sobre el archivo que pasó Jeremy (`Downloads/a.mp4`, copiado en `out/referente.mp4`), sin el reproductor incrustado: la voz transcrita con whisper.cpp (`out/referente-transcripcion.srt`), una hoja de cuadros cada 5 s (`out/referente-hoja.jpg`) y la cuadrícula de 12 cuadros del aspecto (`out/referente-cuadros.jpg`). Todo queda en `out/`, que no entra en git: es de otra cuenta.

## Ficha

- **Duración:** 135,4 s, 720×1280, 30 fps. `target` 135 (±10 %: 122 a 149 s). Formato `largo`.
- **Idioma:** inglés, unas 370 palabras (2,7 por segundo). En español saldrán más: hará falta subir el `tempo` (hasta 1,4) o recortar palabras sin perder pasos.
- **Tesis:** un solo envío de una foto, que tarda un segundo, recorre las 7 capas del modelo OSI; cada capa tiene un trabajo, y conocerlas sirve para encontrar dónde falla algo. El internet real usa TCP/IP, más simple, pero OSI sigue siendo el mejor mapa.
- **Recurso central:** una historia con personaje (Lena le manda la foto de su gato a su hermano en Tokio) que sigue a un objeto (la foto) a través de una pila de capas.

## Estructura, con tiempos del original

| s | Beat | Lo que se ve |
|---|---|---|
| 0 a 5 | Gancho: "el modelo OSI explicado"; Lena va a mandar una foto de su gato a su hermano en Tokio | Chat de mensajería oscuro (Lena ↔ Brother) |
| 5 a 7 | Toca enviar; un segundo después él la ve | Dos teléfonos, "1 SECOND" grande, barra de tiempo |
| 7 a 15 | En ese segundo la foto pasó por 7 capas: el modelo OSI (Open Systems Interconnection) | Rick a la izquierda; pila isométrica de 7 placas neón rotuladas 7 a 1, "OPEN" en dorado |
| 15 a 28 | Capa 7, aplicación: empieza en la app; HTTP para webs, DNS para direcciones | "7 APPLICATION" grande arriba a la izquierda; la placa 7 encendida en naranja con la foto encima; fila de iconos de apps; chips HTTP/HTTPS/DNS; panel con https://example.com y `dig` → IP |
| 28 a 35 | Capa 6, presentación: se comprime y se cifra | Placa 6; panel "Raw pixels 7.680.000 bytes → JPEG 312.680 bytes", chips COMPRESS y ENCRYPT, "24,6× smaller" |
| 35 a 41 | Capa 5, sesión: se abre una conversación, como una llamada | "5 SESSION" en rosa; la foto ya es un bloque cifrado (AES-256) |
| 41 a 56 | Capa 4, transporte: se corta en piezas numeradas; TCP pide de nuevo la que se pierde; una videollamada usaría UDP, que la salta | "4 TRANSPORT" en violeta; la foto se parte en una grilla de cubos; foto con un hueco ("without #7"); dos tarjetas: TCP "waits for #7" contra UDP "skips #7, faster" |
| 56 a 64 | Capa 3, red: cada pieza lleva la IP de destino, como la dirección final de un paquete | Etiqueta "TO 203.0.113.7" sobre el bloque; panel IPv4 header (to, from, TTL, checksum) |
| 64 a 74 | Capa 2, enlace de datos: primero al router de casa, con la dirección MAC, como "llévalo a la oficina de correos de la esquina" | "2 DATA LINK" en azul; segunda etiqueta MAC; recorrido teléfono → router → Tokio |
| 74 a 84 | Capa 1, física: deja de ser foto; ondas de radio, señales eléctricas, luz en fibra bajo el océano; unos y ceros | "1 PHYSICAL" en turquesa; filas de binario; corte de un cable submarino (fibras, cobre, acero) |
| 84 a 93 | Los routers leen la IP de cada pieza y deciden por dónde, salto a salto, hasta Tokio | Mapa oscuro con la ruta Marsella → Suez → Mumbai → Singapur → Hong Kong → Tokio; "TOKYO" grande |
| 93 a 100 | Encapsulamiento: cada capa sumó su etiqueta, paquete dentro de paquete | Rick; cajas anidadas en azul |
| 100 a 110 | En Tokio todo al revés: las etiquetas salen una a una, las piezas se ordenan, se descifra, aparece el gato | "TOKYO · the same seven layers in reverse"; la pila subiendo; chips "MAC label off", "IP label off", "TCP label off", "AES-256 unlocked" |
| 110 a 120 | Si no llega, las capas ayudan a encontrar el problema: sin señal (1), sin router (2), perdida (3), faltan piezas (4), error de la app (arriba) | Rick a la izquierda; pila con "PHOTO NOT DELIVERED" y la capa revisada marcada "LOST" |
| 120 a 128 | El internet real no sigue las 7 capas; se usa TCP/IP, más simple | "OSI · 7 layers" contra "TCP/IP · 4 layers", las placas agrupadas (application, transport, internet, link) |
| 128 a 135 | Pero OSI es el mejor mapa: 7 capas, 7 trabajos, en un segundo, para que su hermano vea al gato | "7 LAYERS · 7 JOBS"; la pila de Lena unida por un cable a la de Tokio |

## Aspecto

- Fondo azul noche casi negro con una grilla en perspectiva y luz suave.
- La protagonista: una pila isométrica de 7 placas redondeadas con borde neón, en degradado por capa (7 naranja, 6 rojo, 5 rosa, 4 violeta, 3 índigo, 2 azul, 1 turquesa). La capa activa brilla y se separa; las demás quedan atenuadas debajo.
- HUD superior fijo: barra con "LENA" a la izquierda, "TOKYO" a la derecha, una línea de progreso y el título de la capa centrado en mayúsculas pequeñas, del color de la capa.
- El número de la capa enorme, arriba a la izquierda, con el nombre en mayúsculas al lado.
- Paneles de datos tipo terminal, oscuros, con monoespaciada pequeña, abajo de la pila.
- Rick de cuerpo entero a la izquierda en la apertura, el encapsulamiento, el diagnóstico y TCP/IP; la pila a la derecha.
- Subtítulos blancos centrados en la franja inferior, palabra dicha resaltada.

## Cuadros del aspecto

Los 12 segundos de `out/referente-cuadros.jpg`, en orden: 2, 7, 15, 30, 37, 50, 58, 75, 85, 98, 115, 132.

## Lo que no se copia

Rick, su nombre y su logo (va el avatar de @jacket.dev en su lugar), y ninguna frase textual: el guion se parafrasea.
