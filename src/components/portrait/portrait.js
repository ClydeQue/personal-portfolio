// A random point on the skin of an ellipsoid, a little in or out so the edge stays soft.
function shell(centre, radius) {
  const around = Math.random() * 2 * Math.PI
  const up = Math.random() * 2 - 1
  const ring = Math.sqrt(1 - up * up)
  const skin = .94 + Math.random() * .12
  return [Math.cos(around) * ring, up, Math.sin(around) * ring].map((value, axis) => centre[axis] + value * radius[axis] * skin)
}

function torso() {
  const down = Math.random()
  const around = Math.random() * 2 * Math.PI
  const out = Math.sqrt(Math.random())
  return [Math.cos(around) * (1.52 - down ** .55 * .47) * out, .42 - down * 2.28, Math.sin(around) * (.6 - down * .08) * out]
}

function particle() {
  const part = Math.random()
  const along = Math.random()
  const side = Math.random() < .5 ? -1 : 1
  if (part < .3) return shell([0, 1.12, 0], [.55, .72, .48])
  if (part < .335) {
    const around = Math.random() * 2 * Math.PI
    const out = (.22 + (1 - along) ** 2 * .2) * (.88 + Math.random() * .24)
    return [Math.cos(around) * out, .05 + along * .38, Math.sin(around) * out] // The neck widens into the shoulders.
  }
  if (part < .76) return torso()
  if (part < .88) return shell([side * (.62 + along * .78), .18 - along * .3, 0], [.46, .36, .5])
  return shell([side * (1.2 + along * .25), -.2 - along * 1.45, -.02], [.28, .36, .33])
}

// A head and shoulders in loose particles, with real depth and no face. Clyde wants it this way.
export const createFigure = (count) => Array.from({ length: count }, particle)

// How big the figure is and where its middle goes, so its head is exactly where the head is in the photo.
// The photo is 1086 by 1449, with the hair at 165, the chin at 560 and the nose at 540 from the left.
// The figure's head runs from 1.84 to .4.
export function standIn({ x, y, width, height }) {
  const unit = width * 395 / 1086 / 1.44
  return { unit, x: x + width * 540 / 1086, y: y + height * 165 / 1449 + 1.84 * unit }
}
