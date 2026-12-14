import re, sys, zlib

path = sys.argv[1]
data = open(path, "rb").read()
print("pages:", len(re.findall(rb"/Type\s*/Page[^s]", data)))

texts = []
for m in re.finditer(rb"stream\r?\n", data):
    start = m.end()
    end = data.find(b"endstream", start)
    raw = data[start:end]
    try:
        blob = zlib.decompress(raw)
    except Exception:
        continue
    if b"BT" not in blob:
        continue
    parts = []
    for t in re.finditer(rb"\[(.*?)\]\s*TJ|\((.*?)\)\s*Tj", blob, re.S):
        chunk = t.group(1) if t.group(1) is not None else t.group(2)
        for s in re.finditer(rb"\((?:\\.|[^\\()])*\)", chunk):
            txt = s.group(0)[1:-1]
            txt = re.sub(rb"\\([()\\])", rb"\1", txt)
            parts.append(txt.decode("latin-1"))
    if parts:
        texts.append(" ".join(parts))

for i, t in enumerate(texts, 1):
    print(f"\n=== PAGE {i} ({len(t)} chars) ===")
    print(t[:1500])
    print("... [tail] ...")
    print(t[-600:])
