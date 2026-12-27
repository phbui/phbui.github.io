// The atlas: every work, place and city as an object that knows its neighbours. It needs no 3D, so the list and the cards work without a model.
import { CITIES } from '../data/cities.js';
import { WORKS } from '../data/works.js';
import { FILES, SHELF } from '../data/site.js';

export const things = n => `${n} thing${n === 1 ? '' : 's'}`;

const LIMIT = 45000; // a file that has not come after so many milliseconds is given up, and can be asked for again
// a file did not come, or came broken. Every other error is a fault in the page
export class Missing extends Error {}
// priority: high for what the next picture waits for
async function get(file, as, priority = 'auto') {
  const stop = new AbortController(),
    timer = setTimeout(() => stop.abort(), LIMIT);
  try {
    const r = await fetch(`${FILES}/${file}`, { priority, signal: stop.signal });
    if (!r.ok) throw new Error(r.status);
    return await r[as]();
  } catch (cause) {
    throw new Missing(file, { cause });
  } finally {
    clearTimeout(timer);
  }
}
// keeps a promise until it fails, so a file is fetched once and a failed one can be asked for again
const once = (owner, key, make) =>
  (owner[key] ??= make().catch(e => {
    owner[key] = null;
    throw e;
  }));

// One thing Phi made or did.
export class Work {
  constructor(record) {
    Object.assign(this, record);
    this.towns = [];
  }
  get home() {
    return this.towns[0];
  }
  get path() {
    return this.home.pathOf(this);
  }
  get name() {
    return this.plate || this.label;
  }
  // the clear spot for its own stage beside a place, or undefined
  standAt(place) {
    return this.at.find(a => a.city === place.town.id && a.place === place.id)?.stand;
  }
}

// One spot in a town, with the works that stand there.
export class Place {
  constructor(town, record) {
    Object.assign(this, record);
    this.town = town;
    this.works = [];
  }
  get pinned() {
    return this.precision === 'building' || this.precision === 'campus';
  }
  get path() {
    return this.town.pathOf(this);
  }
  get count() {
    return this.works.length > 1 ? things(this.works.length) : '';
  }
}

// Anything that holds places: a city, or the shelf under the map.
export class Town {
  constructor(record) {
    Object.assign(this, record);
    this.places = record.places.map(p => new Place(this, p));
  }
  get works() {
    return [...new Set(this.places.flatMap(p => p.works))];
  }
  get count() {
    return things(this.works.length);
  }
  get mapped() {
    return false;
  }
  place(id) {
    return this.places.find(p => p.id === id);
  }
  placeOf(work) {
    return this.places.find(p => p.works.includes(work));
  }
  pathOf(thing) {
    return `${this.id}/${thing.id}`;
  }
}

// A city: one folder of data/. Its files load on demand.
export class City extends Town {
  constructor(record) {
    super({ groups: [], bridges: [], shapes: [], ...record });
  }
  get mapped() {
    return true;
  }
  get next() {
    return `next in ${this.plate}`;
  }
  #file(name, as, priority) {
    return get(`${this.id}/${name}`, as, priority);
  }
  // every block of the table. In a metro these are merged masses, and tiles says how many triangles each of its squares has in each grade: houses, rows and strips
  pack() {
    return once(this, 'packFiles', () =>
      Promise.all([this.water(), this.#file('blocks.bin', 'arrayBuffer'), this.tiled && this.#file('tiles.json', 'json')]).then(
        ([water, buffer, tiles]) => ({ buffer, water, tiles }),
      ),
    );
  }
  // the water comes first, because the ground is shown before the blocks
  water() {
    return once(this, 'waterFile', () => this.#file('water.json', 'json', 'high').then(({ water }) => water));
  }
  // one square km of a metro, by its name: how many tiles east and north of the corner. grade: houses, rows or strips. The browser keeps the file, and this page does not
  tile(id, grade) {
    return this.#file(`${grade}/${id}.bin`, 'arrayBuffer');
  }
}

export class Atlas {
  constructor(works, cities, shelf) {
    this.cities = cities.map(c => new City(c));
    this.shelf = new Town(shelf);
    this.towns = [...this.cities, this.shelf];
    this.works = works.map(w => new Work(w));
    for (const w of this.works)
      for (const { city, place } of w.at) {
        const t = this.town(city);
        t.place(place).works.push(w);
        if (!w.towns.includes(t)) w.towns.push(t);
      }
    this.tour = this.works.filter(w => w.tour).sort((a, b) => a.tour - b.tour);
  }
  work(id) {
    return this.works.find(w => w.id === id);
  }
  town(id) {
    return this.towns.find(t => t.id === id);
  }
  city(id) {
    return this.cities.find(c => c.id === id);
  }
  // whose data the cities are built from
  credits() {
    return once(this, 'creditsFile', () => get('credits.json', 'json'));
  }
  outline() {
    return once(this, 'worldFile', () => get('world.json', 'json').then(w => w.land));
  }
}
export const atlas = new Atlas(WORKS, CITIES, SHELF);
