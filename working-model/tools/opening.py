"""Draws the loading animation of index.html: the town, and the two moves in held drawings. It writes them between their marks in index.html.
Run after a change here: python3 <mockup>/tools/opening.py
Every drawing is held for a twelfth of a second, like the rest of the page. That is a fifth of the pictures of a smooth move, so the 3D gets the graphics chip.
It is written as pairs of equal stops and not with steps(), because Safari may leave steps() to the main thread."""
import math, pathlib, re

PAGE = pathlib.Path(__file__).resolve().parent.parent/"index.html"
LOOP = 48  # drawings in one turn, which is four seconds
FLAT = "opacity: 0; transform: scaleY(.03)"
UP = {0: FLAT, 1: "opacity: 1; transform: scaleY(.5)", 2: "transform: translateY(-3px)", 3: "transform: translateY(-4px) scaleY(1.12)", 4: "transform: scaleY(1.04)", 5: "transform: none", 40: "transform: scaleY(.6)", 41: "opacity: 1; transform: scaleY(.2)", 42: FLAT}


def held(name, drawings):
    """One @keyframes, in which every drawing stands still until the next one."""
    at = lambda k: f"{k / LOOP * 100:.2f}".rstrip("0").rstrip(".") + "%"
    starts = [*drawings, LOOP]
    return f"@keyframes {name} {{ " + " ".join(f"{at(a)}, {at(b - (b < LOOP) * .005)} {{ {css}; }}" for (a, css), b in zip(drawings.items(), starts[1:])) + " }"


def flight(k):
    a = k / LOOP * math.tau
    return f"transform: translate({-66 * math.cos(a):.0f}px, {5 - 8 * math.sin(a):.0f}px) rotate({7 * math.cos(a):.0f}deg)"


W = 'wall'; out = []  # every part, with the place of its foot, so a nearer one covers a farther one
# x, y: the front left foot on a field of 180 by 176. n: the turn in which a part comes up

def f(v): return f'{v:.1f}'.rstrip('0').rstrip('.')
def box(x,y,w,h,d,c,roof='roof'):
    a,b=d*.6,d*.45  # the depth runs right and up
    return (f'<path class="{c}" d="M{f(x)} {f(y)}v{f(-h)}h{f(w)}v{f(h)}z"/><path class="{c}" d="M{f(x+w)} {f(y)}v{f(-h)}l{f(a)} {f(-b)}v{f(h)}z"/><path class="shade" d="M{f(x+w)} {f(y)}v{f(-h)}l{f(a)} {f(-b)}v{f(h)}z"/>'
            f'<path class="{roof}" d="M{f(x)} {f(y-h)}l{f(a)} {f(-b)}h{f(w)}l{f(-a)} {f(b)}z"/>')
def win(x,y,w,rows,step,dash='3 3',t=4): return ''.join(f'<path class="win" stroke-width="{t}" stroke-dasharray="{dash}" d="M{f(x)} {f(y-i*step)}h{f(w)}"/>' for i in range(rows))
def put(n,x,y,w,h,art): out.append((y,n,f'<i style="--n:{n};left:{x}px;top:{y-h}px;width:{w}px;height:{h}px"><svg viewBox="0 0 {w} {h}">{art}</svg></i>'))
# a needle with a round room at the top
put(2,24,130,34,86,'<path class="wall" d="M9 86L15 28h4L25 86h-4L17 44 13 86z"/><path class="shade" d="M17 28h2L25 86h-4L17 44z"/><path class="gold" d="M3 24h28l-6 7H9z"/><path class="roof" d="M1 23q16-12 32 0-16 6-32 0z"/><path class="pole" d="M17 16V1"/>')
# a stepped tower
put(0,62,128,42,106,box(0,106,32,46,16,W)+box(4,57,23,30,12,W)+box(8,25,14,12,8,W)+win(2.5,99,27,5,8)+win(8,50,17,3,8)+'<path class="pole" d="M17 11V0"/>')
# a glass slab
put(1,112,130,38,70,box(0,70,26,62,17,'glass')+win(4,63,20,7,8,'8 3',3))
# pyramids
put(4,150,142,24,28,'<path class="gold" d="M0 28L12 0l5 28z"/><path class="gold" d="M12 0l12 24-7 4z"/><path class="shade" d="M12 0l12 24-7 4z"/>')
# a house with a gable
def house(n,x,y,wall,roof): put(n,x,y,32,36,f'<path class="{wall}" d="M0 36V16L10 4l10 12v20z"/><path class="{wall}" d="M20 36V16l10-6v20z"/><path class="shade" d="M20 36V16l10-6v20z"/><path class="{roof}" d="M9 3L20 0l12 11-12.5 6z"/><path class="win" stroke-width="7" stroke-dasharray="4 4" d="M4 21h12"/><path class="win" stroke-width="5" d="M10 36v-7"/>')
house(3,20,148,'brick','roof');house(6,120,154,'wall','brick')
# a hall with a gold dome
put(5,58,158,56,48,box(0,48,46,22,16,'brick')+box(12,28,20,6,10,W)+'<path class="gold" d="M12 21a11 12 0 0 1 24 0z"/><path class="pole" d="M24 9V2"/><path class="wall" d="M12 48V30l11-6 11 6v18z"/><path class="win" stroke-width="13" stroke-dasharray="3 3" d="M16 40h15"/>')
def tree(n,x,y,r=6): put(n,x,y,r*2,r*2+5,f'<path class="pole" d="M{r} {r*2+5}v-7"/><circle class="leaf" cx="{r}" cy="{r}" r="{r}"/>')
tree(7,48,157);tree(7,112,163,5);tree(7,152,154,5)
out.sort()
foot='<svg class="base" viewBox="0 0 180 176"><path class="base" d="M2 140a88 30 0 0 1 176 0v7a88 29 0 0 1-176 0z"/><path class="shade" d="M2 140a88 29 0 0 0 176 0v7a88 29 0 0 1-176 0z"/><ellipse class="ground" cx="90" cy="139" rx="82" ry="26"/></svg>'
drone='<i class="fly"><svg viewBox="0 0 36 18"><path class="arm" d="M8 6l10 5 10-5"/><path class="hull" d="M12 8h12l-2 7h-8z"/><ellipse class="disc" cx="8" cy="5" rx="7" ry="2.5"/><ellipse class="disc" cx="28" cy="5" rx="7" ry="2.5"/><circle class="gold" cx="18" cy="12" r="1.8"/></svg></i>'
town='    <div class="town" aria-hidden="true">'+foot+'\n      '+'\n      '.join(o[2] for o in out)+'\n      '+drone+'\n    </div>'


def between(text, a, b, new):
    assert text.count(a) == text.count(b) == 1, a
    return text[:text.index(a) + len(a)] + "\n" + new + "\n" + text[text.index(b):]


page = PAGE.read_text()
page = between(page, "/* drawn by tools/opening.py */", "/* until here */", held("up", UP) + "\n" + held("fly", {k: flight(k) for k in range(LOOP)}))
page = between(page, "<!-- drawn by tools/opening.py -->", "<!-- until here -->", town)
PAGE.write_text(page); print("index.html written")
