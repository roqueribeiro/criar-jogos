#!/usr/bin/env python3
"""Compara prints do jogo com as imagens de referência: luz, contraste e cor em número, e as duas lado a lado.

Uso: python luz.py referencia.png jogo.png [referencia2.png jogo2.png ...] --folha=comparacao.jpg
Precisa de numpy e Pillow. p5 é o escuro, p50 o meio, p95 o claro da imagem, de 0 a 255.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw

args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
if len(args) < 2 or len(args) % 2:
    sys.exit(__doc__)


def mede(img):
    a = np.asarray(img.convert("RGB")).astype(float)
    y = a @ [0.2126, 0.7152, 0.0722]
    p5, p50, p95 = np.percentile(y, [5, 50, 95])
    mx, mn = a.max(2), a.min(2)
    sat = float(np.mean((mx - mn) / np.maximum(mx, 1)) * 100)
    r, g, b = a.reshape(-1, 3).mean(0)
    return dict(p5=p5, p50=p50, p95=p95, faixa=p95 - p5, sat=sat, quente=r - b)


LIMITE = dict(p5=12, p50=15, p95=18, faixa=20, sat=8, quente=12)
FALA = dict(p5=("sombra clara demais", "sombra escura demais"), p50=("imagem clara demais", "imagem escura demais"),
            p95=("claros estourando", "claros apagados"), faixa=("contraste duro demais", "imagem lavada, falta contraste"),
            sat=("cor saturada demais", "cor desbotada"), quente=("quente demais", "fria demais"))
folhas = []
for ref, jogo in zip(args[::2], args[1::2]):
    A, B = Image.open(ref).convert("RGB"), Image.open(jogo).convert("RGB")
    a, b = mede(A), mede(B)
    print(f"\n{ref}  x  {jogo}")
    print("medida      referência   jogo   diferença")
    for k in a:
        d = b[k] - a[k]
        print(f"{k:<10} {a[k]:>10.0f} {b[k]:>7.0f} {d:>+9.0f}   {'' if abs(d) <= LIMITE[k] else FALA[k][0 if d > 0 else 1]}".rstrip())
    h = 540
    A, B = (i.resize((round(i.width * h / i.height), h)) for i in (A, B))
    f = Image.new("RGB", (A.width + B.width + 12, h + 34), (20, 20, 20))
    f.paste(A, (0, 34)); f.paste(B, (A.width + 12, 34))
    d = ImageDraw.Draw(f); d.text((10, 10), "REFERENCIA", fill="white"); d.text((A.width + 22, 10), "JOGO", fill="white")
    folhas.append(f)
if "folha" in opt:
    F = Image.new("RGB", (max(f.width for f in folhas), sum(f.height for f in folhas)), (20, 20, 20)); y = 0
    for f in folhas:
        F.paste(f, (0, y)); y += f.height
    F.save(opt["folha"], quality=90); print(f"\nfolha lado a lado: {opt['folha']} (abra e olhe: número igual não quer dizer imagem boa)")
