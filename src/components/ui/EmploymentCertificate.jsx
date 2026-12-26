import Link from './Link.jsx'

export default function EmploymentCertificate({ certificate }) {
  return <Link className="certificate" href={certificate.image}>
    <img src={certificate.image} alt="" width="1654" height="2339" loading="lazy" />
    <span><strong>{certificate.title}</strong>{certificate.issuer}, {certificate.period}</span>
  </Link>
}
