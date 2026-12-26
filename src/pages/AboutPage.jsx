import { useRef } from 'react'
import { MOTION, gsap, useGSAP } from '../app/motion.js'
import Link from '../components/ui/Link.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import PostList from '../components/ui/PostList.jsx'
import RichText from '../components/ui/RichText.jsx'
import { portfolio } from '../data/portfolio.js'

export default function AboutPage() {
  const { identity, bio } = portfolio
  const photo = useRef(null)
  useGSAP(() => {
    // The arc of the mark rolls around the photo as the page moves.
    gsap.matchMedia().add(MOTION, () => gsap.to('.about-head__arc', { rotation: 170, ease: 'none', scrollTrigger: { trigger: photo.current, start: 'top 60%', end: 'bottom top', scrub: .6 } }))
  }, { scope: photo })

  return <div className="page frame">
    <header className="about-head">
      <div className="page-head">
        <PageTitle>A little about me</PageTitle>
        <p className="lead">Hi, I’m Clyde. I build software that makes everyday work easier.</p>
      </div>
      <div className="about-head__photo" ref={photo}>
        <span className="about-head__arc" aria-hidden="true" />
        <img src={identity.portrait} alt={identity.name} width="1086" height="1449" fetchPriority="high" />
      </div>
      <div className="prose">{bio.map((paragraph, index) => <p key={index}><RichText paragraph={paragraph} /></p>)}</div>
    </header>

    <section className="about-split" aria-labelledby="process-title">
      <h2 id="process-title">How I actually work</h2>
      <div className="prose">
        <p className="lead">I start by asking what the person using the system needs to do. What information do they need? Which steps are taking too much time? So before jumping into the code, I try to understand the process first.</p>
        <p>From there, I work on a design or a first version, get feedback, and make adjustments. It helps me check whether I’m solving the right problem, not just adding more features.</p>
        <p>I use Claude Code, Codex, and a custom Neovim setup with lazy.nvim, LazyGit, and my own Lua modules. AI helps me explore ideas and work through code, but I still need to understand the changes and test them myself.</p>
      </div>
    </section>
    <section className="about-split" aria-labelledby="values-title">
      <h2 id="values-title">What matters to me</h2>
      <div className="prose">
        <p className="lead">A good-looking page is only one part of the work. I also care about what happens when someone submits the wrong information, loses their connection, or needs help using the system.</p>
        <p>I try to keep the code understandable and explain my decisions clearly, especially when I’m working with other developers. There’s always something I can learn from their approach.</p>
        <p>I’m grateful for the teams and clients who have trusted me to contribute. Those experiences help me grow as a developer and as a teammate.</p>
      </div>
    </section>
    <section className="about-split" aria-labelledby="learning-title">
      <h2 id="learning-title">Learning through building</h2>
      <div className="prose">
        <p>My internships, university projects, freelance work, and hackathons give me different problems to work through. I learn from building, getting feedback, and trying again.</p>
        <p>Whether I’m building for a university office, a client, or a local business, I want the result to be something people can understand and use in their day-to-day work.</p>
      </div>
    </section>
    <section className="about-split" aria-labelledby="writing-title">
      <h2 id="writing-title">Writing</h2>
      <div>
        <PostList />
        <p><Link href="/blog">All my writing</Link></p>
      </div>
    </section>
  </div>
}
