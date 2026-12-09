# Pendientes de audio — Somos ciudadanos digitales

Actualizado: 2026-12-09 17:04 (batch detenido por cuota)  
Libro actual: **39 páginas**. Último commit: `18f5785` (página 37).

## Resumen

- `texts.json`: **1004** entradas.
- `speech_texts.json`: **931** entradas = **873 narrables + 58 viñetas •**.
- De las entradas narrables, **174 son huérfanas o viejas** (quizzes eliminados, textos reemplazados o IDs que ya no están en la página). Quedan **699 IDs útiles**: 545 de páginas + 154 de glosario.
- Cobertura útil: **Lucía 379/699 (54%)** y **Mateo 383/699 (54%)**. Faltan **320** y **316**.
- Clips nuevos totales: **422 Lucía / 426 Mateo**. De esos, **43/43** son de IDs huérfanos (no cuentan para la cobertura útil).
- Hoy se generaron **92 clips de Lucía y 92 de Mateo** (incluye la muestra).
- `audios.json`: **874** audios viejos. `audio_voices.json`: **no existe**. `config.json`: `voiceVariants: false`.
- Cuota: **100 pedidos/día por modelo (Tier 1)**. Se agotó hoy; reinicio estimado: **2026-12-10 ~04:59**.

> La tabla anterior de 44 páginas y los totales 873/543/539 ya no reflejaban el libro: contaban quizzes eliminados, páginas renumeradas y textos reemplazados. Esta revisión usa las 39 páginas actuales y solo IDs que existen en ellas o en el glosario.

## Cobertura por página

| # | Archivo | Textos | Lucía | Mateo | Estado |
|---|---|---:|---:|---:|---|
| 1 | `pg001_sec001.html` | 1 | 1 | 1 | Completo |
| 2 | `pg003_sec001.html` | 7 | 7 | 7 | Completo |
| 3 | `pg004_sec001.html` | 13 | 13 | 13 | Completo |
| 4 | `pg005_sec001.html` | 17 | 17 | 17 | Completo |
| 5 | `pg006_sec001.html` | 44 | 44 | 44 | Completo |
| 6 | `pg007_sec001.html` | 11 | 11 | 11 | Completo |
| 7 | `pg008_sec001.html` | 45 | 45 | 45 | Completo |
| 8 | `pg009_sec001.html` | 38 | 38 | 38 | Completo |
| 9 | `pg010_sec001.html` | 30 | 30 | 30 | Completo |
| 10 | `pg011_sec001.html` | 13 | 13 | 13 | Completo |
| 11 | `pg014b_sec001.html` | 0 | 0 | 0 | Sin speech_texts (23 visibles) |
| 12 | `pg012_sec001.html` | 17 | 17 | 17 | Completo |
| 13 | `pg013_sec001.html` | 14 | 14 | 14 | Completo |
| 14 | `qz010.html` | 0 | 0 | 0 | Sin speech_texts (12 visibles) |
| 15 | `pg014_sec001.html` | 19 | 19 | 19 | Completo |
| 16 | `pg015_sec001.html` | 24 | 24 | 24 | Completo |
| 17 | `pg016_sec001.html` | 43 | 43 | 43 | Completo |
| 18 | `pg017_sec001.html` | 3 | 3 | 3 | Completo |
| 19 | `pg018019_sec001.html` | 2 | 2 | 2 | Completo |
| 20 | `pg020021_sec001.html` | 10 | 10 | 10 | Completo |
| 21 | `pg022_sec001.html` | 32 | 28 | 32 | Parcial L28/32 · M32/32 |
| 22 | `pg023_sec001.html` | 30 | 0 | 0 | Pendiente |
| 23 | `pg028b_sec001.html` | 0 | 0 | 0 | Sin speech_texts (21 visibles) |
| 24 | `pg024025_sec001.html` | 13 | 0 | 0 | Pendiente |
| 25 | `pg026027_sec001.html` | 0 | 0 | 0 | Sin speech_texts (23 visibles) |
| 26 | `qz011.html` | 0 | 0 | 0 | Sin speech_texts (10 visibles) |
| 27 | `qz012.html` | 0 | 0 | 0 | Sin speech_texts (10 visibles) |
| 28 | `qz013.html` | 0 | 0 | 0 | Sin speech_texts (8 visibles) |
| 29 | `qz014.html` | 0 | 0 | 0 | Sin speech_texts (10 visibles) |
| 30 | `qz015.html` | 0 | 0 | 0 | Sin speech_texts (8 visibles) |
| 31 | `pg028_sec001.html` | 3 | 0 | 0 | Pendiente |
| 32 | `pg029_sec001.html` | 27 | 0 | 0 | Pendiente |
| 33 | `qz004.html` | 4 | 0 | 0 | Pendiente |
| 34 | `pg030_sec001.html` | 13 | 0 | 0 | Pendiente |
| 35 | `pg031_sec001.html` | 37 | 0 | 0 | Pendiente |
| 36 | `qz009.html` | 4 | 0 | 0 | Pendiente |
| 37 | `pg032033_sec001.html` | 2 | 0 | 0 | Pendiente |
| 38 | `pg034_sec001.html` | 1 | 0 | 0 | Pendiente |
| 39 | `pg002_sec001.html` | 28 | 0 | 0 | Pendiente |

- Glosario: **154** IDs (`gl...` y `..._def`), **0 L / 0 M**.
- Total útil: **699** IDs; **545** de páginas + **154** de glosario.

## Páginas que necesitan decisión de speech_texts

Estas páginas tienen texto visible pero **no tienen speech_texts para sus IDs actuales**; no se puede generar audio hasta definirlos:

- **Página 25 — `pg026027_sec001.html`**: 23 IDs visibles (imagen + `t01`, `t02`, `l01–l10`, `r01–r10`) y **0 en speech_texts**. Los `pg026027_p000…` viejos son fragmentos ilegibles y no corresponden. La página quedó sin narración tras el rediseño.
- **Página 37 — `pg032033_sec001.html`**: solo 2 IDs narrables (las dos imágenes). El título, la consigna, las columnas y los 16 ítems de la actividad no están en speech_texts.
- **Página 31 — `pg028_sec001.html`**: 3 IDs narrables; las palabras y textos de la actividad no están en speech_texts.
- **Página 15 — `pg014_sec001.html`**: 19 IDs completos; los textos nuevos del panel de actividad no están en speech_texts.
- **Página 11 — `pg014b_sec001.html`**: 23 visibles, 0 speech_texts (actividad).
- **Página 23 — `pg028b_sec001.html`**: 21 visibles, 0 speech_texts (actividad).
- **Quizzes**: qz004 tiene 4 IDs actualizados (sin audio nuevo); qz009 4; qz010–qz015 no tienen speech_texts. Decidir si se narran.

## Huérfanos y deuda de limpieza

- **174 IDs narrables huérfanos**: principalmente qz002/qz007, qz001/qz005/qz006 (quizzes eliminados), ítems quitados de pg014, `pg026027_p…` viejos, `pg032033_p…` viejos y `qz004_*_exp` viejos.
- Hay **43/43** clips nuevos de esos IDs. No se usan; conviene borrarlos o dejarlos fuera del catálogo.
- `qz004`: se actualizaron `que`/o0/o1/o2; no hay clips nuevos de qz004. Los `_exp` viejos no se usan.
- La página 25 tiene speech_texts viejos ilegibles; no se deben regenerar.

## Batch de hoy

- **Iniciado:** 2026-12-09. **Detenido:** 2026-12-09 17:03 por cuota 429.
- Generó **92 clips de Lucía** y **92 de Mateo** (incluye la muestra `pg012_p011`, Lucía 4,61 s).
- Terminó completas las páginas **12, 13, 16, 18, 19 y 20** en ambas voces; la página 21 (`pg022`) quedó **L28/32 · M32/32**; la página 22 (`pg023`) aún no empezó.
- Corte exacto: Lucía en `pg022_p021_easy_read`; Mateo en `pg023_im001`. Esos IDs quedan para la próxima corrida.
- Siguiente orden al reanudar:
  1. Lucía: terminar página 21 y seguir página 22.
  2. Mateo: empezar página 22.
  3. Luego 24, 31, 32, 33, 34, 35, 36, 37, 38, 39 y glosario.
- El batch saltea existentes y no toca huérfanos. Log: `batch_current.jsonl` en la carpeta de trabajo.
- Los 184 clips nuevos se verificaron con ffprobe: 24 kHz, mono, sin archivos corruptos; duración entre 0,51 s y 26,4 s.

## Sesiones

| Fecha | Clips nuevos |
|---|---:|
| 2026-12-03 | 77 |
| 2026-12-04 | 193 |
| 2026-12-07 | 194 |
| 2026-12-08 | 200 |
| 2026-12-09 | 184 |
| **Total** | **848** |

## Pendientes técnicos

- [ ] Reanudar el batch al reinicio de cuota (2026-12-10 ~04:59).
- [ ] Decidir y crear speech_texts para página 25 (contenido) y, si se narran, para las actividades 14/31/37.
- [ ] Limpiar speech_texts huérfanos y clips nuevos huérfanos.
- [ ] Completar la cobertura de las 39 páginas y el glosario.
- [ ] Crear `audio_voices.json` con Lucía/Mateo y los audios propios.
- [ ] Activar `features.voiceVariants` en `assets/config.json`.
- [ ] Actualizar el preloader con `audio_voices.json`, `speech_texts.json` y `config.json`.
- [ ] Validar duración/volumen/pronunciación; escuchar muestras.
- [ ] Commit y push cuando el owner lo pida.

## Voces

| Clave | Nombre | Voice ID | Modelo |
|---|---|---|---|
| `primary` | **Lucía** | `es-419-techagent-3` | `gemini-3.8-flash-tts` |
| `secondary` | **Mateo** | `es-419-commercial-10` | `gemini-3.8-flash-lite-tts` |

## Notas

- El método y el estilo son los del batch aprobado: voz adulta, acento rioplatense uruguayo con sheísmo, ritmo normal, loudnorm -27.5 LUFS, 24 kHz mono, 96 kbps.
- El batch no usa la API key desde este documento; la key vive fuera del repo.
