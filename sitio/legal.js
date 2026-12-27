/* Llena los datos del negocio (comun/negocio.js) en las páginas legales */
(() => {
  "use strict";
  const tel = NEGOCIO.whatsapp.replace(/^52(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");
  const datos = {
    responsable: NEGOCIO.responsable || "Invitaciones Digitales",
    domicilio: NEGOCIO.domicilio,
    telefono: tel,
    correo: NEGOCIO.correo
  };
  document.querySelectorAll("[data-dato]").forEach(el => { el.textContent = datos[el.dataset.dato]; });
  // Un dato vacío en negocio.js no muestra su renglón
  document.querySelectorAll("[data-si]").forEach(el => { el.hidden = !datos[el.dataset.si]; });
  document.querySelectorAll("[data-escribir]").forEach(a => {
    a.href = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(a.dataset.escribir)}`;
    a.target = "_blank"; a.rel = "noopener";
  });
})();
