import Entries from '../components/ui/Entries.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import { portfolio } from '../data/portfolio.js'

export default function CollectionPage() {
  return <div className="page">
    <header className="page-head">
      <PageTitle>Collection</PageTitle>
      <p className="lead">These are project notes, tools, and documentation I use while building.</p>
    </header>
    <Entries heading="h2" items={portfolio.collection.map(({ name, description, source, destination, tags }) => ({ title: name, href: destination, text: description, note: source, tags }))} />
  </div>
}
