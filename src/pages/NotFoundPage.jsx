import Button from '../components/ui/Button.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'

export default function NotFoundPage({ path }) {
  return <div className="page frame">
    <header className="page-head">
      <PageTitle>I couldn’t find that page</PageTitle>
      <p className="lead">There is nothing at <strong>{path}</strong>. You can head back to my projects to see the work I’ve shared.</p>
      <div className="actions">
        <Button href="/projects">View projects</Button>
        <Button href="/" tone="plain">Go home</Button>
      </div>
    </header>
  </div>
}
