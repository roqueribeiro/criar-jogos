"""Traz um modelo para o jogo pelo Blender sem janela: escala em metros, base no chão, malha e textura no tamanho certo, GLB.

blender -b --factory-startup --python-exit-code 1 -P blender_glb.py -- entrada.fbx saida.glb [--altura=1.8 | --maior=6.5]
        [--tris=20000] [--textura=2048] [--girar=90] [--tira=logo,placa] [--fotos=pasta]
Aceita .fbx .obj .glb .gltf .blend .usd. --tira apaga objetos e materiais pelo nome e REPROVA se não achar.
--python-exit-code precisa vir antes do -P: sem ele o Blender termina com sucesso mesmo quando o script quebra.
"""
import math, os, sys
import bpy
from mathutils import Matrix, Vector

a = sys.argv[sys.argv.index("--") + 1:]
opt = dict(x[2:].split("=", 1) for x in a if x.startswith("--")); entrada, saida = [os.path.abspath(x) for x in a if not x.startswith("--")][:2]
ext = os.path.splitext(entrada)[1].lower()
if ext == ".blend":
    bpy.ops.wm.open_mainfile(filepath=entrada, use_scripts=False)
else:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    {".fbx": lambda: bpy.ops.import_scene.fbx(filepath=entrada), ".obj": lambda: bpy.ops.wm.obj_import(filepath=entrada),
     ".glb": lambda: bpy.ops.import_scene.gltf(filepath=entrada), ".gltf": lambda: bpy.ops.import_scene.gltf(filepath=entrada),
     ".usd": lambda: bpy.ops.wm.usd_import(filepath=entrada), ".usdz": lambda: bpy.ops.wm.usd_import(filepath=entrada), ".usdc": lambda: bpy.ops.wm.usd_import(filepath=entrada)}[ext]()
cena = bpy.context.scene
for o in [o for o in bpy.data.objects if o.type in {"CAMERA", "LIGHT", "SPEAKER"}]:
    bpy.data.objects.remove(o, do_unlink=True)
for nome in filter(None, opt.get("tira", "").split(",")):
    objs = [o for o in bpy.data.objects if nome.lower() in o.name.lower()]; mats = [m for m in bpy.data.materials if nome.lower() in m.name.lower()]
    if not objs and not mats:
        raise SystemExit(f"REPROVADO: não achei '{nome}' para tirar; o modelo mudou, confira")
    for o in objs: bpy.data.objects.remove(o, do_unlink=True)
    for m in mats:
        for o in [o for o in bpy.data.objects if o.type == "MESH"]:
            ids = [i for i, s in enumerate(o.material_slots) if s.material == m]
            if ids:
                import bmesh
                bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index in ids], context="FACES"); bm.to_mesh(o.data); bm.free()
malhas = lambda: [o for o in cena.objects if o.type == "MESH" and len(o.data.polygons)]
com_osso = any(o.type == "ARMATURE" for o in cena.objects)
if not malhas(): raise SystemExit("REPROVADO: nenhuma malha no arquivo")


def caixa():
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); lo, hi = Vector((1e9,) * 3), Vector((-1e9,) * 3)
    for o in malhas():
        e = o.evaluated_get(dg); m = e.to_mesh()
        for v in m.vertices:
            p = o.matrix_world @ v.co
            for i in range(3): lo[i] = min(lo[i], p[i]); hi[i] = max(hi[i], p[i])
        e.to_mesh_clear()
    return lo, hi


def conta(): return sum(len(p.vertices) - 2 for o in malhas() for p in o.data.polygons)


antes = conta()
if "tris" in opt and conta() > int(opt["tris"]) and not com_osso:
    f = int(opt["tris"]) / conta()
    for o in malhas():
        if o.data.users > 1: o.data = o.data.copy()
        m = o.modifiers.new("reduz", "DECIMATE"); m.ratio = f; m.use_collapse_triangulate = True
        bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_move_to_index(modifier=m.name, index=0); bpy.ops.object.modifier_apply(modifier=m.name)
lo, hi = caixa(); tam = hi - lo; esc = 1.0
if "altura" in opt: esc = float(opt["altura"]) / tam.z
elif "maior" in opt: esc = float(opt["maior"]) / max(tam)
T = Matrix.Rotation(math.radians(float(opt.get("girar", 0))), 4, "Z") @ Matrix.Scale(esc, 4) @ Matrix.Translation(-Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z)))
for o in [o for o in cena.objects if o.parent is None]:
    o.matrix_world = T @ o.matrix_world
if "textura" in opt:
    mx = int(opt["textura"])
    for i in bpy.data.images:
        if i.has_data or i.packed_file or i.filepath:
            w, h = i.size
            if max(w, h) > mx: i.scale(max(1, round(w * mx / max(w, h))), max(1, round(h * mx / max(w, h))))
sem = [o.name for o in malhas() if not o.data.uv_layers]
falta = [i.name for i in bpy.data.images if i.source == "FILE" and not i.packed_file and i.filepath and not os.path.exists(bpy.path.abspath(i.filepath))]
os.makedirs(os.path.dirname(saida) or ".", exist_ok=True)
bpy.ops.export_scene.gltf(filepath=saida, export_format="GLB", export_image_format="WEBP", export_image_quality=88, export_yup=True, export_apply=not com_osso, export_animations=com_osso)
lo, hi = caixa(); d = hi - lo
print(f"PRONTO {os.path.basename(saida)}: {antes} -> {conta()} triângulos, {d.x:.2f} x {d.y:.2f} x {d.z:.2f} m (largura, profundidade, altura), {len(bpy.data.materials)} materiais, {os.path.getsize(saida) / 1e6:.2f} MB")
if com_osso: print("AVISO: tem esqueleto; não reduzi a malha. Reduza antes de prender os ossos ou no programa de origem.")
if sem: print("AVISO: sem mapa de textura (UV):", ", ".join(sem[:8]))
if falta: print("AVISO: textura não encontrada:", ", ".join(falta[:8]))
if "fotos" in opt:
    pasta = os.path.abspath(opt["fotos"]); os.makedirs(pasta, exist_ok=True); r = cena.render
    r.engine = "CYCLES"; cena.cycles.samples = 24; cena.cycles.use_denoising = False; r.resolution_x, r.resolution_y = 720, 540; r.image_settings.file_format = "PNG"
    w = bpy.data.worlds.new("w"); cena.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.75, .8, .9, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .8
    s = bpy.data.objects.new("sol", bpy.data.lights.new("sol", "SUN")); s.data.energy = 3; s.rotation_euler = (.9, .15, .6); cena.collection.objects.link(s)
    c = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); cena.collection.objects.link(c); cena.camera = c; meio = (lo + hi) / 2; raio = max(d.length / 2, .01); c.data.clip_end = raio * 40; c.data.clip_start = raio / 100
    for nome, az, el in (("frente", -90, 8), ("lado", 0, 8), ("tres-quartos", -50, 24), ("costas", 90, 15)):
        q, e = math.radians(az), math.radians(el); c.location = meio + Vector((math.cos(q) * math.cos(e), math.sin(q) * math.cos(e), math.sin(e))) * raio * 3.1
        c.rotation_euler = (meio - c.location).to_track_quat("-Z", "Y").to_euler(); r.filepath = os.path.join(pasta, nome + ".png"); bpy.ops.render.render(write_still=True)
    print("FOTOS em", pasta, "- abra e olhe todas antes de usar o modelo")
