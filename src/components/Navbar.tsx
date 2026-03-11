'use client'
import { useStore } from '@/lib/store'
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const { openCart, cartCount } = useStore()
  const count = cartCount()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(245,239,224,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(201,147,58,0.25)',
      padding: '0 2.5rem',
      height: '72px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>

      <Link href="/" style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '1.7rem', fontWeight: 400,
        letterSpacing: '0.25em', textDecoration: 'none',
        color: '#1C1C1C', textTransform: 'uppercase',
        display: 'flex', flexDirection: 'column', lineHeight: 1,
      }}>
        <span>DHAM</span>
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.45em', color: '#C9933A', fontWeight: 300 }}>CLOTHING</span>
      </Link>

      <ul style={{
        display: 'flex', gap: '2.5rem', listStyle: 'none',
        margin: 0, padding: 0,
      }} className="hidden md:flex">
        {[
          { label: 'New Arrivals', href: '#shop' },
          { label: 'Festive', href: '#festive' },
          { label: 'Wedding', href: '#wedding' },
          { label: 'Indo-Western', href: '#indo-western' },
          { label: 'Sale', href: '#sale' },
        ].map(link => (
          <li key={link.label}>
            <a href={link.href} style={{
              fontSize: '0.68rem', letterSpacing: '0.15em',
              textTransform: 'uppercase', color: '#1C1C1C',
              textDecoration: 'none', transition: 'color 0.3s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = '#C9933A')}
              onMouseLeave={e => (e.currentTarget.style.color = '#1C1C1C')}
            >{link.label}</a>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1C1C1C' }}>
          <Search size={18} />
        </button>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1C1C1C' }}>
          <Heart size={18} />
        </button>
        <button onClick={openCart} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#1C1C1C', position: 'relative',
        }}>
          <ShoppingBag size={18} />
          {count > 0 && (
            <span style={{
              position: 'absolute', top: '-5px', right: '-7px',
              background: '#6B1D1D', color: '#F5EFE0',
              fontSize: '0.55rem', fontWeight: 600,
              width: '16px', height: '16px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{count}</span>
          )}
        </button>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1C1C1C' }}
          className="flex md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div style={{
          position: 'absolute', top: '72px', left: 0, right: 0,
          background: '#F5EFE0', borderBottom: '1px solid rgba(201,147,58,0.2)',
          padding: '1.5rem 2.5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem',
          zIndex: 99,
        }}>
          {[
            { label: 'New Arrivals', href: '#shop' },
            { label: 'Festive', href: '#festive' },
            { label: 'Wedding', href: '#wedding' },
            { label: 'Indo-Western', href: '#indo-western' },
            { label: 'Sale', href: '#sale' },
          ].map(link => (
            <a key={link.label} href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: '0.8rem', letterSpacing: '0.18em',
                textTransform: 'uppercase', color: '#1C1C1C', textDecoration: 'none',
              }}>{link.label}</a>
          ))}
        </div>
      )}
    </nav>
  )
}
