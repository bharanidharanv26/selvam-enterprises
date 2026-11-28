import { company } from '../config/company'

export function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Selvam Enterprises home">
      {company.logoUrl && <img className="brand-image" src={company.logoUrl} alt="Selvam Enterprises logo" width="48" height="56" />}
      <span className="brand-type">SELVAM<span>ENTERPRISES</span></span>
    </a>
  )
}
