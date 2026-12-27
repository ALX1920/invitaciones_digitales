/* =========================================================
   MOTOR DE LAS INVITACIONES
   Lee CONFIG y PALETAS de cada index.html y llena la página.
   No hace falta tocarlo para hacer una invitación nueva.
   ========================================================= */
(() => {
  "use strict";
  const $ = (sel, en = document) => en.querySelector(sel);
  const $$ = (sel, en = document) => [...en.querySelectorAll(sel)];
  const params = new URLSearchParams(location.search);
  const ESTILO = document.documentElement;
  const { icono, composiciones, escenas } = ADORNOS;

  /* Una muestra lleva barra de precio, selector de colores y se puede
     personalizar desde la portada. La de un cliente, nada de eso. */
  const MUESTRA = CONFIG.muestra === true;
  const VISTA = MUESTRA && params.has("vista");
  ESTILO.classList.toggle("vista", VISTA);

  /* Cómo se nombra cada evento en los mensajes y el calendario.
     Sin CONFIG.evento es una boda, como las invitaciones ya entregadas. */
  const TIPOS = {
    boda: { nombre: "Boda de", frase: "la boda de", archivo: "boda", momentos: ["Ceremonia", "Recepción"], pedido: "" },
    xv: { nombre: "XV años de", frase: "los XV años de", archivo: "xv", momentos: ["Misa", "Recepción"], pedido: " para XV años" },
    cumple: { nombre: "Cumpleaños de", frase: "el cumpleaños de", archivo: "cumple", momentos: ["Llegada", "Comida y pastel"], pedido: " para cumpleaños" },
    bautizo: { nombre: "Bautizo de", frase: "el bautizo de", archivo: "bautizo", momentos: ["Ceremonia", "Comida"], pedido: " para bautizo" },
    baby: { nombre: "Baby shower de", frase: "el baby shower de", archivo: "baby-shower", momentos: ["Bienvenida", "Juegos y merienda"], pedido: " para baby shower" },
    graduacion: { nombre: "Graduación de", frase: "la graduación de", archivo: "graduacion", momentos: ["Ceremonia", "Cena y baile"], pedido: " para graduación" },
    posada: { nombre: "Posada de", frase: "la posada de", archivo: "posada", momentos: ["Pedimos posada", "Piñata y cena"], pedido: " para posada" }
  };
  const CLAVE = TIPOS[CONFIG.evento] ? CONFIG.evento : "boda", TIPO = TIPOS[CLAVE];
  const aFrase = `a ${TIPO.frase}`.replace(/^a el /, "al "); // "al cumpleaños de"

  const evento = { novios: [...CONFIG.novios], fecha: CONFIG.fecha };
  let paletaActual = 0;

  /* Crea un elemento con texto seguro (nunca interpreta HTML) */
  function crear(etiqueta, props = {}, ...hijos) {
    const el = Object.assign(document.createElement(etiqueta), props);
    el.append(...hijos.filter(Boolean));
    return el;
  }
  const llenar = (sel, valor) => $$(sel).forEach(el => { el.textContent = valor; });
  const conMayuscula = t => t.charAt(0).toUpperCase() + t.slice(1);
  const enlaceWhatsApp = (numero, texto) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  const limpiarNombre = t => String(t ?? "").replace(/\s+/g, " ").trim().slice(0, 24);
  const fechaLarga = (d, opciones) => d.toLocaleDateString("es-MX", { timeZone: "America/Mexico_City", ...opciones });
  const titulo = () => evento.novios.join(" & ");
  const cuando = () => new Date(evento.fecha);

  /* ---- Adornos e iconos ---- */
  $$("[data-adorno]").forEach(el => { el.classList.add("adorno"); el.innerHTML = composiciones[el.dataset.adorno]?.() ?? ""; });
  $$("[data-icono]").forEach(el => { el.outerHTML = icono(el.dataset.icono); });

  /* ---- Decoración: Medio y Premium tienen varias (decoraciones.js) ---- */
  const DECOS = typeof DECORACIONES === "undefined" ? [] : DECORACIONES[CONFIG.paquete]?.[CLAVE] ?? [];
  let decoActual = 0;
  function aplicarDecoracion(i) {
    const d = DECOS[i];
    if (!d || i === decoActual) return;
    decoActual = i;
    const pintar = (sel, dibujo) => $$(sel).forEach(el => { el.innerHTML = typeof dibujo === "string" ? composiciones[dibujo]() : dibujo(); });
    if (d.motivo) { pintar(".marco .olivo", d.motivo); pintar('[data-adorno="remate"]', d.remate); }
    else {
      pintar(".hero .arriba", d.arriba); pintar(".hero .abajo", d.abajo); pintar(".ramo", d.ramo);
      $$(".hero .abajo svg").forEach(s => { s.style.transform = d.recto ? "none" : "rotate(180deg)"; });
    }
    $$(".paleta .adornar button").forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    actualizarPedido();
  }

  /* ---- Datos del evento ---- */
  function pintarEvento() {
    const fecha = cuando();
    llenar("[data-novio1]", evento.novios[0]);
    llenar("[data-novio2]", evento.novios[1] ?? "");
    llenar("[data-titulo]", titulo());
    llenar("[data-iniciales]", evento.novios.map(n => n.charAt(0).toUpperCase()).join("&"));
    llenar("[data-fecha-texto]", conMayuscula(fechaLarga(fecha, { weekday: "long", day: "numeric", month: "long", year: "numeric" })));
    llenar("[data-dia]", fechaLarga(fecha, { day: "numeric" }));
    llenar("[data-dia-semana]", conMayuscula(fechaLarga(fecha, { weekday: "long" })));
    llenar("[data-mes]", conMayuscula(fechaLarga(fecha, { month: "long" })));
    llenar("[data-anio]", fechaLarga(fecha, { year: "numeric" }));
    const limite = new Date(fecha - (CONFIG.diasParaConfirmar ?? 42) * 864e5);
    llenar("[data-confirmar-antes]", fechaLarga(limite, { day: "numeric", month: "long" }));
    prepararCalendario();
    actualizarReloj();
    ajustarNombres();
    pintarQRPase();
    actualizarPedido();
  }

  /* Achica la letra solo cuando un nombre largo no cabe. Si tuviera que
     quedar a menos de la mitad, el nombre pasa a dos renglones. */
  function ajustarNombres() {
    $$(".nombres").forEach(caja => {
      const escalar = n => caja.style.setProperty("--escala", n.toFixed(3));
      const anchoMayor = () => Math.max(...$$("span:not(.y)", caja).map(s => s.offsetWidth));
      caja.classList.remove("largo");
      escalar(1);
      const cabe = caja.clientWidth * 0.98, escala = cabe / anchoMayor();
      if (escala >= 1 || cabe <= 0) return;
      escalar(escala);
      if (escala >= 0.5) return;
      const dos = Math.min(0.7, escala * 1.7);
      caja.classList.add("largo");
      escalar(dos);
      escalar(dos * Math.min(1, caja.clientWidth / anchoMayor())); // por si una sola palabra no cabe
    });
  }
  document.fonts?.ready.then(ajustarNombres);
  addEventListener("resize", ajustarNombres);

  llenar("[data-ceremonia-hora]", CONFIG.ceremonia.hora);
  llenar("[data-ceremonia-lugar]", CONFIG.ceremonia.lugar);
  llenar("[data-recepcion-hora]", CONFIG.recepcion.hora);
  llenar("[data-recepcion-lugar]", CONFIG.recepcion.lugar);
  $$("[data-mapa]").forEach(a => { a.href = CONFIG.mapa; });

  /* ---- Cuenta regresiva ---- */
  const relojes = $$("[data-reloj]");
  const armarReloj = r => r.replaceChildren(...["Días", "Horas", "Min", "Seg"].map(t =>
    crear("div", {}, crear("b"), crear("small", { textContent: t }))));
  function actualizarReloj() {
    let resta = cuando() - Date.now();
    if (resta <= 0) {
      const mensaje = resta > -864e5 ? "¡Hoy es el gran día!" : "Gracias por celebrar con nosotros";
      relojes.forEach(r => { if (r.textContent !== mensaje) r.replaceChildren(crear("p", { textContent: mensaje })); });
      return;
    }
    const valores = [864e5, 36e5, 6e4, 1e3].map(u => { const n = Math.floor(resta / u); resta %= u; return String(n).padStart(2, "0"); });
    relojes.forEach(r => {
      if (!$("b", r)) armarReloj(r);
      $$("b", r).forEach((b, i) => { if (b.textContent !== valores[i]) b.textContent = valores[i]; });
    });
  }
  setInterval(actualizarReloj, 1000);

  /* ---- Agregar al calendario (Google y archivo .ics para iPhone/Outlook) ---- */
  let urlIcs = "";
  function prepararCalendario() {
    if (!$("[data-cal-google], [data-cal-ics]")) return;
    const inicio = cuando(), fin = new Date(+inicio + (CONFIG.duracionHoras ?? 8) * 36e5);
    const utc = d => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
    const nombre = `${TIPO.nombre} ${titulo()}`;
    const detalle = `${TIPO.momentos[0]}: ${CONFIG.ceremonia.hora}, ${CONFIG.ceremonia.lugar}\n${TIPO.momentos[1]}: ${CONFIG.recepcion.hora}, ${CONFIG.recepcion.lugar}`;
    const google = "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE", text: nombre, dates: `${utc(inicio)}/${utc(fin)}`, details: detalle, location: CONFIG.ceremonia.lugar });
    $$("[data-cal-google]").forEach(a => { a.href = google; a.target = "_blank"; a.rel = "noopener"; });
    const escapar = t => t.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Invitaciones Digitales//ES", "BEGIN:VEVENT",
      `UID:${utc(inicio)}-${TIPO.archivo}@invitaciones`, `DTSTAMP:${utc(new Date())}`, `DTSTART:${utc(inicio)}`, `DTEND:${utc(fin)}`,
      `SUMMARY:${escapar(nombre)}`, `DESCRIPTION:${escapar(detalle)}`, `LOCATION:${escapar(CONFIG.ceremonia.lugar)}`,
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    if (urlIcs) URL.revokeObjectURL(urlIcs);
    urlIcs = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    $$("[data-cal-ics]").forEach(a => { a.href = urlIcs; a.download = TIPO.archivo + ".ics"; });
  }

  /* ---- Códigos QR ---- */
  const estaPagina = location.href.split(/[?#]/)[0];
  $$("[data-qr-pagina]").forEach(el => crearQR(el, estaPagina, "#1d1418", "Código QR que abre esta invitación"));
  $$("[data-compartir]").forEach(b => b.addEventListener("click", async () => {
    const texto = `Están invitados ${aFrase} ${titulo()}`;
    if (navigator.share) { try { await navigator.share({ title: titulo(), text: texto, url: estaPagina }); } catch { /* la persona canceló */ } }
    else window.open("https://wa.me/?text=" + encodeURIComponent(`${texto}: ${estaPagina}`), "_blank");
  }));

  /* ---- Galería ---- */
  $$("[data-galeria]").forEach(galeria => {
    const fotos = CONFIG.fotos?.length
      ? CONFIG.fotos.map((ruta, i) => ({ nombre: `Foto ${i + 1}`, crear: () => crear("img", { src: ruta, alt: `Foto ${i + 1} de ${titulo()}`, loading: "lazy" }) }))
      : escenas[CLAVE].map(([nombre, dibujar]) => ({ nombre, crear: () => { const c = crear("div"); c.innerHTML = dibujar(); return c.firstElementChild; } }));
    const marco = crear("div");
    const cerrar = crear("form", { method: "dialog" }, crear("button", { textContent: "Cerrar" }));
    const visor = crear("dialog", { className: "visor" }, marco, cerrar);
    visor.addEventListener("click", e => { if (e.target === visor) visor.close(); });
    galeria.after(visor);
    galeria.replaceChildren(...fotos.map(foto => {
      const b = crear("button", { type: "button", ariaLabel: "Ampliar: " + foto.nombre }, foto.crear());
      b.addEventListener("click", () => { marco.replaceChildren(foto.crear()); visor.setAttribute("aria-label", foto.nombre); visor.showModal(); });
      return b;
    }));
  });

  /* ---- Itinerario ---- */
  $$("[data-itinerario]").forEach(lista => lista.replaceChildren(...CONFIG.itinerario.map(([hora, que]) =>
    crear("li", {}, crear("b", { textContent: hora }), que))));

  /* ---- Mesa de regalos ---- */
  $$("[data-regalos]").forEach(caja => caja.replaceChildren(...CONFIG.regalos.map(g => {
    let accion = null;
    if (g.enlace) accion = crear("a", { className: "mini", href: g.enlace, target: "_blank", rel: "noopener", textContent: "Ver" });
    else if (g.copiar) {
      accion = crear("button", { className: "mini", type: "button", textContent: "Copiar", ariaLabel: "Copiar número de " + g.nombre });
      accion.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(g.copiar); accion.textContent = "Copiado"; }
        catch { accion.textContent = g.copiar; }
        setTimeout(() => { accion.textContent = "Copiar"; }, 2500);
      });
    }
    const el = crear("div", { className: "regalo" }, crear("div", {}, crear("b", { textContent: g.nombre }), crear("small", { textContent: g.detalle })), accion);
    el.insertAdjacentHTML("afterbegin", icono(g.icono));
    return el;
  })));

  /* ---- Confirmación de asistencia por WhatsApp ---- */
  $$("[data-rsvp]").forEach(form => {
    const personas = $("[data-personas]", form);
    form.append(crear("p", { className: "form-nota", textContent: "Se abre tu WhatsApp con la respuesta escrita. Esta página no guarda tus datos." }));
    form.addEventListener("change", () => { if (personas) personas.hidden = form.elements.asiste.value === "no"; });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(form), nombre = d.get("nombre").trim(), n = Number(d.get("personas"));
      let texto = d.get("asiste") === "si"
        ? `¡Hola! Soy ${nombre} y confirmo mi asistencia ${aFrase} ${titulo()}. ${n === 1 ? "Asistirá 1 persona." : `Seremos ${n} personas.`}`
        : `¡Hola! Soy ${nombre}. Lamentablemente no podré asistir ${aFrase} ${titulo()}.`;
      if (d.get("mensaje").trim()) texto += `\nMensaje: ${d.get("mensaje").trim()}`;
      const url = enlaceWhatsApp(CONFIG.whatsappConfirmaciones, texto);
      if (!window.open(url, "_blank")) location.href = url; // algunos navegadores bloquean la pestaña nueva
    });
  });

  /* ---- Pase con nombre: el enlace lleva ?inv=Familia Pérez&pases=4 ---- */
  let pintarQRPase = () => {};
  if (CONFIG.invitadoDemo) {
    const invitado = (params.get("inv") || CONFIG.invitadoDemo).slice(0, 60);
    const pases = Math.min(20, Math.max(1, parseInt(params.get("pases"), 10) || CONFIG.pasesDemo));
    const textoPases = pases === 1 ? "1 pase" : pases + " pases";
    llenar("[data-invitado]", invitado);
    llenar("[data-pases]", textoPases);
    llenar("[data-pases-reservados]", textoPases + (pases === 1 ? " reservado" : " reservados"));
    $$("[data-invitado-input]").forEach(i => { i.value = invitado; });
    $$("[data-select-pases]").forEach(s => s.replaceChildren(...Array.from({ length: pases }, (_, i) =>
      crear("option", { textContent: i + 1, selected: i + 1 === pases }))));
    pintarQRPase = () => $$("[data-qr-pase]").forEach(el => crearQR(el, `PASE | ${titulo()} | ${invitado} | ${textoPases}`, "#1a1a1a", "Código QR del pase"));
  }

  /* ---- Música: el mp3 de CONFIG.musica o una melodía de musica.js ---- */
  const SONIDOS = typeof MUSICA === "undefined" ? [] : MUSICA.lista(CLAVE);
  let audio = null, ctx = null, callar = null, sonando = false, sonidoActual = SONIDOS[CONFIG.sonido] ? CONFIG.sonido : 0;
  function marcarMusica(si) {
    sonando = si;
    $$("[data-musica]").forEach(b => { b.classList.toggle("sonando", si); b.setAttribute("aria-pressed", si); });
  }
  function iniciarMusica() {
    if (sonando || !$("[data-musica]")) return;
    marcarMusica(true);
    if (CONFIG.musica) {
      audio ??= Object.assign(new Audio(CONFIG.musica), { loop: true });
      audio.play().catch(() => marcarMusica(false));
    } else {
      ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      callar = MUSICA.tocar(ctx, SONIDOS[sonidoActual].clave);
    }
  }
  function pararMusica() { audio?.pause(); callar?.(); callar = null; marcarMusica(false); }
  function elegirSonido(i) {
    if (!SONIDOS[i] || i === sonidoActual) return;
    const seguia = sonando;
    if (seguia) pararMusica();
    sonidoActual = i;
    if (seguia) iniciarMusica();
    $$(".paleta .sonidos button").forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    actualizarPedido();
  }
  // Tocar una melodía la pone a sonar; tocarla otra vez la calla
  function probarSonido(i) {
    if (sonando && i === sonidoActual) return pararMusica();
    elegirSonido(i);
    iniciarMusica();
  }
  $$("[data-musica]").forEach(b => { b.innerHTML = icono("musica"); b.addEventListener("click", () => sonando ? pararMusica() : iniciarMusica()); });
  // Se calla al cambiar de app (por ejemplo, al irse a WhatsApp) y vuelve al regresar
  let seguir = false;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { seguir = sonando; if (sonando) pararMusica(); }
    else if (seguir) { seguir = false; iniciarMusica(); }
  });

  /* ---- Sobre animado y pétalos ---- */
  const sobre = $("[data-sobre]");
  if (sobre) {
    const contenido = $(".inv");
    contenido.inert = true;
    document.body.style.overflow = "hidden";
    $$("[data-abrir]").forEach(b => b.addEventListener("click", () => {
      if (sobre.classList.contains("abierto")) return;
      sobre.classList.add("abierto");
      sobre.inert = true;
      contenido.inert = false;
      document.body.style.overflow = "";
      if (!VISTA) iniciarMusica(); // en la portada no arranca sola
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(lanzarPetalos, 1500);
    }));
  }
  function lanzarPetalos() {
    let cuenta = 0;
    const intervalo = setInterval(() => {
      if (++cuenta >= 45) clearInterval(intervalo);
      const p = crear("div", { className: "petalo" });
      p.style.left = Math.random() * 100 + "vw";
      p.style.setProperty("--x", Math.random() * 160 - 80 + "px");
      p.style.animationDuration = 5 + Math.random() * 4 + "s";
      p.addEventListener("animationend", () => p.remove());
      document.body.append(p);
    }, 280);
  }

  /* ---- Colores ---- */
  /* Premium acepta cualquier tono. Si es muy claro se oscurece lo necesario
     para que las letras doradas y claras se sigan leyendo encima. */
  const COLOR_LIBRE = CONFIG.paquete === "Premium";
  const esColor = c => COLOR_LIBRE && /^#[0-9a-f]{6}$/i.test(c);
  function tonosDe(color) {
    const rgb = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
    const luz = c => { const [r, g, b] = c.map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const oscuro = n => rgb.map(v => v * n);
    let n = 1;
    while (n > 0.02 && luz(oscuro(n)) > 0.082) n -= 0.02; // contraste: dorado de los nombres 3.3, dorado claro 4.9, texto 6.6
    const hex = c => "#" + c.map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
    return { hero: hex(oscuro(n)), fondo: hex(oscuro(n * 0.52)), pagina: hex(oscuro(n * 0.37)) };
  }
  /* color: el lugar en PALETAS o, en Premium, un tono propio como "#7a1a4c" */
  function aplicarPaleta(color) {
    const propio = esColor(color), i = propio ? -1 : Number(color);
    if (!propio && !PALETAS[i]) return;
    paletaActual = propio ? color.toLowerCase() : i;
    Object.entries(propio ? tonosDe(color) : PALETAS[i].vars).forEach(([k, v]) => ESTILO.style.setProperty("--" + k, v));
    $$(".paleta .ops button").forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    $$(".paleta .libre").forEach(l => { l.classList.toggle("elegido", propio); if (propio) $("input", l).value = paletaActual; });
    actualizarPedido();
  }
  const nombreColor = () => PALETAS[paletaActual]?.nombre ?? `a mi gusto (${paletaActual})`;

  /* ---- Controles de muestra: precio, pedir y elegir color ---- */
  let actualizarPedido = () => {};
  if (MUESTRA) {
    const precio = NEGOCIO.precios[CONFIG.paquete];
    const pedir = crear("a", { className: "pedir", textContent: "La quiero", target: "_blank", rel: "noopener" });
    const volver = crear("a", { href: `../../index.html?evento=${CLAVE}#paquetes`, textContent: `${CONFIG.paquete} ${precio}`, title: "Ver todos los paquetes" });
    actualizarPedido = () => {
      const propia = titulo() !== CONFIG.novios.join(" & ");
      pedir.href = enlaceWhatsApp(NEGOCIO.whatsapp,
        `Hola, me interesa el paquete ${CONFIG.paquete} (${precio}) de invitaciones digitales${TIPO.pedido}, en color ${nombreColor()}${DECOS.length ? `, decoración ${DECOS[decoActual].nombre}` : ""}${SONIDOS.length ? ` y música ${SONIDOS[sonidoActual].nombre}` : ""}.` +
        (propia ? ` Es para ${titulo()}, el ${fechaLarga(cuando(), { day: "numeric", month: "long", year: "numeric" })}.` : ""));
    };
    const ops = crear("div", { className: "ops" }, ...PALETAS.map((p, i) => {
      const muestra = crear("i");
      muestra.style.background = `linear-gradient(135deg,${p.muestra[0]} 50%,${p.muestra[1]} 50%)`;
      const b = crear("button", { type: "button" }, muestra, p.nombre);
      b.addEventListener("click", () => aplicarPaleta(i));
      return b;
    }));
    if (COLOR_LIBRE) {
      const tono = crear("input", { type: "color", value: PALETAS[0].muestra[0] });
      tono.addEventListener("input", () => aplicarPaleta(tono.value));
      tono.addEventListener("click", () => aplicarPaleta(tono.value));
      ops.append(crear("label", { className: "libre" }, tono, crear("i"), "A tu gusto"));
    }
    const opciones = (clase, lista, actual, alElegir) => lista.length && crear("div", { className: "decos " + clase }, ...lista.map(({ nombre }, i) => {
      const b = crear("button", { type: "button", textContent: nombre, ariaPressed: String(i === actual) });
      b.addEventListener("click", () => alElegir(i));
      return b;
    }));
    // Al elegir decoración se cierra el panel, que taparía el dibujo
    const decos = opciones("adornar", DECOS, 0, i => { aplicarDecoracion(i); alternar(false); $(".hero").scrollIntoView(); });
    const sonidos = opciones("sonidos", SONIDOS, sonidoActual, probarSonido);
    const panel = crear("div", { className: "paleta" }, crear("p", { textContent: "Elige los colores" }), ops,
      decos && crear("p", { textContent: "Elige la decoración" }), decos,
      sonidos && crear("p", { textContent: "Elige la música" }), sonidos, crear("small", { textContent: CONFIG.notaColores }));
    const abrir = crear("button", { className: "paleta-btn", type: "button", ariaLabel: decos ? "Cambiar colores, decoración y música" : "Cambiar colores", ariaExpanded: "false" });
    abrir.innerHTML = icono("colores");
    const alternar = si => { panel.classList.toggle("abierta", si); abrir.setAttribute("aria-expanded", si); };
    abrir.addEventListener("click", e => { e.stopPropagation(); alternar(!panel.classList.contains("abierta")); });
    document.addEventListener("click", e => { if (!panel.contains(e.target)) alternar(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") alternar(false); });
    $(".inv").before(crear("div", { className: "banner" }, volver, pedir), abrir, panel);

    /* La portada manda nombres, fecha, color, decoración y música; aquí se validan y se pintan */
    const personalizar = ({ n1, n2, fecha, color, deco, sonido }) => {
      // Solo la boda lleva dos nombres; en los demás el segundo se ignora
      evento.novios = CONFIG.novios.map((demo, i) => limpiarNombre([n1, n2][i]) || demo);
      const hora = CONFIG.fecha.slice(10);
      evento.fecha = /^\d{4}-\d{2}-\d{2}$/.test(fecha ?? "") && !isNaN(new Date(fecha + hora)) ? fecha + hora : CONFIG.fecha;
      pintarEvento();
      if (color != null && color !== "") aplicarPaleta(color);
      if (sonido != null && sonido !== "") elegirSonido(Number(sonido));
      if (deco != null && deco !== "" && Number(deco) !== decoActual) {
        aplicarDecoracion(Number(deco));
        // En la portada se enseña de una vez: se abre el sobre y se sube al inicio
        if (VISTA) { $("[data-abrir]")?.click(); scrollTo({ top: 0, behavior: "instant" }); }
      }
    };
    window.probarSonido = probarSonido; // la portada lo llama al tocar una melodía
    aplicarPaleta(0);
    personalizar(Object.fromEntries(params));
    if (VISTA && window.parent !== window) {
      addEventListener("message", e => { if (e.source === window.parent && e.data?.tipo === "personalizar") personalizar(e.data); });
      window.parent.postMessage({ tipo: "lista", paletas: PALETAS.map(({ nombre, muestra }) => ({ nombre, muestra })), decoraciones: DECOS.map(d => d.nombre), sonidos: SONIDOS.map(s => s.nombre), colorLibre: COLOR_LIBRE }, "*");
    }
  } else {
    aplicarPaleta(CONFIG.paleta ?? 0);
    aplicarDecoracion(CONFIG.decoracion ?? 0);
    pintarEvento();
  }

  /* ---- Aparecer al hacer scroll ---- */
  const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("ver"); obs.unobserve(e.target); } }), { threshold: 0.08 });
  $$(".rev").forEach(el => obs.observe(el));
})();
