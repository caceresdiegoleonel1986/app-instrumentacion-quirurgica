'use strict';
{
const $ = (s) => document.querySelector(s), esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const D = window.Datos, C = window.Core, dib = window.Dibujo, An = window.Anatomia, Cl = window.Clases, Cs = window.Casos, Jo = window.Jornada, L = An.LAMINAS, I = D.INSTRUMENTAL, IDS = Object.keys(I), el = (id) => (/^(Mango|Separador|Estilete|Histerómetro|Portaagujas|Periostótomo|Disector|Clamp|Abrebocas|Costótomo|Escariador|Escoplo|Calibrador|Espéculo|Gancho)/.test(I[id][0]) ? 'el' : 'la'), NEURO = 15, nom = (id) => (I[id] || D.MATERIAL[id])[0], plu = (n, a, b) => `${n} ${n === 1 ? a : b}`;

/* ---------- progreso: solo en este navegador ---------- */
const SIM = { pide: 'que', voz: false, oido: false, reloj: false, imp: true }; // cómo pide el cirujano
const CLAVE = 'mesa-de-mayo-1', vacio = () => ({ i: {}, q: {}, a: {}, t: {}, j: {}, dias: [], nombres: true, sim: { ...SIM }, plan: null });
let P = vacio(); try { P = { ...P, ...JSON.parse(localStorage.getItem(CLAVE) || '{}') } } catch { /* sin guardado: se practica igual */ }
const escribe = () => { try { localStorage.setItem(CLAVE, JSON.stringify(P)) } catch { /* igual */ } };
const guardar = () => { const h = C.dia(); if (P.dias.at(-1) !== h) P.dias = [...P.dias, h].slice(-400); escribe(); cabeza() };
const racha = () => { let n = 0, d = C.dia(); const s = new Set(P.dias); if (!s.has(d)) d--; while (s.has(d--)) n++; return n };
const cabeza = () => { const r = racha(); $('#racha').textContent = r ? plu(r, 'día seguido', 'días seguidos') : '' };
const marca = (que, id, bien) => { P[que][id] = C.repaso(P[que][id], bien, C.dia()); guardar() };
const termino = (id, p) => { if (!id) return guardar(); const x = P.j[id] || { mejor: 0, veces: 0 }; P.j[id] = { mejor: Math.max(x.mejor, p), veces: x.veces + 1 }; guardar() };
const mejor = (id) => (P.j[id] ? `Mejor: ${P.j[id].mejor} %` : 'Sin hacer');
const min = (t) => t[0].toLowerCase() + t.slice(1), sinTilde = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const PARTES = Object.entries(L).flatMap(([l, x]) => Object.keys(x.p).map((k) => l + ':' + k)), QS = D.PREGUNTAS.map((_, i) => i), TS = Cl.TERMINOS.map((x) => x[0]);
let tt; const toast = (m) => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => (t.hidden = true), 3500) };

let tab = 'inicio', J = null, F = '', B = '', G = '', E = Object.keys(D.ESPECIALIDADES)[0], H = null, borrar = 0; // J: ejercicio en curso. H: pregunta de la portada

/* ---------- reconocer ---------- */
const nuevaH = () => { const id = C.elegir(IDS, P.i, C.dia(), 1)[0], fam = IDS.filter((x) => x !== id && I[x][1][0] === I[id][1][0]), otras = C.baraja(IDS.filter((x) => x !== id && !fam.includes(x))); H = { id, op: C.baraja([id, ...[...C.baraja(fam), ...otras].slice(0, 3)]), r: null } };
const sabe = (o) => Object.values(o).filter((v) => v[0] >= 2).length, vence = (o) => Object.values(o).filter((v) => C.toca(v, C.dia())).length;

/* ---------- inicio ---------- */
const fila = (a, v, n, sub, dato = '') => `<button data-a="${a}" data-v="${v}"><b>${n}</b><span class="suave">${sub}</span>${dato ? `<span class="dato">${dato}</span>` : ''}</button>`;
const enlace = (h, n, sub) => `<a class="fila-a" href="#${h}"><b>${n}</b><span class="suave">${sub}</span></a>`;
const avance = (n, a, b, h) => `<a class="avance" href="#${h}"><span><b>${n}</b><span class="suave">${a} de ${b}</span></span><span class="barra" aria-hidden="true"><i style="width:${C.pct(a, b)}%"></i></span></a>`;
const hechas = (pre) => Object.entries(P.j).filter(([k, v]) => k.startsWith(pre) && v.mejor >= 80).length;
const hoyHecha = () => P.ronda === C.dia();
function hero() {
  if (!H) nuevaH(); const h = H, ya = h.r !== null, bien = h.r === h.id;
  return `<section class="campo"><div class="w"><h1>¿Cuál es ${el(h.id)} ${esc(min(I[h.id][0]))}?</h1>
    <div class="bandeja cuatro">${h.op.map((x, n) => `<button class="pieza ${ya ? (x === h.id ? 'si' : x === h.r ? 'no' : '') : ''}" data-a="cual" data-v="${x}" ${ya ? 'disabled' : ''} aria-label="${ya ? esc(nom(x)) : 'Opción ' + (n + 1)}">${dib(x)}${ya ? `<span>${esc(nom(x))}</span>` : ''}</button>`).join('')}</div>
    ${ya ? `<div class="nota" role="status"><p><b>${bien ? 'Bien.' : 'No era esa.'}</b> ${esc(I[h.id][3])} ${esc(I[h.id][2])}</p></div><div class="acc"><button class="btn" data-a="otra">Otra</button><button class="btn alt" data-a="inst" data-v="${h.id}">Ver su ficha</button></div>` : '<p>Las que errás vuelven antes.</p>'}
  </div></section>`;
}
function inicio() {
  const cla = Cl.CLASES.find((c) => !P.j['c-' + c.id]), cx = D.CIRUGIAS.find((c) => !P.j['p-' + c.id]) || [...D.CIRUGIAS].sort((a, b) => P.j['p-' + a.id].mejor - P.j['p-' + b.id].mejor)[0], v = vence(P.i) + vence(P.q) + vence(P.a) + vence(P.t);
  return `${hero()}<div class="w"><div class="dos"><section><h2>Para hoy</h2><div class="lista">
      ${fila('ronda', '', 'Ronda del día', `12 ejercicios mezclados${v ? `, con lo que te toca repasar (${v})` : ' de todo un poco'}`, hoyHecha() ? 'Hecha' : 'Empezar')}
      ${cla ? fila('clase', cla.id, 'Clase: ' + min(cla.n), `${cla.t.length} tarjetas y ${cla.q.length} preguntas`, 'Leer') : enlace('aprender', 'Clases completas', 'Repasá la que quieras')}
      ${fila('ficha', cx.id, cx.n, 'Conocela, armá la mesa y pasá el instrumental', P.j['p-' + cx.id] ? mejor('p-' + cx.id) : 'Entrar')}
      ${filaPlan()}</div></section>
    <section><h2>Lo que ya tenés firme</h2><div class="avances">${avance('Instrumentos', sabe(P.i), IDS.length, 'instrumental')}${avance('Preguntas', sabe(P.q), QS.length, 'preguntas')}${avance('Anatomía', sabe(P.a), PARTES.length, 'anatomia')}${avance('Clases', hechas('c-'), Cl.CLASES.length, 'aprender')}${avance('Cirugías', hechas('p-'), D.CIRUGIAS.length, 'practicar')}</div>
    <p class="suave">Algo queda firme cuando lo acertás en dos repasos seguidos. Clases y cirugías cuentan desde 80 %.</p></section></div></div>`;
}

/* ---------- practicar ---------- */
const bCir = (c) => fila('ficha', c.id, c.n, `${c.p.length} pasos, ${pide(c).length} elementos en la mesa`, P.j['p-' + c.id] ? mejor('p-' + c.id) : 'Sin hacer');
const bJor = (k) => fila('jornada', k, Jo.JORNADAS[k].n, `${Jo.JORNADAS[k].pasos.filter((p) => !p.si).length} decisiones en ${Jo.JORNADAS[k].etapas.length} etapas, y las que provoques`, P.jor?.[k] ? 'A medias' : mejor('d-' + k));
const bOrden = (s) => fila('orden', s[0], s[1], `${s[4].length} pasos`, mejor('s-' + s[0]));
const chips = (a, l, v) => `<div class="chips">${l.map(([k, n]) => `<button class="chip" data-a="${a}" data-v="${k}" aria-pressed="${v === k}">${n}</button>`).join('')}</div>`;
function practicar() {
  const cs = E ? D.ESPECIALIDADES[E].map(cir) : D.CIRUGIAS;
  return `<div class="w"><h1>Practicar</h1><section><h2>Cirugía completa</h2><p class="suave">Desde que preparás la sala hasta que el paciente se va. Lo que decidís al principio puede volver más tarde.</p><div class="lista">${Object.keys(Jo.JORNADAS).map(bJor).join('')}${fila('jornada', 'guardia', 'Guardia sorpresa', 'Te toca una de esas cirugías, sin avisarte cuál y con un dato cambiado en la historia', P.jor?.guardia ? 'A medias' : mejor('d-guardia'))}</div></section><div class="dos">
    <section><h2>Cirugías paso a paso</h2><p class="suave">Leé la ficha, armá la mesa y pasá el instrumental mientras el cirujano avanza. Hay ${D.CIRUGIAS.length}.</p>${chips('esp', [...Object.keys(D.ESPECIALIDADES).map((k) => [k, k]), ['', 'Todas']], E)}<div class="lista">${cs.map(bCir).join('')}</div></section>
    <div class="pila"><section><h2>En el quirófano</h2><div class="lista">${fila('imprevistos', '', 'Imprevistos', 'Se rompe un guante, falta una gasa, hay fuego: qué hacés', mejor('imprevistos'))}${fila('error', '', 'Encontrá el error', 'Un quirófano con cuatro fallas, distintas cada vez', mejor('errores'))}${fila('recuento', '', 'Recuento antes de cerrar', '¿Está todo o falta algo?', mejor('recuento'))}${fila('posis', '', 'Posiciones del paciente', 'Reconocerlas y saber cuándo se usan', mejor('posiciones'))}</div></section>
    <section><h2>Instrumental</h2><div class="lista">${fila('nombres10', '', '¿Cómo se llama?', 'Ves el dibujo y elegís el nombre', mejor('nombres'))}${fila('duelos', '', 'Los que se confunden', 'Dos nombres parecidos, un solo dibujo', mejor('duelos'))}${fila('funciones', '', '¿Para qué sirve?', '10 instrumentos, por función', mejor('funciones'))}${fila('coser', '', 'Agujas e hilos', 'Elegir según el tejido', mejor('coser'))}${fila('senas', '', 'Señas del cirujano', 'Entender el pedido sin palabras', mejor('senas'))}</div></section>
    <section><h2>Preguntas</h2><div class="lista">${fila('examen', '20', 'Simulacro de 20', 'Como en un examen: las respuestas se ven al final', mejor('examen'))}${enlace('preguntas', 'Preguntas por unidad', `${D.PREGUNTAS.length} preguntas, con explicación`)}</div></section>
    <section><h2>Ordenar los pasos</h2><div class="lista">${D.SECUENCIAS.map(bOrden).join('')}</div></section></div>
  </div></div>`;
}

/* ---------- ficha de una cirugía ---------- */
function vFicha() {
  const c = J.c, f = Cl.FICHAS[c.id], l = L[f.lam];
  return `<div class="w"><div class="fila"><h1>${c.n}</h1>${volver}</div><p>${f.q}</p>${Jo.JORNADAS[c.id] ? `<div class="lista">${fila('jornada', c.id, 'Cirugía completa', 'De la sala vacía a que el paciente se va, con todas las decisiones', P.jor?.[c.id] ? 'A medias' : mejor('d-' + c.id))}</div>` : ''}
    <div class="acc"><button class="btn" data-a="mesa" data-v="${c.id}">1. Elegir qué va</button><button class="btn" data-a="ordena" data-v="${c.id}">2. Ordenar la mesa</button><button class="btn" data-a="pasaje" data-v="${c.id}">3. Pasar el instrumental</button></div>
    <p class="suave">Elegir: ${min(mejor('m-' + c.id))}. Ordenar: ${min(mejor('o-' + c.id))}. Pasaje: ${min(mejor('p-' + c.id))}.</p>${opciones()}
    <div class="dos"><section><h2>Antes de empezar</h2><dl class="datos"><dt>Posición</dt><dd>${f.pos}</dd><dt>Incisión</dt><dd>${f.inc}</dd></dl><h3>Lo que conviene tener previsto</h3><ul class="libros">${f.ant.map((x) => `<li>${x}</li>`).join('')}</ul>
      <h3>Los tiempos</h3><p>${[...new Set(c.p.map((x) => x[0]))].join(', ')}.</p><p class="suave">Fuente: ${f.fu}. Es una técnica simplificada para practicar: cada equipo tiene su orden y sus preferencias.</p></section>
    <section><h2>La anatomía que necesitás</h2><button class="mini" data-a="lam" data-v="${f.lam}"><span class="campo">${An.Lamina(f.lam, { fija: true })}</span><b>${l.n}</b></button></section></div></div>`;
}

/* ---------- pasaje ---------- */
const pide = (c) => [...new Set(c.p.map((x) => x[2][0]))].filter((x) => x !== 'recuento');
const bandeja = (c) => C.baraja([...new Set([...C.deMesa(c), ...c.sobra, 'recuento'])]);
const volver = '<button class="btn alt" data-a="salir">Volver</button>';
const cabe = (t, i, n) => `<div class="fila"><h1>${t}</h1>${volver}</div><div class="barra" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${C.pct(i, n)}%"></i></div>`;
const final = (t, p, extra, de, sig = '') => `<div class="w"><h1>${t}</h1><p><b class="puntaje">${p} %</b> ${p === 100 ? 'Todo a la primera.' : p >= 80 ? 'Muy bien. Mirá lo que faltó y seguí.' : p >= 50 ? 'Vas bien. Repasá lo de abajo y probá otra vez.' : 'Es normal al principio. Leé las explicaciones y repetilo.'}</p>${extra}<div class="acc">${sig}<button class="btn ${sig ? 'alt' : ''}" data-a="${de[0]}" data-v="${de[1] || ''}">Hacerlo de nuevo</button>${volver}</div></div>`;
/* Voz: la pone el navegador. Si no hay una en español, el pedido se muestra escrito. */
const habla = window.speechSynthesis; let VOZ = null, rel = 0;
const buscaVoz = () => { const v = habla?.getVoices?.() || [], de = (r) => v.find((x) => r.test(x.lang)); VOZ = de(/^es[-_]AR/i) || de(/^es[-_](UY|419|MX|US|CO|CL)/i) || de(/^es/i) || null };
buscaVoz(); habla?.addEventListener?.('voiceschanged', () => { const antes = VOZ; buscaVoz(); if (!antes && VOZ && J?.t0 === 'ficha') pinta() });
const calla = () => { habla?.cancel(); clearInterval(rel) };
const di = (t) => { if (!VOZ) return; habla.cancel(); const u = new SpeechSynthesisUtterance(t.replace('N.º', 'número')); u.voice = VOZ; u.lang = VOZ.lang; u.rate = 0.95; habla.speak(u) };
function opciones() {
  const o = P.sim, b = (k, n, si) => `<button class="chip" data-a="sim" data-v="${k}" aria-pressed="${!!si}">${n}</button>`;
  return `<section class="nota opc"><h2>Cómo te pide el cirujano</h2><div class="chips">${b('pide:que', 'Cuenta qué pasa', o.pide === 'que')}${b('pide:nombre', 'Pide por el nombre', o.pide === 'nombre')}</div>
    <div class="chips">${VOZ ? b('voz', 'Con voz', o.voz) + (o.voz ? b('oido', 'Sin ver el texto', o.oido) : '') : ''}${b('reloj', 'Contra reloj', o.reloj)}${b('imp', 'Con imprevistos', o.imp)}</div>
    <p class="suave">${o.pide === 'que' ? 'Tenés que anticiparte: te dice la situación y vos elegís el instrumento.' : 'Para empezar: te dice el nombre y vos lo buscás por la forma.'}${VOZ ? '' : ' Este navegador no tiene una voz en español, así que el pedido se lee.'}</p></section>`;
}
const segs = () => (J.o.pide === 'nombre' ? 12 : 20), pedido = () => { const [, que, ok] = J.c.p[J.i]; return J.o.pide === 'que' ? que : ok[0] === 'recuento' ? 'Recuento, por favor.' : nom(ok[0]) + '.' }, vale = () => (J.o.pide === 'que' ? J.c.p[J.i][2] : [J.c.p[J.i][2][0]]);
/* Empieza un pedido: lo dice y arranca el reloj, si están activados. */
const pideYa = () => { calla(); if (J.imp || J.i === J.c.p.length) return; if (J.o.voz) di(pedido()); if (!J.o.reloj) return; const y = J, i = J.i; J.queda = segs();
  rel = setInterval(() => { if (J !== y || J.i !== i || J.bien) return clearInterval(rel); if (document.hidden) return; J.queda = Math.max(0, J.queda - 0.25); const e = $('#reloj i'); if (e) e.style.width = (100 * J.queda) / segs() + '%'; if (!J.queda) { J.tarde = true; clearInterval(rel); const t = $('#tarde'); if (t) t.textContent = 'Se hizo esperar. Entregalo igual.' } }, 250) };
const sortea = (c) => { const l = Cs.IMPREVISTOS.filter((x) => (!x.en || x.en.includes(c.id)) && !x.no?.includes(c.id)), prop = l.filter((x) => x.en), el2 = [...prop, ...C.baraja(l.filter((x) => !x.en))].slice(0, 2), ps = C.baraja(c.p.map((_, i) => i).slice(1)); return el2.map((x, i) => ({ x, en: ps[i], op: C.baraja([0, 1, 2, 3]), r: null })) };
function vImprevisto() {
  const { x, op, r } = J.imp, ya = r !== null;
  return `<section class="campo"><div class="w">${cabe(J.c.n, J.i, J.c.p.length)}<div><p>Imprevisto</p><h2 style="font-size:26px">${x.t}</h2><p>${x.q} ¿Qué hacés?</p></div>
    <div class="ops">${op.map((i) => `<button class="op ${ya ? (i === 0 ? 'si' : i === r ? 'no' : '') : ''}" data-a="salva" data-v="${i}" ${ya ? 'disabled' : ''}>${x.op[i][0]}</button>`).join('')}</div>
    <div role="status">${ya ? `<div class="nota"><p><b>${r ? 'No era lo mejor.' : 'Bien resuelto.'}</b> ${r ? x.op[r][1] + ' ' : ''}${x.op[0][1]}</p><p class="suave">${x.fu ? 'Fuente: ' + x.fu : 'Todavía sin cotejar con una fuente.'}</p></div>` : ''}</div>
    ${ya ? '<div class="acc"><button class="btn" data-a="retoma">Seguir con la cirugía</button></div>' : ''}</div></section>`;
}
function vPasaje() {
  const c = J.c, o = J.o; if (J.imp) return vImprevisto(); if (J.i === c.p.length) { const mi = J.imps.filter((x) => x.r); return final(c.n, J.nota, `${o.reloj ? `<p>Tardaste ${(J.t / c.p.length).toFixed(1).replace('.', ',')} segundos por pedido, en promedio.</p>` : ''}${J.mal.length + mi.length ? `<h2>Para repasar</h2><div class="lista">${J.mal.map((i) => `<div><b>${c.p[i][1]}</b><span class="suave">${c.p[i][2].map(nom).map(esc).join(' o ')}. ${c.p[i][3]}</span></div>`).join('')}${mi.map(({ x }) => `<div><b>${x.q}</b><span class="suave">${x.op[0][0]}. ${x.op[0][1]}</span></div>`).join('')}</div>` : ''}`, ['pasaje', c.id]) }
  const [tiempo, que, ok, por] = c.p[J.i], nombre = o.pide === 'nombre', ver = nombre ? J.ver : P.nombres, oculto = o.voz && o.oido && VOZ && !J.texto && !J.bien;
  return `<section class="campo"><div class="w">${cabe(c.n, J.i, c.p.length)}${o.reloj && !J.bien ? `<div class="reloj" id="reloj" aria-hidden="true"><i style="width:${(100 * (J.queda ?? segs())) / segs()}%"></i></div>` : ''}<div><p>${tiempo}, paso ${J.i + 1} de ${c.p.length}</p><h2 id="que" style="font-size:26px">${oculto ? 'Escuchá el pedido' : esc(pedido())}</h2></div>
    ${o.voz && VOZ && !J.bien ? `<div class="acc"><button class="btn alt" data-a="repite">Repetir</button>${oculto ? '<button class="btn alt" data-a="texto">Ver el texto</button>' : ''}</div>` : ''}
    <div role="status">${o.reloj ? `<p id="tarde">${J.tarde ? 'Se hizo esperar.' : ''}</p>` : ''}${J.bien ? `<div class="nota"><p><b>${esc(nom(J.bien))}.</b> ${nombre ? que + ' ' : ''}${por}${ok.length > 1 ? ` También se acepta: ${ok.filter((x) => x !== J.bien).map(nom).map(esc).join(', ')}.` : ''}</p></div>` : J.err.length ? `<p class="mal">${esc(nom(J.err.at(-1)))}: ${nombre ? 'no es lo que pidió' : 'no es para este paso'}. Probá con otro.</p>` : ''}</div>
    ${J.bien ? '<div class="acc"><button class="btn" data-a="sigue">Siguiente paso</button></div>' : ''}
    <div class="bandeja">${J.b.map((x, n) => `<button class="pieza ${x === J.bien ? 'si' : J.err.includes(x) ? 'no' : ''}" data-a="paso" data-v="${x}" ${J.bien || J.err.includes(x) ? 'disabled' : ''} aria-label="${nombre && !ver && !J.bien ? 'Elemento ' + (n + 1) : esc(nom(x))}">${dib(x)}${ver || J.bien || J.err.includes(x) ? `<span>${esc(nom(x))}</span>` : ''}</button>`).join('')}</div>
    <label class="si-no"><input type="checkbox" id="nombres" data-c="nombres" ${ver ? 'checked' : ''}> Mostrar los nombres</label></div></section>
    <div class="w"><p class="suave">Técnica simplificada para practicar. Comparada en lo general con ${Cl.FICHAS[c.id].fu}. Cada equipo tiene su orden y sus preferencias.</p></div>`;
}

/* ---------- mesa ---------- */
function vMesa() {
  const c = J.c, r = J.r;
  return `<section class="campo"><div class="w"><div class="fila"><h1>Mesa para ${c.n.toLowerCase()}</h1>${volver}</div>
    <div role="status">${r ? `<div class="nota"><p><b>${J.nota} %.</b> ${r.falta.length ? `Faltó: ${r.falta.map(nom).map(esc).join(', ')}.` : 'No faltó nada.'} ${r.demas.length ? `No hacía falta: ${r.demas.map(nom).map(esc).join(', ')}.` : ''}</p></div>` : `<p>Hay ${pide(c).length} elementos necesarios. Llevás ${J.s.length}.</p>`}</div>
    <div class="acc">${r ? `<button class="btn" data-a="mesa" data-v="${c.id}">Armarla de nuevo</button><button class="btn alt" data-a="ordena" data-v="${c.id}">Ordenarla</button>` : `<button class="btn" data-a="revisar" ${J.s.length ? '' : 'disabled'}>Revisar la mesa</button>`}</div>
    <div class="bandeja">${J.b.map((x) => `<button class="pieza ${r ? (r.falta.includes(x) || r.demas.includes(x) ? 'no' : r.bien.includes(x) ? 'si' : '') : ''}" data-a="pone" data-v="${x}" aria-pressed="${J.s.includes(x)}" ${r ? 'disabled' : ''}>${dib(x)}<span>${esc(nom(x))}${r?.falta.includes(x) ? ' (faltó)' : r?.demas.includes(x) ? ' (sobra)' : ''}</span></button>`).join('')}</div>
  </div></section><div class="w"><p class="suave">Solo se muestra un ejemplar de cada uno. En la mesa real van varios y se suman suturas, gasas y compresas según el equipo.</p></div>`;
}

/* ---------- ordenar la mesa por sectores ---------- */
function vSectores() {
  const c = J.c, r = J.r, falta = J.b.filter((x) => !J.pos[x]), S = Cs.SECTORES;
  return `<section class="campo"><div class="w"><div class="fila"><h1>Ordenar la mesa</h1>${volver}</div>
    <div role="status">${r ? `<div class="nota"><p><b>${J.nota} %.</b> ${r.length ? 'Estos iban en otro lado:' : 'Todo en su lugar.'}</p>${r.map((x) => `<p>${esc(nom(x))}: ${Cs.sector(x, I).map((k) => S[k][0].toLowerCase()).join(' o ')}.</p>`).join('')}</div>`
      : J.sel ? `<div class="enmano"><div>${dib(J.sel)}</div><div><p>Tenés en la mano${falta.length > 1 ? ` (quedan ${falta.length - 1} más)` : ''}</p><h2>${esc(nom(J.sel))}</h2><p>Tocá el sector donde va.</p></div></div>` : '<p>Ya está todo ubicado. Podés tocar una pieza para cambiarla de lugar, o revisar.</p>'}</div>
    <div class="acc">${r ? `<button class="btn" data-a="pasaje" data-v="${c.id}">Pasar el instrumental</button><button class="btn alt" data-a="ordena" data-v="${c.id}">Ordenarla de nuevo</button>` : `<button class="btn" data-a="controla" ${J.sel ? 'disabled' : ''}>Revisar el orden</button>`}</div>
    <div class="sectores">${Object.entries(S).map(([k, [n, d]]) => `<div class="sector"><button class="pone" data-a="ubica" data-v="${k}" ${r || !J.sel ? 'disabled' : ''}><b>${n}</b><span>${d}</span></button><div class="puestas">${J.b.filter((x) => J.pos[x] === k).map((x) => `<button class="${r ? (r.includes(x) ? 'no' : 'si') : ''}" data-a="saca" data-v="${x}" ${r ? 'disabled' : ''} aria-label="${esc(nom(x))}, en ${n.toLowerCase()}${r?.includes(x) ? ': iba en otro lado' : ''}">${dib(x)}<span>${esc(nom(x))}</span></button>`).join('')}</div></div>`).join('')}</div>
  </div></section><div class="w"><p class="suave">Es un orden posible, para acostumbrarte a tener siempre todo en el mismo lugar. Cada servicio tiene el suyo: seguí el de tu lugar de práctica.</p></div>`;
}

/* ---------- encontrar el error ---------- */
function vError() {
  const n = J.hall.length, t = J.mal.length;
  return `<div class="w"><div class="fila"><h1>Encontrá el error</h1>${volver}</div>${J.fin ? '' : `<p>En este quirófano hay ${t} cosas mal. Tocalas. Llevás ${n}.</p>`}
    <div class="lamina"><div class="campo">${Cs.Escena(J.mal, { marcadas: J.hall, vistas: J.vis, fin: J.fin })}</div><div class="pila">
      <div role="status">${J.fin ? `<p><b class="puntaje">${J.nota} %</b> ${n === t ? 'Las encontraste todas.' : `Encontraste ${n} de ${t}. Las otras quedaron marcadas en rojo.`}${J.vis.length ? ` Marcaste ${plu(J.vis.length, 'cosa que estaba', 'cosas que estaban')} bien.` : ''}</p>` : J.msg ? `<div class="nota"><p><b class="${J.msg[0] ? 'bien' : 'mal'}">${J.msg[0] ? 'Sí.' : 'Eso está bien.'}</b> ${J.msg[1]}</p></div>` : ''}</div>
      ${J.fin ? `<div class="lista">${J.mal.map((k) => `<div><b>${Cs.ESCENA[k][0]}</b><span class="suave">${Cs.ESCENA[k][2]}</span></div>`).join('')}</div>` : ''}
      <div class="acc">${J.fin ? '<button class="btn" data-a="error">Otro quirófano</button>' : '<button class="btn alt" data-a="rinde">No encuentro más</button>'}</div>
      <p class="suave">Mirá la puerta, la ropa, las manos, la mesa y al paciente. Dibujo propio, simplificado; las reglas de las manos y de la mesa salen de los apuntes de De la Vega (p. 5) y Sánchez Leal (instrumental, p. 21). El resto está sin cotejar.</p></div></div></div>`;
}

/* ---------- posiciones ---------- */
const posiciones = () => `<div class="w"><h1>Posiciones del paciente</h1><p>La posición decide por dónde se entra, cómo se arma la sala y qué hay que proteger.</p><div class="acc"><button class="btn" data-a="posis">Ponerme a prueba</button></div>
  <div class="fichas">${Object.keys(Cs.POSICIONES).map((k) => { const [n, como, uso, cuida, , fu] = Cs.POSICIONES[k]; return `<div class="ficha"><div class="campo">${Cs.Posicion(k)}</div><div><h2>${n}</h2><p>${como}</p><p><b>Para qué:</b> ${uso}</p><p><b>Cuidado:</b> ${cuida}</p><p class="suave">Fuller, p. ${fu}</p></div></div>` }).join('')}</div></div>`;

/* ---------- plan hasta el examen ---------- */
const ALC = { fund: 'Fundamentos', proc: 'Procedimientos', todo: 'Todo' };
const tareas = (al) => { const f = al !== 'proc', p = al !== 'fund', t = al === 'todo', falta = (k) => !(P.j[k]?.mejor >= 80), aparte = ['Microbiología', 'Fisiología'], de = (l, k) => l.filter((x) => falta(k(x)));
  const todas = [Cl.CLASES.filter((c) => (c.de === 'Especialidades' ? p : aparte.includes(c.de) ? t : f)).map((c) => ['c-' + c.id, () => fila('clase', c.id, c.n, 'Clase corta')]), D.UNIDADES.map((n, i) => [i + 1, n]).filter(([u]) => (u < NEURO ? f : u === 16 || u === 17 ? t : p)).map(([u, n]) => ['u-' + u, () => fila('unidad', u, n, 'Preguntas')]),
    ...(p ? [Object.entries(L).map(([k, l]) => ['a-' + k, () => fila('toca', k, l.n, 'Lámina')]), D.CIRUGIAS.map((c) => ['p-' + c.id, () => fila('ficha', c.id, c.n, 'Cirugía: ficha, mesa y pasaje')])] : [])];
  return { total: todas.flat().length, pend: C.alterna(todas.map((l) => de(l, (x) => x[0]))) } };
const estado = () => { const p = P.plan; if (!p) return null; const h = C.dia(), { total, pend } = tareas(p.al), dias = p.f - h; if (p.h !== h) { p.h = h; p.n0 = pend.length; escribe() } const c = C.cuota(p.n0, dias), hechas = Math.min(c, Math.max(0, p.n0 - pend.length)); return { dias, total, pend, c, hechas } };
const cuando = (d) => (d < 0 ? 'La fecha ya pasó' : d === 0 ? 'Rendís hoy' : d === 1 ? 'Rendís mañana' : `Faltan ${d} días`);
const filaPlan = () => { const e = estado(); return e ? enlace('plan', cuando(e.dias), e.dias < 0 ? 'Poné la del próximo examen' : !e.pend.length ? 'Plan completo: queda repasar' : e.hechas >= e.c ? 'Lo de hoy ya está' : `Para hoy: ${e.hechas} de ${e.c} hechas`) : enlace('plan', '¿Cuándo rendís?', 'Poné la fecha y te reparto el estudio por día') };
function plan() {
  const e = estado(), p = P.plan, iso = p ? new Date(p.f * 864e5).toISOString().slice(0, 10) : '', dn = (n) => { const t = new Date(); t.setDate(t.getDate() + n); return n === 1 ? 'Mañana' : t.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, (x) => x.toUpperCase()) };
  const hoy = e?.pend.slice(0, Math.max(0, e.c - e.hechas)), resto = e?.pend.slice(hoy.length), util = e && (e.dias > 4 ? e.dias - 2 : e.dias);
  return `<div class="w"><h1>Plan hasta el examen</h1><p>Poné la fecha y qué rendís. Cada día te muestro lo que toca, y si te atrasás se vuelve a repartir solo.</p>
    <div class="fecha"><label for="fecha">Fecha del examen</label><input class="busca" type="date" id="fecha" data-c="fecha" value="${iso}"></div>${p ? chips('alcance', Object.entries(ALC), p.al) : ''}
    ${!e ? '' : e.dias < 0 ? '<p>Esa fecha ya pasó. Poné la del próximo.</p>' : `<h2>${cuando(e.dias)}</h2><a class="avance" href="#plan"><span><b>Avance del plan</b><span class="suave">${e.total - e.pend.length} de ${e.total}</span></span><span class="barra" aria-hidden="true"><i style="width:${C.pct(e.total - e.pend.length, e.total)}%"></i></span></a>
    <section class="pila"><section><h2>Hoy</h2><div class="lista">${hoy.map((x) => x[1]()).join('')}${fila('ronda', '', 'Ronda del día', 'Repaso de lo que ya viste', hoyHecha() ? 'Hecha' : 'Empezar')}${!e.pend.length || e.dias <= 2 ? fila('examen', p.al === 'fund' ? '20' : 'todo', 'Simulacro', '20 preguntas, como en el examen') : ''}</div>${e.hechas && !hoy.length && e.pend.length ? '<p>Lo de hoy ya está. Si querés, adelantá lo de mañana.</p>' : ''}</section>
    ${resto.length && util > 1 ? `<section><h2>Lo que sigue</h2><div class="lista">${Array.from({ length: Math.min(6, util - 1) }, (_, i) => { const n = Math.ceil(resto.length / (util - 1)), l = resto.slice(i * n, i * n + n); return l.length ? `<div><b>${dn(i + 1)}</b><span class="suave">${plu(l.length, 'tarea', 'tareas')} y la ronda</span></div>` : '' }).join('')}</div></section>` : ''}</section>
    <p class="suave">Una tarea se da por hecha desde 80 %. ${e.dias > 4 ? 'Los dos últimos días quedan libres para repasar.' : ''}</p>`}</div>`;
}
const trae = async (f) => { try { const x = JSON.parse(await f.text()); if (x?.app !== 'mesa-de-mayo' || !x.progreso) throw 0; P = C.une(P, x.progreso); escribe(); pinta(); toast('Listo: se sumó la copia a tu progreso.') } catch { toast('Ese archivo no es una copia de Mesa de Mayo.') } };

/* ---------- recuento ---------- */
function vRecuento() {
  const r = J.r, ok = J.ok;
  return `<div class="w"><div class="fila"><h1>¿Está todo antes de cerrar?</h1>${volver}</div><p>Compará lo que entró a la cirugía con lo que ves ahora, y marcá cuánto falta de cada cosa. Si está completo, dejá todo en cero.</p>
  <table class="cuenta"><thead><tr><th scope="col">Material</th>${r.map((x) => `<th scope="col">${x.n}</th>`).join('')}</tr></thead><tbody>
    <tr><th scope="row">Recuento inicial</th>${r.map((x) => `<td>${x.inicial}</td>`).join('')}</tr><tr><th scope="row">Se agregó</th>${r.map((x) => `<td>${x.agregado}</td>`).join('')}</tr>
    ${C.LUGARES.map((l, i) => `<tr><th scope="row">${l}</th>${r.map((x) => `<td>${x.lugares[i]}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <div class="ops">${r.map((x) => `<div class="fila"><b>${x.n} que faltan</b><span class="pasos"><button data-a="menos" data-v="${x.k}" aria-label="Menos ${x.n.toLowerCase()}" ${J.fin ? 'disabled' : ''}>−</button><output id="n-${x.k}">${J.d[x.k]}</output><button data-a="mas" data-v="${x.k}" aria-label="Más ${x.n.toLowerCase()}" ${J.fin ? 'disabled' : ''}>+</button></span></div>`).join('')}</div>
  <div role="status">${J.fin ? `<div class="nota"><p class="${ok ? 'bien' : 'mal'}">${ok ? 'Recuento correcto.' : 'El recuento no es ese.'}</p>${r.map((x) => `<p>${x.n}: entraron ${x.inicial + x.agregado}, hay ${x.inicial + x.agregado - x.falta}. ${x.falta ? `<b>${x.falta === 1 ? 'Falta' : 'Faltan'} ${x.falta}.</b>` : 'Completo.'}</p>`).join('')}
    ${r.some((x) => x.falta) ? '<p><b>Qué se hace:</b> avisar al cirujano y frenar el cierre, recontar, buscar en el campo, la mesa, el piso y los residuos. Si no aparece, radiografía antes de que el paciente salga, y dejarlo escrito.</p>' : '<p>Se le informa al cirujano en voz alta y se registra.</p>'}</div>` : ''}</div>
  <div class="acc">${J.fin ? '<button class="btn" data-a="recuento">Otro recuento</button>' : '<button class="btn" data-a="cuenta">Confirmar recuento</button>'}</div></div>`;
}

/* ---------- ordenar ---------- */
function vOrden() {
  const [, n, , nota, ps] = J.s;
  if (J.i === ps.length) return final(n, J.nota, `<p>${nota}</p><ol class="orden">${ps.map((p, i) => `<li><b>${i + 1}</b>${p}</li>`).join('')}</ol>`, ['orden', J.s[0]]);
  return `<div class="w">${cabe(n, J.i, ps.length)}${J.i ? `<ol class="orden">${ps.slice(0, J.i).map((p, i) => `<li><b>${i + 1}</b>${p}</li>`).join('')}</ol>` : ''}<h2>${J.i ? '¿Qué sigue?' : '¿Qué va primero?'}</h2><div class="ops">${J.b.filter((x) => x >= J.i).map((x) => `<button class="op ${J.err.includes(x) ? 'no' : ''}" data-a="sigueorden" data-v="${x}" ${J.err.includes(x) ? 'disabled' : ''}>${ps[x]}</button>`).join('')}</div></div>`;
}

/* ---------- preguntas: todas usan la misma pantalla ----------
   {t: pregunta, ok: [respuestas], op: opciones, por: explicación, fu: fuente, sup: lo que va arriba, m: [progreso, clave]} */
const uni = (u) => ({ 15: 'Procedimientos I y II, unidad 17', 16: 'Microbiología', 17: 'Fisiología', 18: 'Procedimientos I y II' })[u] || 'Unidad ' + u, fundamentos = () => QS.filter((i) => D.PREGUNTAS[i][0] < NEURO);
const cuadro = (s) => `<div class="ficha sola"><div class="campo">${s}</div></div>`, tres = (id) => { const fam = IDS.filter((x) => x !== id && I[x][1][0] === I[id][1][0]); return [...C.baraja(fam), ...C.baraja(IDS.filter((x) => x !== id && !fam.includes(x)))].slice(0, 3) };
const tarea = (q) => { const [u, t, ok, mal, por, fu] = D.PREGUNTAS[q]; return { m: ['q', q], t, ok: [ok], op: C.baraja([ok, ...mal]), por, fu, sf: !fu, sup: `<p class="suave">${uni(u) === D.UNIDADES[u - 1] ? uni(u) : `${uni(u)}: ${D.UNIDADES[u - 1]}`}</p>` } };
const funcion = (id) => { const f = D.FUNCIONES; return { t: `¿Para qué función es ${el(id)} ${min(I[id][0])}?`, ok: I[id][1].map((x) => f[x]), op: Object.values(f), por: I[id][2], sup: cuadro(dib(id)) } };
const nombre = (id) => ({ m: ['i', id], t: '¿Cómo se llama?', ok: [nom(id)], op: C.baraja([id, ...tres(id)]).map(nom), por: `${I[id][3]} ${I[id][2]}`, sup: cuadro(dib(id)) });
const duelo = ([a, b, dif]) => { const id = Math.random() < 0.5 ? a : b; return { m: ['i', id], t: '¿Cuál de las dos es?', ok: [nom(id)], op: C.baraja([a, b]).map(nom), por: dif, sup: cuadro(dib(id)) } };
const parte = (c) => { const [l, k] = c.split(':'), p = L[l].p; return { m: ['a', c], t: '¿Qué es lo marcado?', ok: [p[k][0]], op: C.baraja([k, ...C.baraja(Object.keys(p).filter((x) => x !== k)).slice(0, 3)]).map((x) => p[x][0]), por: p[k][1], fu: L[l].fu, sup: cuadro(An.Lamina(l, { sel: k, mudo: true, fija: true })) } };
const pieza = (t) => { const [, sig, ej] = Cl.TERMINOS.find((x) => x[0] === t), suf = t[0] === '-'; return { m: ['t', t], t: `¿Qué significa «${t}»?`, ok: [sig], op: C.baraja([sig, ...C.baraja(Cl.TERMINOS.filter((x) => x[0] !== t && (x[0][0] === '-') === suf)).slice(0, 3).map((x) => x[1])]), por: ej + '.', sup: '<p class="suave">Las palabras de la cirugía</p>' } };
const deClase = ([t, ok, mal, por]) => ({ t, ok: [ok], op: C.baraja([ok, ...mal]), por });
const ronda = () => { const h = C.dia(), de = (ids, o, n) => C.elegir(ids, o, h, n), i = de(IDS, P.i, 4); return C.baraja([...i.slice(0, 3).map(nombre), funcion(i[3]), ...de(QS, P.q, 4).map(tarea), ...de(PARTES, P.a, 3).map(parte), ...de(TS, P.t, 1).map(pieza)]) };
function vPreg() {
  const n = J.l.length; if (J.i === n) { const c = J.de[0] === 'clase' && Cl.CLASES[Cl.CLASES.findIndex((x) => x.id === J.de[1]) + 1];
    return final(J.t, J.nota, J.mal.length ? `<h2>Para repasar</h2><div class="lista">${J.mal.map((x) => `<div class="err">${x.sup && !x.sup.startsWith('<p') ? x.sup : ''}<b>${esc(x.t)}</b><span class="suave">${x.puse ? `Pusiste: ${esc(x.puse)}. ` : ''}<b class="bien">${esc(x.ok.join(' o '))}.</b> ${esc(x.por)}</span></div>`).join('')}</div>` : '', J.de, (J.mal.length ? '<button class="btn" data-a="errores">Practicar solo lo que erré</button>' : '') + (c ? `<button class="btn ${J.mal.length ? 'alt' : ''}" data-a="clase" data-v="${c.id}">Siguiente clase</button>` : '')) }
  const x = J.l[J.i], ya = J.r !== null, ve = ya && !J.ex, bien = x.ok.includes(J.r);
  return `<div class="w preg">${cabe(J.t, J.i, n)}${x.sup || ''}${x.v ? '<p class="suave">Otra vez, para fijarla.</p>' : ''}<h2>${esc(x.t)}</h2>
    <div class="ops">${x.op.map((o, i) => `<button class="op ${ve ? (x.ok.includes(o) ? 'si' : o === J.r ? 'no' : '') : ''}" data-a="resp" data-v="${esc(o)}" ${ve ? 'disabled' : ''} ${J.ex ? `aria-pressed="${o === J.r}"` : ''}><kbd aria-hidden="true">${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>
    <div role="status">${ve ? `<div class="nota"><p><b class="${bien ? 'bien' : 'mal'}">${bien ? 'Bien.' : 'No.'}</b> ${!bien && x.con ? esc(x.con[J.r]) + ' ' : ''}${esc(x.por)}</p>${x.fu ? `<p class="suave">Fuente: ${esc(x.fu)}</p>` : x.sf ? '<p class="suave">Todavía sin cotejar con una fuente.</p>' : ''}</div>` : ''}</div>${ya ? `<div class="acc"><button class="btn" data-a="sigueq">${J.i + 1 === J.l.length ? 'Ver resultado' : 'Siguiente'}</button></div>` : ''}</div>`;
}
function preguntas() {
  const h = C.dia(), rep = vence(P.q), us = [...new Set(D.PREGUNTAS.map((x) => x[0]))];
  return `<div class="w"><h1>Preguntas</h1><p>${rep ? `Hoy te toca repasar ${rep}. ` : ''}Las 14 primeras unidades son las de Fundamentos de Instrumentación Quirúrgica. El simulacro sale de ahí; lo demás va aparte.</p>
    <div class="acc"><button class="btn" data-a="examen" data-v="20">Simulacro de 20</button><button class="btn alt" data-a="examen" data-v="todo">Simulacro con todo</button><button class="btn alt" data-a="corta">Ronda corta de 8</button></div>
    <h2>Por unidad</h2><div class="lista">${us.map((u) => { const l = QS.filter((i) => D.PREGUNTAS[i][0] === u); return fila('unidad', u, D.UNIDADES[u - 1], `${uni(u) === D.UNIDADES[u - 1] ? '' : uni(u) + ', '}${plu(l.length, 'pregunta', 'preguntas')}`, `${l.filter((i) => P.q[i]?.[0] >= 2).length} de ${l.length} firmes`) }).join('')}</div></div>`;
}

/* ---------- aprender ---------- */
function aprender() {
  return `<div class="w"><h1>Aprender</h1><p>Clases cortas, para leer en pocos minutos. Cada una cierra con tres preguntas.</p>
    <div class="dos">${[...new Set(Cl.CLASES.map((c) => c.de))].map((g) => `<section><h2>${g}</h2><div class="lista">${Cl.CLASES.filter((c) => c.de === g).map((c) => fila('clase', c.id, c.n, `${c.t.length} tarjetas`, P.j['c-' + c.id] ? mejor('c-' + c.id) : 'Leer')).join('')}</div></section>`).join('')}
    <section><h2>Consultar</h2><div class="lista">${enlace('posiciones', 'Posiciones del paciente', 'Dibujo, uso y cuidados de cada una')}${enlace('glosario', 'Glosario', `${Cl.GLOSARIO.length} términos y ${Cl.TERMINOS.length} piezas de palabras`)}${enlace('programa', 'Programa, libros y fuentes', 'Materias de la UBA, bibliografía y con qué se cotejó')}</div></section></div></div>`;
}
const muestra = (x) => (!x ? '' : typeof x === 'string' ? cuadro(An.Lamina(x.slice(4), { fija: true })) : `<div class="campo muestra">${x.map((i) => `<figure>${dib(i)}<figcaption>${esc(nom(i))}</figcaption></figure>`).join('')}</div>`);
function vClase() {
  const c = J.c, [t, x, d] = c.t[J.i], ult = J.i + 1 === c.t.length;
  return `<div class="w clase">${cabe(c.n, J.i, c.t.length)}<article class="tarjeta">${muestra(d)}<h2>${t}</h2><p>${x}</p></article>
    <div class="acc">${J.i ? '<button class="btn alt" data-a="antes">Anterior</button>' : ''}<button class="btn" data-a="${ult ? 'examina' : 'despues'}">${ult ? 'Hacer las 3 preguntas' : 'Seguir'}</button></div><p class="suave">Tarjeta ${J.i + 1} de ${c.t.length}. Fuente: ${c.fu}.</p></div>`;
}
const lGlos = () => { const b = sinTilde(G), v = (...x) => !b || x.some((y) => sinTilde(y).includes(b)), g = Cl.GLOSARIO.filter((x) => v(...x)), t = Cl.TERMINOS.filter((x) => v(...x)), tab3 = (l) => l.map((x) => `<div><b>${x[0]}</b><span class="suave">${x[1]}. ${x[2]}.</span></div>`).join(''), fin = t.filter((x) => x[0][0] === '-'), org = t.filter((x) => x[0][0] !== '-');
  return g.length + t.length ? `<div class="dos">${g.length ? `<section><h2>Términos</h2><div class="lista">${g.map((x) => `<div><b>${x[0]}</b><span class="suave">${x[1]}</span></div>`).join('')}</div></section>` : ''}<div class="pila">${fin.length ? `<section><h2>Cómo terminan</h2><div class="lista">${tab3(fin)}</div></section>` : ''}${org.length ? `<section><h2>Cómo empiezan</h2><div class="lista">${tab3(org)}</div></section>` : ''}</div></div>` : '<p>No hay nada con esas letras.</p>' };
const buscador = (c, v, t) => `<input class="busca" type="search" data-c="${c}" value="${esc(v)}" placeholder="${t}" aria-label="${t}" autocomplete="off">`;
const glosario = () => `<div class="w"><h1>Glosario</h1><p>Los nombres de las cirugías se arman con piezas. Con unas pocas entendés casi todas.</p><div class="acc"><button class="btn" data-a="terminos">Practicar 10 piezas</button></div>${buscador('glos', G, 'Buscar un término')}<div id="glos">${lGlos()}</div></div>`;

/* ---------- anatomía ---------- */
function anatomia() {
  return `<div class="w"><h1>Anatomía</h1><p>Lo que hay que ubicar para entender cada cirugía. Tocá una lámina para explorarla y después ponete a prueba.</p>
    ${[...new Set(Object.values(L).map((x) => x.de))].map((g) => `<h2>${g}</h2><div class="laminas">${Object.entries(L).filter(([, x]) => x.de === g).map(([k, x]) => { const ps = Object.keys(x.p); return `<button class="mini" data-a="lam" data-v="${k}"><span class="campo">${An.Lamina(k, { fija: true })}</span><b>${x.n}</b><span class="suave">${ps.filter((p) => P.a[k + ':' + p]?.[0] >= 2).length} de ${ps.length} firmes</span></button>` }).join('')}</div>`).join('')}
    <p class="aviso">Son esquemas propios, sin escala, hechos para ubicarse. Para estudiar en detalle, usá el atlas de tu cátedra.</p></div>`;
}
function vLam() {
  const l = L[J.id], toca = J.cola, k = toca && J.cola[J.i];
  if (toca && J.i === J.cola.length) return final(l.n, J.nota, J.mal.length ? `<h2>Para repasar</h2><div class="lista">${J.mal.map((x) => `<div><b>${l.p[x][0]}</b><span class="suave">${l.p[x][1]}</span></div>`).join('')}</div>` : '', ['toca', J.id], `<button class="btn" data-a="lam" data-v="${J.id}">Ver la lámina</button>`);
  const p = l.p[J.sel];
  return `<div class="w">${toca ? `${cabe(l.n, J.i, J.cola.length)}<h2 class="pide"><span class="suave">Tocá en el dibujo:</span> ${min(l.p[k][0])}</h2>` : `<div class="fila"><h1>${l.n}</h1>${volver}</div><p>${l.intro}</p>`}
    <div class="lamina"><div class="campo">${An.Lamina(J.id, toca ? { bien: J.ok ? k : '', mal: J.err, mudo: true } : { sel: J.sel })}</div>
    <div class="pila">${toca ? `<div role="status">${J.ok ? `<div class="nota"><p><b class="bien">Bien.</b> ${l.p[k][1]}</p></div>` : J.err ? `<p class="mal">Eso es: ${min(l.p[J.err][0])}. Probá otra vez.</p>` : ''}</div>${J.ok ? '<div class="acc"><button class="btn" data-a="siguep">Siguiente</button></div>' : '<div class="acc"><button class="btn alt" data-a="pista">Mostrame</button></div>'}`
      : `<div role="status" class="nota">${p ? `<h2>${p[0]}</h2><p>${p[1]}</p>` : '<p>Tocá una parte del dibujo o elegila en la lista.</p>'}</div><div class="acc"><button class="btn" data-a="toca" data-v="${J.id}">Ponerme a prueba</button></div><div class="chips">${Object.entries(l.p).map(([x, y]) => `<button class="chip" data-a="parte" data-v="${x}" aria-pressed="${x === J.sel}">${y[0]}</button>`).join('')}</div>
      ${D.CIRUGIAS.filter((c) => Cl.FICHAS[c.id].lam === J.id).length ? `<h3>Cirugías de esta zona</h3><div class="chips">${D.CIRUGIAS.filter((c) => Cl.FICHAS[c.id].lam === J.id).map((c) => `<button class="chip" data-a="ficha" data-v="${c.id}">${c.n}</button>`).join('')}</div>` : ''}<p class="suave">Fuente: ${l.fu}. Dibujo propio, sin escala.</p>`}</div></div></div>`;
}

/* ---------- consulta ---------- */
const lInst = () => { const b = sinTilde(B), l = IDS.filter((x) => (!F || I[x][1].includes(F)) && (!b || sinTilde(I[x].join(' ')).includes(b)));
  return l.length ? `<div class="bandejas">${l.map((x) => `<button class="mini" data-a="inst" data-v="${x}"><span class="campo">${dib(x)}</span><b>${esc(I[x][0])}</b><span class="suave">${D.FUNCIONES[I[x][1][0]]}${P.i[x]?.[0] >= 2 ? ', firme' : ''}</span></button>`).join('')}</div>` : '<p>No hay instrumentos con esas letras.</p>' };
function instrumental() {
  return `<div class="w"><h1>Instrumental</h1>${buscador('inst', B, 'Buscar por nombre o por uso')}<div class="chips">${[['', 'Todo'], ...Object.entries(D.FUNCIONES)].map(([k, n]) => `<button class="chip" data-a="filtro" data-v="${k}" aria-pressed="${F === k}">${n}</button>`).join('')}</div><div id="inst">${lInst()}</div>
    <p class="aviso">Son dibujos esquemáticos, sin escala, con los dientes y las puntas agudas en rojo. No reemplazan ver y tomar el instrumento real.</p>
    <h2>Hilos de sutura</h2><div class="tabla"><table><thead><tr>${['Hilo', 'Origen', 'Estructura', 'Permanencia', 'Uso típico'].map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${D.SUTURAS.map((s) => `<tr><th scope="row">${s[0]}</th>${['Origen', 'Estructura', 'Permanencia', 'Uso típico'].map((t, i) => `<td data-l="${t}">${s[i + 1]}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
}
function vInst() {
  const x = J.id, [n, f, uso, rec, fu] = I[x], par = Cl.CONFUNDE.filter((c) => c[0] === x || c[1] === x), cx = D.CIRUGIAS.filter((c) => c.p.some((p) => p[2].includes(x)));
  return `<div class="w"><div class="fila"><h1>${esc(n)}</h1>${volver}</div><div class="lamina"><div class="campo">${dib(x, 'Dibujo: ' + esc(n))}</div><div class="pila"><dl class="datos"><dt>Para qué se usa</dt><dd>${esc(uso)}</dd><dt>Cómo reconocerlo</dt><dd>${esc(rec)}</dd><dt>Función</dt><dd>${f.map((y, i) => (i ? min(D.FUNCIONES[y]) : D.FUNCIONES[y])).join(' y ')}</dd></dl>${fu ? `<p class="suave">Fuente del uso: ${esc(fu)}</p>` : '<p class="suave">Todavía sin cotejar con una fuente.</p>'}</div></div>
    ${par.length ? `<h2>No lo confundas con</h2><div class="bandejas">${par.map(([a, b, d]) => { const o = a === x ? b : a; return `<button class="mini" data-a="inst" data-v="${o}"><span class="campo">${dib(o)}</span><b>${esc(nom(o))}</b><span class="suave">${d}</span></button>` }).join('')}</div>` : ''}
    ${cx.length ? `<h2>Dónde lo vas a pasar</h2><div class="chips">${cx.map((c) => `<button class="chip" data-a="ficha" data-v="${c.id}">${c.n}</button>`).join('')}</div>` : ''}</div>`;
}
function programa() {
  const p = D.PROGRAMA, a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  return `<div class="w"><h1>Programa y libros</h1><p>Tecnicatura Universitaria en Instrumentación Quirúrgica, Facultad de Ciencias Médicas, UBA. Los programas son los del plan nuevo que publica la facultad. ${a(p.plan, 'Ver correlatividades')}.</p>
    <div class="dos"><section><h2>Materias ligadas al quirófano</h2><div class="lista">${p.materias.map(([y, m, u, q]) => `<div><b>${a(u, m)}</b><span class="suave">${q ? 'Acá practicás: ' + q[0].toLowerCase() + q.slice(1) : 'Todavía sin ejercicios'}</span><span class="dato">${y}.º año</span></div>`).join('')}</div></section>
    <section><h2>Bibliografía de los programas</h2>${p.libros.map(([m, l]) => `<h3>${m}</h3><ul class="libros">${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</section></div>
    <h2>Con qué se cotejó</h2><p>${D.PREGUNTAS.filter((x) => x[5]).length} de ${D.PREGUNTAS.length} preguntas y ${Object.values(D.INSTRUMENTAL).filter((x) => x[4]).length} de ${Object.keys(D.INSTRUMENTAL).length} instrumentos muestran la fuente. El resto todavía no se cotejó.</p><ul class="libros">${Object.values(D.FUENTES).map((x) => `<li>${esc(x).replace(/https:\S+/, (u) => `<a href="${u}" target="_blank" rel="noopener">Abrir</a>`)}</li>`).join('')}</ul>
    <p class="aviso"><b>Antes de estudiar con esto:</b> los ejercicios siguen los temas del programa, con redacción propia. No los revisó un docente. Si algo no coincide con tus apuntes o con tu institución, valen ellos. No es una app oficial de la UBA.</p>
    <h2>Tu progreso</h2><p>Se guarda solo en este navegador. Si borrás sus datos, se pierde. Guardá una copia para tenerla a mano o para pasarla a otro teléfono: al traerla se suma a lo que ya hiciste.</p><div class="acc"><button class="btn" data-a="copia">Guardar una copia</button><label class="btn alt archivo">Traer una copia<input type="file" data-c="trae" accept=".json,application/json"></label></div><div class="acc"><button class="btn alt" data-a="borrar">${borrar ? 'Tocá otra vez para borrar todo' : 'Borrar mi progreso'}</button></div></div>`;
}

/* ---------- cirugía completa ---------- */
const causa = (j, p) => Jo.camino(j, J.r).l.find((x) => Jo.varios(p.si).includes(x.op[J.r[x.id]]?.[2]));
const vFlojo = () => { const l = Jo.flojo(P.tem); return l.length ? `<section><h2>En qué fallás más</h2><p>Contando todas las cirugías completas que terminaste.</p><div class="lista">${l.map(([k, [a, b]]) => { const c = Cl.CLASES.find((x) => x.n === Jo.TEMAS[k][1]); return fila('clase', c.id, Jo.TEMAS[k][0], `Para repasar: ${c.n}`, `${a} mal de ${b}`) }).join('')}</div></section>` : '' };
const vLlaman = () => `<div class="w"><div class="fila"><h1>Guardia sorpresa</h1>${volver}</div>${Jo.Sala(0)}<p>Suena el teléfono: hay una cirugía. No sabés cuál.</p><p>Vas a ver la historia una sola vez. Leela bien: hay datos de más y uno que vas a tener que recordar.</p><div class="acc"><button class="btn" data-a="atiende">Atender</button></div>${vFlojo()}</div>`;
function vJornada() {
  const j = J.caso; if (!j) return vLlaman(); const n = j.pasos.length, gu = J.id === 'guardia';
  if (J.fin) return vLinea(j);
  if (!J.p) { const va = P.jor?.[J.id]; return `<section class="campo"><div class="w"><div class="fila"><h1>${gu ? 'Te toca: ' + min(j.n) : j.n + (['coronario', 'cadera', 'injerto', 'labio', 'carpo', 'rodilla', 'subdural'].includes(J.id) ? ' completo' : ' completa')}</h1>${volver}</div>${Jo.Sala(0, j.k)}<p>${j.caso}</p>${gu && va ? '<p>La historia ya la leíste cuando atendiste.</p>' : `<dl class="datos">${j.datos.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`}<p>Sos quien instrumenta. Vas a tomar todas las decisiones, desde la sala vacía hasta el final. Algunas vuelven más tarde.</p>
    <div class="acc">${va ? '<button class="btn" data-a="empieza" data-v="sigue">Seguir donde quedaste</button>' + (gu ? '<button class="btn alt" data-a="atiende">Tomar otra guardia</button>' : '<button class="btn alt" data-a="empieza" data-v="">Empezar de nuevo</button>') : '<button class="btn" data-a="empieza" data-v="">Empezar</button>'}</div></div></section>` }
  const p = j.pasos.find((x) => x.id === J.p), r = J.r[p.id], ya = r !== undefined, o = p.op[r], de = p.si && causa(j, p), cl = (i) => (ya && i === r ? (i ? 'no' : 'si') : '');
  return `<section class="campo"><div class="w">${cabe(j.n, j.pasos.indexOf(p), n)}${Jo.Sala(p.e, j.k, Jo.camino(j, J.r).hay, p.ve)}<div><p>Etapa ${p.e + 1} de ${j.etapas.length}: ${min(j.etapas[p.e])}</p><h2 style="font-size:26px">${p.t}</h2>${de ? `<p class="viene">Viene de antes. En «${de.t}» elegiste: ${esc(min(textoOp(de, J.r[de.id])))}.</p>` : ''}<p>${p.q}${/\?$/.test(p.q) ? '' : p.dib ? ' ¿Qué entregás?' : ' ¿Qué hacés?'}</p></div>
    ${p.dib ? `<div class="bandeja cuatro">${J.b.map((i, k) => `<button class="pieza ${cl(i)}" data-a="decide" data-v="${i}" ${ya ? 'disabled' : ''} aria-label="${P.nombres || ya ? esc(nom(p.op[i][0])) : 'Elemento ' + (k + 1)}">${dib(p.op[i][0])}${P.nombres || ya ? `<span>${esc(nom(p.op[i][0]))}</span>` : ''}</button>`).join('')}</div>` : `<div class="ops">${J.b.map((i, k) => `<button class="op ${cl(i)}" data-a="decide" data-v="${i}" ${ya ? 'disabled' : ''}><kbd aria-hidden="true">${k + 1}</kbd>${p.op[i][0]}</button>`).join('')}</div>`}
    <div role="status">${ya ? `<div class="nota"><p><b class="${r ? 'mal' : 'bien'}">${r ? 'No era lo mejor.' : 'Bien.'}</b> ${o[1]}</p><p class="suave">${p.fu ? 'Fuente: ' + p.fu : 'Todavía sin cotejar con una fuente.'}</p></div>` : ''}</div>
    ${ya ? `<div class="acc"><button class="btn" data-a="siguej">${Jo.camino(j, J.r).sig ? 'Seguir' : 'Ver todas tus decisiones'}</button></div>` : ''}</div></section>`;
}
const textoOp = (p, i) => (p.dib ? nom(p.op[i][0]) : p.op[i][0]);
/* El final: cada decisión en orden, lo que causó y lo que convenía. */
function vLinea(j) {
  const l = Jo.camino(j, J.r).l, mal = l.filter((p) => J.r[p.id]), vino = l.filter((p) => p.si).length;
  return `<div class="w"><h1>${j.n}: tus decisiones</h1><p><b class="puntaje">${J.nota} %</b> ${mal.length ? `Tomaste ${l.length} decisiones y ${mal.length === 1 ? 'una no fue la mejor' : mal.length + ' no fueron las mejores'}.${vino ? ` ${vino === 1 ? 'Un problema apareció' : vino + ' problemas aparecieron'} por algo que habías decidido antes.` : ''}` : `Tomaste ${l.length} decisiones y todas fueron las mejores. ${j.quien} salió sin sobresaltos.`}</p>${J.re ? '<p class="suave">Volviste a decidir en el medio, así que esta vez no cambia tu nota guardada.</p>' : ''}${j.cambio ? `<p>El dato que había que recordar: <b>${j.cambio[0]}: ${min(j.cambio[1])}</b>.</p>` : ''}${vFlojo()}
    ${j.etapas.map((e, n) => { const ps = l.filter((p) => p.e === n); return ps.length ? `<section><h2>${n + 1}. ${e}</h2><ol class="linea">${ps.map((p) => { const r = J.r[p.id], o = p.op[r], de = p.si && causa(j, p), ev = Jo.evita(p);
      return `<li class="${r ? 'peor' : ''}"><b>${p.t}</b>${de ? `<span class="suave">Apareció por lo que decidiste en «${de.t}».</span>` : ''}<span>${r ? '<b class="mal">Elegiste:</b>' : '<b class="bien">Bien:</b>'} ${esc(textoOp(p, r))}. ${o[1]}</span>${r ? `${o[2] ? `<span><b>Provocó:</b> ${Jo.EFECTOS[o[2]]}.</span>` : ''}<span><b>Convenía:</b> ${esc(textoOp(p, 0))}. ${p.op[0][1]}</span><button class="btn alt" data-a="revive" data-v="${p.id}">Volver a decidir desde acá</button>` : ev.length ? `<span class="suave">Evitaste: ${ev.map((x) => Jo.EFECTOS[x]).join(', o ')}.</span>` : ''}</li>` }).join('')}</ol></section>` : '' }).join('')}
    <div class="acc"><button class="btn" data-a="jornada" data-v="${J.id}">${j.cambio ? 'Otra guardia' : 'Hacerla de nuevo'}</button>${volver}</div><p class="suave">Es una técnica simplificada para practicar: cada equipo tiene su orden y sus preferencias.</p></div>`;
}

/* ---------- navegación ---------- */
const TABS = [['inicio', 'Inicio', 'M4 11l8-7 8 7v9h-6v-6h-4v6H4z'], ['aprender', 'Aprender', 'M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14'], ['practicar', 'Practicar', 'M4 20L15 9M13 7l4 4 3-3-4-4zM4 20h7'], ['anatomia', 'Anatomía', 'M12 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M5 11h14M12 11v5M9 21l3-6 3 6'], ['instrumental', 'Instrumental', 'M6 20l10-13M18 20L8 7M4 20a2 2 0 1 0 4 0 2 2 0 0 0-4 0M16 20a2 2 0 1 0 4 0 2 2 0 0 0-4 0M16 7l1-4M8 7L7 3']];
const SUB = { preguntas: 'practicar', glosario: 'aprender', programa: 'aprender', posiciones: 'aprender', plan: 'inicio' }, PAG = { inicio, aprender, practicar, anatomia, instrumental, preguntas, glosario, programa, posiciones, plan };
const VISTA = { pasaje: vPasaje, sectores: vSectores, error: vError, mesa: vMesa, recuento: vRecuento, orden: vOrden, preg: vPreg, jornada: vJornada, ficha: vFicha, clase: vClase, lam: vLam, inst: vInst };
/* Todo lo que se abre va por acá: así el botón Atrás del teléfono cierra el ejercicio y no la app. */
const entrada = () => { try { history.pushState({ j: 1 }, '') } catch { /* sin historial: igual anda Volver */ } };
const abre = (n) => { calla(); const caja = J && ['ficha', 'inst', 'lam'].includes(J.t0) && J.t0 !== n.t0; n.padre = J ? (caja ? J : J.padre) : null; if (!J) { n.y = scrollY; entrada() } else n.y = J.y; J = n; pinta(true) };
const cierra = () => { calla(); const p = J?.padre, y = J?.y; J = p || null; if (p) entrada(); pinta(true); if (!p && y) scrollTo(0, y) };
addEventListener('popstate', () => { if (J) cierra() });
function pinta(arriba) {
  $('#nav').innerHTML = TABS.map(([k, n, d]) => `<a href="#${k}" ${(SUB[tab] || tab) === k ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${n}</a>`).join('');
  const f = document.activeElement, k = f?.dataset?.a && [f.dataset.a, f.dataset.v];
  $('#main').innerHTML = J ? VISTA[J.t0]() : PAG[tab](); cabeza();
  if (arriba) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }) } else if (k) ([...document.querySelectorAll(`[data-a="${k[0]}"]`)].find((e) => (e.dataset.v ?? '') === (k[1] ?? '') && !e.disabled) || $('#main')).focus({ preventScroll: true });
}
const ruta = () => { const h = location.hash.slice(1); tab = Object.hasOwn(PAG, h) ? h : 'inicio'; J = null; borrar = 0; calla(); pinta(true) };
const cir = (v) => D.CIRUGIAS.find((c) => c.id === v), arranca = (l, t, de, id, mas = {}) => abre({ t0: 'preg', l, t, de, id, n0: l.length, i: 0, r: null, b: 0, mal: [], ...mas });
const foco = (q) => { const b = $(q); if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }) } };

/* Un error en las rondas vuelve al final, una sola vez, y no cambia la nota. */
const corrige = () => { const x = J.l[J.i], bien = x.ok.includes(J.r); if (!x.v) { if (bien) J.b++; else { J.mal.push({ ...x, puse: J.ex ? J.r : '' }); if (J.re) J.l.push({ ...x, v: true, op: C.baraja(x.op) }) } if (x.m) return marca(...x.m, bien) } guardar() };
const A = {
  cual(v) { H.r = v; marca('i', H.id, v === H.id); pinta(); foco('[data-a=otra]') }, otra() { nuevaH(); pinta(); scrollTo(0, 0) },
  salir() { if (history.state?.j) history.back(); else cierra() },
  ficha(v) { abre({ t0: 'ficha', c: cir(v) }) }, inst(v) { abre({ t0: 'inst', id: v }) },
  clase(v) { abre({ t0: 'clase', c: Cl.CLASES.find((c) => c.id === v), i: 0 }) }, antes() { J.i--; pinta(true) }, despues() { J.i++; pinta(true) },
  examina() { const c = J.c; arranca(c.q.map(deClase), c.n, ['clase', c.id], 'c-' + c.id) },
  lam(v) { abre({ t0: 'lam', id: v, sel: '' }) }, toca(v) { abre({ t0: 'lam', id: v, cola: C.baraja(Object.keys(L[v].p)), i: 0, err: '', f: false, ok: false, mal: [] }) },
  parte(v) { if (!J.cola) { J.sel = v; return pinta() } if (J.ok) return; const k = J.cola[J.i]; if (v === k) { J.ok = true; marca('a', J.id + ':' + k, !J.f); if (J.f) J.mal.push(k) } else { J.err = v; J.f = true } pinta(); if (J.ok) foco('[data-a=siguep]') },
  pista() { J.f = true; J.err = ''; A.parte(J.cola[J.i]) }, siguep() { J.i++; J.ok = J.f = false; J.err = ''; if (J.i === J.cola.length) termino('a-' + J.id, J.nota = C.pct(J.i - J.mal.length, J.i)); pinta(true) }, filtro(v) { F = v; pinta() },
  esp(v) { E = v; pinta() }, sim(v) { const [k, x] = v.split(':'); P.sim = { ...P.sim, [k]: x || !P.sim[k] }; escribe(); pinta() },
  pasaje(v) { const c = cir(v), o = { ...P.sim }; abre({ t0: 'pasaje', c, o, i: 0, b: bandeja(c), err: [], bien: null, mal: [], nota: 0, ver: false, texto: false, tarde: false, t: 0, imp: null, imps: o.imp ? sortea(c) : [] }); pideYa() },
  paso(v) { if (vale().includes(v)) { J.bien = v; if (J.o.reloj) J.t += segs() - J.queda; if (J.err.length || J.tarde) J.mal.push(J.i) } else J.err.push(v); pinta(); if (J.bien) foco('[data-a=sigue]'); else $('.mal')?.scrollIntoView({ block: 'center' }) },
  sigue() { J.i++; J.err = []; J.bien = null; J.texto = J.tarde = false; J.queda = undefined; const c = J.c, n = c.p.length; J.imp = J.imps.find((x) => x.en === J.i) || null;
    if (J.i === n) { const t = n + J.imps.length; termino('p-' + c.id, J.nota = C.pct(t - J.mal.length - J.imps.filter((x) => x.r).length, t)) } pinta(true); pideYa() },
  jornada(v) { abre({ t0: 'jornada', id: v, caso: v === 'guardia' ? P.jor?.guardia ? Jo.arma(P.gua) : null : Jo.JORNADAS[v], r: {}, p: null, b: [], fin: false, re: false, nota: 0 }) },
  atiende() { P.gua = Jo.sortea(P.gua?.k); const { guardia: _, ...x } = P.jor || {}; P.jor = x; escribe(); J.caso = Jo.arma(P.gua); pinta(true) },
  empieza(v) { J.r = v ? Jo.sana(J.caso, P.jor?.[J.id]) : {}; A.siguej() },
  decide(v) { const { id } = J; J.r[J.p] = +v; if (!J.re) { P.jor = { ...P.jor, [id]: J.r }; guardar() } pinta(); foco('[data-a=siguej]') },
  siguej() { const j = J.caso, s = Jo.camino(j, J.r).sig; if (s) { J.p = s.id; J.b = C.baraja(s.op.map((_, i) => i)) } else { J.fin = true; J.nota = Jo.nota(j, J.r); if (!J.re) { const { [J.id]: _, ...x } = P.jor || {}; P.jor = x; P.tem = Jo.suma(P.tem, j, J.r); termino('d-' + J.id, J.nota) } } pinta(true) },
  revive(v) { J.r = Jo.hasta(J.caso, J.r, v); J.re = true; J.fin = false; A.siguej() },
  salva(v) { J.imp.r = +v; pinta(); foco('[data-a=retoma]') }, retoma() { J.imp = null; pinta(true); pideYa() }, repite() { di(pedido()) }, texto() { J.texto = true; pinta() },
  ordena(v) { const c = cir(v), b = C.baraja(pide(c)); abre({ t0: 'sectores', c, b, pos: {}, sel: b[0], r: null }) },
  ubica(v) { J.pos[J.sel] = v; J.sel = J.b.find((x) => !J.pos[x]) || null; pinta(); if (!J.sel) foco('[data-a=controla]') }, saca(v) { delete J.pos[v]; J.sel = v; pinta(); scrollTo(0, 0) },
  controla() { J.r = J.b.filter((x) => !Cs.sector(x, I).includes(J.pos[x])); termino('o-' + J.c.id, J.nota = C.pct(J.b.length - J.r.length, J.b.length)); pinta(true) },
  error() { abre({ t0: 'error', mal: C.baraja(Object.keys(Cs.ESCENA)).slice(0, 4), hall: [], vis: [], msg: null, fin: false }) },
  marca(v) { if (J.fin || J.hall.includes(v)) return; const x = Cs.ESCENA[v]; if (J.mal.includes(v)) { J.hall.push(v); J.msg = [true, x[2]]; if (J.hall.length === J.mal.length) return A.rinde() } else { if (!J.vis.includes(v)) J.vis.push(v); J.msg = [false, x[1]] } pinta() },
  rinde() { J.fin = true; termino('errores', J.nota = C.pct(J.hall.length, J.mal.length + J.vis.length)); pinta(); $('.puntaje').scrollIntoView({ block: 'center' }) },
  imprevistos() { arranca(C.baraja(Cs.IMPREVISTOS).slice(0, 8).map((x) => ({ t: x.q + ' ¿Qué hacés?', ok: [x.op[0][0]], op: C.baraja(x.op.map((y) => y[0])), por: x.op[0][1], con: Object.fromEntries(x.op), fu: x.fu, sf: !x.fu, sup: `<p class="suave">${x.t}</p>` })), 'Imprevistos', ['imprevistos'], 'imprevistos') },
  posis() { const p = Cs.POSICIONES, op = (k) => C.baraja([k, ...C.baraja(Object.keys(p).filter((x) => x !== k)).slice(0, 3)]).map((x) => p[x][0]); arranca(C.baraja([...C.baraja(Object.keys(p)).slice(0, 6).map((k) => ({ t: '¿Qué posición es?', ok: [p[k][0]], op: op(k), por: `${p[k][1]} ${p[k][3]}`, fu: 'Fuller, p. ' + p[k][5], sup: cuadro(Cs.Posicion(k)) })), ...C.baraja(Cs.USOS).slice(0, 4).map(([c, k]) => ({ t: `¿Qué posición esperás para ${c}?`, ok: [p[k][0]], op: op(k), por: `${p[k][2]} ${p[k][3]}`, fu: 'Fuller, p. ' + p[k][5] }))]), 'Posiciones del paciente', ['posis'], 'posiciones') },
  coser() { arranca(C.baraja(Cs.COSER).slice(0, 10).map(([t, ok, mal, por, pg, a]) => ({ t, ok: [ok], op: C.baraja([ok, ...mal]), por, fu: pg && (/^\d/.test(pg) ? 'Fuller, p. ' + pg : pg), sf: !pg, sup: a && t.includes('dibujo') ? cuadro(Cs.Aguja(a)) : '' })), 'Agujas e hilos', ['coser'], 'coser') },
  senas() { arranca(C.baraja(Cs.SENAS).map(([s, q], _, l) => ({ t: s + '. ¿Qué pide?', ok: [q], op: C.baraja([q, ...C.baraja(l.filter((x) => x[1] !== q)).slice(0, 3).map((x) => x[1])]), por: 'Las señas cambian según el equipo: preguntá las de tu lugar.', fu: 'Saldaña, p. 77 y 78' })), 'Señas del cirujano', ['senas'], 'senas') },
  alcance(v) { P.plan = { ...P.plan, al: v, h: 0 }; escribe(); pinta() },
  copia() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'mesa-de-mayo', progreso: P })], { type: 'application/json' })); a.download = 'mesa-de-mayo-progreso.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Copia guardada en tus descargas.') },
  mesa(v) { const c = cir(v); abre({ t0: 'mesa', c, b: C.baraja([...pide(c), ...c.sobra]), s: [], r: null }) },
  pone(v) { J.s = J.s.includes(v) ? J.s.filter((x) => x !== v) : [...J.s, v]; pinta() },
  revisar() { const p = pide(J.c); J.r = C.mesa(p, J.c.sobra, J.s); J.nota = Math.max(0, C.pct(J.r.bien.length - J.r.demas.length, p.length)); termino('m-' + J.c.id, J.nota); pinta(true) },
  recuento() { abre({ t0: 'recuento', r: C.recuento(), d: { gasas: 0, compresas: 0, agujas: 0 }, fin: false }) },
  menos(v) { J.d[v] = Math.max(0, J.d[v] - 1); pinta() }, mas(v) { J.d[v] = Math.min(20, J.d[v] + 1); pinta() },
  cuenta() { J.fin = true; J.ok = J.r.every((x) => x.falta === J.d[x.k]); termino('recuento', J.ok ? 100 : 0); pinta(); $('.nota').scrollIntoView({ block: 'nearest' }) },
  orden(v) { const s = D.SECUENCIAS.find((x) => x[0] === v); abre({ t0: 'orden', s, i: 0, b: C.baraja(s[4].map((_, i) => i)), err: [], f: 0, nota: 0 }) },
  sigueorden(v) { v = +v; if (v === J.i) { if (J.err.length) J.f++; J.i++; J.err = []; if (J.i === J.s[4].length) termino('s-' + J.s[0], J.nota = C.pct(J.i - J.f, J.i)) } else { J.err.push(v); toast('Todavía no: falta algo antes.') } pinta(J.i === J.s[4].length) },
  ronda() { arranca(ronda(), 'Ronda del día', ['ronda'], 'ronda', { re: true }) },
  examen(v) { const todo = v === 'todo'; arranca(C.elegir(todo ? QS : fundamentos(), P.q, C.dia(), 20).map(tarea), todo ? 'Simulacro con todo' : 'Simulacro', ['examen', v], todo ? 'examen-todo' : 'examen', { ex: true }) },
  corta() { arranca(C.elegir(fundamentos(), P.q, C.dia(), 8).map(tarea), 'Ronda corta', ['corta'], 'corta', { re: true }) },
  unidad(v) { arranca(C.baraja(QS.filter((i) => D.PREGUNTAS[i][0] === +v)).map(tarea), D.UNIDADES[v - 1], ['unidad', v], 'u-' + v) },
  funciones() { arranca(C.baraja(IDS).slice(0, 10).map(funcion), '¿Para qué sirve?', ['funciones'], 'funciones') },
  nombres10() { arranca(C.elegir(IDS, P.i, C.dia(), 10).map(nombre), '¿Cómo se llama?', ['nombres10'], 'nombres', { re: true }) },
  duelos() { arranca(C.baraja(Cl.CONFUNDE).slice(0, 10).map(duelo), 'Los que se confunden', ['duelos'], 'duelos') },
  terminos() { arranca(C.elegir(TS, P.t, C.dia(), 10).map(pieza), 'Piezas de palabras', ['terminos'], 'terminos', { re: true }) },
  errores() { arranca(J.mal.map((x) => ({ ...x, puse: '', v: false, op: x.m?.[0] === 'q' ? C.baraja(x.op) : x.op })), J.t + ': repaso', J.de, null) },
  resp(v) { J.r = v; if (!J.ex) corrige(); pinta(); foco('[data-a=sigueq]') },
  sigueq() { if (J.ex) corrige(); J.i++; J.r = null; if (J.i === J.l.length) { if (J.id === 'ronda') P.ronda = C.dia(); termino(J.id, J.nota = C.pct(J.b, J.n0)) } pinta(true) },
  borrar() { if (!borrar) { borrar = 1; return pinta() } P = vacio(); H = null; borrar = 0; try { localStorage.removeItem(CLAVE) } catch { /* igual */ } pinta(); toast('Listo: progreso borrado.') }
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b) return A[b.dataset.a](b.dataset.v); const a = e.target.closest('nav a'); if (a && a.hash === '#' + tab) { e.preventDefault(); if (J) { J.padre = null; J.y = 0; A.salir() } else scrollTo(0, 0) } });
document.addEventListener('change', (e) => { const c = e.target.dataset.c; if (c === 'fecha') { const f = Date.parse(e.target.value) / 864e5; P.plan = Number.isInteger(f) ? { al: 'fund', ...P.plan, f, h: 0 } : null; escribe(); pinta() } if (c === 'trae') return trae(e.target.files[0]); if (c === 'nombres') { if (J.o.pide === 'nombre') J.ver = e.target.checked; else P.nombres = e.target.checked; escribe(); pinta(); $('#nombres').focus() } });
document.addEventListener('input', (e) => { const c = e.target.dataset.c; if (c === 'inst') { B = e.target.value; $('#inst').innerHTML = lInst() } if (c === 'glos') { G = e.target.value; $('#glos').innerHTML = lGlos() } });
/* Teclado: números para responder y Enter para seguir. */
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches?.('input')) return;
  const z = e.target.closest?.('.zona[data-a]'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return A[z.dataset.a](z.dataset.v) }
  if (/^[1-9]$/.test(e.key)) { const o = document.querySelectorAll(J ? '.op' : '.pieza[data-a=cual]')[e.key - 1]; if (o && !o.disabled) o.click() }
});
addEventListener('hashchange', ruta);
/* Si la página se recarga por una versión nueva, sigue donde estaba (solo cuando está publicada en Claude). */
const hot = window.claude?.hot, foto = () => ({ J, H, tab, F }), sigue = (d) => { ruta(); if (d?.tab) { ({ H, tab, F } = d); J = d.J; pinta() } };
hot?.snapshot?.(foto); if (hot?.ready) hot.ready(sigue); else sigue(hot?.data);
if ('serviceWorker' in navigator && self === top && /^https?:$/.test(location.protocol) && document.querySelector('link[rel=manifest]')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
