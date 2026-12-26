import Link from '../components/ui/Link.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import { portfolio } from '../data/portfolio.js'

export default function CollectionPage() {
  return <div className="page frame">
    <header className="page-head">
      <PageTitle>Collection</PageTitle>
      <p className="lead">These are project notes, tools, and documentation I use while building.</p>
    </header>
    <ul className="entries">
      {portfolio.collection.map(({ name, description, source, destination, tags }) => <li key={name}>
        <h2><Link href={destination}>{name}</Link></h2>
        <p>{description}</p>
        <p className="entries__meta">{source}. {tags.join(', ')}.</p>
      </li>)}
    </ul>
  </div>
}
