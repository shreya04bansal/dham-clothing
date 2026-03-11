'use client'
import { useState } from 'react'
import { useStore, Product } from '@/lib/store'
import { Heart, Star } from 'lucide-react'
import Link from 'next/link'

export default function ProductCard({ product: p }: { product: Product }) {
  const { addToCart, openCart, toggleWishlist, isWishlisted } = useStore()
  const [hovered, setHovered] = useState(false)

  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', marginBottom: '1rem' }}>
        <Link href={`/product/${p.id}`}>
          <div style={{ width: '100%', height: '100%', background: p.bg, transition: 'transform 0.7s cubic-bezier(.23,1,.32,1)', transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
        </Link>
        {p.tag && (
          <div style={{ position: 'absolute', top: '0.9rem', left: '0.9rem', background: p.tag === 'new' ? 'var(--ink)' : p.tag === 'limited' ? 'var(--maroon)' : '#6B1D1D', color: 'var(--cream)', fontSize: '0.55rem', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '0.28rem 0.6rem' }}>
            {p.tag === 'new' ? 'New In' : p.tag === 'limited' ? 'Limited' : 'Sale'}
          </div>
        )}
        <button onClick={() => toggleWishlist(p.id)} style={{ position: 'absolute', top: '0.9rem', right: '0.9rem', background: 'rgba(245,239,224,0.9)', border: 'none', cursor: 'pointer', width: '34px', height: '34px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: hovered ? 'scale(1)' : 'scale(0)', transition: 'transform 0.2s' }}>
          <Heart size={14} strokeWidth={1.5} fill={isWishlisted(p.id) ? '#6B1D1D' : 'none'} color={isWishlisted(p.id) ? '#6B1D1D' : 'var(--ink)'} />
        </button>
        <button onClick={() => { addToCart(p); openCart() }} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(28,28,28,0.9)', color: 'var(--cream)', border: 'none', cursor: 'pointer', padding: '0.75rem', fontFamily: 'var(--font-sans)', fontSize: '0.65rem', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', transform: hovered ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 0.4s var(--transition)' }}>
          Quick Add
        </button>
      </div>
      <Link href={`/product/${p.id}`}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', fontWeight: 400, marginBottom: '0.3rem', color: 'var(--ink)' }}>{p.name}</div>
      </Link>
      {p.rating && (
        <div style={{ display: 'flex', gap: '1px', marginBottom: '0.3rem' }}>
          {[1,2,3,4,5].map(s => <Star key={s} size={10} strokeWidth={0} fill={s <= Math.round(p.rating!) ? 'var(--gold)' : 'var(--muted-light)'} />)}
        </div>
      )}
      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>₹{p.price.toLocaleString('en-IN')}</span>
        {p.oldPrice && <span style={{ fontSize: '0.75rem', color: 'var(--muted)', textDecoration: 'line-through' }}>₹{p.oldPrice.toLocaleString('en-IN')}</span>}
      </div>
    </div>
  )
}
