import PageTitle from '../components/ui/PageTitle.jsx'
import PostList from '../components/ui/PostList.jsx'

export default function BlogPage() {
  return <div className="page frame">
    <header className="page-head">
      <PageTitle>What I built and what I learned</PageTitle>
      <p className="lead">I use these notes to explain the projects I’ve worked on, the decisions I made, and what I learned while building them.</p>
    </header>
    <h2 className="sr-only">Posts</h2>
    <PostList />
  </div>
}
