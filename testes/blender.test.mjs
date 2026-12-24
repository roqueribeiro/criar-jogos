// Roda o Blender de verdade, pela mesma linha de comando que a skill ensina. BLENDER aponta o programa quando ele não está no PATH.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { pasta, roda, script } from './apoio.mjs';

const BLENDER = process.env.BLENDER ?? ['blender', '/Applications/Blender.app/Contents/MacOS/Blender'].find((b) => roda(b, ['--version']).codigo === 0);
if (!BLENDER && process.env.EXIGE_BLENDER) throw new Error('o CI precisa do Blender');
test('blender_glb.py reduz, põe em metros, tira a marca e fotografa', { skip: !BLENDER && 'sem Blender', timeout: 400000 }, (t) => {
  const d = pasta(t);
  writeFileSync(path.join(d, 'cria.py'), "import bpy\nbpy.ops.wm.read_factory_settings(use_empty=True)\nbpy.ops.mesh.primitive_uv_sphere_add(segments=256,ring_count=128,radius=3,location=(5,5,5))\nbpy.context.object.name='corpo'\nbpy.ops.mesh.primitive_cube_add(size=1,location=(5,1.5,5))\nbpy.context.object.name='logo_marca'\nbpy.ops.wm.save_as_mainfile(filepath='boneco.blend')\n");
  const b = (...args) => roda(BLENDER, ['-b', '--factory-startup', '--python-exit-code', '1', '-P', ...args], { cwd: d });
  assert.equal(b('cria.py').codigo, 0); assert.ok(existsSync(path.join(d, 'boneco.blend')));
  const r = b(script('blender_glb.py'), '--', 'boneco.blend', 'sai/boneco.glb', '--altura=1.8', '--tris=5000', '--tira=logo', '--fotos=qa'); assert.equal(r.codigo, 0, r.saida);
  const linha = r.saida.match(/PRONTO .*/)[0], tris = Number(linha.match(/-> (\d+) triângulos/)?.[1] ?? linha.match(/-> (\d+)/)[1]); assert.ok(tris > 3000 && tris <= 5100, linha); assert.match(linha, /1\.80 m/);
  const glb = readFileSync(path.join(d, 'sai/boneco.glb')); assert.equal(glb.toString('latin1', 0, 4), 'glTF'); assert.ok(!glb.includes('logo_marca'));
  for (const f of ['frente', 'lado', 'tres-quartos', 'costas']) assert.ok(statSync(path.join(d, `qa/${f}.png`)).size > 5000, f);
  assert.notEqual(b(script('blender_glb.py'), '--', 'boneco.blend', 'x.glb', '--tira=nao-existe').codigo, 0, 'marca não encontrada tem que reprovar');
});
