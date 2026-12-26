'use strict';
/* Todo el contenido de estudio está acá. Lo redactó un asistente con conocimiento general, siguiendo los temas del
   programa de la UBA; NO está copiado de los libros. Solo lo que lleva fuente fue cotejado (docs/fuentes.md). Lo tiene que revisar un docente. */
{
const FUNCIONES = { dieresis: 'Diéresis', diseccion: 'Disección', hemostasia: 'Hemostasia', separacion: 'Separación', prension: 'Prensión', exploracion: 'Exploración', sintesis: 'Síntesis' };

/* id: [nombre, funciones aceptadas (la primera es la principal), para qué sirve, cómo reconocerlo] */
const INSTRUMENTAL = {
  b4: ['Mango de bisturí N.º 4', ['dieresis'], 'Incisiones amplias de piel. Lleva las hojas grandes, desde la 20.', 'Mango más ancho, con hoja grande de filo curvo.', 'Cirugía Menor, p. 10'],
  b3: ['Mango de bisturí N.º 3', ['dieresis'], 'Cortes chicos o precisos. Lleva hojas 10, 11, 12 y 15.', 'Mango angosto, con hoja chica.', 'Cirugía Menor, p. 10'],
  mayo: ['Tijera de Mayo', ['dieresis'], 'Tejidos firmes, como la aponeurosis. La recta se usa para cortar hilos.', 'Hojas robustas, casi tan largas como las ramas.', 'Cirugía Menor, p. 4 y 15'],
  metz: ['Tijera de Metzenbaum', ['diseccion', 'dieresis'], 'Disección de tejidos delicados. No se usa para cortar hilos: pierde el filo.', 'Ramas largas y hojas cortas y finas.', 'Cirugía Menor, p. 15'],
  dsd: ['Pinza de disección sin dientes', ['prension', 'diseccion'], 'Tomar tejidos delicados sin lastimarlos.', 'Dos ramas elásticas con punta estriada, sin dientes.', 'Cirugía Menor, p. 18'],
  dcd: ['Pinza de disección con dientes', ['prension', 'diseccion'], 'Tomar tejidos resistentes, como los bordes de la piel al suturar.', 'Dos ramas elásticas con dientes que encajan en la punta.', 'Cirugía Menor, p. 18'],
  halsted: ['Pinza Halsted (mosquito)', ['hemostasia'], 'Vasos pequeños y superficiales.', 'La hemostática más chica, de punta fina.', 'Cirugía Menor, p. 26'],
  crile: ['Pinza Crile', ['hemostasia'], 'Vasos medianos y reparo de hilos o tejidos.', 'Estrías transversales en todo el largo de la rama, sin dientes.', 'Cirugía Menor, p. 26'],
  kocher: ['Pinza Kocher', ['hemostasia', 'prension'], 'Toma firme de tejidos resistentes, como la aponeurosis. Es traumática.', 'Estrías transversales y dientes en la punta.', 'Cirugía Menor, p. 26'],
  mixter: ['Pinza de ángulo recto (Mixter)', ['diseccion', 'hemostasia'], 'Rodear vasos o conductos y pasar ligaduras por detrás. También se la llama doble utilidad.', 'La punta dobla casi 90 grados.'],
  allis: ['Pinza Allis', ['prension'], 'Tracción de tejidos que se van a resecar o que toleran la toma.', 'Las ramas no se tocan; en la punta tiene una fila de dientes finos.', 'García, p. 7'],
  babcock: ['Pinza Babcock', ['prension'], 'Toma atraumática de estructuras tubulares: apéndice, intestino, trompas.', 'Punta ancha, abierta en ventana y sin dientes.', 'García, p. 7'],
  aro: ['Pinza de aro (Foerster)', ['prension'], 'Montar gasas para la antisepsia o para secar en profundidad.', 'Punta en forma de anillo, con estrías.'],
  backhaus: ['Pinza de campo (Backhaus)', ['prension'], 'Fijar los campos quirúrgicos.', 'Puntas curvas y agudas que se cruzan como una tenaza.', 'Cirugía Menor, p. 23'],
  farabeuf: ['Separador de Farabeuf', ['separacion'], 'Separar piel, celular y músculo. Es dinámico: lo sostiene el ayudante.', 'Lámina con los dos extremos doblados.', 'García, p. 9'],
  volkmann: ['Separador de Volkmann', ['separacion'], 'Separar piel y planos superficiales. Es dinámico.', 'Mango con un rastrillo de garfios.'],
  doyen: ['Valva de Doyen', ['separacion'], 'Separación profunda en abdomen y pelvis. En la cesárea, protege la vejiga.', 'Hoja ancha y curva con mango largo.'],
  gosset: ['Separador de Gosset', ['separacion'], 'Mantiene abierta la laparotomía. Es autoestático.', 'Dos ramas que corren sobre una barra.', 'García, p. 9'],
  weitlaner: ['Separador de Weitlaner', ['separacion'], 'Planos superficiales, sin que nadie lo sostenga. Es autoestático.', 'Anillos, cremallera y garfios que abren hacia afuera.', 'Cirugía Menor, p. 31'],
  estilete: ['Estilete', ['exploracion'], 'Explorar trayectos, por ejemplo una fístula.', 'Varilla fina y maleable con punta roma.'],
  histero: ['Histerómetro', ['exploracion'], 'Medir la profundidad y la dirección de la cavidad uterina.', 'Varilla curva con marcas en centímetros.'],
  porta: ['Portaagujas de Mayo-Hegar', ['sintesis'], 'Sostener la aguja para suturar.', 'Ramas largas y mandíbula corta y gruesa, con reticulado.', 'García, p. 10'],
  legra: ['Periostótomo (legra)', ['diseccion'], 'Despegar el periostio del hueso.', 'Mango firme y punta ancha, con el borde filoso.'],
  penfield: ['Disector de Penfield', ['diseccion'], 'Despegar la duramadre del hueso y separar planos delicados.', 'Varilla fina con un extremo distinto en cada punta, sin filo de corte.'],
  gubia: ['Gubia de Leksell', ['dieresis'], 'Sacar fragmentos de hueso y emparejar bordes.', 'Mandíbulas en forma de cuchara y mango con resorte.'],
  kerrison: ['Pinza de Kerrison', ['dieresis'], 'Morder hueso en bordes chicos o profundos, protegiendo lo que está debajo.', 'Mango tipo pistola, vástago largo y una pequeña base en la punta.'],
  bipolar: ['Pinza bipolar en bayoneta', ['hemostasia'], 'Coagular vasos chicos cerca del tejido nervioso.', 'Forma de escalón, para no tapar la visión, y conector para el cable.'],
  espatula: ['Espátula cerebral', ['separacion'], 'Separar el cerebro con suavidad. Se usa húmeda y sobre un cotonoide.', 'Lámina lisa, angosta y maleable.']
};
/* Lo que también va a la mesa, pero no entra en el ejercicio de funciones. */
const MATERIAL = {
  yankauer: ['Cánula de Yankauer', 'Aspirar sangre y líquidos.'], ligadura: ['Hebra para ligadura', 'Atar un vaso o conducto.'], malla: ['Malla protésica', 'Reforzar la pared.'],
  lazo: ['Lazo o drenaje de reparo', 'Rodear una estructura y traccionarla sin lesionarla.'], recuento: ['Recuento', 'Contar con el circulante, en voz alta.'],
  veress: ['Aguja de Veress', 'Insuflar gas para crear el neumoperitoneo.'], trocar: ['Trocar', 'Crear el puerto de entrada.'], optica: ['Óptica', 'Ver la cavidad en el monitor.'],
  grasper: ['Pinza de agarre (grasper)', 'Traccionar tejidos.'], maryland: ['Pinza Maryland', 'Disección fina.'], hook: ['Gancho (hook)', 'Disecar y cortar con electrobisturí monopolar.'],
  clipadora: ['Clipadora', 'Cerrar conductos y vasos con clips.'], tlap: ['Tijera laparoscópica', 'Cortar dentro de la cavidad.'], bolsa: ['Bolsa de extracción', 'Sacar la pieza sin contaminar la pared.'],
  raney: ['Clips de Raney', 'Frenar el sangrado del borde del cuero cabelludo.'], trepano: ['Trépano', 'Hacer un orificio en el cráneo.'], craneotomo: ['Craneótomo', 'Cortar el hueso del cráneo entre los orificios.'],
  cera: ['Cera para hueso', 'Tapar los poros del hueso que sangra.'], cotonoide: ['Cotonoides', 'Proteger el tejido nervioso y absorber.'], frazier: ['Cánula de Frazier', 'Aspirar en espacios chicos, con control de la fuerza.'],
  placa: ['Miniplacas y tornillos', 'Fijar la plaqueta ósea.'], tunel: ['Tunelizador', 'Pasar un catéter por debajo de la piel.'], cateter: ['Catéter ventricular', 'Llegar al ventrículo y drenar líquido cefalorraquídeo.'], valvula: ['Válvula de derivación', 'Regular la salida del líquido cefalorraquídeo.']
};

/* Técnica modelo para practicar. Cada paso: [tiempo, qué pasa, respuestas aceptadas, por qué] */
const PIEL = ['Cierre', 'Se cierra la piel. El ayudante necesita presentar el borde.', ['dcd'], 'Los dientes toman la piel sin aplastarla. La pinza sin dientes obliga a apretar más.'];
const CAMPOS = [['Preparación', 'Hay que pintar la zona operatoria con antiséptico.', ['aro'], 'La gasa va montada en la pinza de aro y esa pinza no vuelve a la mesa.'], ['Preparación', 'Los campos están colocados y hay que fijarlos.', ['backhaus'], 'Una vez puesta, no se retira ni se cambia de lugar: la punta quedó contaminada.']];
const CIRUGIAS = [
  { id: 'apendice', n: 'Apendicectomía convencional', m: 'Procedimientos Quirúrgicos I, unidad 2', sobra: ['histero', 'doyen', 'volkmann', 'estilete'], p: [
    ...CAMPOS, ['Diéresis', 'Incisión de piel en la fosa ilíaca derecha.', ['b4', 'b3'], 'El bisturí de piel se entrega en una bandeja y después no se usa en planos profundos.'],
    ['Hemostasia', 'Sangra un vaso pequeño del celular.', ['halsted', 'crile'], 'Vaso chico y superficial: pinza hemostática chica.'],
    ['Separación', 'Hay que exponer la aponeurosis y tener la herida abierta.', ['farabeuf'], 'Es un separador dinámico para planos superficiales. Se entregan de a dos.'],
    ['Diéresis', 'Se amplía la apertura de la aponeurosis, un tejido firme.', ['mayo'], 'La Metzenbaum es para tejido delicado; la Mayo aguanta la aponeurosis.'],
    ['Diéresis', 'Se levanta el peritoneo entre dos pinzas para abrirlo.', ['crile', 'halsted', 'kocher'], 'Se levanta para no lesionar el intestino que está debajo.'],
    ['Operación', 'Apareció el apéndice. Hay que tomarlo sin lastimarlo.', ['babcock'], 'Es atraumática y su punta en ventana abraza estructuras tubulares.'],
    ['Operación', 'Se pinza el mesoapéndice, con la arteria apendicular.', ['crile', 'mixter', 'halsted'], 'Primero se controla el vaso y después se corta.'],
    ['Operación', 'La base del apéndice está lista para atarse.', ['ligadura'], 'Se liga la base antes de seccionar.'],
    ['Operación', 'Se secciona el apéndice sobre la ligadura.', ['b3', 'b4'], 'Todo lo que tocó la luz del apéndice se considera contaminado y se aparta de la mesa.'],
    ['Seguridad', 'El cirujano va a cerrar el peritoneo.', ['recuento'], 'Antes de cerrar una cavidad se cuentan gasas, compresas, agujas e instrumental.'],
    ['Cierre', 'Se sutura la aponeurosis.', ['porta'], 'La aguja se toma por detrás de la mitad del cuerpo, lejos de la punta.'], PIEL] },
  { id: 'hernia', n: 'Hernioplastia inguinal con malla', m: 'Procedimientos Quirúrgicos I, unidad 1', sobra: ['histero', 'gosset', 'doyen', 'babcock'], p: [
    ...CAMPOS, ['Diéresis', 'Incisión de piel en la región inguinal.', ['b4', 'b3'], 'Se entrega en bandeja, con el filo a la vista y sin cruzar manos.'],
    ['Separación', 'Hay pocos ayudantes: hace falta un separador que se sostenga solo.', ['weitlaner'], 'Es autoestático y sirve para planos superficiales. El Farabeuf lo tiene que sostener alguien.'],
    ['Diéresis', 'Se abre la aponeurosis del oblicuo mayor.', ['mayo'], 'Tejido firme: tijera de Mayo.'],
    ['Reparo', 'Hay que tomar con firmeza los bordes de la aponeurosis.', ['kocher', 'crile'], 'La Kocher tiene dientes: sirve para aponeurosis, no para intestino.'],
    ['Operación', 'Se diseca el saco herniario, separándolo del cordón.', ['metz', 'dsd'], 'Disección delicada, junto a los elementos del cordón espermático.'],
    ['Operación', 'El cordón está disecado. Hay que rodearlo y traccionarlo sin lesionarlo.', ['lazo'], 'El lazo separa el cordón y deja libre la pared posterior.'],
    ['Operación', 'La pared posterior está lista para reforzarse.', ['malla'], 'La malla se abre recién cuando se va a usar y se toca lo menos posible.'],
    ['Operación', 'Se fija la malla con puntos.', ['porta'], 'Es habitual usar polipropileno: monofilamento e irreabsorbible.'],
    ['Seguridad', 'El cirujano va a cerrar la aponeurosis.', ['recuento'], 'Aunque no se abra una gran cavidad, el recuento se hace igual.'], PIEL] },
  { id: 'cesarea', n: 'Cesárea', m: 'Procedimientos Quirúrgicos I, unidad 9', sobra: ['estilete', 'weitlaner', 'babcock', 'halsted'], p: [
    ...CAMPOS, ['Diéresis', 'Incisión transversal de piel.', ['b4', 'b3'], 'A partir de acá los tiempos son rápidos: la mesa tiene que estar ordenada.'],
    ['Diéresis', 'Se amplía la aponeurosis hacia los costados.', ['mayo'], 'Tejido firme: tijera de Mayo.'],
    ['Reparo', 'Se levanta el borde de la aponeurosis para despegarla del músculo.', ['kocher'], 'Toma firme de un tejido resistente.'],
    ['Separación', 'Hay que exponer el segmento uterino y proteger la vejiga.', ['doyen'], 'La valva se coloca sobre el pubis.'],
    ['Operación', 'Se abre el útero.', ['b3', 'b4'], 'Bisturí nuevo, distinto del de piel.'],
    ['Operación', 'Salió líquido amniótico y no se ve el campo.', ['yankauer'], 'La aspiración se controla antes de empezar.'],
    ['Operación', 'Nació el bebé. Hay que pinzar el cordón.', ['kocher', 'crile'], 'Se pinza en dos lugares y se corta entre las dos pinzas.'],
    ['Hemostasia', 'Sangran los bordes del útero: hay que tomarlos.', ['aro', 'allis'], 'La pinza de aro toma una superficie amplia. También se usa la Allis.'],
    ['Seguridad', 'El cirujano va a cerrar el útero.', ['recuento'], 'El útero también es una cavidad: se cuenta antes de cerrarlo y otra vez antes de cerrar el abdomen.'],
    ['Cierre', 'Se sutura el útero.', ['porta'], 'Se usa sutura absorbible.'], PIEL] },
  { id: 'vesicula', n: 'Colecistectomía laparoscópica', m: 'Procedimientos Quirúrgicos I, unidad 6', sobra: ['gosset', 'doyen', 'histero', 'babcock'], p: [
    CAMPOS[0], ['Acceso', 'Incisión pequeña en el ombligo.', ['b3'], 'Corte chico: mango 3, habitualmente con hoja 11.'],
    ['Acceso', 'Hay que insuflar el abdomen con técnica cerrada.', ['veress'], 'Se usa dióxido de carbono. Antes se prueba que el resorte de la aguja funcione.'],
    ['Acceso', 'Hay neumoperitoneo. Se arma el primer puerto.', ['trocar'], 'El primero es el de mayor riesgo; los demás entran mirando el monitor.'],
    ['Acceso', 'Hace falta ver la cavidad.', ['optica'], 'Balance de blancos hecho y punta entibiada, para que no se empañe.'],
    ['Operación', 'El ayudante tracciona el fondo de la vesícula hacia arriba.', ['grasper'], 'Sostiene la exposición durante toda la disección.'],
    ['Operación', 'Disección fina alrededor del conducto cístico.', ['maryland', 'hook'], 'Se identifican el conducto y la arteria antes de cortar.'],
    ['Operación', 'El conducto y la arteria están identificados. Hay que cerrarlos.', ['clipadora'], 'Se entrega cargada y se avisa cuántos clips quedan.'],
    ['Operación', 'Se corta entre los clips.', ['tlap'], 'Sin electrobisturí cerca de los clips: el metal conduce.'],
    ['Operación', 'Se despega la vesícula del hígado, coagulando.', ['hook'], 'El gancho monopolar corta y coagula. Se revisa que la aislación esté sana.'],
    ['Extracción', 'La vesícula está suelta. Hay que sacarla sin contaminar la pared.', ['bolsa'], 'La pieza se rotula y se acondiciona según el estudio pedido.'],
    ['Seguridad', 'Se retiran los trocares y se va a cerrar.', ['recuento'], 'En laparoscopía también se cuenta, y se revisa que las puntas estén completas.'],
    ['Cierre', 'Se sutura la aponeurosis del puerto umbilical.', ['porta'], 'Los orificios grandes se cierran para prevenir una eventración.']] },
  { id: 'craneo', e: 'neuro', n: 'Craneotomía por hematoma epidural', m: 'Procedimientos Quirúrgicos II, unidad 17', sobra: ['histero', 'doyen', 'babcock', 'gosset'], p: [
    CAMPOS[0], ['Diéresis', 'Incisión del cuero cabelludo.', ['b3', 'b4'], 'Sangra mucho desde el primer momento: la aspiración y los clips tienen que estar listos.'],
    ['Hemostasia', 'Sangra todo el borde del cuero cabelludo.', ['raney'], 'Se colocan en fila sobre el borde, con su aplicador. Se cuentan.'],
    ['Disección', 'Hay que despegar el periostio para dejar el hueso a la vista.', ['legra'], 'Raspa pegada al hueso.'],
    ['Diéresis', 'El hueso está expuesto. Se hace el primer orificio.', ['trepano'], 'Se irriga mientras gira, para no quemar el hueso y arrastrar el polvo.'],
    ['Disección', 'Por el orificio, se despega la duramadre del hueso.', ['penfield'], 'Así el corte que sigue no la rompe.'],
    ['Diéresis', 'Se corta el hueso para levantar la plaqueta.', ['craneotomo'], 'La plaqueta se recibe y se guarda estéril, húmeda e identificada: se vuelve a colocar.'],
    ['Hemostasia', 'Sangra el borde del hueso.', ['cera'], 'El hueso no se puede pinzar ni ligar: la cera tapa los poros.'],
    ['Diéresis', 'Hay que ampliar un poco el borde óseo.', ['gubia', 'kerrison'], 'Entre un mordisco y otro se limpia la punta con una gasa húmeda.'],
    ['Operación', 'El hematoma está a la vista. Se aspira con cuidado, junto a la duramadre.', ['frazier'], 'Es fina, y la fuerza se regula con el dedo sobre el orificio del mango.'],
    ['Hemostasia', 'Sangra un vaso chico sobre la duramadre.', ['bipolar'], 'La corriente pasa solo entre las puntas. Se irriga y se limpian las puntas en cada uso.'],
    ['Operación', 'Hay que proteger la superficie mientras se revisa la hemostasia.', ['cotonoide'], 'Se entregan húmedos, con el hilo hacia afuera del campo. Se cuentan.'],
    ['Seguridad', 'El cirujano va a reponer la plaqueta ósea.', ['recuento'], 'Además de gasas y agujas, se cuentan cotonoides y clips.'],
    ['Cierre', 'La plaqueta está en su lugar. Hay que fijarla.', ['placa'], 'El tamaño de placas y tornillos se confirma en voz alta y se registra.'],
    ['Cierre', 'Se sutura la galea, el plano firme bajo la piel.', ['porta'], 'Es el plano que da resistencia al cierre.'], PIEL] },
  { id: 'valvula', e: 'neuro', n: 'Derivación ventriculoperitoneal', m: 'Procedimientos Quirúrgicos I, unidad 17', sobra: ['doyen', 'gosset', 'craneotomo', 'histero'], p: [
    ['Preparación', 'Hay que pintar cabeza, cuello, tórax y abdomen.', ['aro'], 'Es un solo campo largo: el catéter va de la cabeza al abdomen.'],
    ['Diéresis', 'Incisión chica en el cuero cabelludo.', ['b3', 'b4'], 'La válvula sigue cerrada en su envase hasta que haga falta.'],
    ['Separación', 'Hace falta mantener abierta la herida, sin ayudante.', ['weitlaner'], 'Autoestático y para planos superficiales.'],
    ['Disección', 'Se despega el periostio.', ['legra'], 'Deja lugar para el orificio y para apoyar la válvula.'],
    ['Diéresis', 'Se hace el orificio en el cráneo.', ['trepano'], 'Se irriga mientras gira.'],
    ['Abdomen', 'En el abdomen, se levanta el peritoneo entre dos pinzas para abrirlo.', ['crile', 'halsted'], 'Se levanta para no lesionar el intestino.'],
    ['Operación', 'Hay que pasar el catéter bajo la piel, de la cabeza al abdomen.', ['tunel'], 'Es largo y maleable. Se pasa con cuidado en el cuello y el tórax.'],
    ['Hemostasia', 'Se coagula la duramadre antes de abrirla.', ['bipolar'], 'Cerca del cerebro se prefiere la corriente bipolar.'],
    ['Operación', 'La duramadre está abierta. Se punza el ventrículo.', ['cateter'], 'Cuando sale líquido cefalorraquídeo, se pide el tubo estéril si hay que mandar muestra.'],
    ['Operación', 'Hay que conectar el dispositivo que regula el paso del líquido.', ['valvula'], 'Se respeta la flecha que marca el sentido del flujo. Se toca lo menos posible.'],
    ['Operación', 'Se aseguran las conexiones para que no se suelten.', ['ligadura'], 'Suele ser un hilo irreabsorbible, ajustado sin cortar el catéter.'],
    ['Seguridad', 'El catéter ya está en el abdomen. Se va a cerrar.', ['recuento'], 'Se cuenta en las dos heridas. Los datos del implante van a la historia clínica.'],
    ['Cierre', 'Se sutura la pared abdominal.', ['porta'], 'Cuidado con la aguja: puede pinchar el catéter.'], PIEL] }
];

/* Pasos en orden correcto. [id, nombre, unidad de Fundamentos, aclaración, pasos] */
const SECUENCIAS = [
  ['acto', 'Etapas del acto quirúrgico', 12, 'Es el orden que da el programa.', ['Anestesia', 'Posición del paciente', 'Antisepsia de la zona operatoria', 'Colocación de campos', 'Diéresis o abordaje', 'Operación propiamente dicha', 'Síntesis de los tejidos']],
  ['lavado', 'Lavado quirúrgico de manos', 14, 'Los tiempos, el antiséptico y hasta dónde se llega dependen de cada institución. Acá, como en el apunte de Guerreiro (p. 6 a 9), se frena antes del codo.', ['Gorro y barbijo puestos; manos sin anillos ni reloj', 'Mojar manos y antebrazos, con las manos más altas que los codos', 'Limpiar las uñas', 'Frotar dedos, palmas y dorsos con antiséptico', 'Seguir por los antebrazos hasta poco antes del codo, sin volver atrás', 'Enjuagar desde las manos hacia los codos', 'Entrar al quirófano con las manos en alto, sin tocar nada', 'Secar con toalla estéril, de la mano al codo']],
  ['vestir', 'Vestimenta estéril con guante cerrado', 14, 'Con técnica cerrada, las manos no asoman por el puño hasta tener el guante.', ['Secarse las manos con toalla estéril', 'Tomar el camisolín por su cara interna', 'Desplegarlo lejos del cuerpo, sin tocar nada', 'Meter los brazos sin sacar las manos por los puños', 'El circulante lo ajusta por detrás', 'Colocarse los guantes con técnica cerrada', 'Cerrar la lazada exterior con ayuda']],
  ['segura', 'Lista de cirugía segura (OMS)', 11, 'Tres momentos: entrada, pausa y salida.', ['Confirmar identidad, sitio y consentimiento con el paciente despierto', 'Confirmar alergias y riesgo de la vía aérea', 'Inducir la anestesia', 'Pausa: todo el equipo se presenta y confirma paciente, sitio y procedimiento', 'Incisión de piel', 'Salida: confirmar el recuento y el rótulo de las muestras', 'El paciente sale del quirófano']],
  ['circuito', 'Circuito del instrumental usado', 14, 'Lo que no está limpio no se puede esterilizar.', ['Descontaminación o prelavado', 'Limpieza con detergente enzimático y cepillo', 'Enjuague', 'Secado', 'Inspección del estado y funcionamiento', 'Empaque con indicador químico', 'Esterilización', 'Almacenamiento']],
  ['planos', 'Planos de la cabeza, de afuera hacia adentro', 15, 'Los cinco primeros forman el cuero cabelludo. El hematoma epidural está entre el hueso y la duramadre; el subdural, entre la duramadre y la aracnoides.', ['Piel', 'Tejido celular subcutáneo', 'Galea (aponeurosis epicraneal)', 'Tejido laxo bajo la galea', 'Periostio', 'Hueso', 'Duramadre', 'Aracnoides', 'Piamadre', 'Corteza cerebral']]
];

const SUTURAS = [ // nombre, origen, estructura, permanencia, uso típico
  ['Catgut simple y cromado', 'Orgánico', 'Se comporta como monofilamento', 'Absorbible', 'Hoy muy reemplazado por los sintéticos'], ['Poliglactina 910', 'Sintético', 'Trenzado', 'Absorbible', 'Planos internos, ligaduras, útero'],
  ['Ácido poliglicólico', 'Sintético', 'Trenzado', 'Absorbible', 'Planos internos, ligaduras'], ['Poliglecaprona', 'Sintético', 'Monofilamento', 'Absorbible', 'Intradérmica y celular'],
  ['Polidioxanona', 'Sintético', 'Monofilamento', 'Absorbible lento', 'Aponeurosis'], ['Seda', 'Orgánico', 'Trenzado', 'Irreabsorbible', 'Ligaduras, fijar drenajes'],
  ['Nailon', 'Sintético', 'Monofilamento', 'Irreabsorbible', 'Piel'], ['Polipropileno', 'Sintético', 'Monofilamento', 'Irreabsorbible', 'Vasos, mallas, piel'],
  ['Poliéster', 'Sintético', 'Trenzado', 'Irreabsorbible', 'Válvulas y tendones'], ['Acero', 'Mineral', 'Monofilamento o trenzado', 'Irreabsorbible', 'Esternón y hueso']];

const UNIDADES = ['Salud y sociedad', 'El instrumentador quirúrgico', 'Infecciones asociadas al cuidado de la salud', 'Antisepsia, desinfección y esterilización', 'El centro quirúrgico', 'Equipamiento de quirófano', 'Instrumental quirúrgico', 'Suturas quirúrgicas', 'Materiales quirúrgicos', 'Farmacología', 'El circulante y el paciente quirúrgico', 'El acto quirúrgico', 'Bioseguridad en quirófano', 'Técnica de la instrumentación',
  'Neurocirugía']; // la 15 no es de Fundamentos: es la unidad 17 de Procedimientos I y II, y no entra en el simulacro

/* [unidad, pregunta, correcta, tres incorrectas, explicación, fuente si se cotejó (clave de FUENTES y página)]. El orden importa: agregar siempre al final. */
const PREGUNTAS = [
  [1, 'Vacunar al equipo de salud es un ejemplo de prevención…', 'Primaria', ['Secundaria', 'Terciaria', 'Cuaternaria'], 'La primaria actúa antes de que aparezca la enfermedad.'],
  [1, 'Un estudio para detectar una enfermedad antes de los síntomas es prevención…', 'Secundaria', ['Primaria', 'Terciaria', 'Ninguna: es tratamiento'], 'La secundaria busca el diagnóstico temprano.'],
  [2, '¿Quién abre el material estéril y lo ofrece a la mesa sin tocarla?', 'El instrumentador circulante', ['El instrumentador aséptico', 'El primer ayudante', 'El anestesiólogo'], 'El circulante trabaja fuera del campo estéril.'],
  [2, '¿Quién arma la mesa y pasa el instrumental durante la cirugía?', 'El instrumentador aséptico', ['El instrumentador circulante', 'El segundo ayudante', 'El personal de limpieza'], 'Está vestido con ropa estéril y dentro del campo.'],
  [3, 'Una infección que pasa de un paciente a otro por las manos del personal es…', 'Cruzada', ['Endógena', 'Congénita', 'Latente'], 'La higiene de manos es la medida que más la previene.'],
  [3, 'La profilaxis antibiótica, cuando está indicada, se administra…', 'Antes de la incisión', ['Al cerrar la piel', 'En la sala de recuperación', 'Al día siguiente'], 'Tiene que haber una concentración útil en el tejido en el momento del corte.'],
  [4, 'Un objeto que entra en tejido estéril se clasifica como…', 'Crítico', ['Semicrítico', 'No crítico', 'Descartable'], 'Lo crítico se esteriliza siempre.', 'OPS, p. 55'],
  [4, 'Un laringoscopio que toca mucosa sana es un objeto…', 'Semicrítico', ['Crítico', 'No crítico', 'Biopatogénico'], 'Necesita, como mínimo, desinfección de alto nivel.', 'OPS, p. 34 y 55'],
  [4, 'La antisepsia se aplica sobre…', 'Piel y tejidos vivos', ['Instrumental', 'Pisos y paredes', 'Cualquier superficie'], 'Sobre objetos se habla de desinfección.', 'Sánchez Leal, p. 3'],
  [4, '¿Qué comprueba que un ciclo destruyó esporas?', 'El indicador biológico', ['La cinta testigo externa', 'El manómetro', 'La fecha de vencimiento'], 'Los químicos muestran exposición a ciertas condiciones; el biológico, muerte de microorganismos.', 'OPS, p. 119'],
  [4, 'La cinta testigo que viró de color demuestra que…', 'El paquete pasó por el proceso', ['El contenido está estéril', 'El paquete no se mojó', 'El ciclo mató esporas'], 'Es un indicador de exposición. No prueba esterilidad por sí solo.', 'OPS, p. 116 y 117'],
  [4, 'Para un material que no tolera calor ni humedad se puede usar…', 'Óxido de etileno', ['Autoclave a 134 °C', 'Estufa a 160 °C', 'Hervido'], 'Es un gas a baja temperatura. Exige aireación por su toxicidad.', 'OPS, p. 92'],
  [4, '¿Qué envoltorio no se usa con plasma de peróxido de hidrógeno?', 'Papel de celulosa', ['Polipropileno no tejido', 'Pouch de Tyvek', 'Contenedor compatible'], 'La celulosa absorbe el peróxido y aborta el ciclo.', 'OPS, p. 46'],
  [4, 'Encontrás un paquete estéril húmedo. ¿Qué hacés?', 'No lo uso: se considera contaminado', ['Lo seco y lo uso', 'Lo uso si no venció', 'Lo uso solo en piel'], 'La humedad deja pasar microorganismos a través del envoltorio.', 'OPS, p. 104 y 108'],
  [5, 'La presión de aire del quirófano, respecto del pasillo, debe ser…', 'Positiva', ['Negativa', 'Igual', 'Indiferente'], 'El aire sale y no entra desde zonas menos limpias.'],
  [5, 'En la zona restringida se circula con…', 'Ambo, gorro y barbijo', ['Ropa de calle', 'Guardapolvo sobre la ropa', 'Solo gorro'], 'Cada zona define su vestimenta y circulación.'],
  [5, 'Las gasas con sangre se descartan en…', 'Bolsa roja', ['Bolsa negra', 'Descartador rígido', 'Bolsa de ropa'], 'Son residuos biopatogénicos, tipo B. Antes, se cuentan.'],
  [5, 'Una aguja usada va a…', 'Descartador rígido', ['Bolsa roja', 'Bolsa negra', 'Lebrillo'], 'Tiene que ser resistente a la punción. En cirugía, después del recuento.'],
  [6, 'La placa del electrobisturí monopolar se coloca sobre…', 'Una zona muscular, limpia y seca', ['Una prominencia ósea', 'Una cicatriz', 'Una prótesis metálica'], 'Necesita contacto amplio y parejo para evitar quemaduras.', 'Cirugía Menor, p. 28'],
  [6, 'En el bisturí bipolar, la corriente pasa…', 'Entre las dos puntas de la pinza', ['Por todo el paciente hasta la placa', 'Por la camilla', 'Por el aspirador'], 'Por eso no necesita placa de retorno.'],
  [6, 'Para armar el neumoperitoneo se usa habitualmente…', 'Dióxido de carbono', ['Oxígeno', 'Aire ambiente', 'Óxido nitroso'], 'No es combustible y se absorbe bien.'],
  [6, 'Con rayos X en quirófano, la protección incluye…', 'Delantal plomado, protector tiroideo y distancia', ['Solo barbijo', 'Doble guante', 'Antiparras de acrílico'], 'Tiempo, distancia y blindaje, más el dosímetro.'],
  [7, 'Un separador que se mantiene abierto solo es…', 'Autoestático', ['Dinámico', 'Elástico', 'Manual'], 'Ejemplos: Gosset, Balfour y Weitlaner.', 'García, p. 9'],
  [7, 'Las pinzas de disección son de prensión…', 'Elástica', ['Continua', 'Autoestática', 'Ósea'], 'Toman mientras se aprietan. Las que tienen cremallera son de prensión continua.', 'García, p. 5'],
  [7, 'La cremallera de una pinza sirve para…', 'Mantenerla cerrada', ['Cortar', 'Medir', 'Desarmarla'], 'Permite graduar y sostener el cierre.', 'García, p. 6'],
  [7, '¿Cuál no debería usarse para tomar intestino?', 'Kocher', ['Babcock', 'Clamp intestinal blando', 'Disección sin dientes'], 'Tiene dientes: lo perfora.'],
  [7, 'Para cortar hilos se entrega…', 'Tijera de Mayo recta', ['Tijera de Metzenbaum', 'Bisturí N.º 3', 'Portaagujas'], 'El hilo arruina el filo de la Metzenbaum.', 'Cirugía Menor, p. 15'],
  [8, '¿Cuál es absorbible?', 'Poliglactina 910', ['Seda', 'Polipropileno', 'Nailon'], 'Es sintética y trenzada.', 'Manual de suturas, p. 6'],
  [8, '¿Cuál es monofilamento e irreabsorbible?', 'Polipropileno', ['Seda', 'Poliglactina 910', 'Polidioxanona'], 'La polidioxanona es monofilamento, pero absorbible.'],
  [8, '¿Cuál de estos hilos es más fino?', '5-0', ['3-0', '0', '1'], 'Cuantos más ceros, más fino.', 'Manual de suturas, p. 6'],
  [8, 'Para intestino se elige una aguja de punta…', 'Cilíndrica (redonda)', ['Triangular cortante', 'Espatulada', 'Recta cortante'], 'Separa las fibras sin cortarlas.', 'Manual de suturas, p. 7'],
  [8, 'Para piel se elige una aguja…', 'Triangular o cortante', ['Cilíndrica', 'Roma', 'Sin punta'], 'La piel ofrece mucha resistencia.', 'Manual de suturas, p. 7'],
  [8, 'Una sutura trenzada, frente a una monofilamento…', 'Se anuda mejor, pero retiene más microorganismos', ['No se puede anudar', 'Tiene más memoria', 'Siempre es irreabsorbible'], 'Los espacios entre hebras actúan por capilaridad.'],
  [8, 'La memoria de un hilo es…', 'La tendencia a volver a su forma original', ['El tiempo que tarda en absorberse', 'La fuerza que resiste', 'Su diámetro'], 'Con mucha memoria hacen falta más nudos.'],
  [9, 'Las gasas que entran al campo operatorio deben tener…', 'Marca radiopaca', ['Color rojo', 'Polvo', 'Antiséptico'], 'Permite encontrarlas con una radiografía.'],
  [9, 'Una sonda Foley se distingue porque tiene…', 'Balón', ['Punta metálica', 'Una sola vía sin fijación', 'Mandril fijo'], 'El balón la mantiene en la vejiga. La Nelaton no lo tiene.'],
  [9, 'La contraabertura se hace para…', 'Sacar un drenaje por un lugar distinto de la herida', ['Agrandar la incisión', 'Colocar anestesia', 'Tomar una biopsia'], 'Evita que el drenaje contamine o debilite la herida.'],
  [10, 'La farmacocinética estudia…', 'Lo que el cuerpo le hace al fármaco', ['Lo que el fármaco le hace al cuerpo', 'El origen de los fármacos', 'Cómo se preparan'], 'Absorción, distribución, metabolismo y excreción.'],
  [10, 'Una jeringa con medicación en la mesa estéril tiene que estar…', 'Rotulada', ['Tapada con gasa', 'Sin marcar, si es una sola', 'Junto a las agujas usadas'], 'Con nombre y concentración. Dos líquidos transparentes se confunden.'],
  [10, 'La adrenalina junto con la lidocaína…', 'Reduce el sangrado y prolonga el efecto', ['Acorta el efecto', 'Evita toda alergia', 'Dilata los vasos'], 'Es vasoconstrictora. Requiere precaución según la zona y el paciente.'],
  [11, 'La pausa de cirugía segura se hace…', 'Antes de la incisión', ['Antes de la anestesia', 'Al cerrar', 'En la sala de recuperación'], 'Con todo el equipo detenido y en voz alta.'],
  [11, 'La forma más segura de identificar a un paciente despierto es…', 'Que diga su nombre y cotejarlo con la pulsera y la historia', ['Preguntarle "¿usted es Juan?"', 'Mirar el número de cama', 'Preguntarle al camillero'], 'Las preguntas que se responden con sí llevan a error.'],
  [12, 'Una biopsia por congelación se envía…', 'En fresco, sin formol y de inmediato', ['En formol', 'En alcohol', 'Al terminar la cirugía'], 'El equipo espera el resultado para decidir.'],
  [12, 'Una muestra para cultivo se envía…', 'En recipiente estéril y sin formol', ['En formol', 'En agua de la canilla', 'En una gasa seca'], 'El formol mata los microorganismos que se buscan.'],
  [12, 'La extirpación completa de una lesión para estudiarla es una biopsia…', 'Excisional', ['Incisional', 'Por punción', 'Por raspado'], 'La incisional toma solo una parte.'],
  [12, 'Shock con pérdida importante de sangre:', 'Hipovolémico', ['Séptico', 'Anafiláctico', 'Cardiogénico'], 'Falta volumen circulante.'],
  [12, 'Una cirugía programada de tiroides, sin infección, es una herida…', 'Limpia', ['Limpia-contaminada', 'Contaminada', 'Sucia'], 'No se abre el tubo digestivo ni la vía respiratoria o urinaria.'],
  [12, 'La posición habitual para una hemorroidectomía puede ser…', 'Litotomía', ['Fowler', 'Sentado', 'Decúbito lateral para tórax'], 'También se usa la posición de navaja, según el equipo.'],
  [13, 'Te pinchaste con una aguja usada. Primero…', 'Lavar con agua y jabón, y avisar enseguida', ['Terminar el turno y después avisar', 'Exprimir y poner lavandina', 'Cambiar el guante y seguir'], 'La profilaxis, si corresponde, depende del tiempo.'],
  [13, 'Las precauciones estándar se aplican…', 'Con todos los pacientes', ['Solo con diagnóstico conocido', 'Solo en urgencias', 'Solo si hay sangre visible'], 'No se puede saber por el aspecto quién tiene una infección.'],
  [13, 'La forma más segura de pasar un bisturí es…', 'En una bandeja o zona neutra', ['De mano a mano, con el filo hacia el cirujano', 'Apoyado sobre el paciente', 'Tirándolo a la mesa'], 'Evita que dos manos toquen el cortante a la vez.'],
  [14, 'Falta una gasa antes de cerrar. Lo primero es…', 'Avisar al cirujano y frenar el cierre', ['Anotarlo y seguir', 'Abrir otro paquete para completar', 'Esperar al recuento final'], 'Después se recuenta, se busca y, si no aparece, se pide una radiografía.'],
  [14, 'El recuento inicial se hace…', 'Antes de la incisión', ['Al abrir el peritoneo', 'Al terminar', 'Solo en cirugías largas'], 'Sin un número inicial confiable, el final no sirve.'],
  [14, 'De la mesa vestida, se considera estéril…', 'Solo la superficie, a la altura de la mesa', ['Todo el campo hasta el piso', 'También las patas', 'Los costados que cuelgan'], 'Lo que cuelga por debajo del borde no se controla.'],
  [14, 'Con ropa estéril puesta, las manos van…', 'A la vista, entre la cintura y el pecho', ['Cruzadas bajo las axilas', 'Colgando a los costados', 'Detrás de la espalda'], 'La espalda, las axilas y lo que está bajo la cintura no se consideran estériles.', 'Guerreiro, p. 11'],
  [14, 'Dudás si un instrumento se contaminó. Entonces…', 'Se considera contaminado y se cambia', ['Se limpia con alcohol', 'Se usa solo en piel', 'Se consulta al terminar'], 'Ante la duda, no es estéril.'],
  [4, '¿De qué depende que un paquete bien preparado siga estéril?', 'De lo que le pase: roturas, humedad y manipulación', ['Solo de la fecha', 'Del color del envoltorio', 'Del tamaño del paquete'], 'Por eso se revisa el envoltorio siempre, aunque la fecha esté vigente.', 'OPS, p. 107 y 108'],
  [4, 'Una pinza de Kocher, según el riesgo de infección, es un artículo…', 'Crítico: se esteriliza', ['Semicrítico: alcanza la desinfección', 'No crítico: alcanza la limpieza', 'Descartable'], 'El instrumental quirúrgico entra en tejidos estériles.', 'OPS, p. 55'],
  [8, 'Para un tejido que se desgarra fácil, como el hígado, conviene una aguja…', 'De punta roma', ['Triangular cortante', 'Recta cortante', 'Espatulada'], 'Separa el tejido friable en vez de cortarlo.', 'Manual de suturas, p. 7'],
  [9, 'Un Penrose es un drenaje…', 'Abierto', ['Cerrado con vacío', 'Con balón', 'Metálico'], 'Comunica la zona con el exterior. El Redon, en cambio, es cerrado.', 'Manual de suturas, p. 16'],
  [14, 'El lavado quirúrgico de manos…', 'Reduce los microorganismos, pero no esteriliza la piel', ['Esteriliza la piel', 'Reemplaza a los guantes', 'Solo saca la suciedad visible'], 'La piel viva no se puede esterilizar: por eso se usan camisolín y guantes estériles.', 'Guerreiro, p. 5'],
  [14, 'Al terminar la cirugía, primero te sacás…', 'El camisolín', ['Los guantes', 'El barbijo', 'El gorro'], 'Los guantes van después, sin que la mano desnuda toque su cara externa.', 'Guerreiro, p. 22 a 24'],
  [7, '¿Qué hoja va en un mango de bisturí N.º 3?', 'La 15', ['La 20', 'La 22', 'La 23'], 'El N.º 3 lleva hojas chicas, de la 10 a la 15. Las grandes van en el N.º 4.', 'Cirugía Menor, p. 10'],
  [7, 'La hoja del bisturí se coloca y se saca…', 'Con una pinza', ['Con los dedos', 'Con una gasa', 'Con una tijera'], 'Nunca con los dedos: es un corte seguro.', 'García, p. 3'],
  [7, 'El instrumental no se deja en solución fisiológica porque…', 'La sal lo corroe', ['Lo vuelve resbaloso', 'Le borra la marca', 'Lo desafila al instante'], 'Para mojarlo o enjuagarlo se usa agua destilada.', 'García, p. 14'],
  [4, 'Los antisépticos con yodo pierden actividad en presencia de…', 'Sangre y pus', ['Luz de quirófano', 'Piel intacta', 'Gasa estéril'], 'Por eso la zona se limpia antes de pintarla.', 'Sánchez Leal, p. 29'],
  [4, 'La clorhexidina no se debe aplicar en…', 'Ojos y oídos', ['Manos', 'Abdomen', 'Muslos'], 'Es tóxica para el oído y tampoco va en los ojos.', 'Sánchez Leal, p. 21'],
  [4, 'El alcohol no sirve para esterilizar instrumental porque…', 'No destruye las esporas', ['Se evapora lento', 'No mata bacterias', 'Mancha el acero'], 'Además es inflamable.', 'Sánchez Leal, p. 9'],
  [15, 'En una craneotomía, la plaqueta de hueso…', 'Se vuelve a colocar al terminar', ['Se descarta siempre', 'Se deja afuera para descomprimir', 'Se reemplaza por una malla'], 'En la craniectomía, en cambio, el hueso no se repone en esa cirugía.'],
  [15, 'La craniectomía descompresiva deja el hueso afuera para…', 'Dar lugar al cerebro inflamado', ['Acortar la anestesia', 'Evitar la cicatriz', 'Tomar una biopsia'], 'El defecto se repara después, con una craneoplastia.'],
  [15, 'La craneoplastia es…', 'La reparación de un defecto del cráneo', ['La apertura del cráneo', 'La extracción de un tumor', 'La sutura de un nervio'], 'Se hace con el hueso del paciente o con un material protésico.'],
  [15, '¿Dónde se ubica un hematoma epidural?', 'Entre el hueso y la duramadre', ['Entre la duramadre y la aracnoides', 'Dentro del cerebro', 'Debajo de la piel'], 'Muchas veces sangra una rama de la arteria meníngea media.', 'Antioquia, p. 13'],
  [15, '¿Dónde se ubica un hematoma subdural?', 'Entre la duramadre y la aracnoides', ['Entre el hueso y la duramadre', 'Entre la galea y el periostio', 'Dentro de los ventrículos'], 'Suele venir de venas que van de la corteza a la duramadre.', 'Antioquia, p. 14'],
  [15, 'El líquido cefalorraquídeo circula entre…', 'La aracnoides y la piamadre', ['El hueso y la duramadre', 'La piel y la galea', 'El periostio y el hueso'], 'Es el espacio subaracnoideo.', 'Antioquia, p. 166'],
  [15, 'Los cotonoides se entregan…', 'Húmedos y con el hilo hacia afuera', ['Secos y sin hilo', 'Con alcohol', 'Dentro de una gasa'], 'El hilo permite encontrarlos. Entran en el recuento.'],
  [15, 'Sangra el borde del hueso. Se pide…', 'Cera para hueso', ['Una pinza Crile', 'Una ligadura', 'Clips de Raney'], 'El hueso no se puede pinzar ni ligar.'],
  [15, 'Mientras gira el trépano, se irriga para…', 'Enfriar el hueso y arrastrar el polvo', ['Desinfectar la broca', 'Ablandar el hueso', 'Dilatar los vasos'], 'El calor daña el hueso.'],
  [15, 'Con el paciente sentado, el riesgo que más se vigila es…', 'La embolia aérea', ['La hipertermia', 'La compresión de la vena cava', 'La aspiración de vómito'], 'Las venas abiertas quedan más altas que el corazón y pueden aspirar aire.'],
  [15, 'La vía transeptoesfenoidal se usa sobre todo para llegar a…', 'La hipófisis', ['El cerebelo', 'La médula cervical', 'El nervio ciático'], 'Se entra por la nariz y el seno esfenoidal.'],
  [15, 'En el clipado de un aneurisma, el clip se coloca en…', 'El cuello del aneurisma', ['El fondo del aneurisma', 'La duramadre', 'El cuero cabelludo'], 'Lo deja fuera de la circulación, sin cerrar la arteria.'],
  [15, 'La cirugía estereotáxica se basa en…', 'Ubicar un punto exacto con coordenadas', ['Abrir todo el cráneo', 'Operar sin imágenes', 'Enfriar el cerebro'], 'Sirve, por ejemplo, para una biopsia profunda.'],
  [15, 'La derivación ventriculoperitoneal lleva el líquido desde…', 'El ventrículo cerebral al abdomen', ['El ventrículo cardíaco al peritoneo', 'La vejiga al abdomen', 'El tórax al cuello'], 'Se usa en la hidrocefalia.'],
  [15, 'La neurorrafia es…', 'La sutura de un nervio', ['La liberación de un nervio atrapado', 'La extirpación de un nervio', 'La biopsia de un músculo'], 'Liberarlo de lo que lo comprime es una neurolisis.']
];

/* Con qué se cotejó. Las páginas del manual de la OPS y del de suturas son las impresas; en los apuntes, las del PDF. */
const FUENTES = {
  OPS: 'Acosta-Gnass, S.; Andrade Stempliuk, V. de (2008) Manual de esterilización para centros de salud. OPS.',
  'Manual de suturas': 'Manual sobre suturas, ligaduras, nudos y drenajes, para médicos residentes.',
  Guerreiro: 'Guerreiro, N. Fundamentos de Instrumentación Quirúrgica I, unidad 3: Técnica aséptica. Apunte de clase; no es de la UBA, hasta donde se sabe.',
  García: 'García, S. Instrumental quirúrgico básico. Apunte de clase.',
  'Cirugía Menor': 'Cirugía Menor. Tema 4: Instrumental quirúrgico. Material de un curso, sin autor a la vista.',
  'Sánchez Leal': 'Sánchez Leal, A. (2019) Soluciones antisépticas. Revisión bibliográfica. Universidad de Ciencias Médicas de La Habana.',
  Antioquia: 'Universidad de Antioquia (2021) VI Curso de Actualización en Neurocirugía. Medellín.'
};

const WEB = 'https://fmed.uba.ar', PF = WEB + '/sites/default/files/2026-09/Programa%20';
const PROGRAMA = {
  plan: WEB + '/sites/default/files/2025-12/Regimen%20de%20correlatividades%20Plan%20nuevo.pdf',
  materias: [ // [año, materia, programa, lo que se practica acá]
    [1, 'Anatomía', PF + 'Anatom%C3%ADa%20Plan%20nuevo.pdf', ''], [1, 'Fisiología', PF + 'Fisiolog%C3%ADa%20Plan%20nuevo.pdf', ''],
    [1, 'Fundamentos de Instrumentación Quirúrgica', PF + 'Fundamentos%20Plan%20nuevo.pdf', 'Instrumental, preguntas, recuento y secuencias'], [1, 'Microbiología y Parasitología', PF + 'Microbiolog%C3%ADa%20y%20Parasitolog%C3%ADa%20Plan%20nuevo.pdf', ''],
    [2, 'Procedimientos Quirúrgicos I', PF + 'Procedimientos%20Quir%C3%BArgicos%20I%20Plan%20nuevo.pdf', '5 cirugías: pared abdominal, apéndice, vesícula, cesárea y derivación ventriculoperitoneal'], [2, 'Prácticas Quirúrgicas I', PF + 'Pr%C3%A1cticas%20Quir%C3%BArgicas%20I%20Plan%20nuevo.pdf', 'Armado de mesa, pasaje y recuento'],
    [3, 'Procedimientos Quirúrgicos II', PF + 'Procedimientos%20Quir%C3%BArgicos%20II%20Plan%20nuevo.pdf', 'Neurocirugía: craneotomía y preguntas'], [3, 'Prácticas Quirúrgicas II', PF + 'Pr%C3%A1cticas%20Quir%C3%BArgicas%20II%20Plan%20nuevo.pdf', 'Neurocirugía: armado de mesa y pasaje']],
  libros: [ // [materias, citas tal como figuran]
    ['Fundamentos', ['Obligatoria: apuntes de la materia suministrados por el docente.', 'Fuller, J. (2012) Instrumentación Quirúrgica: Principios y práctica. 5.ª edición. Panamericana.']],
    ['Procedimientos y Prácticas I y II', ['Obligatoria: apuntes de la materia suministrados por el docente.', 'Brotto, M.; Delor, S. (2000) Instrumentación Quirúrgica: Técnicas en cirugía general. Volumen 1. Panamericana.', 'Brotto, M.; Delor, S. (2006) Instrumentación Quirúrgica: Técnicas por especialidades. Volumen 2, 1.ª parte. Panamericana.', 'Brotto, M.; Delor, S. (2009) Instrumentación Quirúrgica: Técnicas por especialidades. Volumen 2, 2.ª parte. Panamericana.', 'Fuller, J. (2012) Instrumentación Quirúrgica: Principios y práctica. 5.ª edición. Panamericana.', 'Martinez, E. (2022) Instrumentación Quirúrgica en Cirugía Laparoscópica, Percutánea y Endoscópica. Panamericana.']],
    ['Anatomía', ['Latarjet, M.; Ruiz Liard, A. Anatomía Humana. 5.ª edición. Panamericana, 2019.', 'Rouviere, H.; Delmás, V.; Delmás, A. Anatomía Humana. 11.ª edición. Elsevier Masson, 2005.', 'Netter, F. Atlas de Anatomía Humana. 5.ª edición. Elsevier, 2015.', 'El programa suma otros atlas: Palacios Jaraquemada, Maffia, Sobotta, Rohen y Gray.']],
    ['Fisiología', ['Reyes Toso, C.; Linares, L. (2008) Fisiología aplicada a las ciencias de la salud. 2.ª edición. Librería de la Ciencia.', 'Guyton, A. (2022) Tratado de fisiología médica. Interamericana.']],
    ['Microbiología', ['Obligatoria: material de los docentes y del campus virtual.', 'Murray, P.; Rosenthal, K.; Pfaller, M. Microbiología médica. 9.ª edición. Elsevier.', 'OMS (2023) Manual de bioseguridad en el laboratorio. 4.ª edición.']]]
};
const D = { FUNCIONES, INSTRUMENTAL, MATERIAL, CIRUGIAS, SECUENCIAS, SUTURAS, UNIDADES, PREGUNTAS, FUENTES, PROGRAMA };
if (typeof window === 'undefined') globalThis.Datos = D; else window.Datos = D;
}
