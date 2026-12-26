import Footer from './Footer.jsx'
import Sidebar from './Sidebar.jsx'

export default function PortfolioShell({ path, view, onViewChange, children }) {
  return <div className="shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Sidebar path={path} view={view} onViewChange={onViewChange} />
    <div>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  </div>
}
