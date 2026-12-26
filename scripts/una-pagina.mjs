// Arma una sola página con todo adentro, para compartirla sin servidor: node scripts/una-pagina.mjs salida.html
import { readFileSync as lee, writeFileSync } from 'node:fs';
const r = new URL('../public/', import.meta.url), t = (f) => lee(new URL(f, r), 'utf8');
const css = t('app.css').replace('url(letra.woff)', () => `url(data:font/woff;base64,${lee(new URL('letra.woff', r)).toString('base64')})`);
writeFileSync(process.argv[2], t('index.html').replace('<link rel="stylesheet" href="app.css">', () => `<style>${css}</style>`).replace(/<link rel="(icon|manifest)".*\n/g, '').replace(/<script src="(.+?)"><\/script>/g, (_, f) => `<script>${t(f)}</script>`));
