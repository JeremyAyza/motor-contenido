# Estado: 2026-11-24-claude-meta-ads-mcp

- **Fase actual:** Puerta B (render final listo y validado sin errores ni avisos del inspector; esperando confirmación de Jeremy para publicar).
- **Paso siguiente:** Si Jeremy aprueba publicar, anotar `gateB { approved: true, date: "2026-11-24", video: "57748bb652abc1b8287f249055a42b643c6395bcf3757eecd2f4d7f577b0f067" }` en `video.json` y correr `npm run video:publicar -- content/2026-11-24-claude-meta-ads-mcp` (luego `npm run video:cosechar -- content/2026-11-24-claude-meta-ads-mcp`).
- **Archivo final:** `out/video.mp4` (`33,1 s`, 1080×1920 a 30 fps, `sha256: 57748bb652abc1b8287f249055a42b643c6395bcf3757eecd2f4d7f577b0f067`).
- **Inspector final:** `✓ Sin problemas`.

## Medición de anclaje

- Cambios al guion visual después de `video:emparejar`: `0`.
- Tiempo en pantalla salido de la biblioteca: `0 %` (techo `50 %`; la biblioteca estaba vacía, todas las escenas son nuevas).
- Similitud con las últimas 3 piezas: réplica parecida del referente `@martinpereiraa.ia` (`meta.mp4`), con dirección `capa-por-capa` dark-cyan y reemplazo del presentador fijo por avatar por momentos.

## Decisiones de Jeremy (Puerta A)

- **Tema y fidelidad:** "Mantener el flujo completo: Claude + Meta Ads MCP + Higgsfield en español neutro. Respeta los 9 bloques y el ritmo de 31 s del original sin rehacer la estructura."
- **Gancho inicial:** "Meta Ads absorbido dentro de Claude ('Claude ya controla Meta Ads por ti'). Mantiene el impacto y el flash en 2 s moviendo la tarjeta limpia de Meta Ads al nodo de Claude sin cortar su logo."
- **Avatar por partes (máx. 1/3):** "Por momentos en escenas clave (gancho, 30 s, hallazgo y CTA) en esquina inferior al 25-30 % de alto. Entra y sale según la frase y deja el escenario completo libre para los pasos de UI."
- **CTA para comentarios:** "Dilema de dos bandos ('¿Le darías acceso a tu presupuesto o solo a métricas? Comenta SOLO MÉTRICAS o PILOTO AUTOMÁTICO'). Genera debate real en dos palabras sin depender de bots de DM."

## Crítico ciego y ajustes aplicados

- Ronda 1 (`critico-ciego-video`, promedio ponderado `3,90`, `Error grave: no`).
- **Arreglado antes del render final:**
  1. `absorbe`: titular partido en dos líneas (`Claude ya controla` / `Meta Ads` sin huérfana), chips de capacidades y avatar desde el cuadro 0 para equilibrar `grilla.png`.
  2. `higgsfield`: frase puente bajo `higgsfield + Claude` (`Genera creatividades y las pasa al conector MCP`) y miniaturas reales de anuncios con etiqueta de CTA.
  3. `cierre`: ambas posturas (`SOLO MÉTRICAS` y `PILOTO AUTOMÁTICO`) quedan neutras/iguales al cierre y el cuadro de comentarios se anima escribiendo en vivo.
  4. `tendencias` / contraste: etiqueta concreta (`Retención por formato · anuncios`) y mayor contraste (`#B2C4C7`) en `Ejemplo ilustrativo`.
  5. Audio: se bajó música a `0.045` y los efectos entre `0.16` y `0.28`, eliminando el aviso de pico `0.1 dBTP` (`✓ Sin problemas`).
- **Sin tocar de la crítica:** se mantuvo la voz ya generada (`"30 segundos."` en `velocidad` y el texto de `buscar` para respetar el ritmo de `33 s` sin volver a generar locución).
