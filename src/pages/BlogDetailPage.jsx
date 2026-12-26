import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import Link from '../components/ui/Link.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import { postBySlug } from '../data/selectors.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function BlogDetailPage({ slug, path }) {
  const post = postBySlug(slug)
  if (!post) return <NotFoundPage path={path} />

  return <article className="page frame blog-detail-page">
    <header className="page-head">
      <Link className="back" href="/blog"><Icon name="back" />Back to writing</Link>
      <PageTitle>{post.title}</PageTitle>
      <p className="lead">{post.dek}</p>
    </header>
    <div className="prose">
      {post.sections.map(({ heading, body }) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
      <Button href={post.context.path} tone="plain">{post.context.label}</Button>
    </div>
  </article>
}
