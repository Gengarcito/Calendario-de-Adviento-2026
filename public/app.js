/* ============================================================
   DICIEMBRE CONTIGO — lógica
   ============================================================ */

(function () {
  "use strict";

  const DATA = window.DICIEMBRE_CONTIGO;
  if (!DATA) {
    console.error("Falta contenido.js");
    return;
  }

  const CFG = DATA.configuracion || {};
  const DIAS = DATA.dias || [];
  const ANIO = 2026;

  const LS_PROGRESO = "diciembre_contigo_progreso_2026_v2";
  const LS_MUSICA = "diciembre_contigo_musica_v1";

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s == null ? "" : s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  /* ---------------------------------------------------------
     1. Fecha de Perú y desbloqueo
     --------------------------------------------------------- */
  function fechaPeru() {
    const fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Lima",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    const partes = fmt.format(new Date()).split("-").map(Number);
    return { anio: partes[0], mes: partes[1], dia: partes[2] };
  }

  // FECHA DIA ABRIR REGALOS DESBLOQUEAR
  function diasDesbloqueados() {
    if (CFG.modoDemo) return 24;
    const f = fechaPeru();
    if (f.anio < ANIO || (f.anio === ANIO && f.mes < 12)) return 0;
    if (f.anio > ANIO || f.mes > 12) return 24;
    return Math.max(0, Math.min(24, f.dia));
  }

  function diaActual() {
    if (CFG.modoDemo) return 24;
    const f = fechaPeru();
    return f.anio === ANIO && f.mes === 12 ? f.dia : null;
  }

  // FECHA DIA ABRIR REGALOS DESBLOQUEAR

  // FECHA DIA ABRIR REGALOS DESBLOQUEAR

  /* ---------------------------------------------------------
     2. Progreso guardado
     --------------------------------------------------------- */
  let descubiertas = new Set();
  try {
    const guardado = JSON.parse(localStorage.getItem(LS_PROGRESO) || "[]");
    if (Array.isArray(guardado))
      descubiertas = new Set(
        guardado.filter((n) => n >= 1 && n <= 24 && n <= diasDesbloqueados()),
      );
  } catch (e) {
    descubiertas = new Set();
  }

  function guardarProgreso() {
    const max = diasDesbloqueados();
    descubiertas = new Set([...descubiertas].filter((n) => n <= max));
    try {
      localStorage.setItem(
        LS_PROGRESO,
        JSON.stringify([...descubiertas].sort((a, b) => a - b)),
      );
    } catch (e) {}
  }

  function marcarDescubierta(n) {
    if (!descubiertas.has(n)) {
      descubiertas.add(n);
      guardarProgreso();
      actualizarProgreso();
    }
  }

  /* ---------------------------------------------------------
     3. Ambiente: nieve, estrellas, bombillas
     --------------------------------------------------------- */
  function crearAmbiente() {
    const nieve = $("nieve");
    for (let i = 0; i < 55; i++) {
      const c = document.createElement("span");
      const tam = 2 + Math.random() * 4;
      c.className = "copo";
      c.style.width = tam + "px";
      c.style.height = tam + "px";
      c.style.left = Math.random() * 100 + "%";
      c.style.animationDuration = 13 + Math.random() * 16 + "s";
      c.style.animationDelay = -Math.random() * 25 + "s";
      c.style.setProperty("--der", -70 + Math.random() * 140 + "px");
      c.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      nieve.appendChild(c);
    }

    const estrellas = $("estrellas");
    for (let i = 0; i < 46; i++) {
      const e = document.createElement("span");
      e.className = "estrella";
      e.style.left = Math.random() * 100 + "%";
      e.style.top = Math.random() * 100 + "%";
      e.style.animationDelay = Math.random() * 3 + "s";
      e.style.animationDuration = 2.5 + Math.random() * 3 + "s";
      estrellas.appendChild(e);
    }

    const bombillas = $("bombillas");
    for (let i = 0; i < 17; i++) {
      const t = 0.03 + (0.94 * i) / 16;
      const y = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 132 + t * t * 8;
      const b = document.createElement("span");
      b.className = "bombilla";
      b.style.left = t * 100 + "%";
      b.style.top = (y / 120) * 100 + "%";
      b.style.animationDelay = Math.random() * 2 + "s";
      bombillas.appendChild(b);
    }
  }

  function particulasEn(x, y, cantidad) {
    const capa = $("particulas");
    for (let i = 0; i < cantidad; i++) {
      const p = document.createElement("span");
      p.className = "particula";
      p.style.left = x + "px";
      p.style.top = y + "px";
      p.style.setProperty("--dx", -110 + Math.random() * 220 + "px");
      p.style.setProperty("--dy", -140 + Math.random() * 90 + "px");
      p.style.animationDelay = Math.random() * 0.25 + "s";
      capa.appendChild(p);
      setTimeout(() => p.remove(), 1500);
    }
  }

  /* Destellos en forma de estrella para la apertura de regalos */
  function explosionDestellos(x, y, cantidad) {
    const capa = $("particulas");
    for (let i = 0; i < cantidad; i++) {
      const d = document.createElement("span");
      d.className = "destello";
      const angulo = (Math.PI * 2 * i) / cantidad + Math.random() * 0.5;
      const distancia = 80 + Math.random() * 170;
      d.style.left = x + "px";
      d.style.top = y + "px";
      d.style.setProperty("--dx", Math.cos(angulo) * distancia + "px");
      d.style.setProperty("--dy", Math.sin(angulo) * distancia - 40 + "px");
      d.style.setProperty("--sc", (0.5 + Math.random() * 1.3).toFixed(2));
      d.style.setProperty("--rot", Math.round(Math.random() * 360) + "deg");
      d.style.animationDelay = Math.random() * 0.2 + "s";
      capa.appendChild(d);
      setTimeout(() => d.remove(), 1700);
    }
  }

  /* ---------------------------------------------------------
     4. Árbol de luces
     --------------------------------------------------------- */
  const COORD_LUCES = [
    [100, 30],
    [91, 48],
    [109, 48],
    [83, 66],
    [100, 66],
    [117, 66],
    [79, 76],
    [121, 76],
    [85, 92],
    [115, 92],
    [100, 102],
    [77, 108],
    [123, 108],
    [100, 118],
    [70, 121],
    [130, 121],
    [80, 144],
    [120, 144],
    [65, 160],
    [100, 160],
    [135, 160],
    [57, 173],
    [100, 176],
    [143, 173],
  ];
  let lucesArbol = [];

  function crearArbol() {
    const g = $("luces-arbol");
    g.innerHTML = "";
    lucesArbol = COORD_LUCES.map(([x, y], i) => {
      const c = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "circle",
      );
      c.setAttribute("cx", x);
      c.setAttribute("cy", y);
      c.setAttribute("r", "4");
      c.setAttribute("fill", "#FFD97A");
      c.setAttribute("class", "luz-arbol");
      c.dataset.i = i;
      g.appendChild(c);
      return c;
    });
  }

  function actualizarProgreso() {
    const total = descubiertas.size;
    const pct = Math.round((total / 24) * 100);

    $("progreso-texto").textContent = total + " de 24 sorpresas descubiertas";
    $("progreso-porcentaje").textContent = pct + " %";
    $("progreso-barra").style.width = pct + "%";
    $("leyenda-arbol").textContent =
      total === 24 ? "" : total + " luces encendidas";
    $("barra-nota").textContent =
      total === 24
        ? "Calendario completo. Gracias por recorrerlo conmigo. ✦"
        : "Cada sorpresa enciende una luz del árbol.";

    lucesArbol.forEach((luz, i) =>
      luz.classList.toggle("encendida", i < total),
    );
    document.querySelector(".arbol").classList.toggle("completo", total === 24);

    /* El botón de la carta final y el de reiniciar solo aparecen al completar los 24 */
    const completo = total === 24;
    $("btn-carta-final").classList.toggle("visible", completo);
    $("btn-carta-final").setAttribute(
      "aria-hidden",
      completo ? "false" : "true",
    );
    $("btn-reiniciar").classList.toggle("visible", completo);

    const max = diasDesbloqueados();
    const hoy = diaActual();
    let estado = "";
    if (CFG.modoDemo)
      estado = "Modo demostración · todas las puertas disponibles";
    else if (max === 0)
      estado = "El calendario comienza el 1 de diciembre de 2026";
    else if (hoy) estado = "Hoy puedes abrir la sorpresa " + hoy;
    else estado = "Ya puedes abrir las sorpresas hasta la " + max;
    $("estado-fecha").textContent = estado;
  }

  /* ---------------------------------------------------------
     5. Puertas
     --------------------------------------------------------- */
  const ICONOS_FORMA = {
    sobre: "✉",
    caja: "✧",
    ventana: "❆",
    paquete: "✦",
    adorno: "✶",
  };

  function pintarPuertas() {
    const max = diasDesbloqueados();
    const hoy = diaActual();
    const cont = $("puertas");
    cont.innerHTML = "";

    DIAS.forEach((d) => {
      const n = Number(d.dia);
      const bloqueada = n > max;
      const descubierta = descubiertas.has(n);
      const btn = document.createElement("button");
      btn.className =
        "puerta" +
        (bloqueada ? " bloqueada" : "") +
        (!bloqueada && !descubierta ? " disponible" : "") +
        (descubierta ? " descubierta" : "") +
        (hoy === n && !descubierta ? " hoy" : "");
      btn.disabled = bloqueada;
      btn.dataset.dia = n;
      btn.setAttribute(
        "aria-label",
        "Día " + n + (bloqueada ? ": bloqueada" : ": " + d.titulo),
      );
      btn.innerHTML =
        '<span class="forma forma-' +
        esc(d.forma || "caja") +
        '">' +
        '<span class="icono-forma">' +
        (ICONOS_FORMA[d.forma] || "✦") +
        "</span>" +
        '<span class="numero">' +
        n +
        "</span>" +
        '<span class="etiqueta">' +
        esc(d.titulo) +
        "</span>" +
        (hoy === n && !descubierta
          ? '<span class="brillo-hoy"></span><span class="hoy-marca">HOY · ÁBREME</span>'
          : "") +
        (bloqueada ? '<span class="candado">🔒</span>' : "") +
        "</span>";
      if (!bloqueada) btn.addEventListener("click", () => abrirPuerta(n, btn));
      cont.appendChild(btn);
    });
  }

  function abrirPuerta(n, btn) {
    if (n > diasDesbloqueados()) return;
    const r = btn.getBoundingClientRect();
    btn.classList.add("abriendo");
    particulasEn(r.left + r.width / 2, r.top + r.height / 2, 16);
    explosionDestellos(r.left + r.width / 2, r.top + r.height / 2, 10);
    marcarDescubierta(n);
    setTimeout(() => {
      mostrarSorpresa(n);
      pintarPuertas();
    }, 560);
  }

  /* ---------------------------------------------------------
     6. Render de sorpresas
     --------------------------------------------------------- */
  let audioSorpresa = [];
  let cuentaInterval = null;
  let escenaInterval = null;
  let escenaTimeout = null;
  let videoSorpresa = null;

  /* Medios sonando (canciones, audios, videos): mientras haya alguno,
     la música de fondo se pausa sola y se reanuda al terminar. */
  const medioSonando = new Set();
  let fondoPausadoPorMedio = false;
  let temporizadorFondo = null;

  function actualizarFondoPorMedios() {
    clearTimeout(temporizadorFondo);
    if (medioSonando.size > 0) {
      if (!musica.paused) {
        musica.pause();
        fondoPausadoPorMedio = true;
      }
    } else if (fondoPausadoPorMedio) {
      /* pequeña espera: evita que la música "parpadee" entre un video y el siguiente */
      temporizadorFondo = setTimeout(() => {
        fondoPausadoPorMedio = false;
        if (prefMusica.activo) musica.play().catch(() => {});
      }, 450);
    }
  }

  function registrarMedio(el) {
    el.addEventListener("play", () => {
      medioSonando.add(el);
      actualizarFondoPorMedios();
    });
    ["pause", "ended", "error"].forEach((ev) =>
      el.addEventListener(ev, () => {
        medioSonando.delete(el);
        actualizarFondoPorMedios();
      }),
    );
  }

  function listaVideos(x) {
    if (Array.isArray(x.videos) && x.videos.length) return x.videos;
    return x.archivo ? [x.archivo] : [];
  }

  /* Video fijo: sin controles, arranca solo y, si hay varios, van en cadena */
  function htmlVideo(x) {
    const lista = listaVideos(x);
    return (
      '<div class="video-marco" id="video-marco">' +
      '<video id="video-dia" class="video-fijo" playsinline preload="auto" ' +
      "disablepictureinpicture disableremoteplayback " +
      'controlslist="nodownload noplaybackrate nofullscreen" tabindex="-1"></video>' +
      '<button class="video-toca" id="video-toca" hidden>▶ Toca para ver el video</button>' +
      '<div class="video-pendiente" id="video-pendiente" hidden>[Video pendiente: ' +
      esc(lista[0] || "archivo no indicado") +
      "]</div>" +
      "</div>"
    );
  }




  function formatoTiempo(seg) {
    if (!isFinite(seg) || seg < 0) seg = 0;
    const m = Math.floor(seg / 60);
    const s = Math.floor(seg % 60);
    return m + ":" + String(s).padStart(2, "0");
  }





  //arriba pondre lo nueveo
  function reproductorCancion(c) {
    return (
      '<div class="cancion-bloque">' +
      '<div class="reproductor" data-audio="' +
      esc(c.archivo || "") +
      '">' +
      '<div class="disco-wrap">' +
      '<div class="disco-pos"><div class="disco"></div></div>' +
      '<div class="disco-portada">' +
      (c.portada ? imgTag(c.portada, "Portada", "disco-img") : "") +
      '<span class="disco-nota">♫</span></div>' +
      "</div>" +
      '<button class="btn-play" aria-label="Reproducir">▶</button>' +
      '<div class="info-pista"><b>' +
      esc(c.titulo || "[Nombre de la canción]") +
      "</b>" +
      "<span>" +
      esc(c.artista || "[Artista]") +
      "</span></div>" +
      '<input type="range" class="progreso-audio" min="0" max="100" value="0" aria-label="Progreso">' +
      '<div class="tiempo-audio"><span class="t-actual">0:00</span><span class="t-total">0:00</span></div>' +
      "</div>" +
      (c.porque ? '<p class="audio-nota">' + esc(c.porque) + "</p>" : "") +
      "</div>"
    );
  }

  function limpiarSorpresa() {
    audioSorpresa.forEach((a) => {
      try {
        a.pause();
      } catch (e) {}
    });
    audioSorpresa = [];
    if (videoSorpresa) {
      try {
        videoSorpresa.pause();
      } catch (e) {}
      videoSorpresa = null;
    }
    if (cuentaInterval) {
      clearInterval(cuentaInterval);
      cuentaInterval = null;
    }
    if (escenaInterval) {
      clearInterval(escenaInterval);
      escenaInterval = null;
    }
    if (escenaTimeout) {
      clearTimeout(escenaTimeout);
      escenaTimeout = null;
    }
    medioSonando.clear();
    actualizarFondoPorMedios();
  }

  function parrafos(arr, cls) {
    if (!Array.isArray(arr) || !arr.length) return "";
    return arr
      .map(
        (p, i) =>
          '<p class="' +
          (cls || "") +
          '" style="animation-delay:' +
          i * 0.18 +
          's">' +
          esc(p).replace(/\n/g, "<br>") +
          "</p>",
      )
      .join("");
  }

  function base(d, contenido, esFinal) {
    return (
      '<div class="tarjeta-sorpresa' +
      (d.tipo === "juego" ? " es-juego" : "") +
      '">' +
      '<div class="etiqueta-dia">Día ' +
      d.dia +
      " de 24</div>" +
      '<h3 class="titulo-sorpresa">' +
      esc(d.titulo) +
      "</h3>" +
      '<p class="subtitulo-sorpresa">' +
      esc(d.subtitulo || "") +
      "</p>" +
      '<div class="cuerpo-sorpresa">' +
      contenido +
      "</div>" +
      "</div>"
    );
  }

  function imgTag(src, nombre, cls) {
    return (
      '<img data-src="' +
      esc(src || "") +
      '" data-nombre="' +
      esc(nombre) +
      '" class="' +
      esc(cls || "") +
      '" alt="' +
      esc(nombre) +
      '">'
    );
  }

  function renderTipo(d) {
    const x = d.datos || {};

    switch (d.tipo) {
      case "carta":
        return base(
          d,
          '<div class="carta-hoja">' +
            parrafos(x.parrafos, "linea-escritura") +
            (x.firma ? '<div class="firma">' + esc(x.firma) + "</div>" : "") +
            "</div>" +
            (listaVideos(x).length
              ? '<div style="margin-top:28px">' + htmlVideo(x) + "</div>"
              : ""),
        );

      case "mensaje":
        return base(
          d,
          parrafos(x.parrafos) +
            (x.firma ? '<div class="firma">' + esc(x.firma) + "</div>" : ""),
        );

      case "foto":
        return base(
          d,
          '<div class="polaroid">' +
            imgTag(x.imagen, "Fotografía del día " + d.dia) +
            '<div class="pie-foto">' +
            esc(x.pie || "") +
            "</div>" +
            "</div>" +
            (x.dedicatoria
              ? '<p style="margin-top:34px">' + esc(x.dedicatoria) + "</p>"
              : ""),
        );

      case "cancion": {
        const lista =
          Array.isArray(x.canciones) && x.canciones.length ? x.canciones : [x];
        return base(d, lista.map(reproductorCancion).join(""));
      }

      case "audio":
        return base(
          d,
          parrafos(x.parrafos) +
            '<div class="reproductor" data-audio="' +
            esc(x.archivo || "") +
            '">' +
            '<button class="btn-play" aria-label="Reproducir">▶</button>' +
            '<div class="info-pista"><b>' +
            esc(x.titulo || "[Título del audio]") +
            "</b>" +
            "<span>Grabado para ti</span></div>" +
            '<input type="range" class="progreso-audio" min="0" max="100" value="0" aria-label="Progreso">' +
                  '<div class="tiempo-audio"><span class="t-actual">0:00</span><span class="t-total">0:00</span></div>' +
            "</div>",
        );

      case "anecdota":
      case "diversion":
        return base(
          d,
          (x.imagen
            ? '<div style="max-width:460px;margin:0 auto 22px">' +
              imgTag(x.imagen, "Imagen del día " + d.dia) +
              "</div>"
            : "") + parrafos(x.parrafos),
        );

      case "cualidades": {
        const items = (x.items || [])
          .map((i) => "<li>" + esc(i) + "</li>")
          .join("");
        return base(d, '<ul class="lista-elegante">' + items + "</ul>");
      }

      case "detalles": {
        const items = (x.items || [])
          .map(
            (i) =>
              '<li><span style="margin-right:10px">' +
              esc(i.icono || "✦") +
              "</span><b>" +
              esc(i.titulo || "") +
              "</b>" +
              (i.texto ? " — " + esc(i.texto) : "") +
              "</li>",
          )
          .join("");
        return base(d, '<ul class="lista-elegante">' + items + "</ul>");
      }

      case "tarjetas": {
        const items = (x.items || [])
          .map(
            (i) =>
              '<div class="tarjeta-detalle"><span class="simbolo">' +
              esc(i.simbolo || "✦") +
              "</span>" +
              "<strong>" +
              esc(i.titulo || "") +
              "</strong>" +
              (i.texto ? "<span>" + esc(i.texto) + "</span>" : "") +
              "</div>",
          )
          .join("");
        return base(d, '<div class="tarjetas-detalle">' + items + "</div>");
      }

      case "regalo":
        return base(
          d,
          '<div class="caja-regalo" id="caja-regalo" role="button" tabindex="0">' +
            '<div class="cuerpo"></div><div class="cinta"></div><div class="tapa"></div>' +
            "</div>" +
            '<div class="contenido-regalo" id="contenido-regalo">' +
            (x.imagen
              ? '<div class="regalo-imagen">' +
                imgTag(x.imagen, "Regalo", "regalo-img") +
                "</div>"
              : "") +
            parrafos(Array.isArray(x.texto) ? x.texto : [x.texto]) +
            "</div>",
        );

      case "poema": {
        const versos = (x.versos || [])
          .map(
            (v, i) =>
              '<span style="animation-delay:' +
              i * 0.22 +
              's">' +
              esc(v) +
              "</span>",
          )
          .join("");
        return base(
          d,
          '<div class="poema">' +
            versos +
            "</div>" +
            (x.firma ? '<div class="firma">' + esc(x.firma) + "</div>" : ""),
        );
      }

      case "galeria": {
        const fotos = x.imagenes || [];
        if (!fotos.length)
          return base(d, "[Agrega fotografías en contenido.js]");
        const puntos = fotos
          .map(
            (_, i) =>
              '<button class="punto' +
              (i === 0 ? " activo" : "") +
              '" data-i="' +
              i +
              '" aria-label="Foto ' +
              (i + 1) +
              '"></button>',
          )
          .join("");
        return base(
          d,
          '<div class="galeria" id="galeria">' +
            imgTag(fotos[0].imagen, fotos[0].pie || "Foto 1", "foto-actual") +
            '<div class="pie-galeria" id="pie-galeria">' +
            esc(fotos[0].pie || "") +
            "</div>" +
            '<div class="controles-galeria">' +
            '<button class="btn-nav" id="gal-anterior">‹</button>' +
            '<div class="puntos-galeria">' +
            puntos +
            "</div>" +
            '<button class="btn-nav" id="gal-siguiente">›</button>' +
            "</div>" +
            "</div>",
        );
      }

      case "planes":
        return base(
          d,
          parrafos(x.parrafos) +
            '<ul class="lista-elegante">' +
            (x.items || []).map((i) => "<li>" + esc(i) + "</li>").join("") +
            "</ul>",
        );

      case "secreto":
        return base(
          d,
          '<div class="sobre-misterioso" id="sobre-misterioso" role="button" tabindex="0">' +
            '<div class="sello">L</div>' +
            "</div>" +
            '<p class="pista-sobre" id="pista-sobre" style="font-family:var(--serif);font-style:italic;opacity:.7">Toca el sobre para abrirlo</p>' +
            '<div class="mensaje-secreto" id="mensaje-secreto" role="button" tabindex="-1" aria-label="Carta abierta, toca para cerrarla">' +
            parrafos(
              Array.isArray(x.parrafos)
                ? x.parrafos
                : [x.parrafos || x.texto || ""],
            ) +
            (x.firma ? '<div class="firma">' + esc(x.firma) + "</div>" : "") +
            "</div>",
        );

      case "pista":
        return base(
          d,
          '<div style="max-width:520px;margin:0 auto 22px">' +
            imgTag(x.imagen, "Pista visual") +
            "</div>" +
            parrafos(Array.isArray(x.texto) ? x.texto : [x.texto]),
        );

      case "cuenta":
        return base(
          d,
          parrafos(x.texto ? [x.texto] : []) +
            '<div class="cuenta" id="cuenta" data-objetivo="' +
            esc(x.fechaObjetivo || "2026-12-23T00:00:00-05:00") +
            '">' +
            ["días", "horas", "min", "seg"]
              .map(
                (u, i) =>
                  '<div class="bloque"><b id="c' +
                  i +
                  '">--</b><span>' +
                  u +
                  "</span></div>",
              )
              .join("") +
            "</div>",
        );

      case "invitacion":
        return (
          '<div class="invitacion">' +
          imgTag(x.imagen, "Restaurante Sheraton Lima", "invitacion-imagen") +
          '<div class="invitacion-tarjeta">' +
          '<div class="etiqueta-dia">Día 24 de 24 · La sorpresa final</div>' +
          "<h3>Una invitación<br>especial</h3>" +
          '<p class="para">Para mi niña</p>' +
          (x.dedicatoria ? "<p>" + esc(x.dedicatoria) + "</p>" : "") +
          '<div class="invitacion-datos">' +
          "<div><span>Fecha</span><b>" +
          esc(x.fecha || "[Fecha]") +
          "</b></div>" +
          "<div><span>Hora</span><b>" +
          esc(x.hora || "[Hora]") +
          "</b></div>" +
          "<div><span>Lugar</span><b>" +
          esc(x.lugar || "Sheraton Lima") +
          "</b></div>" +
          "</div>" +
          ((x.detalles || []).length
            ? '<ul class="lista-elegante" style="max-width:480px">' +
              x.detalles.map((i) => "<li>" + esc(i) + "</li>").join("") +
              "</ul>"
            : "") +
          (x.lugares && x.lugares.length
            ? '<div class="cita-plan"><p class="cita-titulo">Nuestra cita</p>' +
              x.lugares
                .map(
                  (l, i) =>
                    '<div class="cita-paso"><span class="cita-num">' +
                    (i + 1) +
                    "</span><div><b>" +
                    esc(l.nombre || "") +
                    "</b><small>" +
                    esc(l.hora || "") +
                    (l.nota ? " · " + esc(l.nota) : "") +
                    "</small></div></div>",
                )
                .join('<div class="cita-flecha" aria-hidden="true">↓</div>') +
              "</div>"
            : "") +
          (x.ninos
            ? '<div class="ninos"><p class="cita-titulo">' +
              esc(x.ninos.titulo || "Los niños") +
              "</p>" +
              '<div class="ninos-fila">' +
              (x.ninos.saludo
                ? /\.(mp4|webm)$/i.test(x.ninos.saludo)
                  ? '<video class="ninos-video" data-src="' +
                    esc(x.ninos.saludo) +
                    '" autoplay muted loop playsinline></video>'
                  : imgTag(x.ninos.saludo, "Los niños saludando", "ninos-foto")
                : "") +
              (x.ninos.juntos
                ? imgTag(x.ninos.juntos, "Los niños juntos", "ninos-foto")
                : "") +
              "</div>" +
              (x.ninos.texto ? "<p>" + esc(x.ninos.texto) + "</p>" : "") +
              "</div>"
            : "") +
          '<div class="invitacion-final">Me encantaría compartir esta noche contigo. ✦</div>' +
          '<div class="sello-cera">L</div>' +
          "</div>" +
          "</div>"
        );

      case "video":
        return base(
          d,
          (x.titulo
            ? '<p class="video-titulo">' + esc(x.titulo) + "</p>"
            : "") +
            htmlVideo(x) +
            parrafos(x.parrafos),
        );

      case "teamo": {
        const total = Number(x.cantidad) || 100;
        const frases = Array.isArray(x.frases) ? x.frases : [];
        /* Cada botón se edita en fuente/contenido-completo.js:
           frases[i] = "-Ingles-\nI love you"  (o { idioma, texto, audio }) */
        const fraseDe = (i) => {
          const f = frases[i];
          if (f && typeof f === "object")
            return (
              (f.idioma ? "-" + f.idioma + "-\n" : "") +
              (f.texto || "Te amo")
            );
          return f || "Te amo";
        };
        const audioDe = (num) => {
          const f = frases[num - 1];
          if (f && typeof f === "object" && f.audio) return f.audio;
          return (
            (x.carpeta || "assets/audio/teamo/") +
            "audioteamo" +
            num +
            (x.extension || ".mp3")
          );
        };
        /* Corazón de 100 casillas: 14 columnas x 11 filas.
           Cada lista indica qué columnas tienen casilla en esa fila. */
        const CORAZON = [
          [3, 4, 5, 10, 11, 12],
          [2, 3, 4, 5, 6, 9, 10, 11, 12, 13],
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
          [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
          [3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
          [4, 5, 6, 7, 8, 9, 10, 11],
          [5, 6, 7, 8, 9, 10],
          [6, 7, 8, 9],
          [7, 8],
        ];
        const CORAZON_POS = [];
        CORAZON.forEach((columnas, fila) =>
          columnas.forEach((col) => CORAZON_POS.push([fila + 1, col])),
        );

        const casillas = Array.from(
          { length: total },
          (_, i) => {
            const texto = fraseDe(i);
            const pos = CORAZON_POS[i];
            return (
              '<button class="teamo-btn" data-i="' +
              (i + 1) +
              '" style="' +
              (pos ? "grid-row:" + pos[0] + ";grid-column:" + pos[1] : "") +
              '" data-audio="' +
              esc(audioDe(i + 1)) +
              '" aria-label="' +
              esc(
                "Te amo número " + (i + 1) + ": " + texto.replace(/\n/g, " "),
              ) +
              '">' +
              '<span class="teamo-num">' +
              (i + 1) +
              "</span>" +
              '<span class="teamo-txt">' +
              esc(texto) +
              "</span></button>"
            );
          },
        ).join("");
        return base(
          d,
          parrafos(x.parrafos) +
            '<div class="teamo-contador" id="teamo-contador"></div>' +
            '<div class="teamo-panel" id="teamo-panel">' +
            casillas +
            "</div>",
        );
      }

      case "juego":
        return base(
          d,
          parrafos(x.parrafos) +
            '<div class="juego-marco"><iframe class="juego-iframe" src="' +
            esc(x.archivo || "") +
            '" title="' +
            esc(d.titulo) +
            '"></iframe></div>',
        );

      case "escena": {
        const nombres = x.nombres || {};
        const mensajes = Array.isArray(x.mensajes) ? x.mensajes : [];
        const iconos = ["🌷", "🦋", "🌳", "💌"];
        const botones = mensajes
          .map(
            (m, i) =>
              '<button class="escena-hotspot" data-i="' +
              i +
              '" title="' +
              esc(m.titulo || "Mensaje") +
              '">' +
              esc(m.icono || iconos[i % iconos.length]) +
              "</button>",
          )
          .join("");
        const mariposas = ["m1", "m2", "m3", "m4"]
          .map(
            (c) =>
              '<span class="mariposa ' +
              c +
              '"><i class="ala izq"></i><i class="ala der"></i>' +
              '<i class="cuerpo"></i></span>',
          )
          .join("");
        const tulipanes = Array.from({ length: 14 }, (_, i) =>
          '<span class="tulipan t' +
          (i % 5) +
          '" style="left:' +
          (4 + i * 6.6).toFixed(1) +
          '%;animation-delay:' +
          (i * 0.23).toFixed(2) +
          's"><i class="tallo"></i><i class="hoja"></i>' +
          '<i class="flor"></i></span>',
        ).join("");
        return base(
          d,
          '<div class="escena-jardin" id="escena-jardin">' +
            '<div class="cielo"></div><div class="sol"></div>' +
            '<div class="nubes"><span></span><span></span></div>' +
            '<div class="suelo"></div>' +
            '<div class="arbol"><div class="copa">' +
            '<i class="hoja h1"></i><i class="hoja h2"></i><i class="hoja h3"></i>' +
            '<i class="hoja h4"></i><i class="hoja h5"></i><i class="hoja h6"></i>' +
            '</div><div class="ramas"><i></i><i></i></div>' +
            '<div class="tronco"><b>L</b><small>y</small><b>E</b></div>' +
            '<span class="mariposa posada"><i class="ala izq"></i>' +
            '<i class="ala der"></i><i class="cuerpo"></i></span></div>' +
            '<div class="tulipanes">' +
            tulipanes +
            "</div>" +
            '<div class="mariposas">' +
            mariposas +
            "</div>" +
            '<div class="pareja">' +
            '<div class="persona chico" title="' +
            esc(nombres.chico || "Él") +
            '"><div class="cabeza"><i class="pelo"></i>' +
            '<i class="ojo izq"></i><i class="ojo der"></i><i class="boca"></i></div>' +
            '<div class="tronso"></div><i class="brazo izq"></i><i class="brazo der"></i>' +
            '<i class="pierna izq"></i><i class="pierna der"></i>' +
            '<i class="zapato izq"></i><i class="zapato der"></i></div>' +
            '<div class="persona chica" id="escena-chica" title="' +
            esc(nombres.chica || "Ella") +
            '"><div class="cabeza"><i class="pelo"></i>' +
            '<i class="ojo izq"></i><i class="ojo der"></i><i class="boca"></i>' +
            '<i class="sonrojo"></i></div>' +
            '<div class="tronso"></div><i class="brazo izq"></i><i class="brazo der"></i>' +
            '<i class="pierna izq"></i><i class="pierna der"></i>' +
            '<i class="zapato izq"></i><i class="zapato der"></i></div>' +
            "</div>" +
            '<div class="burbuja-frase" id="escena-frase"></div>' +
            '<div class="escena-controles">' +
            botones +
            "</div>" +
            '<div class="tarjeta-escena" id="escena-tarjeta" role="button" tabindex="0"></div>' +
            '<p class="escena-pista">Toca 🌷 🦋 🌳 o 💌 para abrir un mensaje</p>' +
            "</div>",
        );
      }

      case "bloqueado":
        return base(
          d,
          '<p style="font-family:var(--serif);font-style:italic;font-size:1.3rem;color:var(--burdeos)">' +
            "Esta sorpresa se revelará el " +
            d.dia +
            " de diciembre.</p>" +
            "<p>Ten un poco de paciencia ✦</p>",
        );

      default:
        return base(d, "[Diseño pendiente para este día]");
    }
  }

  function aplicarImagenes(cont) {
    cont.querySelectorAll("img[data-src]").forEach((img) => {
      const src = img.dataset.src;
      const nombre = img.dataset.nombre || "imagen";
      const cls = img.className;
      const fallback = () => {
        img.onerror = null;
        img.className = "placeholder-img " + cls;
        img.removeAttribute("src");
        img.textContent = "[Imagen pendiente: " + nombre + "]";
      };
      img.onerror = fallback;
      if (src) img.src = src;
      else fallback();
    });
  }

  /* Escena del jardín (día 22): mensajes interactivos y frases animadas */
  function cablearEscena(cont, d) {
    const escena = cont.querySelector("#escena-jardin");
    if (!escena) return;
    const datos = d.datos || {};
    const mensajes = Array.isArray(datos.mensajes) ? datos.mensajes : [];
    const frases = Array.isArray(datos.frases) ? datos.frases : [];
    const tarjeta = cont.querySelector("#escena-tarjeta");
    const frase = cont.querySelector("#escena-frase");
    const chica = cont.querySelector("#escena-chica");

    escena.querySelectorAll(".escena-hotspot").forEach((b) =>
      b.addEventListener("click", () => {
        const m = mensajes[Number(b.dataset.i)] || {};
        if (!tarjeta) return;
        tarjeta.innerHTML =
          "<strong>" +
          esc(m.titulo || "Mensaje") +
          "</strong><p>" +
          esc(m.texto || "") +
          "</p><span class=\"cerrar-tarjeta\">Toca para cerrar ✕</span>";
        tarjeta.classList.add("visible");
      }),
    );
    const cerrar = () => {
      if (tarjeta) tarjeta.classList.remove("visible");
    };
    if (tarjeta) {
      tarjeta.addEventListener("click", cerrar);
      tarjeta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          cerrar();
        }
      });
    }

    if (!frases.length) return;
    const mostrarFrase = () => {
      if (!frase || !chica) return;
      frase.textContent = frases[Math.floor(Math.random() * frases.length)];
      frase.classList.add("visible");
      chica.classList.add("sonrojada");
      if (escenaTimeout) clearTimeout(escenaTimeout);
      escenaTimeout = setTimeout(() => {
        frase.classList.remove("visible");
        chica.classList.remove("sonrojada");
        escenaTimeout = null;
      }, 3200);
    };
    const seg = Math.max(3, Number(datos.cadaSegundos) || 7);
    setTimeout(mostrarFrase, 2500);
    escenaInterval = setInterval(mostrarFrase, seg * 1000);
  }

  function cablearSorpresa(cont, d) {
    aplicarImagenes(cont);
    cablearEscena(cont, d);

    /* Reproductores */
    cont.querySelectorAll(".reproductor").forEach((rep) => {
      const src = rep.dataset.audio;
      const btn = rep.querySelector(".btn-play");
      const range = rep.querySelector(".progreso-audio");
            const tActual = rep.querySelector(".t-actual");
      const tTotal = rep.querySelector(".t-total");
      if (!src) {
        btn.disabled = true;
        btn.title = "Audio pendiente";
        return;
      }
      const a = new Audio(src);
      a.preload = "metadata";
      registrarMedio(a);
      btn.addEventListener("click", () => (a.paused ? a.play() : a.pause()));
      a.addEventListener("play", () => {
        /* si suena una, se pausan las demás canciones del día */
        audioSorpresa.forEach((otro) => {
          if (otro !== a) otro.pause();
        });
        btn.textContent = "❚❚";
        rep.classList.add("sonando"); /* el disco gira */
      });
      a.addEventListener("pause", () => {
        btn.textContent = "▶";
        rep.classList.remove("sonando"); /* el disco se detiene */
      });
      a.addEventListener("ended", () => {
        btn.textContent = "▶";
        rep.classList.remove("sonando");
      });
            a.addEventListener("loadedmetadata", () => {
        if (tTotal) tTotal.textContent = formatoTiempo(a.duration);
      });
      a.addEventListener("timeupdate", () => {
        if (a.duration) range.value = (a.currentTime / a.duration) * 100;
        if (tActual) tActual.textContent = formatoTiempo(a.currentTime);
      });
      range.addEventListener("input", () => {
        if (a.duration) {
          a.currentTime = (range.value / 100) * a.duration;
          if (tActual) tActual.textContent = formatoTiempo(a.currentTime);
        }
      });
      audioSorpresa.push(a);
    });

    /* Sobre secreto: clic abre, clic en la carta la cierra */
    const sobre = $("sobre-misterioso");
    const msg = $("mensaje-secreto");
    const pista = $("pista-sobre");
    if (sobre && msg) {
      const alternar = () => {
        const abierto = sobre.classList.toggle("abierto");
        msg.classList.toggle("visible", abierto);
        if (pista) pista.classList.toggle("oculta", abierto);
        msg.tabIndex = abierto ? 0 : -1;
      };
      sobre.addEventListener("click", alternar);
      sobre.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          alternar();
        }
      });
      msg.addEventListener("click", () => {
        if (msg.classList.contains("visible")) alternar();
      });
      msg.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && msg.classList.contains("visible")) {
          e.preventDefault();
          alternar();
        }
      });
    }

    /* Caja de regalo */
    const cajaR = $("caja-regalo");
    if (cajaR) {
      const abrir = () => {
        if (cajaR.classList.contains("abierta")) return;
        const r = cajaR.getBoundingClientRect();
        explosionDestellos(r.left + r.width / 2, r.top + r.height / 2, 14);
        cajaR.classList.add("abierta");
        const c = $("contenido-regalo");
        if (c) c.classList.add("visible");
      };
      cajaR.addEventListener("click", abrir);
      cajaR.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") abrir();
      });
    }

    /* Video: sin controles, arranca solo y va en cadena */
    const vid = $("video-dia");
    if (vid) {
      const lista = listaVideos(d.datos || {});
      const pendiente = $("video-pendiente");
      const toca = $("video-toca");
      let n = 0;
      let reprodujo = false;

      /* por defecto se repite; para que no se repita: repetir: false */
      const repetir = !(d.datos && d.datos.repetir === false);
      const fallback = () => {
        vid.style.display = "none";
        if (pendiente) pendiente.hidden = false;
      };
      if (!lista.length) fallback();
      else {
        registrarMedio(vid);
        if (lista.length === 1 && repetir)
          vid.loop = true; /* repetición sin corte */

        const reproducir = () => {
          vid.src = lista[n];
          const p = vid.play();
          if (p && p.catch)
            p.catch(() => {
              if (toca)
                toca.hidden = false; /* el navegador bloqueó el autoplay */
            });
        };
        vid.addEventListener("playing", () => {
          reprodujo = true;
          if (toca) toca.hidden = true;
        });
        vid.addEventListener("ended", () => {
          if (n < lista.length - 1) {
            n++;
            reproducir();
          } else if (repetir) {
            n = 0;
            reproducir();
          }
        });
        vid.addEventListener("error", () => {
          if (n < lista.length - 1) {
            n++;
            reproducir();
          } else if (!reprodujo) fallback();
        });
        vid.addEventListener("click", (e) => e.preventDefault());
        if (toca)
          toca.addEventListener("click", () => {
            toca.hidden = true;
            vid.play().catch(() => {});
          });
        videoSorpresa = vid;
        reproducir();
      }
    }

    /* Los niños saludando (video corto sin sonido) */
    cont.querySelectorAll(".ninos-video").forEach((v) => {
      v.addEventListener("error", () => (v.style.display = "none"));
      v.src = v.dataset.src;
      v.play().catch(() => {});
    });

    /* Panel de 100 "te amo": cada casilla reproduce su audio */
    const panel = $("teamo-panel");
    if (panel) {
      const x = d.datos || {};
      const total = Number(x.cantidad) || 100;
      /* Cada botón lleva su propio audio: audioteamo1.mp3, audioteamo2.mp3...
         o el que indiques en el campo "audio" de esa frase. */
      const ruta = (b) =>
        b.dataset.audio ||
        (x.carpeta || "assets/audio/teamo/") +
          "audioteamo" +
          Number(b.dataset.i) +
          (x.extension || ".mp3");
      const LS_TEAMO = "diciembre_contigo_teamo_v1";
      let oidos = new Set();
      try {
        const g = JSON.parse(localStorage.getItem(LS_TEAMO) || "[]");
        if (Array.isArray(g)) oidos = new Set(g);
      } catch (e) {}
      const contador = $("teamo-contador");
      const botones = [...panel.querySelectorAll(".teamo-btn")];
      const pintarContador = () =>
        (contador.textContent =
          oidos.size + " de " + total + " formas de decirte te amo escuchadas");
      botones.forEach((b) =>
        b.classList.toggle("escuchada", oidos.has(Number(b.dataset.i))),
      );
      pintarContador();

      const a = new Audio();
      a.preload = "none";
      registrarMedio(a);
      audioSorpresa.push(a);
      let actual = null;
      const quitarSonando = () =>
        botones.forEach((b) => b.classList.remove("sonando"));
      a.addEventListener("ended", quitarSonando);
      a.addEventListener("pause", quitarSonando);
      a.addEventListener("error", () => {
        if (!actual) return;
        actual.classList.remove("sonando");
        actual.classList.add("pendiente");
        actual.title = "Audio pendiente";
      });

      panel.addEventListener("click", (e) => {
        const b = e.target.closest(".teamo-btn");
        if (!b) return;
        const num = Number(b.dataset.i);
        if (actual === b && !a.paused) {
          a.pause();
          return;
        }
        actual = b;
        quitarSonando();
        b.classList.add("sonando");
        a.src = ruta(b);
        a.currentTime = 0;
        a.play()
          .then(() => {
            b.classList.add("escuchada");
            oidos.add(num);
            pintarContador();
            try {
              localStorage.setItem(LS_TEAMO, JSON.stringify([...oidos]));
            } catch (err) {}
          })
          .catch(() => b.classList.remove("sonando"));
      });
    }

    /* Galería */
    const gal = $("galeria");
    if (gal) {
      const fotos = (d.datos && d.datos.imagenes) || [];
      const img = gal.querySelector(".foto-actual");
      const pie = $("pie-galeria");
      const puntos = [...gal.querySelectorAll(".punto")];
      let idx = 0;
      const pintar = () => {
        const f = fotos[idx];
        if (!f) return;
        img.onerror = () => {
          img.className = "placeholder-img foto-actual";
          img.textContent = "[Imagen pendiente: " + (f.pie || "foto") + "]";
        };
        img.src = f.imagen || "";
        if (!f.imagen) img.onerror();
        pie.textContent = f.pie || "";
        puntos.forEach((p, i) => p.classList.toggle("activo", i === idx));
      };
      $("gal-anterior").addEventListener("click", () => {
        idx = (idx - 1 + fotos.length) % fotos.length;
        pintar();
      });
      $("gal-siguiente").addEventListener("click", () => {
        idx = (idx + 1) % fotos.length;
        pintar();
      });
      puntos.forEach((p) =>
        p.addEventListener("click", () => {
          idx = Number(p.dataset.i);
          pintar();
        }),
      );
    }

    /* Cuenta regresiva */
    const cuenta = $("cuenta");
    if (cuenta) {
      const objetivo = new Date(cuenta.dataset.objetivo).getTime();
      const ids = [0, 1, 2, 3].map((i) => $("c" + i));
      const tick = () => {
        const restante = Math.max(0, objetivo - Date.now());
        const s = Math.floor(restante / 1000);
        const vals = [
          Math.floor(s / 86400),
          Math.floor(s / 3600) % 24,
          Math.floor(s / 60) % 60,
          s % 60,
        ];
        vals.forEach((v, i) => {
          if (ids[i]) ids[i].textContent = v;
        });
      };
      tick();
      cuentaInterval = setInterval(tick, 1000);
    }
  }

  window.addEventListener("message", (e) => {
    if (!e.data || e.data.tipo !== "juego-altura") return;
    document.querySelectorAll(".juego-iframe").forEach((f) => {
      if (f.contentWindow === e.source) f.style.height = e.data.alto + "px";
    });
  });

  function actualizarNav(n) {
    const max = diasDesbloqueados();
    const idx = DIAS.findIndex((d) => Number(d.dia) === n);
    $("indicador-dia").textContent = "Día " + n + " de 24";
    $("btn-anterior").disabled = idx <= 0 || Number(DIAS[idx - 1].dia) > max;
    $("btn-siguiente").disabled =
      idx >= DIAS.length - 1 || Number(DIAS[idx + 1].dia) > max;
  }

  function mostrarSorpresa(n) {
    const d = DIAS.find((x) => Number(x.dia) === n);
    if (!d) return;
    limpiarSorpresa();
    marcarDescubierta(n);

    const cont = $("sorpresa-contenedor");
    cont.innerHTML = renderTipo(d);
    $("pantalla-sorpresa").classList.toggle(
      "es-final",
      d.tipo === "invitacion",
    );
    cablearSorpresa(cont, d);
    actualizarNav(n);
    mostrar("pantalla-sorpresa");
    $("pantalla-sorpresa").scrollTop = 0;
  }

  /* ---------------------------------------------------------
     7. Navegación entre pantallas
     --------------------------------------------------------- */
  function mostrar(id) {
    document
      .querySelectorAll(".pantalla")
      .forEach((p) => p.classList.toggle("activa", p.id === id));

    /* Solo corre el video de fondo de la pantalla visible */
    document.querySelectorAll(".fondo-video, .fondo-video-cal").forEach((v) => {
      if (v.closest(".pantalla").id === id) v.play().catch(() => {});
      else v.pause();
    });
  }
  /* ---------------------------------------------------------
     8. Música ambiental
     --------------------------------------------------------- */
  const musica = $("musica-ambiente");
  const CANCIONES = (
    Array.isArray(CFG.musicaAmbiental)
      ? CFG.musicaAmbiental
      : CFG.musicaAmbiental
        ? [CFG.musicaAmbiental]
        : []
  ).filter((r) => typeof r === "string" && r);
  const ALEATORIA = CFG.musicaAmbientalAleatoria !== false;
  const LS_MUSICA_ULTIMA = LS_MUSICA + "_ultima";

  let prefMusica = {
    activo: false,
    volumen: CFG.volumenInicial ?? 0.5,
    silenciado: false,
    indice: null,
  };
  try {
    const guardado = JSON.parse(localStorage.getItem(LS_MUSICA) || "null");
    if (guardado && typeof guardado === "object")
      prefMusica = Object.assign(prefMusica, guardado);
  } catch (e) {}

  function indiceValido() {
    return (
      Number.isInteger(prefMusica.indice) &&
      prefMusica.indice >= 0 &&
      prefMusica.indice < CANCIONES.length
    );
  }

  /* En cada visita se elige una canción al azar. Con 3 o más se evita
     repetir la del último acceso; con 2, cualquiera puede salir otra vez. */
  function elegirInicio() {
    if (!CANCIONES.length) {
      prefMusica.indice = null;
      return;
    }
    if (!ALEATORIA) {
      if (!indiceValido()) prefMusica.indice = 0;
      return;
    }
    let ultima = null;
    try {
      ultima = localStorage.getItem(LS_MUSICA_ULTIMA);
    } catch (e) {}
    let opciones = CANCIONES;
    if (CANCIONES.length > 2 && ultima) {
      const filtradas = CANCIONES.filter((r) => r !== ultima);
      if (filtradas.length) opciones = filtradas;
    }
    const elegida = opciones[Math.floor(Math.random() * opciones.length)];
    prefMusica.indice = CANCIONES.indexOf(elegida);
    try {
      localStorage.setItem(LS_MUSICA_ULTIMA, elegida);
    } catch (e) {}
  }
  elegirInicio();

  function cancionActual() {
    return CANCIONES.length ? CANCIONES[prefMusica.indice] : "";
  }

  function nombreCancion(ruta, i) {
    let nombres = CFG.nombresMusicaAmbiental;
    if (!Array.isArray(nombres)) {
      nombres = Object.keys(CFG)
        .filter((k) => /^nombresMusicaAmbiental\d+$/.test(k))
        .sort()
        .map((k) => (Array.isArray(CFG[k]) ? CFG[k][0] : CFG[k]))
        .filter((n) => typeof n === "string");
    }
    if (Array.isArray(nombres) && nombres[i]) return nombres[i];
    return String(ruta)
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function guardarMusica() {
    try {
      localStorage.setItem(LS_MUSICA, JSON.stringify(prefMusica));
    } catch (e) {}
  }

  function aplicarMusica() {
    musica.volume = prefMusica.silenciado ? 0 : prefMusica.volumen;
    $("musica-toggle").textContent = prefMusica.activo ? "❚❚" : "♫";
    $("musica-mute").textContent = prefMusica.silenciado ? "×" : "♪";
    $("musica-volumen").value = Math.round(prefMusica.volumen * 100);

    const sel = $("musica-cancion");
    if (sel) {
      if (sel.options.length !== CANCIONES.length)
        sel.innerHTML = CANCIONES.map(
          (r, i) =>
            '<option value="' + i + '">' +
            esc(nombreCancion(r, i)) +
            "</option>",
        ).join("");
      if (indiceValido()) sel.value = String(prefMusica.indice);
      sel.disabled = CANCIONES.length < 2;
    }
    const label = $("musica-label");
    if (label)
      label.textContent = CANCIONES.length
        ? nombreCancion(cancionActual(), prefMusica.indice)
        : "Música ambiental";
  }

  function reproducirMusica() {
    if (!CANCIONES.length) return;
    if (!musica.src || !musica.src.endsWith(cancionActual()))
      musica.src = cancionActual();
    if (prefMusica.activo) musica.play().catch(() => {});
  }

  function cambiarCancion(nuevoIndice) {
    if (!CANCIONES.length) return;
    prefMusica.indice =
      ((nuevoIndice % CANCIONES.length) + CANCIONES.length) % CANCIONES.length;
    try {
      localStorage.setItem(LS_MUSICA_ULTIMA, cancionActual());
    } catch (e) {}
    musica.pause();
    musica.src = cancionActual();
    musica.currentTime = 0;
    if (prefMusica.activo) musica.play().catch(() => {});
    aplicarMusica();
    guardarMusica();
  }

  function initMusica() {
    if (cancionActual()) musica.src = cancionActual();
    aplicarMusica();

    /* Cuando termina una canción ambiental, pasa a la siguiente */
    musica.addEventListener("ended", () => {
      if (CANCIONES.length > 1)
        cambiarCancion((prefMusica.indice || 0) + 1);
    });

    $("musica-toggle").addEventListener("click", () => {
      prefMusica.activo = !prefMusica.activo;
      if (prefMusica.activo) {
        prefMusica.silenciado = false;
        reproducirMusica();
      } else musica.pause();
      guardarMusica();
      aplicarMusica();
    });

    $("musica-mute").addEventListener("click", () => {
      prefMusica.silenciado = !prefMusica.silenciado;
      guardarMusica();
      aplicarMusica();
    });

    $("musica-volumen").addEventListener("input", (e) => {
      prefMusica.volumen = Number(e.target.value) / 100;
      if (prefMusica.volumen > 0) prefMusica.silenciado = false;
      aplicarMusica();
      guardarMusica();
    });

    const sel = $("musica-cancion");
    if (sel)
      sel.addEventListener("change", (e) =>
        cambiarCancion(Number(e.target.value)),
      );

    const sig = $("musica-siguiente");
    if (sig)
      sig.addEventListener("click", () =>
        cambiarCancion((prefMusica.indice || 0) + 1),
      );
  }

  /* ---------------------------------------------------------
   Efecto al hacer clic: emojis o imágenes
   --------------------------------------------------------- */
  function efectoClic() {
    const C = CFG.clic || {};
    const emojis =
      C.emojis && C.emojis.length
        ? C.emojis
        : ["💖", "✨", "🐧", "🎄", "❄️", "🎁"];
    const imagenes = C.imagenes || [
      "assets/fotos/clic-01.png",
      "assets/fotos/clic-02.png",
      "assets/fotos/clic-03.png",
      "assets/fotos/clic-04.png",
      "assets/fotos/clic-05.png",
    ];
    const prob = C.probabilidadImagen == null ? 0 : C.probabilidadImagen;

    document.addEventListener("click", (e) => {
      let el;
      if (imagenes.length && Math.random() < prob) {
        el = document.createElement("img");
        el.src = imagenes[Math.floor(Math.random() * imagenes.length)];
        el.className = "clic-flotante clic-imagen";
        el.alt = "";
        el.onerror = () => el.remove(); // si la imagen no existe, no deja nada roto
      } else {
        el = document.createElement("span");
        el.className = "clic-flotante clic-emoji";
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      }
      el.style.left = e.clientX + "px";
      el.style.top = e.clientY + "px";
      el.style.setProperty("--dx", -40 + Math.random() * 80 + "px");
      document.body.appendChild(el);
      el.addEventListener("animationend", () => el.remove());
    });
  }

  /* Música al abrir la página + pantalla completa */
  function arranqueAutomatico() {
    let hecho = false;

    const pantallaCompleta = () => {
      const el = document.documentElement;
      const pedir = el.requestFullscreen || el.webkitRequestFullscreen;
      if (pedir && !document.fullscreenElement) {
        try {
          const p = pedir.call(el);
          if (p && p.catch) p.catch(() => {});
        } catch (e) {}
      }
    };

    const iniciarMusica = () => {
      if (!CANCIONES.length) return Promise.resolve();
      return musica.play().then(() => {
        prefMusica.activo = true;
        aplicarMusica();
        guardarMusica();
      });
    };

    const eventos = ["pointerdown", "keydown", "touchstart"];
    const alPrimerGesto = (e) => {
      if (hecho) return;
      hecho = true;
      eventos.forEach((ev) => document.removeEventListener(ev, alPrimerGesto));
      pantallaCompleta();
      const enWidget = e.target.closest && e.target.closest(".widget-musica");
      if (musica.paused && !enWidget) iniciarMusica().catch(() => {});
    };

    iniciarMusica().catch(() => {}); // intento al cargar
    eventos.forEach((ev) => document.addEventListener(ev, alPrimerGesto));
  }

  /* Fondos de video aleatorios (distinto en cada visita) */
  function fondosAleatorios() {
    const F = CFG.fondos || {};

    const poner = (id, lista) => {
      const v = $(id);
      if (!v || !lista || !lista.length) return;

      const clave = "diciembre_contigo_fondo_" + id;
      let ultimo = null;
      try {
        ultimo = localStorage.getItem(clave);
      } catch (e) {}

      let opciones = lista.filter((x) => x !== ultimo);
      if (!opciones.length) opciones = lista;
      const elegido = opciones[Math.floor(Math.random() * opciones.length)];

      try {
        localStorage.setItem(clave, elegido);
      } catch (e) {}
      v.src = elegido;
      v.play().catch(() => {});
    };

    poner("fondo-portada", F.portada);
    poner("fondo-cal", F.calendario);
  }

  /* ---------------------------------------------------------
     9. Arranque
     --------------------------------------------------------- */
  function init() {
    crearAmbiente();
    crearArbol();
    actualizarProgreso();
    pintarPuertas();
    initMusica();
    efectoClic();
    arranqueAutomatico();
    fondosAleatorios();

    /* La estrella del árbol abre la carta final */
    const estrella = document.querySelector(".arbol-estrella");
    estrella.addEventListener("click", () => {
      if (descubiertas.size < 24) return; // solo cuando están las 24
      const btn = document.getElementById("btn-carta-final");
      if (btn) btn.click();
    });

    $("dedicatoria").textContent = CFG.dedicatoria || "";

    /* Apertura de la caja */
    const btnAbrir = $("btn-abrir");
    btnAbrir.addEventListener("click", () => {
      btnAbrir.disabled = true;
      $("pista-btn").textContent = "Abriendo tu regalo…";

      prefMusica.activo = true;
      guardarMusica();
      aplicarMusica();
      reproducirMusica();

      const caja = $("caja");
      caja.classList.add("abriendo");
      const r = caja.getBoundingClientRect();
      particulasEn(r.left + r.width / 2, r.top + r.height / 2, 26);
      explosionDestellos(r.left + r.width / 2, r.top + r.height / 2, 14);
      setTimeout(
        () =>
          explosionDestellos(
            r.left + r.width / 2,
            r.top + r.height / 2 - 50,
            18,
          ),
        620,
      );

      setTimeout(() => $("flash").classList.add("activo"), 1250);
      setTimeout(() => {
        mostrar("pantalla-calendario");
        $("flash").classList.remove("activo");
      }, 1900);
      setTimeout(() => {
        caja.classList.remove("abriendo");
        btnAbrir.disabled = false;
        $("pista-btn").textContent = "Hecho con calma, para ti.";
      }, 2600);
    });

    /* Navegación */
    $("btn-volver").addEventListener("click", () => {
      limpiarSorpresa();
      $("pantalla-sorpresa").classList.remove("es-final");
      pintarPuertas();
      mostrar("pantalla-calendario");
    });

    $("btn-anterior").addEventListener("click", () => {
      const n = Number($("indicador-dia").textContent.match(/\d+/)[0]);
      if (n > 1 && n - 1 <= diasDesbloqueados()) mostrarSorpresa(n - 1);
    });

    $("btn-siguiente").addEventListener("click", () => {
      const n = Number($("indicador-dia").textContent.match(/\d+/)[0]);
      if (n < 24 && n + 1 <= diasDesbloqueados()) mostrarSorpresa(n + 1);
    });

    /* Carta final oculta: aparece al abrir las 24 sorpresas */
    const overlayCarta = $("carta-final-overlay");
    const cerrarCarta = () => overlayCarta.classList.remove("visible");

    $("btn-carta-final").addEventListener("click", () => {
      overlayCarta.classList.add("visible");
      overlayCarta.scrollTop = 0;
      const capa = $("carta-final-destellos");
      capa.innerHTML = "";
      for (let i = 0; i < 22; i++) {
        const d = document.createElement("span");
        d.className = "destello";
        d.style.left = 10 + Math.random() * 80 + "%";
        d.style.top = 10 + Math.random() * 80 + "%";
        d.style.setProperty("--dx", -90 + Math.random() * 180 + "px");
        d.style.setProperty("--dy", -90 + Math.random() * 180 + "px");
        d.style.setProperty("--sc", (0.6 + Math.random() * 1.4).toFixed(2));
        d.style.setProperty("--rot", Math.round(Math.random() * 360) + "deg");
        d.style.animationDelay = Math.random() * 0.7 + "s";
        capa.appendChild(d);
      }
      setTimeout(() => {
        capa.innerHTML = "";
      }, 2600);
    });

    $("carta-final-cerrar").addEventListener("click", cerrarCarta);
    overlayCarta.addEventListener("click", (e) => {
      if (e.target === overlayCarta) cerrarCarta();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") cerrarCarta();
    });

    $("btn-reiniciar").addEventListener("click", () => {
      if (!confirm("¿Reiniciar tu progreso? Se apagarán las luces del árbol."))
        return;
      cerrarCarta();
      descubiertas.clear();
      guardarProgreso();
      actualizarProgreso();
      pintarPuertas();
    });
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* ===== Fondo de la portada: 3 videos en bucle (independiente) ===== */
(function () {
  function iniciar() {
    const D = window.DICIEMBRE_CONTIGO;
    const lista =
      (D &&
        D.configuracion &&
        D.configuracion.fondos &&
        D.configuracion.fondos.portada) ||
      [];
    const cont = document.querySelector(".portada-fondo");
    const portada = document.getElementById("pantalla-portada");
    if (!cont || !lista.length) {
      console.warn("Fondo: falta .portada-fondo o la lista");
      return;
    }

    /* limpia cualquier video viejo o duplicado */
    cont.querySelectorAll("video").forEach((v) => v.remove());

    const crear = () => {
      const v = document.createElement("video");
      v.muted = true;
      v.playsInline = true;
      v.preload = "auto";
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
      Object.assign(v.style, {
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        opacity: "0",
        transition: "opacity .8s ease",
      });
      cont.appendChild(v);
      return v;
    };

    const n = lista.length;
    let actual = crear(),
      siguiente = crear();

    /* primero al azar, distinto al de la última visita */
    const clave = "diciembre_contigo_fondo_portada";
    let ultimo = -1;
    try {
      ultimo = Number(localStorage.getItem(clave));
    } catch (e) {}
    let idx = 0;
    if (n > 1) {
      do {
        idx = Math.floor(Math.random() * n);
      } while (idx === ultimo);
    }
    try {
      localStorage.setItem(clave, String(idx));
    } catch (e) {}

    const preparar = (v, i) => {
      v.src = lista[i];
      v.load();
    };

    console.log("Fondo de portada: empieza con", lista[idx]);
    actual.loop = n === 1;
    preparar(actual, idx);
    actual.style.opacity = "1";
    actual.play().catch(() => {});
    if (n > 1) preparar(siguiente, (idx + 1) % n);

    function avanzar(intentos) {
      if (n === 1) return;
      intentos = intentos || 0;
      if (intentos >= n) return;
      const proximo = (idx + 1) % n;
      const entrante = siguiente;
      entrante.currentTime = 0;
      entrante
        .play()
        .then(() => {
          idx = proximo;
          entrante.style.opacity = "1";
          actual.style.opacity = "0";
          const saliente = actual;
          actual = entrante;
          siguiente = saliente;
          setTimeout(() => preparar(siguiente, (idx + 1) % n), 1000);
        })
        .catch(() => {
          idx = proximo;
          preparar(entrante, (idx + 1) % n);
          avanzar(intentos + 1);
        });
    }

    [actual, siguiente].forEach((v) => {
      v.addEventListener("ended", () => {
        if (v === actual) avanzar();
      });
      v.addEventListener("error", () => {
        if (v === actual) avanzar();
      });
    });

    /* pausa el video cuando la portada no se ve, y lo retoma al volver */
    if (portada) {
      new MutationObserver(() => {
        if (portada.classList.contains("activa")) actual.play().catch(() => {});
        else actual.pause();
      }).observe(portada, { attributes: true, attributeFilter: ["class"] });
    }
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
