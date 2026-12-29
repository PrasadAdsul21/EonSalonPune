import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { business, services } from '../data/business'
import { Logo } from '../components/Logo'
import { useCart } from '../features/cart/useCart'
import { cartChangedEvent, removeFromCart } from '../features/cart/cart'

const appointmentPath = '/appointment'
const money = (amount: number) => amount.toLocaleString('en-IN')

function CartButton({ onClick, className = '' }: { onClick: () => void; className?: string }) {
  const entries = useCart()
  return <button className={`basket-trigger ${className}`} type="button" onClick={onClick} aria-label={`Open cart, ${entries.length} selected`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 8H6M10 20h.01M17 20h.01" /></svg><span>Cart</span><b>{entries.length}</b></button>
}

function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const entries = useCart()
  const lines = entries.map((entry) => {
    const service = services.find((item) => item.id === entry.serviceId)
    const price = service?.pricing.find((item) => item.id === entry.priceId)
    return { entry, service, price }
  }).filter((line) => line.service && line.price)
  if (!open) return null
  const fixedTotal = lines.length > 0 && lines.every((line) => line.price?.basis === 'fixed')
  return <div className="drawer-scrim" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><aside className="basket-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2 id="cart-title">Cart</h2></div><button className="icon-button" type="button" onClick={onClose} aria-label="Close cart">×</button></div>{lines.length ? <><ul className="basket-lines">{lines.map(({ entry, service, price }) => <li key={`${entry.serviceId}-${entry.priceId}`}><div><strong>{service?.name}</strong><span>{price?.label ?? 'Rate'}{price?.condition ? ` · ${price.condition}` : ''}</span></div><strong>{money(price?.amount ?? 0)}</strong><button className="remove-line" type="button" onClick={() => removeFromCart(entry)}>Remove</button></li>)}</ul><div className="basket-total"><span>{fixedTotal ? 'Estimated total' : 'Rate-card estimate'}</span><strong>{fixedTotal ? money(lines.reduce((sum, line) => sum + (line.price?.amount ?? 0), 0)) : 'Salon to confirm'}</strong></div><p className="basket-note">This selection is for an appointment enquiry, not a reservation.</p><Link className="button button-dark drawer-cta" to={appointmentPath} onClick={onClose}>Book Your Appointment ↗</Link></> : <div className="empty-basket"><p>Your cart is empty.</p><span>Add services from the menu to prepare an appointment enquiry.</span><Link className="button button-outline" to="/services" onClick={onClose}>Browse services</Link></div>}<p className="drawer-footnote">The salon will confirm your requested services, pricing and appointment details.</p></aside></div>
}

function Header({ onCart }: { onCart: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['Services', '/services'], ['Pricing', '/pricing'], ['Gallery', '/gallery'], ['Contact', '/contact']]
  const close = () => setMenuOpen(false)
  return <><header className="site-header"><Link className="header-brand" to="/" onClick={close} aria-label="Eon Salon home"><Logo /><span><strong className="header-brand-copy">Eon Salon</strong><small>UNISEX &amp; BEAUTY</small></span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}</nav><div className="header-actions"><CartButton onClick={onCart} /><Link className="button button-dark header-enquire" to={appointmentPath}>Book Your Appointment <span aria-hidden="true">↗</span></Link></div><button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button></header>{menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, path]) => <NavLink key={path} to={path} onClick={close}>{label}<span aria-hidden="true">→</span></NavLink>)}<button className="mobile-basket-link" type="button" onClick={() => { close(); onCart() }}>Cart <span aria-hidden="true">→</span></button><Link className="button button-dark" to={appointmentPath} onClick={close}>Book Your Appointment ↗</Link></nav>}</>
}

function Footer({ onCart }: { onCart: () => void }) {
  return <footer className="footer"><div className="footer-main"><div className="footer-brand-block"><div className="footer-logo-pad"><Logo variant="white" /></div><p>{business.identity}</p></div><div className="footer-links"><div><span className="eyebrow">EXPLORE</span><Link to="/services">Services</Link><Link to="/pricing">Pricing</Link><Link to="/gallery">Gallery</Link><button type="button" onClick={onCart}>Cart</button></div><div><span className="eyebrow">CONTACT</span><a href={`tel:${business.phone}`}>Call {business.phoneDisplay}</a><a href={business.mapsUrl} target="_blank" rel="noreferrer">Directions</a><a href={business.instagramUrl} target="_blank" rel="noreferrer">Instagram</a><Link to="/contact">Contact details</Link></div></div></div><div className="footer-address"><span>{business.locationLabel}</span>Open daily · 9:00 AM–10:00 PM · {business.timezone}</div><div className="footer-bottom"><span>© {new Date().getFullYear()} {business.name}</span><span>Appointment requests are enquiries, not confirmations.</span></div></footer>
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const location = useLocation()
  useEffect(() => {
    let timer = 0
    const handle = () => { setFeedback('Cart updated'); window.clearTimeout(timer); timer = window.setTimeout(() => setFeedback(''), 1800) }
    window.addEventListener(cartChangedEvent, handle)
    return () => { window.removeEventListener(cartChangedEvent, handle); window.clearTimeout(timer) }
  }, [])
  useEffect(() => { setCartOpen(false) }, [location.pathname])
  const openCart = () => setCartOpen(true)
  return <><Header onCart={openCart} /><div className="review-strip">RATE-CARD REVIEW · Currency and selected printed terms still need confirmation.</div><main>{children}</main><Footer onCart={openCart} />{location.pathname !== '/' && <div className="mobile-action-bar"><CartButton onClick={openCart} /><Link className="mobile-enquire" to={appointmentPath}>Book Your Appointment ↗</Link></div>}<CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} /><div className={`action-feedback${feedback ? ' visible' : ''}`} aria-live="polite" role="status">{feedback}</div></>
}
