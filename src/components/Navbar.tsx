'use client'
import { useStore } from '@/lib/store'
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { products } from '@/lib/store'

export default function Navbar() {
  const { openCart, cartCount, wishlistCount, searchOpen, openSearch, closeSearch, searchQuery, setSearchQuery } = useStore()
  const count = cartCount()
  const wlCount = wishlistCount()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 100)
  }, [searchOpen])

  const suggestions = searchQuery.length > 1
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.fabric?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : []

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      closeSearch()
    }
  }

  const navLinks = [
    { label: 'New Arrivals', href: '/collections/new' },
    { label: 'Festive', href: '/collections/festive' },
    { label: 'Wedding', href: '/collections/wedding' },
    { label: 'Indo-Western', href: '/collections/indo-western' },
    { label: 'Sale', href: '/collections/sale' },
  ]

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(245,239,224,0.97)' : 'rgba(245,239,224,0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        padding: '0 2.5rem',
        height: 'var(--nav-h)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'border-color 0.3s, background 0.3s',
      }}>
        {/* Logo */}
        <Link href="/" style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.7rem', fontWeight: 400,
          letterSpacing: '0.25em',
          color: 'var(--ink)',
          display: 'flex', flexDirection: 'column', lineHeight: 1,
        }}>
          <span>DHAM</span>
          <span style={{ fontSize: '0.55rem', letterSpacing: '0.45em', color: 'var(--gold)', fontWeight: 300 }}>CLOTHING</span>
        </Link>

        {/* Desktop Nav */}
        <ul style={{
          display: 'flex', gap: '2.2rem', listStyle: 'none',
        }} className="hide-mobile">
          {navLinks.map(link => (
            <li key={link.label}>
              <Link href={link.href} style={{
                fontSize: '0.68rem', letterSpacing: '0.14em',
                textTransform: 'uppercase', color: 'var(--ink)',
                position: 'relative', paddingBottom: '2px',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--ink)')}
              >{link.label}</Link>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={openSearch} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink)', padding: '4px' }}>
            <Search size={18} strokeWidth={1.5} />
          </button>
          <Link href="/wishlist" style={{ position: 'relative', color: 'var(--ink)', padding: '4px' }}>
            <Heart size={18} strokeWidth={1.5} />
            {wlCount > 0 && (
              <span style={{
                position: 'absolute', top: '-3px', right: '-5px',
                background: 'var(--gold)', color: 'var(--ink)',
                fontSize: '0.5rem', fontWeight: 600,
                width: '14px', height: '14px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{wlCount}</span>
            )}
          </Link>
          <button onClick={openCart} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--ink)', position: 'relative', padding: '4px',
          }}>
            <ShoppingBag size={18} strokeWidth={1.5} />
            {count > 0 && (
              <span style={{
                position: 'absolute', top: '-3px', right: '-5px',
                background: 'var(--maroon)', color: 'var(--cream)',
                fontSize: '0.5rem', fontWeight: 600,
                width: '14px', height: '14px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{count}</span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink)', padding: '4px' }}
            className="hide-desktop"
          >
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 'var(--nav-h)', left: 0, right: 0,
          background: 'var(--cream)',
          borderBottom: '1px solid var(--border)',
          padding: '2rem 2.5rem',
          display: 'flex', flexDirection: 'column', gap: '1.5rem',
          zIndex: 99,
          animation: 'fadeUp 0.3s var(--transition) both',
        }}>
          {navLinks.map(link => (
            <Link key={link.label} href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: '1.1rem', fontFamily: 'var(--font-serif)',
                fontWeight: 300, color: 'var(--ink)',
              }}>{link.label}</Link>
          ))}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', gap: '1.5rem' }}>
            <Link href="/wishlist" onClick={() => setMenuOpen(false)} style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>Wishlist {wlCount > 0 && `(${wlCount})`}</Link>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 300,
          background: 'rgba(28,28,28,0.6)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.25s ease both',
        }} onClick={closeSearch}>
          <div style={{
            background: 'var(--cream)',
            padding: '2rem 2.5rem',
            maxWidth: '680px',
            margin: '8vh auto 0',
            borderRadius: '2px',
            animation: 'fadeUp 0.35s var(--transition) both',
          }} onClick={e => e.stopPropagation()}>
            <form onSubmit={handleSearchSubmit}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '2px solid var(--gold)', paddingBottom: '0.8rem' }}>
                <Search size={20} style={{ color: 'var(--gold)', flexShrink: 0 }} strokeWidth={1.5} />
                <input
                  ref={searchRef}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search for Anarkalis, Lehengas, fabrics..."
                  style={{
                    flex: 1, background: 'none', border: 'none', outline: 'none',
                    fontFamily: 'var(--font-serif)', fontSize: '1.5rem',
                    fontWeight: 300, color: 'var(--ink)',
                  }}
                />
                <button type="button" onClick={closeSearch} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)' }}>
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
            </form>

            {suggestions.length > 0 && (
              <div style={{ marginTop: '1rem' }}>
                {suggestions.map(p => (
                  <Link key={p.id} href={`/product/${p.id}`}
                    onClick={closeSearch}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1rem',
                      padding: '0.75rem 0',
                      borderBottom: '1px solid var(--border)',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(201,147,58,0.05)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                  >
                    <div style={{ width: '40px', height: '48px', background: p.bg, borderRadius: '2px', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 400 }}>{p.name}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--muted)', letterSpacing: '0.05em' }}>{p.fabric} · ₹{p.price.toLocaleString('en-IN')}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {searchQuery.length > 1 && suggestions.length === 0 && (
              <p style={{ padding: '1.5rem 0', fontSize: '0.85rem', color: 'var(--muted)' }}>No results for "{searchQuery}"</p>
            )}

            {!searchQuery && (
              <div style={{ padding: '1.2rem 0' }}>
                <p style={{ fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.8rem' }}>Popular</p>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {['Lehenga', 'Anarkali', 'Wedding', 'Sale', 'Festive'].map(t => (
                    <button key={t} onClick={() => setSearchQuery(t)} style={{
                      background: 'none', border: '1px solid var(--border)',
                      padding: '0.4rem 0.9rem', cursor: 'pointer',
                      fontSize: '0.72rem', letterSpacing: '0.1em',
                      color: 'var(--ink)', borderRadius: '2px',
                      transition: 'all 0.2s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'var(--ink)'; e.currentTarget.style.color = 'var(--cream)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--ink)'; }}
                    >{t}</button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
// Note: Account link is already handled via the user icon in the navbar
// The auth store handles login state globally
