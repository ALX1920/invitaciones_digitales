/* =========================================================
   DECORACIONES para elegir en los paquetes Medio y Premium.
   Al final está la lista de cada evento: la primera es con la que
   nace la muestra. Los colores salen de la paleta de cada diseño.
   ========================================================= */
const DECORACIONES = (() => {
  const { flor, hoja, rama, estrella, concha, gajos, gota, nube, globo, svg, FIESTA } = ADORNOS.piezas;
  const r = n => Math.round(n * 10) / 10;
  const P1 = 'class="p1"', P2 = 'class="p2"', P3 = 'class="p3"', ORO = 'class="centro"';
  const linea = (color, ancho) => `fill="none" stroke="var(--${color})" stroke-width="${ancho}" stroke-linecap="round" stroke-linejoin="round"`;

  /* ---- Piezas: se dibujan en un cuadro de -50 a 50 y se acomodan con poner() ---- */
  const poner = (dibujo, x, y, t, giro = 0, espejo = false) => `<g transform="translate(${r(x)} ${r(y)}) rotate(${giro}) scale(${espejo ? -r(t * 2) / 100 : r(t * 2) / 100} ${r(t * 2) / 100})">${dibujo}</g>`;
  const CORAZON = "M0 44C-64 4 -50 -42 -22 -42C-9 -42 0 -32 0 -20C0 -32 9 -42 22 -42C50 -42 64 4 0 44Z";
  const DESTELLO = "M0 -50Q6 -6 50 0Q6 6 0 50Q-6 6 -50 0Q-6 -6 0 -50Z";
  const corazon = i => `<path ${[P3, P2, P3, P1][i % 4]} d="${CORAZON}"/><path d="M-32 -14Q-32 -28 -20 -30" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>`;
  const destello = i => `<path ${[ORO, P3, P2][i % 3]} d="${DESTELLO}"/>`;
  const lucero = i => `<path ${[P3, ORO, P2][i % 3]} d="${estrella(0, 0, 50)}"/>`;
  const punto = i => `<circle ${[P3, ORO, P2][i % 3]} r="30"/>`;
  const mariposa = i => {
    const [a, b] = [[P3, P2], [P2, P3]][i % 2];
    const ala = `<path ${a} d="M0 -2C-12 -42 -50 -50 -49 -22C-48 -4 -22 6 0 4Z"/><path ${b} d="M0 4C-20 4 -42 14 -34 34C-26 50 -6 30 0 10Z"/><circle ${P1} cx="-31" cy="-20" r="7"/><circle ${P1} cx="-22" cy="25" r="5"/>`;
    return `${ala}<g transform="scale(-1 1)">${ala}</g><ellipse ${ORO} cy="3" rx="3.500" ry="21"/><path d="M0 -16Q-3 -34 -14 -40M0 -16Q3 -34 14 -40" ${linea("centro", 2.5)}/>`;
  };
  const corona = () => `<path ${ORO} d="M-42 24L-50 -20L-24 2L0 -36L24 2L50 -20L42 24Z"/><path ${P3} d="M-42 29H42V40H-42Z"/><g ${P3}><circle cx="-50" cy="-24" r="6"/><circle cy="-41" r="7"/><circle cx="50" cy="-24" r="6"/><path d="M0 -8l8 12-8 12-8-12z"/></g>`;
  const joya = i => `<path ${i % 2 ? P2 : P3} d="M-28 -34H28L50 -8L0 44L-50 -8Z"/><path d="M-50 -8H50M-28 -34L-16 -8L0 44L16 -8L28 -34M-16 -8L0 -34L16 -8" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linejoin="round"/>`;
  const paloma = () => `<g ${linea("petalo3", 2.5)}><path style="fill:var(--petalo2)" d="M4 -6C6 -28 20 -42 38 -46C40 -26 32 -8 16 2Z"/>
    <path style="fill:var(--petalo1)" d="M-50 20L-30 4C-16 -8 2 -8 14 -8C20 -18 36 -18 40 -7L50 -3L40 1C38 18 20 28 0 25C-12 23 -20 16 -30 16Z"/>
    <path style="fill:var(--petalo1)" d="M14 0C-2 4 -16 -6 -20 -22C-22 -32 -20 -42 -14 -50C2 -42 16 -22 14 0Z"/><path d="M-12 -36C-6 -24 0 -14 6 -8M-17 -22C-10 -14 -4 -8 2 -5"/></g><circle cx="31" cy="-8" r="2.500" fill="var(--fuerte,#3b2418)"/>
    <path d="M49 -2Q54 8 50 20" ${linea("hoja", 2)}/>${hoja(52, 6, 13, 4, 20)}${hoja(52, 10, 13, 4, 150)}${hoja(50, 18, 13, 4, 50)}`;
  const anillos = () => `<circle cx="-19" cy="14" r="27" ${linea("petalo3", 7)}/><circle cx="19" cy="14" r="27" ${linea("petalo1", 7)}/><path d="M-9 -11A27 27 0 0 1 6 4" ${linea("petalo3", 7)}/><path ${P2} d="M-32 -42H-6L2 -32L-19 -12L-40 -32Z"/><path d="M-40 -32H2M-26 -42L-19 -12L-12 -42" ${linea("petalo1", 1.8)}/>`;
  const espiga = () => `<path d="M0 50V-30" ${linea("centro", 2)}/>${Array.from({ length: 5 }, (_, i) => hoja(1, 20 - i * 13, 19, 4.6, -52, "centro") + hoja(-1, 20 - i * 13, 19, 4.6, -128, "centro")).join("")}${hoja(0, -34, 18, 4.6, -90, "centro")}<path d="M-7 -36L-12 -52M7 -36L12 -52M0 -50V-60" ${linea("centro", 1.2)}/>`;
  const venera = i => `<path d="${concha(0, 34, 66)}" style="fill:var(--petalo${i % 2 ? 1 : 2})" stroke="var(--petalo3)" stroke-width="3" stroke-linejoin="round"/><path d="${gajos(0, 34, 66)}" ${linea("petalo3", 2.5)}/>`;
  const cirio = () => `<circle ${P2} cy="-34" r="16" opacity=".4"/><path ${P2} d="M-12 -14H12V48H-12Z"/><path d="M0 4V32M-7 13H7" ${linea("petalo1", 4)}/><path ${P3} d="${gota(0, -50, 14)}"/><path d="M0 -22V-14" ${linea("petalo1", 2)}/>${rama([-12, 48], [-30, 48], [-48, 30], 4, 14, 4)}${rama([12, 48], [30, 48], [48, 30], 4, 14, 4)}`;
  /* El osito y la piñata llevan sus colores de siempre en Medio y dorados en Premium */
  const osito = (c = ["#b5794a", "#e8c39a", "#3b2418"]) => `<g fill="${c[0]}"><circle cx="-34" cy="-32" r="15"/><circle cx="34" cy="-32" r="15"/><circle r="42"/></g><g fill="${c[1]}"><circle cx="-34" cy="-32" r="7.500"/><circle cx="34" cy="-32" r="7.500"/><ellipse cy="13" rx="20" ry="16"/></g>
    <g fill="${c[2]}"><circle cx="-16" cy="-8" r="4"/><circle cx="16" cy="-8" r="4"/><ellipse cy="6" rx="6.500" ry="4.500"/></g><path d="M0 10V16M-9 16Q-4 22 0 16Q4 22 9 16" fill="none" stroke="${c[2]}" stroke-width="2.400" stroke-linecap="round"/>`;
  const ositoEntero = () => `<g fill="#b5794a"><ellipse cx="0" cy="72" rx="38" ry="40"/><ellipse cx="-34" cy="56" rx="12" ry="22" transform="rotate(28 -34 56)"/><ellipse cx="34" cy="56" rx="12" ry="22" transform="rotate(-28 34 56)"/><circle cx="-28" cy="104" r="17"/><circle cx="28" cy="104" r="17"/></g><g fill="#e8c39a"><ellipse cx="0" cy="76" rx="23" ry="26"/><circle cx="-28" cy="104" r="9"/><circle cx="28" cy="104" r="9"/></g>${osito()}<g ${P3}><path d="M0 42L-24 30V56ZM0 42L24 30V56Z"/><circle cy="43" r="6"/></g>`;
  const pinata = (c = FIESTA, centro = [FIESTA[0], FIESTA[1], "#fff"]) => c.map((color, i) => `<path transform="rotate(${r(i * 360 / c.length)})" d="M-11 -18L0 -50L11 -18Z" fill="${color}"/>`).join("") + [24, 16, 8].map((n, i) => `<circle r="${n}" fill="${centro[i]}"/>`).join("");
  const regalo = i => { const [a, b, c] = [[P1, P2, P3], [P3, P1, P2], [P2, P3, P1]][i % 3];
    return `<path ${a} d="M-40 -8H40V48H-40Z"/><path ${b} d="M-46 -22H46V-4H-46Z"/><path ${c} d="M-8 -22H8V48H-8Z"/><path d="M0 -22C-10 -50 -36 -48 -30 -33C-26 -24 -12 -22 0 -22ZM0 -22C10 -50 36 -48 30 -33C26 -24 12 -22 0 -22Z" fill="none" stroke="var(--petalo${[3, 2, 1][i % 3]})" stroke-width="6" stroke-linejoin="round"/>`; };
  const pastel = () => `<path ${P2} d="M-46 12H46V46H-46Z"/><path ${P1} d="M-46 12H46V22q-7.700 10-15.300 0q-7.700 10-15.300 0q-7.700 10-15.400 0q-7.700 10-15.300 0q-7.700 10-15.300 0q-7.700 10-15.400 0Z"/><path ${P3} d="M-30 -16H30V12H-30Z"/><path ${P1} d="M-30 -16H30V-7q-7.500 9-15 0q-7.500 9-15 0q-7.500 9-15 0q-7.500 9-15 0Z"/>
    <path d="M-16 -16V-32M0 -16V-36M16 -16V-32" ${linea("petalo2", 5)}/><path ${ORO} d="${gota(-16, -47, 6)}${gota(0, -51, 6)}${gota(16, -47, 6)}"/><path d="M-50 47H50" ${linea("centro", 4)}/>`;
  const caramelo = i => { const [a, b] = [[P1, P2], [P3, P1], [P2, P3]][i % 3]; return `<path ${b} d="M-20 0L-50 -20V20ZM20 0L50 -20V20Z"/><circle ${a} r="25"/><path d="M-12 -20Q4 0 -12 20M8 -23Q22 0 8 23" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>`; };
  const paleta = i => `<path d="M0 6V50" ${linea("centro", 5)}/><circle ${[P1, P3, P2][i % 3]} cy="-16" r="32"/><path d="M0 -16C4 -24 14 -16 8 -7C0 4 -18 -4 -14 -21C-9 -40 20 -38 22 -14" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="5.500" stroke-linecap="round"/>`;
  const birrete = i => `<path ${P3} d="M-24 -2V20Q0 36 24 20V-2Z"/><path ${i % 2 ? P3 : P1} d="M0 -30L50 -8L0 14L-50 -8Z"/><path d="M0 -8L38 0V22" ${linea(i % 2 ? "petalo1" : "petalo2", 3)}/><path class="${i % 2 ? "p1" : "p2"}" d="M38 18l6 20h-12z"/><circle class="${i % 2 ? "p1" : "p2"}" cy="-8" r="3.500"/>`;
  const diploma = () => `<g transform="rotate(-12)"><path d="M-44 -22H44V22H-44Z" fill="#fffdf4" stroke="var(--petalo2)" stroke-width="2.500"/><ellipse cx="-44" rx="7" ry="22" fill="#fffdf4" stroke="var(--petalo2)" stroke-width="2.500"/><ellipse ${P2} cx="44" rx="7" ry="22"/><path d="M-28 -9H-10M-28 1H-14M-28 11H-10M18 -9H32M20 1H32M18 11H32" ${linea("petalo2", 2.5)}/><path ${P1} d="M-3 -22H7V22H-3Z"/></g><path ${P1} d="M-4 10L-14 44L-2 36L10 46L8 10Z"/><circle ${P2} cx="2" cy="4" r="13"/><path ${P1} d="${estrella(2, 4, 8)}"/>`;
  const cuerpoCampana = `<path ${P3} d="M0 -38C-26 -38 -28 -8 -30 8C-32 22 -42 26 -42 32H42C42 26 32 22 30 8C28 -8 26 -38 0 -38Z"/><circle ${P1} cy="38" r="8"/><path d="M-31 14H31" ${linea("petalo1", 4)}/>`;
  const campana = () => `${cuerpoCampana}<circle cy="-43" r="6" ${linea("petalo1", 4)}/>`;
  const farol = (vidrio = "#fff3c4", llama = "#ef7a1f") => `<path d="M-12 -38A12 12 0 0 1 12 -38" ${linea("petalo1", 4)}/><path ${P1} d="M-20 -38H20L30 -24H-30ZM-24 38H24V48H-24Z"/><path d="M-28 -24H28L22 38H-22Z" fill="${vidrio}"/><path d="M0 -6Q14 12 0 26Q-14 12 0 -6Z" fill="${llama}"/><path d="M-28 -24L-22 38H22L28 -24Z" ${linea("petalo1", 4)}/>`;
  const jarro = i => { const b = i % 2 ? "#8a3f22" : "#a5522d"; return `<path d="M26 -8H34A14 14 0 0 1 34 22H24" fill="none" stroke="${b}" stroke-width="8"/><path d="M-32 -22H32V16A26 26 0 0 1 6 42H-6A26 26 0 0 1 -32 16Z" fill="${b}"/><ellipse cy="-22" rx="32" ry="9" fill="#d3262a"/><circle cx="-10" cy="-24" r="6" fill="#ffb21c"/><circle cx="9" cy="-21" r="5" fill="#ffd15c"/><path d="M-31 2q8 8 15.500 0t15.500 0 15.500 0 15.500 0" ${linea("centro", 4)}/>`; };
  const nochebuena = (radio = 50) => Array.from({ length: 6 }, (_, i) => hoja(0, 0, radio, radio * .27, i * 60, "p1")).join("") + Array.from({ length: 6 }, (_, i) => hoja(0, 0, radio * .72, radio * .21, i * 60 + 30, "p2")).join("") + `<g ${P3}>${[0, 72, 144, 216, 288].map(a => `<circle cx="${r(Math.cos(a * Math.PI / 180) * radio * .11)}" cy="${r(Math.sin(a * Math.PI / 180) * radio * .11)}" r="${radio * .07}"/>`).join("")}</g>`;
  const copa = `<path ${P2} d="M-17 -46H17L13 -4A13 13 0 0 1 -13 -4Z" opacity=".45"/><path ${P3} d="M-15.500 -28H15.500L13 -4A13 13 0 0 1 -13 -4Z"/><path d="M-17 -46L-13 -4A13 13 0 0 0 13 -4L17 -46ZM0 9V44M-14 45H14" ${linea("petalo1", 3)}/>`;
  const copas = () => `<g transform="translate(-21 4) rotate(13)">${copa}</g><g transform="translate(21 4) rotate(-13)">${copa}</g>`;
  const luna = () => `<path ${P3} d="M10 -46A46 46 0 1 0 44 22A38 38 0 0 1 10 -46Z"/><path ${P2} d="${estrella(26, -10, 14)}${estrella(44, -36, 8)}"/>`;
  const piecito = `<path d="M-15 -10C-17 8 -8 14 -10 28C-12 44 14 46 14 28C14 12 20 2 17 -12C14 -24 -13 -24 -15 -10Z"/><circle cx="-15" cy="-30" r="7.500"/><circle cx="-2" cy="-35" r="5.500"/><circle cx="8" cy="-34" r="5"/><circle cx="16" cy="-29" r="4.500"/><circle cx="22" cy="-22" r="4"/>`;
  const huellas = () => `<g ${P3} transform="translate(-25 0) rotate(-10) scale(.95)">${piecito}</g><g ${P3} transform="translate(25 0) rotate(10) scale(-.95 .95)">${piecito}</g>`;
  const belen = () => `<path ${P1} d="${DESTELLO}" transform="translate(0 -14) rotate(45) scale(.62)"/><path ${P3} d="M0 -56Q5 -20 38 -14Q5 -8 0 56Q-5 -8 -38 -14Q-5 -20 0 -56Z"/><circle ${P2} cy="-14" r="6"/>`;
  const farolito = () => `<path ${ORO} d="M-9 -46H9V-30H-9Z"/><circle r="32" fill="#ffe9a8" stroke="var(--centro)" stroke-width="5"/>`;

  /* ---- Esquinas del Medio (260 x 230). La de abajo va en espejo, con las piezas derechas ---- */
  const LUGARES = [[56, 60, 37, -12], [138, 42, 26, 10], [42, 146, 26, 9], [114, 108, 17, -8], [208, 36, 18, 14], [38, 212, 17, -10], [178, 88, 9, 6], [90, 172, 9, 12], [244, 74, 6, 0], [98, 26, 6, 0], [18, 104, 6, 0]];
  const esparcir = (grandes, chicas, abajo) => () => svg(260, 230, LUGARES.map(([x, y, t, giro], i) => {
    const lista = t > 9 ? grandes : chicas;
    return poner(lista[i % lista.length](i), abajo ? 260 - x : x, abajo ? 230 - y : y, t, abajo ? -giro : giro, abajo);
  }).join(""));
  const regadas = (grandes, chicas = [punto]) => ({ arriba: esparcir(grandes, chicas), abajo: esparcir(grandes, chicas, true), recto: true });

  const follaje = () => svg(260, 230, rama([20, 20], [140, 10], [252, 58], 9, 42, 11) + rama([20, 20], [10, 120], [58, 226], 9, 42, 11) +
    rama([30, 30], [120, 60], [176, 130], 7, 36, 9, "hoja2") + rama([20, 30], [70, 120], [118, 178], 6, 32, 8, "hoja2") + rama([60, 10], [150, -6], [210, 4], 5, 28, 7, "hoja2") +
    [[84, 58, 6], [122, 92, 5], [60, 104, 5], [160, 48, 5], [44, 160, 5], [148, 118, 4], [96, 150, 4]].map(([x, y, t]) => `<circle ${P3} cx="${x}" cy="${y}" r="${t}"/>`).join(""));
  /* Focos sobre una curva que cuelga entre dos puntos */
  const colgar = ([x0, y0], [x1, y1], cae, n, dibujar) => `<path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + cae * 2} ${x1} ${y1}" ${linea("centro", 2)}/>` + Array.from({ length: n }, (_, i) => {
    const t = (i + .6) / (n + .2), u = 1 - t;
    return dibujar(u * u * x0 + 2 * u * t * (x0 + x1) / 2 + t * t * x1, u * u * y0 + 2 * u * t * ((y0 + y1) / 2 + cae * 2) + t * t * y1, i);
  }).join("");
  const foco = t => (x, y, i) => `<circle ${ORO} cx="${r(x)}" cy="${r(y + t)}" r="${t * 1.9}" opacity=".18"/>` + poner(farolito(i), x, y + t, t * 1.15);
  // Las tiras cruzan toda la portada: lo que sobra de la esquina se sale a propósito
  const tiras = (dibujar, n, alto) => svg(260, 230, colgar([-14, 8], [240, 8], 20, n, dibujar) + colgar([240, 8], [500, 8], 20, n, dibujar) + colgar([-14, alto], [500, alto], 20, n * 2 - 1, dibujar));
  const luces = () => tiras(foco(9), 6, 70);
  const velas = () => svg(260, 230, [[216, 128, 1.25], [160, 158, .95], [108, 184, .7]].map(([x, y, e]) => `<g transform="translate(${x} ${y}) scale(${e})"><circle ${ORO} cy="-22" r="34" opacity=".16"/><path ${ORO} d="${gota(0, -34, 11)}"/><path d="M0 -12V-4" ${linea("fuerte", 2)}/><path ${P2} d="M-16 -4H16V80H-16Z"/><path ${P1} d="M-16 -4H16V8q-4 9 -8 0t-8 2-8 2-8-2Z"/></g>`).join("") +
    rama([150, 226], [90, 214], [36, 192], 6, 28, 8) + rama([170, 226], [220, 214], [262, 196], 5, 28, 8) + flor(196, 216, 26, 0) + flor(146, 218, 18, 20) + flor(240, 222, 18, 8));
  const banderin = (x, y, i) => `<path class="p${1 + i % 3}" d="M${r(x - 13)} ${r(y - 2)}H${r(x + 13)}L${r(x)} ${r(y + 27)}Z"/>`;
  const banderas = () => tiras(banderin, 6, 66);
  const enPastel = () => svg(260, 230, poner(pastel(), 180, 152, 76) + [[70, 206, 11], [96, 160, 7], [244, 40, 9], [120, 78, 7], [90, 110, 6], [196, 48, 6]].map(([x, y, t], i) => poner(lucero(i), x, y, t)).join(""));
  const pila = () => svg(260, 230, poner(regalo(0), 200, 178, 54) + poner(regalo(1), 112, 192, 40) + poner(regalo(2), 176, 98, 32, -4) + [[56, 206, 9], [92, 124, 8], [238, 78, 8], [128, 60, 6]].map(([x, y, t], i) => poner(lucero(i), x, y, t)).join(""));
  const arco = (cx, cy, radio, paso, d) => ["petalo3", "petalo2", "centro", "petalo3", "petalo2"].map((c, i) => `<path d="${d(cx, cy, radio - i * paso)}" fill="none" stroke="var(--${c})" stroke-width="${paso + .5}"/>`).join("");
  const nubecita = (x, y, t) => nube(x, y, t, "p1", 'stroke="var(--petalo3)" stroke-width="2"');
  const irisArriba = () => svg(260, 230, arco(0, 0, 176, 17, (x, y, n) => `M${n} ${y - 30}V0A${n} ${n} 0 0 1 0 ${n}H-30`) + nubecita(96, 14, .95) + nubecita(4, 104, .8) + [[212, 88, 9], [160, 150, 8], [84, 206, 9], [232, 34, 6]].map(([x, y, t], i) => poner(lucero(i), x, y, t)).join(""));
  const irisAbajo = () => svg(260, 230, arco(156, 196, 92, 13, (x, y, n) => `M${x - n} ${y}A${n} ${n} 0 0 1 ${x + n} ${y}`) + nubecita(28, 164, .85) + nubecita(178, 164, .85) + [[60, 104, 9], [100, 70, 7], [228, 84, 8]].map(([x, y, t], i) => poner(lucero(i), x, y, t)).join(""));
  const osoAbajo = () => svg(260, 230, poner(ositoEntero(), 180, 108, 46) + [[86, 196, 14], [112, 130, 10], [56, 212, 8], [244, 62, 10]].map(([x, y, t], i) => poner(corazon(i % 2 ? 1 : 0), x, y, t, i % 2 ? 12 : -12)).join(""));
  const globosAbajo = () => { const h = 'stroke="var(--centro)" stroke-width="1.6"', g = (x, y, t, v) => globo(x, y, t, `fill="var(--petalo${v})" stroke="var(--petalo3)" stroke-width="1.5"`, 206, 232, h);
    return svg(260, 230, g(130, 96, 27, 1) + g(228, 62, 30, 2) + g(178, 60, 33, 3) + g(188, 122, 30, 1) + g(240, 126, 25, 3) + g(144, 146, 23, 2)); };
  const globosArriba = () => svg(260, 230, nubecita(6, 26, 1.1) + nubecita(128, 14, .78) + nubecita(-14, 128, .82) + [[142, 92, 9], [84, 160, 8], [222, 82, 8], [40, 206, 7]].map(([x, y, t], i) => poner(lucero(i), x, y, t)).join(""));
  const laureles = () => svg(260, 230, rama([12, 14], [140, 2], [254, 66], 13, 30, 7) + rama([14, 12], [2, 130], [66, 226], 13, 30, 7) + [[74, 74, 24], [128, 86, 10], [84, 134, 10], [168, 70, 7], [66, 172, 7]].map(([x, y, t], i) => poner(lucero(i ? 1 : 1), x, y, t)).join(""));
  const espigas = () => svg(260, 230, [[34, 96, 56, 158], [86, 66, 56, 132], [66, 128, 48, 146], [142, 36, 50, 112], [30, 178, 44, 170], [196, 34, 38, 104]].map(([x, y, t, a]) => poner(espiga(), x, y, t, a)).join("") + flor(28, 28, 30, 0) + flor(70, 24, 17, 20) + flor(24, 72, 16, 10));
  const pinataArriba = () => svg(260, 230, `<path d="M84 -30V46" ${linea("centro", 3)}/>` + poner(FIESTA.map((c, i) => { const a = i * 2 * Math.PI / 7 - Math.PI / 2, x = r(Math.cos(a) * 50), y = r(Math.sin(a) * 50); return `<path d="M${x} ${y}q4 9 0 18M${x} ${y}q-3 9 -7 16M${x} ${y}q8 7 8 16" fill="none" stroke="${FIESTA[(i + 2) % 7]}" stroke-width="2.500"/>`; }).join("") + pinata(), 84, 98, 82) + [[196, 34, 14], [222, 88, 10], [186, 134, 9], [36, 204, 12], [104, 206, 8]].map(([x, y, t], i) => poner(caramelo(i), x, y, t, i * 35)).join(""));
  const farolesArriba = () => svg(260, 230, [[62, 96, 44], [140, 60, 32], [206, 34, 24], [26, 190, 22]].map(([x, y, t]) => `<path d="M${x} -30V${y - t}" ${linea("centro", 2)}/>` + poner(farol(), x, y, t)).join(""));
  const farolesAbajo = () => svg(260, 230, poner(farol(), 204, 156, 56) + poner(farol(), 128, 184, 36) + rama([120, 226], [70, 220], [26, 196], 5, 28, 9) + poner(nochebuena(), 166, 212, 24) + poner(nochebuena(), 92, 216, 17, 20) + poner(nochebuena(), 246, 214, 20, 10));
  const hojaPicada = (x, y, i) => `<path transform="translate(${r(x - 17)} ${r(y - 1)})" fill="${FIESTA[[3, 1, 2, 5, 4, 6, 0][i % 7]]}" fill-rule="evenodd" d="M0 0H34V38L29.800 43L25.500 38L21.300 43L17 38L12.800 43L8.500 38L4.300 43L0 38ZM17 8L23 17L17 26L11 17ZM5 6H9V10H5ZM25 6H29V10H25ZM5 26H9V30H5ZM25 26H29V30H25Z"/>`;
  const picado = () => tiras((x, y, i) => hojaPicada(x, y, i), 6, 66);
  const jarros = () => svg(260, 230, [[196, 172, 54, 0], [108, 192, 38, 1]].map(([x, y, t, i]) => `<path d="M${x - t * .25} ${r(y - t * .7)}q-9 -14 0 -26M${x + t * .15} ${r(y - t * .7)}q-9 -16 0 -30" ${linea("borde", 4)}/>` + poner(jarro(i), x, y, t)).join("") + poner(nochebuena(), 152, 216, 20) + poner(nochebuena(), 244, 216, 18, 20) + poner(nochebuena(), 56, 216, 15, 10));

  /* ---- Separador del Medio (300 x 70) y motivo del Premium (300 x 120) ---- */
  const fila = (a, b = a) => () => svg(300, 70, `<path d="M14 36H74M226 36H286" ${linea("hoja", 1.4)}/>` + poner(b(1), 100, 38, 16, -8) + poner(b(1), 200, 38, 16, 8) + poner(a(0), 150, 34, 30) + [82, 218].map(x => `<circle ${ORO} cx="${x}" cy="36" r="2.500"/>`).join(""));
  const LADOS = {
    ramas: rama([100, 74], [62, 84], [16, 52], 6, 20, 5) + rama([200, 74], [238, 84], [284, 52], 6, 20, 5),
    estrellas: [[86, 40, 9], [62, 74, 6], [38, 48, 5], [92, 92, 4]].map(([x, y, t], i) => poner(destello(i), x, y, t) + poner(destello(i), 300 - x, y, t)).join(""),
    linea: `<path d="M12 62H84M216 62H288" ${linea("hoja", 1.4)}/><path class="hoja" d="M88 56l6 6-6 6-6-6zM212 56l6 6-6 6-6-6z"/>`
  };
  const solo = (dibujar, lado = "ramas", t = 52) => () => svg(300, 120, LADOS[lado] + poner(dibujar(0), 150, 60, t));
  const trio = (dibujar, lado = "", t = 44) => () => svg(300, 120, (LADOS[lado] ?? "") + poner(dibujar(1), 78, 72, t * .6, -12) + poner(dibujar(1), 222, 72, t * .6, 12) + poner(dibujar(0), 150, 56, t));
  const par = dibujar => () => svg(300, 120, poner(dibujar(0), 92, 62, 48) + `<g transform="translate(300 0) scale(-1 1)">${poner(dibujar(0), 92, 62, 48)}</g>` + poner(corazon(0), 150, 84, 10));
  const ramoOro = () => svg(300, 120, rama([140, 66], [80, 84], [14, 48], 7, 26, 7) + rama([160, 66], [220, 84], [286, 48], 7, 26, 7) + flor(108, 66, 25, 10) + flor(192, 66, 25, 30) + flor(150, 58, 40, 0));
  const lucesOro = () => svg(300, 120, colgar([4, 14], [296, 14], 26, 9, foco(8)) + colgar([4, 52], [296, 52], 24, 8, foco(6)));
  const espigasOro = () => svg(300, 120, [[104, 68, 42, -62], [122, 58, 48, -32], [150, 52, 52, 0], [178, 58, 48, 32], [196, 68, 42, 62]].map(([x, y, t, a]) => poner(espiga(), x, y, t, a)).join("") + `<path d="M132 104Q150 112 168 104" ${linea("petalo2", 5)}/>`);
  const campanas = () => `<g transform="translate(-21 8) rotate(18) scale(.78)">${cuerpoCampana}</g><g transform="translate(21 8) rotate(-18) scale(.78)">${cuerpoCampana}</g><path ${P2} d="M0 -28C-10 -50 -36 -46 -28 -32C-24 -24 -8 -24 0 -28ZM0 -28C10 -50 36 -46 28 -32C24 -24 8 -24 0 -28Z"/><circle ${P1} cy="-29" r="5"/>`;
  const laurelOro = () => svg(300, 120, `<g transform="translate(60 4) scale(.6)">${rama([146, 180], [20, 170], [22, 24], 12, 32, 8)}${rama([154, 180], [280, 170], [278, 24], 12, 32, 8)}</g>` + poner(lucero(0), 150, 56, 26));
  const DORADOS = ["var(--petalo1)", "var(--petalo3)", "var(--petalo2)"];
  const ositoOro = () => osito([DORADOS[1], DORADOS[2], "#5a431a"]);
  const pinataOro = () => pinata(Array.from({ length: 7 }, (_, i) => DORADOS[i % 2 * 2]), [DORADOS[1], DORADOS[0], DORADOS[2]]);
  const farolOro = () => farol("rgba(247,227,161,.25)", DORADOS[2]);
  /* Separadores del Premium, con el símbolo de la decoración al centro */
  const remate = (dibujar, t = 9) => () => svg(160, 20, `<path class="tallo" d="M4 10H62M98 10H156"/>` + poner(dibujar(0), 80, 10, t));

  /* ---- Lo que se puede elegir en cada evento ----
     Medio: arriba y abajo son las esquinas de la portada, ramo es el separador del
     itinerario y recto evita que la esquina de abajo se dibuje de cabeza.
     Premium: motivo es el dibujo de la portada y remate el separador de los títulos. */
  const flores = { arriba: "esquina", abajo: "esquina", ramo: "guirnalda" };
  const medio = {
    boda: [{ nombre: "Flores", ...flores },
      { nombre: "Follaje", arriba: follaje, abajo: follaje, ramo: "olivo" },
      { nombre: "Corazones", ...regadas([corazon]), ramo: fila(corazon) },
      { nombre: "Luces y velas", arriba: luces, abajo: velas, ramo: fila(farolito, destello), recto: true }],
    xv: [{ nombre: "Flores", ...flores },
      { nombre: "Mariposas", ...regadas([mariposa], [destello]), ramo: fila(mariposa) },
      { nombre: "Coronas", ...regadas([corona, joya], [destello]), ramo: fila(corona, joya) },
      { nombre: "Estrellas", ...regadas([lucero, destello], [punto]), ramo: fila(lucero, destello) }],
    cumple: [{ nombre: "Globos", arriba: "confeti", abajo: "manojo", ramo: "banderines", recto: true },
      { nombre: "Pastel", arriba: banderas, abajo: enPastel, ramo: fila(pastel, lucero), recto: true },
      { nombre: "Regalos", arriba: "confeti", abajo: pila, ramo: fila(regalo), recto: true },
      { nombre: "Dulces", ...regadas([paleta, caramelo]), ramo: fila(paleta, caramelo) }],
    bautizo: [{ nombre: "Flores", ...flores },
      { nombre: "Palomas", ...regadas([paloma], [destello]), ramo: fila(paloma, destello) },
      { nombre: "Espigas", arriba: espigas, abajo: espigas, ramo: fila(espiga) },
      { nombre: "Conchas", ...regadas([venera], [punto]), ramo: fila(venera) }],
    baby: [{ nombre: "Luna", arriba: "luna", abajo: "nubes", ramo: "banderines", recto: true },
      { nombre: "Osito", arriba: esparcir([corazon, lucero], [punto]), abajo: osoAbajo, ramo: fila(() => osito(), () => corazon(0)), recto: true },
      { nombre: "Arcoíris", arriba: irisArriba, abajo: irisAbajo, ramo: "banderines", recto: true },
      { nombre: "Globos", arriba: globosArriba, abajo: globosAbajo, ramo: fila(lucero), recto: true }],
    graduacion: [{ nombre: "Confeti", arriba: "confeti", abajo: "confeti", ramo: "banderines" },
      { nombre: "Birretes", ...regadas([birrete], [lucero]), ramo: fila(birrete, lucero) },
      { nombre: "Laureles", arriba: laureles, abajo: laureles, ramo: "olivo" },
      { nombre: "Diplomas", ...regadas([diploma, lucero], [punto]), ramo: fila(diploma, lucero) }],
    posada: [{ nombre: "Nochebuenas", ...flores },
      { nombre: "Piñata", arriba: pinataArriba, abajo: esparcir([caramelo, paleta], [punto], true), ramo: fila(() => pinata(), caramelo), recto: true },
      { nombre: "Faroles", arriba: farolesArriba, abajo: farolesAbajo, ramo: fila(() => farol(), () => nochebuena()), recto: true },
      { nombre: "Papel picado", arriba: picado, abajo: jarros, ramo: fila(() => nochebuena()), recto: true }]
  };
  const oro = (nombre, motivo, simbolo, t) => ({ nombre, motivo, remate: simbolo ? remate(simbolo, t) : "remate" });
  const O = { flores: oro("Flores", ramoOro, () => flor(0, 0, 50), 10), estrellas: oro("Estrellas", trio(lucero, "estrellas"), lucero), corazones: oro("Corazones", trio(corazon, "linea"), corazon), copas: oro("Brindis", solo(copas, "estrellas", 56), destello) };
  const premium = {
    boda: [oro("Olivo", "olivo"), O.flores, oro("Anillos", solo(anillos), joya), oro("Palomas", par(paloma), corazon), O.corazones, oro("Luces", lucesOro, destello)],
    xv: [oro("Olivo", "olivo"), oro("Corona", solo(corona), corona, 10), oro("Mariposas", trio(mariposa), mariposa, 10), O.flores, oro("Joyas", trio(joya, "estrellas"), joya), O.estrellas],
    cumple: [oro("Banderines", "banderines"), oro("Globos", "globos", punto, 6), oro("Pastel", solo(pastel, "estrellas"), destello), oro("Regalos", trio(regalo), destello), O.estrellas, O.copas],
    bautizo: [oro("Olivo", "olivo"), oro("Concha", solo(venera), venera), oro("Palomas", par(paloma), destello), oro("Espigas", espigasOro, destello), oro("Cirio", solo(cirio, "estrellas", 56), destello), O.flores],
    baby: [oro("Banderines", "banderines"), oro("Osito", solo(ositoOro, "estrellas"), corazon), oro("Carriola", "carriola", lucero), oro("Luna", solo(luna, "estrellas"), lucero), oro("Globos", "globos", corazon), oro("Huellitas", solo(huellas, "linea", 46), corazon)],
    graduacion: [oro("Olivo", "olivo"), oro("Birrete", solo(birrete, "estrellas", 58), lucero), oro("Laurel", laurelOro, lucero), oro("Diploma", solo(diploma, "ramas", 56), destello), O.estrellas, O.copas],
    posada: [oro("Olivo", "olivo"), oro("Piñata", solo(pinataOro, "estrellas", 56), destello), oro("Nochebuenas", trio(() => nochebuena()), () => nochebuena(), 10), oro("Faroles", trio(farolOro, "", 54), destello), oro("Estrella", solo(belen, "estrellas", 56), destello), oro("Campanas", solo(campanas, "ramas", 56), campana)]
  };

  /* ---- Guirnalda de luces de la portada del sitio: las figuras cambian con el evento ---- */
  const BLANCO = 'style="--petalo1:#fff;--petalo2:#e0f2fe;--petalo3:#7dd3fc"', ROJO = 'style="--petalo1:#f87171"';
  const FIGURAS = {
    boda: [corazon, anillos], xv: [corona, mariposa], cumple: [regalo, caramelo],
    bautizo: [() => `<g ${BLANCO}>${paloma()}</g>`, lucero], baby: [() => osito(), luna],
    graduacion: [birrete, lucero], posada: [() => pinata(), () => `<g ${ROJO}>${farol()}</g>`]
  };
  /* Cuatro tramos de 600 de ancho: focos y, entre ellos, figuras colgadas de un hilo */
  const guirnalda = evento => {
    const figuras = FIGURAS[evento] ?? FIGURAS.boda;
    return Array.from({ length: 4 }, (_, tramo) => {
      const x0 = tramo * 600;
      return `<path d="M${x0} 2Q${x0 + 300} 76 ${x0 + 600} 2" ${linea("hoja", 2)}/>` + Array.from({ length: 9 }, (_, i) => {
        const t = (i + .5) / 9, x = r(x0 + t * 600), y = r(2 + 148 * t * (1 - t)), n = tramo * 4 + (i - 1) / 2;
        if (i % 2 === 0) return `<circle class="centro" cx="${x}" cy="${y + 13}" r="26" opacity=".16"/>${poner(farolito(), x, y + 13, 15)}`;
        const hilo = n % 2 ? 22 : 40;
        return `<g transform="translate(${x} ${y})"><g class="cuelga"><path d="M0 0V${hilo + 14}" ${linea("hoja", 1.6)}/>${poner(figuras[n % 2](n >> 1), 0, hilo + 30, 32)}</g></g>`;
      }).join("");
    }).join("");
  };
  return { Medio: medio, Premium: premium, guirnalda };
})();
