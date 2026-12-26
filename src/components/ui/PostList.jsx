import { portfolio } from '../../data/portfolio.js'
import Link from './Link.jsx'

export default function PostList() {
  return <ul className="entries">
    {portfolio.posts.map(({ slug, title, dek }) => <li key={slug}><h3><Link href={`/blog/${slug}`}>{title}</Link></h3><p>{dek}</p></li>)}
  </ul>
}
