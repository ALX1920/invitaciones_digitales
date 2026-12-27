/* PORTADA: conecta el formulario con la muestra real que se ve en el celular */
(() => {
  "use strict";
  const $ = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  const CARPETAS = { "Básico": "basico", "Medio": "medio", "Premium": "premium" };
  const FECHA_DEMO = "2027-06-12";
  const marco = $("[data-vista]"), n1 = $("#n1"), n2 = $("#n2"), fecha = $("#fecha");
  const estado = { paquete: "Medio", color: 0, paletas: [] };

  const whatsapp = texto => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`;
  const nombres = () => [n1.value.trim() || n1.placeholder, n2.value.trim() || n2.placeholder];
  const muestra = extra => `muestras/${CARPETAS[estado.paquete]}/index.html?${new URLSearchParams(extra)}`;
  const datos = () => ({ n1: n1.value.trim(), n2: n2.value.trim(), fecha: fecha.value || FECHA_DEMO, color: estado.color });

  $$("[data-precio]").forEach(el => { el.textContent = NEGOCIO.precios[el.dataset.precio]; });

  /* ---- Papel picado ---- */
  const colores = ["#ffb937", "#ffd3e2", "#1c8071", "#f4682f", "#fff"];
  // Cuatro tramos de cordel de 600 de ancho, con cinco hojas cada uno
  $("[data-picado]").innerHTML = Array.from({ length: 20 }, (_, i) => {
    const x = 5 + i * 120, t = ((x + 55) % 600) / 600, y = 1 + 2 * t * (1 - t) * 46;
    return `<g transform="translate(${x} ${y.toFixed(1)})" style="color:${colores[i % colores.length]}"><use href="#hoja"/></g>`;
  }).join("");

  /* ---- Vista previa ---- */
  function cargarMuestra() {
    marco.classList.add("cargando");
    const url = new URL(muestra({ vista: 1 }), location.href).href;
    // replace: cambiar de paquete no debe llenar el botón "atrás" del navegador
    if (marco.contentWindow) marco.contentWindow.location.replace(url); else marco.src = url;
  }
  function actualizar() {
    marco.contentWindow?.postMessage({ tipo: "personalizar", ...datos() }, "*");
    const color = estado.paletas[estado.color]?.nombre;
    $$("[data-tonos] button").forEach((b, i) => b.setAttribute("aria-pressed", i === estado.color));
    $("[data-color]").textContent = color ?? "";

    const { paquete } = estado, precio = NEGOCIO.precios[paquete];
    let texto = `Hola, me interesa el paquete ${paquete} (${precio}) de invitaciones digitales${color ? `, en color ${color}` : ""}.`;
    if (n1.value.trim() || n2.value.trim()) texto += ` Es para ${[n1.value.trim(), n2.value.trim()].filter(Boolean).join(" y ")}.`;
    if (fecha.value) texto += ` La boda es el ${new Date(fecha.value + "T12:00").toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}.`;
    $$("[data-pedir-esta]").forEach(a => { a.href = whatsapp(texto); });
    $("[data-completa]").href = muestra(datos());
    $("[data-fija-paquete]").textContent = paquete;
    $("[data-fija-precio]").textContent = precio;
    pintarBoleto();
  }
  addEventListener("message", e => {
    if (e.source !== marco.contentWindow || e.data?.tipo !== "lista") return;
    estado.paletas = e.data.paletas;
    $("[data-tonos]").replaceChildren(...estado.paletas.map((p, i) => {
      const b = Object.assign(document.createElement("button"), { type: "button", title: p.nombre, ariaLabel: p.nombre });
      b.style.background = `linear-gradient(135deg,${p.muestra[0]} 50%,${p.muestra[1]} 50%)`;
      b.addEventListener("click", () => { estado.color = i; actualizar(); });
      return b;
    }));
    actualizar();
    marco.classList.remove("cargando");
  });
  function elegirPaquete(paquete) {
    Object.assign(estado, { paquete, color: 0, paletas: [] });
    $(`[name=paquete][value="${paquete}"]`).checked = true;
    actualizar();
    cargarMuestra();
  }
  $$("[name=paquete]").forEach(r => r.addEventListener("change", () => elegirPaquete(r.value)));
  $$("[data-probar]").forEach(b => b.addEventListener("click", () => {
    elegirPaquete(b.dataset.probar);
    $(".celular").scrollIntoView({ block: "center" });
  }));
  [n1, n2, fecha].forEach(c => c.addEventListener("input", actualizar));

  /* ---- Comparativa: true = incluido, false = no, texto = detalle ---- */
  const filas = [
    ["Cuenta regresiva", true, true, true],
    ["Lugares, horarios y mapa", true, true, true],
    ["Botón para agregar al calendario", true, true, true],
    ["Colores", "a elegir", "a elegir", "diseño completo a su gusto"],
    ["Código QR", "para compartir", "para compartir", "en cada pase"],
    ["Galería de fotos", false, true, true],
    ["Itinerario", false, true, true],
    ["Código de vestimenta", false, true, true],
    ["Su canción de fondo", false, true, true],
    ["Confirmación por WhatsApp", false, true, true],
    ["Sobre que se abre", false, false, true],
    ["Pase con nombre por invitado", false, false, true],
    ["Mesa de regalos", false, false, true]
  ];
  const celda = v => v === true
    ? '<td><svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg><span class="oculto">Incluido</span></td>'
    : v === false ? '<td class="no"><span aria-hidden="true">–</span><span class="oculto">No incluido</span></td>' : `<td>${v}</td>`;
  $("[data-comparativa]").innerHTML = filas.map(([que, ...v]) => `<tr><th scope="row">${que}</th>${v.map(celda).join("")}</tr>`).join("");

  /* ---- Boleto de ejemplo ---- */
  const invitado = $("#invitado"), lugares = $("#lugares");
  lugares.replaceChildren(...Array.from({ length: 8 }, (_, i) => new Option(i + 1, i + 1, i === 3, i === 3)));
  function pintarBoleto() {
    const quien = invitado.value.trim() || invitado.placeholder, n = Number(lugares.value), novios = nombres().join(" & ");
    const textoPases = n === 1 ? "1 pase" : n + " pases";
    $("[data-boleto-novios]").textContent = novios;
    $("[data-boleto-nombre]").textContent = quien;
    $("[data-boleto-pases]").textContent = textoPases;
    crearQR($("[data-boleto-qr]"), `PASE | ${novios} | ${quien} | ${textoPases}`, "#2c0d1c", "Código QR de ejemplo");
    const { color, ...resto } = datos();
    $("[data-abrir-pase]").href = `muestras/premium/index.html?${new URLSearchParams({ ...resto, inv: quien, pases: n })}`;
  }
  [invitado, lugares].forEach(c => c.addEventListener("input", pintarBoleto));

  $("[data-hablar]").href = whatsapp("Hola, quiero información sobre las invitaciones digitales para mi boda.");

  /* La barra fija aparece cuando ya no se ve el botón principal */
  // (el margen de abajo cuenta como visible: solo importa si ya quedó arriba)
  new IntersectionObserver(([e]) => $(".fija").classList.toggle("ver", !e.isIntersecting), { rootMargin: "0px 0px 100000px 0px" })
    .observe($(".acciones"));

  const hoy = new Date();
  fecha.min = new Date(hoy - hoy.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  // Si el navegador recordó otra opción al volver atrás, se respeta
  elegirPaquete($("[name=paquete]:checked").value);
})();
