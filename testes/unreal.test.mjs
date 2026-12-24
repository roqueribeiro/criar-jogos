// Sem a Unreal aqui: um módulo "unreal" de mentira confere o que é nosso (pastas, nomes, contagem e falha isolada), não a API da Epic.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { PYTHON, falta, pasta, roda, script } from './apoio.mjs';

test('unreal_exporta.py trata as pastas, exporta cada tipo e um asset ruim não derruba o lote', { skip: falta(PYTHON, 'Python') }, (t) => {
  const d = pasta(t);
  writeFileSync(path.join(d, 'unreal.py'), `
class X: pass
class AssetExportTask: pass
class FbxExportOption: pass
StaticMeshExporterFBX = SkeletalMeshExporterFBX = AnimSequenceExporterFBX = TextureExporterPNG = X
def log(m): pass
def item(c, p):
    a = X(); a.asset_class_path = X(); a.asset_class_path.asset_name = c; a.package_name = p; return a
class Registro:
    def scan_paths_synchronous(self, p, f): assert p == ["/Game/Gente", "/MetaHumanCharacter/Cabelo"], p
    def get_assets_by_path(self, p, r): return [item("SkeletalMesh", p + "/Corpo"), item("Texture2D", p + "/Pele"), item("SkeletalMesh", p + "/Quebra"), item("Blueprint", p + "/Nada")]
class AssetRegistryHelpers:
    get_asset_registry = staticmethod(lambda: Registro())
def load_asset(p):
    if p.endswith("Quebra"): raise RuntimeError("malha ruim")
    return p
class Exporter:
    @staticmethod
    def run_asset_export_task(t): open(t.filename, "w").write("ok"); return True
`);
  const r = roda(PYTHON, [script('unreal_exporta.py')], { cwd: d, env: { PYTHONPATH: d, JOGO_SAIDA: path.join(d, 'sai'), JOGO_PASTAS: 'Game/Gente, /MetaHumanCharacter/Cabelo/' } }); assert.equal(r.codigo, 0, r.saida);
  assert.match(readFileSync(path.join(d, 'sai/log.txt'), 'utf8'), /FIM 4 exportados, 2 com falha/); assert.ok(existsSync(path.join(d, 'sai/MetaHumanCharacter/Cabelo/Pele.png')));
});
