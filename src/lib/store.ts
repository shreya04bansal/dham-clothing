import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Product {
  id: number
  name: string
  price: number
  oldPrice?: number
  tag?: 'new' | 'sale' | 'limited'
  category: string
  colors: string[]
  bg: string
  fabric?: string
  description?: string
  sizes?: string[]
  rating?: number
  reviews?: number
  care?: string[]
}

export interface CartItem extends Product {
  qty: number
  size: string
  color?: string
}

interface StoreState {
  cart: CartItem[]
  wishlist: number[]
  cartOpen: boolean
  searchOpen: boolean
  toast: string | null
  searchQuery: string

  openCart: () => void
  closeCart: () => void
  openSearch: () => void
  closeSearch: () => void
  setSearchQuery: (q: string) => void

  addToCart: (product: Product, size?: string, color?: string) => void
  removeFromCart: (id: number, size: string) => void
  changeQty: (id: number, size: string, delta: number) => void
  clearCart: () => void
  cartTotal: () => number
  cartCount: () => number

  toggleWishlist: (id: number) => void
  isWishlisted: (id: number) => boolean
  wishlistCount: () => number

  showToast: (msg: string) => void
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      cartOpen: false,
      searchOpen: false,
      toast: null,
      searchQuery: '',

      openCart: () => set({ cartOpen: true }),
      closeCart: () => set({ cartOpen: false }),
      openSearch: () => set({ searchOpen: true }),
      closeSearch: () => set({ searchOpen: false, searchQuery: '' }),
      setSearchQuery: (q) => set({ searchQuery: q }),

      addToCart: (product, size = 'M', color) => {
        const existing = get().cart.find(i => i.id === product.id && i.size === size)
        if (existing) {
          set({ cart: get().cart.map(i =>
            i.id === product.id && i.size === size ? { ...i, qty: i.qty + 1 } : i
          )})
        } else {
          set({ cart: [...get().cart, { ...product, qty: 1, size, color }] })
        }
        get().showToast(`${product.name} added to cart`)
      },

      removeFromCart: (id, size) =>
        set({ cart: get().cart.filter(i => !(i.id === id && i.size === size)) }),

      changeQty: (id, size, delta) => {
        const item = get().cart.find(i => i.id === id && i.size === size)
        if (!item) return
        if (item.qty + delta <= 0) {
          get().removeFromCart(id, size)
        } else {
          set({ cart: get().cart.map(i =>
            i.id === id && i.size === size ? { ...i, qty: i.qty + delta } : i
          )})
        }
      },

      clearCart: () => set({ cart: [] }),
      cartTotal: () => get().cart.reduce((s, i) => s + i.price * i.qty, 0),
      cartCount: () => get().cart.reduce((s, i) => s + i.qty, 0),

      toggleWishlist: (id) => {
        const wl = get().wishlist
        if (wl.includes(id)) {
          set({ wishlist: wl.filter(w => w !== id) })
          get().showToast('Removed from wishlist')
        } else {
          set({ wishlist: [...wl, id] })
          get().showToast('Added to wishlist ♥')
        }
      },
      isWishlisted: (id) => get().wishlist.includes(id),
      wishlistCount: () => get().wishlist.length,

      showToast: (msg) => {
        set({ toast: msg })
        setTimeout(() => set({ toast: null }), 2800)
      },
    }),
    {
      name: 'dham-store',
      partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist }),
    }
  )
)

export const products: Product[] = [
  {
    id: 1,
    name: 'Gulbahar Anarkali',
    price: 12500,
    tag: 'new',
    category: 'festive',
    fabric: 'Pure Georgette',
    description: 'A breathtaking Anarkali crafted in pure georgette with intricate zari embroidery. The flared silhouette and rich maroon hue make it perfect for festive celebrations.',
    colors: ['#6B1D1D', '#C9933A', '#1C1C1C'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    bg: 'linear-gradient(160deg,#6B1D1D,#3a0e0e)',
    rating: 4.8, reviews: 124,
    care: ['Dry clean only', 'Store in muslin bag', 'Iron on reverse at low heat'],
  },
  {
    id: 2,
    name: 'Chandni Sharara Set',
    price: 18900,
    oldPrice: 24000,
    tag: 'sale',
    category: 'wedding',
    fabric: 'Banarasi Silk',
    description: 'Woven on traditional handlooms in Varanasi, this Sharara set features authentic Banarasi motifs in silver zari. A timeless piece for the modern bride.',
    colors: ['#F5EFE0', '#C9933A', '#8B7355'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    bg: 'linear-gradient(160deg,#e8dcc8,#c9b896)',
    rating: 4.9, reviews: 87,
    care: ['Dry clean only', 'Do not wring', 'Avoid direct sunlight'],
  },
  {
    id: 3,
    name: 'Raat Rani Gown',
    price: 24500,
    tag: 'new',
    category: 'evening',
    fabric: 'Velvet & Zari',
    description: 'Midnight velvet meets golden zari in this floor-length gown. The deep V-back and train make it an unforgettable statement for evening events.',
    colors: ['#1C1C1C', '#C9933A', '#6B1D1D'],
    sizes: ['XS', 'S', 'M', 'L'],
    bg: 'linear-gradient(160deg,#1a1010,#2d1515)',
    rating: 5.0, reviews: 43,
    care: ['Dry clean only', 'Handle with care', 'Store flat'],
  },
  {
    id: 4,
    name: 'Safeda Kurta Dress',
    price: 6800,
    category: 'daily',
    fabric: 'Chanderi Cotton',
    description: 'Effortless daywear in handwoven Chanderi cotton. The subtle sheen and airy fabric make this kurta dress your go-to for both office and weekend outings.',
    colors: ['#F5EFE0', '#D4C5A9', '#8B7355'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    bg: 'linear-gradient(160deg,#f5efe0,#e0d5c0)',
    rating: 4.6, reviews: 201,
    care: ['Machine wash cold', 'Gentle cycle', 'Line dry'],
  },
  {
    id: 5,
    name: 'Zaffran Indo-Western',
    price: 15900,
    oldPrice: 19500,
    tag: 'sale',
    category: 'indo-western',
    fabric: 'Raw Silk',
    description: 'A fusion silhouette that bridges Indian craft with western tailoring. Raw silk blazer-kurta paired with cigarette pants — boardroom to banquet.',
    colors: ['#C9933A', '#8B5E1A', '#F5EFE0'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    bg: 'linear-gradient(160deg,#8B5E1A,#5a3a0a)',
    rating: 4.7, reviews: 156,
    care: ['Dry clean recommended', 'Cool iron', 'Steam to remove creases'],
  },
  {
    id: 6,
    name: 'Gulabi Lehenga Set',
    price: 32000,
    tag: 'new',
    category: 'wedding',
    fabric: 'Tissue Silk',
    description: 'A dreamy blush lehenga in tissue silk with hand-embroidered floral motifs. Each piece takes 40+ hours of artisan work. Limited edition.',
    colors: ['#D4819A', '#C9933A', '#F5EFE0'],
    sizes: ['XS', 'S', 'M', 'L'],
    bg: 'linear-gradient(160deg,#c4708a,#8a3a55)',
    rating: 4.9, reviews: 62,
    care: ['Dry clean only', 'Store in garment bag', 'Avoid perfume contact'],
  },
  {
    id: 7,
    name: 'Neeli Kaftan Dress',
    price: 8500,
    category: 'daily',
    fabric: 'Mulmul Cotton',
    description: 'Hand block-printed mulmul kaftan in indigo. Inspired by Rajasthani dabu prints, this breezy silhouette is perfect for summer days and coastal getaways.',
    colors: ['#1a3a5c', '#2d5a8a', '#C9933A'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bg: 'linear-gradient(160deg,#1a3a5c,#0d2035)',
    rating: 4.5, reviews: 178,
    care: ['Hand wash cold', 'Do not bleach', 'Dry in shade'],
  },
  {
    id: 8,
    name: 'Shahi Palazzo Set',
    price: 11200,
    oldPrice: 14000,
    tag: 'sale',
    category: 'festive',
    fabric: 'Organza',
    description: 'Sheer organza palazzo set with delicate mirror work. The dramatic wide-leg silhouette and jewel-toned purple make this a festive season essential.',
    colors: ['#4a1a5c', '#7a3a8a', '#C9933A'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    bg: 'linear-gradient(160deg,#4a1a5c,#2d0d3a)',
    rating: 4.6, reviews: 93,
    care: ['Dry clean only', 'Iron on low with cloth', 'Store away from moisture'],
  },
  {
    id: 9,
    name: 'Mehndi Coord Set',
    price: 9800,
    tag: 'new',
    category: 'festive',
    fabric: 'Linen Blend',
    description: 'Earthy sage and gold coord set in a linen blend. Relaxed fit with subtle chikankari embroidery — perfect for Mehndi ceremonies and casual festive events.',
    colors: ['#5a7a3a', '#C9933A', '#F5EFE0'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    bg: 'linear-gradient(160deg,#4a6a2a,#2d4a15)',
    rating: 4.7, reviews: 48,
    care: ['Machine wash cold', 'Gentle cycle', 'Line dry in shade'],
  },
  {
    id: 10,
    name: 'Rani Embroidered Kurta',
    price: 7200,
    category: 'daily',
    fabric: 'Pure Cotton',
    description: 'A classic A-line kurta in pure cotton with Kashmiri-inspired embroidery on the neckline. Pairs beautifully with straight pants or denim.',
    colors: ['#8B1D6B', '#C9933A', '#F5EFE0'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    bg: 'linear-gradient(160deg,#7a1560,#4a0d3a)',
    rating: 4.4, reviews: 312,
    care: ['Machine wash cold', 'Do not tumble dry', 'Warm iron'],
  },
  {
    id: 11,
    name: 'Amber Dhoti Pants Set',
    price: 13500,
    tag: 'new',
    category: 'indo-western',
    fabric: 'Crepe Silk',
    description: 'Contemporary dhoti pants with a structured crop top in amber crepe silk. A bold indo-western statement that transitions from day to evening effortlessly.',
    colors: ['#C9933A', '#8B5E1A', '#1C1C1C'],
    sizes: ['XS', 'S', 'M', 'L'],
    bg: 'linear-gradient(160deg,#C9933A,#6B4A10)',
    rating: 4.8, reviews: 71,
    care: ['Dry clean recommended', 'Store on hanger', 'Cool iron only'],
  },
  {
    id: 12,
    name: 'Ivory Bridal Lehenga',
    price: 48000,
    tag: 'limited',
    category: 'wedding',
    fabric: 'Pure Kanjivaram',
    description: 'A once-in-a-lifetime piece. Hand-woven Kanjivaram silk lehenga with 60+ hours of zardosi embroidery. Made to order. Limited to 10 pieces per season.',
    colors: ['#F5EFE0', '#C9933A', '#D4C5A9'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    bg: 'linear-gradient(160deg,#e8dcc8,#d4c090)',
    rating: 5.0, reviews: 18,
    care: ['Dry clean only', 'Store in saree bag with silica gel', 'Handle with gloves'],
  },
]

export const categories = [
  { slug: 'festive', label: 'Festive Wear', bg: 'linear-gradient(160deg,#6B1D1D,#3a0e0e)' },
  { slug: 'wedding', label: 'Wedding Edit', bg: 'linear-gradient(160deg,#C9933A,#8B5E1A)' },
  { slug: 'indo-western', label: 'Indo-Western', bg: 'linear-gradient(160deg,#1a3a5c,#0d2035)' },
  { slug: 'daily', label: 'Daily Luxe', bg: 'linear-gradient(160deg,#4a1a5c,#2d0d3a)' },
  { slug: 'evening', label: 'Evening Wear', bg: 'linear-gradient(160deg,#1a1010,#2d1515)' },
]

export const COUPONS: Record<string, number> = {
  'DHAM10': 10,
  'DHAM20': 20,
  'NEWUSER': 15,
  'FESTIVE25': 25,
  'WEDDING30': 30,
}

export const COUPONS: Record<string, number> = {
  'DHAM10': 10,
  'DHAM20': 20,
  'NEWUSER': 15,
  'FESTIVE25': 25,
  'WEDDING30': 30,
}

export const COUPONS: Record<string, number> = {
  'DHAM10': 10,
  'DHAM20': 20,
  'NEWUSER': 15,
  'FESTIVE25': 25,
  'WEDDING30': 30,
}
}
