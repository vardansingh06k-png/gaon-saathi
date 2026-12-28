# data/naam.js: har rajya ki yojanaon ke sirf naam, taaki "Ladli Behna" bolne par sahi rajya mile.
# data/<rajya>.js ya data/aur.js badalne ke baad chalayein: python3 build-naam.py
import glob, json, re

out = {}
for f in sorted(glob.glob("data/*.js")):
    if f.endswith(("central.js", "naam.js", "aur.js")):
        continue
    m = re.match(r'\s*GS_LOAD\(("[^"]+"),(.*)\);?\s*$', open(f, encoding="utf-8-sig").read(), re.S)
    out[json.loads(m[1])] = "\n".join(s["n"].replace("\n", " ") for s in json.loads(m[2]))
with open("data/naam.js", "w", encoding="utf-8", newline="\n") as w:
    w.write("// build-naam.py se bani\nGS_NAAM(" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ");\n")
