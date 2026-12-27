/* =========================================================
   MELODÍAS para elegir en los paquetes Medio y Premium.
   Las toca el navegador nota por nota: no hay archivos de audio.
   Son piezas clásicas de autores muertos hace más de 100 años
   y dos propias (Cajita musical y Fiesta).
   ========================================================= */
const MUSICA = (() => {
  /* voz: nota y cuántos tiempos dura ("r" es silencio). acordes: uno por compás.
     entrada: tiempos que la voz se adelanta al primer compás. */
  const CANCIONES = {
    cajita: { nombre: "Cajita musical", pulso: 1 / 3, compas: 6, timbre: "campana", fondo: "bajo", acordes: "C G Am F",
      voz: "C5 1 E5 1 G5 1 C6 1 G5 1 E5 1 G4 1 B4 1 D5 1 G5 1 D5 1 B4 1 A4 1 C5 1 E5 1 A5 1 E5 1 C5 1 F4 1 A4 1 C5 1 F5 1 C5 1 A4 1" },
    canon: { nombre: "Canon de Pachelbel", volumen: 1.25, pulso: .62, compas: 2, timbre: "cuerdas", fondo: "arpegio", acordes: "C G Am Em F C F G C G Am Em F C F G",
      voz: "E5 2 D5 2 C5 2 B4 2 A4 2 G4 2 A4 2 B4 2 E5 1 G5 1 D5 1 G5 1 C5 1 E5 1 B4 1 E5 1 A4 1 C5 1 G4 1 C5 1 A4 1 C5 1 B4 1 D5 1" },
    marcha: { nombre: "Marcha nupcial", pulso: .58, compas: 2, timbre: "organo", fondo: "marcha", acordes: "C C G C C F G G C C G C C C G C",
      voz: "G4 1 C5 .75 C5 .25 C5 2 G4 1 D5 .75 B4 .25 C5 2 G4 1 C5 .75 F5 .25 F5 1 E5 .75 D5 .25 C5 1 B4 .75 C5 .25 D5 2 G4 1 C5 .75 C5 .25 C5 2 G4 1 D5 .75 B4 .25 C5 2 G4 1 C5 .75 E5 .25 G5 1 E5 .75 C5 .25 A4 1 D5 .75 E5 .25 C5 2" },
    danubio: { nombre: "Vals Danubio azul", volumen: 1.25, pulso: .36, compas: 3, entrada: 1, timbre: "cuerdas", fondo: "vals", acordes: "C C C C C C G G G G G G G G C C C C C C C C F Dm Dm Dm C C G G C",
      voz: "C4 1 C4 1 E4 1 G4 1 G4 2 G5 1 G5 2 E5 1 E5 2 C4 1 C4 1 E4 1 G4 1 G4 2 G5 1 G5 2 F5 1 F5 2 B3 1 B3 1 D4 1 A4 1 A4 2 A5 1 A5 2 F5 1 F5 2 B3 1 B3 1 D4 1 A4 1 A4 2 A5 1 A5 2 E5 1 E5 2 C4 1 C4 1 E4 1 G4 1 C5 2 C6 1 C6 2 G5 1 G5 2 C4 1 C4 1 E4 1 G4 1 C5 2 C6 1 C6 2 A5 1 A5 2 D4 1 D4 1 F4 1 A4 1 A4 2 F#4 1 G4 1 E5 2 C5 2 E4 1 E4 2 D4 1 A4 2 G4 1 C4 2" },
    cuna: { nombre: "Canción de cuna", pulso: .6, compas: 3, entrada: 1, timbre: "campana", fondo: "vals", acordes: "C C C C G G G C F C G C F C G C",
      voz: "E4 .5 E4 .5 G4 1.5 E4 .5 E4 1 G4 2 E4 .5 G4 .5 C5 1 B4 1.5 A4 .5 A4 1 G4 1 D4 .5 E4 .5 F4 1 D4 1 D4 .5 E4 .5 F4 2 D4 .5 F4 .5 B4 .5 A4 .5 G4 1 B4 1 C5 2 C4 .5 C4 .5 C5 2 A4 .5 F4 .5 G4 2 E4 .5 C4 .5 F4 1 G4 1 A4 1 G4 2 C4 .5 C4 .5 C5 2 A4 .5 F4 .5 G4 2 E4 .5 C4 .5 F4 1 E4 1 D4 1 C4 2", octava: 1 },
    minueto: { nombre: "Minueto", volumen: 1.9, pulso: .44, compas: 3, timbre: "clave", fondo: "vals", acordes: "G G C G Am G D D G G C G Am G D G",
      voz: "D5 1 G4 .5 A4 .5 B4 .5 C5 .5 D5 1 G4 1 G4 1 E5 1 C5 .5 D5 .5 E5 .5 F#5 .5 G5 1 G4 1 G4 1 C5 1 D5 .5 C5 .5 B4 .5 A4 .5 B4 1 C5 .5 B4 .5 A4 .5 G4 .5 F#4 1 G4 .5 A4 .5 B4 .5 G4 .5 A4 3 D5 1 G4 .5 A4 .5 B4 .5 C5 .5 D5 1 G4 1 G4 1 E5 1 C5 .5 D5 .5 E5 .5 F#5 .5 G5 1 G4 1 G4 1 C5 1 D5 .5 C5 .5 B4 .5 A4 .5 B4 1 C5 .5 B4 .5 A4 .5 G4 .5 A4 1 B4 .5 A4 .5 G4 .5 F#4 .5 G4 3" },
    alegria: { nombre: "Himno a la alegría", pulso: .46, compas: 4, timbre: "piano", fondo: "marcha", acordes: "C G C G C G C C G G G G C G C C",
      voz: "E5 1 E5 1 F5 1 G5 1 G5 1 F5 1 E5 1 D5 1 C5 1 C5 1 D5 1 E5 1 E5 1.5 D5 .5 D5 2 E5 1 E5 1 F5 1 G5 1 G5 1 F5 1 E5 1 D5 1 C5 1 C5 1 D5 1 E5 1 D5 1.5 C5 .5 C5 2 D5 1 D5 1 E5 1 C5 1 D5 1 E5 .5 F5 .5 E5 1 C5 1 D5 1 E5 .5 F5 .5 E5 1 D5 1 C5 1 D5 1 G4 2 E5 1 E5 1 F5 1 G5 1 G5 1 F5 1 E5 1 D5 1 C5 1 C5 1 D5 1 E5 1 D5 1.5 C5 .5 C5 2" },
    noche: { nombre: "Noche de paz", pulso: .6, compas: 3, timbre: "campana", fondo: "vals", acordes: "C C C C G G C C F F C C F F C C G G C C C G C C",
      voz: "G4 1.5 A4 .5 G4 1 E4 3 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3 C5 1 G4 1 E4 1 G4 1.5 F4 .5 D4 1 C4 3 r 3", octava: 1 },
    cascabeles: { nombre: "Cascabeles", pulso: .3, compas: 4, timbre: "campana", fondo: "marcha", acordes: "C C C C F C G G C C C C F C G C",
      voz: "E5 1 E5 1 E5 2 E5 1 E5 1 E5 2 E5 1 G5 1 C5 1.5 D5 .5 E5 4 F5 1 F5 1 F5 1.5 F5 .5 F5 1 E5 1 E5 1 E5 .5 E5 .5 E5 1 D5 1 D5 1 E5 1 D5 2 G5 2 E5 1 E5 1 E5 2 E5 1 E5 1 E5 2 E5 1 G5 1 C5 1.5 D5 .5 E5 4 F5 1 F5 1 F5 1.5 F5 .5 F5 1 E5 1 E5 1 E5 .5 E5 .5 G5 1 G5 1 F5 1 D5 1 C5 4" },
    fiesta: { nombre: "Fiesta", pulso: .21, compas: 8, timbre: "marimba", fondo: "fiesta", acordes: "C F G C Am F G C",
      voz: "E5 1 G5 1 E5 1 C5 1 D5 1 E5 1 r 1 G4 1 A4 1 C5 1 F5 1 A5 1 G5 1 F5 1 r 1 C5 1 D5 1 G5 1 D5 1 B4 1 C5 1 D5 1 r 1 G4 1 E5 1 D5 1 C5 1 E5 1 G5 2 r 2 C5 1 E5 1 A5 1 E5 1 C5 1 A4 1 r 1 E5 1 F5 1 E5 1 F5 1 A5 1 C6 1 A5 1 r 1 F5 1 G5 1 F5 1 D5 1 B4 1 G4 1 B4 1 D5 1 F5 1 E5 1 C5 1 E5 1 G5 1 C6 2 r 2" }
  };
  /* Qué se puede elegir en cada evento. Las nuevas van al final: el orden es el número de CONFIG.sonido */
  const EVENTOS = {
    boda: ["cajita", "canon", "marcha", "danubio"],
    xv: ["cajita", "danubio", "canon", "fiesta"],
    cumple: ["cajita", "fiesta", "alegria", "minueto"],
    bautizo: ["cajita", "canon", "cuna", "minueto"],
    baby: ["cajita", "cuna", "minueto", "fiesta"],
    graduacion: ["cajita", "alegria", "canon", "fiesta"],
    posada: ["cajita", "noche", "cascabeles", "fiesta"]
  };

  const SEMITONO = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const altura = n => { const [, l, s, o] = n.match(/^([A-G])(#?)(\d)$/); return 12 * (Number(o) + 1) + SEMITONO[l] + (s ? 1 : 0); };
  const hertz = m => 440 * 2 ** ((m - 69) / 12);
  const acorde = a => { const base = 48 + SEMITONO[a[0]]; return [base, base + (a.endsWith("m") ? 3 : 4), base + 7]; };
  /* Acompañamientos: [tiempo, notas del acorde, fuerza]; "b" es el bajo */
  const FONDOS = {
    bajo: () => [[0, "b", .5]],
    vals: () => [[0, "b", .5], [1, "a", .16], [2, "a", .16]],
    marcha: c => Array.from({ length: c }, (_, i) => i % 2 ? [i, "a", .15] : [i, "b", .42]),
    arpegio: () => [[0, "b", .45], [.5, 1, .22], [1, 2, .22], [1.5, 3, .2]],
    fiesta: () => [[0, "b", .55], [2, "a", .2], [3, "b", .35], [4, "b", .5], [6, "a", .2], [7, "a", .12]]
  };

  /* Todas las notas de una vuelta: [segundo, frecuencia, duración, fuerza, timbre] */
  function partitura(clave) {
    const c = CANCIONES[clave], notas = [], entrada = c.entrada ?? 0, acordes = c.acordes.split(" ");
    const partes = c.voz.split(" ");
    let t = 0;
    for (let i = 0; i < partes.length; i += 2) {
      const dura = Number(partes[i + 1]);
      if (partes[i] !== "r") notas.push([t * c.pulso, hertz(altura(partes[i]) + 12 * (c.octava ?? 0)), dura * c.pulso, 1, c.timbre]);
      t += dura;
    }
    acordes.forEach((a, i) => FONDOS[c.fondo](c.compas).forEach(([cuando, que, fuerza]) => {
      const [x, y, z] = acorde(a), tiempo = (entrada + i * c.compas + cuando) * c.pulso;
      (que === "b" ? [x - (x > 52 ? 12 : 0)] : que === "a" ? [x + 12, y, z] : [[x, z, x + 12, y + 12][que]])
        .forEach(m => notas.push([tiempo, hertz(m), c.pulso * 1.6, fuerza, "suave"]));
    }));
    // La voz que se adelanta entra sobre el último compás de la vuelta anterior
    return { notas: notas.sort((p, q) => p[0] - q[0]), vuelta: acordes.length * c.compas * c.pulso, tiempos: t };
  }

  /* Timbres: [forma, armónico, volumen, segundos de ataque, segundos de cola, filtro] */
  const TIMBRES = {
    campana: [["sine", 1, .3, .008, 1.3], ["sine", 3, .05, .005, .5]],
    piano: [["triangle", 1, .34, .006, .75], ["sine", 2, .1, .004, .4]],
    marimba: [["sine", 1, .4, .004, .28], ["sine", 4, .1, .002, .07]],
    clave: [["sawtooth", 1, .13, .003, .4, 3200], ["triangle", 2, .07, .003, .3]],
    cuerdas: [["sawtooth", 1, .13, .07, .35, 1800], ["triangle", 1.004, .14, .07, .35]],
    organo: [["sine", 1, .22, .02, .16], ["sine", 2, .11, .02, .14], ["sine", 3, .05, .02, .12]],
    suave: [["triangle", 1, .3, .012, .35]]
  };
  function nota(ctx, salida, [, hz, dura, fuerza, timbre], t) {
    for (const [forma, armonico, volumen, ataque, cola, filtro] of TIMBRES[timbre]) {
      const o = ctx.createOscillator(), g = ctx.createGain(), sostiene = /cuerdas|organo/.test(timbre), fin = t + Math.max(dura, ataque * 2) + cola;
      o.type = forma; o.frequency.value = hz * armonico;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(volumen * fuerza, t + ataque);
      if (sostiene) g.gain.setValueAtTime(volumen * fuerza, t + Math.max(dura * .85, ataque));
      g.gain.exponentialRampToValueAtTime(.0008, fin);
      if (filtro) { const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = filtro; o.connect(f).connect(g); } else o.connect(g);
      g.connect(salida); o.start(t); o.stop(fin + .02);
    }
  }

  /* Toca sin parar hasta llamar a la función que devuelve */
  function tocar(ctx, clave) {
    const { notas, vuelta } = partitura(clave), salida = ctx.createGain(), inicio = ctx.currentTime + .08;
    salida.gain.value = CANCIONES[clave].volumen ?? 1;
    salida.connect(ctx.destination);
    let i = 0, vueltas = 0, reloj = 0;
    (function programar() { // va poniendo solo lo que suena en los siguientes dos segundos
      for (;;) {
        const t = inicio + vueltas * vuelta + notas[i][0];
        if (t > ctx.currentTime + 2) break;
        nota(ctx, salida, notas[i], Math.max(t, ctx.currentTime));
        if (++i === notas.length) { i = 0; vueltas++; }
      }
      reloj = setTimeout(programar, 500);
    })();
    return () => {
      clearTimeout(reloj);
      salida.gain.setTargetAtTime(0, ctx.currentTime, .05);
      setTimeout(() => salida.disconnect(), 400);
    };
  }
  const lista = evento => (EVENTOS[evento] ?? EVENTOS.boda).map(clave => ({ clave, nombre: CANCIONES[clave].nombre }));
  return { lista, tocar, partitura, CANCIONES };
})();
