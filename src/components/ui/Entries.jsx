import Link from './Link.jsx'

// Rows that open something: writing, resources, and the projects on the resume.
export default function Entries({ items, heading: Heading = 'h3' }) {
  return <ul className="entries">
    {items.map(({ title, href, text, note, tags, color }) => <li key={href} style={color && { '--dot': color }}>
      <Heading><Link href={href}>{title}</Link></Heading>
      {note && <p className="entries__note">{note}</p>}
      <p className="entries__text">{text}</p>
      {tags && <p className="entries__tags">{tags.join(', ')}</p>}
    </li>)}
  </ul>
}
