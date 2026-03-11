import { create } from 'zustand'

export interface Product {
  id: number
  name: string
  price: number
  oldPrice?: number
  tag?: string
  category: string
  colors: string[]
  bg: string
  fabric?: string
}

export interface CartItem extends Product {
  qty: number
  size: string
}

interface StoreState {
  cart: CartItem[]
  cartOpen: boolean
  openCart: () => void
  closeCart: () => void
  addToCart: (product: Product, size?: string) => void
  removeFromCart: (id: number) => void
  changeQty: (id: number, delta: number) => void
  cartTotal: () => number
  cartCount: () => number
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  cartOpen: false,
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),

  addToCart: (product, size = 'M') => {
    const existing = get().cart.find(i => i.id === product.id)
    if (existing) {
      set({ cart: get().cart.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) })
    } else {
      set({ cart: [...get().cart, { ...product, qty: 1, size }] })
    }
  },

  removeFromCart: (id) => set({ cart: get().cart.filter(i => i.id !== id) }),

  changeQty: (id, delta) => {
    const item = get().cart.find(i => i.id === id)
    if (!item) return
    if (item.qty + delta <= 0) get().removeFromCart(id)
    else set({ cart: get().cart.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i) })
  },

  cartTotal: () => get().cart.reduce((s, i) => s + i.price * i.qty, 0),
  cartCount: () => get().cart.reduce((s, i) => s + i.qty, 0),
}))

export const products: Product[] = [
  {
    id: 1,
    name: 'Gulbahar Anarkali',
    price: 12500,
    tag: 'new',
    category: 'festive',
    fabric: 'Pure Georgette',
    colors: ['#6B1D1D', '#C9933A', '#1C1C1C'],
    bg: 'linear-gradient(160deg,#6B1D1D,#3a0e0e)'
  },
  {
    id: 2,
    name: 'Chandni Sharara Set',
    price: 18900,
    oldPrice: 24000,
    tag: 'sale',
    category: 'wedding',
    fabric: 'Banarasi Silk',
    colors: ['#F5EFE0', '#C9933A', '#8B7355'],
    bg: 'linear-gradient(160deg,#e8dcc8,#c9b896)'
  },
  {
    id: 3,
    name: 'Raat Rani Gown',
    price: 24500,
    tag: 'new',
    category: 'evening',
    fabric: 'Velvet & Zari',
    colors: ['#1C1C1C', '#C9933A', '#6B1D1D'],
    bg: 'linear-gradient(160deg,#1a1010,#2d1515)'
  },
  {
    id: 4,
    name: 'Safeda Kurta Dress',
    price: 6800,
    category: 'daily',
    fabric: 'Chanderi Cotton',
    colors: ['#F5EFE0', '#D4C5A9', '#8B7355'],
    bg: 'linear-gradient(160deg,#f5efe0,#e0d5c0)'
  },
  {
    id: 5,
    name: 'Zaffran Indo-Western',
    price: 15900,
    oldPrice: 19500,
    tag: 'sale',
    category: 'indo-western',
    fabric: 'Raw Silk',
    colors: ['#C9933A', '#8B5E1A', '#F5EFE0'],
    bg: 'linear-gradient(160deg,#8B5E1A,#5a3a0a)'
  },
  {
    id: 6,
    name: 'Gulabi Lehenga Set',
    price: 32000,
    tag: 'new',
    category: 'wedding',
    fabric: 'Tissue Silk',
    colors: ['#D4819A', '#C9933A', '#F5EFE0'],
    bg: 'linear-gradient(160deg,#c4708a,#8a3a55)'
  },
  {
    id: 7,
    name: 'Neeli Kaftan Dress',
    price: 8500,
    category: 'daily',
    fabric: 'Mulmul Cotton',
    colors: ['#1a3a5c', '#2d5a8a', '#C9933A'],
    bg: 'linear-gradient(160deg,#1a3a5c,#0d2035)'
  },
  {
    id: 8,
    name: 'Shahi Palazzo Set',
    price: 11200,
    oldPrice: 14000,
    tag: 'sale',
    category: 'festive',
    fabric: 'Organza',
    colors: ['#4a1a5c', '#7a3a8a', '#C9933A'],
    bg: 'linear-gradient(160deg,#4a1a5c,#2d0d3a)'
  },
]
