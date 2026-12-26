# Mesa de Mayo

App para practicar instrumentación quirúrgica, siguiendo los temas de la Tecnicatura de la UBA. Funciona en el celular y en la computadora, y sin internet después de abrirla una vez.

> **Primera versión.** El contenido no está revisado por un docente. Lo que se cotejó con un libro muestra la fuente y la página ([docs/fuentes.md](docs/fuentes.md)). Ver [PENDIENTES.md](PENDIENTES.md). No es una app oficial de la UBA.

## Qué hace

- **Ronda del día:** 12 ejercicios mezclados. Lo que se erra vuelve al final y también antes en los días siguientes.
- **Aprender:** 20 clases cortas con tres preguntas cada una (también de microbiología y fisiología), posiciones del paciente, glosario y las piezas que arman los nombres de las cirugías.
- **Anatomía:** 18 láminas para tocar (abdomen, tórax, corazón, vía urinaria, cadera, pierna, mano, cuello, boca, ojo, mama, cabeza y otras) y un ejercicio para ubicar cada parte.
- **Cirugías:** 22, de siete especialidades. Cada una tiene ficha previa, elección del material, mesa ordenada por sectores y pasaje paso a paso.
- **El pasaje se puede hacer más difícil:** el cirujano cuenta qué pasa o pide por el nombre, con voz (la del navegador) o sin ver el texto, contra reloj y con imprevistos en el medio.
- **En el quirófano:** 17 imprevistos con la consecuencia de cada decisión, una escena con fallas para encontrar, recuento y posiciones.
- **Plan hasta el examen:** se pone la fecha y reparte lo que falta por día.
- **Instrumental:** 48 instrumentos dibujados, con buscador, función, cómo reconocerlos y con cuáles se confunden. Ejercicios de agujas, hilos y señas.
- **Preguntas:** 161, de las 14 unidades de Fundamentos y, aparte, de neurocirugía, microbiología, fisiología y especialidades. Hay un simulacro de Fundamentos y otro con todo, que corrigen recién al final.
- **Secuencias:** 13, como el lavado, el acto quirúrgico, qué se atraviesa en cada incisión o el cambio de un guante contaminado.
- **Copia del progreso:** se guarda en un archivo y se suma en otro teléfono.
- **Programa:** materias, programas oficiales y bibliografía.

## Estructura

```
public/            lo único que se publica: la app, sin compilar ni librerías
  datos.js         instrumentos, cirugías, preguntas y secuencias: se corrige acá
  clases.js        clases, glosario, fichas de cirugías y parejas que se confunden
  especialidades.js  segunda parte: cirugías de especialidades, microbiología y fisiología
  casos.js         imprevistos, sectores de la mesa, errores del quirófano, posiciones, agujas y señas
  anatomia.js      láminas de anatomía
  dibujos.js       dibujos de los instrumentos
  core.js          cálculos (repaso, recuento, mesa, plan, copia)
scripts/           arma una sola página para compartir
tests/             pruebas del contenido y recorrido en el navegador
docs/fuentes.md    de dónde salió cada cosa
```

Probar: `node tests/calculos.mjs`, y con `node tests/servidor.mjs` abierto, `node tests/recorrido.mjs` (con una palabra al final corre solo esa parte). Al cambiar algo de `public/`, subir el número de `mesa-3` en `sw.js` para que llegue a quienes ya la instalaron.

Publicar: Cloudflare Pages, carpeta `public`, sin comando de compilación. No usa base de datos: el progreso queda en cada navegador.
