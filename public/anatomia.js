'use strict';
/* Láminas de anatomía: dibujos esquemáticos propios, sin escala. En todas se mira al paciente de frente,
   así que su derecha queda a la izquierda de la pantalla (salvo el cráneo, que está de perfil).
   Cada parte: id: [nombre, para qué le sirve saberlo al instrumentador, dibujo]. */
{
const C = { piel: '#e8b89a', grasa: '#f2d675', apo: '#dfe6ea', musculo: '#c0564f', musculo2: '#a9443f', fascia: '#b9cdd6', perit: '#8fc7b5', hueso: '#efe6cf', higado: '#9c4a3c', bilis: '#6fae52', bilis2: '#8cc56b', tubo: '#e59a8c', tubo2: '#d47f70', colon: '#c98a5e', colon2: '#b5744a', arteria: '#d8263c', nervio: '#f0cf3e', glandula: '#d9756a', rosa: '#e7a3a0', rosa2: '#d98684', cartilago: '#cfe0e4', dura: '#9fb4d8', arac: '#c6d4ee', lcr: '#7ec4e8', pia: '#e6a5b8', corteza: '#c9a9b4', panc: '#e8c27a' };
const A = (d, c) => `<path class="hal" d="${d}"/><path class="a" d="${d}" fill="${c}"/>`; // superficie
const R = (d, c, w = 8, x = '') => `<path class="hal ln" d="${d}" stroke-width="${w + 8}"/><path class="ln" d="${d}" stroke="${c}" stroke-width="${w}" ${x}/><path class="toque" d="${d}" stroke-width="${Math.max(w, 22)}"/>`; // conducto o línea
const O = (x, y, rx, ry, c) => `<ellipse class="hal" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse class="a" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const par = (s, eje = 320) => s + `<g transform="matrix(-1 0 0 1 ${eje} 0)">${s}</g>`;
const TORSO = 'M70 8Q60 90 78 150Q84 200 62 260Q56 300 60 352H260Q264 300 258 260Q236 200 242 150Q260 90 250 8Z';
const CUERPO = `<path class="base" d="${TORSO}"/><path class="guia" d="M88 132Q112 70 160 48Q208 70 232 132M66 262L150 336M254 262L170 336"/><circle class="guia" cx="160" cy="190" r="5"/>`;
/* Cortes en capas: [id, nombre, texto, alto, color, adorno] */
const capas = (l) => { let y = 8; const p = {}; for (const [id, n, t, h, c, ad = ''] of l) { p[id] = [n, t, A(`M8 ${y}H312V${y + h}H8Z`, c) + (ad ? `<path class="adorno" d="${ad(y, h)}"/>` : '')]; y += h } return { alto: y + 8, p } };
const rayas = (inc, paso = 14) => (y, h) => { let d = ''; for (let x = 20; x < 300; x += paso) d += `M${x} ${y + 5}L${x + inc} ${y + h - 5}`; return d };
const globos = (y, h) => { let d = ''; for (let f = 0; f * 22 + 18 < h; f++) for (let x = 24 + (f % 2) * 12; x < 300; x += 26) d += `M${x} ${y + 14 + f * 22}a7 6 0 1 0 .1 0`; return d };

const pared = capas([
  ['piel', 'Piel', 'Se abre con el bisturí de piel, que después no se usa en planos profundos. Al cerrar, se presenta con pinza con dientes.', 26, C.piel],
  ['celular', 'Tejido celular subcutáneo', 'Es grasa: puede tener milímetros o muchos centímetros. Acá sangran vasos chicos, que se pinzan o se coagulan. De su espesor depende el largo de los separadores.', 70, C.grasa, globos],
  ['oblext', 'Oblicuo externo (mayor)', 'El más superficial de los tres músculos laterales. Su aponeurosis es firme: tijera de Mayo y pinza de Kocher.', 34, C.musculo, rayas(16)],
  ['oblint', 'Oblicuo interno (menor)', 'Sus fibras cruzan a las del externo. Por eso en la incisión de McBurney se separan sin cortarlas.', 34, C.musculo2, rayas(-16)],
  ['transv', 'Transverso del abdomen', 'El más profundo de los músculos laterales. Sus fibras corren horizontales.', 28, C.musculo, (y, h) => `M18 ${y + h / 3}H302M18 ${y + (2 * h) / 3}H302`],
  ['fascia', 'Fascia transversalis', 'Lámina fina por dentro del músculo. Su debilidad en la zona inguinal da lugar a la hernia directa.', 16, C.fascia],
  ['peritoneo', 'Peritoneo parietal', 'Serosa que tapiza la cavidad. Se levanta entre dos pinzas y se abre, para no lesionar el intestino. Antes de cerrarlo, recuento.', 14, C.perit]]);

const cabeza = capas([
  ['piel', 'Piel', 'Gruesa y muy irrigada: sangra mucho desde el primer corte.', 26, C.piel],
  ['celular', 'Tejido celular subcutáneo', 'Lleva los vasos del cuero cabelludo. El borde se comprime con clips de Raney.', 28, C.grasa, globos],
  ['galea', 'Gálea', 'Capa fibrosa y fuerte. Es la que da resistencia al cierre, por eso se sutura aparte.', 18, C.apo],
  ['laxo', 'Tejido laxo', 'Permite que el cuero cabelludo se deslice: por acá se levanta el colgajo.', 16, '#f3e3cf'],
  ['periostio', 'Pericráneo (periostio)', 'Se despega del hueso con la legra o periostótomo.', 14, C.fascia],
  ['hueso', 'Hueso (calota)', 'Trépano, craneótomo, gubia. Si sangra el borde, cera para hueso. Siempre con irrigación.', 50, C.hueso, (y, h) => { let d = ''; for (let x = 24; x < 300; x += 22) d += `M${x} ${y + h / 2}a5 4 0 1 0 .1 0`; return d }],
  ['dura', 'Duramadre', 'La meninge externa, muy resistente. Se separa del hueso con el Penfield. El hematoma epidural queda entre el hueso y esta capa.', 20, C.dura],
  ['arac', 'Aracnoides', 'Meninge media, fina como una tela de araña. El hematoma subdural queda entre la duramadre y esta capa.', 14, C.arac],
  ['lcr', 'Espacio subaracnoideo', 'Contiene el líquido cefalorraquídeo.', 20, C.lcr, (y, h) => { let d = ''; for (let x = 24; x < 300; x += 24) d += `M${x} ${y + 3}L${x + 7} ${y + h - 3}`; return d }],
  ['pia', 'Piamadre', 'Meninge interna, pegada a la superficie del cerebro. Tiene muchos vasos.', 10, C.pia],
  ['corteza', 'Corteza cerebral', 'No se toca con nada seco: cotonoides húmedos, aspiración fina y pinza bipolar.', 46, C.corteza, (y) => `M20 ${y + 20}q14 -16 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0`]]);

const region = (x, y, w, h) => `<rect class="hal" x="${x}" y="${y}" width="${w}" height="${h}"/><rect class="a reg" x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffffff2b"/>`;
const linea = (d) => R(d, '#ffe08a', 6);

const LAMINAS = {
  regiones: { n: 'Regiones del abdomen', de: 'Cirugía general', alto: 360, fu: 'Fuller, p. 495 y 496', base: CUERPO, intro: 'Dos líneas verticales y dos horizontales dividen el abdomen en nueve. Saber qué órgano hay en cada una anticipa la incisión y la caja que se va a usar.', p: {
    hd: ['Hipocondrio derecho', 'Hígado y vesícula. Es la zona de la colecistectomía.', region(78, 62, 42, 78)],
    epi: ['Epigastrio', 'Estómago y páncreas.', region(120, 62, 80, 78)],
    hi: ['Hipocondrio izquierdo', 'Bazo, muy irrigado: si se rompe, sangra mucho.', region(200, 62, 42, 78)],
    fd: ['Flanco derecho', 'Colon ascendente. Más atrás, el riñón derecho.', region(78, 140, 42, 98)],
    umb: ['Región umbilical', 'Asas de intestino delgado. En el ombligo suele ir el primer trocar.', region(120, 140, 80, 98)],
    fi: ['Flanco izquierdo', 'Colon descendente. Más atrás, el riñón izquierdo.', region(200, 140, 42, 98)],
    ild: ['Región ilíaca derecha', 'Ciego y apéndice. Es la zona de la incisión de McBurney.', region(78, 238, 42, 98)],
    hipo: ['Hipogastrio', 'Vejiga y, en la mujer, el útero. Es la zona de la incisión de Pfannenstiel.', region(120, 238, 80, 98)],
    ili: ['Región ilíaca izquierda', 'Colon sigmoideo.', region(200, 238, 42, 98)] } },
  incisiones: { n: 'Incisiones abdominales', de: 'Cirugía general', alto: 360, fu: 'Fuller, p. 497 y 498', base: CUERPO, intro: 'El nombre de la incisión ya te dice qué órgano se busca, qué planos se atraviesan y qué separadores van a hacer falta.', p: {
    supra: ['Mediana supraumbilical', 'Entra por la línea alba, que casi no tiene vasos. Da acceso a estómago, hígado, bazo y páncreas.', linea('M160 64V178')],
    infra: ['Mediana infraumbilical', 'Misma línea, por debajo del ombligo. Da acceso al intestino bajo y a la pelvis.', linea('M160 204V324')],
    para: ['Paramediana', 'Paralela a la línea media, al costado. Pasa por la vaina del músculo recto.', linea('M186 92V250')],
    subc: ['Subcostal', 'Sigue el borde de las costillas. A la derecha, para la vía biliar; a la izquierda, para el bazo.', linea('M150 80Q120 102 104 150')],
    mcb: ['McBurney', 'Oblicua y corta, abajo a la derecha. Separa los músculos sin cortarlos. Es la de la apendicectomía; expone poco.', linea('M88 219L122 257')],
    ing: ['Inguinal', 'Oblicua, sobre la ingle. Es la de la hernioplastia; también expone el cordón espermático.', linea('M228 260L192 296')],
    pfa: ['Pfannenstiel', 'Transversal baja, sobre el pubis. Fuerte y estética. Es la de la cesárea y la histerectomía.', linea('M124 316Q160 334 196 316')] } },
  pared: { n: 'Planos de la pared abdominal', de: 'Cirugía general', alto: pared.alto, fu: 'Fuller, p. 495 y 496', base: '', intro: 'Corte del costado del abdomen, de la piel hacia adentro. Se abre en este orden y se cierra al revés. En la línea media no hay músculo: se pasa por la línea alba.', p: pared.p },
  digestivo: { n: 'Tubo digestivo', de: 'Cirugía general', alto: 388, fu: 'Fuller, p. 495, 510 y 530', base: '', intro: 'Todo lo que toca el interior del tubo digestivo se considera contaminado y se aparta de la mesa.', p: {
    eso: ['Esófago', 'Baja por el tórax y atraviesa el diafragma para llegar al estómago.', R('M160 8V66', C.tubo, 13)],
    esto: ['Estómago', 'Ocupa el epigastrio y el hipocondrio izquierdo. Se toma con Babcock.', A('M153 62Q162 38 198 46Q238 60 224 110Q208 150 164 146Q148 142 150 132Q176 130 182 108Q184 86 166 76Z', C.tubo2)],
    duo: ['Duodeno', 'Primera parte del intestino delgado. Rodea la cabeza del páncreas y recibe la bilis.', R('M148 139Q120 140 120 160Q122 178 150 176', C.tubo, 12)],
    delg: ['Intestino delgado', 'Yeyuno e íleon. Cuelga del mesenterio, por donde llegan los vasos: para resecar un tramo hay que pinzar y ligar esos vasos.', R('M150 178V220Q150 230 160 230H198Q210 230 210 242T198 254H124Q112 254 112 266T124 278H198Q210 278 210 290T198 302H130Q112 304 98 304', C.tubo, 14)],
    cola: ['Colon ascendente', 'Sube por el flanco derecho.', R('M80 292V206', C.colon, 22)],
    colt: ['Colon transverso', 'Cruza de derecha a izquierda por debajo del estómago.', R('M84 194Q160 216 238 188', C.colon2, 20)],
    cold: ['Colon descendente', 'Baja por el flanco izquierdo.', R('M242 200V298', C.colon, 20)],
    sig: ['Colon sigmoideo', 'Tiene forma de S y llega al recto. Es donde más aparecen los divertículos.', R('M242 310Q242 340 210 334Q178 328 164 346', C.colon2, 17)],
    recto: ['Recto', 'Último tramo, dentro de la pelvis.', R('M163 358V380', C.colon, 18)],
    ciego: ['Ciego', 'Comienzo del colon, en la región ilíaca derecha. De acá nace el apéndice.', O(80, 312, 18, 16, C.colon2)],
    apen: ['Apéndice', 'Bolsa larga, angosta y sin salida. Su arteria viene por el mesoapéndice: se controla antes de cortar.', R('M76 328Q66 348 80 360', C.tubo2, 8)] } },
  biliar: { n: 'Hígado y vía biliar', de: 'Cirugía general', alto: 296, fu: 'Fuller, p. 535', base: '', intro: 'La bilis se forma en el hígado, se guarda en la vesícula y sale al duodeno. En la colecistectomía se cierran solo dos cosas: el conducto cístico y la arteria cística.', p: {
    hig: ['Hígado', 'Muy irrigado y fácil de desgarrar. Se separa con valvas anchas y protegidas; se sutura con aguja de punta roma.', A('M20 40Q60 10 180 18Q260 22 300 40Q280 90 210 92Q160 104 122 134Q40 170 24 120Q14 80 20 40Z', C.higado)],
    duo: ['Duodeno', 'Recibe la bilis y el jugo del páncreas.', R('M204 174Q148 164 146 210Q144 262 200 270H240', C.tubo, 24)],
    pan: ['Páncreas', 'La cabeza está en la curva del duodeno y la cola llega cerca del bazo.', A('M172 192Q206 178 290 174Q306 184 290 196Q226 206 198 238Q176 246 170 220Z', C.panc)],
    hder: ['Conducto hepático derecho', 'Trae la bilis del lóbulo derecho.', R('M138 74Q154 96 166 110', C.bilis2, 7)],
    hizq: ['Conducto hepático izquierdo', 'Trae la bilis del lóbulo izquierdo.', R('M200 72Q180 94 166 110', C.bilis2, 7)],
    hcom: ['Conducto hepático común', 'Unión de los dos hepáticos. No se corta en una colecistectomía.', R('M166 114V148', C.bilis, 9)],
    acis: ['Arteria cística', 'Lleva sangre a la vesícula. Se identifica, se cierra con clips y recién después se corta.', R('M204 128Q160 116 128 146', C.arteria, 4)],
    cis: ['Conducto cístico', 'Une la vesícula con la vía principal. Se cierra con clips y se corta entre ellos.', R('M118 138Q132 128 140 142T164 152', C.bilis2, 7)],
    col: ['Colédoco', 'Baja desde la unión con el cístico hasta el duodeno. Lesionarlo es la complicación más temida: por eso se identifica todo antes de clipar.', R('M166 158Q176 196 160 224', C.bilis, 9)],
    vat: ['Ampolla de Vater', 'Salida común del colédoco y del conducto del páncreas al duodeno. La regula el esfínter de Oddi.', O(156, 230, 7, 7, C.nervio)],
    ves: ['Vesícula biliar', 'Está pegada a la cara inferior del hígado. Se tracciona hacia arriba y se despega con el gancho.', A('M108 134Q84 156 88 186Q92 214 110 212Q130 206 126 180Q126 156 122 136Z', C.bilis)] } },
  utero: { n: 'Útero y anexos', de: 'Ginecología y obstetricia', alto: 262, fu: 'Fuller, p. 556 a 558', base: '', intro: 'Anexos son las trompas, los ovarios y sus ligamentos. La vejiga está justo adelante del útero: se separa y se protege con una valva.', p: {
    red: ['Ligamento redondo', 'Sostiene el útero hacia adelante. Suele ser lo primero que se pinza, corta y liga en la histerectomía.', par(R('M116 82Q88 120 82 172', C.apo, 6))],
    art: ['Arteria uterina', 'Llega por el costado, a la altura del cuello, muy cerca del uréter. Se pinza y se liga con cuidado.', par(R('M58 206Q104 188 128 158', C.arteria, 5))],
    trom: ['Trompa uterina', 'Tubo de pocos milímetros de ancho: se toma con Babcock, que no lo aplasta.', par(R('M114 60Q72 26 42 58Q30 74 44 92', C.rosa2, 10))],
    ova: ['Ovario', 'Produce hormonas y contiene los óvulos.', par(O(70, 112, 21, 13, C.apo))],
    cuerpo: ['Cuerpo del útero', 'Pared muscular gruesa (miometrio), con una mucosa por dentro (endometrio).', A('M112 66Q160 80 208 66Q204 122 184 148H136Q116 122 112 66Z', C.rosa2) + '<path class="adorno" d="M134 88Q160 96 186 88L162 142H158Z"/>'],
    fondo: ['Fondo del útero', 'La parte más alta, por encima de la entrada de las trompas.', A('M112 64Q160 22 208 64Q160 78 112 64Z', C.rosa)],
    cuello: ['Cuello del útero', 'Se comunica con la vagina. Lo que lo toca queda contaminado y se aparta de la mesa.', A('M137 150H183V192H137Z', C.rosa) + '<path class="adorno" d="M160 150V192"/>'],
    vag: ['Vagina', 'En la histerectomía total se corta alrededor del cuello, y la parte alta (cúpula) se sutura.', A('M126 194H194V254H126Z', '#eab9b3')] } },
  cuello: { n: 'Cuello y tiroides', de: 'Cabeza y cuello', alto: 306, fu: 'Fuller, p. 717 y 718', base: '', intro: 'En la tiroidectomía el cuello va hiperextendido. La glándula sangra mucho y tiene muy cerca dos estructuras que hay que conservar: el nervio laríngeo recurrente y las paratiroides.', p: {
    car: ['Arteria carótida', 'Corre a los costados. Se separa hacia afuera y nunca se tracciona con un instrumento con dientes.', par(R('M72 298V24', C.arteria, 14))],
    traq: ['Tráquea', 'Vía aérea. Una tiroides muy grande puede comprimirla. Tené presente dónde está la caja de traqueostomía.', A('M136 150H184V298H136Z', C.cartilago) + '<path class="adorno" d="M138 164H182M138 216H182M138 230H182M138 244H182M138 258H182M138 272H182M138 286H182"/>'],
    ctir: ['Cartílago tiroides', 'La "nuez". Sirve de referencia para la incisión.', A('M116 48L160 66L204 48L196 118Q160 138 124 118Z', C.cartilago)],
    cric: ['Cartílago cricoides', 'Anillo debajo del cartílago tiroides, arriba de la tráquea.', A('M134 128H186V147H134Z', C.fascia)],
    ist: ['Istmo de la tiroides', 'Une los dos lóbulos por delante de la tráquea.', A('M130 178H190V206H130Z', C.glandula)],
    lob: ['Lóbulos de la tiroides', 'Se movilizan de a poco: dos pinzas, corte en el medio y ligadura. Prepará muchas pinzas finas.', par(A('M128 122Q96 130 96 182Q98 236 122 240Q140 232 136 182Z', C.glandula))],
    rec: ['Nervio laríngeo recurrente', 'Mueve las cuerdas vocales. Pasa por detrás de la glándula, al costado de la tráquea. Se identifica y se conserva.', par(R('M130 298Q134 240 131 144', C.nervio, 4, 'stroke-dasharray="7 6"'))],
    para: ['Paratiroides', 'Suelen ser cuatro, chicas, detrás de la tiroides. Regulan el calcio. Se identifican para no sacarlas.', par(O(110, 158, 6, 5, C.nervio) + O(112, 216, 6, 5, C.nervio))] } },
  torax: { n: 'Tórax y pulmones', de: 'Tórax y corazón', alto: 340, fu: 'Fuller, p. 900 y 901', base: '<path class="base" d="M112 4H208L214 36Q296 48 304 120L300 332H20L16 120Q24 48 106 36Z"/>', intro: 'El pulmón derecho tiene tres lóbulos y el izquierdo dos. En una lobectomía se saca uno solo, con su bronquio y sus vasos.', p: {
    dia: ['Diafragma', 'Músculo que separa el tórax del abdomen. Es el principal de la respiración.', A('M28 318Q36 268 92 270Q132 276 160 296Q190 276 232 272Q286 268 292 318Q160 336 28 318Z', C.musculo)],
    ls: ['Lóbulo superior derecho', 'El más alto. Su vértice pasa por encima de la clavícula.', A('M126 66Q92 40 62 84Q46 114 42 152L132 160L134 90Z', C.rosa)],
    lm: ['Lóbulo medio derecho', 'Solo existe del lado derecho.', A('M41 157L132 165L133 216L84 200L38 184Z', C.tubo)],
    li: ['Lóbulo inferior derecho', 'Apoya sobre el diafragma.', A('M37 190L84 206L132 222L130 262Q92 246 36 274Z', C.rosa2)],
    lsi: ['Lóbulo superior izquierdo', 'Deja un hueco para el corazón.', A('M194 66Q228 40 258 84Q274 118 279 170L206 214Q188 180 188 150L186 90Z', C.rosa)],
    lii: ['Lóbulo inferior izquierdo', 'Para llegar hay que mover el superior. Tené una Duval para cada uno.', A('M280 177L208 220Q206 246 214 262Q244 250 284 274Z', C.rosa2)],
    tra: ['Tráquea', 'Baja por el medio y se divide en dos. El tubo del anestesista está adentro.', A('M149 10H171V108H149Z', C.cartilago) + '<path class="adorno" d="M150 24H170M150 38H170M150 52H170M150 66H170M150 80H170M150 94H170"/>'],
    bd: ['Bronquio derecho', 'Más recto que el izquierdo: los cuerpos extraños suelen ir a este lado.', R('M156 112L112 146', C.cartilago, 14)],
    bi: ['Bronquio izquierdo', 'Más largo y más acostado. Al cortar un bronquio, ese instrumental se aparta.', R('M165 112L218 136', C.cartilago, 14)],
    ple: ['Pleura', 'Doble hoja que envuelve el pulmón. Entre las dos hay presión negativa: si entra aire, el pulmón se colapsa.', par(R('M30 270Q26 100 78 58', '#f6f1c9', 5))],
    med: ['Mediastino', 'El espacio entre los pulmones: corazón, grandes vasos, tráquea, esófago y timo.', A('M142 150Q160 138 178 150L186 200Q196 250 176 276Q160 288 144 276Q136 240 142 150Z', C.musculo2)] } },
  corazon: { n: 'Corazón y coronarias', de: 'Tórax y corazón', alto: 340, fu: 'Fuller, p. 926 y 927', base: '', intro: 'Visto de frente. Las coronarias corren por la superficie: por eso el puente se cose por afuera, sin abrir las cavidades.', p: {
    vci: ['Vena cava inferior', 'Trae la sangre de la mitad de abajo del cuerpo. Es uno de los lugares donde se coloca una cánula.', A('M74 262H108V332H74Z', '#7f95cf')],
    vcs: ['Vena cava superior', 'Trae la sangre de la cabeza y los brazos.', A('M66 14H100V120H66Z', '#7f95cf')],
    ao: ['Aorta', 'La arteria más grande. Se clampea para operar con el corazón detenido, y de acá salen los puentes.', A('M112 146V80Q112 22 170 22Q226 24 228 78L202 80Q200 50 170 50Q142 50 142 82V146Z', C.arteria)],
    ap: ['Arteria pulmonar', 'Lleva a los pulmones sangre pobre en oxígeno.', A('M150 166L158 108Q164 84 196 88L254 92V114L206 114Q190 116 188 134L186 166Z', '#8fa3de')],
    ad: ['Aurícula derecha', 'Recibe las dos venas cavas.', A('M66 122Q104 112 122 146Q122 210 108 262Q62 268 52 212Q46 150 66 122Z', C.rosa2)],
    ai: ['Aurícula izquierda', 'Recibe la sangre que vuelve de los pulmones. De frente se ve apenas.', A('M192 136Q232 116 252 142Q258 164 242 176L194 166Z', C.rosa)],
    vd: ['Ventrículo derecho', 'Está adelante, justo detrás del esternón: cuidado al abrirlo.', A('M124 150L192 168Q200 230 212 312Q150 306 110 262Q124 210 124 150Z', C.musculo)],
    vi: ['Ventrículo izquierdo', 'El de pared más gruesa: manda sangre a todo el cuerpo.', A('M196 172L242 180Q286 220 266 274Q246 314 216 314Q206 236 196 172Z', C.musculo2)],
    cd: ['Coronaria derecha', 'Corre entre la aurícula y el ventrículo derechos.', R('M126 146Q120 206 112 254', '#ffd27a', 6)],
    da: ['Arteria interventricular anterior', 'Se la llama también descendente anterior. Baja por delante y es de las que más se operan.', R('M196 166Q200 230 216 300', '#ffd27a', 6)],
    cx: ['Arteria circunfleja', 'Rodea el corazón hacia atrás. Llegar exige levantarlo.', R('M206 170Q238 172 262 206', '#ffb35c', 6)] } },
  urinario: { n: 'Riñones y vía urinaria', de: 'Urología', alto: 372, fu: 'Fuller, p. 603 a 605', base: `<path class="base" d="${TORSO}"/>`, intro: 'Los riñones están detrás del peritoneo. Por eso se puede llegar por el flanco sin abrir la cavidad abdominal.', p: {
    aor: ['Aorta', 'De acá salen las arterias renales, casi en ángulo recto.', A('M164 12H186V206L214 240H190L175 222L162 240H146L164 206Z', C.arteria)],
    cav: ['Vena cava inferior', 'A la derecha del paciente. Es de pared fina: si se lastima, sangra mucho.', A('M134 12H158V204L142 236H122L134 206Z', '#7f95cf')],
    ped: ['Pedículo renal', 'Arteria y vena que entran por el hilio. Se pinza con tres clamps y se asegura con doble ligadura.', R('M186 104H214', C.arteria, 7) + R('M134 104H108', C.arteria, 7) + '<path class="ln" d="M186 116H212M134 116H110" stroke="#7f95cf" stroke-width="7"/>'],
    sup: ['Glándulas suprarrenales', 'Una sobre cada riñón. Producen adrenalina y otras hormonas.', par(A('M68 62Q86 38 108 58Q92 60 72 72Z', '#f0cf7a'))],
    cor: ['Corteza renal', 'La capa de afuera, donde se filtra la sangre.', par(A('M104 74Q74 56 60 88Q48 124 64 152Q82 172 104 150Q92 134 92 112Q92 92 104 74Z', '#a4453f'))],
    pel: ['Pelvis renal', 'Embudo que junta la orina y la pasa al uréter.', par(A('M96 98Q88 112 96 132L112 126Q106 114 110 104Z', '#f2d675'))],
    ure: ['Uréteres', 'Tubos finos que bajan la orina. Se reparan y se identifican en toda cirugía de pelvis.', par(R('M112 128Q120 210 138 276', '#f2d675', 6))],
    vej: ['Vejiga', 'Se vacía con sonda antes de muchas cirugías, para no lastimarla.', A('M118 272Q160 254 202 272Q208 306 160 318Q112 306 118 272Z', C.tubo)],
    pro: ['Próstata', 'Rodea la uretra debajo de la vejiga. Si crece, no deja orinar.', A('M136 318Q160 328 184 318Q190 342 160 344Q130 342 136 318Z', '#c98a5e')],
    uret: ['Uretra', 'Por acá entra el resectoscopio, sin incisión de piel.', R('M160 326V366', '#fff3c4', 6)] } },
  cadera: { n: 'Cadera', de: 'Huesos y miembros', alto: 330, fu: 'Fuller, p. 773, 804 y 839', base: '', intro: 'Cadera derecha, de frente. En el reemplazo total se cambian los dos lados de la articulación: la cabeza del fémur y el acetábulo.', p: {
    ili: ['Ilíaco', 'El hueso ancho de la pelvis. También se usa como lugar para sacar injerto.', A('M112 12Q210 6 262 66Q258 104 218 122L206 150Q176 116 140 128Q92 90 112 12Z', C.hueso)],
    sac: ['Sacro', 'Une la pelvis con la columna.', A('M266 62Q300 56 312 66V168Q284 150 262 104Z', '#dccfa9')],
    pub: ['Pubis', 'Adelante y al medio. Es una referencia para posicionar.', A('M212 168L300 190L302 218L252 214L206 194Z', '#e3d6b4')],
    isq: ['Isquion', 'La parte de abajo. Por detrás pasa el nervio ciático.', A('M202 200L246 218L256 256Q236 284 212 266Q196 236 202 200Z', '#d6c79c')],
    ace: ['Acetábulo', 'La cavidad donde encaja el fémur. Se labra con escariadores redondos, de menor a mayor.', A('M136 134Q180 116 206 154Q214 190 196 206L186 200Q200 178 188 156Q168 136 142 146Z', C.cartilago)],
    cab: ['Cabeza del fémur', 'Se corta y se reemplaza. Se guarda húmeda: puede servir de injerto.', O(160, 176, 28, 27, '#f4eedb')],
    cue: ['Cuello del fémur', 'Por acá pasa la sierra. También es donde más se fractura en personas mayores.', A('M136 180L152 204L112 232L92 202Z', C.hueso)],
    tro: ['Trocánter mayor', 'Se palpa en el costado: guía la incisión.', A('M58 176Q82 164 92 188L98 218L58 236Q44 204 58 176Z', '#dccfa9')],
    dia: ['Diáfisis del fémur', 'Hueso largo y hueco. En su canal entra el vástago de la prótesis, después de pasar las raspas.', A('M58 240L112 236L106 324H64Z', C.hueso)] } },
  pierna: { n: 'Pierna: huesos y vasos', de: 'Huesos y miembros', alto: 380, fu: 'Fuller, p. 773, 865 y 866', base: '<path class="base" d="M84 4H232Q236 80 214 142Q222 190 214 240L198 316Q212 340 210 360H116Q112 336 124 314L104 240Q92 190 106 146Q82 80 84 4Z"/>', intro: 'Pierna derecha, de frente. La safena corre del lado de adentro: se saca cuando tiene várices, y también se usa como puente para el corazón.', p: {
    fem: ['Fémur', 'El hueso más largo del cuerpo.', A('M134 8H164L168 122Q184 132 176 146H124Q116 132 132 122Z', C.hueso)],
    rot: ['Rótula', 'Se ve y se palpa delante de la rodilla.', O(150, 134, 15, 14, '#d6c79c')],
    tib: ['Tibia', 'La que carga el peso. Su cara interna está pegada a la piel: hay poca cobertura.', A('M130 154H184L172 186L168 318H146L144 186Z', C.hueso)],
    per: ['Peroné', 'Fino, del lado de afuera. Es donde suele ir la placa en la fractura de tobillo.', A('M114 166H127L130 322H117Z', '#dccfa9')],
    tar: ['Tarso y pie', 'El astrágalo encaja entre la tibia y el peroné, como en una horquilla.', A('M122 328H176L200 356H118Z', '#e3d6b4')],
    af: ['Arteria femoral', 'Se palpa en la ingle. Es entrada para muchos cateterismos.', R('M192 8Q186 70 182 132', C.arteria, 7)],
    at: ['Arteria tibial anterior', 'Baja entre los dos huesos y termina en el dorso del pie.', R('M136 178L138 344', C.arteria, 5)],
    vf: ['Vena femoral', 'Profunda, al lado de la arteria. Acá desemboca la safena.', R('M206 8Q200 70 194 128', '#7f95cf', 7)],
    saf: ['Vena safena magna', 'Superficial. Va del tobillo a la ingle, del lado de adentro.', R('M178 342Q188 290 202 230Q206 180 204 148Q224 90 212 40', '#4f6fc4', 5)] } },
  mano: { n: 'Mano y muñeca', de: 'Huesos y miembros', alto: 372, fu: 'Fuller, p. 829', base: '<path class="base" d="M104 366L100 268Q56 226 40 172Q42 152 58 158L92 202L90 74Q100 60 112 74L118 136L122 46Q134 32 146 46L148 134L156 56Q168 44 180 58L176 140L190 86Q202 74 212 90L208 204Q216 240 206 268L210 366Z"/>', intro: 'Palma izquierda. En el túnel carpiano, el nervio mediano y los tendones pasan por debajo de un ligamento que no estira.', p: {
    fal: ['Falanges', 'Tres por dedo; el pulgar tiene dos.', A('M94 78H109V156H96ZM126 50H142V146H126ZM160 62H176V148H158ZM194 94H208V160H190ZM46 164L56 160L82 194L74 204Z', C.hueso)],
    mtc: ['Metacarpianos', 'Los cinco huesos de la palma.', A('M96 162H110L122 234H110ZM126 152H142V232H130ZM157 154H172L164 232H150ZM188 166L204 170L186 238H172ZM72 208L82 198L112 238L102 248Z', '#e3d6b4')],
    car: ['Huesos del carpo', 'Ocho huesos chicos, en dos filas. Forman el piso del túnel.', A('M106 242Q150 232 196 242L200 280Q152 292 108 280Z', '#d6c79c')],
    rad: ['Radio', 'Del lado del pulgar.', A('M110 290H150L144 366H114Z', C.hueso)],
    cub: ['Cúbito', 'Del lado del meñique.', A('M168 290H196L194 366H172Z', '#dccfa9')],
    ten: ['Tendones flexores', 'Doblan los dedos. Nueve tendones comparten el túnel con el nervio.', R('M166 362V262L168 176M178 362V262L196 184', '#dfe6ea', 6)],
    med: ['Nervio mediano', 'Da sensibilidad al pulgar, índice, mayor y parte del anular. Es lo que se libera, y lo que no hay que tocar.', R('M138 362L142 292M144 236L134 204M144 236L104 200M144 236L154 204', C.nervio, 6)],
    lig: ['Ligamento anular del carpo', 'El techo del túnel. Es lo que se corta.', A('M112 250Q152 242 192 250L194 276Q152 286 112 276Z', '#f7f3e4ee')],
    are: ['Arteria radial', 'Es donde se toma el pulso. También se usa para medir la presión en forma directa.', R('M104 362L106 296', C.arteria, 6)] } },
  rodilla: { n: 'Rodilla', de: 'Huesos y miembros', alto: 340, fu: 'Técnicas quirúrgicas (traumatología), p. 15 y 16', base: '', intro: 'Rodilla derecha, de frente y abierta, con la rótula corrida hacia arriba. En el reemplazo total se cambian las superficies del fémur y de la tibia, y a veces la de la rótula.', p: {
    per: ['Peroné', 'Fino y del lado de afuera. No forma parte de la articulación, pero ahí se prende un ligamento.', A('M54 246Q70 238 82 254L94 334H70L58 276Z', '#dccfa9')],
    tib: ['Tibia', 'Su parte de arriba es plana, como una meseta. Se corta recta para apoyar el componente tibial.', A('M72 219H248Q254 240 222 258L206 334H122L98 258Q66 240 72 219Z', C.hueso)],
    fem: ['Fémur', 'Termina en dos cóndilos redondeados. La sierra los talla con guías, para que calce la prótesis.', A('M118 8H202L206 96Q246 108 244 150Q238 178 204 176Q184 172 176 150H144Q136 172 116 176Q82 178 76 150Q74 108 114 96Z', C.hueso)],
    car: ['Cartílago articular', 'Cubre los extremos del hueso para que deslicen. Cuando se gasta es artrosis, el motivo más común de prótesis.', par(A('M76 148Q82 176 116 174Q136 170 144 150L153 158Q144 188 114 189Q70 190 66 150Z', C.cartilago))],
    mex: ['Menisco externo', 'Amortigua del lado de afuera. Por artroscopía se repara o se recorta.', A('M148 200Q110 191 74 199Q67 211 80 216H140Q152 210 148 200Z', '#8fc7b5')],
    min: ['Menisco interno', 'Amortigua del lado de adentro.', A('M172 200Q210 191 246 199Q253 211 240 216H180Q168 210 172 200Z', '#6fb3a0')],
    lcp: ['Ligamento cruzado posterior', 'Pasa por detrás del otro. Es grueso y resistente.', R('M176 156L149 208', '#b9cdd6', 9)],
    lca: ['Ligamento cruzado anterior', 'Evita que la tibia se vaya hacia adelante. Si se rompe se reemplaza por un injerto, que pasa por túneles en el hueso.', R('M144 156L172 208', '#f7e2c4', 9)],
    lle: ['Ligamento lateral externo', 'Va del fémur al peroné.', R('M72 126Q54 184 66 246', C.apo, 7)],
    lli: ['Ligamento lateral interno', 'Va del fémur a la tibia. Se protege con separadores mientras corta la sierra.', R('M248 126Q264 190 240 256', C.apo, 7)],
    rot: ['Rótula', 'Se corre para ver la articulación. Del tendón que la une a la tibia suele salir el injerto del cruzado.', O(160, 58, 30, 27, '#d6c79c')] } },
  hombro: { n: 'Hombro', de: 'Huesos y miembros', alto: 340, fu: 'Técnicas quirúrgicas (traumatología), p. 7 a 11', base: '', intro: 'Hombro derecho, de frente. Es la articulación que más se mueve y por eso la que más se sale de lugar. Casi todo lo que se repara está en un espacio angosto, debajo del acromion.', p: {
    esc: ['Escápula', 'El omóplato. De acá nacen los músculos del manguito.', A('M196 104L270 122Q264 222 214 280Q196 232 192 180Z', C.hueso)],
    cla: ['Clavícula', 'Une el hombro con el esternón. Se palpa entera bajo la piel: es una buena referencia.', A('M158 48Q206 28 306 60L303 75Q210 50 160 66Z', '#e3d6b4')],
    hum: ['Húmero', 'El hueso del brazo. En las fracturas de arriba se fija con placa y tornillos.', A('M100 166Q108 186 132 192L132 334H92L90 194Q86 176 100 166Z', C.hueso)],
    gle: ['Cavidad glenoidea', 'El hueco donde apoya la cabeza del húmero. Es poco profundo.', A('M192 110Q180 142 192 176L206 178V110Z', '#cbb98a')],
    cab: ['Cabeza del húmero', 'Redonda y lisa. En una luxación se sale de su cavidad, casi siempre hacia adelante.', O(140, 144, 37, 37, '#f4eedb')],
    tro: ['Troquíter', 'Saliente del húmero donde se prende el manguito. Ahí van los arpones.', A('M98 116Q80 142 92 172L108 164Q100 142 110 122Z', '#d2bd8c')],
    cap: ['Cápsula articular', 'Bolsa que envuelve la articulación. Abajo es donde resiste menos.', R('M116 186Q158 206 192 180', '#e7a3a0', 7)],
    lab: ['Rodete glenoideo', 'Borde de cartílago que hace más hondo el hueco. En la operación de Bankart se vuelve a fijar.', R('M186 112Q172 144 187 174', '#8fc7b5', 6)],
    sup: ['Supraespinoso', 'Es uno de los cuatro músculos del manguito. Ayuda a levantar el brazo.', R('M272 106Q214 76 152 94Q118 102 102 124', C.musculo, 12)],
    acr: ['Acromion', 'El techo del hombro. El tendón pasa justo por debajo y puede rozar.', A('M90 54Q122 32 158 46L160 66Q124 56 96 74Z', '#dccfa9')],
    bol: ['Bolsa subacromial', 'Almohadilla entre el acromion y el tendón. Si se inflama, duele al levantar el brazo.', R('M100 88Q126 70 156 80', '#7ec4e8', 6)],
    cor: ['Apófisis coracoides', 'Gancho de hueso hacia adelante. Se usa como injerto en la operación de Bristow.', A('M204 92Q182 82 168 96Q164 110 178 114L206 114Z', '#d6c79c')],
    bic: ['Tendón largo del bíceps', 'Atraviesa la articulación. En la artroscopía es lo primero que se busca para orientarse.', R('M170 128Q142 108 122 134L118 250', C.apo, 5)] } },
  nariz: { n: 'Nariz y silla turca', de: 'Cabeza y cuello', alto: 296, fu: 'Técnicas quirúrgicas (cabeza y cuello), p. 23 y 24, y Técnicas quirúrgicas (neurocirugía), p. 14', base: '<path class="base" d="M124 6Q94 40 90 84Q62 128 34 164Q28 184 54 186L64 198Q58 212 70 224L72 262Q90 288 140 286H304V6Z"/>', intro: 'Cabeza de perfil, cortada al medio. Del tabique se ve solo la parte de adelante, para dejar ver los cornetes. Por este camino se llega a la hipófisis sin abrir el cráneo.', p: {
    cav: ['Cavidad nasal', 'Calienta, humedece y filtra el aire. Hay una de cada lado del tabique.', A('M108 90Q160 74 214 92L216 182H104Z', C.rosa)],
    sfr: ['Seno frontal', 'Hueco con aire en el hueso de la frente.', A('M106 42Q124 32 132 54Q134 80 114 88Q100 74 106 42Z', '#cfe6ee')],
    hue: ['Huesos propios', 'El puente de la nariz. En la rinoplastia se cortan con escoplo.', A('M92 88L108 92L80 138L66 130Z', C.hueso)],
    tab: ['Tabique nasal', 'Cartílago adelante y hueso atrás. Si está desviado no deja pasar el aire: es lo que corrige la septoplastia.', A('M82 138L110 94L114 180H60Q62 162 82 138Z', C.cartilago)],
    csu: ['Cornete superior', 'El más chico y alto.', A('M138 100Q164 90 198 102Q190 114 162 113Q142 113 138 100Z', '#d98684')],
    cme: ['Cornete medio', 'Referencia en la cirugía de los senos: se lo corre para ver qué hay detrás.', A('M126 126Q160 114 206 129Q198 145 162 142Q132 142 126 126Z', '#c9706d')],
    cin: ['Cornete inferior', 'El más grande. Si está agrandado tapa el paso del aire y se puede reducir.', A('M122 154Q160 143 212 157Q204 175 166 173Q128 173 122 154Z', '#d98684')],
    esf: ['Seno esfenoidal', 'El último hueco antes de la silla turca. En la cirugía de hipófisis se abre su pared.', A('M219 104Q250 92 268 112Q270 142 240 150Q218 142 219 104Z', '#cfe6ee')],
    sil: ['Silla turca', 'Hueco de hueso donde apoya la hipófisis. Se confirma con rayos antes de abrirlo.', R('M224 68Q228 94 248 94T274 66', '#d2bd8c', 8)],
    qui: ['Quiasma óptico', 'Cruce de los nervios de la vista, justo arriba de la hipófisis. Un tumor que crece lo comprime y se pierde visión.', R('M214 42L248 38L284 44', C.nervio, 6)],
    hip: ['Hipófisis', 'Glándula del tamaño de una arveja. Maneja a muchas de las otras.', O(249, 72, 13, 11, '#d9756a') + '<path class="adorno" d="M249 61V46"/>'],
    ves: ['Vestíbulo nasal', 'La entrada, con piel y pelitos que filtran.', A('M38 168Q58 156 80 172L78 186H54Q32 186 38 168Z', C.piel)],
    pal: ['Paladar', 'Piso de la nariz y techo de la boca.', A('M74 190H198Q226 196 236 220L226 224Q214 206 194 204H76Z', C.hueso)],
    nfa: ['Nasofaringe', 'Donde termina la nariz y empieza la garganta. Se protege para que no baje sangre.', A('M220 154Q244 158 252 178L256 244H242Q240 206 220 190Z', C.tubo2)] } },
  boca: { n: 'Boca, garganta y laringe', de: 'Cabeza y cuello', alto: 330, fu: 'Fuller, p. 900', base: '<path class="base" d="M150 6Q60 12 52 82L22 128L44 142L40 172L54 184L48 226Q70 246 116 236L124 324H262L256 200Q292 60 210 14Q184 4 150 6Z"/>', intro: 'Cabeza de perfil, cortada al medio. El aire y la comida comparten la faringe; la epiglotis decide el camino.', p: {
    nas: ['Cavidad nasal', 'Calienta y filtra el aire.', A('M58 92Q110 62 168 84L166 130H50Q46 118 58 92Z', C.rosa)],
    pal: ['Paladar', 'Separa la boca de la nariz. Atrás es blando y termina en la úvula.', A('M50 134H168Q186 142 184 166L176 168Q172 150 160 148H52Z', C.hueso)],
    len: ['Lengua', 'El abrebocas la baja y la deja fija. Se protege de los dientes.', A('M58 180Q90 148 142 160Q166 176 164 222Q130 236 100 222Q72 210 58 180Z', C.musculo)],
    naf: ['Nasofaringe', 'Detrás de la nariz. Ahí están las adenoides.', A('M172 82Q204 88 206 126L204 164H190Q190 144 172 134Z', C.tubo2)],
    ade: ['Adenoides', 'Tejido de defensa en el techo de la faringe. Se sacan con cureta.', O(200, 100, 10, 14, '#f0cf7a')],
    ami: ['Amígdala palatina', 'Una a cada lado, entre dos pliegues. Su lecho sangra: hay que tener lista la hemostasia.', O(176, 188, 9, 16, '#e8c27a')],
    oro: ['Bucofaringe', 'El fondo de la boca. Acá una gasa sin hilo se puede perder.', A('M190 168H204L208 220H188Z', C.tubo)],
    epi: ['Epiglotis', 'Tapa la vía aérea al tragar. Es la referencia para intubar.', A('M168 206Q180 206 184 236L176 240Q166 224 162 212Z', C.cartilago)],
    lar: ['Laringe', 'Contiene las cuerdas vocales.', A('M144 238L184 244L182 278H146Z', '#b9cdd6')],
    tra: ['Tráquea', 'Empieza debajo de la laringe, por delante del esófago. En la traqueostomía se abre entre sus anillos.', A('M146 282H182V326H146Z', C.cartilago) + '<path class="adorno" d="M148 292H180M148 302H180M148 312H180"/>'],
    eso: ['Esófago', 'Por detrás de la tráquea.', A('M190 226H208L210 326H190Z', C.tubo2)] } },
  ojo: { n: 'Globo ocular', de: 'Cabeza y cuello', alto: 300, fu: 'Fuller, p. 650', base: '', intro: 'Ojo cortado de costado, con la córnea a la izquierda. En la catarata se cambia el cristalino por una lente y se conserva su cápsula.', p: {
    esc: ['Esclerótica', 'La parte blanca y firme. Ahí se anclan los puntos para dirigir el ojo.', A('M92 66Q150 14 220 48Q282 84 280 150Q282 216 220 252Q150 286 92 234L98 226Q152 270 212 240Q264 210 264 150Q264 90 212 60Q152 30 98 74Z', '#f3f1ea')],
    cor: ['Coroides', 'Capa con vasos: alimenta a la retina.', A('M101 78Q152 38 208 66Q256 94 256 150Q256 206 208 234Q152 262 101 222L106 214Q154 250 202 226Q246 202 246 150Q246 98 202 74Q154 50 106 86Z', '#8f3f3a')],
    ret: ['Retina', 'Transforma la luz en señales. Si se desprende, es una urgencia.', A('M122 84Q160 64 198 80Q238 100 238 150Q238 200 198 220Q160 236 122 216L126 208Q160 224 192 212Q228 194 228 150Q228 106 192 88Q160 76 126 92Z', '#f0b04f')],
    vit: ['Humor vítreo', 'Gel transparente que da forma al ojo.', A('M136 98Q166 86 190 96Q220 112 220 150Q220 188 190 204Q166 214 136 202Q152 150 136 98Z', '#cfe6ee')],
    cri: ['Cristalino', 'La lente natural. Cuando se opaca, es una catarata.', A('M112 102Q144 150 112 198Q88 150 112 102Z', '#e6ddc0')],
    iri: ['Iris', 'La parte de color. El hueco del medio es la pupila.', A('M84 88L94 84L96 128H87ZM87 172H96L94 216L84 212Z', '#4d8a78')],
    ant: ['Cámara anterior', 'Entre la córnea y el iris, llena de humor acuoso. Se mantiene abierta con viscoelástico.', A('M78 94Q42 150 78 206L82 172Q86 150 82 128Z', '#aee0ee')],
    cna: ['Córnea', 'Transparente y sin vasos. Por su borde se entra en la cirugía de catarata.', A('M88 70Q10 150 88 230L82 216Q28 150 82 84Z', '#dff4f7')],
    ner: ['Nervio óptico', 'Lleva las señales al cerebro.', A('M272 164H314V196H266Z', C.nervio)] } },
  mama: { n: 'Mama y axila', de: 'Cirugía general', alto: 320, fu: 'Fuller, p. 546 y 547', base: '<path class="base" d="M10 60Q60 24 96 4H310V312H70Q66 220 50 160Z"/>', intro: 'Mama derecha, de frente. En la mastectomía importa lo que está debajo y al costado: el pectoral, los ganglios y dos nervios que se cuidan.', p: {
    pec: ['Músculo pectoral mayor', 'La mama se apoya sobre él. Sus vasos perforantes se clipan o se ligan.', A('M94 40Q190 24 296 54L300 236Q220 236 150 210Q96 130 94 40Z', C.musculo)],
    gra: ['Tejido adiposo', 'La mayor parte del volumen de la mama.', A('M196 96Q270 100 276 178Q272 252 196 256Q122 250 118 178Q124 98 196 96Z', C.grasa)],
    lob: ['Lobulillos', 'Producen la leche. Están agrupados alrededor del pezón.', A('M196 114l14 14-14 14-14-14ZM240 134l14 14-14 14-14-14ZM252 184l14 14-14 14-14-14ZM214 218l14 14-14 14-14-14ZM168 214l14 14-14 14-14-14ZM138 180l14 14-14 14-14-14ZM150 132l14 14-14 14-14-14Z', C.rosa2)],
    con: ['Conductos', 'Llevan la leche al pezón. Muchos tumores nacen acá.', R('M196 142V160M230 156L212 168M242 196L216 184M208 222L202 200M176 220L188 200M150 192L176 184M160 152L180 166', '#f7e2c4', 5)],
    are: ['Areola', 'Piel más oscura alrededor del pezón. La incisión en elipse la rodea.', O(196, 180, 18, 18, '#b8705c')],
    pez: ['Pezón', 'Se saca con la pieza en la mastectomía total.', O(196, 180, 7, 7, '#7f4236')],
    vax: ['Vasos axilares', 'Arteria y vena grandes en el techo de la axila. Tené clamps vasculares cerca.', R('M16 72Q70 62 118 18', C.arteria, 7) + '<path class="ln" d="M20 84Q74 74 126 26" stroke="#7f95cf" stroke-width="6"/>'],
    gan: ['Ganglios axilares', 'Reciben la linfa de la mama. Se sacan o se toma muestra; van rotulados aparte.', [[74, 104], [92, 122], [82, 142], [104, 148], [96, 172]].map(([x, y]) => O(x, y, 8, 7, '#8fc7b5')).join('')],
    ner: ['Nervio torácico largo', 'Baja por el costado del tórax. Si se corta, el omóplato queda suelto. Se identifica y se protege.', R('M66 118Q74 200 88 286', C.nervio, 4)] } },
  cabeza: { n: 'Del cuero cabelludo al cerebro', de: 'Neurocirugía', alto: cabeza.alto, fu: 'Fuller, p. 1009', base: '', intro: 'De afuera hacia adentro. Los nombres de los hematomas salen de acá: epidural, por fuera de la duramadre; subdural, por dentro.', p: cabeza.p },
  vertebra: { n: 'Vértebra lumbar y disco', de: 'Neurocirugía', alto: 292, fu: 'Columna, curso de la Universidad del Sinú, p. 3 a 9 y 24 a 28', base: '', intro: 'Corte visto desde arriba, con el paciente boca abajo: la espalda queda arriba, como en la mesa. El cirujano entra por arriba y baja hasta el disco.', p: {
    esp: ['Apófisis espinosa', 'Es lo que se palpa en la línea media de la espalda. Se saca con la gubia.', A('M150 88L152 22Q160 12 168 22L170 88L160 104Z', C.hueso)],
    lam: ['Lámina', 'Es el techo del canal. Sacarla es la laminectomía.', par(A('M149 88L98 118L106 138L158 106Z', '#e3d6b4'))],
    ama: ['Ligamento amarillo', 'Une una lámina con la otra, por dentro. Se saca con Kerrison, con los nervios justo debajo.', par(A('M157 110L110 139L115 150L157 126Z', C.nervio))],
    art: ['Apófisis articulares', 'Unen una vértebra con la siguiente. Se respetan todo lo posible, para que la columna quede firme.', par(O(92, 132, 17, 14, '#d9c99f'))],
    tra: ['Apófisis transversas', 'Salen a los costados. Ahí se prenden músculos.', par(A('M76 128L22 112Q8 120 20 134L78 146Z', '#dccfa9'))],
    ped: ['Pedículo', 'Une la parte de atrás con el cuerpo. Por acá entran los tornillos cuando se fija la columna.', par(A('M84 148L108 150L112 190L84 194Z', '#d2bd8c'))],
    sac: ['Saco dural', 'Contiene los nervios y el líquido cefalorraquídeo. Se protege con cotonoides húmedos.', O(160, 156, 25, 21, C.dura)],
    rai: ['Raíz nerviosa', 'Sale hacia los costados. La hernia la comprime y duele la pierna. Se corre con su separador.', par(R('M141 172Q130 180 124 193', '#e8b21f', 8))],
    ani: ['Anillo fibroso', 'Es el borde resistente del disco. Si se rompe, el núcleo se sale.', A('M94 196Q160 184 226 196Q262 214 246 244Q222 280 160 280Q98 280 74 244Q58 214 94 196Z', C.cartilago)],
    nuc: ['Núcleo pulposo', 'El centro blando del disco. Es lo que se hernia; los fragmentos van a patología.', O(160, 236, 44, 21, C.rosa)] } },
  craneo: { n: 'Huesos del cráneo', de: 'Neurocirugía', alto: 268, fu: 'Fuller, p. 1009 y 1011', base: '', intro: 'Cráneo de perfil, mirando a la izquierda. La craneotomía lleva el nombre del hueso que se abre: frontal, parietal, temporal u occipital.', p: {
    fro: ['Frontal', 'Forma la frente y el techo de las órbitas.', A('M60 132Q54 62 120 34L137 118L110 130Z', C.hueso)],
    par: ['Parietal', 'Hay dos: forman el techo y los costados.', A('M122 33Q192 10 246 58L233 112Q188 92 139 117Z', '#e3d6b4')],
    occ: ['Occipital', 'Parte de atrás y piso. Es la zona de los abordajes de la fosa posterior.', A('M248 60Q284 110 262 164Q240 188 210 178L227 128L236 113Z', '#d9c99f')],
    tem: ['Temporal', 'Al costado. Por dentro pasa la arteria meníngea media, que suele causar el hematoma epidural.', A('M141 122Q188 98 225 126L209 176Q180 178 151 164Z', '#d2bd8c')],
    esf: ['Esfenoides', 'Está en el centro de la base y asoma al costado. Por su seno se llega a la hipófisis.', A('M112 132L138 121L148 164L122 162Z', '#c9b27c')],
    max: ['Maxilar y cara', 'Huesos de la cara y maxilar superior.', A('M60 135L109 134L120 166L116 202H68Q52 170 60 135Z', '#e9dfc6') + '<ellipse class="orbita" cx="80" cy="152" rx="13" ry="11"/>'],
    man: ['Mandíbula', 'El único hueso móvil de la cara. Importa para la vía aérea.', A('M72 208H120L156 170L178 180L164 228Q120 252 78 240Z', '#dccfa9')] } }
};
/* sel: parte marcada. bien, mal: respuesta del ejercicio. mudo: no nombra las partes. */
const Lamina = (id, { sel = '', bien = '', mal = '', mudo = false, fija = false } = {}) => { const l = LAMINAS[id];
  return `<svg class="lam ${sel || bien ? 'hay' : ''}" viewBox="0 0 320 ${l.alto}" role="${fija ? 'img' : 'group'}" aria-label="${mudo ? 'Lámina para reconocer' : l.n}">${l.base}${Object.entries(l.p).map(([k, [n, , s]], i) => `<g class="zona ${k === sel ? 'sel' : ''} ${k === bien ? 'sel bien' : ''} ${k === mal ? 'mala' : ''}" ${fija ? '' : `data-a="parte" data-v="${k}" role="button" tabindex="0" aria-label="${mudo ? 'Parte ' + (i + 1) : n}"`}>${s}</g>`).join('')}</svg>` };
const X = { LAMINAS, Lamina };
if (typeof window === 'undefined' || !window.document) globalThis.Anatomia = X; else window.Anatomia = X;
}
