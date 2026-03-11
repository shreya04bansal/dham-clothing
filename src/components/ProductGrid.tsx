'use client'
import { useState } from 'react'
import { useStore, products } from '@/lib/store'
import { Heart, Star } from 'lucide-react'
import Link from 'next/link'

const filters = ['All', 'New', 'Sale', 'Festive', 'Wedding', 'Indo-Western', 'Daily', 'Evening']

export default function ProductGrid({ limit }: { limit?: number }) {
  const { addToCart, openCart, toggleWishlist, isWishlisted } = useStore()
  const [active, setActive] = useState('All')
  const [hovered, setHovered] = useState<number | null>(null)

  const filtered = products.filter(p => {
    if (active === 'All') return true
    if (active === 'New') return p.tag === 'new'
    if (active === 'Sale') return p.tag === 'sale'
    return p.category === active.toLowerCase()
  }).slice(0, limit)

  return (
    <section id="shop" style={{ padding: '6rem 2rem', background: '#faf7f2' }}>
      <div style={{ marginBottom: '1rem' }}>
        <p className="label" style={{ marginBottom: '0.5rem' }}>Our Collection</p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300 }}>
          New <em style={{ fontStyle: 'italic', color: 'var(--maroon)' }}>arrivals</em>
        </h2>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex', gap: 0, marginBottom: '3rem',
        borderBottom: '1px solid var(--border)',
        overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        {filters.map(f => (
          <button key={f} onClick={() => setActive(f)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '0.8rem 1.2rem',
            fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase',
            color: active === f ? 'var(--ink)' : 'var(--muted)',
            borderBottom: active === f ? '2px solid var(--gold)' : '2px solid transparent',
            marginBottom: '-1px', whiteSpace: 'nowrap',
            transition: 'color 0.25s',
          }}>{f}</button>
        ))}
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '2rem',
      }}>
        {filtered.map(p => (
          <div key={p.id}
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Image Box */}
            <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', marginBottom: '1rem' }}>
              <Link href={`/product/${p.id}`}>
                <div style={{
                  width: '100%', height: '100%',
                  background: p.bg,
                  transition: 'transform 0.7s cubic-bezier(.23,1,.32,1)',
                  transform: hovered === p.id ? 'scale(1.06)' : 'scale(1)',
                }} />
              </Link>

              {/* Tag */}
              {p.tag && (
                <div style={{
                  position: 'absolute', top: '0.9rem', left: '0.9rem',
                  background: p.tag === 'new' ? 'var(--ink)' : p.tag === 'limited' ? 'var(--maroon)' : '#6B1D1D',
                  color: 'var(--cream)', fontSize: '0.55rem', fontWeight: 500,
                  letterSpacing: '0.14em', textTransform: 'uppercase',
                  padding: '0.28rem 0.6rem',
                }}>
                  {p.tag === 'new' ? 'New In' : p.tag === 'limited' ? 'Limited' : 'Sale'}
                </div>
              )}

              {/* Wishlist */}
              <button
                onClick={() => toggleWishlist(p.id)}
                style={{
                  position: 'absolute', top: '0.9rem', right: '0.9rem',
                  background: 'rgba(245,239,224,0.9)',
                  border: 'none', cursor: 'pointer',
                  width: '34px', height: '34px', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'transform 0.2s',
                  transform: hovered === p.id ? 'scale(1)' : 'scale(0)',
                }}
              >
                <Heart size={14} strokeWidth={1.5}
                  fill={isWishlisted(p.id) ? '#6B1D1D' : 'none'}
                  color={isWishlisted(p.id) ? '#6B1D1D' : 'var(--ink)'}
                />
              </button>

              {/* Fabric */}
              {p.fabric && (
                <div style={{
                  position: 'absolute', bottom: hovered === p.id ? '3.5rem' : '0.8rem', left: '0.8rem',
                  background: 'rgba(245,239,224,0.92)',
                  color: 'var(--ink)', fontSize: '0.56rem',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  padding: '0.22rem 0.5rem',
                  transition: 'bottom 0.4s var(--transition)',
                }}>{p.fabric}</div>
              )}

              {/* Add to Cart overlay */}
              <button
                onClick={() => { addToCart(p); openCart() }}
                style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  background: 'rgba(28,28,28,0.9)', color: 'var(--cream)',
                  border: 'none', cursor: 'pointer',
                  padding: '0.75rem',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.65rem', fontWeight: 400,
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  transform: hovered === p.id ? 'translateY(0)' : 'translateY(100%)',
                  transition: 'transform 0.4s var(--transition)',
                }}
              >Quick Add — M</button>
            </div>

            {/* Info */}
            <Link href={`/product/${p.id}`}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', fontWeight: 400, marginBottom: '0.3rem', color: 'var(--ink)' }}>
                {p.name}
              </div>
            </Link>

            {/* Rating */}
            {p.rating && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.4rem' }}>
                <div style={{ display: 'flex', gap: '1px' }}>
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={10} strokeWidth={0}
                      fill={s <= Math.round(p.rating!) ? 'var(--gold)' : 'var(--muted-light)'}
                    />
                  ))}
                </div>
                <span style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>({p.reviews})</span>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.7rem', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--ink)' }}>₹{p.price.toLocaleString('en-IN')}</span>
              {p.oldPrice && <span style={{ fontSize: '0.75rem', color: 'var(--muted)', textDecoration: 'line-through' }}>₹{p.oldPrice.toLocaleString('en-IN')}</span>}
              {p.oldPrice && <span style={{ fontSize: '0.62rem', color: 'var(--maroon)', fontWeight: 500 }}>
                {Math.round((1 - p.price / p.oldPrice) * 100)}% off
              </span>}
            </div>

            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {p.colors.map((c, i) => (
                <div key={i} style={{
                  width: '12px', height: '12px', borderRadius: '50%',
                  background: c, border: '1px solid var(--border)',
                }} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {limit && (
        <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
          <Link href="/collections/all" className="btn btn-outline">View All Pieces</Link>
        </div>
      )}
    </section>
  )
}
