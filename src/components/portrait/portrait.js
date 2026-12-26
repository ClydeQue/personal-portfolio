import { portraitCounts, portraitData } from './portraitPoints.js'

const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value))

// Unpacks the dots written by scripts/portrait/stipple.py: ink first, then white, in photo pixels.
export function readPortrait() {
  const bytes = Uint8Array.from(atob(portraitData), (char) => char.charCodeAt(0))
  let cursor = 0
  const column = (count, scale) => {
    let value = 0
    return Float32Array.from({ length: count }, () => {
      let zigzag = 0
      let shift = 0
      let byte
      do {
        byte = bytes[cursor]
        cursor += 1
        zigzag |= (byte & 127) << shift
        shift += 7
      } while (byte & 128)
      value += (zigzag >>> 1) ^ -(zigzag & 1)
      return value / scale
    })
  }
  return portraitCounts.map((count) => ({ x: column(count, 2), y: column(count, 2), depth: column(count, .5), radius: column(count, 8) }))
}

// The face turns toward the pointer. Left alone it sways a little, and `idle` fades that sway out.
export function portraitPose({ time, pointer, idle }) {
  if (pointer.active) return { yaw: clamp(pointer.x * .46, .42), pitch: clamp(pointer.y * .27, .3) }
  return { yaw: Math.sin(time * .00072) * .075 * idle, pitch: Math.sin(time * .00049 + .8) * .045 * idle }
}

// Position along a Hilbert curve. The portrait is stored in this order, so sorting the mark the same
// way sends neighbouring dots to neighbouring places and they travel as streams instead of noise.
export function hilbert(x, y) {
  let index = 0
  for (let side = 512; side > 0; side >>= 1) {
    const right = (x & side) > 0 ? 1 : 0
    const down = (y & side) > 0 ? 1 : 0
    index += side * side * ((3 * right) ^ down)
    if (!down) {
      if (right) {
        x = 1023 - x
        y = 1023 - y
      }
      [x, y] = [y, x]
    }
  }
  return index
}
