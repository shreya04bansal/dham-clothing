'use client'
import { useStore, products } from '@/lib/store'
import ProductCard from '@/components/ProductCard'
import { Heart } from 'lucide-react'
import Link from 'next/link'

export default function WishlistPage() {
  const { wishlist } = useStore()
  const wishlisted = products.filter(p => wishlist.includes(p.id))

  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)', padding: 'calc(var(--nav-h) + 3rem) 2.5rem 4rem' }}>
      <p className="label" style={{ marginBottom: '0.5rem' }}>Your Wishlist</p>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, marginBottom: '0.5rem' }}>
        Saved <em style={{ color: 'var(--maroon)' }}>pieces</em>
      </h1>
      <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '3rem' }}>{wishlisted.length} {wishlisted.length === 1 ? 'item' : 'items'}</p>

      {wishlisted.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '5rem 0' }}>
          <Heart size={52} style={{ margin: '0 auto 1.2rem', opacity: 0.15, display: 'block' }} strokeWidth={1} />
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 300, color: 'var(--muted)', marginBottom: '0.5rem' }}>Your wishlist is empty</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '2rem' }}>Save pieces you love</p>
          <Link href="/#shop" className="btn btn-dark" style={{ fontSize: '0.65rem' }}>Explore Collection</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '2.5rem' }}>
          {wishlisted.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  )
}
