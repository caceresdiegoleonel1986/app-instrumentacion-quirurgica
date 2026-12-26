# Mesa de Mayo

App para practicar instrumentación quirúrgica, siguiendo los temas de la Tecnicatura de la UBA. Funciona en el celular y en la computadora, y sin internet después de abrirla una vez.

> **Primera versión.** El contenido no está revisado por un docente. Solo una parte de las preguntas se cotejó, y muestra su fuente ([docs/fuentes.md](docs/fuentes.md)). Ver [PENDIENTES.md](PENDIENTES.md). No es una app oficial de la UBA.

## Qué hace

- **Reconocer:** 22 instrumentos dibujados, por aspecto y por función. Los que se erran vuelven antes.
- **Pasar el instrumental:** 6 cirugías paso a paso (apendicectomía, hernioplastia, cesárea, colecistectomía laparoscópica, craneotomía y derivación ventriculoperitoneal).
- **Armar la mesa:** elegir lo necesario y dejar afuera lo que no.
- **Recuento:** casos al azar, con o sin faltantes, y qué hacer si falta algo.
- **Ordenar los pasos:** lavado, vestimenta, cirugía segura, acto quirúrgico y circuito del instrumental.
- **Preguntas:** de las 14 unidades de Fundamentos y de neurocirugía, con repaso espaciado.
- **Programa:** materias, programas oficiales y bibliografía.

## Estructura

```
public/            lo único que se publica: la app, sin compilar ni librerías
  datos.js         todo el contenido de estudio: se corrige acá
  dibujos.js       dibujos de los instrumentos
  core.js          cálculos (repaso, recuento, mesa)
scripts/           arma una sola página para compartir
tests/             pruebas del contenido y recorrido en el navegador
docs/fuentes.md    de dónde salió cada cosa
```

Probar: `node tests/calculos.mjs`, y con `node tests/servidor.mjs` abierto, `node tests/recorrido.mjs`.

Publicar: Cloudflare Pages, carpeta `public`, sin comando de compilación. No usa base de datos: el progreso queda en cada navegador.
