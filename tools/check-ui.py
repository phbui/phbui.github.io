"""Checks the interface: raw values in style.css, then five screen sizes in a real browser. Changes nothing and exits 1 on a failure.
Run: uv run --with playwright python <mockup>/tools/check-ui.py [--shots <folder>] [look ...]
It fails on a raw px, ms, hex or font size, a target under 44 px, a button with two lines or cut words, buttons that touch each other, sideways scroll, too many names, more controls on a phone than planned, a console message and a request to another server.
MOCKUP=<folder> tests another copy of the page, such as the built one, with the style.css of this one.
--shots saves the world, a city, a card and the scene at every size, for the looks named after it."""
import functools, glob, http.server, os, pathlib, re, sys, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = os.environ.get("MOCKUP", str(ROOT))
CHROME = sorted(glob.glob(str(pathlib.Path.home()/".cache/ms-playwright/chromium-*/chrome-linux64/chrome")))[-1]
ARGS = ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
SIZES = ((390, 844), (360, 640), (844, 390), (820, 1180), (1440, 900))
VIEWS = (("world", ""), ("city", "boston"), ("place", "boston/bu-cds"), ("more", "more"), ("card", "boston/robot-balls"), ("scene", "boston/robot-balls/scene"))
# the plan is eight, and in a city the piece in the corner is one more
MOST = 8
PROBE = """() => {
  const seen = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility === 'visible' && !e.disabled && r.bottom > 0 && r.top < innerHeight; };
  const name = e => (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 40);
  const all = [...document.querySelectorAll('button:not(.flag), a, input')].filter(seen), out = [];
  for (const e of all) {
    const r = e.getBoundingClientRect(), words = document.createRange(); words.selectNodeContents(e);
    const lines = new Set([...words.getClientRects()].filter(q => q.width > 1 && q.height > 8).map(q => Math.round((q.top + q.bottom) / 16)));
    if (r.height < 43.5 || (r.width < 43.5 && e.tagName !== 'A')) out.push(`small: ${name(e)} ${r.width.toFixed()}x${r.height.toFixed()}`);
    if (e.matches('.btn, #bar button, #up, .quiet, #left button') && (lines.size > 1 || e.scrollWidth > e.clientWidth + 1)) out.push(`wrapped or cut: ${name(e)}`);
    if (r.left < -1 || r.right > innerWidth + 1) out.push(`off the screen: ${name(e)}`);
  }
  // the grabber lies over a title on purpose, and the rows of a panel scroll under its foot
  const free = all.filter(e => !e.matches('.grab') && !e.closest('.scroll'));
  free.forEach((a, i) => free.slice(i + 1).forEach(b => { const p = a.getBoundingClientRect(), q = b.getBoundingClientRect(); if (p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1) out.push(`${name(a)} over ${name(b)}`); }));
  if (document.documentElement.scrollWidth > innerWidth) out.push('sideways scroll');
  const plates = [...document.querySelectorAll('.flag:not([hidden]):not(.dot) .tag')].filter(t => getComputedStyle(t.parentElement.parentElement).visibility === 'visible');
  for (const t of plates) for (const b of document.querySelectorAll('#left button, #tools button, #badge')) { const p = t.getBoundingClientRect(), q = b.getBoundingClientRect(); if (q.width && p.left < q.right && q.left < p.right && p.top < q.bottom && q.top < p.bottom) out.push(`plate ${t.textContent} over ${name(b)}`); }
  return { out, controls: free.length, plates: plates.length, sheet: document.querySelector(document.body.classList.contains('scene') ? '#talk' : '#panel').offsetHeight };
}"""
REST = "(() => { const w = workingModel, v = w.view; return !!(v && v.level && !w.travel.busy && !v.busy && (w.name === 'scene' || (v.up && v.shadowDue === undefined))); })()"


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


def raw():
    """Raw values in style.css, line by line. A @media line must use the numbers of the tokens."""
    text = re.sub(r"/\*.*?\*/", lambda m: "\n" * m[0].count("\n"), (ROOT/"style.css").read_text(), flags=re.S); bad = []
    # 1 to 4 px lines and rings, and the size of a drawing
    icon = {"width: 20px", "height: 20px", "width: 84px", "width: 120px", "width: 240px"}
    for n, line in enumerate(text.split("\n"), 1):
        t = line.strip().rstrip(";")
        if t.startswith("@media") or t in icon: continue
        if re.search(r"#[0-9a-f]{3,8}\b(?![^{]*\{)", t) and ":" in t and not t.endswith(("{", ",")): bad.append((n, t))
        elif re.search(r"\b\d*\.?\d+m?s\b", t) and "0s" not in t: bad.append((n, t))
        elif any(float(x) > 4 for x in re.findall(r"(\d*\.?\d+)px", t)): bad.append((n, t))
        elif re.search(r"font-size:\s*[\d.]", t): bad.append((n, t))
    return bad


args = sys.argv[1:]; shots = pathlib.Path(args[args.index("--shots")+1]) if "--shots" in args else None
looks = [a for a in args if not a.startswith("--") and a != str(shots)] or ["chalk"]
fails = [f"style.css:{n} raw value: {t}" for n, t in raw()]
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=PAGE)); threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROME, args=ARGS)
    for look in looks:
        for w, h in SIZES:
            phone = min(w, h) < 480; page = browser.new_context(viewport=dict(width=w, height=h), device_scale_factor=2 if phone else 1, has_touch=w < 1000).new_page(); at = f"{look} {w}x{h}"
            page.on("console", lambda m: fails.append(f"{at} console {m.type}: {m.text[:200]}") if m.type in ("error", "warning") else None)
            page.on("pageerror", lambda e: fails.append(f"{at} error: {e}"))
            page.on("request", lambda r: fails.append(f"{at} outside request: {r.url}") if not r.url.startswith((base, "data:", "blob:")) else None)
            page.goto(f"{base}?look={look}"); page.wait_for_selector("body.lit", timeout=90000)
            for view, to in VIEWS:
                page.evaluate("h => workingModel.go(h)", to); page.wait_for_timeout(400); page.wait_for_function(REST, timeout=90000)
                # the names come up one drawing apart
                page.evaluate("document.body.classList.remove('kb')"); page.wait_for_timeout(1500); got = page.evaluate(PROBE)
                bad = list(got["out"]); names = {"card": 4, "scene": 0}.get(view, 7)
                # on the world every city keeps its name, because the names are the only way in
                if phone and view != "world" and got["plates"] > names: bad.append(f"{got['plates']} names")
                if phone and got["controls"] > MOST + (view != "world"): bad.append(f"{got['controls']} controls")
                print("ok  " if not bad else "FAIL", at, view, f"controls {got['controls']}, names {got['plates']}, sheet {got['sheet']} px", *bad, flush=True); fails += [f"{at} {view} {b}" for b in bad]
                if shots: page.screenshot(path=str(shots/f"ui-{look}-{w}x{h}-{view}.png"))
            page.context.close()
    browser.close()
server.shutdown()
print("failures", len(fails), *fails, sep="\n"); sys.exit(bool(fails))
