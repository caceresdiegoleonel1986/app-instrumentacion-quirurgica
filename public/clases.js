'use strict';
/* Clases cortas, terminología y fichas de cirugía. Redacción propia; donde dice fuente, los datos se cotejaron con esa página. */
{
/* {id, n: nombre, de: grupo, fu, t: [[título, texto, dibujos o lámina opcionales]], q: [pregunta, correcta, tres incorrectas, por qué]}
   Adorno de una tarjeta: ['kocher', 'crile'] muestra instrumentos; 'lam:pared' muestra una lámina. */
const CLASES = [
  { id: 'equipo', n: 'Tu lugar en el equipo', de: 'Empezar', fu: 'Fuller, p. 321', t: [
    ['Dos roles, un mismo trabajo', 'El instrumentador aséptico está lavado y vestido con ropa estéril: arma la mesa y entrega. El circulante trabaja afuera del campo: abre material, conecta equipos y registra. Ninguno puede hacer bien su parte sin el otro.'],
    ['Antes de la incisión', 'El aséptico viste la mesa, separa lo cortante, prepara el instrumental según la cirugía y hace el primer recuento con el circulante. Después viste al equipo y ayuda a colocar los campos.'],
    ['Durante la cirugía', 'Mirá el campo, no la mesa. Si sabés qué paso viene, el instrumento ya está en tu mano cuando lo piden. Eso es anticiparse, y es lo que más vas a practicar acá.'],
    ['Si algo se contamina', 'Se dice en voz alta y se cambia. Avisar un error propio no es quedar mal: es parte del oficio y protege al paciente.']],
    q: [['¿Quién conecta el aspirador a la pared?', 'El circulante', ['El instrumentador aséptico', 'El cirujano', 'El primer ayudante'], 'La pared no es estéril: es tarea de quien está fuera del campo.'],
      ['¿Quiénes hacen el recuento?', 'El aséptico y el circulante, juntos', ['Solo el aséptico', 'Solo el circulante', 'El cirujano y el anestesiólogo'], 'Lo hacen dos personas, en voz alta y viendo las dos cada elemento.'],
      ['Se te contaminó un guante y nadie lo vio. ¿Qué hacés?', 'Aviso y lo cambio', ['Sigo con cuidado', 'Lo limpio con alcohol', 'Espero a que termine la cirugía'], 'La asepsia depende de que cada uno avise, aunque nadie haya mirado.']] },
  { id: 'asepsia', n: 'Qué es estéril y qué no', de: 'Empezar', fu: 'Fuller, p. 152, 159 y 160', t: [
    ['Pensá en barreras', 'Toda la técnica aséptica se apoya en una idea: poner algo entre lo estéril y lo que no lo es. Campos, camisolín, guantes y distancia son barreras.'],
    ['La distancia también protege', 'Lo que no es estéril se mantiene a 30 cm del campo, como mínimo. Imaginate una zona prohibida alrededor de la mesa.'],
    ['Tu camisolín, por partes', 'Se considera estéril el frente, de la cintura a la línea de las axilas, y las mangas, de las manos a los codos. La espalda no, aunque esté recién puesto.'],
    ['Los bordes no cuentan', 'En un envoltorio abierto, los 2,5 cm del borde se toman como no estériles. Lo que cuelga por debajo de la mesa, tampoco se usa.']],
    q: [['¿Qué distancia mínima guarda del campo alguien que no está estéril?', '30 cm', ['5 cm', '10 cm', '2 metros'], 'Es el margen para no rozar el campo sin querer.'],
      ['¿Qué parte del camisolín puesto no se considera estéril?', 'La espalda', ['El frente, a la altura del pecho', 'El antebrazo', 'Los puños cubiertos por el guante'], 'No la podés ver ni controlar.'],
      ['Una pinza quedó apoyada justo en el borde del envoltorio abierto. Entonces…', 'La considero contaminada', ['La uso: el envoltorio era estéril', 'La uso solo en piel', 'La seco y la uso'], 'El borde del envoltorio no se considera estéril.']] },
  { id: 'partes', n: 'Leer un instrumento', de: 'Instrumental', fu: 'Fuller, p. 479 y 480', t: [
    ['De atrás para adelante', 'Casi todas las pinzas tienen anillas, cremallera, ramas o mangos, articulación y mandíbula. Las primeras se repiten; la punta es la que dice para qué sirve.', ['crile', 'kocher']],
    ['Buscá los dientes', 'Los dientes toman fuerte y lastiman. Van en tejidos fibrosos o en lo que se va a sacar. Sin dientes, para intestino, vasos y serosas.', ['dcd', 'dsd']],
    ['Mirá si las ramas se tocan', 'Las hemostáticas cierran en todo el largo, para frenar el flujo. Las de prensión delicada dejan un espacio, para sostener sin aplastar.', ['crile', 'babcock']],
    ['Armá tu propia clave', 'Un nombre se recuerda mejor pegado a un rasgo o a una cirugía que viste. Kocher: "la Crile con dientes". La clave que inventás vos es la que queda.', ['allis', 'babcock']]],
    q: [['¿Qué parte de la pinza la mantiene cerrada?', 'La cremallera', ['La anilla', 'La articulación', 'La mandíbula'], 'Tiene dientes que se traban y permiten graduar el cierre.'],
      ['¿Qué rasgo distingue a una Kocher de una Crile?', 'Los dientes de la punta', ['El largo de las anillas', 'El color', 'La falta de cremallera'], 'Las dos tienen estrías transversales; la Kocher suma dientes.'],
      ['Hay que tomar una serosa. Se elige una pinza…', 'Sin dientes', ['Con dientes', 'De campo', 'Con garfios'], 'Los tejidos delicados se desgarran con los dientes.']] },
  { id: 'familias', n: 'Las familias del instrumental', de: 'Instrumental', fu: 'Fuller, p. 480 a 488', t: [
    ['Cortar y disecar', 'Bisturí para piel, Mayo para tejido firme, Metzenbaum para tejido delicado. En hueso, gubias, osteótomos y cizallas. Las tijeras de tejido no cortan hilos.', ['b4', 'mayo', 'metz']],
    ['Cerrar vasos', 'Halsted, Kelly y Crile cierran del todo un vaso para ligarlo o coagularlo. Los clamps vasculares, como el Satinsky, cierran sin aplastar.', ['halsted', 'kelly', 'satinsky']],
    ['Tomar', 'Con dientes, lo resistente. Babcock y clamps intestinales blandos, lo que no se puede dañar.', ['allis', 'babcock', 'clampint']],
    ['Separar', 'Manuales, los sostiene alguien: Farabeuf, Deaver. Autoestáticos, se sostienen solos: Weitlaner en superficie, Balfour en abdomen. Cuanto más profundo, más largo.', ['farabeuf', 'weitlaner', 'balfour']],
    ['Suturar, medir y aspirar', 'El portaagujas va de acuerdo con la aguja: aguja fina, portaagujas fino. El histerómetro mide. Yankauer aspira en general; Frazier, en espacios chicos.', ['porta', 'histero', 'frazier']]],
    q: [['¿Cuál es un separador manual?', 'Deaver', ['Balfour', 'Weitlaner', 'Gosset'], 'Los otros tres son autoestáticos.'],
      ['Para cerrar un vaso sin aplastarlo se pide un clamp…', 'Satinsky', ['Kocher', 'Crile', 'Allis'], 'Los clamps vasculares cierran con presión regulable.'],
      ['La herida se hizo más profunda. ¿Qué hacés con el instrumental?', 'Cambio los cortos por otros más largos', ['Entrego los mismos, con más fuerza', 'Entrego más pinzas de campo', 'Saco los separadores y acerco la luz'], 'El cirujano necesita llegar sin meter la mano en el campo visual.']] },
  { id: 'entregar', n: 'Entregar bien', de: 'En la mesa', fu: 'Fuller, p. 332', t: [
    ['Listo para usar', 'El instrumento llega a la mano en la posición en que se va a usar, sin que el cirujano tenga que mirarlo ni acomodarlo.'],
    ['Cerrado y firme', 'Se entrega cerrado, salvo que lo pidan abierto. Lo mediano y pesado se entrega con firmeza; lo delicado, con suavidad.', ['crile', 'porta']],
    ['Leé la mano', 'La mano del cirujano toma la forma del instrumento que espera. Con el tiempo vas a entregar antes de que lo nombre.'],
    ['Primero preciso, después rápido', 'La velocidad viene sola con la coordinación. Apurarse hace que se caigan cosas, y es cuando uno se corta.'],
    ['Lo cortante, aparte', 'Bisturí y agujas pasan por una bandeja o zona neutra. Nunca quedan sueltos en el campo.', ['b4']]],
    q: [['¿Cómo se entrega una pinza hemostática, en general?', 'Cerrada y con firmeza', ['Abierta', 'Apoyada en el campo', 'Con la punta hacia la mano'], 'Así se toma sin mirar y sin acomodarla.'],
      ['¿Qué conviene mejorar primero?', 'La coordinación', ['La velocidad', 'La fuerza', 'La cantidad de pinzas en la mesa'], 'La rapidez aparece después, sola.'],
      ['El bisturí se entrega…', 'En una bandeja o zona neutra', ['De mano a mano, rápido', 'Apoyado sobre el paciente', 'Dentro de una gasa'], 'Evita que dos manos estén a la vez cerca del filo.']] },
  { id: 'recuento', n: 'El recuento', de: 'En la mesa', fu: 'Fuller, p. 328 a 330', t: [
    ['Para qué', 'Para que nada quede adentro del paciente. Un objeto olvidado puede causar infección, perforación, otra cirugía o la muerte.'],
    ['Cuándo', 'Antes de empezar, antes de cerrar un órgano hueco, antes de cerrar una cavidad, antes de cerrar la piel, cuando cambia el personal y cada vez que haya una duda.'],
    ['En qué orden', 'Campo, mesa de Mayo, mesa de instrumental y, al final, lo descartado. Siempre igual, por tipo de material y en voz alta.'],
    ['Trampas comunes', 'Un paquete de diez puede traer nueve: se cuenta gasa por gasa. Si viene mal, el paquete entero sale del quirófano, aparte. Las gasas no se cortan.'],
    ['Si no cierra', 'Se avisa al cirujano y se recuenta. Se busca en campos, piso, basura y suelas. Si no aparece, radiografía. Se informa aunque después aparezca.']],
    q: [['¿Por dónde empieza el recuento final?', 'Por el campo', ['Por la basura', 'Por la mesa de instrumental', 'Por el piso'], 'Se va de lo más cercano al paciente a lo más lejano.'],
      ['Abrís un paquete de gasas y hay 9 en vez de 10. Entonces…', 'Lo aparto entero y no lo uso', ['Uso las 9 y anoto 10', 'Completo con otra gasa', 'Lo uso y lo comento al final'], 'Mezclarlo arruina el número de referencia.'],
      ['Entra un relevo en mitad de la cirugía. ¿Se cuenta?', 'Sí, y firma quien participa', ['No, alcanza con el inicial', 'Solo si falta algo', 'Solo las agujas'], 'El cambio de personal es uno de los momentos de recuento.']] },
  { id: 'hilos', n: 'Elegir el hilo', de: 'Suturas', fu: 'Fuller, p. 348 a 351', t: [
    ['Tres preguntas', '¿Se absorbe? ¿Es una hebra o varias? ¿Qué grosor tiene? Con eso ya entendés casi cualquier pedido.'],
    ['Una hebra o varias', 'El monofilamento pasa suave y junta menos bacterias, pero tiene memoria y el nudo se afloja más. El trenzado se maneja y anuda mejor, pero retiene líquido entre las hebras.'],
    ['El calibre va al revés', 'Más ceros, más fino: 4-0 es más fino que 2-0. Sin ceros, el número sube con el grosor: 2 es más grueso que 1. Un 2-0 mide lo mismo en seda que en nailon.'],
    ['Cada nudo cuesta', 'Al anudar, el hilo pierde entre un 10 y un 40 % de resistencia. Por eso importa no maltratarlo con el portaagujas.'],
    ['El catgut es especial', 'Se moja en solución salina justo antes de usarlo, sin dejarlo en remojo, y se toca poco. Los sintéticos se usan secos.']],
    q: [['¿Cuál es más grueso?', '2', ['2-0', '0', '4-0'], 'Sin ceros, a mayor número, mayor grosor.'],
      ['Hay riesgo de infección. Conviene un hilo…', 'Monofilamento', ['Trenzado sin recubrir', 'De seda', 'Retorcido'], 'Tiene menos capilaridad: no retiene bacterias entre hebras.'],
      ['¿Cómo se prepara un hilo de poliglactina?', 'Se usa seco', ['Se deja en remojo', 'Se moja en alcohol', 'Se calienta'], 'El que se humedece es el catgut.']] },
  { id: 'agujas', n: 'Elegir la aguja', de: 'Suturas', fu: 'Fuller, p. 354 y 487', t: [
    ['Redonda', 'Separa las fibras sin cortarlas. Para intestino, peritoneo, vasos.'],
    ['Triangular o cortante', 'Tiene filo a lo largo del cuerpo. Para piel, tendones y cápsulas. La invertida lleva el filo afuera de la curva y desgarra menos.'],
    ['Las especiales', 'Redonda con punta cortante, para aponeurosis. Espatulada, plana, para el ojo. Roma, para tejidos que se desgarran, como el hígado.'],
    ['Aguja y portaagujas van juntos', 'Un portaagujas pesado deforma una aguja fina, y uno liviano deja girar una gruesa. Probá la cremallera antes: si no traba bien, la aguja salta.', ['porta']]],
    q: [['Se va a suturar piel. Aguja…', 'Triangular', ['Redonda', 'Roma', 'Espatulada'], 'La piel es fibrosa: hace falta filo.'],
      ['La aguja espatulada se usa sobre todo en…', 'Oftalmología', ['Piel', 'Hígado', 'Aponeurosis'], 'Pasa entre las capas de la córnea y la esclera.'],
      ['Probás el portaagujas y la cremallera no traba. ¿Qué hacés?', 'Lo cambio', ['Lo uso con cuidado', 'Lo uso solo en piel', 'Aprieto más la cremallera'], 'Puede soltar la aguja dentro del campo.']] },
  { id: 'energia', n: 'Electrobisturí sin riesgos', de: 'Equipos', fu: 'Fuller, p. 409 y 410', t: [
    ['Monopolar', 'La corriente sale del lápiz, pasa por el paciente y vuelve por la placa. Sin buen contacto en la placa, hay riesgo de quemadura.'],
    ['Dónde va la placa', 'Sobre un músculo grande, cerca de la zona a operar, con piel seca y sin pelo. No sobre hueso, cicatrices, tatuajes ni grasa. Se coloca después de acomodar al paciente y nunca se corta.'],
    ['Bipolar', 'La corriente va de una punta a la otra de la pinza. No usa placa y dispersa menos calor: por eso se prefiere cerca del cerebro y de nervios.', ['bipolar']],
    ['En la mesa', 'El lápiz vuelve siempre a su funda. La punta se limpia: el tejido quemado pegado hace que caliente más y largue chispas.']],
    q: [['¿Dónde se coloca la placa?', 'Sobre un músculo grande, con piel seca', ['Sobre la rodilla, que es firme y plana', 'Sobre una cicatriz vieja, que no duele', 'Sobre un tatuaje, para no tapar otra zona'], 'El músculo conduce bien; el hueso y las cicatrices, no.'],
      ['Solo se va a usar bipolar. ¿Hace falta placa?', 'No', ['Sí, siempre', 'Sí, pero más chica', 'Solo en niños'], 'La corriente no recorre el cuerpo.'],
      ['¿Por qué se limpia la punta del electrobisturí?', 'Porque el tejido quemado la hace calentar más', ['Para que el lápiz se vea brillante en el campo', 'Para que corte sin necesidad de corriente', 'Para poder usarla de nuevo en otra cirugía'], 'La costra aumenta la resistencia al paso de la corriente.']] },
  { id: 'posicion', n: 'Posiciones del paciente', de: 'Quirófano', fu: 'Fuller, p. 195 a 199', t: [
    ['Decúbito dorsal', 'Boca arriba. Es la más usada: abdomen, cuello, mama. Los brazos no se abren más de 90 grados, para cuidar el plexo braquial.'],
    ['Trendelenburg', 'Cabeza abajo. El intestino se corre hacia arriba y despeja la pelvis. La invertida, pies abajo, despeja el abdomen superior: es la de la vesícula.'],
    ['Litotomía', 'Piernas en estribos, para ginecología, urología y periné. Entre dos personas se suben y se bajan las dos piernas juntas y despacio.'],
    ['Lateral', 'De costado, para riñón y tórax. Se nombra por el lado apoyado: en el decúbito lateral izquierdo se opera el derecho.'],
    ['Tu mesa también cuenta', 'La mesa de Mayo no se apoya sobre el paciente. Si cambia la posición, revisala: una presión que nadie nota puede lesionar.']],
    q: [['Para ver mejor la vesícula en laparoscopía se inclina al paciente…', 'Con los pies hacia abajo', ['Con la cabeza hacia abajo', 'Boca abajo', 'En litotomía'], 'La gravedad lleva el intestino hacia la pelvis.'],
      ['Decúbito lateral derecho quiere decir que…', 'Apoya el lado derecho', ['Se opera el lado derecho', 'Está boca abajo', 'Mira al cirujano'], 'El nombre es el del lado apoyado.'],
      ['Al terminar una litotomía, las piernas se bajan…', 'Las dos juntas y despacio', ['Primero una y después la otra', 'Lo más rápido posible', 'Con el paciente parado'], 'Evita la torsión de la columna y una caída brusca de la presión.']] },
  { id: 'heridas', n: 'Limpia, contaminada o sucia', de: 'Quirófano', fu: 'Fuller, p. 371', t: [
    ['Limpia', 'No hay infección ni se abre el tubo digestivo, la vía respiratoria o la urinaria. Ejemplo: una prótesis de cadera.'],
    ['Limpia-contaminada', 'Se abre alguno de esos aparatos, pero en forma controlada. Ejemplos: vía biliar, apéndice no perforado, vagina.'],
    ['Contaminada', 'Hubo contacto con contenido digestivo, una falla importante de asepsia o una herida accidental reciente. Ejemplo: apéndice perforado.'],
    ['Sucia o infectada', 'Ya había infección o tejido muerto. Ejemplo: drenar un absceso.'],
    ['Qué cambia para vos', 'Lo que tocó la parte contaminada va a un recipiente y no vuelve a la mesa. Muchos equipos cambian guantes e instrumental antes de cerrar.']],
    q: [['Colecistectomía programada, sin infección. La herida es…', 'Limpia-contaminada', ['Limpia', 'Contaminada', 'Sucia'], 'Se abre la vía biliar de manera controlada.'],
      ['Drenaje de un absceso. La herida es…', 'Sucia', ['Limpia', 'Limpia-contaminada', 'Contaminada'], 'La infección ya estaba.'],
      ['Usaste una pinza para tomar el apéndice abierto. Después…', 'Va al recipiente y no vuelve a la mesa', ['La limpio con una gasa y sigue en uso', 'La uso para cerrar la piel al final', 'La dejo en la mesa de Mayo, aparte'], 'Tocó contenido intestinal.']] },
  { id: 'idioma', n: 'El idioma del quirófano', de: 'Quirófano', fu: 'Fuller, p. 510', t: [
    ['Las palabras se arman', 'Casi todos los nombres de cirugías son dos piezas: un órgano y una acción. Cole-cist-ectomía: bilis, bolsa, sacar. Si sabés las piezas, entendés una cirugía que nunca viste.'],
    ['Sacar, abrir, comunicar', '-ectomía es extirpar. -tomía es cortar o abrir. -ostomía es dejar una abertura o unir dos órganos huecos: una ileostomía une el íleon con la piel.'],
    ['Reparar', '-plastia es reconstruir. -rafia es suturar. -pexia es fijar en su lugar.'],
    ['Mirar', '-scopía es mirar por dentro. Laparo es pared del abdomen: laparoscopía es mirar el abdomen por dentro; laparotomía es abrirlo.']],
    q: [['Una colostomía es…', 'Llevar el colon a una abertura en la piel', ['Sacar una parte del colon y unir los cabos', 'Mirar el colon por dentro con una cámara', 'Suturar una herida en la pared del colon'], '-ostomía es dejar una abertura.'],
      ['Gastrectomía quiere decir…', 'Extirpar el estómago, entero o una parte', ['Abrir el estómago y volver a cerrarlo', 'Suturar una herida en el estómago', 'Fijar el estómago a la pared del abdomen'], '-ectomía es extirpar.'],
      ['¿Cuál significa abrir el abdomen?', 'Laparotomía', ['Laparoscopía', 'Herniorrafia', 'Colpopexia'], '-tomía es abrir. Con -scopía solo se mira por dentro.']] }
];

/* Piezas de las palabras: [pieza, significado, ejemplo]. Los significados no se repiten: con esto se arma el ejercicio. */
const TERMINOS = [
  ['-ectomía', 'Extirpar', 'Apendicectomía: sacar el apéndice'], ['-tomía', 'Cortar o abrir', 'Laparotomía: abrir el abdomen'], ['-ostomía', 'Dejar una abertura o comunicar', 'Colostomía: colon abierto a la piel'],
  ['-plastia', 'Reconstruir o dar forma', 'Hernioplastia: reparar una hernia'], ['-rafia', 'Suturar', 'Neurorrafia: suturar un nervio'], ['-pexia', 'Fijar en su lugar', 'Orquidopexia: fijar un testículo'],
  ['-scopía', 'Mirar por dentro', 'Laparoscopía: mirar el abdomen'], ['-centesis', 'Punzar para sacar líquido', 'Toracocentesis: punzar el tórax'], ['-lisis', 'Liberar o soltar', 'Neurolisis: liberar un nervio'], ['-desis', 'Fusionar o dejar fijo', 'Artrodesis: fusionar una articulación'],
  ['-litiasis', 'Tener cálculos', 'Colelitiasis: cálculos en la vesícula'], ['-itis', 'Inflamación', 'Colecistitis: vesícula inflamada'], ['-oma', 'Tumor o masa', 'Lipoma: tumor de grasa'], ['-cele', 'Hernia o bulto', 'Rectocele: recto que protruye'],
  ['Colecisto-', 'Vesícula biliar', 'Colecistectomía'], ['Coledoco-', 'Colédoco', 'Coledocotomía'], ['Hepato-', 'Hígado', 'Hepatectomía'], ['Espleno-', 'Bazo', 'Esplenectomía'], ['Gastro-', 'Estómago', 'Gastrostomía'], ['Entero-', 'Intestino', 'Enterotomía'], ['Colo-', 'Colon', 'Colectomía'], ['Laparo-', 'Pared del abdomen', 'Laparotomía'],
  ['Histero-', 'Útero', 'Histerectomía'], ['Salpingo-', 'Trompa uterina', 'Salpingectomía'], ['Ooforo-', 'Ovario', 'Ooforectomía'], ['Colpo-', 'Vagina', 'Colporrafia'], ['Nefro-', 'Riñón', 'Nefrectomía'], ['Cisto-', 'Vejiga', 'Cistoscopía'], ['Orquido-', 'Testículo', 'Orquidectomía'],
  ['Toraco-', 'Tórax', 'Toracotomía'], ['Neumo-', 'Pulmón o aire', 'Neumonectomía'], ['Traqueo-', 'Tráquea', 'Traqueostomía'], ['Cranio-', 'Cráneo', 'Craniectomía'], ['Neuro-', 'Nervio', 'Neurorrafia'], ['Mast-', 'Mama', 'Mastectomía'], ['Artro-', 'Articulación', 'Artroscopía'], ['Osteo-', 'Hueso', 'Osteotomía'], ['Angio-', 'Vaso', 'Angioplastia']
];
/* [término, definición] */
const GLOSARIO = [
  ['Anastomosis', 'Unión de dos estructuras huecas, con puntos o con grapas.'], ['Anexos', 'Trompas, ovarios y sus ligamentos.'], ['Aponeurosis', 'Lámina fibrosa y firme que envuelve o continúa a los músculos.'],
  ['Autoestático', 'Separador que queda abierto sin que nadie lo sostenga.'], ['Biopsia por congelación', 'Estudio de una muestra en fresco mientras el equipo espera el resultado.'], ['Campo estéril', 'Zona cubierta y controlada donde solo entra lo estéril.'],
  ['Capilaridad', 'Capacidad de un hilo trenzado de absorber líquido entre sus hebras.'], ['Clampear', 'Cerrar un tubo o un vaso con un clamp.'], ['Colgajo', 'Porción de tejido que se levanta y conserva su irrigación.'],
  ['Contraabertura', 'Orificio aparte de la herida, para sacar un drenaje.'], ['Diéresis', 'Separar o cortar tejidos para llegar al lugar.'], ['Eventración', 'Salida de tejido por una zona débil de una cicatriz del abdomen, con la piel sana.'],
  ['Evisceración', 'Salida de un órgano por una herida abierta.'], ['Exéresis', 'Extirpar un tejido u órgano.'], ['Fístula', 'Trayecto anormal entre dos cavidades o con la piel.'], ['Hemostasia', 'Frenar el sangrado.'],
  ['Hernia estrangulada', 'Hernia atrapada que se queda sin sangre. Es una urgencia.'], ['Jareta', 'Sutura en círculo que cierra como una bolsa de tabaco. Se usa para hundir el muñón del apéndice.'], ['Lebrillo', 'Recipiente con ruedas donde se descartan gasas usadas.'],
  ['Ligadura', 'Hilo que rodea y cierra un vaso o conducto.'], ['Línea alba', 'Unión fibrosa de los músculos rectos en el medio del abdomen. Casi no sangra.'], ['Mesenterio', 'Pliegue de peritoneo que sostiene el intestino y lleva sus vasos.'],
  ['Mesoapéndice', 'Pliegue que sostiene el apéndice y contiene su arteria.'], ['Movilizar', 'Soltar un órgano de lo que lo fija, antes de sacarlo o unirlo.'], ['Muñón', 'Extremo que queda después de cortar.'], ['Neumoperitoneo', 'Gas dentro del abdomen, para tener espacio en una laparoscopía.'],
  ['Oblito', 'Objeto olvidado dentro del paciente.'], ['Peritoneo', 'Serosa que tapiza el abdomen y cubre sus órganos.'], ['Pinza montada', 'Pinza que se entrega con una gasa o un hilo ya colocado.'], ['Punto por transfixión', 'Punto que atraviesa el tejido antes de atar, para que la ligadura no se deslice.'],
  ['Reducir', 'Volver una hernia o un hueso a su lugar.'], ['Resecar', 'Cortar y sacar una parte.'], ['Seccionar', 'Cortar, sin necesariamente sacar.'], ['Síntesis', 'Unir los tejidos: el cierre.'], ['Zona neutra', 'Lugar acordado para dejar y tomar lo cortante sin pasarlo de mano en mano.']
];

/* Antes de entrar: [qué es, posición, lámina, qué anticipar, fuente] */
const FICHAS = {
  apendice: { q: 'Se saca el apéndice, casi siempre por una infección aguda. Hoy se hace mucho por laparoscopía; la abierta se usa sobre todo si hay perforación o una masa.', pos: 'Decúbito dorsal', lam: 'digestivo', inc: 'McBurney', ant: ['Un recipiente para la pieza y para todo lo que tocó el apéndice abierto.', 'Hilo para la jareta: algunos equipos hunden el muñón en el ciego.', 'Solución tibia para irrigar y, si hay pus, hisopo o frasco para cultivo.'], fu: 'Fuller, p. 530 y 531' },
  hernia: { q: 'Se devuelve el contenido de la hernia al abdomen y se refuerza la pared con una malla.', pos: 'Decúbito dorsal', lam: 'pared', inc: 'Inguinal', ant: ['Drenaje de Penrose húmedo y reparado con una pinza, para rodear el cordón.', 'La malla, cerrada hasta que se pida. Tené tijera para recortarla.', 'Tamaño de malla confirmado en voz alta.'], fu: 'Fuller, p. 498 a 501' },
  cesarea: { q: 'Nacimiento por una incisión en el abdomen y el útero. Puede ser programada o una emergencia en la que cada minuto cuenta.', pos: 'Decúbito dorsal, con una cuña a la derecha para que el útero no comprima los grandes vasos', lam: 'utero', inc: 'Pfannenstiel', ant: ['Aspiración, pinzas para el cordón y tijera listas antes de abrir el útero.', 'Retirar el bisturí del campo apenas se usa, para no lastimar al bebé.', 'Recipiente para la placenta y tubos para sangre del cordón.', 'Recuento antes de cerrar el útero y otra vez antes de cerrar el abdomen.'], fu: 'Fuller, p. 594 y 595' },
  vesicula: { q: 'Se saca la vesícula, por cálculos o inflamación, con cámara y puertos chicos.', pos: 'Decúbito dorsal y después con los pies hacia abajo', lam: 'biliar', inc: 'Cuatro puertos: dos de 10 mm y dos de 5 mm es lo habitual', ant: ['Caja de cirugía abierta en la sala, por si hay que convertir.', 'Clipadora cargada antes de que aíslen el cístico.', 'Recibir la vesícula en una cubeta, sin volcar su contenido.'], fu: 'Fuller, p. 539' },
  subdural: { q: 'Se saca sangre acumulada debajo de la duramadre. El crónico es frecuente en personas mayores.', pos: 'Decúbito dorsal, con la cabeza girada al lado contrario', lam: 'cabeza', inc: 'Curva, sobre el hematoma', ant: ['Dos aspiraciones finas y mucha solución tibia.', 'Recipiente estéril para la plaqueta de hueso.', 'El crónico a veces se drena por un orificio chico: preguntá qué está planeado.', 'Puede quedar un drenaje: tenelo a mano, con su sistema cerrado.'], fu: 'Neurocirugía: manual de procedimientos (p. 13, 14, 24 y 25)' },
  craneoplastia: { q: 'Se repara una zona del cráneo que quedó sin hueso, por una cirugía anterior o un traumatismo.', pos: 'Según el lugar del defecto, con la cabeza apoyada o fijada', lam: 'craneo', inc: 'Suele seguir la cicatriz anterior', ant: ['Confirmá qué se va a colocar: el hueso guardado, cemento, titanio u otra pieza a medida.', 'El cemento se mezcla recién cuando lo piden. Tiene un olor fuerte: que el ambiente ventile bien.', 'Solución fría, separada e identificada para no confundirla con la tibia.', 'Se registran marca y lote de lo que queda implantado.'], fu: 'Neurocirugía: manual de procedimientos (p. 19 y 20) y Clínica Universidad de Navarra, «Craneoplastia»' },
  nervio: { q: 'Se unen los dos cabos de un nervio cortado. Si no llegan, se pone un tramo de otro nervio en el medio.', pos: 'Decúbito dorsal, con el brazo o la pierna según el nervio', lam: 'mano', inc: 'Sobre el nervio lesionado', ant: ['Microscopio probado y con funda estéril.', 'Instrumental de microcirugía aparte: las puntas se doblan con nada.', 'Preguntá si puede hacer falta un injerto: hay que preparar también la pierna.', 'La recuperación tarda meses: el nervio crece despacio.'], fu: 'Neurocirugía: manual de procedimientos (p. 44 a 46) y Clínica Universidad de Navarra, «Neurorrafia»' },
  laminec: { q: 'Se saca la lámina, el techo del canal vertebral, para llegar a los nervios y quitar el fragmento de disco que los comprime. También se hace por canal estrecho o tumor.', pos: 'Decúbito ventral', lam: 'vertebra', inc: 'Recta, en la línea media de la espalda', ant: ['Se anestesia boca arriba en la camilla y se gira en bloque: hacen falta varias personas.', 'Rollos a los costados, para que el tórax y el abdomen queden libres.', 'Funda estéril para el arco en C, y protección contra rayos para todos.', 'Aspiración fina, bipolar y cotonoides húmedos listos antes de abrir el ligamento amarillo.', 'Si se rompe la duramadre sale líquido claro: tené sutura fina para repararla.'], fu: 'Neurocirugía: manual de procedimientos (p. 26 a 28), Columna, curso de la Universidad del Sinú (p. 20 a 28) y Saldaña (p. 84)' },
  craneo: { q: 'Se abre el cráneo para evacuar sangre acumulada entre el hueso y la duramadre. Suele ser una urgencia.', pos: 'Según el lugar del hematoma, con la cabeza apoyada o fijada', lam: 'cabeza', inc: 'Lineal o curva, sobre el hematoma', ant: ['Mucha irrigación tibia: para el trépano y para arrastrar coágulos.', 'Cera para hueso a mano desde el primer orificio.', 'Lugar seguro para la plaqueta: húmeda, identificada y lejos del borde.', 'No desarmar la mesa hasta que el paciente salga: puede haber que volver a abrir.'], fu: 'Fuller, p. 1036 a 1039' },
  valvula: { q: 'Se coloca un sistema con válvula que lleva el líquido cefalorraquídeo del cerebro al abdomen. Trata la hidrocefalia.', pos: 'Decúbito dorsal, con la cabeza girada y el cuello estirado', lam: 'cabeza', inc: 'Una en la cabeza y otra en el abdomen; a veces, una más en el cuello', ant: ['Leer antes las instrucciones del fabricante de la válvula.', 'Purgar el sistema: no tiene que quedar aire.', 'Protegerlo de pelusa y talco, y tocarlo lo menos posible.', 'El orden cambia según el equipo: Fuller coloca primero el catéter ventricular y tuneliza después.'], fu: 'Fuller, p. 1048' },
  tiroides: { q: 'Se saca un lóbulo o toda la glándula tiroides, por un tumor, por bocio que comprime o por exceso de función.', pos: 'Decúbito dorsal, con el cuello hiperextendido', lam: 'cuello', inc: 'Transversal, en un pliegue natural del cuello', ant: ['Entre 12 y 15 pinzas finas: se pinza, se corta y se liga muchas veces seguidas.', 'Ligaduras cortadas de antemano.', 'Pieza en fresco si se pide congelación.', 'Equipo de traqueostomía disponible, por si se compromete la vía aérea.'], fu: 'Fuller, p. 717' },
  histerectomia: { q: 'Se saca el útero con su cuello por vía abdominal. Hoy es más común por laparoscopía; la abierta queda para miomas grandes y otros casos.', pos: 'Decúbito dorsal, con sonda vesical', lam: 'utero', inc: 'Pfannenstiel o mediana infraumbilical', ant: ['Al menos cuatro pinzas de Heaney en la mesa de Mayo.', 'Instrumental largo, si la pelvis es profunda.', 'Puntos por transfixión ya montados.', 'Todo lo que tocó el cuello o la vagina se aparta con la pieza.'], fu: 'Fuller, p. 574' },
  intestino: { q: 'Se saca un tramo enfermo de intestino delgado y se unen los dos extremos. Puede ser por obstrucción, falta de irrigación o tumor.', pos: 'Decúbito dorsal', lam: 'digestivo', inc: 'Mediana', ant: ['Compresas húmedas para proteger el campo antes de abrir el intestino.', 'Ligaduras y pinzas de a pares para el mesenterio.', 'Suturadora mecánica en la sala, si el equipo la usa.', 'Apartar el instrumental que tocó la luz y ofrecer guantes limpios antes de cerrar.'], fu: 'Fuller, p. 510 y 524' }
};

/* Los que más se confunden: [uno, otro, cómo distinguirlos] */
const CONFUNDE = [
  ['weitlaner', 'beckman', 'Los dos son autoestáticos con garfios. El Adson-Beckman es más grande y de ramas largas, para planos profundos.'], ['cobb', 'legra', 'La Cobb es más larga y su punta es ancha y curva, como una cuchara. La legra es corta.'], ['kerrison', 'alligator', 'La Kerrison muerde hueso y tiene una base en la punta. La Alligator tiene una mandíbula fina que se abre, para sacar disco.'],
  ['kocher', 'crile', 'Iguales en las estrías. La Kocher tiene dientes en la punta; la Crile, no.'], ['kelly', 'crile', 'Mirá hasta dónde llegan las estrías: en la Crile, toda la rama; en la Kelly, solo la mitad de adelante.'],
  ['halsted', 'crile', 'La Halsted es más chica y fina.'], ['allis', 'babcock', 'La Allis termina en una fila de dientes finos. La Babcock, en una ventana ancha y sin dientes.'],
  ['mayo', 'metz', 'La Mayo es robusta y de hojas largas. La Metzenbaum es fina: ramas largas, hojas cortas.'], ['dsd', 'dcd', 'Mirá la punta: los dientes encajan entre sí.'], ['dcd', 'adson', 'La Adson es corta: ancha donde se apoya el dedo y muy fina en la punta.'], ['dsd', 'debakey', 'La DeBakey es larga y tiene una línea de estrías finas a lo largo de la punta.'],
  ['b4', 'b3', 'El 4 es más ancho y lleva hojas grandes. El 3 es angosto y lleva hojas chicas.'], ['gosset', 'balfour', 'El Balfour suma una valva en el medio, para la vejiga o el borde de abajo.'], ['doyen', 'deaver', 'La valva de Doyen tiene mango y hoja ancha. El Deaver es una sola cinta curva, como un signo de pregunta.'],
  ['kocher', 'heaney', 'La Heaney es corta y muy fuerte, con el diente antes de la punta. Es de ginecología.'], ['babcock', 'lahey', 'La Lahey termina en garfios agudos. La Babcock no lastima.'], ['porta', 'crile', 'El portaagujas tiene la mandíbula corta y con reticulado; la Crile, larga y con estrías.'],
  ['farabeuf', 'volkmann', 'El Farabeuf es una lámina lisa. El Volkmann es un rastrillo con garfios.'], ['clampint', 'satinsky', 'El clamp intestinal es largo y recto, con estrías a lo largo. El Satinsky tiene doble ángulo y es para vasos.'], ['gubia', 'kerrison', 'La gubia abre como una tenaza. La Kerrison tiene mango de pistola y muerde solo en la punta.'], ['legra', 'cureta', 'La legra raspa el periostio con un borde recto. La cureta es una cucharita con filo.']
];
const X = { CLASES, TERMINOS, GLOSARIO, FICHAS, CONFUNDE };
if (typeof window === 'undefined' || !window.document) globalThis.Clases = X; else window.Clases = X;
}
