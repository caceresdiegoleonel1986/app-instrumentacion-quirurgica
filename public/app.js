'use strict';
{
const $ = (s) => document.querySelector(s), esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const D = window.Datos, C = window.Core, dib = window.Dibujo, I = D.INSTRUMENTAL, IDS = Object.keys(I), el = (id) => (/^(Mango|Separador|Estilete|Histerómetro|Portaagujas|Periostótomo|Disector)/.test(I[id][0]) ? 'el' : 'la'), NEURO = 15, nom = (id) => (I[id] || D.MATERIAL[id])[0], plu = (n, a, b) => `${n} ${n === 1 ? a : b}`;

/* ---------- progreso: solo en este navegador ---------- */
const CLAVE = 'mesa-de-mayo-1', vacio = () => ({ i: {}, q: {}, j: {}, dias: [], nombres: true });
let P = vacio(); try { P = { ...P, ...JSON.parse(localStorage.getItem(CLAVE) || '{}') } } catch { /* sin guardado: se practica igual */ }
const guardar = () => { const h = C.dia(); if (P.dias.at(-1) !== h) P.dias = [...P.dias, h].slice(-400); try { localStorage.setItem(CLAVE, JSON.stringify(P)) } catch { /* igual */ } cabeza() };
const racha = () => { let n = 0, d = C.dia(); const s = new Set(P.dias); if (!s.has(d)) d--; while (s.has(d--)) n++; return n };
const cabeza = () => { const r = racha(); $('#racha').textContent = r ? plu(r, 'día seguido', 'días seguidos') : '' };
const marca = (que, id, bien) => { P[que][id] = C.repaso(P[que][id], bien, C.dia()); guardar() };
const termino = (id, p) => { const x = P.j[id] || { mejor: 0, veces: 0 }; P.j[id] = { mejor: Math.max(x.mejor, p), veces: x.veces + 1 }; guardar() };
const mejor = (id) => (P.j[id] ? `Mejor: ${P.j[id].mejor} %` : 'Sin hacer');
let tt; const toast = (m) => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => (t.hidden = true), 3500) };

let tab = 'practicar', J = null, F = '', H = null, U = 0, borrar = 0; // J: ejercicio en curso. H: pregunta de la portada

/* ---------- reconocer ---------- */
const nuevaH = () => { const id = C.elegir(IDS, P.i, C.dia(), 1)[0], fam = IDS.filter((x) => x !== id && I[x][1][0] === I[id][1][0]), otras = C.baraja(IDS.filter((x) => x !== id && !fam.includes(x))); H = { id, op: C.baraja([id, ...[...C.baraja(fam), ...otras].slice(0, 3)]), r: null } };
const sabe = (o) => Object.values(o).filter((v) => v[0] >= 2).length;

const bPasaje = (c) => `<button data-a="pasaje" data-v="${c.id}"><b>${c.n}</b><span class="suave">${c.p.length} pasos</span><span class="dato">${mejor('p-' + c.id)}</span></button>`;
const bMesa = (c, pre = '') => `<button data-a="mesa" data-v="${c.id}"><b>${pre}${pre ? c.n.toLowerCase() : c.n}</b><span class="suave">${plu(pide(c).length, 'elemento', 'elementos')}</span><span class="dato">${mejor('m-' + c.id)}</span></button>`;
const bOrden = (s) => `<button data-a="orden" data-v="${s[0]}"><b>${s[1]}</b><span class="suave">${s[4].length} pasos</span><span class="dato">${mejor('s-' + s[0])}</span></button>`;
function practicar() {
  if (!H) nuevaH(); const h = H, ya = h.r !== null, bien = h.r === h.id;
  return `<section class="campo"><div class="w"><h1>¿Cuál es ${el(h.id)} ${esc(I[h.id][0][0].toLowerCase() + I[h.id][0].slice(1))}?</h1>
    <div class="bandeja cuatro">${h.op.map((x, n) => `<button class="pieza ${ya ? (x === h.id ? 'si' : x === h.r ? 'no' : '') : ''}" data-a="cual" data-v="${x}" ${ya ? 'disabled' : ''} aria-label="${ya ? esc(nom(x)) : 'Opción ' + (n + 1)}">${dib(x)}${ya ? `<span>${esc(nom(x))}</span>` : ''}</button>`).join('')}</div>
    ${ya ? `<div class="nota" role="status"><p><b>${bien ? 'Bien.' : 'No era esa.'}</b> ${esc(I[h.id][3])} ${esc(I[h.id][2])}</p></div><div class="acc"><button class="btn" data-a="otra">Otra</button></div>` : `<p>Reconocés ${sabe(P.i)} de ${IDS.length}. Las que errás vuelven antes.</p>`}
  </div></section>
  <div class="w"><div class="dos">
    <section><h2>Pasar el instrumental</h2><p class="suave">El cirujano avanza y vos elegís qué entregar.</p><div class="lista">${D.CIRUGIAS.filter((c) => !c.e).map(bPasaje).join('')}</div></section>
    <section><h2>Armar la mesa</h2><p class="suave">Elegí lo que hace falta y dejá afuera lo que no.</p><div class="lista">${D.CIRUGIAS.filter((c) => !c.e).map((c) => bMesa(c)).join('')}</div></section>
    <section><h2>Recuento y funciones</h2><div class="lista"><button data-a="recuento"><b>Recuento antes de cerrar</b><span class="suave">¿Está todo o falta algo?</span><span class="dato">${mejor('recuento')}</span></button><button data-a="funciones"><b>¿Para qué sirve?</b><span class="suave">10 instrumentos, por función</span><span class="dato">${mejor('funciones')}</span></button></div></section>
    <section><h2>Ordenar los pasos</h2><div class="lista">${D.SECUENCIAS.filter((s) => s[2] !== NEURO).map(bOrden).join('')}</div></section>
  </div><section><h2>Neurocirugía</h2><p class="suave">Procedimientos Quirúrgicos I y II, unidad 17. Las técnicas todavía no se cotejaron con un libro de instrumentación.</p><div class="dos"><div class="lista">${D.CIRUGIAS.filter((c) => c.e === 'neuro').map((c) => bPasaje(c) + bMesa(c, 'Mesa: ')).join('')}</div><div class="lista">${D.SECUENCIAS.filter((s) => s[2] === NEURO).map(bOrden).join('')}<button data-a="unidad" data-v="${NEURO}"><b>Preguntas de neurocirugía</b><span class="suave">${D.PREGUNTAS.filter((x) => x[0] === NEURO).length} preguntas</span><span class="dato">${mejor('u-' + NEURO)}</span></button></div></div></section>
  </div>`;
}

/* ---------- pasaje ---------- */
const pide = (c) => [...new Set(c.p.map((x) => x[2][0]))].filter((x) => x !== 'recuento');
const bandeja = (c) => C.baraja([...new Set([...C.deMesa(c), ...c.sobra, 'recuento'])]);
const volver = '<button class="btn alt" data-a="salir">Salir</button>';
const cabe = (t, i, n) => `<div class="fila"><h1>${t}</h1>${volver}</div><div class="barra" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${C.pct(i, n)}%"></i></div>`;
const final = (t, p, extra, de) => `<div class="w"><h1>${t}</h1><p><b style="font-size:44px">${p} %</b></p>${extra}<div class="acc"><button class="btn" data-a="${de[0]}" data-v="${de[1] || ''}">Hacerlo de nuevo</button>${volver}</div></div>`;
function vPasaje() {
  const c = J.c; if (J.i === c.p.length) return final(c.n, J.nota, J.mal.length ? `<h2>Para repasar</h2><div class="lista">${J.mal.map((i) => `<div><b>${c.p[i][1]}</b><span class="suave">${c.p[i][2].map(nom).map(esc).join(' o ')}. ${c.p[i][3]}</span></div>`).join('')}</div>` : '<p>Todo a la primera.</p>', ['pasaje', c.id]);
  const [tiempo, que, ok, por] = c.p[J.i];
  return `<section class="campo"><div class="w">${cabe(c.n, J.i, c.p.length)}<div><p>${tiempo}, paso ${J.i + 1} de ${c.p.length}</p><h2 id="que" style="font-size:26px">${que}</h2></div>
    <div role="status">${J.bien ? `<div class="nota"><p><b>${esc(nom(J.bien))}.</b> ${por}${ok.length > 1 ? ` También se acepta: ${ok.filter((x) => x !== J.bien).map(nom).map(esc).join(', ')}.` : ''}</p></div>` : J.err.length ? `<p class="mal">${esc(nom(J.err.at(-1)))}: no es para este paso. Probá con otro.</p>` : ''}</div>
    ${J.bien ? '<div class="acc"><button class="btn" data-a="sigue">Siguiente paso</button></div>' : ''}
    <div class="bandeja">${J.b.map((x) => `<button class="pieza ${x === J.bien ? 'si' : J.err.includes(x) ? 'no' : ''}" data-a="paso" data-v="${x}" ${J.bien || J.err.includes(x) ? 'disabled' : ''} aria-label="${esc(nom(x))}">${dib(x)}${P.nombres || J.bien ? `<span>${esc(nom(x))}</span>` : ''}</button>`).join('')}</div>
    <label class="si-no"><input type="checkbox" id="nombres" data-c="nombres" ${P.nombres ? 'checked' : ''}> Mostrar los nombres</label></div></section>
    <div class="w"><p class="suave">Técnica modelo para practicar (${c.m}), todavía sin cotejar con un libro. Cada equipo tiene su orden y sus preferencias.</p></div>`;
}

/* ---------- mesa ---------- */
function vMesa() {
  const c = J.c, r = J.r;
  return `<section class="campo"><div class="w"><div class="fila"><h1>Mesa para ${c.n.toLowerCase()}</h1>${volver}</div>
    <div role="status">${r ? `<div class="nota"><p><b>${J.nota} %.</b> ${r.falta.length ? `Faltó: ${r.falta.map(nom).map(esc).join(', ')}.` : 'No faltó nada.'} ${r.demas.length ? `No hacía falta: ${r.demas.map(nom).map(esc).join(', ')}.` : ''}</p></div>` : `<p>Hay ${pide(c).length} elementos necesarios. Llevás ${J.s.length}.</p>`}</div>
    <div class="acc">${r ? `<button class="btn" data-a="mesa" data-v="${c.id}">Armarla de nuevo</button><button class="btn alt" data-a="pasaje" data-v="${c.id}">Pasar el instrumental</button>` : `<button class="btn" data-a="revisar" ${J.s.length ? '' : 'disabled'}>Revisar la mesa</button>`}</div>
    <div class="bandeja">${J.b.map((x) => `<button class="pieza ${r ? (r.falta.includes(x) || r.demas.includes(x) ? 'no' : r.bien.includes(x) ? 'si' : '') : ''}" data-a="pone" data-v="${x}" aria-pressed="${J.s.includes(x)}" ${r ? 'disabled' : ''}>${dib(x)}<span>${esc(nom(x))}${r?.falta.includes(x) ? ' (faltó)' : r?.demas.includes(x) ? ' (sobra)' : ''}</span></button>`).join('')}</div>
  </div></section><div class="w"><p class="suave">Solo se muestra un ejemplar de cada uno. En la mesa real van varios y se suman suturas, gasas y compresas según el equipo.</p></div>`;
}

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

/* ---------- preguntas y funciones ---------- */
const uni = (u) => (u === NEURO ? 'Procedimientos I y II, unidad 17' : 'Unidad ' + u), fundamentos = () => D.PREGUNTAS.map((_, i) => i).filter((i) => D.PREGUNTAS[i][0] !== NEURO);
const tarea = (q) => { const [u, t, ok, mal, por, fu] = D.PREGUNTAS[q]; return { q, u, t, ok: [ok], op: C.baraja([ok, ...mal]), por, fu } };
const funcion = (id) => { const f = D.FUNCIONES; return { id, t: `¿Para qué función es ${el(id)} ${I[id][0][0].toLowerCase() + I[id][0].slice(1)}?`, ok: I[id][1].map((x) => f[x]), op: Object.values(f), por: I[id][2] } };
function vPreg() {
  const n = J.l.length; if (J.i === n) return final(J.t, J.nota, J.mal.length ? `<h2>Para repasar</h2><div class="lista">${J.mal.map((x) => `<div><b>${esc(x.t)}</b><span class="suave">${esc(x.ok.join(' o '))}. ${esc(x.por)}</span></div>`).join('')}</div>` : '<p>Todas bien.</p>', J.de);
  const x = J.l[J.i], ya = J.r !== null, bien = x.ok.includes(J.r);
  return `<div class="w">${cabe(J.t, J.i, n)}${x.id ? `<div class="ficha" style="max-width:420px"><div class="campo">${dib(x.id)}</div></div>` : `<p class="suave">${uni(x.u)}: ${D.UNIDADES[x.u - 1]}</p>`}<h2>${esc(x.t)}</h2>
    <div class="ops">${x.op.map((o) => `<button class="op ${ya ? (x.ok.includes(o) ? 'si' : o === J.r ? 'no' : '') : ''}" data-a="resp" data-v="${esc(o)}" ${ya ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
    <div role="status">${ya ? `<div class="nota"><p><b class="${bien ? 'bien' : 'mal'}">${bien ? 'Bien.' : 'No.'}</b> ${esc(x.por)}</p>${x.fu ? `<p class="suave">Fuente: ${esc(x.fu)}</p>` : x.id ? '' : '<p class="suave">Todavía sin cotejar con una fuente.</p>'}</div>` : ''}</div>${ya ? `<div class="acc"><button class="btn" data-a="sigueq">${J.i + 1 === n ? 'Ver resultado' : 'Siguiente'}</button></div>` : ''}</div>`;
}
function preguntas() {
  const h = C.dia(), todas = D.PREGUNTAS.map((_, i) => i), rep = todas.filter((i) => P.q[i] && C.toca(P.q[i], h)).length, us = [...new Set(D.PREGUNTAS.map((x) => x[0]))];
  return `<div class="w"><h1>Preguntas</h1><p>${rep ? `Hoy te toca repasar ${rep}. ` : ''}Siguen las unidades de Fundamentos de Instrumentación Quirúrgica; neurocirugía va aparte y no entra en el simulacro. Lo que errás vuelve enseguida y lo que sabés se espacia.</p>
    <div class="acc"><button class="btn" data-a="examen" data-v="20">Simulacro de 20</button><button class="btn alt" data-a="examen" data-v="8">Ronda corta de 8</button></div>
    <h2>Por unidad</h2><div class="lista">${us.map((u) => { const l = todas.filter((i) => D.PREGUNTAS[i][0] === u); return `<button data-a="unidad" data-v="${u}"><b>${D.UNIDADES[u - 1]}</b><span class="suave">${uni(u)}, ${plu(l.length, 'pregunta', 'preguntas')}</span><span class="dato">${l.filter((i) => P.q[i]?.[0] >= 2).length} de ${l.length} firmes</span></button>` }).join('')}</div></div>`;
}

/* ---------- consulta ---------- */
function instrumental() {
  const l = IDS.filter((x) => !F || I[x][1].includes(F));
  return `<div class="w"><h1>Instrumental</h1><div class="chips">${[['', 'Todo'], ...Object.entries(D.FUNCIONES)].map(([k, n]) => `<button class="chip" data-a="filtro" data-v="${k}" aria-pressed="${F === k}">${n}</button>`).join('')}</div>
    <div class="fichas">${l.map((x) => `<article class="ficha"><div class="campo">${dib(x, 'Dibujo: ' + esc(I[x][0]))}</div><div><h3>${esc(I[x][0])}</h3><p class="suave">${I[x][1].map((f) => D.FUNCIONES[f]).join(' y ').replace(/ y (\S)/, (_, c) => ' y ' + c.toLowerCase())}</p><p>${esc(I[x][2])}</p><p><b>Cómo reconocerlo:</b> ${esc(I[x][3])}</p>${I[x][4] ? `<p class="suave">Fuente del uso: ${esc(I[x][4])}</p>` : ''}</div></article>`).join('')}</div>
    <p class="aviso">Son dibujos esquemáticos, sin escala, con los dientes y las puntas agudas en rojo. No reemplazan ver y tomar el instrumento real.</p>
    <h2>Hilos de sutura</h2><div class="tabla"><table><thead><tr>${['Hilo', 'Origen', 'Estructura', 'Permanencia', 'Uso típico'].map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${D.SUTURAS.map((s) => `<tr><th scope="row">${s[0]}</th>${['Origen', 'Estructura', 'Permanencia', 'Uso típico'].map((t, i) => `<td data-l="${t}">${s[i + 1]}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
}
function programa() {
  const p = D.PROGRAMA, a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  return `<div class="w"><h1>Programa y libros</h1><p>Tecnicatura Universitaria en Instrumentación Quirúrgica, Facultad de Ciencias Médicas, UBA. Los programas son los del plan nuevo que publica la facultad. ${a(p.plan, 'Ver correlatividades')}.</p>
    <div class="dos"><section><h2>Materias ligadas al quirófano</h2><div class="lista">${p.materias.map(([y, m, u, q]) => `<div><b>${a(u, m)}</b><span class="suave">${q ? 'Acá practicás: ' + q[0].toLowerCase() + q.slice(1) : 'Todavía sin ejercicios'}</span><span class="dato">${y}.º año</span></div>`).join('')}</div></section>
    <section><h2>Bibliografía de los programas</h2>${p.libros.map(([m, l]) => `<h3>${m}</h3><ul class="libros">${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</section></div>
    <h2>Con qué se cotejó</h2><p>${D.PREGUNTAS.filter((x) => x[5]).length} de ${D.PREGUNTAS.length} preguntas y ${Object.values(D.INSTRUMENTAL).filter((x) => x[4]).length} de ${Object.keys(D.INSTRUMENTAL).length} instrumentos muestran la fuente y la página. El resto todavía no se cotejó.</p><ul class="libros">${Object.values(D.FUENTES).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="aviso"><b>Antes de estudiar con esto:</b> los ejercicios siguen los temas del programa, pero no están tomados de los libros de la bibliografía ni revisados por un docente. Si algo no coincide con tus apuntes o con tu institución, valen ellos. No es una app oficial de la UBA.</p>
    <h2>Tu progreso</h2><p>Se guarda solo en este navegador. Si borrás sus datos, se pierde.</p><div class="acc"><button class="btn alt" data-a="borrar">${borrar ? 'Tocá otra vez para borrar todo' : 'Borrar mi progreso'}</button></div></div>`;
}

/* ---------- navegación ---------- */
const TABS = [['practicar', 'Practicar', 'M4 20L15 9M13 7l4 4 3-3-4-4zM4 20h7'], ['instrumental', 'Instrumental', 'M4 5h16v14H4zM4 10h16M10 10v9'], ['preguntas', 'Preguntas', 'M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 18h.01M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0'], ['programa', 'Programa', 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM9 8h6M9 12h6']];
const VISTA = { pasaje: vPasaje, mesa: vMesa, recuento: vRecuento, orden: vOrden, preg: vPreg };
function pinta(arriba) {
  $('#nav').innerHTML = TABS.map(([k, n, d]) => `<a href="#${k}" ${tab === k ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${n}</a>`).join('');
  const f = document.activeElement, k = f?.dataset?.a && [f.dataset.a, f.dataset.v];
  $('#main').innerHTML = J ? VISTA[J.t0]() : { practicar, instrumental, preguntas, programa }[tab](); cabeza();
  if (arriba) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }) } else if (k) ([...document.querySelectorAll(`[data-a="${k[0]}"]`)].find((e) => (e.dataset.v ?? '') === (k[1] ?? '') && !e.disabled) || $('#main')).focus({ preventScroll: true });
}
const ruta = () => { const h = location.hash.slice(1); tab = TABS.some((t) => t[0] === h) ? h : 'practicar'; J = null; borrar = 0; pinta(true) };
const cir = (v) => D.CIRUGIAS.find((c) => c.id === v), arranca = (l, t, de, id) => { J = { t0: 'preg', l, t, de, id, i: 0, r: null, b: 0, mal: [] }; pinta(true) };

const A = {
  cual(v) { H.r = v; marca('i', H.id, v === H.id); pinta() }, otra() { nuevaH(); pinta() },
  salir() { J = null; pinta(true) }, filtro(v) { F = v; pinta() },
  pasaje(v) { const c = cir(v); J = { t0: 'pasaje', c, i: 0, b: bandeja(c), err: [], bien: null, mal: [], nota: 0 }; pinta(true) },
  paso(v) { if (J.c.p[J.i][2].includes(v)) { J.bien = v; if (J.err.length) J.mal.push(J.i) } else J.err.push(v); pinta(); if (J.bien) $('[data-a=sigue]').scrollIntoView({ block: 'nearest' }); else scrollTo(0, 0) },
  sigue() { J.i++; J.err = []; J.bien = null; if (J.i === J.c.p.length) termino('p-' + J.c.id, J.nota = C.pct(J.i - J.mal.length, J.i)); pinta(true) },
  mesa(v) { const c = cir(v); J = { t0: 'mesa', c, b: C.baraja([...pide(c), ...c.sobra]), s: [], r: null }; pinta(true) },
  pone(v) { J.s = J.s.includes(v) ? J.s.filter((x) => x !== v) : [...J.s, v]; pinta() },
  revisar() { const p = pide(J.c); J.r = C.mesa(p, J.c.sobra, J.s); J.nota = Math.max(0, C.pct(J.r.bien.length - J.r.demas.length, p.length)); termino('m-' + J.c.id, J.nota); pinta(true) },
  recuento() { J = { t0: 'recuento', r: C.recuento(), d: { gasas: 0, compresas: 0, agujas: 0 }, fin: false }; pinta(true) },
  menos(v) { J.d[v] = Math.max(0, J.d[v] - 1); pinta() }, mas(v) { J.d[v] = Math.min(20, J.d[v] + 1); pinta() },
  cuenta() { J.fin = true; J.ok = J.r.every((x) => x.falta === J.d[x.k]); termino('recuento', J.ok ? 100 : 0); pinta(); $('.nota').scrollIntoView({ block: 'nearest' }) },
  orden(v) { const s = D.SECUENCIAS.find((x) => x[0] === v); J = { t0: 'orden', s, i: 0, b: C.baraja(s[4].map((_, i) => i)), err: [], f: 0, nota: 0 }; pinta(true) },
  sigueorden(v) { v = +v; if (v === J.i) { if (J.err.length) J.f++; J.i++; J.err = []; if (J.i === J.s[4].length) termino('s-' + J.s[0], J.nota = C.pct(J.i - J.f, J.i)) } else { J.err.push(v); toast('Todavía no: falta algo antes.') } pinta(J.i === J.s[4].length) },
  examen(v) { arranca(C.elegir(fundamentos(), P.q, C.dia(), +v).map(tarea), v === '20' ? 'Simulacro' : 'Ronda corta', ['examen', v], 'examen') },
  unidad(v) { U = +v; arranca(C.baraja(D.PREGUNTAS.map((_, i) => i).filter((i) => D.PREGUNTAS[i][0] === U)).map(tarea), D.UNIDADES[U - 1], ['unidad', v], 'u-' + v) },
  funciones() { arranca(C.baraja(IDS).slice(0, 10).map(funcion), '¿Para qué sirve?', ['funciones'], 'funciones') },
  resp(v) { const x = J.l[J.i], bien = x.ok.includes(v); J.r = v; if (bien) J.b++; else J.mal.push(x); if (x.id) guardar(); else marca('q', x.q, bien); pinta(); $('[data-a=sigueq]').scrollIntoView({ block: 'nearest' }) },
  sigueq() { J.i++; J.r = null; if (J.i === J.l.length) termino(J.id, J.nota = C.pct(J.b, J.i)); pinta(true) },
  borrar() { if (!borrar) { borrar = 1; return pinta() } P = vacio(); H = null; borrar = 0; try { localStorage.removeItem(CLAVE) } catch { /* igual */ } pinta(); toast('Listo: progreso borrado.') }
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b) return A[b.dataset.a](b.dataset.v); const a = e.target.closest('nav a'); if (a && a.hash === '#' + tab) { e.preventDefault(); J = null; pinta(true) } });
document.addEventListener('change', (e) => { if (e.target.dataset.c === 'nombres') { P.nombres = e.target.checked; guardar(); pinta(); $('#nombres').focus() } });
addEventListener('hashchange', ruta);
/* Si la página se recarga por una versión nueva, sigue donde estaba (solo cuando está publicada en Claude). */
const hot = window.claude?.hot, foto = () => ({ J, H, tab, F }), sigue = (d) => { ruta(); if (d?.tab) { ({ H, tab, F } = d); J = d.J; pinta() } };
hot?.snapshot?.(foto); if (hot?.ready) hot.ready(sigue); else sigue(hot?.data);
if ('serviceWorker' in navigator && self === top && /^https?:$/.test(location.protocol) && document.querySelector('link[rel=manifest]')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
