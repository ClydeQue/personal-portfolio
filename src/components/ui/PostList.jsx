import { portfolio } from '../../data/portfolio.js'
import Entries from './Entries.jsx'

export default function PostList() {
  return <Entries items={portfolio.posts.map(({ slug, title, dek }) => ({ title, href: `/blog/${slug}`, text: dek }))} />
}
