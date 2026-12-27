'use strict';
/* Cálculos sin pantalla. Se prueban en tests/calculos.mjs */
{
const DIAS = [0, 1, 3, 7, 15, 30]; // cada acierto espacia el repaso; un error lo trae de vuelta
const baraja = (a, r = Math.random) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]] } return x };
const dia = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
const repaso = (v, bien, hoy) => { const c = bien ? Math.min((v?.[0] ?? 0) + 1, DIAS.length - 1) : 0; return [c, hoy + DIAS[c]] };
const toca = (v, hoy) => !v || v[1] <= hoy;
/* Primero lo que ya se vio y toca repasar, después lo nuevo y al final lo que podía esperar. */
const elegir = (ids, prog, hoy, n, r) => { const g = [[], [], []]; for (const i of baraja(ids, r)) g[!prog[i] ? 1 : toca(prog[i], hoy) ? 0 : 2].push(i); return g.flat().slice(0, n) };
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

const TIPOS = [['gasas', 'Gasas', 10], ['compresas', 'Compresas', 5], ['agujas', 'Agujas', 1]], LUGARES = ['En la mesa', 'En el campo', 'Con el circulante'];
function recuento(r = Math.random) {
  const e = (n) => Math.floor(r() * n), falla = r() < 0.6 ? e(3) : -1;
  return TIPOS.map(([k, n, paq], i) => {
    const inicial = paq * (k === 'agujas' ? 3 + e(4) : 1 + e(3)), agregado = paq * e(3), falta = i === falla ? 1 + e(2) : 0;
    let resto = inicial + agregado - falta; const a = e(resto + 1), b = e(resto - a + 1);
    return { k, n, inicial, agregado, lugares: [a, b, resto - a - b], falta };
  });
}
const mesa = (ok, sobra, elegido) => { const s = new Set(elegido); return { bien: ok.filter((x) => s.has(x)), falta: ok.filter((x) => !s.has(x)), demas: sobra.filter((x) => s.has(x)) } };
const deMesa = (c) => [...new Set(c.p.flatMap((x) => x[2]))].filter((x) => x !== 'recuento');
/* Copia del progreso: se queda con lo mejor de las dos y descarta lo que no tenga la forma esperada. */
const num = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
const une = (a, b) => { const o = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {}), s = { ...a }; b = o(b);
  for (const k of ['i', 'q', 'a', 't']) { s[k] = { ...a[k] }; for (const [id, v] of Object.entries(o(b[k]))) if (Array.isArray(v) && v.length === 2 && num(v[0], 0, DIAS.length - 1) && num(v[1], 0, 1e6) && (!s[k][id] || v[0] > s[k][id][0])) s[k][id] = [v[0], v[1]] }
  if (b.tem) { s.tem = { ...a.tem }; for (const [id, v] of Object.entries(o(b.tem))) if (Array.isArray(v) && v.length === 2 && num(v[1], 1, 1e6) && num(v[0], 0, v[1]) && !(s.tem[id]?.[1] >= v[1])) s.tem[id] = [v[0], v[1]] }
  s.j = { ...a.j }; for (const [id, v] of Object.entries(o(b.j))) if (num(v?.mejor, 0, 100) && num(v?.veces, 0, 1e6)) s.j[id] = { mejor: Math.max(v.mejor, s.j[id]?.mejor ?? 0), veces: Math.max(v.veces, s.j[id]?.veces ?? 0) };
  s.dias = [...new Set([...a.dias, ...(Array.isArray(b.dias) ? b.dias.filter((x) => num(x, 0, 1e6)) : [])])].sort((x, y) => x - y).slice(-400); return s };
/* Plan hasta el examen: cuántas tareas tocan hoy. Los dos últimos días quedan para repasar, si hay lugar. */
const cuota = (pendientes, dias) => Math.ceil(pendientes / Math.max(1, dias > 4 ? dias - 2 : dias));
/* Mezcla varias listas para que no toque todo lo mismo seguido, respetando el orden de cada una. */
const alterna = (ls) => ls.flatMap((l, n) => l.map((x, i) => [(i + 0.5) / l.length, n, x])).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
const Core = { une, cuota, alterna, baraja, dia, repaso, toca, elegir, pct, recuento, mesa, deMesa, LUGARES };
if (typeof window === 'undefined') globalThis.Core = Core; else window.Core = Core;
}
