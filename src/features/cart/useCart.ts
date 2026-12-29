import { useEffect, useState } from 'react'
import { cartChangedEvent, readCart, type CartEntry } from './cart'

export function useCart(): CartEntry[] {
  const [entries, setEntries] = useState<CartEntry[]>(readCart)
  useEffect(() => {
    const refresh = () => setEntries(readCart())
    window.addEventListener(cartChangedEvent, refresh)
    window.addEventListener('storage', refresh)
    return () => { window.removeEventListener(cartChangedEvent, refresh); window.removeEventListener('storage', refresh) }
  }, [])
  return entries
}
