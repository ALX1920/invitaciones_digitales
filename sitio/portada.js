/* PORTADA: conecta el formulario con la muestra real que se ve en el celular */
(() => {
  "use strict";
  const $ = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  const CARPETAS = { "Básico": "basico", "Medio": "medio", "Premium": "premium" };
  /* Cada evento: carpeta de sus muestras, paquete que lleva la etiqueta "Recomendado", datos de ejemplo y textos de la página.
     Las claves de "textos" son los data-texto de index.html. */
  const EVENTOS = {
    boda: {
      carpeta: "", recomendado: "Premium", demo: ["Ana", "Marco"], fecha: "2027-06-12", pedido: "", dia: "La boda", hablar: "mi boda", regalos: "Mesa de regalos",
      textos: {
        titulo: "Vean su invitación de boda antes de pedirla",
        ayuda: "Escriban sus nombres y la fecha. El celular les muestra lo que van a abrir sus invitados.",
        quien: "Sus nombres", fecha: "Fecha de la boda", boleto: "Boda de", cierre: "¿Tienen fecha? Platíquennos de su boda"
      }
    },
    xv: {
      carpeta: "xv-", recomendado: "Premium", demo: ["Valentina"], fecha: "2027-05-22", pedido: " para XV años", dia: "La fiesta", hablar: "unos XV años", regalos: "Mesa de regalos",
      textos: {
        titulo: "Vean la invitación de sus XV antes de pedirla",
        ayuda: "Escriban el nombre de la quinceañera y la fecha. El celular les muestra lo que van a abrir sus invitados.",
        quien: "Nombre de la quinceañera", fecha: "Fecha de la fiesta", boleto: "XV años de", cierre: "¿Ya hay fecha? Platíquennos de sus XV"
      }
    },
    cumple: {
      carpeta: "cumple-", recomendado: "Medio", demo: ["Sofía"], fecha: "2027-08-14", pedido: " para cumpleaños", dia: "La fiesta", hablar: "un cumpleaños", regalos: "Mesa de regalos",
      textos: {
        titulo: "Vean la invitación de su cumpleaños antes de pedirla",
        ayuda: "Escriban el nombre de quien cumple años y la fecha. El celular les muestra lo que van a abrir sus invitados.",
        quien: "Quién cumple años", fecha: "Fecha de la fiesta", boleto: "Cumpleaños de", cierre: "¿Ya hay fecha? Platíquennos de su fiesta"
      }
    },
    bautizo: {
      carpeta: "bautizo-", recomendado: "Medio", demo: ["Mateo"], fecha: "2027-04-17", pedido: " para bautizo", dia: "El bautizo", hablar: "un bautizo", regalos: "Mesa de regalos",
      textos: {
        titulo: "Vean la invitación de su bautizo antes de pedirla",
        ayuda: "Escriban el nombre de quien se bautiza y la fecha. El celular les muestra lo que van a abrir sus invitados.",
        quien: "Quién se bautiza", fecha: "Fecha del bautizo", boleto: "Bautizo de", cierre: "¿Ya hay fecha? Platíquennos del bautizo"
      }
    },
    baby: {
      carpeta: "baby-", recomendado: "Medio", demo: ["Emma"], fecha: "2027-07-24", pedido: " para baby shower", dia: "El baby shower", hablar: "un baby shower", regalos: "Mesa de regalos",
      textos: {
        titulo: "Vean la invitación de su baby shower antes de pedirla",
        ayuda: "Escriban el nombre del bebé o de la mamá y la fecha. El celular les muestra lo que van a abrir sus invitados.",
        quien: "Nombre del bebé o de la mamá", fecha: "Fecha del baby shower", boleto: "Baby shower de", cierre: "¿Ya hay fecha? Platíquennos de su baby shower"
      }
    },
    graduacion: {
      carpeta: "graduacion-", recomendado: "Medio", demo: ["Daniela"], fecha: "2027-07-03", pedido: " para graduación", dia: "La graduación", hablar: "una graduación", regalos: "Mesa de regalos",
      textos: {
        titulo: "Vean la invitación de su graduación antes de pedirla",
        ayuda: "Escriban quién se gradúa y la fecha. El celular les muestra lo que van a abrir sus invitados.",
        quien: "Quién se gradúa", fecha: "Fecha de la graduación", boleto: "Graduación de", cierre: "¿Ya hay fecha? Platíquennos de su graduación"
      }
    },
    posada: {
      carpeta: "posada-", recomendado: "Básico", demo: ["la familia Ramírez"], fecha: "2027-12-18", pedido: " para posada", dia: "La posada", hablar: "una posada", regalos: "Intercambio de regalos",
      textos: {
        titulo: "Vean la invitación de su posada antes de pedirla",
        ayuda: "Escriban quién invita y la fecha. El celular les muestra lo que van a abrir sus invitados.",
        quien: "Quién invita", fecha: "Fecha de la posada", boleto: "Posada de", cierre: "¿Ya hay fecha? Platíquennos de su posada"
      }
    }
  };
  const marco = $("[data-vista]"), n1 = $("#n1"), n2 = $("#n2"), fecha = $("#fecha");
  const estado = { evento: "boda", paquete: "Medio", color: 0, paletas: [], deco: 0, decoraciones: [], sonido: 0, sonidos: [] };

  const whatsapp = texto => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`;
  const evento = () => EVENTOS[estado.evento];
  // Lo que escribió el cliente: dos nombres en boda, uno en los demás
  const escritos = () => [n1, n2].slice(0, evento().demo.length).map(c => c.value.trim());
  const nombres = () => escritos().map((n, i) => n || evento().demo[i]);
  const muestra = extra => `muestras/${evento().carpeta}${CARPETAS[estado.paquete]}/index.html?${new URLSearchParams(extra)}`;
  const datos = () => {
    const [a, b] = escritos();
    return { n1: a, ...(b !== undefined && { n2: b }), fecha: fecha.value || evento().fecha, color: estado.color, deco: estado.deco, sonido: estado.sonido };
  };

  $$("[data-precio]").forEach(el => { el.textContent = NEGOCIO.precios[el.dataset.precio]; });

  /* ---- Vista previa ---- */
  function cargarMuestra() {
    marco.classList.add("cargando");
    const url = new URL(muestra({ vista: 1 }), location.href).href;
    // replace: cambiar de paquete no debe llenar el botón "atrás" del navegador
    if (marco.contentWindow) marco.contentWindow.location.replace(url); else marco.src = url;
  }
  function actualizar() {
    marco.contentWindow?.postMessage({ tipo: "personalizar", ...datos() }, "*");
    // estado.color es el lugar en la lista o, en Premium, un tono propio como "#7a1a4c"
    const propio = typeof estado.color === "string";
    const color = propio ? `a mi gusto (${estado.color})` : estado.paletas[estado.color]?.nombre;
    const deco = estado.decoraciones[estado.deco], sonido = estado.sonidos[estado.sonido];
    $$("[data-tonos] button").forEach((b, i) => b.setAttribute("aria-pressed", i === estado.color));
    $("[data-color]").textContent = propio ? "a su gusto" : color ?? "";
    $(".tono-libre")?.classList.toggle("elegido", propio);
    $$("[data-decos] button").forEach((b, i) => b.setAttribute("aria-pressed", i === estado.deco));
    $("[data-deco]").textContent = deco ?? "";
    $$("[data-sonidos] button").forEach((b, i) => b.setAttribute("aria-pressed", i === estado.sonido));
    $("[data-sonido]").textContent = sonido ?? "";

    const { paquete } = estado, precio = NEGOCIO.precios[paquete];
    let texto = `Hola, me interesa el paquete ${paquete} (${precio}) de invitaciones digitales${evento().pedido}${color ? `, en color ${color}` : ""}${deco ? `, decoración ${deco}` : ""}${sonido ? ` y música ${sonido}` : ""}.`;
    const quienes = escritos().filter(Boolean).join(" y ");
    if (quienes) texto += ` Es para ${quienes}.`;
    if (fecha.value) texto += ` ${evento().dia} es el ${new Date(fecha.value + "T12:00").toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}.`;
    $$("[data-pedir-esta]").forEach(a => { a.href = whatsapp(texto); });
    $("[data-completa]").href = muestra(datos());
    $("[data-fija-paquete]").textContent = paquete;
    $("[data-fija-precio]").textContent = precio;
    pintarBoleto();
  }
  addEventListener("message", e => {
    if (e.source !== marco.contentWindow || e.data?.tipo !== "lista") return;
    Object.assign(estado, { paletas: e.data.paletas, decoraciones: e.data.decoraciones ?? [], sonidos: e.data.sonidos ?? [] });
    $("[data-tonos]").replaceChildren(...estado.paletas.map((p, i) => {
      const b = Object.assign(document.createElement("button"), { type: "button", title: p.nombre, ariaLabel: p.nombre });
      b.style.background = `linear-gradient(135deg,${p.muestra[0]} 50%,${p.muestra[1]} 50%)`;
      b.addEventListener("click", () => { estado.color = i; actualizar(); });
      return b;
    }));
    // Premium: el último círculo abre la paleta del teléfono o la computadora
    if (e.data.colorLibre) {
      const tono = Object.assign(document.createElement("input"), { type: "color", value: estado.paletas[0].muestra[0], ariaLabel: "Elegir su propio tono" });
      const elegir = () => { estado.color = tono.value; actualizar(); };
      ["input", "click"].forEach(cuando => tono.addEventListener(cuando, elegir));
      const circulo = Object.assign(document.createElement("label"), { className: "tono-libre", title: "A su gusto" });
      circulo.append(tono);
      $("[data-tonos]").append(circulo);
    }
    $("[data-solo-libre]").hidden = !e.data.colorLibre;
    const opciones = (cual, lista, alElegir) => {
      $(`[data-caja-${cual}]`).hidden = !lista.length;
      $(`[data-${cual}]`).replaceChildren(...lista.map((nombre, i) => {
        const b = Object.assign(document.createElement("button"), { type: "button", textContent: nombre });
        b.addEventListener("click", () => { alElegir(i); actualizar(); });
        return b;
      }));
    };
    opciones("decos", estado.decoraciones, i => { estado.deco = i; });
    // Se llama directo, sin mensaje: los navegadores solo dejan sonar algo dentro del toque de la persona
    opciones("sonidos", estado.sonidos, i => { estado.sonido = i; marco.contentWindow.probarSonido(i); });
    actualizar();
    marco.classList.remove("cargando");
  });
  function elegirPaquete(paquete) {
    Object.assign(estado, { paquete, color: 0, paletas: [], deco: 0, decoraciones: [], sonido: 0, sonidos: [] });
    $(`[name=paquete][value="${paquete}"]`).checked = true;
    actualizar();
    cargarMuestra();
  }
  /* ---- Qué se celebra ---- */
  function elegirEvento(cual) {
    estado.evento = cual;
    $(`[name=evento][value="${cual}"]`).checked = true;
    const { textos, demo, hablar } = evento();
    $$("[data-texto]").forEach(el => { el.textContent = textos[el.dataset.texto]; });
    $$("[data-solo-boda]").forEach(el => { el.hidden = demo.length < 2; });
    n1.placeholder = demo[0];
    $("[data-hablar]").href = whatsapp(`Hola, quiero información sobre las invitaciones digitales para ${hablar}.`);
    $("[data-guirnalda]").innerHTML = DECORACIONES.guirnalda(cual);
    pintarComparativa();
    marcarRecomendado();
    elegirPaquete(estado.paquete);
  }
  $$("[name=evento]").forEach(r => r.addEventListener("change", () => {
    n1.value = n2.value = ""; // los nombres de una boda no sirven para una posada
    elegirEvento(r.value);
    // La dirección queda lista para compartir: index.html?evento=xv
    const url = new URL(location.href);
    url.searchParams.set("evento", r.value);
    history.replaceState(null, "", url);
  }));
  $$("[name=paquete]").forEach(r => r.addEventListener("change", () => elegirPaquete(r.value)));
  $$("[data-probar]").forEach(b => b.addEventListener("click", () => {
    elegirPaquete(b.dataset.probar);
    $(".celular").scrollIntoView({ block: "center" });
  }));
  [n1, n2, fecha].forEach(c => c.addEventListener("input", actualizar));

  /* ---- Comparativa: true = incluido, false = no, texto = detalle ---- */
  const filas = () => [
    ["Cuenta regresiva", true, true, true],
    ["Lugares, horarios y mapa", true, true, true],
    ["Botón para agregar al calendario", true, true, true],
    ["Colores", "a elegir", "a elegir", "cualquier tono, diseño a su gusto"],
    ["Decoraciones", "una", "4 a elegir", "6 a elegir"],
    ["Código QR", "para compartir", "para compartir", "en cada pase"],
    ["Galería de fotos", false, true, true],
    ["Itinerario", false, true, true],
    ["Código de vestimenta", false, true, true],
    ["Música de fondo", false, "4 melodías o su canción", "4 melodías o su canción"],
    ["Confirmación por WhatsApp", false, true, true],
    ["Sobre que se abre", false, false, true],
    ["Pase con nombre por invitado", false, false, true],
    [evento().regalos, false, false, true]
  ];
  const celda = v => v === true
    ? '<td><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg><span class="oculto">Incluido</span></td>'
    : v === false ? '<td class="no"><span aria-hidden="true">–</span><span class="oculto">No incluido</span></td>' : `<td>${v}</td>`;
  function pintarComparativa() {
    $("[data-comparativa]").innerHTML = filas().map(([que, ...v]) => `<tr><th scope="row">${que}</th>${v.map(celda).join("")}</tr>`).join("");
  }

  // La etiqueta y la columna resaltada de la tabla siguen al evento
  function marcarRecomendado() {
    const cual = evento().recomendado, columna = Object.keys(CARPETAS).indexOf(cual) + 1;
    $$("[data-reco]").forEach(el => { el.hidden = el.dataset.reco !== cual; });
    $$("table tr").forEach(tr => [...tr.children].forEach((c, i) => c.classList.toggle("destacada", i === columna)));
  }

  /* ---- Boleto de ejemplo ---- */
  const invitado = $("#invitado"), lugares = $("#lugares");
  lugares.replaceChildren(...Array.from({ length: 8 }, (_, i) => new Option(i + 1, i + 1, i === 3, i === 3)));
  function pintarBoleto() {
    const quien = invitado.value.trim() || invitado.placeholder, n = Number(lugares.value), novios = nombres().join(" & ");
    const textoPases = n === 1 ? "1 pase" : n + " pases";
    $("[data-boleto-novios]").textContent = novios;
    $("[data-boleto-nombre]").textContent = quien;
    $("[data-boleto-pases]").textContent = textoPases;
    crearQR($("[data-boleto-qr]"), `PASE | ${novios} | ${quien} | ${textoPases}`, "#020617", "Código QR de ejemplo");
    const { color, deco, sonido, ...resto } = datos();
    $("[data-abrir-pase]").href = `muestras/${evento().carpeta}premium/index.html?${new URLSearchParams({ ...resto, inv: quien, pases: n })}`;
  }
  [invitado, lugares].forEach(c => c.addEventListener("input", pintarBoleto));

  /* La barra fija aparece cuando ya no se ve el botón principal */
  // (el margen de abajo cuenta como visible: solo importa si ya quedó arriba)
  new IntersectionObserver(([e]) => $(".fija").classList.toggle("ver", !e.isIntersecting), { rootMargin: "0px 0px 100000px 0px" })
    .observe($(".acciones"));

  const hoy = new Date();
  fecha.min = new Date(hoy - hoy.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  // Si el navegador recordó otra opción al volver atrás, se respeta. El enlace (?evento=xv) manda.
  estado.paquete = $("[name=paquete]:checked").value;
  const pedido = new URLSearchParams(location.search).get("evento");
  elegirEvento(Object.hasOwn(EVENTOS, pedido ?? "") ? pedido : $("[name=evento]:checked").value);
})();
