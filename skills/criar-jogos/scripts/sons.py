#!/usr/bin/env python3
"""Corta e nivela sons a partir de uma tabela, e mede o resultado. Precisa de ffmpeg e numpy.

Uso: python sons.py sons.json
sons.json: {"saida": "public/som", "itens": [
  {"id": "mar",     "de": "fontes/mar.wav",   "inicio": 12,  "dura": 40,  "tipo": "cama"},
  {"id": "motor-1", "de": "fontes/motor.wav", "inicio": 3,   "dura": 4,   "tipo": "laco"},
  {"id": "passo-1", "de": "fontes/passo.wav", "inicio": 0.8, "dura": 0.4, "tipo": "avulso"}]}
cama   = ambiente estéreo que repete, sai em .m4a, -23 LUFS
laco   = repetição sem emenda (motor, chuva), mono, .flac, -18 LUFS
avulso = som único (passo, batida), mono, .m4a, pico em -3 dBFS
Qualquer item aceita "lufs" (ou "pico" no avulso) para mudar o alvo. Ganho sempre fixo, sem compressor.
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np

SR = 48000
if len(sys.argv) != 2:
    sys.exit(__doc__)
tabela = Path(sys.argv[1]); conf = json.loads(tabela.read_text(encoding="utf-8")); base = tabela.resolve().parent
saida = base / conf["saida"]; saida.mkdir(parents=True, exist_ok=True)


def roda(cmd, **k):
    r = subprocess.run(cmd, capture_output=True, **k)
    if r.returncode:
        raise SystemExit(f"ffmpeg falhou: {r.stderr.decode(errors='replace')[-600:]}")
    return r


def le(arq, canais, ini=None, dura=None):
    corte = (["-ss", str(ini)] if ini else []) + (["-t", str(dura)] if dura else [])
    r = roda(["ffmpeg", "-v", "error", *corte, "-i", str(arq), "-map", "0:a:0", "-ac", str(canais), "-ar", str(SR), "-f", "f32le", "-"])
    return np.frombuffer(r.stdout, np.float32).reshape(-1, canais).copy()


def nivel(x):
    """LUFS integrado e pico real (dBTP) pelo ebur128 do ffmpeg."""
    r = roda(["ffmpeg", "-hide_banner", "-f", "f32le", "-ar", str(SR), "-ac", str(x.shape[1]), "-i", "-", "-af", "ebur128=peak=true", "-f", "null", "-"], input=x.astype(np.float32).tobytes())
    t = r.stderr.decode(errors="replace").split("Summary:")[-1]
    num = lambda p: float(m.group(1)) if (m := re.search(p + r"\s*(-?[\d.]+)", t)) else float("-inf")
    return num(r"I:"), num(r"Peak:")


def db(v): return 10 ** (v / 20)


ruins = 0
print(f"{'som':<18}{'tipo':<8}{'segundos':>9}{'LUFS':>8}{'pico':>7}{'emenda':>9}  aviso")
for it in conf["itens"]:
    tipo, ini, dura = it["tipo"], float(it.get("inicio", 0)), float(it["dura"]); canais = 2 if tipo == "cama" else 1; aviso = []
    cruza = min(1.0 if tipo == "cama" else 0.25, dura / 4) if tipo != "avulso" else 0
    if ini < cruza:
        aviso.append(f"sem {cruza:.2f}s antes do início para emendar; comece depois"); cruza = 0
    x = le(base / it["de"], canais, ini - cruza, dura + cruza)
    if not len(x) or not np.abs(x).max() > 1e-4:
        print(f"{it['id']:<18}{tipo:<8} trecho vazio ou mudo: confira o início"); ruins += 1; continue
    if len(x) < (dura + cruza) * SR * 0.98:
        aviso.append("a fonte acabou antes da duração pedida")
    if np.mean(np.abs(x) >= 0.999) > 0.0005:
        aviso.append("fonte estourada na gravação: procure outra")
    if cruza:  # o fim do trecho vira, em potência igual, o áudio que vem logo antes do começo: a volta não tem emenda
        n = int(cruza * SR); antes, x = x[:n], x[n:].copy(); t = np.linspace(0, np.pi / 2, n, dtype=np.float32)[:, None]
        x[-n:] = x[-n:] * np.cos(t) + antes * np.sin(t)
    elif tipo == "avulso":
        n = min(len(x) // 8, int(0.02 * SR)); x[-n:] *= np.linspace(1, 0, n, dtype=np.float32)[:, None]; m = min(48, len(x)); x[:m] *= np.linspace(0, 1, m, dtype=np.float32)[:, None]
    if tipo == "avulso":
        x *= db(float(it.get("pico", -3))) / max(float(np.abs(x).max()), 1e-6)
    else:
        alvo = float(it.get("lufs", -23 if tipo == "cama" else -18)); i, _ = nivel(x)
        x *= db(alvo - i) if np.isfinite(i) and i > -70 else 1
    lufs, pico = nivel(x)
    if pico > -1.5:
        x *= db(-1.5 - pico); lufs, pico = nivel(x); aviso.append("ganho reduzido para o pico não passar de -1,5 dBTP")
    arq = saida / f"{it['id']}.{'flac' if tipo == 'laco' else 'm4a'}"; codec = ["-c:a", "flac", "-sample_fmt", "s16"] if tipo == "laco" else ["-c:a", "aac", "-b:a", "128k" if tipo == "cama" else "96k", "-movflags", "+faststart"]
    for _ in range(3):  # a compressão pode subir o pico: confere no arquivo pronto e baixa o ganho se preciso
        roda(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", str(canais), "-i", "-", *codec, str(arq)], input=x.astype(np.float32).tobytes())
        lufs, pico = nivel(le(arq, canais))
        if pico <= -1: break
        x *= db(-1.6 - pico)
    emenda = "-"
    if tipo != "avulso":
        salto = float(np.abs(x[0] - x[-1]).max()); normal = float(np.percentile(np.abs(np.diff(x, axis=0)), 99.9)) + 1e-6; emenda = f"{salto / normal:.1f}x"
        if salto > 2 * normal: aviso.append("estalo provável na volta")
    ruins += any("estalo" in a or "estourada" in a or "acabou" in a for a in aviso)
    print(f"{it['id']:<18}{tipo:<8}{len(x) / SR:>9.2f}{f'{lufs:.1f}' if lufs > -69 else 'curto':>8}{pico:>7.1f}{emenda:>9}  {'; '.join(aviso)}")
print("\nIsto mede, não ouve. Alguém precisa escutar cada som no jogo antes de dar por pronto.")
sys.exit(1 if ruins else 0)
