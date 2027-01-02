// Long work in small parts, so no picture and no finger waits for it. The work is a generator that yields wherever it may stop. One work runs at a time.
import { now } from './math.js';

const MOST = 5; // milliseconds between two pauses
// a message comes back at once, where a timer would wait four milliseconds
const { port1, port2 } = new MessageChannel(),
  breath = () =>
    new Promise(r => {
      port1.onmessage = r;
      port2.postMessage(0);
    });

async function run(work) {
  for (let until = now() + MOST; ; ) {
    const { done, value } = work.next();
    if (done) return value;
    if (now() < until) continue;
    await breath();
    until = now() + MOST;
  }
}
let line = Promise.resolve();
// resolves to what the generator returns
export function inParts(work) {
  const mine = line.then(() => run(work));
  line = mine.catch(() => {});
  return mine;
}
// the same work without a pause
export function atOnce(work) {
  for (;;) {
    const { done, value } = work.next();
    if (done) return value;
  }
}
