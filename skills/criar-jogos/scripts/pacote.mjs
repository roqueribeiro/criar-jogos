#!/usr/bin/env node
// Fecha arquivos licenciados (Fab, Sonniss, MetaHuman, mocap) num .pak cifrado, para não irem crus na pasta pública.
//   node pacote.mjs chave chave.key                      cria a chave (fica fora do git)
//   node pacote.mjs fechar <pasta> <saida.pak> chave.key fecha, reabre e compara cada arquivo por SHA-256
//   node pacote.mjs abrir <arquivo.pak> <pasta> chave.key
// O jogo precisa da chave para abrir, então isto impede cópia casual e distribuição avulsa; não é cofre contra quem estuda o código.
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const MARCA = Buffer.from('JPAK1');
const sha = (b) => createHash('sha256').update(b).digest('hex');
const chave = (f) => { const k = Buffer.from(readFileSync(f, 'utf8').trim(), 'base64'); if (k.length !== 32) throw new Error('chave inválida'); return k; };
const todos = (dir, base = dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? todos(path.join(dir, e.name), base) : [path.relative(base, path.join(dir, e.name)).split(path.sep).join('/')])).sort();

// Formato: marca (5) | iv (12) | etiqueta (16) | cifrado( tamanho do índice uint32 LE | índice JSON | bytes em sequência )
function fecha(dir, k) {
  const nomes = todos(dir); if (!nomes.length) throw new Error('pasta vazia');
  const partes = nomes.map((n) => readFileSync(path.join(dir, n))); let o = 0;
  const indice = Buffer.from(JSON.stringify(nomes.map((n, i) => { const x = { n, o, t: partes[i].length, sha: sha(partes[i]) }; o += partes[i].length; return x; })));
  const cab = Buffer.alloc(4); cab.writeUInt32LE(indice.length);
  const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', k, iv), corpo = Buffer.concat([c.update(Buffer.concat([cab, indice, ...partes])), c.final()]);
  return Buffer.concat([MARCA, iv, c.getAuthTag(), corpo]);
}
function abre(b, k) {
  if (!b.subarray(0, 5).equals(MARCA)) throw new Error('não é um .pak deste formato');
  const d = createDecipheriv('aes-256-gcm', k, b.subarray(5, 17)); d.setAuthTag(b.subarray(17, 33));
  const p = Buffer.concat([d.update(b.subarray(33)), d.final()]), t = p.readUInt32LE(0), corpo = p.subarray(4 + t);
  return JSON.parse(p.subarray(4, 4 + t).toString()).map((x) => { const dados = corpo.subarray(x.o, x.o + x.t); if (sha(dados) !== x.sha) throw new Error(`corrompido: ${x.n}`); return { nome: x.n, dados }; });
}
const [cmd, a, b, c] = process.argv.slice(2);
try {
  if (cmd === 'chave' && a) { if (existsSync(a)) throw new Error('já existe uma chave aí'); mkdirSync(path.dirname(path.resolve(a)), { recursive: true }); writeFileSync(a, randomBytes(32).toString('base64'), { mode: 0o600 }); console.log(`chave gravada em ${a}; ponha no .gitignore`); }
  else if (cmd === 'fechar' && c) {
    const k = chave(c), pak = fecha(a, k); mkdirSync(path.dirname(path.resolve(b)), { recursive: true }); writeFileSync(b, pak);
    const volta = abre(readFileSync(b), k), nomes = todos(a);
    if (volta.length !== nomes.length || volta.some((x, i) => x.nome !== nomes[i] || sha(x.dados) !== sha(readFileSync(path.join(a, x.nome))))) throw new Error('o pacote reaberto não bate com a pasta');
    console.log(`${b}: ${volta.length} arquivos, ${(pak.length / 1e6).toFixed(1)} MB, conferido arquivo por arquivo`);
  } else if (cmd === 'abrir' && c) { for (const x of abre(readFileSync(a), chave(c))) { const f = path.resolve(b, x.nome); if (!f.startsWith(path.resolve(b) + path.sep)) throw new Error('caminho inválido no pacote'); mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, x.dados); } console.log('aberto'); }
  else { console.error('Use: chave, fechar ou abrir (veja o topo do arquivo)'); process.exit(2); }
} catch (e) { console.error(`erro: ${e.message}`); process.exit(1); }
