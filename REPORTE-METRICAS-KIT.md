# Implementación del kit de métricas — Somos ciudadanos digitales

Fecha: 2026-12-15 (actualizado 2026-12-16)

## Actualización 2026-12-16

- `assets/metrics.js` quedó re-sincronizado con el `metricas-kit/src/metrics.js` actualizado (`787ce5b` / `2105acc`), sin adaptación local: usa `ctx.isActivity` y la lógica genérica de actividades del kit.
- Todas las páginas cargan `metrics.js?v=2`; `assets/offline-preloader.js` se volvió a sincronizar con esos HTML.
- El TTS automático ahora emite `a11y_feature` con `value: true`.
- Se volvieron a correr las pruebas: recorrido completo del libro, actividades personalizadas fuera de la cobertura de capítulo, TTS con `value: true`, heartbeat y cierre de sesión, más los tests del kit (`smoke-test`, `metrics-unit`, `chapter-ranges`, `adapter-example`), todos OK.
- Los puntos 1, 2, 3, 4, 6, 8 y 9 de los faltantes quedaron cubiertos por el kit actualizado. Sigue pendiente la publicación/verificación GTM-GA4 (punto 7). El fix del puente `describeImages` se aplicó el 2026-12-16.

## 1. Identidad y decisiones del libro

| Campo | Valor |
|---|---|
| `book_id` | `somos-ciudadanos-digitales` |
| `book_title` | `Somos ciudadanos digitales` |
| `book_version` | `v1` (versión estable de contenido) |
| `finalSectionId` | `pg032033_sec001` (última actividad; página 37) |
| `chapterIdPrefix` | `chapter-` |
| Umbrales | 75 % capítulo / 75 % libro |
| GTM | `GTM-W456LVKC` (contenedor de referencia del kit, igual que Dale y 1930) |
| GA4 de referencia | `G-HKXTRY02DR` (definiciones del kit; sin cambios) |

### Capítulos y material final

- `front_matter`: `pg001_sec001` (portada) y `pg003_sec001` (portada interior).
- `chapter-1` — **Somos**: `pg004_sec001` a `pg024025_sec001`. 18 secciones de contenido.
- `chapter-2` — **Derechos y deberes en el entorno digital**: `pg026027_sec001` a `pg032033_sec001`. 4 secciones de contenido (`pg026027_sec001`, `pg029_sec001`, `pg030_sec001`, `pg031_sec001`); `chapterLastSectionId = pg031_sec001`.
- `back_matter`: `pg034_sec001` ("Fin") y `pg002_sec001` (créditos).
- Se excluyen del conteo de capítulo las 13 secciones de `manifest.json` → `editingContract.activities`:
  `pg014b_sec001`, `qz010`, `pg014_sec001`, `pg028b_sec001`, `qz011`–`qz015`, `pg028_sec001`, `qz004`, `qz009`, `pg032033_sec001`.
- `progressEndIndex` = índice base 0 de `pg032033_sec001` (36), con 39 secciones totales.

## 2. Archivos integrados

- `assets/metrics-config.js`: configuración + adaptador ADT multipágina del libro.
- `assets/metrics.js`: copia fiel de `metricas-kit/src/metrics.js` actualizado (`787ce5b` / `2105acc`), sin adaptación local; `ctx.isActivity` usa la lógica genérica del kit.
- Todas las páginas HTML (39): snippet GTM en `<head>`, `noscript` al inicio de `<body>`, carga de `metrics-config.js?v=1` y `metrics.js?v=2` antes de `eva-ui.js?v=13`.
- `assets/eva-ui.js`: versión `?v=13`; agrega llamadas a `ADTMetrics.a11y()` para controles de accesibilidad (lectura fácil, descripción de imágenes, lectura en voz alta, voz, resaltado, tamaño de letra y glosario).
- `assets/offline-preloader.js`: sincronizado con las páginas/JSON actuales (incluye `content/pages.json` de 39 secciones y las páginas con los scripts de métricas).
- `assets/config.json`: sin cambios; Matomo de UNICEF sigue desactivado (`analytics.enabled: false`).

### Detección de audio

`isListening()` devuelve `true` si:

1. `window.__adtTextAudio` está reproduciendo audio real (`src`, `!paused`, `!ended`);
2. `window.__adtKit.get().playing === true` (estado real del lector TTS de este bundle);
3. si existiera, `window.__adtKit.playingReal()`.

## 3. Pruebas realizadas

- `node tests/smoke-test.js` (metricas-kit): OK — 10 etiquetas, 10 activadores, 61 variables, 61 definiciones, sin `surface`.
- Integración local con Playwright (Chrome, 1280×800, GTM de red bloqueado para aislar `dataLayer`):
  - `book_load`, `book_open` y `book_section_view` iniciales en `pg001_sec001?metrics=1&metricsForce=1`.
  - Envelope completo con `book_id`, `book_title`, `book_version`, `language`, `origin`, `device_class`; sin `surface`, `role` ni `role_source`.
  - Recorrido secuencial de las 39 secciones: 39 `book_section_view` únicos, 4 `book_progress` (25/50/75/100), 2 `chapter_complete` (`chapter-1` con 18/18 y `chapter-2` con 4/4) y 1 `book_complete` en `pg032033_sec001` con cobertura 100 %.
  - Salto desde el índice: `book_section_view` con `jumped: true` y `trigger: page_change`.
  - Recarga en la misma pestaña: no duplica `book_open`; con `metricsForce=1` sí lo emite.
  - TTS real encendido con clic en Herramientas: `reading_mode: listening`, `a11y_feature` `tts/use` tras 10 s visibles, `book_heartbeat` a los 30 s con `reading_mode: listening` y `book_session_end` con tiempos visuales/escucha separados.
  - Navegación con TTS activo: `book_section_view` de la sección nueva con `trigger: tts` y `reading_mode: listening`.
  - Controles de accesibilidad (lectura fácil, resaltado, tamaño de letra, voz, glosario): eventos `a11y_feature` con feature/action/value/via.
  - `file://`: `book_load`, `book_open` y `book_section_view` funcionando con el preloader offline sincronizado.
- Pendiente fuera del repo: importar/publicar GTM y verificar GA4 Realtime/DebugView (requiere acceso a GTM/GA4 y aprobación).

## 4. Faltantes / mejoras detectadas en `metricas-kit`

Para el agente que mantiene el kit:

1. **Exclusión de actividades personalizadas en `src/metrics.js`** — `isActivitySection()` solo reconoce `/^(qz|quiz)/`. En libros ADT con actividades `activity_custom_*` (`pg014b_sec001`, `pg028b_sec001`, `pg014_sec001`, `pg028_sec001`, `pg032033_sec001`), `metrics.js` las cuenta igual en `seenByChapter`, inflando la cobertura del capítulo. Agregar soporte de `ctx.isActivity` / `sectionType` o un predicado configurable en `ADTMetricsConfig` (adaptación local aplicada en `assets/metrics.js`).
2. **Helper de capítulos y adaptador de ejemplo** — `src/chapter-ranges.example.js` y `src/adapter.adt-multipage.example.js` también filtran únicamente `/^(qz|quiz)/`. Deben poder recibir la lista de actividades de `manifest.json` (`editingContract.activities`) o un callback `isActivity`, y documentar el caso de libro de lectura con actividades intercaladas (no solo cuadernillo).
3. **Detección de audio/TTS** — `docs/10-adaptador-adt-multipagina.md` indica usar `window.__adtKit.playingReal()`, pero el puente EVA de este libro no expone `playingReal()`. El estado real está en `window.__adtKit.get().playing`; conviene estandarizar `playingReal()` en el puente o documentar el fallback oficial en el kit.
4. **Debounce del observer** — La recomendación de `docs/10` (`if (timer) clearTimeout(timer); setTimeout(..., 80)`) puede quedar pospuesta indefinidamente si el runtime muta el DOM de forma continua (resaltado de audio TTS). Usar coalescencia sin reiniciar el timer (`if (timer) return`) o throttle, y agregar una prueba de navegación con TTS activo.
5. **Guía de integración en bundles ADT multipágina** — Falta checklist para: insertar GTM y scripts de métricas en todas las páginas, versionar `?v=`, regenerar/sincronizar `assets/offline-preloader.js` (embebe `pages.json`, HTML y JSON; una copia vieja de `pages.json` rompe `file://`), y advertir que agregar archivos/script tags nuevos puede chocar con el contrato de reimportación de ADT Studio (`AGENTS.md` local).
6. **Instrumentación de `a11y_feature`** — `metrics.js` solo emite automáticamente TTS `use` a los 10 s; el kit no trae ejemplos de cableado de `ADTMetrics.a11y()` para lectura fácil, tamaño de letra, glosario, descripción de imágenes, resaltado y voz (ni valores cerrados de `value`/dimensiones asociadas; `docs/04` aún marca `value` como pendiente). Sería útil un adaptador/ejemplo EVA.
7. **Contenedor GTM/GA4** — `docs/06` da IDs de referencia (`GTM-W456LVKC`, `G-HKXTRY02DR`) pero `AGENTS.md` pide confirmar si el libro usa el mismo entorno o uno nuevo; falta una regla explícita para decidir entre reutilizar el contenedor de referencia o crear IDs propios. Se reutilizó `GTM-W456LVKC` como en Dale y 1930.
8. **Valores de `trigger`** — `metrics.js` emite `boot`, `page_change` y `tts`, mientras `docs/04-mapeo-dimensiones.md` enumera `scroll, next, previous, toc, tts, restore, end_reached, coverage_reached, quiz_completed`. Alinear documentación y código.
9. **Pruebas del kit** — El harness de `tests/browser-harness.html` no cubre navegación multipágina ADT, TTS con mutaciones continuas, `ctx.isActivity`, `file://` con preloader ni `playingReal()` ausente; conviene agregar esos casos.

### Hallazgo adicional fuera del kit (resuelto 2026-12-16)

En este libro, activar `describeImages` desde Herramientas lanzaba `TypeError: t.write is not a function` dentro de `assets/base.bundle.local.js?v=2`: el puente tenía `describeImages: v` (el valor recibido) en lugar del átomo `describeImages: $v`. Se corrigió esa línea; activar/desactivar Descripción de imágenes ya funciona sin errores y emite `a11y_feature` `image_description`.
