// Clyde's outline, traced from the edge of public/images/profme.png in photo pixels.
// It holds no face on purpose: he asked for sparkles in the shape of his profile and nothing more.
const outline = (path) => [...path.matchAll(/(\d+) (\d+)/g)].map(([, x, y]) => [Number(x), Number(y)])
const head = outline('M261 329L258 323L254 315L250 306L247 298L243 289L240 280L239 271L240 262L243 253L249 246L252 238L251 230L248 221L245 212L243 203L241 194L239 184L238 175L237 166L236 156L235 147L235 137L237 128L241 120L246 112L251 104L256 96L262 89L268 81L275 74L283 68L290 61L298 55L306 50L315 45L324 41L333 37L342 34L352 31L361 28L371 26L381 26L391 26L401 27L411 28L421 29L431 30L440 31L450 34L460 36L469 39L478 43L487 47L496 52L504 57L513 61L521 66L529 72L536 79L542 86L547 94L551 102L554 111L556 120L557 130L558 139L558 149L558 158L557 168L556 177L554 187L550 195L547 204L544 211L542 218L540 226L542 233L548 238L556 243L561 250L565 259L566 268L565 277L563 286L559 294L556 303L552 311L548 320L542 327L535 333L528 340L521 347L514 354L508 362L502 370L496 378L489 385L481 392L474 398L466 404L457 409L448 413L439 417L430 420L420 421L410 423L400 422L390 421L380 420L371 417L362 413L353 409L344 404L336 398L328 392L320 386L314 379L307 371L301 364L293 357L286 350L278 344L271 338L265 333Z')
const body = outline('M5 869L6 862L8 853L9 844L10 834L12 825L13 816L14 806L16 797L17 788L19 778L20 769L22 760L24 751L26 742L28 732L30 723L33 714L35 705L37 696L40 688L42 679L45 670L47 661L50 652L53 643L56 635L59 626L63 618L67 609L71 601L76 593L81 585L87 578L92 570L98 563L105 556L113 551L121 546L130 542L139 537L147 532L156 527L164 522L173 518L182 513L191 509L200 505L209 501L218 496L226 491L235 486L243 482L252 478L261 473L268 467L275 460L280 452L284 444L288 435L293 428L300 421L306 414L310 406L310 397L310 387L308 378L304 370L300 364L501 365L498 371L496 379L495 389L494 399L496 408L501 415L508 421L515 427L521 434L525 442L531 450L538 457L545 463L554 468L563 472L572 476L581 480L590 484L599 488L608 492L617 496L626 499L636 503L645 507L654 510L663 515L672 519L681 524L690 528L699 531L708 536L715 542L720 550L725 558L730 566L735 574L740 582L744 590L748 598L751 607L755 615L758 624L761 633L763 642L766 651L769 659L771 668L774 677L776 686L778 695L780 705L782 714L784 723L786 732L788 741L790 751L791 760L793 769L795 778L797 788L798 797L799 807L800 816L802 825L803 835L805 844L806 853L808 863L809 869Z')
export const figureSize = [810, 872]

function inside(shape, [x, y]) {
  let odd = false
  for (let index = 0, last = shape.length - 1; index < shape.length; last = index, index += 1) {
    const [ax, ay] = shape[index]
    const [bx, by] = shape[last]
    if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) odd = !odd
  }
  return odd
}

function nearEdge(shape) {
  const index = Math.floor(Math.random() * (shape.length - 1))
  const [ax, ay] = shape[index]
  const [bx, by] = shape[index + 1]
  const along = Math.random()
  const inward = -Math.log(Math.random()) * 20 / Math.hypot(bx - ax, by - ay)
  return [ax + (bx - ax) * along - (by - ay) * inward, ay + (by - ay) * along + (bx - ax) * inward]
}

// Half of the sparkles gather along the edge, so the shape reads by itself. The rest fill it evenly.
// They thin out where the photo ends, so no straight cut shows when the figure moves off the floor.
export function createFigure(count) {
  const sparkles = []
  while (sparkles.length < count) {
    const edge = Math.random() < .5 && (Math.random() < .5 ? head : body)
    const at = edge ? nearEdge(edge) : figureSize.map((side) => Math.random() * side)
    const home = [head, body].find((shape) => inside(shape, at))
    const kept = Math.random() * 60 < figureSize[1] - at[1]
    if (home && (!edge || home === edge) && kept) sparkles.push({ at, order: hilbert(...at.map(Math.round)) })
  }
  return sparkles.sort((a, b) => a.order - b.order).map(({ at }) => at)
}

// Position along a Hilbert curve. Both the figure and the mark are sorted by it, so neighbouring
// sparkles go to neighbouring places and travel as streams instead of noise.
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
