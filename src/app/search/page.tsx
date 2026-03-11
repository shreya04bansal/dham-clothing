'use client'
import { products } from '@/lib/store'
import ProductCard from '@/components/ProductCard'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Search } from 'lucide-react'

function SearchResults() {
  const params = useSearchParams()
  const q = params.get('q') || ''

  const results = products.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.fabric?.toLowerCase().includes(q.toLowerCase()) ||
    p.category.toLowerCase().includes(q.toLowerCase()) ||
    p.description?.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)', padding: 'calc(var(--nav-h) + 3rem) 2.5rem 4rem' }}>
      <p className="label" style={{ marginBottom: '0.5rem' }}>Search Results</p>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem,4vw,3rem)', fontWeight: 300, marginBottom: '0.5rem' }}>
        {q ? <>Results for <em style={{ color: 'var(--maroon)' }}>"{q}"</em></> : 'Search'}
      </h1>
      <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '3rem' }}>{results.length} {results.length === 1 ? 'piece' : 'pieces'} found</p>

      {results.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <Search size={48} style={{ margin: '0 auto 1rem', opacity: 0.15, display: 'block' }} strokeWidth={1} />
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 300, color: 'var(--muted)' }}>No results for "{q}"</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.5rem' }}>Try searching for Lehenga, Anarkali, or Festive</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '2.5rem' }}>
          {results.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  )
}

export default function SearchPage() {
  return <Suspense><SearchResults /></Suspense>
}
