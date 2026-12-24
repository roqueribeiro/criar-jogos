import hashlib, html, pathlib, re, sys
origem = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8-sig").replace("\r\n", "\n")
destino = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "~/.claude/skills/criar-jogos").expanduser()
itens = [(n, s, html.unescape(t)) for n, s, t in re.findall(r'<pre data-arquivo="([\w./-]+)" data-sha="(\w+)">(.*?)</pre>', origem, re.S)]
itens = itens or re.findall(r"^=====ARQUIVO ([\w./-]+) (\w+)=====\n(.*?)\n(?======)", origem, re.S | re.M)
ruins = [n for n, s, t in itens if ".." in n or hashlib.sha256(t.encode()).hexdigest()[:16] != s]
if len(itens) != @@N@@ or ruins:
    sys.exit(f"nada gravado: {len(itens)} de @@N@@ arquivos, diferentes do original: {ruins}")
for nome, _, texto in itens:
    f = destino / nome
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_bytes(texto.encode())
print(len(itens), "arquivos conferidos e gravados em", destino)
