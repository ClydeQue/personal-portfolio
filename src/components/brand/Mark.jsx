import { markBox, markPieces } from './mark.js'

export default function Mark({ className = '' }) {
  return <svg className={`mark ${className}`.trim()} viewBox={`${markBox.x} ${markBox.y} ${markBox.width} ${markBox.height}`} aria-hidden="true">
    {markPieces.map(({ id, color, path }) => <path key={id} className={`mark__${id}`} fill={color} d={path} />)}
  </svg>
}
