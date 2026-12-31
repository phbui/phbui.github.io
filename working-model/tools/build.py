"""Writes the fast copy of the page: bundled, minified and compressed. The source stays as plain modules and is not changed.
Run: python3 <mockup>/tools/build.py [<folder to write>]     The folder is <mockup>-dist beside the source when none is named. It is replaced as a whole, but every file with a number in its name stays in it, because a page that is open somewhere may still ask for it. Write to a new folder for a copy without the old files.
It needs Pillow with WebP and one program, esbuild, at <model2>/bin/esbuild or at the path in ESBUILD.
Every file but index.html and the few that the tests import has a number of its content in its name, so a browser may keep it for good. tools/serve.py sends the headers for that."""
import gzip, hashlib, io, json, os, pathlib, re, shutil, subprocess, sys, tempfile
from PIL import Image
sys.dont_write_bytecode = True
from serve import FOREVER

ROOT = pathlib.Path(__file__).resolve().parent.parent
if sys.argv[1:] and sys.argv[1].startswith("-"): sys.exit(__doc__)   # --help was once taken as a folder name
OUT = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT.with_name(ROOT.name + "-dist")
ESBUILD = os.environ.get("ESBUILD") or next(p for p in (d/"bin/esbuild" for d in ROOT.parents) if p.exists())
# the tests ask the page for these modules by name. They share their code with the page, so a test sees the same objects
NAMED = ["js/model/atlas.js", "js/model/figures.js", "js/model/landmarks.js", "js/model/rise.js"]
QUALITY = 55  # of the loading pictures, as webp
MARK = "built by tools/build.py"
# asks for the loading picture ahead of the scripts, the one that theme.css names for this width.
# The map comes early too, but not for a visitor who starts in a city
FIRST = """<script>
{
  const early = o => document.head.append(Object.assign(document.createElement('link'), { rel: 'preload' }, o));
  early({ as: 'image', fetchPriority: 'high', href: getComputedStyle(document.documentElement).getPropertyValue('--still').trim().slice(4, -1) });
  if (!location.hash) early({ as: 'fetch', crossOrigin: 'anonymous', href: '@data@/world.json' });
}
</script>"""

digest = lambda data: hashlib.sha256(data).hexdigest()[:10]


def once(text, old, new):
    assert text.count(old) == 1, f"index.html has changed: {old!r}"
    return text.replace(old, new)


def script(work, data):
    """The bundle. Returns the name of the first file and every file it needs before the first picture."""
    meta = work/"meta.json"
    subprocess.run([ESBUILD, "js/main.js", *NAMED, "--bundle", "--splitting", "--minify", "--format=esm", "--target=safari16,chrome110,firefox110", "--outbase=.", f"--outdir={work/'out'}",
                    "--chunk-names=js/[hash]", "--alias:three=./vendor/three.min.js", f'--define:globalThis.WORKING_MODEL_FILES="{data}"', f"--metafile={meta}", "--log-level=warning"], cwd=ROOT, check=True)
    made = {p.split("/out/", 1)[1]: o for p, o in json.loads(meta.read_text())["outputs"].items()}
    first, todo = [], ["js/main.js"]
    while todo:
        at = todo.pop()
        if at in first: continue
        first.append(at)
        for i in made[at]["imports"]:
            to = i["path"].split("/out/", 1)[1]
            # the view and the flight are asked for at once. The readout is not
            if made[to].get("entryPoint") != "js/ui/stats.js": todo.append(to)
    main = work/"out/js/main.js"; name = f"js/main-{digest(main.read_bytes())}.js"; main.rename(work/"out"/name)
    return [name, *first[1:]]


def style(work):
    """Both style sheets as one text, and their pictures and fonts under numbered names."""
    css = subprocess.run([ESBUILD, "--minify", "--loader=css"], input=(ROOT/"theme.css").read_text() + (ROOT/"style.css").read_text(), capture_output=True, text=True, check=True).stdout.strip()

    def put(m):
        file = ROOT/m[1].strip("'\""); data = file.read_bytes(); kind = file.suffix
        if kind == ".jpg":
            b = io.BytesIO(); Image.open(file).save(b, "webp", quality=QUALITY, method=6); data, kind = b.getvalue(), ".webp"
        name = f"{file.parent.name}/{file.stem}-{digest(data)}{kind}"; to = work/"out"/name; to.parent.mkdir(exist_ok=True); to.write_bytes(data)
        return f"url({name})"
    return re.sub(r"url\(([^)]+)\)", put, css)


def page(files, css, data):
    text = (ROOT/"index.html").read_text()
    text = once(text, '<link rel="stylesheet" href="theme.css">\n<link rel="stylesheet" href="style.css">\n<script type="importmap">{"imports":{"three":"./vendor/three.min.js"}}</script>\n', "@@")
    text = once(text, '<script type="module" src="js/main.js"></script>\n', "")
    fonts = sorted(set(re.findall(r"url\((fonts/[^)]+)\)", css)))
    head = [f"<style>{css}</style>", FIRST.replace("@data@", data), f'<script type="module" src="{files[0]}"></script>', *(f'<link rel="modulepreload" href="{f}">' for f in files[1:]),
            *(f'<link rel="preload" as="font" type="font/woff2" href="{f}" crossorigin>' for f in fonts)]
    return once(once(text, "@@", "\n".join(head) + "\n"), "<!doctype html>\n", f"<!doctype html>\n<!-- {MARK} -->\n")


def main():
    if OUT.exists() and MARK not in (OUT/"index.html").read_text()[:200]: sys.exit(f"{OUT} was not written by this program")
    with tempfile.TemporaryDirectory(dir=OUT.parent, prefix=".build-") as t:
        work = pathlib.Path(t); (work/"out").mkdir()
        files = sorted(p for p in (ROOT/"data").rglob("*") if p.is_file() and p.suffix != ".md"); h = hashlib.sha256()
        for p in files: h.update(p.relative_to(ROOT).as_posix().encode() + p.read_bytes())
        data = f"data-{h.hexdigest()[:10]}"
        for p in files: to = work/"out"/data/p.relative_to(ROOT/"data"); to.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(p, to)
        names = script(work, data); (work/"out/index.html").write_text(page(names, style(work), data))
        shutil.copyfile(ROOT/"vendor/LICENSE-three.txt", work/"out/js/LICENSE-three.txt")
        for p in ROOT.glob("fonts/*.txt"): shutil.copyfile(p, work/"out/fonts"/p.name)
        shutil.copytree(ROOT/"archive", work/"out/archive", ignore=shutil.ignore_patterns("*.md"))  # frozen, so it goes as it is
        for p in [p for p in (work/"out").rglob("*") if p.suffix in (".js", ".html", ".json", ".bin", ".css", ".stl")]:
            small = gzip.compress(p.read_bytes(), 9, mtime=0)
            if len(small) < p.stat().st_size * 0.95: p.with_name(p.name + ".gz").write_bytes(small)
        (work/"out").chmod(0o755)
        for p in OUT.rglob("*") if OUT.exists() else []:
            name = p.relative_to(OUT).as_posix(); to = work/"out"/name
            if p.is_file() and not to.exists() and FOREVER.search("/" + name.removesuffix(".gz")): to.parent.mkdir(parents=True, exist_ok=True); os.link(p, to)
        if OUT.exists(): OUT.rename(work/"old")
        (work/"out").rename(OUT)
    print("wrote", OUT); [print(f"  {(OUT/n).stat().st_size:>8} {(OUT/(n+'.gz')).stat().st_size:>8} gzip  {n}") for n in ["index.html", *names, f"{data}/world.json"]]


main()
