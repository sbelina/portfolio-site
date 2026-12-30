export type ScrollPosition = { progress: number; speed: number }

/** Exact critically damped step for a fixed target, in seconds. No wheel
 * threshold or inertia on the page itself. Only the artwork follows behind. */
export function followScroll(state: ScrollPosition, target: number, dt: number) {
  const rate = 16, decay = Math.exp(-rate * dt)
  const gap = state.progress - target, impulse = state.speed + rate * gap
  state.progress = target + (gap + impulse * dt) * decay
  state.speed = (state.speed - rate * impulse * dt) * decay
  if (Math.abs(state.progress - target) < .0001 && Math.abs(state.speed) < .001) {
    state.progress = target
    state.speed = 0
  }
}
