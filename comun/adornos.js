/* =========================================================
   ADORNOS: flores, ramas, iconos y escenas dibujadas en SVG.
   No llevan color propio: lo toman de las variables CSS de cada
   diseño, por eso cambian junto con la paleta.
   ========================================================= */
const ADORNOS = (() => {
  const r = n => Math.round(n * 10) / 10;

  /* ---- Piezas ---- */
  function petalos(cx, cy, radio, cantidad, clase, giro) {
    const w = radio * 0.62;
    const d = `M0 0C${r(-w)} ${r(-radio * .3)} ${r(-w * .9)} ${r(-radio)} 0 ${r(-radio * .94)}C${r(w * .9)} ${r(-radio)} ${r(w)} ${r(-radio * .3)} 0 0Z`;
    return Array.from({ length: cantidad }, (_, i) =>
      `<path class="${clase}" opacity=".82" d="${d}" transform="translate(${r(cx)} ${r(cy)}) rotate(${r(giro + i * 360 / cantidad)})"/>`).join("");
  }
  function flor(cx, cy, radio, giro = 0) {
    const puntos = Array.from({ length: 7 }, (_, i) => {
      const a = i * 2 * Math.PI / 7;
      return `<circle class="centro" cx="${r(cx + Math.cos(a) * radio * .15)}" cy="${r(cy + Math.sin(a) * radio * .15)}" r="${r(radio * .045)}"/>`;
    }).join("");
    return petalos(cx, cy, radio, 7, "p1", giro) + petalos(cx, cy, radio * .74, 6, "p2", giro + 22) +
      petalos(cx, cy, radio * .46, 5, "p3", giro + 8) + `<circle class="centro" cx="${r(cx)}" cy="${r(cy)}" r="${r(radio * .08)}"/>` + puntos;
  }
  function hoja(x, y, largo, ancho, angulo, clase = "hoja") {
    return `<path class="${clase}" d="M0 0C${r(largo * .25)} ${r(-ancho)} ${r(largo * .75)} ${r(-ancho * .8)} ${r(largo)} 0C${r(largo * .75)} ${r(ancho * .8)} ${r(largo * .25)} ${r(ancho)} 0 0Z" transform="translate(${r(x)} ${r(y)}) rotate(${r(angulo)})"/>`;
  }
  /* Rama sobre una curva: inicio, control y fin */
  function rama([x0, y0], [x1, y1], [x2, y2], pares, largo, ancho, clase) {
    let s = `<path class="tallo" d="M${x0} ${y0}Q${x1} ${y1} ${x2} ${y2}"/>`;
    for (let i = 1; i <= pares; i++) {
      const t = i / (pares + .6), u = 1 - t;
      const x = u * u * x0 + 2 * u * t * x1 + t * t * x2, y = u * u * y0 + 2 * u * t * y1 + t * t * y2;
      const ang = Math.atan2(u * (y1 - y0) + t * (y2 - y1), u * (x1 - x0) + t * (x2 - x1)) * 180 / Math.PI;
      const l = largo * (1 - t * .45), w = ancho * (1 - t * .4);
      s += hoja(x, y, l, w, ang - 48, clase) + hoja(x, y, l, w, ang + 48, clase);
    }
    const fin = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return s + hoja(x2, y2, largo * .55, ancho * .6, fin, clase);
  }
  const svg = (w, h, contenido, extra = "") => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" ${extra}>${contenido}</svg>`;

  /* Estrella de siete picos, como la piñata */
  const picos = (cx, cy, r1, r2) => Array.from({ length: 7 }, (_, i) => {
    const a = i * 2 * Math.PI / 7 - Math.PI / 2, b = Math.PI / 7 * .82;
    const p = (ang, radio) => `${r(cx + Math.cos(ang) * radio)} ${r(cy + Math.sin(ang) * radio)}`;
    return `M${p(a - b, r1)}L${p(a, r2)}L${p(a + b, r1)}Z`;
  }).join("");

  /* Concha de bautizo: abanico de ocho gajos */
  const abanico = (cx, cy, radio) => Array.from({ length: 9 }, (_, i) => {
    const a = (200 + i * 17.5) * Math.PI / 180;
    return [r(cx + Math.cos(a) * radio), r(cy + Math.sin(a) * radio)];
  });
  const concha = (cx, cy, radio) => { const p = abanico(cx, cy, radio), a = r(radio * .17);
    return `M${cx} ${cy}L${p[0].join(" ")}${p.slice(1).map(q => `A${a} ${a} 0 0 1 ${q.join(" ")}`).join("")}Z`; };
  const gajos = (cx, cy, radio) => abanico(cx, cy, radio).slice(1, -1).map(q => `M${cx} ${cy}L${q.join(" ")}`).join("");
  const gota = (x, y, t) => `M${x} ${y}c${r(t * .7)} ${t} ${r(t * .8)} ${r(t * 1.9)} 0 ${r(t * 1.9)}s${r(-t * .7)} ${r(-t * .9)} 0 ${r(-t * 1.9)}z`;
  const estrella = (x, y, t) => `M${Array.from({ length: 10 }, (_, i) => {
    const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? t * .45 : t;
    return `${r(x + Math.cos(a) * d)} ${r(y + Math.sin(a) * d)}`;
  }).join("L")}Z`;
  const nube = (x, y, t, clase, extra = "") => `<path class="${clase}" ${extra} transform="translate(${x} ${y}) scale(${t})" d="M18 46A18 18 0 0 1 20 10A26 26 0 0 1 68 4A21 21 0 0 1 96 46Z"/>`;
  /* Globo con su nudo y su cordón hasta (hx, hy) */
  const globo = (x, y, t, relleno, hx, hy, cordon) =>
    `<path d="M${x} ${r(y + t * 1.24)}Q${r(x + (hx - x) * .1)} ${r((y + hy) / 2 + t * .6)} ${hx} ${hy}" fill="none" ${cordon}/>
     <g ${relleno}><ellipse cx="${x}" cy="${y}" rx="${t}" ry="${r(t * 1.2)}"/><path d="M${x} ${r(y + t * 1.14)}l${r(t * .16)} ${r(t * .22)}h${r(-t * .32)}z"/></g>
     <path d="M${r(x - t * .56)} ${r(y - t * .2)}Q${r(x - t * .5)} ${r(y - t * .72)} ${r(x - t * .1)} ${r(y - t * .84)}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${r(t * .11)}" stroke-linecap="round"/>`;
  /* Confeti que se va abriendo desde la esquina (siempre cae igual) */
  function confeti(cantidad) {
    let n = 7, s = "";
    const azar = () => (n = (n * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 12; i++) azar();
    for (let i = 0; i < cantidad; i++) {
      const a = azar() * Math.PI / 2, d = 24 + 220 * Math.sqrt(azar()) * (1 - .3 * Math.sin(2 * a)), t = 4 + azar() * 5;
      const x = r(Math.cos(a) * d + 8), y = r(Math.sin(a) * d * .92 + 4), clase = "p" + (1 + i % 3);
      s += i % 5 === 0 ? `<circle class="${clase}" cx="${x}" cy="${y}" r="${r(t * .7)}"/>`
        : i % 7 === 0 ? `<path class="${clase}" d="${estrella(x, y, r(t * 1.5))}"/>`
        : `<rect class="${clase}" x="${r(-t)}" y="${r(-t * .4)}" width="${r(t * 2)}" height="${r(t * .8)}" rx="1.5" transform="translate(${x} ${y}) rotate(${r(azar() * 180)})"/>`;
    }
    return s;
  }
  const serpentina = (d, v) => `<path d="${d}" fill="none" stroke="var(--petalo${v})" stroke-width="5" stroke-linecap="round"/>`;

  /* ---- Composiciones (data-adorno="nombre") ---- */
  const composiciones = {
    esquina: () => svg(260, 230,
      rama([60, 60], [150, 30], [250, 44], 6, 34, 8) + rama([50, 70], [40, 150], [66, 222], 6, 34, 8) +
      rama([70, 70], [140, 90], [186, 128], 5, 30, 9, "hoja2") + rama([90, 40], [150, 10], [204, -8], 4, 26, 7, "hoja2") +
      flor(44, 128, 30, 12) + flor(136, 46, 34, 30) + flor(66, 56, 56, 0) + flor(112, 92, 22, 14) + flor(186, 40, 15, 40) + flor(52, 176, 14, 4)),
    guirnalda: () => svg(300, 70,
      rama([150, 36], [80, 50], [14, 28], 7, 24, 6) + rama([150, 36], [220, 50], [286, 28], 7, 24, 6) +
      flor(118, 40, 17, 10) + flor(182, 40, 17, 30) + flor(150, 34, 27, 0)),
    olivo: () => svg(300, 60, rama([146, 34], [80, 46], [16, 20], 8, 22, 4) + rama([154, 34], [220, 46], [284, 20], 8, 22, 4)),
    ramita: () => svg(110, 150, rama([54, 148], [40, 80], [62, 14], 8, 36, 7)),
    laurel: () => svg(300, 190, rama([146, 180], [20, 170], [22, 24], 12, 28, 6) + rama([154, 180], [280, 170], [278, 24], 12, 28, 6)),
    corona: () => svg(300, 130, `<g fill="none" stroke="var(--hoja)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M70 104L54 40L102 74L150 16L198 74L246 40L230 104Z"/><path d="M72 118H228M92 96Q150 84 208 96"/></g><g fill="var(--hoja)"><circle cx="54" cy="33" r="6"/><circle cx="150" cy="9" r="7"/><circle cx="246" cy="33" r="6"/><path d="M150 50l9 14-9 14-9-14zM106 78l6 9-6 9-6-9zM194 78l6 9-6 9-6-9z"/></g>`),
    pinata: () => svg(300, 150, `<g fill="none" stroke="var(--hoja)" stroke-width="3" stroke-linejoin="round"><circle cx="150" cy="75" r="26"/><path d="${picos(150, 75, 30, 70)}"/></g><path fill="var(--hoja)" d="${picos(150, 75, 8, 18)}"/>`),
    globos: () => { const linea = 'stroke="var(--hoja)" stroke-width="2.5"', hueco = `fill="var(--tarjeta,none)" ${linea}`;
      return svg(300, 150, globo(108, 52, 26, hueco, 150, 148, linea) + globo(192, 52, 26, hueco, 150, 148, linea) + globo(150, 40, 30, hueco, 150, 148, linea)); },
    concha: () => svg(300, 150, `<g fill="none" stroke="var(--hoja)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="${concha(150, 100, 78)}"/><path d="${gajos(150, 100, 78)}"/></g><path fill="var(--hoja)" d="${gota(128, 114, 9)}${gota(150, 124, 11)}${gota(172, 114, 9)}"/>`),
    carriola: () => svg(300, 150, `<g fill="none" stroke="var(--hoja)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M88 66H212A62 50 0 0 1 88 66ZM150 66V8A60 58 0 0 0 90 66M150 66L108 25M212 66L234 40Q239 34 248 36"/><path d="M118 111L112 122M182 111L188 122"/><circle cx="110" cy="133" r="12"/><circle cx="190" cy="133" r="12"/></g><path fill="var(--hoja)" d="${estrella(184, 34, 12)}${estrella(208, 14, 7)}${estrella(150, 90, 9)}"/>`),
    birrete: () => svg(300, 140, `<g fill="none" stroke="var(--hoja)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M150 14L244 52L150 90L56 52Z"/><path d="M96 70V104Q150 132 204 104V70M150 52L226 68V104"/></g><path fill="var(--hoja)" d="M226 100l7 24h-14z"/><circle fill="var(--hoja)" cx="150" cy="52" r="5"/>`),
    confeti: () => svg(260, 230, serpentina("M-6 96q22-16 34 4t30 6 26 14 22 20", 1) + serpentina("M96 -6q-14 20 6 32t10 30 24 20 26 14", 2) + confeti(64)),
    manojo: () => { const hilo = 'stroke="var(--centro)" stroke-width="1.6"', g = (x, y, t, v) => globo(x, y, t, `fill="var(--petalo${v})"`, 214, 232, hilo);
      return svg(260, 230, g(116, 126, 25, 3) + g(226, 62, 28, 1) + g(150, 74, 31, 2) + g(190, 112, 34, 1) + g(238, 128, 27, 3) + g(148, 158, 22, 2)); },
    luna: () => svg(260, 230, `<path class="centro" d="M96 26A50 50 0 1 0 128 106A42 42 0 0 1 96 26Z"/>` + nube(18, 104, 1.05, "p1") + nube(136, 34, .74, "p2") +
      `<path class="centro" d="${estrella(158, 20, 9)}${estrella(40, 178, 8)}${estrella(150, 112, 7)}${estrella(228, 96, 6)}${estrella(28, 24, 6)}"/>`),
    nubes: () => svg(260, 230, nube(120, 128, 1.35, "p2") + nube(28, 178, 1, "p3") + nube(150, 172, 1.2, "p1") +
      `<path class="centro" d="${estrella(222, 92, 10)}${estrella(118, 132, 7)}${estrella(178, 104, 6)}${estrella(40, 158, 6)}"/>`),
    banderines: () => svg(300, 70, `<path d="M6 10Q150 62 294 10" fill="none" stroke="var(--centro,var(--hoja))" stroke-width="2"/>` + Array.from({ length: 9 }, (_, i) => {
      const t = (i + .7) / 9.4, x = 6 + 288 * t, y = 10 + 104 * t * (1 - t), giro = Math.atan2(104 * (1 - 2 * t), 288) * 180 / Math.PI;
      return `<path class="p${1 + i % 3}" d="M-12 0H12L0 25Z" transform="translate(${r(x)} ${r(y)}) rotate(${r(giro)})"/>`;
    }).join("")),
    remate: () => svg(160, 20, `<path class="tallo" d="M4 10H62M98 10H156"/><path class="hoja" d="M80 1L89 10L80 19L71 10Z"/><path class="hoja" d="M64 6.5L67.5 10L64 13.5L60.5 10ZM96 6.5L99.5 10L96 13.5L92.5 10Z"/>`)
  };

  /* ---- Iconos de línea ---- */
  const trazos = {
    iglesia: '<path d="M12 2v5M10 4h4M6 21v-8l6-6 6 6v8M3 21h18M10 21v-4a2 2 0 0 1 4 0v4M12 12.5v.01"/>',
    copas: '<path d="M8.5 3l-5 1.5 1.2 5a3 3 0 0 0 5.8-1.7zM7.7 11.7L9.5 19M7 20l5-1.5M15.5 3l5 1.5-1.2 5a3 3 0 0 1-5.8-1.7zM16.3 11.7L14.5 19M17 20l-5-1.5"/>',
    globo: '<ellipse cx="12" cy="8.8" rx="5.5" ry="6.5"/><path d="M12 15.300l-1.500 2h3zM12 17.300c0 2-1.800 2-1.300 4.200"/>',
    pastel: '<path d="M3.500 20.500h17M5 20.500v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M5 16c1.200 1.500 2.300 1.500 3.500 0s2.300-1.500 3.500 0 2.300 1.500 3.500 0 2.300-1.500 3.500 0M12 12.500V8.500M12 5.500v.01"/>',
    birrete: '<path d="M12 5L2.500 9.500 12 14l9.500-4.500zM6.500 11.500V16c3 2.600 8 2.600 11 0v-4.500M21.500 9.500V15"/>',
    mapa: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 2.5V7M16 2.5V7"/>',
    compartir: '<path d="M12 15V3M7.5 7L12 2.5 16.5 7M5 12v7a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7"/>',
    musica: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    colores: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.6-2.2-.5-1.5.4-2.8 2-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10z"/><path d="M7.5 12.5v.01M9.5 8v.01M14.5 7.5v.01M17.5 11v.01" stroke-width="2.6"/>',
    regalo: '<path d="M4 11.5h16V20.5H4zM3 7.5h18v4H3zM12 7.5v13M12 7.5C10 3 5.5 3 6 5.5c.3 1.5 3 2 6 2zM12 7.5c2-4.5 6.5-4.5 6-2-.3 1.5-3 2-6 2z"/>',
    bolsa: '<path d="M5 8h14l1 12.5H4zM8.5 10.5V6.5a3.5 3.5 0 0 1 7 0v4"/>',
    sobre: '<rect x="3" y="5.5" width="18" height="13.5" rx="1.5"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
    whatsapp: '<path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l.7-1.7-2-1-1 .9c-1-.5-1.9-1.4-2.4-2.4l.9-1-1-2z"/>'
  };
  const icono = n => `<svg class="icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${trazos[n] || ""}</svg>`;

  /* ---- Escenas de la galería de ejemplo ----
     e1 cielo, e2 medio, e3 profundo, e4 luz, e5 metal */
  const f = v => `fill="var(--${v})"`, l = (v, w = 3) => `fill="none" stroke="var(--${v})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const escena = c => `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="200" ${f("e1")}/>${c}</svg>`;
  const luces = (y, n) => Array.from({ length: n }, (_, i) => {
    const t = (i + .5) / n, cy = y + 4 * 26 * t * (1 - t);
    return `<circle cx="${r(t * 200)}" cy="${r(cy + 5)}" r="3.4" ${f("e4")}/>`;
  }).join("");
  const bodas = [
    ["Arco de flores al atardecer", () => escena(
      `<circle cx="100" cy="98" r="40" ${f("e4")}/><path d="M0 128Q50 104 104 126T200 116V200H0Z" ${f("e2")}/><path d="M0 150Q70 130 130 150T200 146V200H0Z" ${f("e3")}/>
       <path d="M56 162V88a44 44 0 0 1 88 0V162" ${l("e5", 4)}/>
       ${rama([56, 120], [52, 60], [92, 42], 6, 15, 4)}${rama([144, 120], [148, 60], [108, 42], 6, 15, 4)}
       ${flor(58, 92, 13, 5)}${flor(66, 64, 17, 20)}${flor(92, 44, 14, 0)}${flor(136, 66, 15, 12)}${flor(114, 46, 11, 30)}${flor(144, 96, 11, 8)}${flor(55, 116, 9, 8)}`)],
    ["Anillos", () => escena(
      `<circle cx="100" cy="108" r="76" ${f("e4")} opacity=".5"/><circle cx="78" cy="118" r="38" ${l("e5", 7)}/><circle cx="122" cy="118" r="38" ${l("e3", 7)}/><path d="M91 82A38 38 0 0 1 113 104" ${l("e5", 7)}/>
       <path d="M64 58h28l8 10-22 18-22-18z" ${f("e4")} stroke="var(--e5)" stroke-width="2.5" stroke-linejoin="round"/><path d="M56 68h44M72 58l6 28 6-28" ${l("e5", 2)}/>`)],
    ["Brindis", () => escena(
      `<g transform="rotate(-14 70 110)"><path d="M46 44h44l-5 46a17 17 0 0 1-34 0z" ${f("e4")}/><path d="M49 66h38l-3 24a16 16 0 0 1-32 0z" ${f("e5")}/><path d="M68 108v48M50 158h36" ${l("e3", 4)}/></g>
       <g transform="rotate(14 130 110)"><path d="M110 44h44l-5 46a17 17 0 0 1-34 0z" ${f("e4")}/><path d="M113 66h38l-3 24a16 16 0 0 1-32 0z" ${f("e5")}/><path d="M132 108v48M114 158h36" ${l("e3", 4)}/></g>
       <path d="M100 34V18M84 36L76 22M116 36l8-14" ${l("e3", 3)}/>`)],
    ["Parroquia", () => escena(
      `<circle cx="154" cy="46" r="18" ${f("e4")}/><path d="M30 200V96h30v104M140 200V96h30v104" ${f("e2")}/><path d="M26 96l19-32 19 32zM136 96l19-32 19 32z" ${f("e3")}/>
       <path d="M56 200V112q44-46 88 0v88z" ${f("e2")}/><path d="M72 92a28 28 0 0 1 56 0z" ${f("e3")}/><path d="M100 64V44M92 51h16M45 64V52M155 64V52" ${l("e3", 3)}/>
       <path d="M86 200v-32a14 14 0 0 1 28 0v32z" ${f("e3")}/><circle cx="100" cy="126" r="11" ${f("e4")}/><path d="M38 128v-10a7 7 0 0 1 14 0v10zM148 128v-10a7 7 0 0 1 14 0v10z" ${f("e4")}/>`)],
    ["Cena bajo las luces", () => escena(
      `<path d="M0 30Q100 82 200 30M0 66Q100 118 200 66" ${l("e3", 1.5)}/>${luces(30, 9)}${luces(66, 8)}
       <path d="M24 146h152v54H24z" ${f("e4")}/><path d="M24 146h152v9H24z" ${f("e5")}/><path d="M92 146l3-20h10l3 20z" ${f("e3")}/>
       ${rama([100, 128], [84, 116], [66, 122], 3, 14, 4)}${rama([100, 128], [116, 116], [134, 122], 3, 14, 4)}${flor(88, 118, 11, 0)}${flor(112, 118, 11, 20)}${flor(100, 108, 14, 8)}
       <path d="M50 146v-22M150 146v-22" ${l("e3", 4)}/><circle cx="50" cy="117" r="4" ${f("e4")}/><circle cx="150" cy="117" r="4" ${f("e4")}/>`)],
    ["Pastel de bodas", () => escena(
      `<circle cx="100" cy="100" r="78" ${f("e2")} opacity=".45"/><path d="M48 128h104v36H48zM62 94h76v34H62zM76 62h48v32H76z" ${f("e4")}/><path d="M48 128h104M62 94h76M76 62h48" ${l("e5", 3)}/>
       <path d="M36 166h128M100 168v18M74 188h52" ${l("e3", 5)}/>${flor(100, 52, 17, 0)}${flor(72, 97, 12, 10)}${flor(134, 128, 14, 24)}${hoja(84, 98, 16, 5, 20)}${hoja(120, 130, 16, 5, 165)}${hoja(114, 50, 15, 5, -10)}${hoja(86, 50, 15, 5, 190)}`)]
  ];

  /* Escenas de los demás eventos. La piñata, el ponche, el farol, los globos y
     el osito llevan colores fijos porque se ven igual en cualquier paleta. */
  const FIESTA = ["#d3262a", "#e8a21c", "#1d7a50", "#d6407f", "#2f62b8", "#ef7a1f", "#7a4bb5"];
  const [arco, , brindis, parroquia, cena, pastel] = bodas;
  const corona = ["Corona", () => escena(
    `<circle cx="100" cy="100" r="74" ${f("e4")} opacity=".6"/><path d="M48 138L36 72L74 104L100 52L126 104L164 72L152 138Z" ${f("e5")}/><path d="M48 146H152V158H48Z" ${f("e3")}/>
     <circle cx="36" cy="66" r="7" ${f("e3")}/><circle cx="100" cy="45" r="8" ${f("e3")}/><circle cx="164" cy="66" r="7" ${f("e3")}/>`)];
  const pinata = ["Piñata", () => escena(
    `<path d="M100 0V60" ${l("e5", 4)}/>${FIESTA.map((c, i) => `<path transform="rotate(${r(i * 360 / 7)} 100 104)" d="M82 74L100 22L118 74Z" fill="${c}"/>`).join("")}
     <circle cx="100" cy="104" r="36" fill="${FIESTA[0]}"/><circle cx="100" cy="104" r="24" fill="${FIESTA[1]}"/><circle cx="100" cy="104" r="12" fill="#fff"/>`)];
  const ponche = ["Ponche", () => escena(
    `<path d="M52 82H140V134A32 32 0 0 1 108 166H84A32 32 0 0 1 52 134Z" fill="#a5522d"/><path d="M140 96H156A18 18 0 0 1 156 134H140" fill="none" stroke="#a5522d" stroke-width="11"/>
     <ellipse cx="96" cy="82" rx="44" ry="13" fill="#d3262a"/><circle cx="82" cy="80" r="8" fill="#ffb21c"/><circle cx="106" cy="83" r="7" fill="#ffd15c"/><path d="M56 112H136" stroke="#ffd15c" stroke-width="6"/>
     <path d="M78 56Q68 42 80 28M102 56Q92 40 104 24" ${l("e4", 5)}/>`)];
  const farol = ["Farol", () => escena(
    `<path d="M100 0V34" ${l("e3", 4)}/><circle cx="100" cy="104" r="72" fill="#ffd15c" opacity=".45"/><path d="M70 56H130L142 76H58ZM66 150H134V162H66Z" ${f("e3")}/><path d="M62 78H138L128 150H72Z" fill="#fff3c4"/>
     <path d="M100 98Q118 122 100 140Q82 122 100 98Z" fill="#ef7a1f"/><path d="M62 78L72 150H128L138 78M100 78V96" ${l("e3", 5)}/>`)];
  const globos = colores => ["Globos", () => escena([[58, 84, 25], [146, 78, 26], [100, 58, 30], [74, 122, 22], [128, 116, 24]].map(([x, y, t], i) =>
    globo(x, y, t, `fill="${colores[i]}"`, 100, 204, 'stroke="var(--e5)" stroke-width="2"')).join(""))];
  const velas = ["Pastel con velas", () => escena(
    `<circle cx="100" cy="98" r="76" ${f("e4")} opacity=".5"/><path d="M44 118H156V166H44ZM64 78H136V118H64Z" ${f("e4")}/>
     <path d="M44 118H156V130q-9 12-18.700 0q-9 12-18.700 0q-9 12-18.600 0q-9 12-18.700 0q-9 12-18.700 0q-9 12-18.600 0ZM64 78H136V88q-9 11-18 0q-9 11-18 0q-9 11-18 0q-9 11-18 0Z" ${f("e3")}/>
     <path d="M80 78V56M100 78V50M120 78V56" ${l("e5", 5)}/><path d="${gota(80, 38, 8)}${gota(100, 32, 8)}${gota(120, 38, 8)}" fill="#ef7a1f"/><path d="M32 168H168" ${l("e5", 5)}/>`)];
  const regalo = ["Regalo", () => escena(
    `<circle cx="100" cy="106" r="76" ${f("e4")} opacity=".5"/><path d="M50 98H150V168H50Z" ${f("e3")}/><path d="M42 76H158V100H42Z" ${f("e2")}/><path d="M90 76H110V168H90Z" ${f("e5")}/>
     <path d="M100 76C86 38 48 40 56 60c5 12 26 16 44 16ZM100 76C114 38 152 40 144 60c-5 12-26 16-44 16Z" ${l("e5", 7)}/>`)];
  const agua = ["Concha y agua", () => escena(
    `<circle cx="100" cy="96" r="78" ${f("e4")} opacity=".45"/><path d="${concha(100, 122, 74)}" ${f("e4")} stroke="var(--e5)" stroke-width="3" stroke-linejoin="round"/><path d="${gajos(100, 122, 74)}" ${l("e5", 2.5)}/>
     <path d="${gota(74, 134, 11)}${gota(100, 144, 14)}${gota(126, 134, 11)}" fill="#6fa9cf"/>`)];
  const cirio = ["Vela", () => escena(
    `<circle cx="100" cy="66" r="52" ${f("e4")} opacity=".65"/><path d="M80 78H120V172H80Z" ${f("e4")}/><path d="M100 98V136M88 110H112" ${l("e5", 5)}/><path d="M100 78V68" ${l("e3", 3)}/><path d="${gota(100, 36, 16)}" fill="#f2a43a"/>
     ${rama([96, 172], [66, 170], [34, 150], 4, 18, 5)}${rama([104, 172], [134, 170], [166, 150], 4, 18, 5)}${flor(78, 172, 15, 0)}${flor(122, 172, 15, 20)}${flor(100, 176, 18, 8)}`)];
  const osito = ["Osito", () => escena(
    `<circle cx="100" cy="104" r="82" ${f("e4")} opacity=".55"/><g fill="#b5794a"><circle cx="54" cy="60" r="22"/><circle cx="146" cy="60" r="22"/><circle cx="100" cy="98" r="58"/></g><g fill="#e8c39a"><circle cx="54" cy="60" r="11"/><circle cx="146" cy="60" r="11"/><ellipse cx="100" cy="116" rx="28" ry="22"/></g>
     <g fill="#3b2418"><circle cx="78" cy="88" r="5.500"/><circle cx="122" cy="88" r="5.500"/><ellipse cx="100" cy="107" rx="9" ry="6.500"/></g><path d="M100 113V121M88 121Q94 128 100 121Q106 128 112 121" fill="none" stroke="#3b2418" stroke-width="3" stroke-linecap="round"/>
     <path d="M100 166L64 148V184ZM100 166L136 148V184Z" ${f("e3")}/><circle cx="100" cy="166" r="9" ${f("e5")}/>`)];
  const carriola = ["Carriola", () => escena(
    `<circle cx="100" cy="100" r="78" ${f("e4")} opacity=".5"/><path d="M98 92V34A58 58 0 0 0 40 92Z" ${f("e2")}/><path d="M38 92H160A61 50 0 0 1 38 92Z" ${f("e3")}/><path d="M98 92L57 51M98 92V34M160 92L176 66" ${l("e5", 4)}/>
     <circle cx="68" cy="158" r="15" ${f("e4")} stroke="var(--e5)" stroke-width="5"/><circle cx="130" cy="158" r="15" ${f("e4")} stroke="var(--e5)" stroke-width="5"/><path d="${estrella(136, 50, 12)}${estrella(160, 34, 8)}${estrella(99, 116, 13)}" ${f("e5")}/>`)];
  const birrete = ["Birrete", () => escena(
    `<circle cx="100" cy="100" r="78" ${f("e4")} opacity=".5"/><path d="M58 96V134Q100 160 142 134V96Z" ${f("e2")}/><path d="M100 50L180 86L100 122L20 86Z" ${f("e3")}/><path d="M100 86L160 100V134" ${l("e5", 4)}/><path d="M160 128l9 30h-18z" ${f("e5")}/><circle cx="100" cy="86" r="5" ${f("e5")}/>
     <path d="${estrella(38, 44, 9)}${estrella(160, 40, 11)}${estrella(100, 26, 7)}" ${f("e5")}/>`)];
  const diploma = ["Diploma", () => escena(
    `<circle cx="100" cy="100" r="78" ${f("e2")} opacity=".45"/><g transform="rotate(-14 100 96)"><path d="M34 66H166V126H34Z" ${f("e4")}/><ellipse cx="34" cy="96" rx="11" ry="30" ${f("e4")} stroke="var(--e5)" stroke-width="3"/><ellipse cx="166" cy="96" rx="11" ry="30" ${f("e5")}/><path d="M58 84H92M58 98H86M58 112H92M116 84H146M122 98H146M116 112H146" ${l("e5", 3)}/><path d="M98 66H112V126H98Z" ${f("e3")}/></g>
     <path d="M100 116L84 164L102 152L118 166L112 116Z" ${f("e3")}/><circle cx="106" cy="104" r="19" ${f("e5")}/><path d="${estrella(106, 104, 11)}" ${f("e4")}/>`)];
  const PASTELES = ["#f6b8cd", "#a9d5ee", "#f9dc8e", "#b9e0cb", "#cfbdea"];
  const escenas = {
    boda: bodas,
    xv: [arco, corona, brindis, parroquia, cena, ["Pastel", pastel[1]]],
    cumple: [globos([FIESTA[5], FIESTA[4], FIESTA[3], FIESTA[2], FIESTA[1]]), velas, regalo, brindis, cena, pinata],
    bautizo: [arco, agua, cirio, parroquia, cena, ["Pastel", pastel[1]]],
    baby: [osito, globos(PASTELES), carriola, regalo, cena, ["Pastel", pastel[1]]],
    graduacion: [birrete, diploma, brindis, globos(["#c9a24a", "#23386e", "#e8c872", "#8b1e35", "#1d6b45"]), cena, regalo],
    posada: [pinata, ponche, brindis, parroquia, cena, farol]
  };

  // Las piezas las usa también decoraciones.js
  return { icono, composiciones, escenas, piezas: { flor, hoja, rama, estrella, concha, gajos, gota, nube, globo, svg, FIESTA } };
})();
