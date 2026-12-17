/* Yaicom · tema claro/oscuro, idioma ES/EN y micro-interacciones del formulario. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORAGE_THEME = 'yaicom-theme';
  var STORAGE_LANG = 'yaicom-lang';

  /* Diccionario ES → EN. Las claves son el texto original en español del documento. */
  var DICT = {
    "Yaicom · Software a medida: sistemas internos y sitios web": "Yaicom · Custom software: internal systems and websites",
    "Saltar al contenido": "Skip to content",
    "Portafolio": "Portfolio",
    "Quién soy": "About me",
    "Contacto": "Contact",
    "Hablemos": "Let's talk",
    "Inicio": "Home",
    "Tu operación en un sistema. Tu marca en un sitio.": "Your operation in a system. Your brand on a website.",
    "Ver portafolio": "View portfolio",
    "04 casos · 2025—2026": "04 case studies · 2025—2026",
    "Desarrollo de herramienta interna para la la facilitación de la creación de experiencia AR interactivas.": "Internal tool development to streamline the creation of interactive AR experiences.",
    "Desarrollo de software": "Software development",
    "Ver el caso": "View case study",
    "Sitio bilingüe para el director Santiago Diaz-Vence: su obra en cine, publicidad y videoclip, con video integrado y un carrusel de fotogramas.": "Bilingual website for director Santiago Diaz-Vence: his work in film, advertising and music videos, with integrated video and a still-frame carousel.",
    "Sitio web": "Website",
    "Sitio bilingüe para el director Santiago Fierro: reels, trabajos destacados y contacto, con el video como protagonista.": "Bilingual website for director Santiago Fierro: reels, featured work and contact, with video as the star.",
    "Sitio de una agencia creativa colombiana: producción audiovisual, tótems interactivos y experiencias VR y AR, contadas en una sola página.": "Website for a Colombian creative agency: audiovisual production, interactive totems and VR/AR experiences, all told on a single page.",
    "Trabajo reciente.": "Recent work.",
    "Desarrollo de software · 2026": "Software development · 2026",
    "Sitio web · 2026": "Website · 2026",
    "Sitio web · 2025": "Website · 2025",
    "Desarrollo de software · 2026 · Juan Wilches": "Software development · 2026 · Juan Wilches",
    "Mi trabajo hecho en Naddie Realidades fue netamente interno, en breves palabras fue una herramienta propietaria para la creación de experiencias interactivas de realidad aumentada. Esta misma facilitaba el flujo para la implementación de los proyectos y su posterior despliegue. Se sugirio funcionalidades, se implemento correcciones, se mejoró la base inicial del proyecto y tambien se creo un modulo de animación 2D y 3D para tener experiencias mucho mas interactivas visualmente. Con esta herramienta se hicieron varias experiencias y en base a estas creaciones se tomaba un feedback para mejorarla y mitigar los errores que se iban encontrando en su uso real. Trabajando en este editor se hizo uso de inteligencia artificial aplicando conceptos como SDD, TDD y ODD. De este modo lo desarrollado fue hecho de manera agíl y con resultados semanales.": "My work at Naddie Realidades was entirely internal; in short, it was a proprietary tool for creating interactive augmented reality experiences. It streamlined the workflow for implementing projects and deploying them afterward. I suggested features, implemented fixes, improved the project's initial codebase and also created a 2D and 3D animation module to make the experiences much more visually interactive. Several experiences were built with this tool, and the feedback from those creations was used to improve it and mitigate the errors found in real-world use. While working on this editor, I used artificial intelligence, applying concepts such as SDD, TDD and ODD. This made development agile, with weekly results.",
    "Rol": "Role",
    "Desarrollador de software": "Software developer",
    "Stack": "Stack",
    "Resultados": "Results",
    "Mejora de un sistema canvas para desarrollar UI en las experiencias AR.": "Improved a canvas system for building UI in AR experiences.",
    "Desarrollo completo de un modulo de animación 2D y 3D en el editor según los parametros del elemento.": "Built a complete 2D and 3D animation module in the editor based on each element's parameters.",
    "Implementación de clips para recortar animaciones 3D e integrarlos en una funcionalidad de eventos de botones que disparaban el clip asignado.": "Implemented clips to trim 3D animations and integrate them into a button-event feature that triggered the assigned clip.",
    "Sitio web · 2026 · Santiago Díaz-Vence": "Website · 2026 · Santiago Díaz-Vence",
    "Santiago Diaz-Vence dirige ficción, documental, publicidad y videoclips, y en 2026 ganó el premio FRAPA al mejor guion por La Rural. Su obra no cabía en una página de servicios: necesitaba un portfolio que se leyera como un reel. El sitio se organiza por formato —Ficción, Documental y Tv Shows; Comerciales; Videoclips— con una barra lateral de iconos que no se mueve mientras el contenido se desplaza, y una portada que abre con un carrusel de fotogramas. Cada formato tiene su página con player de video integrado, y el sitio completo existe en español e inglés. Es un sitio estático: el carrusel monta solo los fotogramas visibles, así la portada abre rápido en el celular sin recortar el material.": "Santiago Diaz-Vence directs fiction, documentary, advertising and music videos, and in 2026 won the FRAPA award for Best Screenplay for La Rural. His work didn't fit on a services page: it needed a portfolio that read like a reel. The site is organized by format — Fiction, Documentary and TV Shows; Commercials; Music Videos — with a sidebar of icons that stays put while content scrolls, and a cover that opens with a still-frame carousel. Each format has its own page with an embedded video player, and the entire site exists in Spanish and English. It's a static site: the carousel only mounts visible frames, so the cover opens fast on mobile without cutting off the work.",
    "19 KB": "19 KB",
    "la portada completa, antes de las imágenes": "the full cover, before images",
    "22 de 94": "22 of 94",
    "fotogramas en el documento; el resto entra al rotar": "frames in the document; the rest load as you rotate",
    "10": "10",
    "páginas, cinco en español y cinco en inglés": "pages, five in Spanish and five in English",
    "Diseñador y desarrollor web": "Web designer and developer",
    "Sitio en vivo ↗": "Live site ↗",
    "Un hero que muestra 94 fotogramas sin cargarlos todos: el carrusel monta una ventana de once imágenes y avanza cada segundos.": "A hero that shows 94 frames without loading them all: the carousel mounts a window of eleven images and advances every few seconds.",
    "Tres recorridos por formato (del documental a la publicidad) con player integrado en cada página.": "Three journeys by format (from documentary to advertising), each with an embedded player.",
    "El mismo portfolio en español e inglés, con el idioma a un click en la barra lateral.": "The same portfolio in Spanish and English, with language one click away on the sidebar.",
    "Sitio estático: el HTML se sirve armado, sin base de datos ni espera por request.": "Static site: prebuilt HTML is served, with no database and no request wait.",
    "La marca del director manda: tema oscuro, fotogramas a sangre y tipografía que no compite con la imagen.": "The director's brand leads: dark theme, full-bleed frames and typography that doesn't compete with the image.",
    "Sitio web · 2026 · Santiago Fierro": "Website · 2026 · Santiago Fierro",
    "Este proyecto en principio fue un rediseño en wordpress, sin embargo, por cuestiones de optimización, y menor dependencia de plugins terceros, se oriento al cliente, y se tomo la desisión de migrar el proyecto al framework web Astro. Aparte se configuro una intraestructura propietaria para Santiago y así el no dependiera de una agencia o persona para administrar su propio sitio web. La portada es un fotograma a sangre sobre el que flota una barra mínima: reels, quién es y trabajos destacados. El sitio completo existe en inglés y en español, y el material se ordena por reel antes que por fecha, porque el orden en que se ve un director es parte de cómo se lo presenta. Está construido con Astro: siete peticiones y 103 KB para la primera pantalla, con el video cargando después, no antes.": "This project started as a WordPress redesign. However, for performance reasons and to reduce dependence on third-party plugins, I guided the client toward migrating the project to the Astro web framework. A proprietary infrastructure was also set up for Santiago so he wouldn't depend on an agency or an individual to manage his own website. The cover is a full-bleed frame with a minimal floating bar: reels, about and featured work. The entire site exists in English and Spanish, and work is organized by reel rather than by date, because the order in which a director's work is seen is part of how it's presented. It's built with Astro: seven requests and 103 KB for the first screen, with video loading afterward, not before.",
    "103 KB": "103 KB",
    "primera pantalla, antes del video": "first screen, before video",
    "2,9 s": "2.9 s",
    "LCP medido en escritorio, sin throttling": "LCP measured on desktop, without throttling",
    "7": "7",
    "peticiones hasta la primera pantalla": "requests to first screen",
    "Diseñador y desarrollor": "Designer and developer",
    "Bilingüe de verdad: la misma página en inglés y español, con el idioma a un click en la barra superior.": "Truly bilingual: the same page in English and Spanish, with language one click away in the top bar.",
    "El video manda: la portada es un fotograma a sangre y los reels se abren sin salir del sitio.": "Video leads: the cover is a full-bleed frame and reels open without leaving the site.",
    "Liviano para un sitio lleno de imagen: 7 peticiones y 103 KB en la primera pantalla.": "Lightweight for an image-heavy site: 7 requests and 103 KB on the first screen.",
    "El material se ordena por reel y por trabajo destacado, no por fecha: el director decide qué se ve primero.": "Work is organized by reel and featured piece, not by date: the director decides what is seen first.",
    "Sitio web · 2025 · Taines Digital": "Website · 2025 · Taines Digital",
    "Taines Digital produce experiencias: tótems interactivos, filtros personalizados, realidad virtual y mixta, producción audiovisual y soluciones 3D, más un eje de arquitectura virtual, recorridos 360 y renders. El sitio ordena ese catálogo en dos recorridos —Marcas y Empresas, y Experiencia Arquitectónica— y deja que cada servicio se explique con su propia imagen. La identidad es negro y naranja a propósito: el contenido es color, la interfaz no compite. El cierre es contacto directo con los dos socios, con teléfono y correo a un click, porque el negocio se cierra hablando.": "Taines Digital produces experiences: interactive totems, custom filters, virtual and mixed reality, audiovisual production and 3D solutions, plus a virtual architecture arm, 360 tours and renders. The site organizes that catalogue into two paths — Brands & Companies, and Architectural Experience — and lets each service explain itself with its own image. The identity is deliberately black and orange: the content is color, and the interface doesn't compete. The closing section is direct contact with both partners, with phone and email one click away, because this business closes by talking.",
    "870 KB": "870 KB",
    "primera carga, con video y 3D": "first load, with video and 3D",
    "6": "6",
    "servicios listados en Marcas y Empresas": "services listed in Brands & Companies",
    "Diseño y desarrollo": "Design and development",
    "Cuatro líneas de servicio —tótems, VR, realidad mixta y 3D— más el eje arquitectónico, en una sola página.": "Four service lines — totems, VR, mixed reality and 3D — plus the architecture arm, on a single page.",
    "Cada servicio se explica con su propia imagen: el sitio vende experiencias mostrando experiencias.": "Each service explains itself with its own image: the site sells experiences by showing experiences.",
    "Contacto directo con los dos socios, con teléfono y correo a un click.": "Direct contact with both partners, with phone and email one click away.",
    "Trabajo con negocios que ya no dan abasto con planillas y mensajes.": "I work with businesses that can no longer keep up with spreadsheets and messages.",
    "Construyo el sistema que lo ordena, y el sitio que lo cuenta.": "I build the system that brings order, and the website that tells its story.",
    "Soy ingeniero de Software, y me estoy especializando en seguridad informatica. Del lado de la ingeniería pienso el modelo de datos, los procesos y lo que se rompe cuando el negocio crece o alguien se va. Del lado de la seguridad pienso en quien abre el sistema: Monitoreando sistemas en tiempo real, detectando intrusiones y respondiendo a incidentes para proteger y Gestionar riesgos para resguardar la confidencialidad, integridad y disponibilidad de los datos.": "I'm a Software Engineer, and I'm specializing in cybersecurity. On the engineering side, I think through the data model, the processes and what breaks when the business grows or someone leaves. On the security side, I think about who can get into the system: monitoring systems in real time, detecting intrusions and responding to incidents to protect and manage risks, safeguarding the confidentiality, integrity and availability of data.",
    "Uso IA para el trabajo mecánico, no para decidir: me ayuda a ordenar requisitos, comparar arquitecturas y escribir código, pero lo que se construye lo sigo eligiendo yo. Y cuando el software comercial no encaja con cómo trabaja un negocio, construyo la pieza que falta.": "I use AI for mechanical work, not for making decisions: it helps me organize requirements, compare architectures and write code, but I still choose what gets built. And when off-the-shelf software doesn't fit how a business works, I build the missing piece.",
    "Desarrollador y hacker etico": "Developer and ethical hacker",
    "Cuéntame qué te cuesta más esfuerzo del que debería.": "Tell me what's taking more effort than it should.",
    "Cuéntame cómo funciona hoy tu operación y qué parte te está costando más. Con eso puedo decirte si hay un sistema detrás, cuánto se parece a lo que ya tienes y por dónde empezar sin romper nada.": "Tell me how your operation works today and which part is costing you the most. With that, I can tell you whether there's a system behind it, how close it is to what you already have, and where to start without breaking anything.",
    "Remoto · Dominican Republic": "Remote · Dominican Republic",
    "Nombre": "Name",
    "Email": "Email",
    "Proyecto": "Project",
    "No completar": "Don't fill this in",
    "Enviar mensaje": "Send message",
    "o escríbeme directo por correo": "or email me directly",
    "Tu mensaje llega a mi correo a través de Web3Forms. No queda guardado en ninguna base de datos.": "Your message reaches my inbox through Web3Forms. It isn't stored in any database.",
    "Diapositiva 1 de 4: Inicio": "Slide 1 of 4: Home",
    "Yaicom — volver al inicio": "Yaicom — back to top",
    "Navegación principal": "Main navigation",
    "Abrir menú": "Open menu",
    "Cerrar menú": "Close menu",
    "Secciones": "Sections",
    "Vista del sitio Naddie Realidades": "Naddie Realidades site preview",
    "Vista del sitio Diaz-Vence Website": "Diaz-Vence Website site preview",
    "Vista del sitio Film By Fierro": "Film By Fierro site preview",
    "Vista del sitio Taines Digital": "Taines Digital site preview",
    "Sitio en vivo: Diaz-Vence Website": "Live site: Diaz-Vence Website",
    "Sitio en vivo: Film By Fierro": "Live site: Film By Fierro",
    "Sitio en vivo: Taines Digital": "Live site: Taines Digital",
    "Detalle del proyecto": "Project details",
    "Cerrar detalle del proyecto": "Close project details",
    "Retrato de Reymi Ismael": "Portrait of Reymi Ismael",
    "Llamar al +1 809 983 9927": "Call +1 809 983 9927",
    "Escribir por WhatsApp al +1 809 983 9927": "Message +1 809 983 9927 on WhatsApp",
    "Cómo te llamás": "Your name",
    "Qué se hace a mano hoy, quién lo hace y qué pasa cuando esa persona no está.": "What's done by hand today, who does it, and what happens when that person isn't around.",
    "Redes del estudio": "Studio social links",
    "Copiar Reymisalcedo60@gmail.com": "Copy Reymisalcedo60@gmail.com",
    "Redes sociales": "Social links",
    "Desplegar el pie de página": "Expand footer",
    "Diapositiva anterior": "Previous slide",
    "Diapositiva siguiente": "Next slide",
    "Ir a Inicio": "Go to Home",
    "Ir a Portafolio": "Go to Portfolio",
    "Ir a Quién soy": "Go to About me",
    "Ir a Contacto": "Go to Contact",
    "Copiado": "Copied",
    "Enviando…": "Sending…",
    "Escribe tu nombre (mínimo 2 caracteres).": "Enter your name (at least 2 characters).",
    "Escribe un correo válido.": "Enter a valid email address.",
    "Cuéntame un poco más (mínimo 10 caracteres).": "Tell me a bit more (at least 10 characters).",
    "El mensaje no puede superar los 600 caracteres.": "The message can't exceed 600 characters.",
    "Revisa los campos marcados antes de enviar.": "Check the highlighted fields before sending.",
    "No se pudo enviar. Inténtalo de nuevo.": "Couldn't send. Please try again.",
    "Yaicom — diseño y desarrollo de software a medida": "Yaicom — custom software design and development"
  };

  var lang = root.dataset.lang === 'en' ? 'en' : 'es';
  var THEME_LABELS = {
    es: { toLight: 'Cambiar a tema claro', toDark: 'Cambiar a tema oscuro' },
    en: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' }
  };
  var LANG_LABELS = {
    toEn: { label: 'Cambiar idioma a inglés', title: 'Switch to English' },
    toEs: { label: 'Switch language to Spanish', title: 'Cambiar a español' }
  };

  function say(es) {
    return lang === 'en' && Object.prototype.hasOwnProperty.call(DICT, es) ? DICT[es] : es;
  }

  /* ---------- Traducción de nodos y atributos ---------- */
  var textOriginals = new WeakMap();
  var attrOriginals = new WeakMap();
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP_ELEMENTS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };

  function translate(raw) {
    if (raw == null || !raw) return raw;
    var lead = raw.match(/^\s*/)[0];
    var trail = raw.match(/\s*$/)[0];
    var end = raw.length - trail.length;
    if (end <= lead.length) return raw;
    var core = raw.slice(lead.length, end);
    var key = core.replace(/\s+/g, ' ');
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return lead + DICT[key] + trail;
    var m = key.match(/^Diapositiva (\d+) de (\d+): (.+)$/);
    if (m && lang === 'en') {
      return lead + 'Slide ' + m[1] + ' of ' + m[2] + ': ' + (DICT[m[3]] || m[3]) + trail;
    }
    return raw;
  }

  function processText(node) {
    var cur = node.nodeValue;
    if (cur == null) return;
    var orig = textOriginals.get(node);
    if (lang === 'en') {
      if (orig !== undefined && cur === translate(orig)) return;
      textOriginals.set(node, cur);
      var out = translate(cur);
      if (out !== cur) node.nodeValue = out;
    } else {
      if (orig === undefined) { textOriginals.set(node, cur); return; }
      if (cur === orig) return;
      if (cur === translate(orig)) node.nodeValue = orig;
      else textOriginals.set(node, cur);
    }
  }

  function processAttr(el, name) {
    var cur = el.getAttribute(name);
    if (cur == null) return;
    var map = attrOriginals.get(el);
    if (!map) { map = new Map(); attrOriginals.set(el, map); }
    var orig = map.get(name);
    if (lang === 'en') {
      if (orig !== undefined && cur === translate(orig)) return;
      map.set(name, cur);
      var out = translate(cur);
      if (out !== cur) el.setAttribute(name, out);
    } else {
      if (orig === undefined) { map.set(name, cur); return; }
      if (cur === orig) return;
      if (cur === translate(orig)) el.setAttribute(name, orig);
      else map.set(name, cur);
    }
  }

  function walk(node) {
    if (node.nodeType === 3) {
      var parent = node.parentNode;
      if (!parent || !SKIP_ELEMENTS[parent.nodeName]) processText(node);
      return;
    }
    if (node.nodeType !== 1) return;
    if (SKIP_ELEMENTS[node.nodeName]) return;
    for (var i = 0; i < ATTRS.length; i++) {
      if (node.hasAttribute(ATTRS[i])) processAttr(node, ATTRS[i]);
    }
    if (node.nodeName === 'TEXTAREA') return; /* su contenido es el valor, no texto visible */
    for (var child = node.firstChild; child; child = child.nextSibling) walk(child);
  }

  /* Metadatos que no viven en el body */
  var TITLE_ES = 'Yaicom · Software a medida: sistemas internos y sitios web';
  var DESC_ES = 'Ordeno procesos manuales con software propio y construyo sitios alineados a la marca. Diseño, código y producción, de la mano de quien hace el trabajo.';
  function setMeta(selector, value) {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) nodes[i].setAttribute('content', value);
  }
  function applyMeta() {
    document.title = lang === 'en' ? DICT[TITLE_ES] : TITLE_ES;
    setMeta('meta[name="description"]', lang === 'en' ? DICT[DESC_ES] : DESC_ES);
    setMeta('meta[property="og:title"], meta[name="twitter:title"]', lang === 'en' ? DICT[TITLE_ES] : TITLE_ES);
    setMeta('meta[property="og:description"], meta[name="twitter:description"]', lang === 'en' ? DICT[DESC_ES] : DESC_ES);
    setMeta('meta[property="og:image:alt"], meta[name="twitter:image:alt"]', lang === 'en' ? DICT['Yaicom — diseño y desarrollo de software a medida'] : 'Yaicom — diseño y desarrollo de software a medida');
    setMeta('meta[property="og:locale"]', lang === 'en' ? 'en_US' : 'es_CO');
  }

  /* Observa cambios dinámicos (estado del deck, "Copiado", aria-labels, etc.) */
  function startObserver() {
    if (typeof MutationObserver !== 'function') return;
    var observer = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'characterData') processText(r.target);
        else if (r.type === 'attributes') processAttr(r.target, r.attributeName);
        else if (r.type === 'childList') {
          for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
        }
      }
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  }

  /* ---------- Controles de cabecera ---------- */
  var langToggle = document.getElementById('lang-toggle');
  var themeToggle = document.getElementById('theme-toggle');

  function syncThemeButton() {
    if (!themeToggle) return;
    var isLight = root.dataset.theme === 'light';
    var label = isLight ? THEME_LABELS[lang].toDark : THEME_LABELS[lang].toLight;
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
    themeToggle.setAttribute('aria-pressed', isLight ? 'true' : 'false');
  }
  function syncLangButton() {
    if (!langToggle) return;
    var target = lang === 'es' ? LANG_LABELS.toEn : LANG_LABELS.toEs;
    langToggle.textContent = lang === 'es' ? 'EN' : 'ES';
    langToggle.setAttribute('aria-label', target.label);
    langToggle.setAttribute('title', target.title);
  }

  function applyTheme(next, persist) {
    var theme = next === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    var color = theme === 'light' ? '#eef3ea' : '#071009';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', color);
    var scheme = document.querySelector('meta[name="color-scheme"]');
    if (scheme) scheme.setAttribute('content', theme === 'light' ? 'light' : 'dark');
    syncThemeButton();
    if (persist) { try { localStorage.setItem(STORAGE_THEME, theme); } catch (e) {} }
    document.dispatchEvent(new CustomEvent('yaicom:themechange', { detail: { theme: theme } }));
  }

  function applyLanguage(next, persist) {
    lang = next === 'en' ? 'en' : 'es';
    root.lang = lang === 'en' ? 'en' : 'es';
    root.dataset.lang = lang;
    walk(document.body);
    applyMeta();
    syncLangButton();
    syncThemeButton();
    if (persist) { try { localStorage.setItem(STORAGE_LANG, lang); } catch (e) {} }
    document.dispatchEvent(new CustomEvent('yaicom:langchange', { detail: { lang: lang } }));
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(lang === 'es' ? 'en' : 'es', true);
    });
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true);
    });
  }

  /* ---------- Formulario: contador, validación en vivo y estado de envío ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.noValidate = true;
    var statusEl = document.getElementById('contact-status');
    var countEl = document.getElementById('cf-count');
    var submitBtn = form.querySelector('button[type="submit"]');
    var submitLabel = form.querySelector('[data-submit-label]');
    var MAX = 600;
    var NAME_MAX = 80;
    var fields = [
      {
        key: 'name', el: document.getElementById('cf-name'), errorEl: document.getElementById('cf-name-error'),
        test: function (v) { v = v.trim(); return v.length >= 2 && v.length <= NAME_MAX ? '' : 'Escribe tu nombre (mínimo 2 caracteres).'; }
      },
      {
        key: 'email', el: document.getElementById('cf-email'), errorEl: document.getElementById('cf-email-error'),
        test: function (v) { v = v.trim(); return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Escribe un correo válido.'; }
      },
      {
        key: 'message', el: document.getElementById('cf-message'), errorEl: document.getElementById('cf-message-error'),
        test: function (v) {
          var t = v.trim();
          if (t.length < 10) return 'Cuéntame un poco más (mínimo 10 caracteres).';
          if (v.length > MAX) return 'El mensaje no puede superar los 600 caracteres.';
          return '';
        }
      }
    ];
    fields.forEach(function (f) { f.touched = false; });

    function fieldByEl(el) {
      for (var i = 0; i < fields.length; i++) if (fields[i].el === el) return fields[i];
      return null;
    }

    function updateCounter() {
      if (!countEl) return;
      var f = fieldByEl(document.getElementById('cf-message'));
      if (!f || !f.el) return;
      var len = f.el.value.length;
      countEl.textContent = len + ' / ' + MAX;
      countEl.classList.toggle('is-near-limit', len >= MAX * 0.9);
      countEl.setAttribute('aria-label', (lang === 'en' ? len + ' of ' + MAX + ' characters used' : len + ' de ' + MAX + ' caracteres usados'));
    }

    function validateField(f, renderOnly) {
      if (!f || !f.el) return true;
      var key = f.test(f.el.value);
      var valid = key === '';
      if (renderOnly !== true) f.touched = true;
      if (f.errorEl) {
        if (valid) {
          f.errorEl.hidden = true;
          f.errorEl.textContent = '';
        } else {
          f.errorEl.textContent = say(key);
          f.errorEl.hidden = false;
        }
      }
      f.el.classList.toggle('is-invalid', !valid);
      f.el.classList.toggle('is-valid', valid && f.el.value.trim().length > 0);
      if (valid) f.el.removeAttribute('aria-invalid');
      else f.el.setAttribute('aria-invalid', 'true');
      if (f.errorEl) {
        var ids = [];
        if (!valid) ids.push(f.errorEl.id);
        if (f.key === 'message' && countEl && countEl.id) ids.push(countEl.id);
        if (ids.length) f.el.setAttribute('aria-describedby', ids.join(' '));
        else f.el.removeAttribute('aria-describedby');
      }
      return valid;
    }

    function allValid() {
      return fields.every(function (f) { return f.test(f.el.value) === ''; });
    }

    function setStatus(key) {
      if (!statusEl) return;
      if (!key) { statusEl.textContent = ''; delete statusEl.dataset.key; statusEl.removeAttribute('data-state'); return; }
      statusEl.dataset.key = key;
      statusEl.dataset.state = 'error';
      statusEl.textContent = say(key);
    }

    function setSending(sending) {
      form.classList.toggle('is-sending', sending);
      if (sending) form.setAttribute('aria-busy', 'true');
      else form.removeAttribute('aria-busy');
      if (submitBtn) submitBtn.setAttribute('aria-disabled', sending ? 'true' : 'false');
      if (submitLabel) submitLabel.textContent = say(sending ? 'Enviando…' : 'Enviar mensaje');
    }

    fields.forEach(function (f) {
      if (!f.el) return;
      f.el.addEventListener('blur', function () {
        if (f.el.value.length > 0 || f.touched) validateField(f);
      });
      f.el.addEventListener('input', function () {
        if (f.key === 'message') updateCounter();
        if (f.touched) validateField(f);
        if (statusEl && statusEl.dataset.state === 'error' && allValid()) setStatus('');
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (form.classList.contains('is-sending')) return;
      var firstInvalid = null;
      fields.forEach(function (f) {
        var ok = validateField(f);
        if (!ok && !firstInvalid) firstInvalid = f.el;
      });
      if (firstInvalid) {
        setStatus('Revisa los campos marcados antes de enviar.');
        firstInvalid.focus();
        return;
      }
      setStatus('');
      setSending(true);
      /* Pequeña pausa para que se vea la animación; luego se envía de forma nativa a Web3Forms. */
      window.setTimeout(function () {
        try {
          HTMLFormElement.prototype.submit.call(form);
        } catch (e) {
          setSending(false);
          setStatus('No se pudo enviar. Inténtalo de nuevo.');
        }
      }, 380);
      window.setTimeout(function () {
        if (form.classList.contains('is-sending')) {
          setSending(false);
          setStatus('No se pudo enviar. Inténtalo de nuevo.');
        }
      }, 15000);
    });

    /* Si el navegador restaura la página desde bfcache, el botón no debe quedarse "Enviando…". */
    window.addEventListener('pageshow', function (event) {
      if (event.persisted) { setSending(false); updateCounter(); }
    });

    document.addEventListener('yaicom:langchange', function () {
      fields.forEach(function (f) { if (f.touched) validateField(f, true); });
      if (statusEl && statusEl.dataset.key) {
        statusEl.textContent = say(statusEl.dataset.key);
      }
      updateCounter();
      if (!form.classList.contains('is-sending')) setSending(false);
    });

    updateCounter();
  } else {
    /* placeholder para mantener el bloque del formulario aislado */
  }

  /* ---------- Arranque ---------- */
  try {
    walk(document.body);
    applyMeta();
  } catch (e) { /* si algo falla, el sitio sigue en español */ }
  startObserver();
  syncLangButton();
  if (themeToggle) {
    if (root.dataset.theme !== 'light' && root.dataset.theme !== 'dark') {
      var saved = null;
      try { saved = localStorage.getItem(STORAGE_THEME); } catch (e) {}
      root.dataset.theme = saved === 'light' ? 'light' : 'dark';
    }
    applyTheme(root.dataset.theme, false);
  }

  /* Sincroniza entre pestañas abiertas */
  window.addEventListener('storage', function (event) {
    if (event.key === STORAGE_THEME && (event.newValue === 'light' || event.newValue === 'dark')) applyTheme(event.newValue, false);
    if (event.key === STORAGE_LANG && (event.newValue === 'en' || event.newValue === 'es')) applyLanguage(event.newValue, false);
  });

  /* API mínima por si se necesita desde consola o desde otro script */
  window.Yaicom = {
    t: say,
    setLanguage: function (l) { applyLanguage(l, true); },
    setTheme: function (t) { applyTheme(t, true); },
    get language() { return lang; },
    get theme() { return root.dataset.theme; }
  };
})();
