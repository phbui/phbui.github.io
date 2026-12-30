"""Writes what the browser needs before any script runs, from the look and js/data/tokens.js: theme.css, and the two loading pictures.
Run after the look or a token changes: uv run --with playwright --with pillow python <mockup>/tools/looks.py [--css | --check]
--css writes only theme.css. --check changes nothing and fails when theme.css is out of date."""
import base64, functools, glob, http.server, io, pathlib, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
CHROME = sorted(glob.glob(str(pathlib.Path.home()/".cache/ms-playwright/chromium-*/chrome-linux64/chrome")))[-1]
ARGS = ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
# the window, its sharpness, the stage that the column leaves of it, and how much more the picture shows on the left and on the right.
# least: how big the picture is in a low window, where the map shows ACROSS units in a pixel, see js/model/world-level.js
SCREENS = (("phone", 390, 932, 2, (390, 932), 45, 45, 1), ("desktop", 1440, 900, 1.2, (1051, 900), 700, 260, .977))
MOST = 1474  # stages wider than this show no more of the map, only bigger, see MOST in js/model/world-level.js
CSS = """async still => {
  const [{ ChalkNoon: S }, { PLATE, SIZE, TYPE, TITLE_LOW, TIME, EASE }] = await Promise.all([import('./js/view/styles/chalk.js'), import('./js/data/tokens.js')]);
  const rule = (where, rows) => where + ' {\\n' + rows.map(([k, v]) => `  ${k}: ${v};\\n`).join('') + '}\\n', px = (name, o) => Object.entries(o).map(([k, v]) => [`--${name}${k}`, v + 'px']);
  const { tap, tapLow, plate, dot, header, headerLow, bar, badge, sheet, side, sideLow, wideFrom, lowTo, stops, space, radius } = SIZE, type = (w, size, family) => `${w} ${size} var(--${family})`, safe = side => `env(safe-area-inset-${side}, 0px)`;
  const shared = [...Object.entries(PLATE).map(([k, v]) => [`--plate-${k}`, v]), ...px('', { tap, 'plate-h': plate, 'dot-h': dot, 'head-h': header, 'bar-h': bar, badge: badge[0], 'sheet-w': sheet }), ...px('s', Object.fromEntries(space.map((v, i) => [i + 1, v]))), ...px('r-', radius),
    ...['t', 'r', 'b', 'l'].map((k, i) => [`--safe-${k}`, safe(['top', 'right', 'bottom', 'left'][i])]), ['--edge-x', 'max(var(--s4), var(--safe-l), var(--safe-r))'],
    ['--stop-peek', `calc(${stops.peek}px + var(--safe-b))`], ['--stop-mid', `min(${stops.mid[0]}svh, ${stops.mid[1]}px)`], ['--stop-full', `calc(100svh - ${stops.top}px)`],
    ['--sans', "'Public Sans', system-ui, -apple-system, 'Segoe UI', sans-serif"], ['--serif', "Newsreader, Georgia, 'Times New Roman', serif"], ...Object.entries(TYPE).map(([k, v]) => [`--t-${k}`, type(...v)]), ['--measure', '34em'],
    ['--float', '0 1px 2px rgb(28 27 25/.18), 0 8px 24px rgb(28 27 25/.14)'], ...Object.entries(TIME).map(([k, v]) => [`--d-${k}`, +v.toFixed(3) + 'ms']), ...Object.entries(EASE).map(([k, v]) => [`--e-${k}`, `cubic-bezier(${v.join(', ')})`]), ['--held-3', 'steps(3, end)'], ['--column', '0px'], ['--still-up', '0px'], ['--still-most', still.most]];
  // --wide and --low tell the scripts which shape the page has
  const low = `(max-height: ${lowTo}px) and (orientation: landscape)`, shapes = `@media (min-width: ${wideFrom}px), ${low} {\\n` + rule(':root', [['--wide', 1], ['--side', `clamp(${side[0]}px, ${side[1]}vw, ${side[2]}px)`], ['--column', 'calc(var(--side) + var(--safe-l))'], ['--badge', badge[1] + 'px']]) + `}\\n@media ${low} {\\n` + rule(':root', [['--low', 1], ['--still-up', (tap + space[2] * 2) / 2 + 'px'], ['--side', sideLow + 'px'], ['--badge', badge[2] + 'px'], ['--tap', tapLow + 'px'], ['--head-h', headerLow + 'px'], ['--t-title', type(TYPE.title[0], TITLE_LOW, 'serif')]]) + '}\\n';
  const picture = n => [['--still', `url(img/still-${S.id}-${n}.jpg)`], ...Object.entries(still[n]).map(([k, v]) => [`--still-${k}`, v])];
  const look = rule(':root', [...Object.entries(S.page).filter(([k]) => k !== 'scheme').map(([k, v]) => [`--${k}`, v]), ...Object.entries(S.town).map(([k, v]) => [`--town-${k}`, v]), ['color-scheme', S.page.scheme], ...picture('desktop')]) + '\\n@media (max-width: 560px) {\\n' + rule(':root', picture('phone')) + '}\\n';
  return { id: S.id, css: '/* Written by tools/looks.py from js/data/tokens.js and the look. Do not edit by hand. */\\n' + [rule(':root', shared), shapes, look].join('\\n') };
}"""


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


def picture(browser, url, look, name, w, h, dpr, stage, left, right, least):
    page = browser.new_context(viewport=dict(width=w, height=h), device_scale_factor=dpr).new_page()
    page.goto(url); page.wait_for_selector("body.lit", timeout=60000); page.wait_for_timeout(1500)
    # full sharpness, the lamp off and nothing in front of the table
    page.evaluate("() => { const v = workingModel.view; v.pause(true); v.anims.clear(); v.ladder.mode = 'still'; v.ladder.go(1); v.painter.lamp(0); v.hover(null); v.dirty = true; }")
    page.add_style_tag(content="#side, #tools, #left, #flags, #ghost { display: none !important }"); page.wait_for_timeout(2500)
    size, data = page.evaluate("""([left, right]) => { const { r, rig, scene, canvas } = workingModel.view, { cam, pw, ph } = rig, set = cam.setViewOffset;
      cam.setViewOffset = (W, H, x, y, w, h) => set.call(cam, W, H, -left, y, W + left + right, h); r.setSize(pw + left + right, ph, false); rig.apply(); r.render(scene, cam); return [[pw, ph, +(rig.w / pw / 2).toFixed(3)], canvas.toDataURL('image/png')]; }""", [left, right])
    if tuple(size) != (*stage, least): sys.exit(f"the stage and its scale are {size} and not {(*stage, least)}")
    Image.open(io.BytesIO(base64.b64decode(data.split(",", 1)[1]))).convert("RGB").save(ROOT/f"img/still-{look}-{name}.jpg", quality=70); page.context.close()


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT))); threading.Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROME, args=ARGS); url = f"http://127.0.0.1:{server.server_port}/index.html"
    page = browser.new_page(); page.goto(f"{url}?nogl"); made = page.evaluate(CSS, {n: dict(w=s[0], h=s[1], left=l, right=r, least=f"{f}px") for n, _, _, _, s, l, r, f in SCREENS} | dict(most=MOST)); page.close(); file = ROOT/"theme.css"
    if "--check" in sys.argv: ok = file.exists() and file.read_text() == made["css"]; print("theme.css is", "current" if ok else "OUT OF DATE"); browser.close(); sys.exit(not ok)
    file.write_text(made["css"]); print("theme.css written")
    if "--css" not in sys.argv:
        for screen in SCREENS: picture(browser, url, made["id"], *screen)
        print("pictures taken")
    browser.close()
server.shutdown()
