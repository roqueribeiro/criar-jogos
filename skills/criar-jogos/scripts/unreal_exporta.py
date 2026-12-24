"""Tira malhas, esqueletos e texturas de dentro da Unreal, sem abrir janela, para o Blender terminar o trabalho.

Ligue antes, no projeto: Python Editor Script Plugin e Editor Scripting Utilities (e MetaHuman Creator, se for o caso).
Defina JOGO_SAIDA (pasta de saída) e JOGO_PASTAS (caminhos do Content Browser separados por vírgula) e rode:
  UnrealEditor-Cmd "<projeto>.uproject" -ExecutePythonScript="<caminho>/unreal_exporta.py" -unattended -nosplash -nopause -stdout -RenderOffscreen
Leia <saida>/log.txt no fim: a Unreal pode terminar "bem" com metade dos arquivos faltando.
Escrito para a Unreal 5.8. Esta versão enxuta não foi rodada: teste com uma pasta pequena primeiro.
Exemplos de pasta: Game/MeuPacote   MetaHumanCharacter/Optional/Grooms/GroomAssets   (sem barra na frente: o Git Bash do Windows a trocaria por um caminho do disco)
"""
import os
import traceback
import unreal

SAIDA = os.environ["JOGO_SAIDA"]; PASTAS = ["/" + p.strip().strip("/") for p in os.environ["JOGO_PASTAS"].split(",") if p.strip()]
os.makedirs(SAIDA, exist_ok=True); linhas = []


def log(*a):
    linhas.append(" ".join(str(x) for x in a)); unreal.log("EXPORTA " + linhas[-1])
    with open(os.path.join(SAIDA, "log.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(linhas))


def exporta(asset, arquivo, exportador, opcoes=None):
    t = unreal.AssetExportTask()
    t.object, t.filename, t.exporter = asset, arquivo, exportador
    t.automated, t.prompt, t.replace_identical = True, False, True
    if opcoes:
        t.options = opcoes
    return unreal.Exporter.run_asset_export_task(t) and os.path.exists(arquivo)


def opcoes_fbx():
    o = unreal.FbxExportOption()
    o.ascii, o.collision, o.level_of_detail, o.vertex_color = False, False, False, True
    return o


COMO = {"StaticMesh": (".fbx", unreal.StaticMeshExporterFBX, opcoes_fbx), "SkeletalMesh": (".fbx", unreal.SkeletalMeshExporterFBX, opcoes_fbx),
        "AnimSequence": (".fbx", unreal.AnimSequenceExporterFBX, opcoes_fbx), "Texture2D": (".png", unreal.TextureExporterPNG, None)}
bons = ruins = 0
try:
    registro = unreal.AssetRegistryHelpers.get_asset_registry(); registro.scan_paths_synchronous(PASTAS, True)
    for pasta in PASTAS:
        achados = registro.get_assets_by_path(pasta, True) or []; log("PASTA", pasta, len(achados), "itens")
        for a in achados:
            classe, pacote = str(a.asset_class_path.asset_name), str(a.package_name)
            if classe not in COMO:
                continue
            ext, Exportador, opcoes = COMO[classe]; arquivo = os.path.join(SAIDA, *pacote.strip("/").split("/")) + ext; os.makedirs(os.path.dirname(arquivo), exist_ok=True)
            try:
                ok = exporta(unreal.load_asset(pacote), arquivo, Exportador(), opcoes() if opcoes else None)
            except Exception as e:  # um asset ruim não derruba o lote
                ok = False; log("ERRO", pacote, e)
            bons += ok; ruins += not ok; log("ok" if ok else "FALHOU", classe, pacote)
except Exception:
    log("QUEBROU", traceback.format_exc())
log("FIM", bons, "exportados,", ruins, "com falha")
