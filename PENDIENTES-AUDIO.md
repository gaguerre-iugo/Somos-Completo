# Pendientes de audio — Somos ciudadanos digitales

Actualizado: 2026-12-14 08:44 (batch detenido por cuota)  
Libro actual: **39 páginas**. Último lote de audio: **2026-12-14** (168 clips del glosario).

## Resumen

- `texts.json`: **1004** entradas.
- `speech_texts.json`: **931** entradas = **873 narrables + 58 viñetas •**.
- De las entradas narrables, **174 son huérfanas o viejas** (quizzes eliminados, textos reemplazados o IDs que ya no están en la página). Quedan **699 IDs útiles**: 545 de páginas + 154 de glosario.
- Cobertura útil: **Lucía 654/699 (94%)** y **Mateo 663/699 (95%)**. Faltan **45** y **36**, todos del glosario.
- Clips nuevos totales: **697 Lucía / 706 Mateo**. De esos, **43/43** son de IDs huérfanos (no cuentan para la cobertura útil).
- Hoy (2026-12-14) se generaron **86 clips de Lucía y 82 de Mateo**.
- `audios.json`: **874** audios viejos. `audio_voices.json`: **no existe**. `config.json`: `voiceVariants: false`.
- Cuota: **100 pedidos/día por modelo (Tier 1)**. Se agotó hoy; reinicio estimado: **2026-12-15 ~05:00**.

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
| 21 | `pg022_sec001.html` | 32 | 32 | 32 | Completo |
| 22 | `pg023_sec001.html` | 30 | 30 | 30 | Completo |
| 23 | `pg028b_sec001.html` | 0 | 0 | 0 | Sin speech_texts (21 visibles) |
| 24 | `pg024025_sec001.html` | 13 | 13 | 13 | Completo |
| 25 | `pg026027_sec001.html` | 0 | 0 | 0 | Sin speech_texts (23 visibles) |
| 26 | `qz011.html` | 0 | 0 | 0 | Sin speech_texts (10 visibles) |
| 27 | `qz012.html` | 0 | 0 | 0 | Sin speech_texts (10 visibles) |
| 28 | `qz013.html` | 0 | 0 | 0 | Sin speech_texts (8 visibles) |
| 29 | `qz014.html` | 0 | 0 | 0 | Sin speech_texts (10 visibles) |
| 30 | `qz015.html` | 0 | 0 | 0 | Sin speech_texts (8 visibles) |
| 31 | `pg028_sec001.html` | 3 | 3 | 3 | Completo |
| 32 | `pg029_sec001.html` | 27 | 27 | 27 | Completo |
| 33 | `qz004.html` | 4 | 4 | 4 | Completo |
| 34 | `pg030_sec001.html` | 13 | 13 | 13 | Completo |
| 35 | `pg031_sec001.html` | 37 | 37 | 37 | Completo |
| 36 | `qz009.html` | 4 | 4 | 4 | Completo |
| 37 | `pg032033_sec001.html` | 2 | 2 | 2 | Completo |
| 38 | `pg034_sec001.html` | 1 | 1 | 1 | Completo |
| 39 | `pg002_sec001.html` | 28 | 28 | 28 | Completo |

- Glosario: **154** IDs (`gl...` y `..._def`), **23 L / 36 M**. Es lo único que falta.
- Total útil: **699** IDs; **545** de páginas + **154** de glosario.
- **Todas las páginas con narración están completas en ambas voces.** Solo quedan IDs de glosario.

## Páginas que necesitan decisión de speech_texts

Estas páginas tienen texto visible pero **no tienen speech_texts para sus IDs actuales**; no se puede generar audio hasta definirlos:

- **Página 25 — `pg026027_sec001.html`**: 23 IDs visibles (imagen + `t01`, `t02`, `l01–l10`, `r01–r10`) y **0 en speech_texts**. Los `pg026027_p000…` viejos son fragmentos ilegibles y no corresponden. La página quedó sin narración tras el rediseño.
- **Página 37 — `pg032033_sec001.html`**: solo 2 IDs narrables (las dos imágenes). El título, la consigna, las columnas y los 16 ítems de la actividad no están en speech_texts.
- **Página 31 — `pg028_sec001.html`**: 3 IDs narrables; las palabras y textos de la actividad no están en speech_texts.
- **Página 15 — `pg014_sec001.html`**: 19 IDs completos; los textos nuevos del panel de actividad no están en speech_texts.
- **Página 11 — `pg014b_sec001.html`**: 23 visibles, 0 speech_texts (actividad).
- **Página 23 — `pg028b_sec001.html`**: 21 visibles, 0 speech_texts (actividad).
- **Quizzes**: qz004 y qz009 tienen 4 IDs cada uno y ya tienen audio; qz010–qz015 no tienen speech_texts. Decidir si se narran.

## Huérfanos y deuda de limpieza

- **174 IDs narrables huérfanos**: principalmente qz002/qz007, qz001/qz005/qz006 (quizzes eliminados), ítems quitados de pg014, `pg026027_p…` viejos, `pg032033_p…` viejos y `qz004_*_exp` viejos.
- Hay **43/43** clips nuevos de esos IDs. No se usan; conviene borrarlos o dejarlos fuera del catálogo.
- `qz004`: ya tiene audios nuevos de `que`/o0/o1/o2. Los `_exp` viejos no se usan.
- La página 25 tiene speech_texts viejos ilegibles; no se deben regenerar.

## Batch de hoy

- **Iniciado:** 2026-12-14 08:08. **Detenido:** 2026-12-14 08:44 por cuota 429.
- Generó **86 clips de Lucía** y **82 de Mateo** (incluye 2 de prueba por voz).
- Todas las páginas narrables siguen completas en ambas voces; lo generado hoy es glosario.
- Glosario: **109/154 en Lucía** y **118/154 en Mateo**.
- Corte exacto: Lucía en `gl083_def`; Mateo en `gl088`.
- Los 168 clips de hoy se verificaron con ffprobe: 24 kHz, mono, sin archivos corruptos; duración entre 0,51 s y 10,08 s.
- Log: `batch_current.jsonl` (carpeta temporal del batch).

## Próxima corrida

1. Terminar el glosario: faltan **45** IDs en Lucía y **36** en Mateo.
2. Con 100 pedidos por voz alcanza para completarlo en una sola corrida.
3. Después: catálogo audio_voices.json, voiceVariants, preloader, validación y limpieza de huérfanos.
4. Recién después, decidir si se narran las actividades y la página 25 (requieren speech_texts nuevos).
## Sesiones

| Fecha | Clips nuevos |
|---|---:|
| 2026-12-03 | 77 |
| 2026-12-04 | 193 |
| 2026-12-07 | 194 |
| 2026-12-08 | 200 |
| 2026-12-09 | 184 |
| 2026-12-10 | 199 |
| 2026-12-11 | 188 |
| 2026-12-14 | 168 |
| **Total** | **1403** |

## Pendientes técnicos

- [ ] Terminar el glosario (45 L / 36 M).
- [ ] Decidir y crear speech_texts para página 25 (contenido) y, si se narran, para las actividades 14/31/37.
- [ ] Limpiar speech_texts huérfanos y clips nuevos huérfanos.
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
