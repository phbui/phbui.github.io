"""Puts the city packs together. Run it after a city file changes, from any folder: python3 <mockup>/tools/cities.py
It copies world.json, credits.json and SOURCES.md, which pipeline/world.py wrote. Then for every id in data/index.json it
1. copies the measured files of ../packs, with the houses, rows and strips of a metro and tiles.json, the names of these grades and the triangles of every tile in each, and keeps the fields a person wrote (where, shapes, plate),
2. folds every city.json into js/data/cities.js, because the list and the cards need the words before any 3D loads.
With --stands it also prints the clear spots the pipeline found, ready for the `at` of a work."""
import json, pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA, PACKS = ROOT/"data", ROOT.parent/"packs"
GRADES = {"houses": "tiles", "rows": "rows", "strips": "strips"} # a folder of the city and its name in packs/, the finest first
MEASURED = ("w", "h", "first")


def readable(city):
    """One field per line, and one line per place, bridge or shape."""
    one = lambda v: json.dumps(v, ensure_ascii=False)
    many = lambda v: "[\n    "+",\n    ".join(map(one, v))+"\n  ]" if isinstance(v, list) and v and isinstance(v[0], (dict, list)) else one(v)
    return "{\n  "+",\n  ".join(f"{one(k)}: {many(v)}" for k, v in city.items())+"\n}\n"


def refresh(cid, folder):
    pack = PACKS/f"{cid}.json"
    if not pack.exists(): return
    for a, b in ((".bin", "blocks.bin"), (".water.json", "water.json")): shutil.copyfile(PACKS/f"{cid}{a}", folder/b)
    new, city = json.loads(pack.read_text()), json.loads((folder/"city.json").read_text()); city |= {k: new[k] for k in MEASURED if k in new}
    for grade, k in GRADES.items():
        shutil.rmtree(folder/grade, ignore_errors=True)
        if new.get(k): shutil.copytree(PACKS/f"{cid}.{k}", folder/grade)
    if new.get("tiles"): city["tiled"] = True; (folder/"tiles.json").write_text(json.dumps({"grades": list(GRADES), "tiles": {t: [new.get(k, {}).get(t, 0) for k in GRADES.values()] for t in new["tiles"]}}, separators=(",", ":")))
    spots = {p["id"]: p for p in new["places"]}; discs = {s["place"]: {k: v for k, v in s.items() if k != "place"} for s in new["side"]}
    for p in city["places"]:
        p |= {"precision": spots.get(p["id"], p)["precision"]} | {k: spots[p["id"]][k] for k in ("e", "n", "y", "stem") if k in spots.get(p["id"], {})}
        if p["id"] in discs: p["disc"] = discs[p["id"]]
    (folder/"city.json").write_text(readable(city))
    if "--stands" in sys.argv: print(cid, *(json.dumps(s) for s in new["stands"]), sep="\n  ")


for f in ("world.json", "credits.json", "SOURCES.md"): shutil.copyfile(PACKS/f, DATA/f)
out = []
for cid in json.loads((DATA/"index.json").read_text()):
    folder = DATA/cid; refresh(cid, folder); city = json.loads((folder/"city.json").read_text()); out.append(city); print(cid)
(ROOT/"js/data/cities.js").write_text("// Written by tools/cities.py from data/<id>/city.json. Do not edit by hand.\nexport const CITIES = [\n"+"".join("  "+json.dumps(c, separators=(",", ":"), ensure_ascii=False)+",\n" for c in out)+"];\n")
