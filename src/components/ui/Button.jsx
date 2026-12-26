import Icon from './Icon.jsx'
import Link from './Link.jsx'

export default function Button({ href, icon, tone = 'solid', children, ...props }) {
  const className = `button button--${tone}`
  const label = <>{icon && <Icon name={icon} />}{children}</>
  return href
    ? <Link className={className} href={href} {...props}>{label}</Link>
    : <button className={className} type="button" {...props}>{label}</button>
}
