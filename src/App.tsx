import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { business, categories, services, type Service } from './data/business'

const priceText = (amount: number) => amount.toLocaleString('en-IN')
const appointmentUrl = (service?: string, variant?: string) => `/appointment${service ? `?service=${encodeURIComponent(service)}${variant ? `&variant=${encodeURIComponent(variant)}` : ''}` : ''}`

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M17 32c-2.5-2.1-4-5.1-4-8.4 0-5.4 3.2-9.5 7.2-9.5 4.2 0 7.2 4.1 7.2 9.5 0 3.3-1.5 6.3-4 8.4M28 32c-2.1-1.8-3.2-4.4-3.2-7.1 0-4.8 2.8-8.5 6.4-8.5s6.4 3.7 6.4 8.5c0 2.7-1.2 5.3-3.2 7.1M12 35c1.9-3 5-4.7 8.2-4.7s6.3 1.7 8.2 4.7M24 35c1.6-2.4 4.1-3.8 6.8-3.8s5.2 1.4 6.8 3.8" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
}

function LineIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    brow: <><path d="M4 15c4-5 12-5 16 0" /><path d="M6 18h12" /></>,
    wax: <><path d="M12 3c-2.8 4-6 7.3-6 11a6 6 0 0 0 12 0c0-3.7-3.2-7-6-11Z" /><path d="M9 15c.3 1.5 1.2 2.2 2.5 2.5" /></>,
    hand: <><path d="M7 12V7a1.4 1.4 0 0 1 2.8 0v4-6a1.4 1.4 0 0 1 2.8 0v6-5a1.4 1.4 0 0 1 2.8 0v5-3a1.4 1.4 0 0 1 2.8 0v7c0 4-2.7 6-6.5 6h-1c-2 0-3.5-1.1-4.4-2.9L4 14a1.5 1.5 0 0 1 2.5-1.6L9 15" /></>,
    massage: <><path d="M4 17c2.5-3 5.3-4.5 8-4.5s5.5 1.5 8 4.5" /><path d="M7 9.5c1.5-2 3.2-3 5-3s3.5 1 5 3M8 20h8" /></>,
    hair: <><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><path d="m10.5 10.5 7 9M13.5 10.5l-7 9" /></>,
    color: <><path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1.1-2.6H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z" /><path d="M7.5 12h.01M9 7.5h.01M14.5 7.5h.01" /></>,
    makeup: <><path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z" /><path d="M18 16v5M15.5 18.5h5" /></>,
    mens: <><path d="M5 5h14M7 5l1 15h8l1-15" /><path d="M10 9h4M10 12h4" /></>,
  }
  return <svg className="line-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] ?? paths.brow}</svg>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Services', '/services'], ['Pricing', '/pricing'], ['Gallery', '/gallery'], ['Contact', '/contact']]
  return <><header className="site-header"><Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="Eon Salon home"><Mark /><span className="brand-name">Eon Salon<small>HAIR &amp; BEAUTY · UNISEX</small></span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}</nav><Link className="button button-dark header-book" to={appointmentUrl()}>Enquire to book <span aria-hidden="true">↗</span></Link><button type="button" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button></header>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}<span aria-hidden="true">→</span></NavLink>)}<Link className="button button-dark" to={appointmentUrl()} onClick={() => setOpen(false)}>Enquire to book ↗</Link></nav>}</>
}

function Footer() {
  return <footer className="footer"><div className="footer-main"><div><Link className="footer-brand" to="/"><Mark /> Eon Salon</Link><p>Hair &amp; beauty · Unisex</p></div><div className="footer-links"><div><span className="eyebrow">EXPLORE</span><Link to="/services">Services</Link><Link to="/pricing">Pricing</Link><Link to="/gallery">Gallery</Link></div><div><span className="eyebrow">CONTACT</span><Link to="/contact">Studio details</Link><Link to={appointmentUrl()}>Appointment enquiry</Link><span className="footer-muted">Contact information awaiting owner confirmation</span></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Eon Salon</span><span>Appointment requests are enquiries, not confirmed reservations.</span></div></footer>
}

function Shell({ children }: { children: ReactNode }) {
  const location = useLocation()
  return <><Header /><div className="review-strip">CLIENT REVIEW PREVIEW <span>·</span> Source-card rates shown without a currency symbol; owner confirmation pending.</div><main>{children}</main><Footer />{location.pathname !== '/' && <Link className="mobile-action" to={appointmentUrl()}>Appointment enquiry <span aria-hidden="true">↗</span></Link>}</>
}

function ServiceCard({ item }: { item: Service }) {
  const category = categories.find((entry) => entry.id === item.category)!
  return <article className="service-card"><div className="service-card-top"><span className={`line-icon icon-${category.icon}`}><LineIcon name={category.icon} /></span><span className="card-category">{category.label}</span></div><h3>{item.name}</h3><p>{item.description}</p><div className="card-prices">{item.pricing.map((price) => <div className="card-price" key={price.id}><span>{price.label ?? 'Rate'}</span><strong>{priceText(price.amount)}</strong></div>)}</div><Link className="text-link" to={appointmentUrl(item.id, item.pricing.length > 1 ? item.pricing[0].id : undefined)}>Enquire to book <span aria-hidden="true">↗</span></Link></article>
}

function Home() {
  const featured = ['hair-basic-cut', 'facial-gold', 'hydra-o3-facial', 'manicure']
  return <><section className="hero"><div className="hero-copy"><span className="eyebrow">EON SALON · HAIR &amp; BEAUTY · UNISEX</span><h1>Considered care.<br /><em>Your time.</em></h1><p>Explore the services listed on our salon rate card and send an appointment enquiry when you’re ready.</p><div className="hero-actions"><Link className="button button-dark" to={appointmentUrl()}>Enquire to book ↗</Link><Link className="under-link" to="/services">Explore services →</Link></div><div className="hero-footnote">Appointment enquiries are confirmed directly by the salon.</div></div><div className="hero-visual"><div className="hero-brand-seal"><Mark /><span>Eon Salon</span><small>HAIR &amp; BEAUTY · UNISEX</small></div><div className="hero-image-label">A RATE-CARD-LED SERVICE MENU</div></div></section><section className="welcome-band"><span className="gold-rule" /><p>Classic care, clearly presented.<em> Browse the complete rate card.</em></p><Link to="/pricing">View pricing →</Link></section><section className="section"><div className="section-heading"><div><span className="eyebrow">SELECTED SERVICES</span><h2>Explore the menu.</h2><p>All listed services and rates are sourced from the supplied salon rate card.</p></div><Link className="text-link" to="/services">View all services ↗</Link></div><div className="service-grid">{featured.map((id) => { const item = services.find((service) => service.id === id)!; return <ServiceCard key={item.id} item={item} /> })}</div></section><section className="closing-cta"><span className="eyebrow">WHEN YOU’RE READY</span><h2>Start with an<br /><em>appointment enquiry.</em></h2><p>The salon will contact you to discuss your request. No real-time availability or instant reservation is offered.</p><Link className="button button-light" to={appointmentUrl()}>Make an enquiry ↗</Link></section></>
}

function ServicesPage() {
  const [selected, setSelected] = useState('all')
  const visible = selected === 'all' ? services : services.filter((service) => service.category === selected)
  return <div className="page-wrap"><section className="page-intro"><span className="eyebrow">THE SERVICE MENU</span><h1>Services, from<br /><em>the rate card.</em></h1><p>Browse by category. Pricing variants and printed conditions appear on each service card.</p><span className="source-note">Transcribed from the supplied rate card · currency symbol not printed on source</span></section><section className="section catalogue"><div className="category-nav" aria-label="Filter services by category"><button className={selected === 'all' ? 'category-chip active' : 'category-chip'} aria-pressed={selected === 'all'} onClick={() => setSelected('all')}>All services ({services.length})</button>{categories.map((item) => <button key={item.id} className={selected === item.id ? 'category-chip active' : 'category-chip'} aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>{item.label}</button>)}</div><div className="service-grid">{visible.map((item) => <ServiceCard key={item.id} item={item} />)}</div></section><section className="inline-cta"><p>Need help choosing? <em>Send an enquiry and tell us what you have in mind.</em></p><Link className="button button-dark" to={appointmentUrl()}>Enquire to book ↗</Link></section></div>
}

function PricingPage() {
  return <div className="page-wrap"><section className="page-intro compact-intro"><span className="eyebrow">THE COMPLETE RATE CARD</span><h1>Clear rates.<br /><em>Every category.</em></h1><p>Prices and conditions below follow the supplied rate card. Values are displayed as printed; a currency symbol was not included in the source.</p><span className="source-note">Printed spelling and unclear terms are retained pending owner review.</span></section><section className="pricing-list">{categories.map((category) => { const entries = services.filter((service) => service.category === category.id); return <section className="price-group" key={category.id}><div className="price-group-head"><span className={`line-icon icon-${category.icon}`}><LineIcon name={category.icon} /></span><h2>{category.label}</h2><span className="price-count">{entries.reduce((n, item) => n + item.pricing.length, 0)} rates</span></div>{entries.map((item) => item.pricing.map((rate) => <div className="price-line" key={`${item.id}-${rate.id}`}><div><h3>{item.name}{rate.label ? <span className="variant-label"> · {rate.label}</span> : null}</h3>{rate.condition && <p className="price-condition">{rate.condition}</p>}</div><strong className="price-amount">{priceText(rate.amount)}</strong><Link className="price-enquire" to={appointmentUrl(item.id, rate.id)} aria-label={`Enquire about ${item.name}${rate.label ? ` ${rate.label}` : ''}`}>↗</Link></div>))}</section> })}<p className="pricing-footnote">Rates and printed conditions are transcribed from the supplied rate card. Please confirm any unclear terms with the salon before proceeding.</p></section><section className="inline-cta"><p>Have a service in mind? <em>Send an appointment enquiry.</em></p><Link className="button button-dark" to={appointmentUrl()}>Enquire to book ↗</Link></section></div>
}

function GalleryPage() {
  return <div className="page-wrap"><section className="page-intro"><span className="eyebrow">THE EON SALON IDENTITY</span><h1>Classic by<br /><em>design.</em></h1><p>The supplied brand artwork presents Eon Salon Hair &amp; Beauty Unisex with paired silhouettes and a gold double-ring mark. Owner-approved salon photography is still needed for a photo gallery.</p></section><section className="brand-gallery"><div className="brand-gallery-mark"><Mark /><strong>Eon Salon</strong><span>HAIR &amp; BEAUTY · UNISEX</span></div><p>Brand direction: black, ivory, white and restrained gold.</p></section><section className="inline-cta"><p>Explore the services. <em>Choose what feels right for you.</em></p><Link className="button button-dark" to="/services">View services ↗</Link></section></div>
}

function ContactPage() {
  return <div className="page-wrap"><section className="page-intro"><span className="eyebrow">CONTACT &amp; VISIT</span><h1>Details to<br /><em>be confirmed.</em></h1><p>The supplied rate card includes an address and two phone numbers that conflict with the existing project settings. We’re holding these details from public display until the owner confirms the correct information.</p></section><section className="contact-layout"><article className="contact-card"><span className="eyebrow">STUDIO ADDRESS</span><h2>Awaiting owner confirmation</h2><p>The printed address is documented for review, but is not presented as confirmed.</p></article><article className="contact-card"><span className="eyebrow">PHONE &amp; WHATSAPP</span><h2>Verified contact pending</h2><p>Appointment enquiries can be prepared here. WhatsApp sending will be enabled after the owner verifies the salon’s business number.</p><Link className="button button-dark" to={appointmentUrl()}>Prepare an enquiry ↗</Link></article><article className="contact-card"><span className="eyebrow">OPERATING HOURS</span><h2>Awaiting confirmation</h2><p>Preferred times are requests only; the salon must confirm a suitable appointment time.</p></article></section></div>
}

function localToday() {
  const date = new Date()
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
  return date.toISOString().slice(0, 10)
}

function enquiryMessage(form: { name: string; mobile: string; service: string; variant: string; date: string; time: string; note: string }) {
  const service = services.find((item) => item.id === form.service)
  const price = service?.pricing.find((item) => item.id === form.variant)
  return `Hello Eon Salon, I’d like to enquire about an appointment.\n\nName: ${form.name.trim()}\nMobile: ${form.mobile.trim()}\nService: ${service?.name ?? 'Please help me choose'}${price?.label ? ` — ${price.label}` : ''}\nPreferred date: ${form.date}\nPreferred time: ${form.time}${form.note.trim() ? `\nAdditional requirements: ${form.note.trim()}` : ''}\n\nI understand this is an enquiry, not a confirmed reservation. Please contact me to confirm.`
}

function AppointmentPage() {
  const location = useLocation()
  const params = new URLSearchParams(location.search || window.location.hash.split('?')[1] || '')
  const [form, setForm] = useState({ name: '', mobile: '', service: params.get('service') ?? '', variant: params.get('variant') ?? '', date: '', time: '', note: '' })
  const [error, setError] = useState('')
  const [attempted, setAttempted] = useState(false)
  useEffect(() => {
    const selected = services.find((item) => item.id === params.get('service'))
    setForm((old) => ({ ...old, service: selected?.id ?? '', variant: params.get('variant') ?? (selected?.pricing.length === 1 ? selected.pricing[0].id : '') }))
  }, [location.search])
  const service = services.find((item) => item.id === form.service)
  const message = useMemo(() => enquiryMessage(form), [form])
  const sendEnabled = Boolean(business.whatsappNumber && /^\d{8,15}$/.test(business.whatsappNumber))
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault(); setAttempted(true); setError('')
    if (form.name.trim().length < 2) return setError('Enter your name (at least 2 characters).')
    if (!/^[+\d()\s-]{8,20}$/.test(form.mobile.trim()) || form.mobile.replace(/\D/g, '').length < 8) return setError('Enter a valid mobile number.')
    if (!service) return setError('Select a service from the list.')
    if (service.pricing.length > 1 && !service.pricing.some((option) => option.id === form.variant)) return setError('Choose the service variant you prefer.')
    if (!form.date || form.date < localToday()) return setError('Choose today or a future preferred date.')
    if (!form.time) return setError('Enter your preferred appointment time.')
    if (business.hoursConfirmed && business.hours.length) {
      const day = new Date(`${form.date}T12:00:00`).getDay()
      const hours = business.hours.find((item) => item.day === day)
      if (!hours || hours.closed || form.time < hours.open || form.time > hours.close) return setError('Choose a preferred time within the salon’s confirmed operating hours.')
    }
    if (!sendEnabled) return setError('Your enquiry message is ready, but WhatsApp sending is disabled until the owner confirms the business number. Nothing has been sent.')
    window.open(`https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }
  return <div className="page-wrap appointment-wrap"><section className="page-intro appointment-intro"><span className="eyebrow">APPOINTMENT ENQUIRY</span><h1>Request a time.<br /><em>We’ll confirm.</em></h1><p>Share your preferred date and time. This is a request only; the salon will contact you to confirm availability.</p></section><div className="appointment-layout"><form className="appointment-form" onSubmit={handleSubmit} noValidate><div className="form-heading"><span className="eyebrow">YOUR DETAILS</span><span className="required-note">* Required</span></div><label htmlFor="customer-name">Customer name <span>*</span><input id="customer-name" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label><label htmlFor="customer-mobile">Mobile number <span>*</span><input id="customer-mobile" type="tel" autoComplete="tel" inputMode="tel" value={form.mobile} onChange={(event) => setForm({ ...form, mobile: event.target.value })} required /></label><label htmlFor="service-select">Selected service <span>*</span><select id="service-select" value={form.service} onChange={(event) => { const next = services.find((item) => item.id === event.target.value); setForm({ ...form, service: event.target.value, variant: next?.pricing.length === 1 ? next.pricing[0].id : '' }) }} required><option value="">Choose a service</option>{categories.map((category) => <optgroup key={category.id} label={category.label}>{services.filter((item) => item.category === category.id).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</optgroup>)}</select></label>{service && service.pricing.length > 1 && <label htmlFor="variant-select">Service variant <span>*</span><select id="variant-select" value={form.variant} onChange={(event) => setForm({ ...form, variant: event.target.value })} required><option value="">Choose a variant</option>{service.pricing.map((option) => <option key={option.id} value={option.id}>{option.label} — {priceText(option.amount)}</option>)}</select></label>}<div className="form-two"><label htmlFor="preferred-date">Preferred date <span>*</span><input id="preferred-date" type="date" min={localToday()} value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} required /></label><label htmlFor="preferred-time">Preferred time <span>*</span><input id="preferred-time" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} required /><small>{business.hoursConfirmed ? 'Within confirmed operating hours; salon still confirms availability.' : 'Preferred time only; operating hours and availability are not yet confirmed.'}</small></label></div><label htmlFor="extra-note">Additional requirements <span className="optional">(optional)</span><textarea id="extra-note" rows={4} value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark form-submit" type="submit">{sendEnabled ? 'Continue to WhatsApp ↗' : 'Review enquiry details'}</button><p className="privacy-note">No reservation is made by submitting this form. Your preferred date and time are sent as a request for the salon to confirm.</p></form><aside className="appointment-aside"><span className="eyebrow">BEFORE YOU SEND</span><h2>Enquiry, not<br /><em>confirmation.</em></h2><p>{business.enquiryNote}</p>{attempted && <div className="message-preview"><strong>WhatsApp message preview</strong><pre>{message}</pre></div>}<div className="setup-note"><strong>WhatsApp recipient not verified</strong><span>The message is composed with your selected service, preferred date and time, but sending stays disabled until the owner confirms the salon’s business number.</span></div></aside></div></div>
}

function NotFound() { return <div className="not-found"><span className="eyebrow">PAGE NOT FOUND</span><h1>We couldn’t find that page.</h1><Link className="button button-dark" to="/">Back to home</Link></div> }

export default function App() { return <Shell><Routes><Route path="/" element={<Home />} /><Route path="/services" element={<ServicesPage />} /><Route path="/pricing" element={<PricingPage />} /><Route path="/gallery" element={<GalleryPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="/appointment" element={<AppointmentPage />} /><Route path="*" element={<NotFound />} /></Routes></Shell> }
