export const tileColors = ({ ground, ink }) => ({ '--tile': ground, '--tile-ink': ink })

// Column widths out of 12, in rows of two and three that never leave one tile alone at the end.
export function tileSpans(count) {
  const rows = []
  for (let left = count; left > 0;) {
    const wanted = rows.length % 2 ? 3 : 2
    const size = left >= wanted && left - wanted !== 1 ? wanted : Math.min(left, 5 - wanted)
    rows.push(size === 2 ? (rows.length % 4 ? [5, 7] : [7, 5]) : Array(size).fill(12 / size))
    left -= size
  }
  return rows.flat()
}
