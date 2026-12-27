// The readout for a test on a phone: ?debug or ?stats=1. Eight short lines that can be read out loud.
import { $ } from './dom.js';

const MB = 1048576,
  GAPS = 5000; // how far back the worst gap looks, in milliseconds
const sec = ms => `${(ms / 1000).toFixed(1)} s`;

export class Stats {
  constructor(app, view) {
    Object.assign(this, { app, view, frames: 0, drawn: view.drawn || 0, at: performance.now(), gaps: [], changes: 0, step: view.ladder.i });
    const gl = view.r.getContext(),
      names = gl.getExtension('WEBGL_debug_renderer_info'),
      [, safari] = navigator.userAgent.match(/Version\/([\d.]+).*Safari/) ?? [];
    // a browser on a computer writes a long line. The name of the chip is its second part
    this.gpu = gl
      .getParameter(names ? names.UNMASKED_RENDERER_WEBGL : gl.RENDERER)
      .replace(/^ANGLE \([^,]*, (.*?)( \(|, ).*$/, '$1');
    this.browser = safari ? `safari ${safari}` : (navigator.userAgent.match(/(Firefox|Chrome)\/\d+/)?.[0].toLowerCase().replace('/', ' ') ?? 'browser');
    $('#stats').hidden = false;
    let last = this.at;
    const count = t => {
      this.frames++;
      this.gaps.push([t, t - last]);
      last = t;
      if (!this.lost) requestAnimationFrame(count);
    };
    requestAnimationFrame(count);
    view.addEventListener('quality', ({ detail: i }) => {
      if (i !== this.step) this.changes++;
      this.step = i;
    });
    // a lost context would look the same as a page that has stopped
    view.addEventListener('lost', () => {
      this.lost = true;
      clearInterval(this.timer);
      $('#stats').textContent += `\ncontext lost at ${sec(performance.now())}`;
    });
    this.timer = setInterval(() => view.level && this.#show(this.#read()), 1000);
  }
  #read() {
    const { view: v, app } = this,
      { info } = v.r,
      { style } = v.painter,
      t = performance.now(),
      s = (t - this.at) / 1000,
      dots = v.r.domElement.width * v.r.domElement.height,
      map = v.key.shadow.mapSize.x;
    this.gaps = this.gaps.filter(([at]) => t - at < GAPS);
    // a picture that also draws the shadows costs more, so the last one without them is shown
    if (!v.shadowDrawn || !this.cost) this.cost = [info.render.calls, info.render.triangles];
    const r = {
      level: v.level.id,
      drawn: Math.round((v.drawn - this.drawn) / s),
      screen: Math.round(this.frames / s),
      worst: Math.round(Math.max(0, ...this.gaps.map(([, gap]) => gap))),
      calls: this.cost[0],
      triangles: this.cost[1],
      ratio: v.r.getPixelRatio(),
      step: v.ladder.i,
      changes: this.changes,
      first: Math.round(app.firstModel),
      ready: Math.round(app.tapReady),
      js: +v.cpu.toFixed(1),
      style: style.constructor.id,
      reads: style.reads,
      shadowDrawn: v.shadowDrawn,
      targets: +((dots * 36 + map * map * 4) / MB).toFixed(1),
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      programs: info.programs.length,
    };
    Object.assign(this, { drawn: v.drawn, at: t, frames: 0 });
    return (app.read = r);
  }
  #show(r) {
    $('#stats').textContent = `map ${sec(r.first)}
ready ${r.ready ? sec(r.ready) : 'not yet'}
fps ${r.drawn}${r.drawn ? '' : ' (resting)'}, worst gap ${r.worst} ms
gpu ${this.gpu}
${this.browser}, screen ${innerWidth}x${innerHeight} at ${+devicePixelRatio.toFixed(2)}
step ${r.step}, ${r.ratio} dots, changes ${r.changes}
triangles ${r.triangles.toLocaleString('en')}
draws ${r.calls}`;
  }
}
