import { navigate } from '../../app/router.js'
import ProjectPlaceholder from './ProjectPlaceholder.jsx'

const featurePhrases = {
  ims: ['Shared Admin and Clerk inventory workflows', 'Solar sales, batches, and stock movements', 'Supplier and customer payment ledgers'],
  'court-avenue': ['Court and time-slot booking', 'GCash receipts with owner approval', 'Passwordless email sign-in'],
  casadelentes: ['Camera catalog and rental requests', 'Owner dashboard for rates and copy', 'Product media served from an R2 CDN'],
  'receipt-booth': ['Tablet photobooth with thermal strip printing', 'PIN-locked attendant mode for shifts and prices', 'Admin sales history that works offline'],
  'suntastic-website': ['Product catalog from the real inventory', 'Board of real installation jobs', 'Content edited from the inventory system'],
  'easy-queue': ['A separate line for every office window', 'Live ticket updates for visitors', 'Clerk counter and office admin views'],
  'adzu-vp-cafeteria': ['Inventory batches, order slips, and invoices', 'Concessionaire records and evaluations', 'Role-based staff and stall access'],
  fragscents: ['Perfume catalog with a fragrance finder', 'Owner console for stock and homepage', 'Product films served from a CDN'],
  'project-silip': ['Local SCORM 1.2 and 2004 playback', 'Live timeline of SCORM calls', 'Accessibility and spelling checks'],
  'social-development-unit': ['Submissions from six offices in one platform', 'Office and Unit Director views', 'SDG alignment in reports'],
  'leo-rent-a-car': ['Fleet and service pages designed in Figma', 'Responsive site with optimized images', 'Email-based booking inquiries'],
  'mujer-lgbtq': ['Team-built organization website', 'History, advocates, and goals', 'LGBTQIA+ rights and HIV awareness'],
  'orsem-family-feud': ['Custom Next.js game for OrSem 2025', 'Host controls and audience board', 'Answer reveals, strikes, and scores'],
}

function ProjectShowcaseCard({ project, compact = false }) {
  const features = featurePhrases[project.slug] || project.responsibilities
  const visibleFeatures = compact ? features.slice(0, 2) : features
  const destination = project.externalUrl || project.companyUrl || project.sourceUrl

  return <article className={`project-showcase-card${compact ? ' project-showcase-card--compact' : ''}`}>
    <header className="project-showcase-card__top">
      <span className="project-showcase-card__mark" data-project={project.slug} aria-hidden="true">
        <img src={project.logo || project.cover} alt="" loading="lazy" />
      </span>
      {destination
        ? <a href={destination} target="_blank" rel="noreferrer noopener" title={project.externalLabel || `Open ${project.title}`}>
          {project.sourceUrl && !project.externalUrl && !project.companyUrl ? 'Source code' : project.companyUrl && !project.externalUrl ? 'Client page' : project.notice ? 'Preview site' : 'Live site'} <span aria-hidden="true">↗</span>
        </a>
        : <button type="button" onClick={() => navigate('/projects/' + project.slug)}>
          Project details <span aria-hidden="true">↗</span>
        </button>}
    </header>

    <p className="project-showcase-card__eyebrow">{project.company || `Project · ${project.period}`}</p>
    <h2>{project.title}</h2>
    <p className="project-showcase-card__subtitle">{project.category} · {project.period}</p>

    <button className="project-showcase-card__media" type="button" onClick={() => navigate('/projects/' + project.slug)} aria-label={`Read ${project.title} project details`}>
      {project.placeholder
        ? <ProjectPlaceholder project={project} />
        : <img className="project-showcase-card__cover" src={project.cover} alt="" loading="lazy" />}
    </button>

    <ul className="project-showcase-card__tags" aria-label="Technologies">
      {project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
      {project.technologies.length > 4 && <li className="project-showcase-card__more">+{project.technologies.length - 4}</li>}
    </ul>

    <p className="project-showcase-card__summary">{project.summary}</p>

    <section className="project-showcase-card__features" aria-label="Delivered solutions and features">
      <h3>Delivered solutions &amp; features</h3>
      <ul>
        {visibleFeatures.map((feature) => <li key={feature}>
          <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4.5 4.5L19 7" /></svg></span>
          <p>{feature}</p>
        </li>)}
      </ul>
    </section>

    {project.notice && <p className="project-notice project-notice--compact"><i aria-hidden="true" />{project.notice}</p>}

    <footer className="project-showcase-card__footer">
      <div><span>My role</span><strong>{project.role}</strong></div>
      <button type="button" onClick={() => navigate('/projects/' + project.slug)}>
        Read project details <span aria-hidden="true">↗</span>
      </button>
    </footer>
  </article>
}

export default ProjectShowcaseCard
