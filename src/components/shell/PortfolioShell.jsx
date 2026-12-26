import Footer from './Footer.jsx'
import Header from './Header.jsx'

export default function PortfolioShell({ path, view, onViewChange, children }) {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header path={path} view={view} onViewChange={onViewChange} />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer />
  </>
}
