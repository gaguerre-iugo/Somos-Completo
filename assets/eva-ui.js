/* ============================================================================
   Adaptador EVA para libros con runtime ADT (base.bundle.local.js)
   ----------------------------------------------------------------------------
   Monta con el marcado del kit: barra de navegacion, panel de Herramientas y
   reproductor de lectura en voz alta. Oculta el dock nativo y reenvia cada
   accion al runtime.

   Requisitos:
   1. CSS del kit portado (eva-toolbar.css, eva-player.css, eva-panels.css,
      tokens). `adapters/port-css.py` lo concatena y corrige las rutas.
   2. `window.__adtKit` (ver `adapters/patch-adt-bridge.py`).
   3. `content/i18n/<lang>/audio_voices.json` con las voces. Si no existe, el
      runtime usa una sola voz y el selector queda con las etiquetas de VOICES.
   4. Cargar este archivo con `defer`, despues del bundle del runtime.

   Configurar: VOICES, SPEEDS y los textos de renderTools si el libro no esta
   en espanol rioplatense.
   ========================================================================== */


/* ============================================================================
   Interfaz EVA del libro — puente con el runtime ADT.
   ----------------------------------------------------------------------------
   Monta la barra, el panel de Herramientas y el reproductor con el marcado del
   eva-kit, y reenvía cada acción al runtime:
     · ajustes  -> window.__adtKit (store del runtime)
     · transporte -> botones del runtime por nombre accesible
   No reescribe el runtime ni el contenido.
   ========================================================================== */
(function () {
  "use strict";

  /* Ruta base del adaptador (…/assets/). Sirve para reinyectar el CSS cuando el
     runtime navega sin recargar y reemplaza el <head>. */
  var KIT_BASE = (function () {
    var s = document.currentScript;
    var src = s && s.src ? s.src : "./assets/eva-ui.js";
    return src.replace(/[^/]*$/, "");
  })();

  var VOICES = [
    { key: "primary", label: "Lucía" },
    { key: "secondary", label: "Mateo" }
  ];
  var SPEEDS = [
    { value: 0.5, label: "Lenta" },
    { value: 1, label: "Normal" },
    { value: 1.5, label: "Rápida" },
    { value: 2, label: "Muy rápida" }
  ];

  var ICONS = {
    close: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.946 18.826 C5.172 18.406 4.800 17.788 4.800 16.920 C4.800 15.982 5.168 15.409 6.921 13.620 L8.507 12.000 L6.921 10.380 C5.172 8.594 4.800 8.017 4.800 7.087 C4.800 5.726 6.277 4.582 7.615 4.907 C7.981 4.996 9.114 5.894 10.134 6.903 L11.988 8.737 L14.005 6.768 C16.170 4.655 16.651 4.462 18.005 5.162 C18.880 5.615 19.200 6.198 19.200 7.340 C19.200 8.137 18.996 8.433 17.267 10.136 L15.335 12.040 L16.916 13.490 C18.537 14.975 19.200 15.929 19.200 16.777 C19.200 17.588 18.660 18.499 17.965 18.858 C16.697 19.514 16.203 19.316 14.003 17.273 L11.928 15.345 L9.953 17.273 C7.831 19.344 7.288 19.554 5.946 18.826 Z"/></svg>',
    menu: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3.037 20.441 C2.484 19.830 2.542 19.056 3.173 18.614 C3.631 18.293 4.888 18.240 12.053 18.240 C20.080 18.240 20.418 18.258 20.880 18.720 C21.509 19.349 21.489 20.043 20.827 20.506 C20.368 20.827 19.105 20.880 11.864 20.880 C4.002 20.880 3.408 20.850 3.037 20.441 Z M3.120 12.960 C2.491 12.331 2.511 11.637 3.173 11.174 C3.632 10.853 4.895 10.800 12.136 10.800 C19.998 10.800 20.592 10.830 20.963 11.239 C21.516 11.850 21.458 12.624 20.827 13.066 C20.369 13.387 19.112 13.440 11.947 13.440 C3.920 13.440 3.582 13.422 3.120 12.960 Z M2.890 5.299 C2.529 4.625 2.580 4.208 3.079 3.757 C3.470 3.403 4.447 3.360 12.042 3.360 C20.303 3.360 20.579 3.375 21.007 3.847 C21.356 4.233 21.400 4.470 21.218 4.987 L20.989 5.640 L12.064 5.703 C3.434 5.764 3.132 5.750 2.890 5.299 Z"/></svg>',
    left: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19.8 12H7.1"/><path d="M7.44 8.04 4.44 12l3 3.96"/></svg>',
    right: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.2 12h12.7"/><path d="M16.56 8.04 19.56 12l-3 3.96"/></svg>',
    glossary: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6.4 2.4 3.5 9.7"/><path d="M6.4 2.4l2.9 7.3"/><path d="M4.5 7.1h3.8"/><circle cx="16.4" cy="7.6" r="2.15"/><path d="M18.55 5.45v4.3"/><path d="M2.8 14.4c3-1.3 6.2-1.3 9.2 0 3-1.3 6.2-1.3 9.2 0"/><path d="M12 14.4v4.6"/><path d="M2.8 14.4v4.6c3-1.3 6.2-1.3 9.2 0 3-1.3 6.2-1.3 9.2 0v-4.6"/></svg>',
    prev: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M20.64 5.28 L7.44 12 L20.64 18.72 Z M3.84 5.28 H5.76 V18.72 H3.84 Z"/></svg>',
    next: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3.36 5.28 L16.56 12 L3.36 18.72 Z M18.24 5.28 H20.16 V18.72 H18.24 Z"/></svg>',
    play: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M4.629 20.215 C3.493 19.327 3.359 18.457 3.374 12.068 C3.383 8.110 3.483 5.847 3.674 5.302 C4.041 4.252 5.060 3.497 6.061 3.532 C6.529 3.549 9.397 4.806 13.244 6.681 C20.224 10.083 20.400 10.219 20.400 12.196 C20.400 13.817 19.863 14.211 13.110 17.551 C6.547 20.796 5.710 21.059 4.629 20.215 Z"/></svg>',
    pause: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.6" y="4.2" width="3.6" height="15.6" rx="0.8"/><rect x="13.8" y="4.2" width="3.6" height="15.6" rx="0.8"/></svg>',
    gear: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M10.859 21.060 C10.727 20.895 10.551 20.544 10.468 20.280 C10.371 19.972 9.804 19.603 8.886 19.250 C7.534 18.731 7.420 18.722 6.849 19.096 C6.259 19.483 6.223 19.471 5.376 18.624 C4.523 17.771 4.515 17.745 4.912 17.138 C5.300 16.546 5.290 16.456 4.663 14.980 C4.218 13.934 3.875 13.440 3.593 13.440 C2.944 13.440 2.602 12.836 2.685 11.837 C2.747 11.083 2.888 10.863 3.480 10.601 C4.029 10.357 4.330 9.946 4.750 8.868 C5.269 7.533 5.278 7.420 4.904 6.849 C4.517 6.259 4.529 6.223 5.376 5.376 C6.229 4.523 6.255 4.515 6.862 4.912 C7.454 5.300 7.544 5.290 9.020 4.663 C10.066 4.218 10.560 3.875 10.560 3.593 C10.560 2.944 11.164 2.602 12.163 2.685 C12.917 2.747 13.137 2.888 13.399 3.480 C13.643 4.029 14.054 4.330 15.132 4.750 C16.467 5.269 16.580 5.278 17.151 4.904 C17.741 4.517 17.777 4.529 18.624 5.376 C19.477 6.229 19.485 6.255 19.088 6.862 C18.700 7.454 18.710 7.544 19.337 9.020 C19.782 10.066 20.125 10.560 20.407 10.560 C21.056 10.560 21.398 11.164 21.315 12.163 C21.253 12.917 21.112 13.137 20.520 13.399 C19.971 13.643 19.670 14.054 19.250 15.132 C18.731 16.467 18.722 16.580 19.096 17.151 C19.483 17.741 19.471 17.777 18.624 18.624 C17.771 19.477 17.745 19.485 17.138 19.088 C16.546 18.700 16.456 18.710 14.980 19.337 C13.934 19.782 13.440 20.125 13.440 20.407 C13.440 21.056 12.836 21.398 11.837 21.315 C11.083 21.253 10.863 21.112 10.601 20.520 Z M12 15.6 A3.6 3.6 0 1 0 12 8.4 A3.6 3.6 0 0 0 12 15.6 Z"/></svg>',
    chevron: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5 12 15.5 18 9.5"/></svg>',
    fab: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 14.5 12 8.5 18 14.5"/></svg>'
  };


  /* Estilos que el adaptador necesita. Se inyectan para que el kit funcione en
     cualquier libro ADT sin copiar reglas a mano. */
  var STYLE = [
    'div:has(> [role="group"][aria-label="Controles de lectura en voz alta"]){display:none!important}',
    '#nav-container [role="group"]{visibility:hidden!important;pointer-events:none!important}',
    '[data-eva-tools]{width:min(18.75rem,100vw)!important;max-width:min(18.75rem,100vw)!important;border-radius:var(--ceibal-radius-md)!important}',
    '[data-eva-tools]>.eva-tools-shell{width:100%!important;max-width:none!important;height:min(46rem,calc(100dvh - 4rem))!important;padding:1rem!important;gap:.5rem!important;display:flex!important;flex-direction:column!important;overflow:hidden!important}',
    '[data-eva-tools] .reflow-settings-list{flex:1 1 auto;min-height:0;overflow-y:auto;padding-right:.25rem}',
    '[data-eva-tools] .reflow-panel-control-header{flex:0 0 auto}',
    'body.reflow-book [data-eva-tools] .reflow-setting-row{display:flex!important;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:.5rem 1rem;padding-block:.2rem!important;min-height:0!important}',
    '[data-eva-tools] .reflow-setting-row>.reflow-setting-label{flex:1 1 auto;min-width:0}',
    '[data-eva-tools] .reflow-setting-row>[role="switch"]{flex:0 0 auto}',
    '[data-eva-tools] .reflow-setting-row:has(>[role="radiogroup"]){flex-direction:column;align-items:stretch}',
    '[data-eva-tools] .reflow-setting-row>[role="radiogroup"]{width:100%}',
    'body.reflow-book [data-eva-tools] .reflow-setting-row.reflow-setting-tts-hidden{display:none!important}',
    'body.reflow-book #reflow-tts-player .reflow-tts-voice-options,body.reflow-book #reflow-tts-player .reflow-tts-speed-options,body.reflow-book #reflow-tts-player .reflow-tts-highlight-options{background:var(--ui-surface)!important;border:1px solid var(--ui-border);border-radius:.6rem}',
    'body.reflow-book [data-eva-tools] .reflow-font-settings-options .reflow-font-size-glyph{font-size:1rem!important}',
    'body.reflow-book [data-eva-tools] .reflow-font-settings-options button[data-reflow-font-size="large"] .reflow-font-size-glyph{font-size:1.3rem!important}',
    'body.reflow-book [data-eva-tools] .reflow-font-settings-options button[data-reflow-font-size="xlarge"] .reflow-font-size-glyph{font-size:1.62rem!important}',
    'body.reflow-book [data-eva-tools] .reflow-font-settings-options button[data-reflow-font-size="xxlarge"] .reflow-font-size-glyph{font-size:1.95rem!important}',
    '[data-eva-tools] .reflow-tts-voice-options,[data-eva-tools] .reflow-tts-speed-options,[data-eva-tools] .reflow-tts-highlight-options{background:var(--ui-surface)!important;border:1px solid var(--ui-border);border-radius:.6rem}',
    '[data-eva-tools] .reflow-tts-voice-options button,[data-eva-tools] .reflow-tts-speed-options button{min-height:2.5rem!important;color:var(--ui-text)!important;font-size:.95rem!important}',
    '[data-eva-tools] .reflow-tts-voice-options button[aria-checked="true"],[data-eva-tools] .reflow-tts-speed-options button[aria-checked="true"]{border-color:var(--ui-accent)!important;color:var(--ui-on-accent)!important;background:var(--ui-accent)!important}',
    '[data-eva-tools] .reflow-tts-highlight-options button[aria-checked="true"]{border-color:var(--ui-accent)!important;color:var(--ui-on-accent)!important;background:var(--ui-accent)!important}',
    /* La fila «Atajos de teclado» y el diálogo de ayuda viven en
       components/eva-shortcuts.css: portalo con port-css.py junto con los
       paneles y no dupliques esas reglas acá. */
    'body.reflow-book [data-eva-tools] .reflow-settings-block-title{margin:.5rem 0 .125rem!important;font-size:1rem!important;color:var(--ceibal-institutional-600)!important}',
    'body.reflow-book [data-eva-tools] .reflow-panel-control-header button{border:2px solid var(--ceibal-institutional-500)!important;border-radius:.45rem!important;color:var(--ceibal-institutional-700)!important}',
    'body.reflow-book #reflow-tts-player .reflow-tts-fab{background:var(--ceibal-institutional-600)!important;border-color:var(--ceibal-institutional-600)!important;color:#fff!important}',
    /* El índice del runtime ADT es un panel claro: las reglas del kit están
       pensadas para el panel oscuro del 1930 y dejan las entradas casi
       invisibles. En el adaptador mandan los tokens de superficie claros. */
    'body.reflow-book .reflow-navigation-panel [role="tabpanel"] li > button:not([aria-current]){color:var(--ui-text)!important;background:var(--ui-surface)!important;border-color:var(--ui-border)!important;font-weight:600!important}',
    'body.reflow-book .reflow-navigation-panel [role="tabpanel"] li > button:not([aria-current]) span:not(.reflow-toc-activity-status){color:var(--ui-text)!important}',
    'body.reflow-book .reflow-navigation-panel [role="tabpanel"] li > button:not([aria-current]):hover{background:var(--ui-surface-hover)!important;border-color:var(--ui-border-strong)!important}',
    'body.reflow-book .reflow-navigation-panel [role="tabpanel"] li > button[aria-current]{color:var(--ui-on-accent)!important;background:var(--ui-accent)!important;border-color:var(--ui-accent)!important}',
    'body.reflow-book .reflow-navigation-panel [role="tabpanel"] li > button[aria-current] *{color:var(--ui-on-accent)!important}',
    'body.reflow-book .reflow-navigation-panel .reflow-toc-activity-entry .reflow-toc-activity-title{font-size:1.0625rem!important;font-weight:700!important}',
    'body.reflow-book .reflow-navigation-panel .reflow-toc-activity-entry:not([aria-current])[data-reflow-activity-status="todo"] .reflow-toc-activity-status{color:#6b7280!important}',
    'body.reflow-book .reflow-navigation-panel .reflow-toc-activity-entry:not([aria-current])[data-reflow-activity-status="incomplete"] .reflow-toc-activity-status{color:#b45309!important}',
    'body.reflow-book .reflow-navigation-panel .reflow-toc-activity-entry:not([aria-current])[data-reflow-activity-status="complete"] .reflow-toc-activity-status{color:#2f6b45!important}'
  ].join("\n");

  function ensureKitCss() {
    var files = [["eva-tokens.css", "eva-kit-tokens"], ["eva.css", "eva-kit-css"]];
    for (var i = 0; i < files.length; i += 1) {
      var file = files[i][0];
      var id = files[i][1];
      if (document.getElementById(id)) continue;
      var links = document.querySelectorAll('link[rel="stylesheet"]');
      var present = false;
      for (var j = 0; j < links.length; j += 1) {
        if ((links[j].getAttribute("href") || "").indexOf(file) >= 0) { present = true; break; }
      }
      if (present) continue;
      var link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = KIT_BASE + file;
      document.head.appendChild(link);
    }
  }

  function ensureStyles() {
    ensureKitCss();
    if (document.getElementById("eva-adt-style")) return;
    var st = document.createElement("style");
    st.id = "eva-adt-style";
    st.textContent = STYLE;
    document.head.appendChild(st);
  }

  function kit() { return window.__adtKit || null; }

  function reportA11y(feature, action, value, via, extra) {
    if (!window.ADTMetrics || typeof window.ADTMetrics.a11y !== "function") return;
    try {
      window.ADTMetrics.a11y(feature, action, value, via, extra);
    } catch (_error) { /* métricas opcionales */ }
  }
  function state() { var k = kit(); return k ? k.get() : null; }

  function clickRuntime(labels) {
    /* Buscar solo en los contenedores del runtime: la barra EVA repite
       etiquetas como "Glosario" o "Página siguiente" y no debe clickearse a
       sí misma. */
    var roots = ["#nav-container", "#interface-container", "[role='dialog']"];
    for (var i = 0; i < labels.length; i += 1) {
      for (var j = 0; j < roots.length; j += 1) {
        var b = document.querySelector(roots[j] + ' button[aria-label="' + labels[i] + '"]');
        if (b && !b.disabled) { b.click(); return true; }
      }
    }
    return false;
  }

  function isDisabled(label) {
    var k = kit();
    return k ? k.disabled(label) : true;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ── Barra de navegación ───────────────────────────────────────────────── */
  function mountToolbar() {
    if (document.getElementById("reflow-pagination")) return;
    var barra = document.createElement("nav");
    barra.id = "reflow-pagination";
    barra.setAttribute("role", "navigation");
    barra.setAttribute("aria-label", "Controles de lectura");
    barra.innerHTML =
      '<button id="reflow-index" class="reflow-toolbar-action" type="button" aria-label="Índice" aria-haspopup="dialog" aria-expanded="false">' +
        '<span class="reflow-toolbar-icon" data-eva-icon="menu" aria-hidden="true">' + ICONS.menu + '</span><span class="reflow-toolbar-label">Índice</span></button>' +
      '<button id="reflow-previous" class="reflow-toolbar-action reflow-toolbar-primary" type="button" aria-label="Página anterior">' +
        '<span class="reflow-toolbar-icon" data-eva-icon="left" aria-hidden="true">' + ICONS.left + '</span><span class="reflow-toolbar-label">Anterior</span></button>' +
      '<output id="reflow-page-status" aria-live="off" aria-label="Página" style="visibility:hidden">' +
        '<span id="reflow-progress-long">Pág. 1 de 1</span><span id="reflow-progress-short">1/1</span><span id="reflow-progress-minimal">1/1</span></output>' +
      '<button id="reflow-next" class="reflow-toolbar-action reflow-toolbar-primary" type="button" aria-label="Página siguiente">' +
        '<span class="reflow-toolbar-icon" data-eva-icon="right" aria-hidden="true">' + ICONS.right + '</span><span class="reflow-toolbar-label">Siguiente</span></button>' +
      '<button id="reflow-glossary" class="reflow-toolbar-action" type="button" aria-label="Glosario" aria-haspopup="dialog" aria-expanded="false">' +
        '<span class="reflow-toolbar-icon" data-eva-icon="glossary" aria-hidden="true">' + ICONS.glossary + '</span><span class="reflow-toolbar-label">Glosario</span></button>' +
      '<button id="reflow-tools" class="reflow-toolbar-action" type="button" aria-label="Herramientas" aria-haspopup="dialog" aria-expanded="false">' +
        '<span class="reflow-toolbar-icon" data-eva-icon="gear" aria-hidden="true">' + ICONS.gear + '</span><span class="reflow-toolbar-label">Herramientas</span></button>';
    document.body.appendChild(barra);
    /* Posicionamiento crítico en el propio elemento: el runtime puede reemplazar
       el <head> y perder el CSS un instante; así la barra nunca se mueve. */
    barra.style.position = "fixed";
    barra.style.left = "50%";
    barra.style.bottom = "0";
    barra.style.transform = "translateX(-50%)";
    barra.style.zIndex = "64";

    barra.querySelector("#reflow-index").addEventListener("click", function () { clickRuntime(["Menú principal", "Main Menu"]); });
    barra.querySelector("#reflow-previous").addEventListener("click", function () { if (!runtimeNavigate(-1)) navigatePage(-1); });
    barra.querySelector("#reflow-next").addEventListener("click", function () { if (!runtimeNavigate(1)) navigatePage(1); });
    barra.querySelector("#reflow-glossary").addEventListener("click", function () {
      reportA11y("glossary", "open", "panel", "user");
      clickRuntime(["Glosario", "Glossary"]);
    });
    barra.querySelector("#reflow-tools").addEventListener("click", function () {
      var dlg = findSettingsDialog();
      if (dlg) { closeNativeDialog(); return; }
      clickRuntime(["Configuración", "Settings"]);
    });
  }

  /* ── Panel de Herramientas ─────────────────────────────────────────────── */
  function findSettingsDialog() {
    var ds = document.querySelectorAll("[role='dialog'][data-dock-panel]");
    for (var i = 0; i < ds.length; i += 1) {
      if ((ds[i].textContent || "").indexOf("Configuración") >= 0 || ds[i].getAttribute("data-eva-tools") === "1") return ds[i];
    }
    return null;
  }

  function closeNativeDialog() {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, which: 27, bubbles: true }));
  }

  /* ── Atajos de teclado ─────────────────────────────────────────────────── */
  var SHORTCUTS = [
    { keys: "Alt+I", label: "Abrir el índice", action: "index" },
    { keys: "Alt+H", label: "Abrir Herramientas", action: "tools" },
    { keys: "Alt+G", label: "Abrir el glosario", action: "glossary" },
    { keys: "Alt+A", label: "Mostrar u ocultar esta ayuda", action: "help" },
    { keys: "Esc", label: "Cerrar el panel abierto", action: "close" }
  ];

  var shortcutsReturnFocus = null;

  function shortcutsDialog() {
    return document.getElementById("eva-shortcuts");
  }

  function mountShortcuts() {
    if (shortcutsDialog()) return;
    var wrap = document.createElement("div");
    wrap.id = "eva-shortcuts";
    wrap.className = "eva-shortcuts";
    wrap.hidden = true;
    wrap.innerHTML =
      '<div class="eva-shortcuts-backdrop" data-shortcuts-dismiss="1"></div>' +
      '<div class="eva-shortcuts-dialog" role="dialog" aria-modal="true" aria-labelledby="eva-shortcuts-title">' +
        '<div class="eva-shortcuts-head">' +
          '<h2 class="eva-shortcuts-title" id="eva-shortcuts-title">Atajos de teclado</h2>' +
          '<button type="button" class="eva-shortcuts-close" data-shortcuts-dismiss="1" aria-label="Cerrar">' + ICONS.close + '</button>' +
        '</div>' +
        '<dl class="eva-shortcuts-list">' +
          SHORTCUTS.map(function (s) {
            return '<div class="eva-shortcuts-row"><dt>' + s.label + '</dt><dd><kbd>' + s.keys + '</kbd></dd></div>';
          }).join("") +
        '</dl>' +
      '</div>';
    document.body.appendChild(wrap);
    wrap.addEventListener("click", function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest("[data-shortcuts-dismiss]") : null;
      if (target) closeShortcuts();
    });
  }

  function openShortcuts() {
    mountShortcuts();
    var wrap = shortcutsDialog();
    if (!wrap) return;
    shortcutsReturnFocus = document.activeElement;
    wrap.hidden = false;
    /* Defensa: si el panel de Herramientas marcó aria-hidden en sus hermanos,
       la ayuda tiene que quedar visible para lectores de pantalla. */
    wrap.removeAttribute("aria-hidden");
    document.body.classList.add("eva-shortcuts-open");
    var cerrar = wrap.querySelector(".eva-shortcuts-close");
    if (cerrar) cerrar.focus();
  }

  function closeShortcuts() {
    var wrap = shortcutsDialog();
    if (!wrap || wrap.hidden) return;
    /* Se retira del DOM: así el diálogo modal del runtime nunca lo deja con
       aria-hidden ni con el foco atrapado cuando vuelve a abrirse. */
    wrap.remove();
    document.body.classList.remove("eva-shortcuts-open");
    var volver = shortcutsReturnFocus;
    shortcutsReturnFocus = null;
    if (volver && typeof volver.focus === "function") {
      try { volver.focus(); } catch (_e) {}
    }
  }

  function toggleShortcuts() {
    var wrap = shortcutsDialog();
    if (wrap && !wrap.hidden) closeShortcuts();
    else openShortcuts();
  }

  /* El panel de Herramientas es un diálogo modal del runtime: atrapa el foco y
     deja el resto del documento con aria-hidden. Por eso se cierra antes de
     mostrar la ayuda, y la ayuda se abre sola como diálogo. */
  function openShortcutsFromTools() {
    closeNativeDialog();
    setTimeout(openShortcuts, 250);
  }

  function runShortcut(action) {
    if (action === "help") { toggleShortcuts(); return; }
    var wrap = shortcutsDialog();
    if (wrap && !wrap.hidden) closeShortcuts();
    if (action === "index") {
      var indice = document.getElementById("reflow-index");
      if (indice) indice.click();
      return;
    }
    if (action === "tools") {
      var herramientas = document.getElementById("reflow-tools");
      if (herramientas) herramientas.click();
      return;
    }
    if (action === "glossary") {
      var glosario = document.getElementById("reflow-glossary");
      if (glosario) glosario.click();
    }
  }

  function isEditable(el) {
    if (!el || !el.tagName) return false;
    var tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable === true;
  }

  var SHORTCUT_ACTIONS = { KeyI: "index", KeyH: "tools", KeyG: "glossary", KeyA: "help" };

  function onShortcutKey(ev) {
    var wrap = shortcutsDialog();
    var abierta = Boolean(wrap) && !wrap.hidden;

    if (ev.key === "Escape" || ev.code === "Escape") {
      if (abierta) {
        ev.preventDefault();
        ev.stopPropagation();
        closeShortcuts();
      }
      /* Sin la ayuda abierta no se intercepta: el runtime ya cierra sus
         paneles con Escape. */
      return;
    }

    if (abierta && ev.key === "Tab") {
      /* La ayuda tiene un solo control: el foco no sale del diálogo. */
      ev.preventDefault();
      var cerrar = wrap.querySelector(".eva-shortcuts-close");
      if (cerrar) cerrar.focus();
      return;
    }

    if (!ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || isEditable(ev.target)) return;
    var action = SHORTCUT_ACTIONS[ev.code];
    if (!action) return;
    ev.preventDefault();
    ev.stopPropagation();
    runShortcut(action);
  }

  document.addEventListener("keydown", onShortcutKey, true);

  var FONT_SIZES = [16, 17.5, 19, 20.5];
  var FONT_LABELS = ["Normal", "Grande", "Extra grande", "Máximo"];
  var FONT_KEYS = ["normal", "large", "xlarge", "xxlarge"];
  /* El libro es de maquetación fija: además de la interfaz, se agranda la hoja
     completa. Las páginas con auto-ajuste leen --adt-page-zoom y habilitan el
     desplazamiento cuando la hoja ya no entra en la ventana. */
  var PAGE_ZOOMS = [1, 1.06, 1.12, 1.18];

  function applyFontSize(step) {
    step = Math.max(0, Math.min(FONT_SIZES.length - 1, Number(step) || 0));
    document.documentElement.style.fontSize = FONT_SIZES[step] + "px";
    document.documentElement.style.setProperty("--adt-page-zoom", String(PAGE_ZOOMS[step]));
    document.body.dataset.reflowFontSize = FONT_KEYS[step];
    try { localStorage.setItem("evaFontSize", String(step)); } catch (_e) {}
    try { window.dispatchEvent(new Event("resize")); } catch (_e) {}
    window.setTimeout(function () {
      try { window.dispatchEvent(new Event("resize")); } catch (_e) {}
    }, 180);
  }

  function storedFontSize() {
    try { return Number(localStorage.getItem("evaFontSize") || 0); } catch (_e) { return 0; }
  }

  function switchRow(key, label, description, ttsOnly) {
    return '<div class="reflow-setting-row" data-row="' + key + '"' + (ttsOnly ? ' data-tts-only="1"' : "") + '>' +
      '<span class="reflow-setting-label">' + label +
        (description ? '<span class="reflow-setting-description">' + description + '</span>' : "") +
      '</span>' +
      '<button type="button" role="switch" aria-checked="false" aria-label="' + esc(label) + '" data-switch="' + key + '">' +
        '<span class="reflow-custom-switch-thumb" aria-hidden="true"></span></button></div>';
  }

  function segmented(key, label, options, ttsOnly) {
    return '<div class="reflow-setting-row" data-row="' + key + '"' + (ttsOnly ? ' data-tts-only="1"' : "") + '>' +
      '<span class="reflow-setting-label">' + label + '</span>' +
      '<div class="reflow-tts-' + key + '-options" role="radiogroup" aria-label="' + esc(label) + '">' +
      options.map(function (o) {
        return '<button type="button" role="radio" data-' + key + '="' + o.value + '" aria-checked="false">' + o.label + '</button>';
      }).join("") + '</div></div>';
  }

  function fontRow() {
    return '<div class="reflow-setting-row" data-row="fontSize">' +
      '<span class="reflow-setting-label">Tamaño de letra</span>' +
      '<div class="reflow-font-settings-options" role="radiogroup" aria-label="Tamaño de letra">' +
      FONT_SIZES.map(function (_px, i) {
        return '<button type="button" role="radio" data-font-size="' + i + '" data-reflow-font-size="' + FONT_KEYS[i] + '" aria-checked="false" aria-pressed="false" aria-label="' + FONT_LABELS[i] + '">' +
          '<span class="reflow-font-size-glyph" aria-hidden="true">A</span></button>';
      }).join("") + '</div></div>';
  }

  function renderTools(dlg) {
    var shell = dlg.querySelector(":scope > div");
    if (!shell) return;
    if (dlg.getAttribute("data-eva-tools") === "1") return;
    dlg.setAttribute("data-eva-tools", "1");
    dlg.classList.add("reflow-reader-panel", "reflow-reader-panel-tall", "reflow-accessibility-panel");
    shell.classList.add("eva-tools-shell");
    shell.innerHTML =
      '<div class="reflow-panel-control-header">' +
        '<h2 class="reflow-panel-control-title">Herramientas</h2>' +
        '<button class="reflow-panel-close" type="button" aria-label="Cerrar">' + ICONS.close + '</button>' +
      '</div>' +
      '<div class="reflow-settings-list reflow-settings-organized">' +
        '<p class="reflow-settings-block-title">Leer</p>' +
        fontRow() +
        switchRow("easyRead", "Lectura fácil", "") +
        switchRow("describeImages", "Descripción de imágenes", "") +
        '<p class="reflow-settings-block-title">Escuchar</p>' +
        switchRow("readAloud", "Activar lectura en voz alta", "Habilitá el modo. Usá Reproducir para comenzar.") +
        switchRow("autoplay", "Reproducción automática", "", true) +
        segmented("voice", "Voz del narrador", VOICES.map(function (v) { return { value: v.key, label: v.label }; }), true) +
        segmented("speed", "Velocidad", SPEEDS.map(function (s) { return { value: s.value, label: s.label }; }), true) +
        segmented("highlight", "Resaltado", [{ value: "word", label: "Palabra" }, { value: "sentence", label: "Oración" }], true) +
        '<p class="reflow-settings-block-title">Pantalla</p>' +
        switchRow("reduceMotion", "Reducir movimiento", "Sigue la configuración del sistema: movimiento reducido desactivado.") +
        switchRow("hideMenus", "Ocultar menús automáticamente", "") +
        '<button type="button" class="reflow-shortcuts-link" data-shortcuts-open="1" aria-haspopup="dialog">' +
          '<span>Atajos de teclado</span><kbd>Alt+A</kbd></button>' +
      '</div>';

    shell.querySelector(".reflow-panel-close").addEventListener("click", closeNativeDialog);
    shell.querySelectorAll("[data-switch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-switch");
        var st = state();
        if (!st) return;
        var nextValue = !st[key];
        kit().set(key, nextValue);
        var featureBySwitch = { easyRead: "easy_read", describeImages: "image_description", readAloud: "tts" };
        if (featureBySwitch[key]) {
          reportA11y(featureBySwitch[key], nextValue ? "enable" : "disable", nextValue, "user");
        }
        syncTools(shell);
      });
    });
    shell.querySelectorAll("[data-voice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var voice = btn.getAttribute("data-voice");
        kit().set("voice", voice);
        reportA11y("tts", "change", voice, "user", { voice: voice });
        syncTools(shell);
      });
    });
    shell.querySelectorAll("[data-speed]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        kit().set("speed", parseFloat(btn.getAttribute("data-speed")));
        syncTools(shell);
      });
    });
    shell.querySelectorAll("[data-highlight]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-highlight");
        kit().set("highlight", mode === "word");
        reportA11y("highlight", "change", mode, "user", { highlight_mode: mode });
        syncTools(shell);
      });
    });
    shell.querySelectorAll("[data-font-size]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = btn.getAttribute("data-font-size");
        applyFontSize(idx);
        var step = Math.max(0, Math.min(FONT_KEYS.length - 1, Number(idx) || 0));
        reportA11y("font_size", "change", FONT_KEYS[step], "user", { font_size: FONT_KEYS[step] });
        syncTools(shell);
      });
    });
    var atajos = shell.querySelector("[data-shortcuts-open]");
    if (atajos) atajos.addEventListener("click", openShortcutsFromTools);
    syncTools(shell);
  }

  /* ── Paneles nativos: índice y glosario ───────────────────────────────── */
  /* El runtime dibuja el índice y el glosario con su propio marcado (tabs,
     buscador y lista). El CSS del kit ya los estiliza: alcanza con marcar el
     contenedor. El de Herramientas se reemplaza aparte (renderTools). */
  function decoratePanels() {
    var dialogs = document.querySelectorAll("[role='dialog'][data-dock-panel]");
    for (var i = 0; i < dialogs.length; i += 1) {
      var dlg = dialogs[i];
      var cls = dlg.classList;
      if (dlg.getAttribute("data-eva-tools") === "1") {
        if (!cls.contains("reflow-accessibility-panel")) {
          cls.add("reflow-reader-panel", "reflow-reader-panel-tall", "reflow-accessibility-panel");
        }
        continue;
      }
      var text = dlg.textContent || "";
      var hasTabs = !!dlg.querySelector('[role="tabpanel"]');
      var isGloss = hasTabs && /Glosario/.test(text);
      var isIndex = hasTabs && !isGloss && /Índice/.test(text);
      if (isGloss) {
        cls.remove("reflow-navigation-panel", "reflow-index-panel");
        cls.add("reflow-reader-panel", "reflow-reader-panel-tall", "reflow-glossary-panel");
      } else if (isIndex) {
        cls.remove("reflow-glossary-panel");
        cls.add("reflow-reader-panel", "reflow-navigation-panel", "reflow-index-panel");
        /* El runtime nombra las pestañas «Índice» / «Lista de páginas»; el
           libro de referencia usa «Capítulos» / «Vista de páginas». */
        var tabs = dlg.querySelectorAll('[role="tab"]');
        if (tabs[0] && /^Índice\s*$/i.test((tabs[0].textContent || "").trim())) tabs[0].textContent = "Capítulos";
        if (tabs[1] && /Lista de páginas/i.test(tabs[1].textContent || "")) tabs[1].textContent = "Vista de páginas";
        /* El panel nativo no trae botón de cierre: se agrega la X del kit. */
        if (!dlg.querySelector(".eva-index-close")) {
          var closeBtn = document.createElement("button");
          closeBtn.type = "button";
          closeBtn.className = "eva-index-close";
          closeBtn.setAttribute("aria-label", "Cerrar índice");
          closeBtn.textContent = "×";
          closeBtn.addEventListener("click", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            closeNativeDialog();
            try { localStorage.removeItem("dockMenuValue"); } catch (_e) {}
            var trigger = document.getElementById("reflow-index");
            if (trigger) trigger.setAttribute("aria-expanded", "false");
          });
          dlg.appendChild(closeBtn);
        }
      }
    }
  }

  function syncTools(shell) {    var st = state();
    if (!st || !shell) return;
    shell.querySelectorAll("[data-switch]").forEach(function (btn) {
      var key = btn.getAttribute("data-switch");
      btn.setAttribute("aria-checked", String(Boolean(st[key])));
    });
    shell.querySelectorAll("[data-voice]").forEach(function (btn) {
      btn.setAttribute("aria-checked", String(st.voice === btn.getAttribute("data-voice")));
    });
    shell.querySelectorAll("[data-speed]").forEach(function (btn) {
      btn.setAttribute("aria-checked", String(Number(st.speed) === Number(btn.getAttribute("data-speed"))));
    });
    shell.querySelectorAll("[data-highlight]").forEach(function (btn) {
      btn.setAttribute("aria-checked", String(Boolean(st.highlight) === (btn.getAttribute("data-highlight") === "word")));
    });
    var step = storedFontSize();
    shell.querySelectorAll("[data-font-size]").forEach(function (btn) {
      var on = String(step) === btn.getAttribute("data-font-size");
      btn.setAttribute("aria-checked", String(on));
      btn.setAttribute("aria-pressed", String(on));
    });
    shell.querySelectorAll("[data-tts-only]").forEach(function (row) {
      row.classList.toggle("reflow-setting-tts-hidden", !st.readAloud);
    });
  }

  /* ── Reproductor ───────────────────────────────────────────────────────── */
  function mountPlayer() {
    if (document.getElementById("reflow-tts-player")) return;
    var s = document.createElement("section");
    s.id = "reflow-tts-player";
    s.setAttribute("role", "region");
    s.setAttribute("aria-label", "Controles de lectura en voz alta");
    s.hidden = true;
    s.innerHTML =
      '<div class="reflow-tts-player-main" id="reflow-tts-player-main">' +
        '<button id="reflow-tts-previous" type="button" aria-label="Audio anterior">' + ICONS.prev + '<span class="reflow-tts-player-label">Anterior</span></button>' +
        '<button id="reflow-tts-toggle" type="button" aria-label="Reproducir" aria-pressed="false">' +
          '<span class="reflow-tts-player-icon" data-icon="play">' + ICONS.play + '</span><span class="reflow-tts-player-label">Reproducir</span></button>' +
        '<button id="reflow-tts-next" type="button" aria-label="Audio siguiente">' + ICONS.next + '<span class="reflow-tts-player-label">Siguiente</span></button>' +
        '<button id="reflow-tts-options" type="button" aria-label="Opciones de voz y velocidad" aria-expanded="false" aria-controls="reflow-tts-options-panel">' +
          ICONS.gear + '<span class="reflow-tts-player-label">Opciones</span></button>' +
        '<button id="reflow-tts-minimize" type="button" aria-label="Minimizar reproductor" aria-expanded="false">' +
          ICONS.chevron + '<span class="reflow-tts-player-label">Minimizar</span></button>' +
        '<button id="reflow-tts-stop" type="button" aria-label="Cerrar lectura en voz alta">' + ICONS.close + '<span class="reflow-tts-player-label">Cerrar</span></button>' +
      '</div>' +
      '<div class="reflow-tts-player-options" id="reflow-tts-options-panel" role="group" aria-label="Voz y velocidad" hidden>' +
        '<span class="reflow-tts-player-options-title" id="reflow-tts-player-voice-label">Voz del narrador</span>' +
        '<div class="reflow-tts-voice-options" role="radiogroup" aria-labelledby="reflow-tts-player-voice-label">' +
          VOICES.map(function (v) { return '<button type="button" role="radio" data-voice="' + v.key + '" aria-checked="false">' + v.label + '</button>'; }).join("") + '</div>' +
        '<span class="reflow-tts-player-options-title" id="reflow-tts-player-speed-label">Velocidad</span>' +
        '<div class="reflow-tts-speed-options" role="radiogroup" aria-labelledby="reflow-tts-player-speed-label">' +
          SPEEDS.map(function (s) { return '<button type="button" role="radio" data-speed="' + s.value + '" aria-checked="false">' + s.label + '</button>'; }).join("") + '</div>' +
        '<span class="reflow-tts-player-options-title" id="reflow-tts-player-highlight-label">Resaltado</span>' +
        '<div class="reflow-tts-highlight-options" role="radiogroup" aria-labelledby="reflow-tts-player-highlight-label">' +
          '<button type="button" role="radio" data-highlight="word" aria-checked="true">Palabra</button>' +
          '<button type="button" role="radio" data-highlight="sentence" aria-checked="false">Oración</button></div>' +
      '</div>' +
      '<button id="reflow-tts-fab" class="reflow-tts-fab" type="button" aria-label="Mostrar controles de lectura" aria-expanded="true">' + ICONS.fab + '</button>';
    document.body.appendChild(s);

    s.querySelector("#reflow-tts-previous").addEventListener("click", function () { clickRuntime(["previous-audio"]); });
    s.querySelector("#reflow-tts-next").addEventListener("click", function () { clickRuntime(["next-audio"]); });
    s.querySelector("#reflow-tts-toggle").addEventListener("click", function () {
      if (!clickRuntime(["Pausa"])) clickRuntime(["Reproducir"]);
    });
    s.querySelector("#reflow-tts-stop").addEventListener("click", function () {
      var st = state();
      var wasReadAloud = Boolean(st && st.readAloud);
      clickRuntime(["Detener"]);
      kit().set("readAloud", false);
      if (wasReadAloud) reportA11y("tts", "disable", false, "user");
    });
    s.querySelector("#reflow-tts-options").addEventListener("click", function () {
      var panel = s.querySelector("#reflow-tts-options-panel");
      panel.hidden = !panel.hidden;
      s.querySelector("#reflow-tts-options").setAttribute("aria-expanded", String(!panel.hidden));
    });
    s.querySelector("#reflow-tts-minimize").addEventListener("click", function () {
      var min = !s.classList.contains("reflow-tts-player-minimized");
      s.classList.toggle("reflow-tts-player-minimized", min);
      s.querySelector("#reflow-tts-minimize").setAttribute("aria-expanded", String(min));
    });
    s.querySelector("#reflow-tts-fab").addEventListener("click", function () {
      s.classList.remove("reflow-tts-player-minimized");
      s.querySelector("#reflow-tts-minimize").setAttribute("aria-expanded", "false");
    });
    s.querySelectorAll("[data-voice]").forEach(function (b) {
      b.addEventListener("click", function () {
        var voice = b.getAttribute("data-voice");
        kit().set("voice", voice);
        reportA11y("tts", "change", voice, "user", { voice: voice });
        syncPlayer();
      });
    });
    s.querySelectorAll("[data-speed]").forEach(function (b) {
      b.addEventListener("click", function () { kit().set("speed", parseFloat(b.getAttribute("data-speed"))); syncPlayer(); });
    });
    s.querySelectorAll("[data-highlight]").forEach(function (b) {
      b.addEventListener("click", function () {
        var mode = b.getAttribute("data-highlight");
        kit().set("highlight", mode === "word");
        reportA11y("highlight", "change", mode, "user", { highlight_mode: mode });
        syncPlayer();
      });
    });
  }

  function syncPlayer() {
    var s = document.getElementById("reflow-tts-player");
    var st = state();
    if (!s || !st) return;
    s.hidden = !st.readAloud;
    if (!st.readAloud) {
      s.classList.remove("reflow-tts-player-minimized");
      return;
    }
    var toggle = s.querySelector("#reflow-tts-toggle");
    var playing = Boolean(st.playing);
    toggle.setAttribute("aria-pressed", String(playing));
    toggle.setAttribute("aria-label", playing ? "Pausa" : "Reproducir");
    toggle.querySelector(".reflow-tts-player-label").textContent = playing ? "Pausa" : "Reproducir";
    toggle.querySelector(".reflow-tts-player-icon").innerHTML = playing ? ICONS.pause : ICONS.play;
    s.querySelector("#reflow-tts-previous").disabled = isDisabled("previous-audio");
    s.querySelector("#reflow-tts-next").disabled = isDisabled("next-audio");
    s.querySelectorAll("[data-voice]").forEach(function (b) {
      b.setAttribute("aria-checked", String(st.voice === b.getAttribute("data-voice")));
    });
    s.querySelectorAll("[data-speed]").forEach(function (b) {
      b.setAttribute("aria-checked", String(Number(st.speed) === Number(b.getAttribute("data-speed"))));
    });
    s.querySelectorAll("[data-highlight]").forEach(function (b) {
      b.setAttribute("aria-checked", String(Boolean(st.highlight) === (b.getAttribute("data-highlight") === "word")));
    });
  }

  /* ── Barra: capítulo y estado de página ────────────────────────────────── */
  var TOC_CHAPTERS = null;
  /* El contador se mantiene oculto hasta tener capítulo y total: si se pinta
     primero sin "Cap. N ·" o sin "de M", el texto cambia después y parpadea. */
  var TOC_LOADED = false;
  var TOTAL_FALLBACK = false;
  var PAGES = null;
  var pendingNavigation = 0;

  function loadTocChapters() {
    if (TOC_CHAPTERS) return;
    TOC_CHAPTERS = [];
    Promise.all([
      fetch("./content/pages.json").then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
      fetch("./content/toc.json").then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; })
    ]).then(function (res) {
      var pages = Array.isArray(res[0]) ? res[0] : [];
      PAGES = pages;
      if (pendingNavigation) { var pend = pendingNavigation; pendingNavigation = 0; setTimeout(function () { navigatePage(pend); }, 0); }
      var toc = Array.isArray(res[1]) ? res[1] : [];
      var pos = {};
      pages.forEach(function (p, i) { if (p && p.section_id) pos[p.section_id] = i + 1; });
      var chapterEntries = toc.filter(function (t) { return t && Number(t.level) === 1 && pos[t.section_id]; });
      if (!chapterEntries.length) {
        chapterEntries = [
          { section_id: "pg001_sec001", title: "SOMOS" },
          { section_id: "pg003_sec001", title: "SOMOS" },
          { section_id: "pg026027_sec001", title: "DERECHOS Y DEBERES" }
        ].filter(function (t) { return pos[t.section_id]; });
      }
      chapterEntries
        .sort(function (a, b) { return pos[a.section_id] - pos[b.section_id]; })
        .forEach(function (t) { TOC_CHAPTERS.push({ pos: pos[t.section_id], title: t.title }); });
      TOC_LOADED = true;
      syncToolbar();
    }).catch(function () {
      TOC_LOADED = true;
      syncToolbar();
    });
    setTimeout(function () {
      if (!TOC_LOADED) { TOC_LOADED = true; TOTAL_FALLBACK = true; syncToolbar(); }
    }, 3000);
  }

  function currentChapter(actual) {
    if (!TOC_CHAPTERS || !TOC_CHAPTERS.length) return null;
    var n = null;
    for (var i = 0; i < TOC_CHAPTERS.length; i += 1) {
      if (TOC_CHAPTERS[i].pos <= actual) n = i + 1;
    }
    return n;
  }

  function totalPages() {
    var meta = document.querySelector('meta[name="total-pages"]');
    if (meta) {
      var n = Number(meta.getAttribute("content"));
      if (Number.isFinite(n) && n > 0) return n;
    }
    if (PAGES && PAGES.length) return PAGES.length;
    var grupo = document.querySelector("#nav-container [role='group']");
    var m = grupo && (grupo.textContent || "").match(/\d+\s*\/\s*(\d+)/);
    return m ? +m[1] : null;
  }

  /* Navegación directa por el orden de content/pages.json. Evita depender del
     dock nativo, que a veces tarda en registrar el click y deja la barra muerta. */
  function navigatePage(delta) {
    var meta = document.querySelector('meta[name="page-section-id"]');
    var actual = meta ? Number(meta.getAttribute("content")) : NaN;
    if (!PAGES || !PAGES.length) { pendingNavigation = delta; return true; }
    if (!Number.isFinite(actual)) return false;
    var target = PAGES[actual - 1 + delta];
    if (!target || !target.href) return false;
    location.assign(target.href);
    return true;
  }

  /* El runtime cambia de página en el mismo documento: si se usa, la barra y
     el contador no desaparecen entre páginas. Se fuerza la navegación directa
     solo si el dock nativo no responde. */
  var runtimeNavTimer = null;
  var runtimeNavPoll = null;
  function cancelRuntimeNav() {
    if (runtimeNavTimer) { window.clearTimeout(runtimeNavTimer); runtimeNavTimer = null; }
    if (runtimeNavPoll) { window.clearInterval(runtimeNavPoll); runtimeNavPoll = null; }
  }
  function runtimeNavigate(delta) {
    var labels = delta > 0 ? ["Página siguiente", "Next page"] : ["Página anterior", "Previous page"];
    if (!clickRuntime(labels)) return false;
    var before = location.href;
    cancelRuntimeNav();
    var started = Date.now();
    /* El runtime avisa del cambio por la URL, no siempre por un evento.
       El sondeo cancela el fallback apenas la navegación suave terminó. */
    runtimeNavPoll = window.setInterval(function () {
      if (location.href !== before) { cancelRuntimeNav(); }
      else if (Date.now() - started > 1600) { cancelRuntimeNav(); }
    }, 50);
    runtimeNavTimer = window.setTimeout(function () {
      runtimeNavTimer = null;
      if (runtimeNavPoll) { window.clearInterval(runtimeNavPoll); runtimeNavPoll = null; }
      if (location.href === before) navigatePage(delta);
    }, 1200);
    return true;
  }

  window.addEventListener("adt:page-changed", function () {
    cancelRuntimeNav();
    syncToolbar();
  });
  window.addEventListener("popstate", cancelRuntimeNav);

  function syncToolbar() {
    var meta = document.querySelector('meta[name="page-section-id"]');
    var actual = meta ? Number(meta.getAttribute("content")) : NaN;
    var total = totalPages();
    var status = document.getElementById("reflow-page-status");
    if (status && Number.isFinite(actual) && (TOC_LOADED || total || TOTAL_FALLBACK) && (total || TOTAL_FALLBACK)) {
      var largo = document.getElementById("reflow-progress-long");
      var corto = document.getElementById("reflow-progress-short");
      var mini = document.getElementById("reflow-progress-minimal");
      var tl = "Pág. " + actual + (total ? " de " + total : "");
      var tc = actual + (total ? "/" + total : "");
      var tm = actual + (total ? "/" + total : "");
      if (largo && largo.textContent !== tl) largo.textContent = tl;
      if (corto && corto.textContent !== tc) corto.textContent = tc;
      if (mini && mini.textContent !== tm) mini.textContent = tm;
      status.style.visibility = "visible";
      status.setAttribute("aria-label", "Página " + actual + (total ? " de " + total : ""));
    }
    if (Number.isFinite(actual)) {
      var prev = document.getElementById("reflow-previous");
      var next = document.getElementById("reflow-next");
      if (prev) prev.disabled = actual <= 1;
      if (next && total) next.disabled = actual >= total;
    }
  }

  /* ── Actividades del índice: estado de la sesión ──────────────────────── */
  var ACTIVITY_STATE = {};
  var ACTIVITY_DEFS = [
    { key: "pg014b_sec001", title: "Actividad 1", kind: "devices", pages: ["pg014b_sec001.html"] },
    { key: "qz010", title: "Actividad 2", kind: "quiz", pages: ["qz010.html"] },
    { key: "pg028b_sec001", title: "Actividad 3", kind: "drag", pages: ["pg028b_sec001.html"] },
    { key: "qz011", title: "Actividad 4", kind: "quiz", pages: ["qz011.html", "qz012.html", "qz013.html", "qz014.html", "qz015.html"] },
    { key: "qz004", title: "Actividad 5", kind: "quiz", pages: ["qz004.html"] },
    { key: "qz009", title: "Actividad 6", kind: "quiz", pages: ["qz009.html"] }
  ];

  function activityCurrentFile() {
    var path = (location && location.pathname) ? location.pathname : "";
    var parts = path.split("/");
    return parts[parts.length - 1] || "";
  }

  function activityDefForFile(file) {
    for (var i = 0; i < ACTIVITY_DEFS.length; i += 1) {
      if (ACTIVITY_DEFS[i].pages.indexOf(file) !== -1) return ACTIVITY_DEFS[i];
    }
    return null;
  }

  function activityRecord(def) {
    var rec = ACTIVITY_STATE[def.key];
    if (!rec) {
      rec = { started: false, complete: false, ok: {} };
      ACTIVITY_STATE[def.key] = rec;
    }
    return rec;
  }

  function activityStatus(def) {
    var rec = ACTIVITY_STATE[def.key];
    if (!rec || !rec.started) return "todo";
    return rec.complete ? "complete" : "incomplete";
  }

  function activityStatusLabel(status) {
    return status === "complete" ? "Completa" : status === "incomplete" ? "Incompleta" : "Por hacer";
  }

  function activityMarkStarted(def) {
    var rec = activityRecord(def);
    if (rec.started) return;
    rec.started = true;
    decorateActivityIndex();
  }

  function activityMarkComplete(def, file) {
    var rec = activityRecord(def);
    rec.started = true;
    if (def.kind === "quiz") {
      rec.ok[file] = true;
      var all = true;
      for (var i = 0; i < def.pages.length; i += 1) {
        if (!rec.ok[def.pages[i]]) { all = false; break; }
      }
      if (all) rec.complete = true;
    } else {
      rec.complete = true;
    }
    decorateActivityIndex();
  }

  function activityRootForFile(file) {
    var pageId = file.replace(/\.html$/i, "");
    var nodes = document.querySelectorAll('[data-section-id="' + pageId + '"]');
    if (nodes.length) return nodes[nodes.length - 1];
    return document.querySelector("section.quiz-unified, #content");
  }

  function activityTargetInRoot(target, file) {
    var root = activityRootForFile(file);
    return !!(root && target && (target === root || root.contains(target)));
  }

  function decorateActivityIndex() {
    var panel = document.querySelector(".reflow-navigation-panel");
    if (!panel) return;
    var buttons = panel.querySelectorAll("button[title]");
    for (var b = 0; b < buttons.length; b += 1) {
      var button = buttons[b];
      var title = button.getAttribute("title") || "";
      var def = null;
      for (var d = 0; d < ACTIVITY_DEFS.length; d += 1) {
        if (ACTIVITY_DEFS[d].title === title) { def = ACTIVITY_DEFS[d]; break; }
      }
      if (!def) continue;
      var status = activityStatus(def);
      var label = activityStatusLabel(status);
      if (!button.classList.contains("reflow-toc-activity-entry")) button.classList.add("reflow-toc-activity-entry");
      if (button.getAttribute("data-reflow-activity-status") !== status) button.setAttribute("data-reflow-activity-status", status);
      var titleEl = button.querySelector(":scope > .reflow-toc-activity-title");
      if (!titleEl) {
        titleEl = document.createElement("span");
        titleEl.className = "reflow-toc-activity-title";
        button.replaceChildren(titleEl);
      }
      if (titleEl.textContent !== def.title) titleEl.textContent = def.title;
      var statusEl = button.querySelector(":scope > .reflow-toc-activity-status");
      if (!statusEl) {
        statusEl = document.createElement("span");
        statusEl.className = "reflow-toc-activity-status";
        statusEl.setAttribute("aria-hidden", "true");
        button.appendChild(statusEl);
      }
      if (statusEl.textContent !== label) statusEl.textContent = label;
      if (statusEl.getAttribute("data-status") !== status) statusEl.setAttribute("data-status", status);
      var aria = def.title + ". Estado: " + label + ".";
      if (button.getAttribute("aria-label") !== aria) button.setAttribute("aria-label", aria);
    }
  }

  function installActivityTracking() {
    var events = ["pointerdown", "pointerup", "click", "keydown", "input", "change"];
    events.forEach(function (evt) {
      document.addEventListener(evt, function (ev) {
        var file = activityCurrentFile();
        var def = activityDefForFile(file);
        if (!def) return;
        if (!activityTargetInRoot(ev.target, file)) return;
        activityMarkStarted(def);
      }, true);
    });
    document.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var file = activityCurrentFile();
      var def = activityDefForFile(file);
      if (!def) return;
      if (def.kind === "quiz" && t.closest(".qz-check")) {
        window.setTimeout(function () {
          var pageId = file.replace(/\.html$/i, "");
          var ok = document.getElementById(pageId + "_fb_ok");
          if (ok && !ok.hidden) activityMarkComplete(def, file);
        }, 120);
      }
      if (def.kind === "drag" && t.closest("#pg028b_send")) {
        window.setTimeout(function () {
          var send = document.getElementById("pg028b_send");
          if (send && (send.classList.contains("is-next") || send.textContent.trim() === "Siguiente")) activityMarkComplete(def, file);
        }, 120);
      }
      if (def.kind === "devices" && t.closest("#pg014b_send")) {
        window.setTimeout(function () {
          var send = document.getElementById("pg014b_send");
          if (send && (send.classList.contains("is-next") || send.textContent.trim() === "Siguiente")) activityMarkComplete(def, file);
        }, 150);
      }
    }, true);
  }

  /* ── Arranque ──────────────────────────────────────────────────────────── */
  var pendiente = false;

  function tick() {
    document.body.classList.add("reflow-book");
    ensureStyles();
    if (!window.__evaFontApplied) { window.__evaFontApplied = true; applyFontSize(storedFontSize()); }
    mountToolbar();
    mountPlayer();
    loadTocChapters();
    var dlg = findSettingsDialog();
    if (dlg) renderTools(dlg);
    decoratePanels();
    decorateActivityIndex();
    /* Estados que el CSS del kit espera por atributo en el body. Sin esto,
       las ramas data-reflow-* quedan muertas en un libro con adaptador. */
    var st = state();
    if (st) {
      document.body.dataset.reflowHighlightMode = st.highlight ? "word" : "sentence";
      document.body.dataset.reflowReduceMotion = String(Boolean(st.reduceMotion));
    }
    syncToolbar();
    syncPlayer();
    var shell = document.querySelector(".eva-tools-shell");
    if (shell) syncTools(shell);
  }

  function programar() {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(function () {
      pendiente = false;
      tick();
    });
  }

  new MutationObserver(programar).observe(document.body, {
    childList: true, subtree: true, characterData: true
  });
  installActivityTracking();
  loadTocChapters();
  setInterval(tick, 400);
  programar();
})();
