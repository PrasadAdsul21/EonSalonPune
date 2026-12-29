import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { business, categories, services } from '../../data/business'
import { useCart } from '../cart/useCart'
import { addToCart, removeFromCart, type CartEntry } from '../cart/cart'

type FormState = { name: string; mobile: string; serviceId: string; priceId: string; date: string; time: string; note: string }
const today = () => { const date = new Date(); date.setMinutes(date.getMinutes() - date.getTimezoneOffset()); return date.toISOString().slice(0, 10) }
const money = (value: number) => value.toLocaleString('en-IN')

function serviceName(entry: CartEntry) {
  const service = services.find((item) => item.id === entry.serviceId)
  const price = service?.pricing.find((item) => item.id === entry.priceId)
  return service ? `${service.name}${price?.label ? ` — ${price.label}` : ''}` : 'Selected service'
}

export function AppointmentPage() {
  const location = useLocation()
  const cart = useCart()
  const params = new URLSearchParams(location.search)
  const initialService = params.get('service') ?? ''
  const [form, setForm] = useState<FormState>({ name: '', mobile: '', serviceId: initialService, priceId: params.get('variant') ?? '', date: '', time: '', note: '' })
  const [error, setError] = useState('')
  const [messagePreview, setMessagePreview] = useState('')
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    const next = new URLSearchParams(location.search)
    if (next.get('service')) setForm((old) => ({ ...old, serviceId: next.get('service') ?? '', priceId: next.get('variant') ?? '' }))
  }, [location.search])
  const service = services.find((item) => item.id === form.serviceId)
  const lines = useMemo(() => cart.map((entry) => ({ entry, service: services.find((item) => item.id === entry.serviceId), price: services.find((item) => item.id === entry.serviceId)?.pricing.find((item) => item.id === entry.priceId) })).filter((line) => line.service && line.price), [cart])
  const sendEnabled = Boolean(business.whatsappConfirmed && /^\d{8,15}$/.test(business.whatsappNumber))
  const changeService = (serviceId: string) => {
    const next = services.find((item) => item.id === serviceId)
    setForm((old) => ({ ...old, serviceId, priceId: next?.pricing.length === 1 ? next.pricing[0].id : '' }))
    setMessagePreview('')
  }
  const buildMessage = () => {
    const selected = service ? `${service.name}${form.priceId ? ` — ${service.pricing.find((item) => item.id === form.priceId)?.label ?? ''}` : ''}` : ''
    const requested = lines.map(({ service: item, price }) => `${item?.name}${price?.label ? ` — ${price.label}` : ''}`).join('\n')
    return `Hello Eon Salon, I’d like to enquire about an appointment.\n\nName: ${form.name.trim()}\nMobile: ${form.mobile.trim()}\nServices: ${[...new Set([selected, requested].filter(Boolean))].join('\n')}\nPreferred date: ${form.date}\nPreferred time: ${form.time}${form.note.trim() ? `\nAdditional requirements: ${form.note.trim()}` : ''}\n\nI understand this is an enquiry, not a confirmed reservation. Please contact me to confirm.`
  }
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError('')
    if (form.name.trim().length < 2) return setError('Enter your name (at least 2 characters).')
    if (!/^[+\d()\s-]{8,20}$/.test(form.mobile.trim()) || form.mobile.replace(/\D/g, '').length < 8) return setError('Enter a valid mobile number.')
    if (!service && !lines.length) return setError('Select a service or add a service to your cart.')
    if (service && service.pricing.length > 1 && !service.pricing.some((price) => price.id === form.priceId)) return setError('Choose the service variant you prefer.')
    if (!form.date || form.date < today()) return setError('Choose today or a future preferred date.')
    if (!form.time) return setError('Enter your preferred appointment time.')
    const day = new Date(`${form.date}T12:00:00`).getDay()
    const hours = business.hours.find((item) => item.day === day)
    if (business.hoursConfirmed && (!hours || hours.closed || form.time < hours.open || form.time > hours.close)) return setError('Choose a preferred time within the salon’s operating hours (9:00 AM–10:00 PM).')
    if (service && !lines.some((line) => line.entry.serviceId === service.id && line.entry.priceId === (form.priceId || service.pricing[0]?.id))) addToCart({ serviceId: service.id, priceId: form.priceId || service.pricing[0].id })
    const message = buildMessage()
    setMessagePreview(message)
    if (sendEnabled) window.open(`https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }
  const copyMessage = async () => { try { await navigator.clipboard.writeText(messagePreview); setCopied(true); window.setTimeout(() => setCopied(false), 1400) } catch { setError('Copy is unavailable in this browser. Select and copy the message text instead.') } }
  return <div className="appointment-wrap"><section className="page-intro appointment-intro"><span className="eyebrow">APPOINTMENT ENQUIRY</span><h1>Request a time.<br /><em>We’ll confirm.</em></h1><p>Share your preferred date and time. This is a request only; the salon will contact you to confirm availability.</p></section><div className="appointment-layout"><form className="appointment-form" onSubmit={handleSubmit} noValidate><div className="form-heading"><span className="eyebrow">YOUR DETAILS</span><span className="required-note">* Required</span></div><label htmlFor="customer-name">Customer name <span>*</span><input id="customer-name" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label><label htmlFor="customer-mobile">Mobile number <span>*</span><input id="customer-mobile" type="tel" autoComplete="tel" inputMode="tel" value={form.mobile} onChange={(event) => setForm({ ...form, mobile: event.target.value })} required /></label><label htmlFor="service-select">Selected service <span>*</span><select id="service-select" value={form.serviceId} onChange={(event) => changeService(event.target.value)} required><option value="">Choose a service</option>{categories.map((category) => <optgroup key={category.id} label={category.label}>{services.filter((item) => item.category === category.id).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</optgroup>)}</select></label>{service && service.pricing.length > 1 && <label htmlFor="variant-select">Service variant <span>*</span><select id="variant-select" value={form.priceId} onChange={(event) => setForm({ ...form, priceId: event.target.value })} required><option value="">Choose a variant</option>{service.pricing.map((price) => <option key={price.id} value={price.id}>{price.label} — {money(price.amount)}</option>)}</select></label>}<div className="form-two"><label htmlFor="preferred-date">Preferred date <span>*</span><input id="preferred-date" type="date" min={today()} value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} required /></label><label htmlFor="preferred-time">Preferred time <span>*</span><input id="preferred-time" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} required /><small>Within stated operating hours; the salon still confirms availability.</small></label></div><label htmlFor="extra-note">Additional requirements <span className="optional">(optional)</span><textarea id="extra-note" rows={4} value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} /></label><div className="form-selection-head"><span className="eyebrow">CART SELECTION</span><Link to="/services">Add another service</Link></div>{lines.length ? <ul className="form-selection">{lines.map(({ entry }) => <li key={`${entry.serviceId}-${entry.priceId}`}><span>{serviceName(entry)}</span><button className="review-edit" type="button" onClick={() => removeFromCart(entry)}>Remove</button></li>)}</ul> : <div className="empty-form-basket">Your cart is empty. You can still enquire about the selected service above.</div>}{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark form-submit" type="submit">{sendEnabled ? 'Review & continue to WhatsApp ↗' : 'Review enquiry details'}</button><p className="privacy-note">No reservation is made by submitting this form. Your preferred date and time are sent as a request for the salon to confirm.</p></form><aside className="appointment-aside"><span className="eyebrow">BEFORE YOU SEND</span><h2>Enquiry, not<br /><em>confirmation.</em></h2><p>{business.enquiryNote}</p>{messagePreview && <div className="enquiry-review"><h3>WhatsApp message preview</h3><pre>{messagePreview}</pre>{sendEnabled ? <a className="button button-dark" href={`https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(messagePreview)}`} target="_blank" rel="noreferrer">Open WhatsApp ↗</a> : <button className="button button-outline" type="button" onClick={copyMessage}>{copied ? 'Copied' : 'Copy enquiry text'}</button>}</div>}<div className="setup-note"><strong>Preferred date and time are requests</strong><span>Real-time availability is not shown. The salon will reply to confirm an appointment.</span></div></aside></div></div>
}
