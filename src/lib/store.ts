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
    if (item.qty + delta <= 0) {
      get().removeFromCart(id)
    } else {
      set({ cart: get().cart.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i) })
    }
  },

  cartTotal: () => get().cart.reduce((s, i) => s + i.price * i.qty, 0),
  cartCount: () => get().cart.reduce((s, i) => s + i.qty, 0),
}))

export const products: Product[] = [
  { id:1, name:'Noir Satin Slip', price:289, tag:'new', category:'evening', colors:['#1a1614','#8a5570','#d4b896'], bg:'linear-gradient(160deg,#2d2030,#1a1020)' },
  { id:2, name:'Blush Linen Midi', price:195, oldPrice:260, tag:'sale', category:'casual', colors:['#e8c4b8','#d4a080','#f3ede3'], bg:'linear-gradient(160deg,#e8d0c0,#d4b090)' },
  { id:3, name:'Celestial Wrap', price:340, tag:'new', category:'formal', colors:['#2d3f5a','#4a6080','#b5c4c1'], bg:'linear-gradient(160deg,#1a2535,#2d3f5a)' },
  { id:4, name:'Garden Party Floral', price:220, category:'casual', colors:['#c4849a','#e8c4b8','#8a5570'], bg:'linear-gradient(160deg,#f0d8d0,#d4a8a8)' },
  { id:5, name:'Velvet Reverie Gown', price:520, oldPrice:680, tag:'sale', category:'evening', colors:['#4a1520','#8a2030','#c4506a'], bg:'linear-gradient(160deg,#3a1020,#5a1a30)' },
  { id:6, name:'Caramel Sundress', price:175, category:'casual', colors:['#d4a060','#b4806a','#f0d0a0'], bg:'linear-gradient(160deg,#f0d0a0,#d4a870)' },
  { id:7, name:'Midnight Asymmetric', price:395, tag:'new', category:'evening', colors:['#1a1614','#3a2825','#c9a96e'], bg:'linear-gradient(160deg,#0a0808,#1a1210)' },
  { id:8, name:'Ivory Broderie Dress', price:268, oldPrice:320, tag:'sale', category:'formal', colors:['#f3ede3','#e8d8c8','#c9a96e'], bg:'linear-gradient(160deg,#faf7f2,#f0e8d8)' },
]
