#!/usr/bin/env node
// Diz o que já está instalado e o que falta para criar jogos com esta skill. Só olha, não instala nada.
// Uso: node conferir.mjs, de qualquer pasta. Rodando na pasta do jogo, ele usa o Python do .venv de lá.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, statfsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const win = process.platform === 'win32', mac = process.platform === 'darwin';
const roda = (cmd, args) => {
  const shell = win && !path.isAbsolute(cmd);
  const r = spawnSync(cmd, shell ? args.map((a) => (/[\s;,()]/.test(a) ? `"${a}"` : a)) : args, { encoding: 'utf8', timeout: 20000, windowsHide: true, shell });
  return r.error || r.status !== 0 ? null : `${r.stdout}${r.stderr}`.trim();
};
const acha = (lista) => lista.find((p) => p && existsSync(p)) ?? null;
const filhos = (dir, filtro) => { try { return readdirSync(dir).filter((n) => filtro.test(n)).sort().reverse().map((n) => path.join(dir, n)); } catch { return []; } };
const linha1 = (s) => (s ? s.split('\n')[0].trim() : null);

const blender = roda('blender', ['--version']) ? 'blender' : acha(mac
  ? ['/Applications/Blender.app/Contents/MacOS/Blender']
  : win ? filhos('C:/Program Files/Blender Foundation', /^Blender/).map((d) => `${d}/blender.exe`) : ['/snap/bin/blender']);
const raizesUe = [process.env.UE_ROOT, ...(mac ? filhos('/Users/Shared/Epic Games', /^UE_/) : win ? [...filhos('C:/Program Files/Epic Games', /^UE_/), ...filhos('D:/Epic Games', /^UE_/)] : [])];
const unreal = acha(raizesUe.filter(Boolean).flatMap((d) => (win ? ['Win64/UnrealEditor-Cmd.exe'] : mac ? ['Mac/UnrealEditor-Cmd', 'Mac/UnrealEditor.app/Contents/MacOS/UnrealEditor'] : ['Linux/UnrealEditor-Cmd']).map((b) => path.join(d, 'Engine/Binaries', b))));
const python = acha([path.resolve('.venv', win ? 'Scripts/python.exe' : 'bin/python')]) ?? (roda('python3', ['--version']) ? 'python3' : roda('python', ['--version']) ? 'python' : null);
const node = Number(process.versions.node.split('.')[0]) >= 22 ? process.version : null;
const gpu = mac ? roda('system_profiler', ['SPDisplaysDataType'])?.match(/Chipset Model: (.+)/)?.[1]
  : linha1(roda('nvidia-smi', ['--query-gpu=name,memory.total', '--format=csv,noheader']));
let livre = null; try { const f = statfsSync(os.homedir()); livre = Math.round((f.bavail * f.bsize) / 1e9); } catch { /* sem permissão */ }

const itens = [
  ['base', 'Node.js 22 ou mais novo', node, `https://nodejs.org (aqui há ${process.version})`],
  ['base', 'yarn', linha1(roda('yarn', ['--version'])), 'npm install -g yarn'],
  ['base', 'Git', linha1(roda('git', ['--version'])), 'https://git-scm.com'],
  ['base', 'Python 3', python && linha1(roda(python, ['--version'])), 'https://www.python.org'],
  ['base', 'numpy e Pillow', python && linha1(roda(python, ['-c', 'import numpy,PIL;print(numpy.__version__,PIL.__version__)'])), 'num ambiente do projeto: python3 -m venv .venv e depois .venv/bin/pip install numpy pillow (Windows: .venv\\Scripts\\pip)'],
  ['base', 'ffmpeg', linha1(roda('ffmpeg', ['-version'])), mac ? 'brew install ffmpeg' : win ? 'winget install Gyan.FFmpeg' : 'sudo apt install ffmpeg'],
  ['base', 'Blender', blender && linha1(roda(blender, ['--version'])), mac ? 'brew install --cask blender' : win ? 'winget install BlenderFoundation.Blender' : 'https://www.blender.org/download/'],
  ['pessoas', 'Unreal Engine (só para MetaHuman e Fab)', unreal, 'Epic Games Launcher: https://www.unrealengine.com/download'],
  ['extra', 'basisu (texturas KTX2)', linha1(roda('basisu', ['-version'])), mac ? 'brew install basis_universal' : 'https://github.com/BinomialLLC/basis_universal'],
];
console.log(`Máquina: ${os.type()} ${os.release()}, ${os.cpus()[0]?.model?.trim()}, ${Math.round(os.totalmem() / 1e9)} GB de memória, ${livre ?? '?'} GB livres na pasta pessoal`);
console.log(`Placa de vídeo: ${gpu ?? 'não consegui ler; confira no sistema'}\n`);
for (const [grupo, nome, achou, como] of itens) console.log(`${achou ? 'ok   ' : 'falta'}  [${grupo}] ${nome}${achou ? `: ${achou}` : `\n         instalar: ${como}`}`);
if (livre !== null && livre < 150) console.log('\nAtenção: a Unreal com MetaHuman pede bem mais de 100 GB livres. Sem ela, 30 GB dão conta.');
const faltaBase = itens.some(([g, , a]) => g === 'base' && !a);
console.log(faltaBase ? '\nFalta item da base: resolva antes de começar o jogo.' : '\nBase completa: já dá para começar um jogo de navegador.');
process.exitCode = faltaBase ? 1 : 0;
