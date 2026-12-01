# Estado: 2026-11-24-por-que-rust

- **Fase:** Aprobado en Puerta B (2026-11-24), retenido localmente sin publicar por indicación expresa de Jeremy ("el tuyo que acabas de hacer marcalo como aprobado, no lo subas").
- **Paso siguiente:** Cuando Jeremy decida publicarlo, correr `npm run video:publicar -- content/2026-11-24-por-que-rust` (y luego `npm run video:cosechar`).
- **Métricas de anclaje:**
  - Cambios al guion visual después de `video:congelar`: `0`.
  - Uso de biblioteca: `0 %` del tiempo en pantalla (techo 50 %; la biblioteca estaba vacía al emparejar).
- **Decisiones de Jeremy (Puerta A, 2026-11-24):**
  - Mantener el tema exacto de Rust (ownership y borrow checker) pese a `go-vs-rust` reciente.
  - CTA de dilema productivo para generar debate y comentarios: "¿Vale la pena pelear con el borrow checker de Rust, o para la mayoría basta con elegir Go o TypeScript? Te leo en comentarios."
  - Visuales 100 % código limpio en Remotion (SVG/React + cubo 2.5D + tarjetas + logos oficiales), sin generar imágenes con IA.
  - Duración fiel (~154,2 s frente a objetivo de 147 s, dentro del ±10 %) y avatar abajo a la izquierda durante todo el video.
- **Crítica ciega (ronda 1, promedio 3.40, `Error grave: no`):**
  - Arreglado en render 2: gancho visible y lleno desde el segundo 0 con el contraste velocidad C/C++ vs sin bugs de RAM; escenas `garbage-collector`, `borrowing` e `industria-cli` con cambios cada ~1-2 s y avatar visible en las 12 escenas; sello `NO COMPILA` en `concurrencia` fuera del cubo `DATA RACE` y dentro del margen; bloque `main.rs` más grande y sin subrayado superpuesto en `curva-aprendizaje`.
  - Sin cambiar (por ser réplica fiel de la voz/estructura del referente): la duración total larga (~154 s) y el tono del guion grabado en voz (`Sumale`, `&value`).
- **Render final:**
  - `out/video.mp4` (`sha256: 778e57ea4c160216685c8af57e9339f5a8d7b7f5e7f01c597766ab60d75702e9`)
  - Inspector: `✓ Sin problemas`
