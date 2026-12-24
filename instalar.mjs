#!/usr/bin/env node
// Instala a skill criar-jogos no Claude Code. Só copia arquivos de texto; não instala programa nenhum.
//   npx github:roqueribeiro/criar-jogos              em ~/.claude/skills, vale para todos os projetos
//   npx github:roqueribeiro/criar-jogos --projeto    em .claude/skills da pasta atual, vale só ali
//   --destino=<pasta>   outra pasta de skills        --sem-conferir   não roda a conferência da máquina no fim
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2), aceitas = /^--(projeto|sem-conferir|ajuda|destino=.+)$/;
const errada = args.find((a) => !aceitas.test(a));
if (errada || args.includes('--ajuda')) {
  if (errada) console.error(`não conheço "${errada}"\n`);
  console.log('Uso: npx github:roqueribeiro/criar-jogos [--projeto] [--destino=<pasta de skills>] [--sem-conferir]');
  process.exit(errada ? 2 : 0);
}
const origem = path.join(path.dirname(fileURLToPath(import.meta.url)), 'skills/criar-jogos');
const casa = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const pasta = args.find((a) => a.startsWith('--destino='))?.slice(10) ?? (args.includes('--projeto') ? '.claude/skills' : path.join(casa, 'skills'));
const destino = path.join(path.resolve(pasta), 'criar-jogos');
const lista = (d, base = d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? lista(path.join(d, e.name), base) : [path.relative(base, path.join(d, e.name))]));

const nossos = lista(origem);
const mudados = nossos.filter((f) => existsSync(path.join(destino, f)) && !readFileSync(path.join(destino, f)).equals(readFileSync(path.join(origem, f))));
if (mudados.length) {
  // A cópia fica fora da pasta de skills: ali dentro o Claude a leria como outra skill.
  const copia = path.join(casa, 'criar-jogos-copias', new Date().toISOString().replace(/[:.]/g, '-'));
  cpSync(destino, copia, { recursive: true });
  console.log(`${mudados.length} arquivo(s) diferentes dos que estavam aí. Guardei os antigos em ${copia}`);
}
for (const f of nossos) { const alvo = path.join(destino, f); mkdirSync(path.dirname(alvo), { recursive: true }); writeFileSync(alvo, readFileSync(path.join(origem, f))); }
console.log(`Skill instalada: ${nossos.length} arquivos em ${destino}\n`);
if (!args.includes('--sem-conferir')) spawnSync(process.execPath, [path.join(destino, 'scripts/conferir.mjs')], { stdio: 'inherit' });
console.log('\nAgora abra o Claude Code e diga a sua ideia, por exemplo: "quero criar um jogo de barco na chuva". Se ele não usar a skill sozinho, digite /criar-jogos.');
