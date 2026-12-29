import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { business, categories, services, type PriceOption, type Service } from '../../data/business'
import { LineIcon } from '../../components/LineIcon'
import { categoryImages } from '../../data/categoryImages'
import { addToCart } from '../cart/cart'

const amount = (value: number) => value.toLocaleString('en-IN')
const rateLabel = (price: PriceOption) => price.basis === 'from' ? `From ${amount(price.amount)}` : price.basis === 'confirm' ? `${amount(price.amount)} · confirm` : amount(price.amount)

function ServiceRate({ service, price }: { service: Service; price: PriceOption }) {
  const [added, setAdded] = useState(false)
  const add = () => {
    addToCart({ serviceId: service.id, priceId: price.id })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }
  return <div className="rate-row"><div className="rate-label"><strong>{service.name}</strong>{price.label && <span>{price.label}</span>}{price.condition && <small>{price.condition}</small>}</div><span className="rate-value">{rateLabel(price)}</span><button className="add-service" type="button" onClick={add} aria-label={`Add ${service.name}${price.label ? `, ${price.label}` : ''} to cart`}><span aria-hidden="true">{added ? '✓' : '+'}</span>{added ? 'Added' : 'Add to cart'}</button></div>
}

export function CategoryGrid({ limit }: { limit?: number }) {
  const visible = limit ? categories.slice(0, limit) : categories
  return <div className="category-grid">{visible.map((category) => <Link className="category-tile photo-category-tile" key={category.id} to={`/services/${category.id}`}><div className="category-art"><img src={categoryImages[category.id]} alt={`${category.label} service`} loading="lazy" /><span className="category-image-label">EON SALON · SERVICE MENU</span></div><div className="category-tile-copy"><span className="eyebrow">{services.filter((item) => item.category === category.id).length} SERVICES</span><h3>{category.label}</h3><p>{category.description}</p><span className="text-link">Explore this service ↗</span></div></Link>)}</div>
}

export function CataloguePage() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('all')
  const location = useLocation()
  useEffect(() => {
    const categoryId = location.hash.slice(1)
    if (categories.some((category) => category.id === categoryId)) {
      setActive(categoryId)
      window.requestAnimationFrame(() => document.getElementById(categoryId)?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
    }
  }, [location.hash])
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return categories.map((category) => ({ ...category, items: services.filter((item) => item.category === category.id && (!needle || `${item.name} ${item.description ?? ''} ${category.label}`.toLowerCase().includes(needle))) })).filter((category) => (active === 'all' || category.id === active) && category.items.length)
  }, [query, active])
  return <div className="catalog-page"><section className="page-intro"><span className="eyebrow">SALON PRICING</span><h1>The complete rate card.</h1><p>Every category and rate transcribed from the supplied salon rate card. Printed conditions are kept with each applicable service.</p></section><div className="catalog-controls"><label className="catalog-search"><span className="sr-only">Search services</span><input type="search" placeholder="Search services or categories" value={query} onChange={(event) => setQuery(event.target.value)} /></label><div className="category-filter" aria-label="Filter by category"><button className={active === 'all' ? 'active' : ''} type="button" onClick={() => setActive('all')}>All categories</button>{categories.map((category) => <button className={active === category.id ? 'active' : ''} type="button" key={category.id} onClick={() => setActive(category.id)}>{category.label}</button>)}</div></div><div className="accordion-catalog">{filtered.map((category) => <details className="catalog-category" id={category.id} key={category.id} open={active !== 'all' || Boolean(query)}><summary><span className={`category-icon icon-${category.icon}`}><LineIcon name={category.icon} /></span><span className="summary-copy"><strong>{category.label}</strong><small>{category.description}</small></span><span className="summary-count">{category.items.length} services</span><span className="disclosure" aria-hidden="true">+</span></summary><div className="category-detail"><p className="category-description">{category.description}</p><div className="category-rates">{category.items.flatMap((service) => service.pricing.map((price) => <ServiceRate key={`${service.id}-${price.id}`} service={service} price={price} />))}</div></div></details>)}{!filtered.length && <p className="no-results">No matching services. Try a different search.</p>}</div><section className="inline-cta"><p>Ready to plan your visit? <em>Send the salon an appointment enquiry.</em></p><Link className="button button-dark" to="/appointment">Book Your Appointment ↗</Link></section><p className="address-review-note">{business.reviewNote}</p></div>
}
