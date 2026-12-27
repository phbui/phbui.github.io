// Travel takes the camera from the world into a city and back in one move. It pushes in to the figure of the city, the table comes up under it, the figure goes to its corner, and the blocks rise. One full city is in memory at a time, and the city left behind is disposed of.
import { ease } from '../core/math.js';
import { Missing, atlas } from '../model/atlas.js';
import { CityLevel } from '../model/city-level.js';
import { Ground } from '../model/ground.js';
import { WorldLevel } from '../model/world-level.js';
import { boxOf } from '../model/level.js';
import { TIME } from '../data/tokens.js';

const NOTE = 'wm-opening',
  QUICK = TIME.quick / 1000, // the figure rises
  DIVE = (TIME.enter / 1000) * 0.4, // the push to the figure
  LAND = TIME.enter / 1000 - DIVE, // and from there to the opening view
  SINK = (TIME.leave / 1000) * 0.35,
  OUT = TIME.leave / 1000 - SINK,
  SLOW = 4000, // after so many milliseconds the page says that it waits for the connection
  FAR = 1.8, // the table is so many times as far away when it comes into the picture
  GROW = 0.5; // how much the map still grows while it fades
// the two halves of one move: it gets faster until the table comes, and slower from there
const rush = u => u * u,
  brake = u => 1 - (1 - u) ** 3;
// the session's memory may be shut, and the page works without it
const session = act => {
  try {
    return act(sessionStorage);
  } catch {
    return null;
  }
};
// a phone that runs out of memory reloads the page without a word. The note names the city that was opening, so it is not opened again. A page out of view has no note, because a phone drops such a page also when all is well
export const wasOpening = () =>
  session(s => {
    const id = s.getItem(NOTE);
    s.removeItem(NOTE);
    return id;
  });
addEventListener('pagehide', () => session(s => s.removeItem(NOTE)));
// what did not come is null. A fault in the page still gets its line in the console
const none = e => {
  if (!(e instanceof Missing)) console.error(e);
  return null;
};

export class Travel {
  constructor(view) {
    // opening: the city whose files are here, from then until the trip there ends
    Object.assign(this, { view, trip: 0, busy: false, opening: null });
    document.addEventListener('visibilitychange', () => this.#note());
  }
  #note(id = this.opening) {
    this.opening = id;
    session(s => (id && !document.hidden ? s.setItem(NOTE, id) : s.removeItem(NOTE)));
  }
  // the model is gone. The trip that runs is over, and nothing is kept
  close() {
    this.trip++;
    this.leave?.();
    this.goal = this.world = this.map = null;
    this.#note(null);
  }
  // the level we are at. The bare ground of a city does not count yet
  get here() {
    const { level } = this.view;
    return level && !level.bare ? level.id : null;
  }
  // asks for a city's files before the camera needs them
  fetch(id) {
    atlas
      .city(id)
      ?.pack()
      .catch(() => {});
  }
  // where a camera stands to show a whole city, loaded or not
  #pose({ w, h }) {
    return this.view.fit(0, boxOf(w, h));
  }
  // the whole city, or null when the visitor has left before it was made
  async #open(city, mine) {
    const { view: v } = this,
      waves = !v.reduced,
      files = await city.pack();
    if (!mine()) return null;
    this.#note(city.id);
    const level = await CityLevel.load(city, files, v.portrait, v.painter);
    if (!mine()) {
      level.dispose(v.painter);
      return null;
    }
    const breath = () => new Promise(r => setTimeout(r)); // showing it is long enough for a task of its own, and so is its wave
    if (waves) {
      await breath();
      level.plan(this.#spot(level, v.fit(level.baseH, level.opening ?? level.box)));
    }
    await v.prepare(level.root);
    await breath();
    return level;
  }

  // ---- the first level, with no flight
  async begin(id) {
    const { view: v } = this,
      city = atlas.city(id);
    this.goal = id;
    if (!city) return this.#beginWorld();
    const { trip } = this,
      opened = this.#open(city, () => trip === this.trip);
    opened.catch(() => {}); // whoever waits for it hears of it
    // with reduced motion the whole city is the first picture, and without it the bare ground. When it does not come, the page says so on the map
    const first = await (v.reduced ? opened : Ground.bare(city)).catch(none);
    if (!first) {
      this.#drop(opened);
      await this.#beginWorld();
      return v.say('missing', city.id);
    }
    if (!v.reduced) await v.prepare(first.root);
    await v.painter.ready;
    v.show(first, v.reduced ? null : this.#pose(city));
    v.badge.seat(city);
    setTimeout(() => atlas.outline().catch(() => {}), 1500); // the way out needs the map
    if (v.reduced) return this.#note(null);
    this.#run(async mine => {
      this.#depart();
      if (!(await this.#build(city, opened, mine)) && mine()) await this.#up(mine);
    }).catch(e => console.error(e));
  }
  async #beginWorld() {
    const { view: v } = this;
    await this.#map();
    await v.prepare(this.world.root);
    await v.painter.ready;
    v.show(this.world);
    setTimeout(() => {
      this.fetch(atlas.cities[0].id);
      v.warm();
    }, 1500);
  }

  // the map is made once and stays. One that did not come can be asked for again
  #map() {
    return (this.map ??= WorldLevel.load().then(
      w => (this.world = w),
      e => {
        this.map = null;
        throw e;
      },
    ));
  }

  // ---- go. Resolves true when the camera is there, and false when a newer trip took over or a file did not come. work: the id of a work or a place there that was asked for
  async to(id, work = null) {
    // on the way there already
    if (id === (this.busy ? this.goal : this.here)) {
      this.goal = id;
      this.work = work;
      // an older trip may have to end first, and then the one to here begins
      do await this.running;
      while (this.busy && this.goal === id);
      return this.goal === id && this.here === id;
    }
    const trip = ++this.trip,
      v = this.view;
    Object.assign(this, { goal: id, work });
    if (this.busy) {
      v.hurry();
      this.leave();
      await this.running;
      if (trip !== this.trip) return false;
      if (id === this.here) return true;
    }
    await this.#run(async mine => {
      if (this.here !== 'world' && !(await this.#up(mine))) return;
      if (mine() && id !== 'world') await this.#down(atlas.city(id), mine);
    });
    return trip === this.trip && this.here === id;
  }
  // one trip. leave() tells it that the visitor wants something else, so it waits for no file any more
  async #run(act) {
    const v = this.view,
      trip = this.trip,
      left = new Promise(r => (this.leave = r));
    let done;
    this.left = left;
    this.running = new Promise(r => (done = r));
    this.busy = true;
    try {
      await act(() => trip === this.trip);
    } finally {
      this.busy = false;
      this.#note(null);
      this.#hold(false);
      v.arrive();
      done();
    }
  }
  // the camera leaves
  #depart() {
    this.#hold(true);
    this.view.depart();
  }
  // while the camera flies between the levels, the map under it keeps the scale it has
  #hold(on) {
    if (this.world) this.world.held = on;
  }
  // a level, or the bare ground of one, when it is ready. null when it could not be made or the visitor has left
  async #wait(id, opened, mine) {
    const v = this.view,
      slow = setTimeout(() => mine() && this.opening !== id && v.say('slow', id), SLOW); // with its files here a city waits for this machine and not for the line
    let level = null;
    try {
      level = await Promise.race([opened, this.left]);
    } catch (e) {
      none(e);
      v.say('missing', id);
    } finally {
      clearTimeout(slow);
    }
    return level && mine() ? level : null;
  }
  // it comes too late to be shown
  #drop(opened) {
    opened
      .then(
        l => l?.dispose(this.view.painter),
        () => {},
      )
      .then(() => this.busy || this.#note(null)); // a trip that runs has a note of its own
  }
  async #down(city, mine) {
    this.#depart();
    const v = this.view,
      figure = this.world.figure(city.id);
    // the table is built while the camera flies
    const opened = this.#open(city, mine);
    let ready = null;
    opened.then(
      l => (ready = l),
      () => {},
    );
    v.hover(null);
    if (v.reduced) {
      const level = await this.#wait(city.id, opened, mine);
      if (!level) return this.#drop(opened);
      await v.fade(true);
      v.show(level);
      v.badge.seat(city);
      v.fade(false);
      return;
    }
    v.tween('lift', QUICK, u => this.world.point(city.id, u));
    const bare = Ground.bare(city).then(async g => {
        await v.prepare(g.root);
        return g;
      }),
      p = this.#pose(city);
    bare.catch(() => {}); // #wait hears of it
    v.badge.hold(city);
    await v.dive(() => figure.pose(p, city), DIVE, rush);
    // the table comes with its water or not at all. Until then the map stays
    const quick = !!ready,
      ground = quick ? null : await this.#wait(city.id, bare, mine);
    if (!ground) this.#drop(bare);
    if (!mine() || !(quick || ground)) {
      ground?.dispose(v.painter);
      this.#drop(opened);
      this.world?.point(null, 1);
      // the camera is close to the map now, so it goes back to the view it came from
      v.haste = 1;
      if (mine() || this.goal === 'world') await v.dive(() => v.home, OUT, brake);
      return;
    }
    const at = v.badge.lift(figure),
      far = { ...p, w: p.w * FAR },
      level = ready;
    v.swap(
      () => {
        if (level) this.#raise(level, far);
        else v.show(ground, far);
        v.badge.settle(LAND);
      },
      GROW,
      at,
    );
    if (level) {
      ground?.dispose(v.painter);
      return this.#land();
    }
    // the ground is there, and the blocks follow when they can
    v.settle(LAND, brake);
    if (!(await this.#build(city, opened, mine)) && mine()) await this.#up(mine);
  }
  // the whole city takes the place of its bare ground, which looks the same, and comes up
  async #build(city, opened, mine) {
    const v = this.view,
      level = await this.#wait(city.id, opened, mine);
    if (!level) {
      this.#drop(opened);
      return false;
    }
    const { rig: g, level: ground } = v,
      moving = v.anims.has('land');
    v.swap(() => {
      this.#raise(level, { x: g.x, z: g.z, w: g.w, oy: g.oy, ty: g.ty, h: g.h, el: g.el() });
      ground.dispose(v.painter);
      v.badge.settle(LAND / 2);
    });
    await this.#land(moving ? brake : ease);
    return true;
  }
  // shows a city that lies flat, with its wave about to start: at the work that was asked for, or in the middle of the opening view
  #raise(level, pose) {
    const v = this.view;
    v.show(level, pose);
    level.wave(this.#spot(level, v.first ?? v.home));
  }
  #spot(level, { x, z, w }) {
    const { pos } = this.#asked(level) ?? { pos: { x, z } };
    return { x: pos.x, z: pos.z, reach: this.view.rig.reachOf(w) };
  }
  #asked(level = this.view.level) {
    return this.work ? level.pieceFor(this.work) : null;
  }
  // the camera comes down to the opening view. When a work was asked for, the flight to it follows at once
  async #land(curve = brake) {
    const v = this.view;
    if (this.#asked()) return v.turnTo(v.baseH, false, LAND);
    await v.settle(LAND, curve);
  }
  // false when the map did not come. The camera leaves only when it is there, so until then the visitor is still in the city
  async #up(mine) {
    const v = this.view,
      { level } = v,
      { city } = level,
      world = this.world ?? (await this.#wait('world', this.#map(), mine));
    if (!world) return false;
    this.#depart();
    world.arrange(v.portrait, v.painter);
    v.select(null);
    v.hover(null);
    const figure = world.figure(city.id),
      p = this.#pose(city),
      show = () => {
        v.show(world);
        level.dispose(v.painter);
      };
    if (v.reduced) {
      await v.fade(true);
      show();
      v.badge.drop();
      v.fade(false);
      return true;
    }
    level.shadow(false);
    await v.dive(() => p, SINK, rush, u => level.fall(Math.max(0, u * 2 - 1)));
    v.swap(() => {
      show();
      v.pose(figure.pose(p, city));
      v.badge.home(figure, OUT);
    });
    await v.dive(() => v.home, OUT, brake);
    return true;
  }
}
