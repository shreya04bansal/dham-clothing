'use client'
import { useStore } from '@/lib/store'
import { ShoppingBag, Heart, Search, Menu } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { openCart, cartCount } = useStore()
  const count = cartCount()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(250,247,242,0.93)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(201,169,110,0.2)',
      padding: '0 2rem',
      height: '72px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      {/* Logo */}
      <a href="/" style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '1.8rem', fontWeight: 300,
        letterSpacing: '0.3em', textDecoration: 'none',
        color: '#1a1614', textTransform: 'uppercase',
      }}>
        VELO<span style={{ color: '#c9a96e' }}>U</span>R
      </a>

      {/* Desktop Links */}
      <ul style={{
        display: 'flex', gap: '2.5rem', listStyle: 'none',
        margin: 0, padding: 0,
      }} className="hidden md:flex">
        {['Collections', 'Evening', 'Casual', 'Formal', 'Sale'].map(link => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} style={{
              fontSize: '0.7rem', letterSpacing: '0.18em',
              textTransform: 'uppercase', color: '#2e2825',
              textDecoration: 'none', transition: 'color 0.3s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
              onMouseLeave={e => (e.currentTarget.style.color = '#2e2825')}
            >{link}</a>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2e2825', padding: '4px' }}>
          <Search size={18} />
        </button>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2e2825', padding: '4px' }}>
          <Heart size={18} />
        </button>
        <button
          onClick={openCart}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2e2825', padding: '4px', position: 'relative' }}
        >
          <ShoppingBag size={18} />
          {count > 0 && (
            <span style={{
              position: 'absolute', top: '-4px', right: '-6px',
              background: '#d4816b', color: 'white',
              fontSize: '0.55rem', fontWeight: 600,
              width: '16px', height: '16px',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{count}</span>
          )}
        </button>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2e2825' }}
          className="flex md:hidden"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '72px', left: 0, right: 0,
          background: '#faf7f2', borderBottom: '1px solid rgba(201,169,110,0.2)',
          padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.2rem',
        }}>
          {['Collections', 'Evening', 'Casual', 'Formal', 'Sale'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: '0.8rem', letterSpacing: '0.18em',
                textTransform: 'uppercase', color: '#2e2825', textDecoration: 'none',
              }}>{link}</a>
          ))}
        </div>
      )}
    </nav>
  )
}
