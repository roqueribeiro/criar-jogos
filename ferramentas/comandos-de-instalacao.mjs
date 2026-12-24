#!/usr/bin/env node
// Lê a tabela de programas de referencias/instalacao.md e devolve os comandos do sistema pedido, um por linha.
// O CI roda exatamente estes comandos em máquina limpa: se a documentação ficar errada, ele reprova.
//   node ferramentas/comandos-de-instalacao.mjs mac|windows
import { readFileSync } from 'node:fs';

const coluna = { windows: 2, mac: 3 }[process.argv[2]];
if (!coluna) { console.error('Use: mac ou windows'); process.exit(2); }
const texto = readFileSync(new URL('../skills/criar-jogos/referencias/instalacao.md', import.meta.url), 'utf8');
const linhas = texto.split('## Programas')[1].split('\n## ')[0].split('\n').filter((l) => l.startsWith('|')).slice(2);
// xcode-select abre janela; as máquinas do CI já vêm com ele. O launcher da Epic é um link, não um comando.
const comandos = linhas.map((l) => l.split('|')[coluna].trim().match(/^`(.+)`$/)?.[1]).filter((c) => c && !c.startsWith('xcode-select'));
if (comandos.length < 7) { console.error(`só achei ${comandos.length} comandos na tabela; o formato mudou?`); process.exit(1); }
console.log(comandos.join('\n'));
