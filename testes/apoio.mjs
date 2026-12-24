// Ajuda dos testes: pasta descartável, execução de processo e o que fazer quando falta um programa.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, realpathSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SKILL = path.join(RAIZ, 'skills/criar-jogos');
export const script = (n) => path.join(SKILL, 'scripts', n);
export function pasta(t) { const d = realpathSync(mkdtempSync(path.join(os.tmpdir(), 'jogo-'))); t.after(() => rmSync(d, { recursive: true, force: true, maxRetries: 5 })); return d; }
export function roda(cmd, args, opcoes = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', timeout: 240000, ...opcoes, env: { ...process.env, PYTHONIOENCODING: 'utf-8', ...opcoes.env } });
  return { codigo: r.status, saida: `${r.stdout ?? ''}${r.stderr ?? ''}${r.error ? r.error.message : ''}` };
}
export const node = (arquivo, args, opcoes) => roda(process.execPath, [arquivo, ...args], opcoes);
const venv = path.join(RAIZ, '.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');
export const PYTHON = process.env.PYTHON ?? (existsSync(venv) ? venv : ['python3', 'python'].find((p) => roda(p, ['--version']).codigo === 0));
// Na máquina de alguém, falta de programa pula o teste. No CI (EXIGE_TUDO=1), reprova: teste pulado calado não vale.
export const falta = (condicao, nome) => { if (condicao) return false; if (process.env.EXIGE_TUDO) throw new Error(`o CI precisa de ${nome}`); return `sem ${nome}`; };
export const temPy = (modulo) => Boolean(PYTHON) && roda(PYTHON, ['-c', `import ${modulo}`]).codigo === 0;
