import React, { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react'
import { SEED_PRODUCTS, COUPONS, FREE_SHIP } from './data/seed.js'

const KEY = 'bq_state_v1'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null } }
const initial = () => {
  const s = load()
  return { products: s?.products || SEED_PRODUCTS, cart: s?.cart || [], wishlist: s?.wishlist || [], orders: s?.orders || [], coupon: s?.coupon || null, coupons: s?.coupons || COUPONS }
}
const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

export const stockOf = (p, colour, size) => p.variants.find(v => v.colour === colour)?.sizes[size] ?? 0
export const totalStock = p => p.variants.reduce((a, v) => a + Object.values(v.sizes).reduce((x, y) => x + (+y || 0), 0), 0)
export const inr = n => '₹' + Math.round(n).toLocaleString('en-IN')

function reducer(s, a) {
  switch (a.type) {
    case 'add': {
      const { pid, colour, size, qty } = a
      const p = s.products.find(x => x.id === pid); const max = stockOf(p, colour, size)
      const i = s.cart.findIndex(l => l.pid === pid && l.colour === colour && l.size === size)
      const cart = [...s.cart]
      if (i >= 0) cart[i] = { ...cart[i], qty: Math.min(max, cart[i].qty + qty) }
      else cart.push({ pid, colour, size, qty: Math.min(max, qty) })
      return { ...s, cart }
    }
    case 'qty': return { ...s, cart: s.cart.map((l, i) => i === a.i ? { ...l, qty: Math.max(1, Math.min(stockOf(s.products.find(p => p.id === l.pid), l.colour, l.size), a.qty)) } : l) }
    case 'remove': return { ...s, cart: s.cart.filter((_, i) => i !== a.i) }
    case 'wish': return { ...s, wishlist: s.wishlist.includes(a.pid) ? s.wishlist.filter(x => x !== a.pid) : [...s.wishlist, a.pid] }
    case 'coupon': return { ...s, coupon: a.code }
    case 'saveProduct': return { ...s, products: s.products.some(p => p.id === a.p.id) ? s.products.map(p => p.id === a.p.id ? a.p : p) : [...s.products, a.p] }
    case 'deleteProduct': return { ...s, products: s.products.filter(p => p.id !== a.id), cart: s.cart.filter(l => l.pid !== a.id), wishlist: s.wishlist.filter(x => x !== a.id) }
    case 'placeOrder': {
      // decrement stock for each line
      const products = s.products.map(p => {
        const lines = s.cart.filter(l => l.pid === p.id); if (!lines.length) return p
        return { ...p, variants: p.variants.map(v => ({ ...v, sizes: { ...v.sizes, ...Object.fromEntries(lines.filter(l => l.colour === v.colour).map(l => [l.size, Math.max(0, v.sizes[l.size] - l.qty)])) } })) }
      })
      return { ...s, products, orders: [a.order, ...s.orders], cart: [], coupon: null }
    }
    case 'orderStatus': return { ...s, orders: s.orders.map(o => o.id === a.id ? { ...o, status: a.status } : o) }
    case 'addCoupon': return { ...s, coupons: [...s.coupons, a.c] }
    case 'delCoupon': return { ...s, coupons: s.coupons.filter(c => c.code !== a.code) }
    case 'reset': return { products: SEED_PRODUCTS, cart: [], wishlist: [], orders: [], coupon: null, coupons: COUPONS }
    default: return s
  }
}

export function StoreProvider({ children }) {
  const [s, dispatch] = useReducer(reducer, null, initial)
  const [bagOpen, setBagOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [bump, setBump] = useState(0)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch {} }, [s])
  const notify = useCallback(msg => { setToast({ msg, k: Date.now() }) }, [])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2600); return () => clearTimeout(t) }, [toast])

  const visible = useMemo(() => s.products.filter(p => !p.hidden), [s.products])
  const lines = useMemo(() => s.cart.map((l, i) => ({ ...l, i, p: s.products.find(p => p.id === l.pid) })).filter(l => l.p), [s.cart, s.products])
  const subtotal = lines.reduce((a, l) => a + l.p.price * l.qty, 0)
  const mrpTotal = lines.reduce((a, l) => a + l.p.mrp * l.qty, 0)
  const cp = s.coupons.find(c => c.code === s.coupon)
  const couponOff = cp ? (cp.pct ? Math.round(subtotal * cp.pct / 100) : Math.min(cp.flat || 0, subtotal)) : 0
  const count = lines.reduce((a, l) => a + l.qty, 0)
  const api = {
    ...s, visible, lines, subtotal, mrpTotal, couponOff, count, freeShip: FREE_SHIP, dispatch, bagOpen, setBagOpen, searchOpen, setSearchOpen, toast, notify, bump,
    add(pid, colour, size, qty = 1) { const p = s.products.find(x => x.id === pid); if (stockOf(p, colour, size) < 1) { notify('That size is out of stock'); return false } dispatch({ type: 'add', pid, colour, size, qty }); setBump(b => b + 1); setBagOpen(true); return true },
    toggleWish(pid) { dispatch({ type: 'wish', pid }); notify(s.wishlist.includes(pid) ? 'Removed from wishlist' : 'Saved to wishlist') },
    applyCoupon(code) { const c = s.coupons.find(c => c.code === code.trim().toUpperCase()); if (!c) return false; dispatch({ type: 'coupon', code: c.code }); return true },
  }
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}
