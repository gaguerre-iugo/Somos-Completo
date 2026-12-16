/* Configuración de métricas — Somos ciudadanos digitales.
 *
 * Adapta el contrato del metricas-kit al lector multipágina de este libro:
 * cada sección es un archivo HTML con <meta name="title-id"> y
 * <meta name="page-section-id">, y el orden de lectura está en pages.json.
 *
 * Cargar SIEMPRE antes de metrics.js.
 *
 * Decisiones documentadas:
 * - book_id: somos-ciudadanos-digitales
 * - book_version: v1 (versión estable de contenido, no la del paquete)
 * - finalSectionId: pg032033_sec001 (última actividad; "Fin" y créditos son
 *   material final y no cuentan para el 100 %)
 * - Portada (pg001) y portada interior (pg003): front_matter.
 * - Cierre (pg034) y créditos (pg002): back_matter.
 * - Capítulo 1 "Somos": pg004_sec001 a pg024025_sec001.
 * - Capítulo 2 "Derechos y deberes en el entorno digital":
 *   pg026027_sec001 a pg032033_sec001.
 * - Las actividades y quizzes no cuentan para chapterSectionTotal ni para
 *   chapterLastSectionId (se excluyen por lista explícita y por prefijo qz/quiz).
 */
(function () {
  "use strict";

  var BOOK_ID = "somos-ciudadanos-digitales";
  var BOOK_TITLE = "Somos ciudadanos digitales";
  var BOOK_VERSION = "v1";
  var FINAL_SECTION_ID = "pg032033_sec001";

  var CHAPTER_DEFS = [
    {
      id: "chapter-1",
      index: 1,
      title: "Somos",
      start: "pg004_sec001",
      end: "pg024025_sec001"
    },
    {
      id: "chapter-2",
      index: 2,
      title: "Derechos y deberes en el entorno digital",
      start: "pg026027_sec001",
      end: "pg032033_sec001"
    }
  ];

  /* Actividades y quizzes del libro (manifest.json > editingContract.activities).
     Los qz* además se detectan por prefijo. */
  var ACTIVITY_SECTION_IDS = {
    "pg014b_sec001": true,
    "qz010": true,
    "pg014_sec001": true,
    "pg028b_sec001": true,
    "qz011": true,
    "qz012": true,
    "qz013": true,
    "qz014": true,
    "qz015": true,
    "pg028_sec001": true,
    "qz004": true,
    "qz009": true,
    "pg032033_sec001": true
  };

  var paginas = null;
  var indices = Object.create(null);
  var capitulos = [];
  var readyEnviado = false;
  var ultimaSeccion = null;
  var revisionTimer = 0;

  function seccionActual() {
    var meta = document.querySelector('meta[name="title-id"]');
    return meta ? (meta.getAttribute("content") || "").trim() : "";
  }

  function esActividad(sectionId) {
    return !!ACTIVITY_SECTION_IDS[sectionId] || /^(qz|quiz)/i.test(sectionId || "");
  }

  function clamp(valor) {
    return Math.max(0, Math.min(100, valor));
  }

  function isListening() {
    var audio = window.__adtTextAudio;
    if (audio && audio.src && !audio.paused && !audio.ended) return true;
    var kit = window.__adtKit;
    if (!kit) return false;
    /* El puente EVA de este libro expone el estado real del lector en get().playing. */
    if (typeof kit.get === "function") {
      try {
        var st = kit.get();
        if (st && st.playing === true) return true;
      } catch (_error) { /* seguimos con las otras fuentes */ }
    }
    /* Compatibilidad si el puente llega a exponer playingReal(). */
    if (typeof kit.playingReal === "function") {
      try {
        if (kit.playingReal()) return true;
      } catch (_error) { /* Sin audio real: seguimos en visual. */ }
    }
    return false;
  }

  function construirCapitulos(lista) {
    var salida = [];
    CHAPTER_DEFS.forEach(function (def) {
      var inicio = indices[def.start];
      var fin = indices[def.end];
      if (inicio === undefined || fin === undefined) return;
      var contenido = [];
      for (var i = inicio; i <= fin; i += 1) {
        var pagina = lista[i];
        var id = pagina && pagina.section_id;
        if (id && !esActividad(id)) contenido.push(id);
      }
      salida.push({
        chapterId: def.id,
        chapterIndex: def.index,
        chapterTitle: def.title,
        startIndex: inicio,
        endIndex: fin,
        chapterSectionTotal: contenido.length,
        chapterLastSectionId: contenido.length ? contenido[contenido.length - 1] : null
      });
    });
    return salida;
  }

  function capituloDe(indice) {
    for (var i = 0; i < capitulos.length; i += 1) {
      var cap = capitulos[i];
      if (indice >= cap.startIndex && indice <= cap.endIndex) return cap;
    }
    var ultimo = capitulos.length ? capitulos[capitulos.length - 1] : null;
    var esCierre = !ultimo || indice > ultimo.endIndex;
    return {
      chapterId: esCierre ? "back_matter" : "front_matter",
      chapterIndex: 0,
      chapterTitle: esCierre ? "Cierre" : "Portada",
      chapterSectionTotal: 0,
      chapterLastSectionId: null
    };
  }

  function contexto() {
    if (!paginas || !paginas.length) return null;
    var sectionId = seccionActual();
    if (!sectionId || indices[sectionId] === undefined) return null;
    var indice = indices[sectionId];
    var fin = indices[FINAL_SECTION_ID];
    if (fin === undefined) return null;
    var progreso = fin > 0 ? clamp(Math.round(indice / fin * 100)) : 100;
    var cap = capituloDe(indice);
    return {
      pageIndex: indice + 1,
      pageTotal: paginas.length,
      sectionId: sectionId,
      sectionIndex: indice + 1,
      sectionTotal: paginas.length,
      progressEndIndex: fin,
      progressPct: progreso,
      chapterId: cap.chapterId,
      chapterIndex: cap.chapterIndex,
      chapterTitle: cap.chapterTitle,
      chapterSectionTotal: cap.chapterSectionTotal,
      chapterLastSectionId: cap.chapterLastSectionId,
      isActivity: esActividad(sectionId),
      readingMode: isListening() ? "listening" : "visual",
      anchorId: sectionId
    };
  }

  function programarListo() {
    if (readyEnviado) return;
    var ctx = contexto();
    if (!ctx) {
      window.setTimeout(programarListo, 150);
      return;
    }
    readyEnviado = true;
    ultimaSeccion = ctx.sectionId;
    window.dispatchEvent(new CustomEvent("adt:ready", { detail: ctx }));
  }

  function programarRevision() {
    /* No reiniciar el timer en cada mutación: el runtime puede mutar el DOM
       de forma continua (resaltado de audio) y el debounce clásico quedaría
       pospuesto indefinidamente. */
    if (revisionTimer) return;
    revisionTimer = window.setTimeout(function () {
      revisionTimer = 0;
      revisarCambio();
    }, 80);
  }

  function revisarCambio() {
    if (!paginas || !paginas.length) return;
    var sectionId = seccionActual();
    if (!sectionId) return;
    if (!readyEnviado) {
      programarListo();
      return;
    }
    if (sectionId === ultimaSeccion) return;
    var ctx = contexto();
    if (!ctx) return;
    ultimaSeccion = sectionId;
    var detalle = {};
    for (var clave in ctx) {
      if (Object.prototype.hasOwnProperty.call(ctx, clave)) detalle[clave] = ctx[clave];
    }
    detalle.pageChangeSource = isListening() ? "tts" : "user";
    window.dispatchEvent(new CustomEvent("adt:pagechange", { detail: detalle }));
  }

  function observar() {
    if (window.MutationObserver) {
      new MutationObserver(programarRevision).observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["content"]
      });
    }
    window.addEventListener("hashchange", programarRevision);
    window.addEventListener("popstate", programarRevision);
  }

  function cargarPaginas() {
    fetch("./content/pages.json")
      .then(function (respuesta) { return respuesta.ok ? respuesta.json() : []; })
      .then(function (lista) {
        if (!Array.isArray(lista) || !lista.length) return;
        paginas = lista;
        indices = Object.create(null);
        lista.forEach(function (pagina, posicion) {
          if (pagina && pagina.section_id) indices[pagina.section_id] = posicion;
        });
        capitulos = construirCapitulos(lista);
        programarListo();
      })
      .catch(function () {});
  }

  window.ADTMetricsConfig = {
    enabled: true,
    bookId: BOOK_ID,
    bookTitle: BOOK_TITLE,
    bookVersion: BOOK_VERSION,
    finalSectionId: FINAL_SECTION_ID,
    chapterCoverageThreshold: 75,
    bookCoverageThreshold: 75,
    ttsUseThresholdMs: 10000,
    chapterIdPrefix: "chapter-",
    originValues: [
      "landing",
      "biblioteca_pais",
      "crea",
      "directo",
      "otro",
      "desconocido"
    ],
    language: "es-UY",
    adapter: contexto,
    isListening: isListening,
    debug: false
  };

  window.__bookMetricsContext = contexto;
  window.__somosMetricsAdapter = {
    ready: programarListo,
    pageChange: revisarCambio,
    context: contexto
  };

  observar();
  cargarPaginas();
})();
