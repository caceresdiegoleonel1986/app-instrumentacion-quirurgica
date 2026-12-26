// Sirve public/ con las cabeceras de _headers. Puerto 8130.
import { createServer } from 'node:http'; import { readFileSync } from 'node:fs';
const raiz = new URL('../public/', import.meta.url), cab = Object.fromEntries(readFileSync(new URL('_headers', raiz), 'utf8').split('\n').slice(1).filter(Boolean).map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]).filter(([k]) => k !== 'Strict-Transport-Security'));
cab['Content-Security-Policy'] = cab['Content-Security-Policy'].replace('; upgrade-insecure-requests', '');
const tipo = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff: 'font/woff', webmanifest: 'application/manifest+json' };
createServer((q, w) => { const f = new URL(q.url, 'http://x').pathname.slice(1) || 'index.html'; try { const x = readFileSync(new URL(f, raiz)); w.writeHead(200, { ...cab, 'Content-Type': tipo[f.split('.').pop()] || 'text/plain' }); w.end(x) } catch { w.writeHead(404); w.end() } }).listen(process.env.PORT || 8130);
