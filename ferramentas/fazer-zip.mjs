#!/usr/bin/env node
// Monta dist/criar-jogos.zip, com a pasta criar-jogos no topo, para subir no claude.ai. Sem dependência e sempre igual byte a byte.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), origem = path.join(raiz, 'skills');
const lista = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? lista(path.join(d, e.name)) : [path.join(d, e.name)])).sort();
const campo = (...pares) => { const b = Buffer.alloc(pares.reduce((n, [t]) => n + t, 0)); let p = 0; for (const [t, v] of pares) { b.writeUIntLE(v, p, t); p += t; } return b; };
const corpo = [], indice = []; let o = 0, n = 0;
for (const f of lista(origem)) {
  const nome = Buffer.from(path.relative(origem, f).split(path.sep).join('/')), dados = readFileSync(f), z = deflateRawSync(dados, { level: 9 });
  const comum = campo([2, 20], [2, 0x800], [2, 8], [2, 0], [2, 0x5d98], [4, crc32(dados)], [4, z.length], [4, dados.length], [2, nome.length], [2, 0]);
  const cab = Buffer.concat([campo([4, 0x04034b50]), comum]);
  corpo.push(cab, nome, z); indice.push(campo([4, 0x02014b50], [2, 20]), comum, campo([2, 0], [2, 0], [2, 0], [4, 0], [4, o]), nome);
  o += cab.length + nome.length + z.length; n += 1;
}
const idx = Buffer.concat(indice), zip = Buffer.concat([...corpo, idx, campo([4, 0x06054b50], [2, 0], [2, 0], [2, n], [2, n], [4, idx.length], [4, o], [2, 0])]);
mkdirSync(path.join(raiz, 'dist'), { recursive: true }); writeFileSync(path.join(raiz, 'dist/criar-jogos.zip'), zip);
console.log(`dist/criar-jogos.zip: ${n} arquivos, ${(zip.length / 1024).toFixed(0)} KB`);
