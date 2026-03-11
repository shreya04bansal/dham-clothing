'use client'
import { useStore, products } from '@/lib/store'
import { notFound } from 'next/navigation'
import { useState, use } from 'react'
import { Heart, Star, Truck, RotateCcw, Shield, ChevronDown, ChevronUp } from 'lucide-react'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = products.find(p => p.id === Number(id))
  if (!product) notFound()

  const { addToCart, openCart, toggleWishlist, isWishlisted } = useStore()
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [sizeError, setSizeError] = useState(false)
  const [careOpen, setCareOpen] = useState(false)
  const [qty, setQty] = useState(1)

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAdd = () => {
    if (!selectedSize) { setSizeError(true); return }
    for (let i = 0; i < qty; i++) addToCart(product, selectedSize, selectedColor)
    openCart()
  }

  return (
    <main style={{ paddingTop: 'var(--nav-h)', background: 'var(--cream)', minHeight: '100vh' }}>

      {/* Breadcrumb */}
      <div style={{ padding: '1.2rem 2.5rem', borderBottom: '1px solid var(--border)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        {[
          { label: 'Home', href: '/' },
          { label: product.category.charAt(0).toUpperCase() + product.category.slice(1), href: `/collections/${product.category}` },
          { label: product.name, href: '#' },
        ].map((b, i, arr) => (
          <span key={b.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Link href={b.href} style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: i === arr.length - 1 ? 'var(--ink)' : 'var(--muted)' }}>{b.label}</Link>
            {i < arr.length - 1 && <span style={{ color: 'var(--muted)', fontSize: '0.6rem' }}>/</span>}
          </span>
        ))}
      </div>

      {/* Main Product Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, maxWidth: '1200px', margin: '0 auto' }}
        className="product-layout">

        {/* Gallery */}
        <div style={{ position: 'sticky', top: 'var(--nav-h)', height: `calc(100vh - var(--nav-h))`, display: 'grid', gridTemplateColumns: '80px 1fr', gap: '8px', padding: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[product.bg, 'linear-gradient(160deg,rgba(201,147,58,0.3),rgba(201,147,58,0.1))', 'linear-gradient(160deg,rgba(107,29,29,0.2),rgba(107,29,29,0.05))'].map((bg, i) => (
              <div key={i} style={{ aspectRatio: '1', background: bg, cursor: 'pointer', borderRadius: 'var(--radius)', border: i === 0 ? '2px solid var(--gold)' : '2px solid transparent' }} />
            ))}
          </div>
          <div style={{ background: product.bg, borderRadius: 'var(--radius)', position: 'relative', overflow: 'hidden' }}>
            {product.tag && (
              <div style={{
                position: 'absolute', top: '1rem', left: '1rem',
                background: product.tag === 'new' ? 'var(--ink)' : product.tag === 'limited' ? 'var(--maroon)' : '#6B1D1D',
                color: 'var(--cream)', fontSize: '0.6rem', fontWeight: 500,
                letterSpacing: '0.14em', textTransform: 'uppercase', padding: '0.3rem 0.7rem',
              }}>
                {product.tag === 'new' ? 'New In' : product.tag === 'limited' ? 'Limited Edition' : 'Sale'}
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div style={{ padding: '3rem 2.5rem', borderLeft: '1px solid var(--border)' }}>
          <p className="label" style={{ marginBottom: '0.5rem' }}>{product.fabric}</p>

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', fontWeight: 300, lineHeight: 1.15, marginBottom: '1rem' }}>
            {product.name}
          </h1>

          {/* Rating */}
          {product.rating && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.2rem' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={13} strokeWidth={0} fill={s <= Math.round(product.rating!) ? 'var(--gold)' : 'var(--muted-light)'} />
                ))}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{product.rating} ({product.reviews} reviews)</span>
            </div>
          )}

          {/* Price */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline', marginBottom: '1.5rem' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 300 }}>₹{product.price.toLocaleString('en-IN')}</span>
            {product.oldPrice && <>
              <span style={{ fontSize: '1rem', color: 'var(--muted)', textDecoration: 'line-through' }}>₹{product.oldPrice.toLocaleString('en-IN')}</span>
              <span style={{ background: 'var(--maroon)', color: 'var(--cream)', fontSize: '0.62rem', fontWeight: 500, padding: '0.2rem 0.5rem', letterSpacing: '0.08em' }}>
                {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
              </span>
            </>}
          </div>

          <p style={{ fontSize: '0.88rem', fontWeight: 300, lineHeight: 1.85, color: 'rgba(28,28,28,0.7)', marginBottom: '2rem' }}>
            {product.description}
          </p>

          {/* Color */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.7rem' }}>Colour</p>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {product.colors.map((c, i) => (
                <button key={i} onClick={() => setSelectedColor(c)} style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: c, border: 'none', cursor: 'pointer',
                  outline: selectedColor === c ? '2px solid var(--gold)' : '2px solid transparent',
                  outlineOffset: '2px', transition: 'outline 0.2s',
                }} />
              ))}
            </div>
          </div>

          {/* Size */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.7rem' }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: sizeError ? 'var(--maroon)' : 'var(--muted)' }}>
                {sizeError ? 'Please select a size' : 'Size'}
              </p>
              <Link href="/size-guide" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)', textDecoration: 'underline' }}>Size Guide</Link>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {(product.sizes || ['XS', 'S', 'M', 'L', 'XL']).map(s => (
                <button key={s} onClick={() => { setSelectedSize(s); setSizeError(false) }} style={{
                  padding: '0.55rem 1rem',
                  border: selectedSize === s ? '1px solid var(--ink)' : '1px solid var(--border)',
                  background: selectedSize === s ? 'var(--ink)' : 'transparent',
                  color: selectedSize === s ? 'var(--cream)' : 'var(--ink)',
                  fontSize: '0.72rem', letterSpacing: '0.1em',
                  cursor: 'pointer', borderRadius: 'var(--radius)',
                  transition: 'all 0.2s',
                }}>{s}</button>
              ))}
            </div>
          </div>

          {/* Qty + CTA */}
          <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: '0 0.9rem', height: '52px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>−</button>
              <span style={{ fontSize: '0.88rem', minWidth: '2rem', textAlign: 'center' }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{ padding: '0 0.9rem', height: '52px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>+</button>
            </div>
            <button onClick={handleAdd} className="btn btn-dark" style={{ flex: 1, fontSize: '0.68rem' }}>
              Add to Cart
            </button>
          </div>

          <button onClick={() => toggleWishlist(product.id)} style={{
            width: '100%', padding: '0.85rem', border: '1px solid var(--border)',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '0.5rem',
            fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase',
            color: isWishlisted(product.id) ? 'var(--maroon)' : 'var(--ink)',
            borderRadius: 'var(--radius)', transition: 'all 0.2s', marginBottom: '2rem',
          }}>
            <Heart size={14} strokeWidth={1.5}
              fill={isWishlisted(product.id) ? 'var(--maroon)' : 'none'}
              color={isWishlisted(product.id) ? 'var(--maroon)' : 'var(--ink)'}
            />
            {isWishlisted(product.id) ? 'Saved to Wishlist' : 'Add to Wishlist'}
          </button>

          {/* Trust badges */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem', padding: '1.5rem', background: 'rgba(201,147,58,0.05)', borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
            {[
              { icon: <Truck size={16} strokeWidth={1.5} />, title: 'Free Shipping', sub: 'Orders above ₹2,000' },
              { icon: <RotateCcw size={16} strokeWidth={1.5} />, title: '15-day Returns', sub: 'No questions asked' },
              { icon: <Shield size={16} strokeWidth={1.5} />, title: 'Authentic', sub: 'Certified handcraft' },
            ].map(b => (
              <div key={b.title} style={{ textAlign: 'center' }}>
                <div style={{ color: 'var(--gold)', marginBottom: '0.3rem', display: 'flex', justifyContent: 'center' }}>{b.icon}</div>
                <div style={{ fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.05em', marginBottom: '0.1rem' }}>{b.title}</div>
                <div style={{ fontSize: '0.6rem', color: 'var(--muted)' }}>{b.sub}</div>
              </div>
            ))}
          </div>

          {/* Care */}
          {product.care && (
            <div style={{ borderTop: '1px solid var(--border)' }}>
              <button onClick={() => setCareOpen(!careOpen)} style={{
                width: '100%', padding: '1rem 0', background: 'none', border: 'none',
                cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <span style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Care Instructions</span>
                {careOpen ? <ChevronUp size={16} strokeWidth={1.5} /> : <ChevronDown size={16} strokeWidth={1.5} />}
              </button>
              {careOpen && (
                <ul style={{ padding: '0 0 1rem 0', listStyle: 'none', animation: 'fadeUp 0.25s ease both' }}>
                  {product.care.map(c => (
                    <li key={c} style={{ fontSize: '0.82rem', fontWeight: 300, color: 'var(--muted)', padding: '0.3rem 0', paddingLeft: '1rem', borderLeft: '2px solid var(--border)' }}>
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section style={{ padding: '5rem 2.5rem', borderTop: '1px solid var(--border)' }}>
          <p className="label" style={{ marginBottom: '0.5rem' }}>You May Also Love</p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.5rem,3vw,2.2rem)', fontWeight: 300, marginBottom: '3rem' }}>
            More from <em style={{ color: 'var(--maroon)' }}>{product.category}</em>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '2rem' }}>
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      <style>{`
        @media (max-width: 768px) {
          .product-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
