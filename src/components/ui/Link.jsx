import { navigateFromLink } from '../../app/router.js'

// Pages of this site open in place. Other sites and files open in a new tab.
export default function Link({ href, onClick, children, ...props }) {
  if (/^\/(?!portfolio\/|images\/)/.test(href)) {
    return <a href={href} onClick={(event) => { onClick?.(event); navigateFromLink(event) }} {...props}>{children}</a>
  }
  if (/^(mailto:|#)/.test(href)) return <a href={href} onClick={onClick} {...props}>{children}</a>
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}<span className="sr-only"> (opens in a new tab)</span></a>
}
