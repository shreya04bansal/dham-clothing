'use client'
import { useState } from 'react'
import { useStore, products } from '@/lib/store'
import { Heart } from 'lucide-react'

const filters = ['All', 'New', 'Sale', 'Festive', 'Wedding', 'Indo-Western', 'Daily']

export default function ProductGrid() {
  const { addToCart, openCart } = useStore()
  const [active, setActive] = useState('All')
  const [hovered, setHovered] = useState<number | null>(null)

  const filtered = products.filter(p => {
    if (active === 'All') return true
    if (active === 'New') return p.tag === 'new'
    if (active === 'Sale') return p.tag === 'sale'
    return p.category === active.toLowerCase().replace('-', '-')
  })

  const handleAdd = (p: typeof products[0]) => {
    addToCart(p)
    openCart()
  }

  return (
    <section id="shop" style={{ padding: '6rem 2rem', background: '#faf7f2' }}>
      {/* Header */}
      <div style={{ marginBottom: '1rem' }}>
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C9933A', marginBottom: '0.5rem' }}>
          Our Collection
        </p>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300 }}>
          New <em style={{ fontStyle: 'italic', color: '#6B1D1D' }}>arrivals</em>
        </h2>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex', gap: 0, marginBottom: '3rem',
        borderBottom: '1px solid rgba(201,147,58,0.25)',
        overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        {filters.map(f => (
          <button key={f} onClick={() => setActive(f)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '0.8rem 1.3rem',
            fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase',
            color: active === f ? '#1C1C1C' : '#8a7f79',
            borderBottom: active === f ? '2px solid #C9933A' : '2px solid transparent',
            marginBottom: '-1px', whiteSpace: 'nowrap', transition: 'color 0.3s',
          }}>{f}</button>
        ))}
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '1.5rem',
      }}>
        {filtered.map(p => (
          <div
            key={p.id}
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
            style={{ cursor: 'pointer' }}
          >
            {/* Image */}
            <div style={{
              position: 'relative', overflow: 'hidden',
              aspectRatio: '3/4', marginBottom: '1rem',
            }}>
              <div style={{
                width: '100%', height: '100%',
                background: p.bg,
                transition: 'transform 0.7s cubic-bezier(.23,1,.32,1)',
                transform: hovered === p.id ? 'scale(1.06)' : 'scale(1)',
              }} />

              {/* Tag */}
              {p.tag && (
                <div style={{
                  position: 'absolute', top: '1rem', left: '1rem',
                  background: p.tag === 'new' ? '#1C1C1C' : '#6B1D1D',
                  color: '#F5EFE0', fontSize: '0.58rem', fontWeight: 500,
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  padding: '0.3rem 0.6rem',
                }}>{p.tag === 'new' ? 'New In' : 'Sale'}</div>
              )}

              {/* Fabric label */}
              {p.fabric && (
                <div style={{
                  position: 'absolute', bottom: '1rem', left: '1rem',
                  background: 'rgba(245,239,224,0.9)',
                  color: '#1C1C1C', fontSize: '0.58rem',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  padding: '0.25rem 0.5rem',
                }}>{p.fabric}</div>
              )}

              {/* Hover Actions */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'rgba(28,28,28,0.88)', padding: '0.8rem',
                display: 'flex', gap: '0.5rem',
                transform: hovered === p.id ? 'translateY(0)' : 'translateY(100%)',
                transition: 'transform 0.4s cubic-bezier(.23,1,.32,1)',
              }}>
                <button
                  onClick={() => handleAdd(p)}
                  style={{
                    flex: 1, background: '#C9933A', color: '#1C1C1C',
                    border: 'none', cursor: 'pointer',
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '0.65rem', fontWeight: 500,
                    letterSpacing: '0.15em', textTransform: 'uppercase',
                    padding: '0.65rem',
                  }}
                >Add to Cart</button>
                <button style={{
                  width: '38px', background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: 'white', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}><Heart size={14} /></button>
              </div>
            </div>

            {/* Info */}
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.1rem', fontWeight: 400, marginBottom: '0.3rem' }}>
              {p.name}
            </div>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#1C1C1C' }}>₹{p.price.toLocaleString('en-IN')}</span>
              {p.oldPrice && <span style={{ fontSize: '0.75rem', color: '#8a7f79', textDecoration: 'line-through' }}>₹{p.oldPrice.toLocaleString('en-IN')}</span>}
            </div>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {p.colors.map((c, i) => (
                <div key={i} style={{
                  width: '13px', height: '13px', borderRadius: '50%',
                  background: c, border: '1px solid rgba(201,147,58,0.3)',
                }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
