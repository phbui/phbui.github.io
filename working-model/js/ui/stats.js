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
      this.#trace(t, t - last);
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
  // one line for every place and every way there, sent to the preview server, see tools/serve.py. Another server refuses it, and nothing happens
  #trace(t, gap) {
    const { view: v } = this,
      way = v.travelling || v.anims.has('fly') ? 'to' : v.busy ? 'moving' : 'at',
      key = `${way} ${location.hash || '#/'}`;
    if (this.leg?.key !== key) {
      this.#send();
      this.leg = { key, from: Math.round(t), drawn: v.drawn, gaps: [], late: [] };
      return;
    }
    const { leg } = this;
    leg.gaps.push(gap);
    // what a late picture had to do: how long the script took, and whether the shadows were drawn
    if (gap > 40 && leg.late.length < 40) leg.late.push([Math.round(t - leg.from), Math.round(gap), +v.cpu.toFixed(1), +!!v.shadowDrawn]);
    if (leg.gaps.length >= 600) this.leg = this.#send();
  }
  #send() {
    const { leg, view: v } = this;
    if (!leg?.gaps.length) return;
    const g = leg.gaps.sort((a, b) => a - b),
      s = g.reduce((a, b) => a + b, 0) / 1000,
      at = q => Math.round(g[Math.floor((g.length - 1) * q)]);
    const line = {
      key: leg.key,
      sec: +s.toFixed(1),
      screen: Math.round(g.length / s),
      fps: Math.round((v.drawn - leg.drawn) / s),
      gap: [at(0.5), at(0.95), at(1)],
      late: leg.late,
      js: +v.cpu.toFixed(1),
      step: v.ladder.i,
      dots: v.r.getPixelRatio(),
      tris: v.r.info.render.triangles,
      gpu: this.gpu,
      browser: this.browser,
      calm: v.reduced,
      size: [innerWidth, innerHeight],
    };
    fetch('trace', { method: 'POST', body: JSON.stringify(line), keepalive: true }).catch(() => {});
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
      running: !!v.running,
      calm: v.reduced,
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
fps ${r.drawn}${r.calm ? ' (motion is off)' : r.running ? '' : ' (resting)'} of ${r.screen}, worst gap ${r.worst} ms
gpu ${this.gpu}
${this.browser}, screen ${innerWidth}x${innerHeight} at ${+devicePixelRatio.toFixed(2)}
step ${r.step}, ${r.ratio} dots, changes ${r.changes}
triangles ${r.triangles.toLocaleString('en')}
draws ${r.calls}`;
  }
}
