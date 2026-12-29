import { services } from '../../data/business'

export type CartEntry = { serviceId: string; priceId: string }
const storageKey = 'eonsalon-appointment-basket-v1'
export const cartChangedEvent = 'eonsalon:cart-changed'

export function readCart(): CartEntry[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    if (!Array.isArray(value)) return []
    return value.filter((entry): entry is CartEntry => Boolean(entry && typeof entry.serviceId === 'string' && typeof entry.priceId === 'string'))
  } catch { return [] }
}

function writeCart(entries: CartEntry[]) {
  localStorage.setItem(storageKey, JSON.stringify(entries))
  window.dispatchEvent(new CustomEvent(cartChangedEvent))
}

export function addToCart(entry: CartEntry) {
  const service = services.find((item) => item.id === entry.serviceId)
  if (!service?.pricing.some((price) => price.id === entry.priceId)) return
  const current = readCart()
  if (current.some((item) => item.serviceId === entry.serviceId && item.priceId === entry.priceId)) return
  writeCart([...current, entry])
}

export function removeFromCart(entry: CartEntry) {
  writeCart(readCart().filter((item) => item.serviceId !== entry.serviceId || item.priceId !== entry.priceId))
}

export function clearCart() { writeCart([]) }
