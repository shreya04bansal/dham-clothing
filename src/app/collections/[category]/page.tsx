'use client'
import { products, categories } from '@/lib/store'
import ProductCard from '@/components/ProductCard'
import { use, useState } from 'react'
import Link from 'next/link'

const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest']

export default function CollectionPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = use(params)
  const [sort, setSort] = useState('Featured')

  const cat = categories.find(c => c.slug === category)
  const isNew = category === 'new'
  const isSale = category === 'sale'
  const isAll = category === 'all'

  let filtered = products.filter(p => {
    if (isNew) return p.tag === 'new'
    if (isSale) return p.tag === 'sale'
    if (isAll) return true
    return p.category === category
  })

  if (sort === 'Price: Low to High') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'Price: High to Low') filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (sort === 'Newest') filtered = [...filtered].filter(p => p.tag === 'new').concat(filtered.filter(p => p.tag !== 'new'))

  const title = isNew ? 'New Arrivals' : isSale ? 'Sale' : isAll ? 'All Pieces' : cat?.label || category

  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)' }}>
      {/* Hero Banner */}
      <div style={{
        height: '280px', display: 'flex', alignItems: 'flex-end',
        padding: '2.5rem',
        background: cat?.bg || (isNew ? 'linear-gradient(160deg,#1C1C1C,#2d2d2d)' : isSale ? 'linear-gradient(160deg,#6B1D1D,#3a0e0e)' : 'linear-gradient(160deg,#C9933A,#8B5E1A)'),
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(28,28,28,0.7) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p className="label" style={{ color: 'rgba(245,239,224,0.7)', marginBottom: '0.5rem' }}>
            <Link href="/" style={{ color: 'inherit' }}>Home</Link> / {title}
          </p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 300, color: 'var(--cream)', lineHeight: 1.1 }}>
            {title}
          </h1>
          <p style={{ fontSize: '0.8rem', color: 'rgba(245,239,224,0.6)', marginTop: '0.5rem' }}>{filtered.length} pieces</p>
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ padding: '1.2rem 2.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--cream)' }}>
        <p style={{ fontSize: '0.72rem', color: 'var(--muted)', letterSpacing: '0.05em' }}>{filtered.length} results</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>Sort:</span>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{
            background: 'none', border: '1px solid var(--border)', padding: '0.4rem 0.8rem',
            fontSize: '0.72rem', color: 'var(--ink)', cursor: 'pointer', outline: 'none',
            borderRadius: 'var(--radius)',
          }}>
            {sortOptions.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>

      {/* Grid */}
      <div style={{ padding: '3rem 2.5rem' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '6rem 0' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 300, color: 'var(--muted)' }}>No pieces found</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '2.5rem' }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </main>
  )
}
