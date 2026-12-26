'use strict';
/* Dibujos esquemáticos propios. Muestran el rasgo que distingue a cada instrumento; no están a escala. */
{
const T = (d, w = 6) => `<path class="b" d="${d}" stroke-width="${w + 2.4}"/><path class="m" d="${d}" stroke-width="${w}"/>`; // varilla
const P = (d) => `<path class="p" d="${d}"/>`, L = (d, w = 1.3) => `<path class="l" d="${d}" stroke-width="${w}"/>`;
const est = (a, b, y1, y2, s = 4) => { let d = ''; for (let x = a; x <= b; x += s) d += `M${x} ${y1}V${y2}`; return L(d, 1.1) }; // estrías
const par = (s, g = 4) => `<g transform="rotate(${-g} J 45)">${s}</g><g transform="matrix(1 0 0 -1 0 90) rotate(${-g} J 45)">${s}</g>`;
const aro = (J, mordaza, crem = 1, g = 4) => `${T(`M31 27L${J} 45`)}${T(`M31 63L${J} 45`)}<g class="o"><ellipse cx="20" cy="21" rx="13" ry="11"/><ellipse cx="20" cy="69" rx="13" ry="11"/></g>${crem ? `${T('M46 31V42', 3.5)}${T('M50 59V46', 3.5)}${L('M44 35h4M44 39h4M48 50h4M48 54h4')}` : ''}${par(mordaza, g).replaceAll('J', J)}<circle class="t" cx="${J}" cy="45" r="4"/>`;
const recta = (J, X, h) => P(`M${J - 6} 45L${J} ${45 - h}Q${(J + X) / 2} ${44 - h} ${X} 41Q${X + 3} 45 ${X} 45Z`);
const lap = (punta) => `${T('M62 45H176', 5)}${P('M40 38H64V52H40Z')}<g class="o"><ellipse cx="22" cy="70" rx="12" ry="10"/><ellipse cx="48" cy="74" rx="12" ry="9"/></g>${T('M44 50L27 61', 5)}${T('M54 51L51 65', 5)}${punta}`;
const disec = (d) => `${P('M12 45Q14 38 30 39L120 29Q170 30 226 42L226 45Q168 36 120 36L30 45Z')}${P('M12 45Q14 52 30 51L120 61Q170 60 226 48L226 45Q168 54 120 54L30 45Z')}${est(84, 116, 33, 36, 5)}${est(84, 116, 54, 57, 5)}${d}`;
const S = {
  b4: P('M10 37H128L146 40V50L128 53H10Q6 45 10 37Z') + est(24, 96, 40, 50, 6) + `<path class="f" d="M140 39H176Q214 40 230 55Q196 62 166 53L140 51Z"/>` + L('M150 45H172', 3),
  b3: P('M10 41H140L156 42V48L140 49H10Q7 45 10 41Z') + est(28, 88, 42, 48, 6) + `<path class="f" d="M152 41H184Q204 42 210 50Q188 53 170 49L152 48Z"/>` + L('M160 45H176', 2),
  mayo: aro(112, P('M106 45L112 34Q160 31 202 42Q205 45 202 45Z'), 0, 7), metz: aro(150, P('M144 45L150 39Q184 37 220 43Q222 45 220 45Z'), 0, 7),
  dsd: disec(est(200, 224, 40, 43, 4) + est(200, 224, 47, 50, 4)), dcd: disec('<path class="r" d="M212 43L217 50L222 43Z"/><path class="r" d="M217 48L222 41L227 48Z"/>'),
  halsted: aro(104, recta(104, 152, 5) + est(112, 148, 42, 45, 4)), crile: aro(106, recta(106, 190, 7) + est(114, 186, 41, 45, 4)),
  kocher: aro(106, recta(106, 206, 7) + est(114, 196, 41, 45, 4) + '<path class="r" d="M199 44L203 52L207 44Z"/>'),
  mixter: `${T('M31 27L118 45')}${T('M31 63L118 45')}<g class="o"><ellipse cx="20" cy="21" rx="13" ry="11"/><ellipse cx="20" cy="69" rx="13" ry="11"/></g>${T('M46 31V42', 3.5)}${T('M50 59V46', 3.5)}${T('M118 45L188 50Q204 50 205 34L206 16', 6)}${T('M118 45L184 40Q194 39 195 30L196 16', 6)}<circle class="t" cx="118" cy="45" r="4"/>`,
  allis: aro(100, T('M100 45Q120 30 160 33L206 37', 5) + P('M202 32H212V45H202Z') + '<path class="r" d="M202 45l2 4 2-4 2 4 2-4 2 4 0-4Z"/>', 1, 1),
  babcock: aro(100, T('M100 45Q120 28 160 30L188 33', 5) + '<path class="v" d="M186 33L214 22V43H198Z"/>', 1, 1),
  aro: aro(112, T('M112 45L176 42', 6) + '<ellipse class="v" cx="199" cy="39" rx="22" ry="7"/>' + est(184, 214, 43, 46, 5), 1, 3),
  backhaus: aro(104, T('M104 45Q128 12 168 20Q190 26 192 46', 5) + '<path class="r" d="M189 44L193 56L195 43Z"/>', 1, 0),
  farabeuf: T('M34 72V34Q34 26 44 26H196Q206 26 206 34V60', 9) + L('M60 26H180'), volkmann: `${T('M52 45H168', 7)}<ellipse class="o1" cx="32" cy="45" rx="21" ry="13"/>${T('M168 22V68', 6)}${[22, 37, 53, 68].map((y) => T(`M168 ${y}H196Q210 ${y} 210 ${y + 11}`, 3.5)).join('')}`,
  doyen: `${T('M14 30H132', 8)}${T('M14 30V44', 8)}${P('M126 24H152Q204 22 212 78L196 82Q186 46 132 42Z')}${L('M146 32Q190 34 202 74')}`, gosset: `${T('M24 14H216', 7)}${est(60, 180, 11, 17, 5)}${T('M52 14V54Q52 72 72 72H88', 7)}${T('M188 14V54Q188 72 168 72H152', 7)}${P('M44 6H60V22H44Z')}${P('M180 6H196V22H180Z')}`,
  weitlaner: `${T('M31 27L120 45')}${T('M31 63L120 45')}<g class="o"><ellipse cx="20" cy="21" rx="13" ry="11"/><ellipse cx="20" cy="69" rx="13" ry="11"/></g>${T('M58 30Q66 45 58 60', 3.5)}${T('M120 45L186 22', 6)}${T('M120 45L186 68', 6)}${[0, 10, 20].map((k) => T(`M${166 + k} ${29 - k * 0.35}L${172 + k} ${14 - k * 0.35}`, 3) + T(`M${166 + k} ${61 + k * 0.35}L${172 + k} ${76 + k * 0.35}`, 3)).join('')}<circle class="t" cx="120" cy="45" r="4"/>`,
  estilete: T('M34 45H216', 3) + '<circle class="p" cx="220" cy="45" r="5"/>' + P('M12 38H36V52H12Z'), histero: T('M58 50H170Q206 50 222 28', 4) + '<circle class="p" cx="223" cy="27" r="5"/>' + P('M10 42H60V58H10Z') + est(80, 168, 44, 50, 11),
  porta: aro(128, P('M120 45L128 35Q152 35 168 40Q171 45 168 45Z') + L('M136 38l8 7M144 38l8 7M152 39l8 6M144 38l-7 7M152 38l-7 7M160 40l-6 5')),
  yankauer: T('M70 45H168Q196 45 220 28', 8) + P('M22 36H74V54H22Z') + L('M10 45H22', 8) + '<circle class="r" cx="218" cy="29" r="2.4"/>',
  ligadura: '<path class="h" d="M20 62C60 10 90 84 124 44S190 18 220 56"/>', malla: `<path class="v" d="M40 14H184Q208 14 208 45T184 76H40Z"/>${L(Array.from({ length: 13 }, (_, i) => `M${52 + i * 12} 16V74`).join('') + 'M42 28H204M42 40H207M42 52H207M42 64H202')}`,
  lazo: '<path class="h g" d="M30 74Q96 60 104 40Q112 12 136 20Q160 30 140 48Q120 62 214 74"/>', recuento: `<path class="p" d="M74 8H166V84H74Z"/>${L('M106 26H152M106 45H152M106 64H152', 3)}<path class="k" d="M84 26l5 5 9-10M84 45l5 5 9-10M84 64l5 5 9-10"/>`,
  veress: T('M70 45H206', 3) + P('M30 34H72V56H30Z') + '<path class="r" d="M204 42L228 45L204 48Z"/>' + T('M50 34V20', 6), trocar: P('M24 24H70V66H24Z') + P('M70 34H184L190 37V53L184 56H70Z') + '<path class="r" d="M190 38L222 45L190 52Z"/>' + est(90, 170, 35, 55, 8) + T('M56 24V12', 6),
  optica: T('M66 45H214', 7) + P('M20 30H66V60H20Z') + T('M50 60V78', 7) + '<path class="k2" d="M214 40L222 50V41Z"/>', grasper: lap(P('M176 45L180 38L222 32V38L186 45Z') + P('M176 45L180 52L222 58V52L186 45Z') + est(194, 220, 34, 38, 5) + est(194, 220, 52, 56, 5)),
  maryland: lap(T('M176 45Q196 38 218 20', 4) + T('M176 45Q202 48 224 28', 4)), hook: `${T('M62 45H190', 5)}${P('M20 34H64V56H20Z')}${T('M190 45H212V58', 3)}${L('M10 45H20', 4)}`,
  clipadora: lap(P('M174 38H206V41H190V49H206V52H174Z') + '<path class="k3" d="M210 41H222M210 49H222M210 41V49"/>'), tlap: lap(P('M176 45L186 38Q212 30 224 30Q212 42 186 46Z') + P('M176 45L186 52Q212 60 224 60Q212 48 186 44Z')),
  bolsa: '<path class="v" d="M84 26Q80 82 132 82T180 26Z"/><ellipse class="o1" cx="132" cy="26" rx="48" ry="10"/>' + T('M20 26H84', 5),
  legra: P('M14 36H112L128 41V49L112 54H14Q8 45 14 36Z') + est(28, 100, 39, 51, 6) + T('M126 45H190', 7) + P('M186 40L206 30H222Q228 45 222 60H206L186 50Z') + '<path class="r" d="M219 30H223Q230 45 223 60H219Q225 45 219 30Z"/>',
  penfield: T('M52 45H186', 5) + est(92, 148, 43, 47, 5) + P('M54 41Q30 30 14 40Q10 47 18 50Q36 52 54 49Z') + T('M186 45Q208 45 222 30', 4) + '<circle class="p" cx="223" cy="29" r="4"/>',
  gubia: `${T('M16 18Q70 20 126 44', 8)}${T('M16 72Q70 70 126 46', 8)}${L('M42 27Q66 45 42 63M50 29Q74 45 50 61', 2.4)}${P('M122 37H150V53H122Z')}<circle class="t" cx="136" cy="45" r="4"/>${P('M148 38Q180 14 220 40L214 43Q184 34 160 44Z')}${P('M148 52Q180 76 220 50L214 47Q184 56 160 46Z')}`,
  kerrison: `${T('M50 36L30 78', 8)}${T('M72 40Q74 62 60 78', 7)}${P('M36 26H84V42H36Z')}${T('M84 30H204', 4)}${T('M84 38H214', 4)}<path class="r" d="M200 26H207V35H200Z"/>${P('M212 24H219V41H212Z')}`,
  bipolar: `${T('M20 40L108 24L128 52L224 46', 5)}${T('M20 46L104 38L124 62L224 50', 5)}${P('M6 36H24V50H6Z')}${L('M0 40H6M0 46H6', 3)}`,
  espatula: P('M16 38H206Q226 38 226 45T206 52H16Q10 45 16 38Z') + L('M28 45H196'),
  raney: [40, 100, 160].map((x) => `${P(`M${x} 24H${x + 40}V34H${x + 10}V56H${x + 40}V66H${x}Z`)}${L(`M${x + 16} 38v14M${x + 24} 38v14`, 1.6)}`).join(''),
  trepano: P('M14 30H120L136 36V54L120 60H14Q8 45 14 30Z') + est(26, 100, 34, 56, 8) + T('M136 45H176', 7) + '<path class="f" d="M174 30H198L222 45L198 60H174Z"/>' + L('M182 32L194 58M194 32L206 54', 2),
  craneotomo: P('M14 32H118L134 38V52L118 58H14Q8 45 14 32Z') + est(26, 100, 36, 54, 8) + T('M134 45H156', 8) + '<path class="f" d="M156 42H206V48H156Z"/>' + L('M164 42l5 6M174 42l5 6M184 42l5 6M194 42l5 6', 1.6) + T('M156 58H214V46', 4) + T('M156 45V58', 4),
  cera: P('M60 26H180V64H60Z') + L('M60 38H180M60 52H180', 1.6) + '<path class="v" d="M96 34H144V56H96Z"/>',
  cotonoide: [22, 54].map((y, i) => `<path class="v" d="M${30 + i * 26} ${y - 8}H${88 + i * 26}V${y + 12}H${30 + i * 26}Z"/>${L(`M${36 + i * 26} ${y + 2}H${82 + i * 26}`, 2.4)}<path class="h" d="M${88 + i * 26} ${y + 2}Q160 ${y - 14} 222 ${y + 8}"/>`).join(''),
  frazier: T('M84 40L128 40Q146 40 158 50L222 74', 4) + P('M20 30H88V50H20Z') + '<circle class="r" cx="66" cy="40" r="4"/>' + L('M6 40H20', 7),
  placa: `${T('M34 34H142', 6)}${[34, 70, 106, 142].map((x) => `<circle class="p" cx="${x}" cy="34" r="10"/><circle class="t" cx="${x}" cy="34" r="4"/>`).join('')}${P('M176 24H200V32H176Z')}${T('M188 32V66', 5)}${L('M183 40l10 4M183 48l10 4M183 56l10 4', 1.8)}`,
  tunel: P('M10 34H50V56H10Z') + T('M50 45Q130 20 212 48', 5) + '<circle class="p" cx="216" cy="50" r="6"/>',
  cateter: `<path class="h g" d="M16 60Q90 10 214 42"/>${[150, 164, 178, 192, 206].map((x, i) => `<circle class="r" cx="${x}" cy="${[33, 34, 36, 38, 40][i]}" r="1.8"/>`).join('')}`,
  valvula: '<path class="h g" d="M10 45H82M158 45H230"/>' + P('M78 38Q92 22 120 22T162 38V52Q148 68 120 68T78 52Z') + L('M98 45H140M130 36L141 45L130 54', 3)
};
window.Dibujo = (id, alt = '') => `<svg class="ins" viewBox="0 0 240 90" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'}>${S[id] || ''}</svg>`;
window.Dibujo.hay = (id) => !!S[id];
}
