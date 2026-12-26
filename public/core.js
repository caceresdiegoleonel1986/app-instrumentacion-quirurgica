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
const Core = { baraja, dia, repaso, toca, elegir, pct, recuento, mesa, deMesa, LUGARES };
if (typeof window === 'undefined') globalThis.Core = Core; else window.Core = Core;
}
