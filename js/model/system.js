// Anything that moves on a level. A subclass says what one step does, and may say when it steps.
export class System {
  t = 0;
  step() {}
  // state.live: time runs. state.wide: seen from far away. state.still: the citizens hold their pose. state.held: the camera follows the train
  // state.drawing: a new held drawing is due, and state.n is its number. state.clock: the same count with every part of a drawing. state.scene: a scene is playing
  update(dt, { live }) {
    if (live) this.step(dt);
  }
}
