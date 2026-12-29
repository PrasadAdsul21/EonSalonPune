import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { business, categories, gallery, services, testimonials } from './data/business'

const money = (value: number) => `₹${value.toLocaleString('en-IN')}`

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Services', '/services'], ['Our space', '/gallery'], ['Pricing', '/pricing'], ['Visit us', '/contact']]
  const close = () => setOpen(false)
  return <>
    <header className="site-header">
      <Link to="/" className="brand" aria-label="EonSalon home" onClick={close}>
        <span className="brand-mark">{business.shortName.slice(0, 1).toLowerCase()}</span><span className="brand-name">{business.name.toLowerCase()}<span className="brand-dot">.</span><small>BEAUTY, AT YOUR PACE</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, to]) => <NavLink key={to} to={to}>{label}</NavLink>)}
      </nav>
      <Link className="button button-dark header-book" to="/appointment">Enquire to book <Arrow diagonal /></Link>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
    </header>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">
      {links.map(([label, to]) => <NavLink key={to} to={to} onClick={close}>{label}<Arrow /></NavLink>)}
      <Link className="button button-dark" to="/appointment" onClick={close}>Enquire to book <Arrow diagonal /></Link>
    </nav>}
  </>
}

function Footer() {
  return <footer className="footer">
    <div className="footer-main"><div><Link to="/" className="footer-brand">{business.name.toLowerCase()}<span>.</span></Link><p>A little space to feel like yourself.</p></div>
      <div className="footer-links"><div><span className="eyebrow">EXPLORE</span><Link to="/services">Services</Link><Link to="/pricing">Pricing</Link><Link to="/gallery">Our space</Link></div>
        <div><span className="eyebrow">SAY HELLO</span><Link to="/contact">Visit us</Link><Link to="/appointment">Appointment enquiry</Link>{business.phone && <a href={`tel:${business.phone}`}>{business.phone}</a>}{business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}{business.instagramUrl && <a href={business.instagramUrl} target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a>}<span className="footer-muted">{business.locationLabel}</span></div></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} EonSalon</span><span>Made for your moment.</span></div>
  </footer>
}

function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation()
  const home = location.pathname === '/'
  return <><Header />{business.reviewMode && <div className="review-strip"><span className="review-dot" /> CLIENT REVIEW PREVIEW <span className="review-divider">·</span> Catalogue, pricing and studio details are sample content pending owner confirmation</div>}
    <main>{children}</main><Footer />
    {!home && <Link className="mobile-action" to="/appointment">Appointment enquiry <Arrow diagonal /></Link>}
  </>
}

function ServiceCard({ item, index = 0 }: { item: (typeof services)[number]; index?: number }) {
  return <article className="service-card" id={item.id}>
    <Link to={`/services#${item.id}`} className="service-image-wrap" aria-label={`Explore ${item.name}`}><img src={item.image} alt="" loading="lazy"/><span className="card-index">0{index + 1}</span><span className="image-arrow"><Arrow diagonal /></span></Link>
    <div className="service-card-body"><div className="service-card-meta"><span>{item.category}</span><span>{item.duration}</span></div><h3>{item.name}</h3><p>{item.description}</p><div className="service-card-bottom"><span>From {money(item.price)}</span><Link to={`/appointment?service=${item.id}`}>Enquire <Arrow /></Link></div></div>
  </article>
}

function SectionHeading({ eyebrow, title, copy, link, to }: { eyebrow: string; title: string; copy?: string; link?: string; to?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>{link && to && <Link className="text-link" to={to}>{link} <Arrow diagonal /></Link>}</div>
}

function Home() {
  return <>
    <section className="hero"><div className="hero-copy"><span className="eyebrow hero-eyebrow"><span className="tiny-spark">✳</span> YOUR PAUSE, YOUR PLACE</span><h1>Come as<br/>you are<span className="serif-accent">.</span><br/><em>Leave feeling</em><br/><em>like you.</em></h1><p>A thoughtful little corner of Pune for hair, skin and the simple joy of taking time for yourself.</p><div className="hero-actions"><Link className="button button-dark" to="/appointment">Find your moment <Arrow diagonal /></Link><Link className="under-link" to="/services">Explore services <Arrow /></Link></div><div className="hero-footnote"><span className="footnote-line"/> A warm welcome, always.</div></div>
      <div className="hero-visual"><img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1500&q=90" alt="A bright, sunlit beauty studio"/><div className="hero-image-note"><span className="note-spark">✳</span><span>Good hair days<br/>start with a good<br/>hello.</span></div><div className="hero-image-label"><span>01</span><span>THE EONSALON FEELING</span></div></div>
    </section>
    <section className="welcome-band"><span className="welcome-icon">✳</span><p>Not a rush. Not a routine. <em>A little ritual that’s all yours.</em></p><span className="welcome-signature">E · PUNE</span></section>
    <section className="section services-preview"><SectionHeading eyebrow="A LITTLE SOMETHING FOR YOU" title="Your kind of care." copy="Come in for a refresh, a reset, or simply because it’s time." link="All services" to="/services"/><div className="service-grid">{services.filter((service) => service.featured).map((item, index) => <ServiceCard key={item.id} item={item} index={index}/>)}</div></section>
    <section className="ritual-section"><div className="ritual-image"><img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1300&q=85" alt="A stylist carefully working with a client" loading="lazy"/><span className="ritual-image-tag">A MOMENT FOR YOU · 01</span></div><div className="ritual-copy"><span className="eyebrow">MORE THAN THE MIRROR</span><h2>Good care is<br/><em>felt, not rushed.</em></h2><p>We believe the best appointments leave room to breathe. Tell us what you’re hoping for; we’ll make a plan together, one thoughtful detail at a time.</p><Link className="button button-outline" to="/contact">Get to know us <Arrow diagonal /></Link><span className="ritual-number">01 <i>—</i> 03</span></div></section>
    {testimonials.length > 0 && <section className="testimonial-section"><span className="eyebrow">KIND WORDS</span>{testimonials.map((item) => <figure key={`${item.name}-${item.quote}`}><blockquote>“{item.quote}”</blockquote><figcaption>{item.name}</figcaption></figure>)}</section>}
    <section className="section gallery-preview"><SectionHeading eyebrow="A LOOK AROUND" title="A space to exhale." link="See the studio" to="/gallery"/><div className="gallery-grid home-gallery">{gallery.slice(0, 3).map((image) => <img key={image.alt} src={image.src} alt={image.alt} loading="lazy"/>)}</div></section>
    <section className="closing-cta"><span className="eyebrow">WHEN YOU’RE READY</span><h2>Let’s make a little<br/><em>time for you.</em></h2><Link className="button button-light" to="/appointment">Send an appointment enquiry <Arrow diagonal /></Link><small>No pressure, just a hello. We’ll be in touch to confirm the details.</small></section>
  </>
}

function ServicesPage() {
  const [category, setCategory] = useState('All')
  const shown = category === 'All' ? services : services.filter((service) => service.category === category)
  return <div className="page-wrap"><section className="page-intro"><span className="eyebrow">THE MENU · MADE FOR YOU</span><h1>A little care,<br/><em>a lot of you.</em></h1><p>Take a look around. Every service starts with a conversation, so we can shape the experience to what you need.</p><span className="sample-note">Sample review catalogue · final services and prices to be confirmed</span></section>
    <section className="section catalogue"><div className="filter-row" aria-label="Filter services by category">{categories.map((item) => <button key={item} className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div><div className="service-grid">{shown.map((item, index) => <ServiceCard key={item.id} item={item} index={index}/>)}</div></section>
    <section className="inline-cta"><p>Not sure where to start? <em>We can figure it out together.</em></p><Link className="button button-dark" to="/appointment">Tell us what you’re looking for <Arrow diagonal /></Link></section></div>
}

function PricingPage() {
  return <div className="page-wrap"><section className="page-intro compact-intro"><span className="eyebrow">GOOD TO KNOW</span><h1>Clear, considered<br/><em>little details.</em></h1><p>Here’s a starting point. Your stylist will talk through the right service and final price with you before anything begins.</p><span className="sample-note">All prices below are illustrative review samples, not confirmed salon pricing.</span></section>
    <section className="pricing-list">{categories.slice(1).map((category) => <div className="price-group" key={category}><div className="price-group-head"><h2>{category}</h2><span>01 — 0{services.filter((s) => s.category === category).length}</span></div>{services.filter((s) => s.category === category).map((service) => <div className="price-line" key={service.id}><div><h3>{service.name}</h3><p>{service.description}</p></div><span className="price-duration">{service.duration}</span><span className="price-amount">From {money(service.price)}</span><Link to={`/appointment?service=${service.id}`} aria-label={`Enquire about ${service.name}`}><Arrow diagonal /></Link></div>)}</div>)}<p className="pricing-footnote">Prices are sample review content and may change. Your final price will be confirmed in consultation before the service starts.</p></section>
    <section className="inline-cta"><p>Have something special in mind? <em>Let’s talk it through.</em></p><Link className="button button-dark" to="/appointment">Make an enquiry <Arrow diagonal /></Link></section></div>
}

function GalleryPage() {
  return <div className="page-wrap"><section className="page-intro"><span className="eyebrow">A LOOK AROUND</span><h1>A space to<br/><em>feel at ease.</em></h1><p>A first glimpse of the mood we’re dreaming up. These are inspiration images for review; owner photography can make this gallery your own.</p><span className="sample-note">Inspiration imagery · replace with owner-approved salon photos</span></section><section className="gallery-page-grid">{gallery.map((image, index) => <figure className={`gallery-tile ${image.size}`} key={image.alt}><img src={image.src} alt={image.alt} loading="lazy"/><figcaption><span>0{index + 1}</span>{image.alt}</figcaption></figure>)}</section><section className="inline-cta"><p>Want to see us in person? <em>We’d love to hear from you.</em></p><Link className="button button-dark" to="/contact">Visit us <Arrow diagonal /></Link></section></div>
}

function ContactPage() {
  return <div className="page-wrap"><section className="page-intro"><span className="eyebrow">COME SAY HELLO</span><h1>Your next little<br/><em>pause is here.</em></h1><p>We’re getting the finishing touches in place. Send an appointment enquiry and we’ll follow up with the confirmed studio details.</p></section><section className="contact-layout"><div className="contact-card contact-primary"><span className="eyebrow">FIND YOUR WAY</span><h2>Visit the studio</h2><p>{business.locationLabel}</p><span className="contact-pending">Studio address to be confirmed by owner</span><div className="contact-divider"/><span className="eyebrow">OPENING HOURS</span>{business.hours.map((item) => <div className="hours-row" key={item.days}><span>{item.days}</span><span>{item.time}</span></div>)}</div><div className="contact-card contact-secondary"><span className="eyebrow">LET’S CONNECT</span><h2>We’re one message away.</h2><p>Start an appointment enquiry and share what you have in mind. We’ll get back to you to confirm details.</p><Link className="button button-dark" to="/appointment">Start an enquiry <Arrow diagonal /></Link><div className="contact-divider"/><span className="eyebrow">ENQUIRY NOTE</span><p className="small-note">{business.enquiryNote}</p></div></section><section className="contact-photo"><img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=85" alt="Warm and welcoming salon interior" loading="lazy"/><span>YOUR SPACE TO RESET · PUNE</span></section></div>
}

function AppointmentPage() {
  const location = useLocation()
  const query = location.search || window.location.hash.split('?')[1] || ''
  const params = new URLSearchParams(query)
  const initial = services.some((service) => service.id === params.get('service')) ? params.get('service')! : ''
  const [form, setForm] = useState({ name: '', contact: '', service: initial, message: '' })
  const [error, setError] = useState('')
  useEffect(() => setForm((current) => ({ ...current, service: initial })), [initial])
  const selected = services.find((service) => service.id === form.service)
  const message = `Hello EonSalon! I’d like to enquire about an appointment.\n\nName: ${form.name.trim()}\nContact: ${form.contact.trim()}\nService: ${selected?.name ?? 'I’d like some guidance'}\n${form.message.trim() ? `A little more: ${form.message.trim()}\n` : ''}\nI understand this is an enquiry and my appointment will be confirmed by the salon.`
  const canSend = /^\d{10,15}$/.test(business.whatsappNumber)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (!form.name.trim() || form.name.trim().length < 2) return setError('Please enter your name so the salon knows who is enquiring.')
    if (!/^[+\d()\s-]{8,20}$/.test(form.contact.trim())) return setError('Please enter a valid phone number or contact number.')
    if (!form.service) return setError('Please choose a service, or select “Help me decide”.')
    if (!canSend) return setError('WhatsApp enquiries will be enabled once the salon’s verified business number is added. Your details haven’t been sent.')
    window.open(`https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }
  return <div className="page-wrap appointment-wrap"><section className="appointment-intro"><span className="eyebrow">A HELLO IS A LOVELY PLACE TO START</span><h1>Let’s find a time<br/><em>for you.</em></h1><p>Tell us a little about what you’re looking for. The salon will follow up to confirm a suitable time and the details.</p></section><div className="appointment-layout"><form className="appointment-form" onSubmit={submit} noValidate><div className="form-heading"><span className="eyebrow">YOUR ENQUIRY</span><span className="form-step">01 <i>—</i> 01</span></div><label>Your name <span>*</span><input autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="What should we call you?" required/></label><label>Best contact number <span>*</span><input autoComplete="tel" inputMode="tel" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="So we can get back to you" required/><small>Include your country code if you’re outside India.</small></label><label>What are you interested in? <span>*</span><select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} required><option value="">Choose a service</option>{services.map((service) => <option key={service.id} value={service.id}>{service.name} · {service.category}</option>)}<option value="guidance">Help me decide</option></select></label><label>A little more (optional)<textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Anything you’d like us to know?" rows={4}/></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark form-submit" type="submit">{canSend ? 'Continue to WhatsApp' : 'Check enquiry details'} <Arrow diagonal /></button><p className="privacy-note">Your details are used only to respond to this enquiry. Nothing is booked until the salon confirms with you.</p></form><aside className="appointment-aside"><span className="aside-spark">✳</span><span className="eyebrow">A NOTE BEFORE YOU SEND</span><h2>Just an enquiry.<br/><em>Never a promise.</em></h2><p>{business.enquiryNote}</p><div className="aside-rule"/><span className="eyebrow">WHAT HAPPENS NEXT</span><ol><li><span>01</span><p>You share what you’re looking for.</p></li><li><span>02</span><p>The salon gets back to you directly.</p></li><li><span>03</span><p>Your time is confirmed together.</p></li></ol>{!canSend && <div className="setup-note"><strong>WhatsApp setup pending</strong><span>Add the verified salon business number to the central business settings to enable sending. Your form won’t send or store anything here.</span></div>}</aside></div><p className="appointment-footer-note">Need a little help first? <Link to="/contact">Visit us or explore the salon details <Arrow /></Link></p></div>
}

function NotFound() { return <div className="not-found"><span className="eyebrow">A LITTLE DETOUR</span><h1>That page wandered off<span>.</span></h1><Link className="button button-dark" to="/">Back to the beginning <Arrow /></Link></div> }

export default function App() {
  return <AppShell><Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<ServicesPage/>}/><Route path="/pricing" element={<PricingPage/>}/><Route path="/gallery" element={<GalleryPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/appointment" element={<AppointmentPage/>}/><Route path="*" element={<NotFound/>}/></Routes></AppShell>
}
