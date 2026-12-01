# Fuentes de los efectos de sonido

Todos los efectos provienen de **Mixkit** (https://mixkit.co/free-sound-effects/) y se usan bajo la **Mixkit License**: uso libre en proyectos comerciales y no comerciales, sin atribución obligatoria; no se redistribuyen como archivos sueltos.

| Archivo | Sonido | Asset | Página de origen |
| --- | --- | --- | --- |
| `rain.mp3` | Light rain loop | 2393 | https://mixkit.co/free-sound-effects/rain/ |
| `machine.mp3` | Industrial machine hum | 2504 | https://mixkit.co/free-sound-effects/hum/ |
| `tv.mp3` | Radio noise static and crackles | 1446 | https://mixkit.co/free-sound-effects/static/ |
| `cat.mp3` | Sweet kitty meow | 93 | https://mixkit.co/free-sound-effects/cat/ |
| `bird.mp3` | Little birds singing in the trees | 17 | https://mixkit.co/free-sound-effects/bird/ |
| `notes.mp3` | Winning chimes | 2015 | https://mixkit.co/free-sound-effects/chime/ |
| `people.mp3` | Big crowd talking loop | 364 | https://mixkit.co/free-sound-effects/crowd/ |
| `walk.mp3` | Footsteps on heels on the pavement | 542 | https://mixkit.co/free-sound-effects/footsteps/ |
| `work.mp3` | Typing on a laptop keyboard | 2531 | https://mixkit.co/free-sound-effects/keyboard/ |
| `dance.mp3` | Birthday crowd party cheer | 531 | https://mixkit.co/free-sound-effects/party/ |

## Procesamiento

Cada archivo se recortó a una toma corta, se le aplicó un filtro de paso alto/bajo para limpiar ruido, fades de entrada y salida para evitar clics, y normalización de sonoridad a **−20 LUFS** (TP −2 dBFS). Se exportó en MP3 estéreo 44,1 kHz, 128 kbps.

Los archivos se reproducen localmente desde `images/sounds/`; la página no usa `AudioContext`, `speechSynthesis` ni URLs remotas.
