'use client'
import Link from 'next/link'
import ProductGrid from '@/components/ProductGrid'

export default function Home() {
  return (
    <main>

      {/* HERO */}
      <section style={{
        minHeight: '100vh', paddingTop: '72px',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        background: '#F5EFE0',
      }} className="flex-col-mobile">
        <div style={{
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', padding: '4rem 3rem 4rem 4rem',
        }}>
          <p style={{
            fontSize: '0.68rem', letterSpacing: '0.3em',
            textTransform: 'uppercase', color: '#C9933A', marginBottom: '1.5rem',
          }}>New Collection 2026</p>

          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(3rem,5.5vw,5rem)',
            fontWeight: 300, lineHeight: 1.08, color: '#1C1C1C',
          }}>
            Rooted in Delhi,<br />
            <em style={{ fontStyle: 'italic', color: '#6B1D1D' }}>draped in heritage.</em>
          </h1>

          <p style={{
            fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.8,
            color: '#8a7f79', maxWidth: '380px', margin: '2rem 0 3rem',
          }}>
            Premium Indian fashion for the modern woman. Anarkalis, Lehengas,
            Indo-western silhouettes — crafted with the finest fabrics from
            across India.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#shop" style={{
              background: '#1C1C1C', color: '#F5EFE0',
              padding: '1rem 2.5rem', textDecoration: 'none',
              fontSize: '0.72rem', letterSpacing: '0.18em',
              textTransform: 'uppercase', transition: 'background 0.3s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = '#C9933A')}
              onMouseLeave={e => (e.currentTarget.style.background = '#1C1C1C')}
            >Explore Collection</a>
            <a href="#about" style={{
              fontSize: '0.72rem', letterSpacing: '0.15em',
              textTransform: 'uppercase', color: '#1C1C1C',
              textDecoration: 'none',
            }}>Our Story →</a>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '4px', minHeight: '500px' }}>
          <div style={{ gridColumn: '1/3', background: 'linear-gradient(160deg,#6B1D1D,#3a0e0e)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', fontFamily: "'Cormorant Garamond',serif", fontSize: '1.3rem', fontWeight: 300, color: '#F5EFE0', letterSpacing: '0.1em' }}>Festive Edit</div>
          </div>
          <div style={{ background: 'linear-gradient(160deg,#C9933A,#8B5E1A)' }} />
          <div style={{ background: 'linear-gradient(160deg,#1a3a5c,#0d2035)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#F5EFE0', padding: '0.6rem 0.9rem', textAlign: 'center' }}>
              <span style={{ display: 'block', fontFamily: "'Cormorant Garamond',serif", fontSize: '1.4rem', fontWeight: 300, color: '#6B1D1D', lineHeight: 1 }}>2026</span>
              <span style={{ fontSize: '0.55rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8a7f79' }}>Now Live</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ background: '#1C1C1C', padding: '1rem 0', overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div style={{ display: 'inline-flex', animation: 'marquee 22s linear infinite' }}>
          {[...Array(2)].map((_, outer) =>
            ['Premium Indian Fashion', 'Free Shipping Over ₹2000', 'New 2026 Collection', 'Handcrafted Fabrics', 'Made in India', 'Easy Returns'].map((t, i) => (
              <span key={`${outer}-${i}`} style={{
                fontSize: '0.68rem', letterSpacing: '0.25em',
                textTransform: 'uppercase', color: '#F5EFE0', padding: '0 3rem',
              }}>
                {t} <span style={{ color: '#C9933A' }}>✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* CATEGORIES */}
      <section id="collections" style={{ padding: '6rem 2rem', background: '#EDE3CE' }}>
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C9933A', marginBottom: '0.5rem' }}>Shop by Occasion</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, marginBottom: '3rem' }}>
          Dressed for <em style={{ color: '#6B1D1D' }}>every</em> moment
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '12px', minHeight: '360px' }}>
          {[
            { name: 'Festive Wear', count: '48 pieces', bg: 'linear-gradient(160deg,#6B1D1D,#3a0e0e)' },
            { name: 'Wedding Edit', count: '32 pieces', bg: 'linear-gradient(160deg,#C9933A,#8B5E1A)' },
            { name: 'Indo-Western', count: '65 pieces', bg: 'linear-gradient(160deg,#1a3a5c,#0d2035)' },
            { name: 'Daily Luxe', count: '54 pieces', bg: 'linear-gradient(160deg,#4a1a5c,#2d0d3a)' },
          ].map(cat => (
            <div key={cat.name} style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', minHeight: '320px' }}
              onMouseEnter={e => { const bg = e.currentTarget.querySelector('.cat-bg') as HTMLElement; if (bg) bg.style.transform = 'scale(1.07)' }}
              onMouseLeave={e => { const bg = e.currentTarget.querySelector('.cat-bg') as HTMLElement; if (bg) bg.style.transform = 'scale(1)' }}
            >
              <div className="cat-bg" style={{ width: '100%', height: '100%', background: cat.bg, transition: 'transform 0.7s cubic-bezier(.23,1,.32,1)', position: 'absolute', inset: 0 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(28,28,28,0.65) 0%,transparent 55%)' }} />
              <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem' }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.6rem', fontWeight: 300, color: 'white' }}>{cat.name}</div>
                <div style={{ fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginTop: '0.2rem' }}>{cat.count}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT GRID */}
      <ProductGrid />

      {/* ABOUT */}
      <section id="about" style={{
        padding: '6rem 2rem', background: '#1C1C1C',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '4rem', alignItems: 'center',
      }}>
        <div>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C9933A', marginBottom: '0.8rem' }}>The Dham Story</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, color: '#F5EFE0', lineHeight: 1.15 }}>
            Born in the lanes of <em style={{ color: '#C9933A' }}>Old Delhi</em>
          </h2>
          <p style={{ fontSize: '0.88rem', fontWeight: 300, lineHeight: 1.8, color: 'rgba(245,239,224,0.6)', margin: '1.5rem 0 2.5rem', maxWidth: '420px' }}>
            From the bustling bazaars of Chandni Chowk to the runways of New Delhi — Dham Clothing carries the soul of Indian craft into modern silhouettes. Every piece tells a story of heritage, precision, and pride.
          </p>
          <a href="#shop" style={{
            background: '#C9933A', color: '#1C1C1C',
            padding: '1rem 2.5rem', textDecoration: 'none',
            fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase',
          }}>Discover Our Craft</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', height: '340px' }}>
          <div style={{ gridRow: '1/3', background: 'linear-gradient(160deg,#6B1D1D,#3a0e0e)' }} />
          <div style={{ background: 'linear-gradient(160deg,#C9933A,#8B5E1A)' }} />
          <div style={{ background: 'linear-gradient(160deg,#4a1a5c,#2d0d3a)' }} />
        </div>
      </section>

      {/* FEATURES */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
        gap: '2rem', padding: '4rem 2rem', background: '#EDE3CE',
        borderTop: '1px solid rgba(201,147,58,0.2)',
      }}>
        {[
          { icon: '🚚', title: 'Free Shipping', desc: 'Free delivery on all orders above ₹2,000 across India.' },
          { icon: '↩', title: 'Easy Returns', desc: '15-day hassle-free returns. No questions asked.' },
          { icon: '🪡', title: 'Handcrafted', desc: 'Artisan-crafted pieces using heritage Indian fabrics.' },
          { icon: '✦', title: 'Styling Help', desc: 'Personal styling consultations available on request.' },
        ].map(f => (
          <div key={f.title} style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '1.8rem', display: 'block', marginBottom: '0.8rem' }}>{f.icon}</span>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.1rem', fontWeight: 400, marginBottom: '0.4rem' }}>{f.title}</div>
            <p style={{ fontSize: '0.78rem', fontWeight: 300, color: '#8a7f79', lineHeight: 1.7 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* NEWSLETTER */}
      <div style={{ background: 'linear-gradient(135deg,#1C1C1C,#2d1a0e)', padding: '6rem 2rem', textAlign: 'center' }}>
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C9933A', marginBottom: '0.8rem' }}>Stay Connected</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, color: '#F5EFE0', marginBottom: '1rem' }}>
          Join the world of <em style={{ color: '#C9933A' }}>Dham Clothing</em>
        </h2>
        <p style={{ fontSize: '0.88rem', fontWeight: 300, color: 'rgba(245,239,224,0.5)', marginBottom: '2.5rem' }}>
          Early access to new collections, festive edits and exclusive member offers.
        </p>
        <div style={{ display: 'flex', maxWidth: '460px', margin: '0 auto', border: '1px solid #C9933A' }}>
          <input type="email" placeholder="your@email.com" style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            padding: '1rem 1.2rem', fontFamily: "'Jost',sans-serif",
            fontSize: '0.82rem', color: '#F5EFE0',
          }} />
          <button style={{
            background: '#C9933A', color: '#1C1C1C', border: 'none', cursor: 'pointer',
            padding: '1rem 1.8rem', fontFamily: "'Jost',sans-serif",
            fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase',
          }}>Subscribe</button>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: '#1C1C1C', padding: '4rem 2rem 2rem', color: 'rgba(245,239,224,0.6)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <Link href="/" style={{
              fontFamily: "'Cormorant Garamond',serif", fontSize: '1.5rem',
              fontWeight: 400, letterSpacing: '0.25em', color: '#F5EFE0',
              textDecoration: 'none', display: 'flex', flexDirection: 'column',
              lineHeight: 1, marginBottom: '1rem',
            }}>
              <span>DHAM</span>
              <span style={{ fontSize: '0.55rem', letterSpacing: '0.4em', color: '#C9933A', fontWeight: 300 }}>CLOTHING</span>
            </Link>
            <p style={{ fontSize: '0.8rem', fontWeight: 300, lineHeight: 1.8, color: 'rgba(245,239,224,0.45)', maxWidth: '220px' }}>
              Premium Indian fashion rooted in Delhi heritage.
            </p>
          </div>
          {[
            { title: 'Shop', links: ['New Arrivals', 'Festive Wear', 'Wedding Edit', 'Indo-Western', 'Sale'] },
            { title: 'Help', links: ['Size Guide', 'Shipping', 'Returns', 'Contact', 'FAQ'] },
            { title: 'Company', links: ['Our Story', 'Sustainability', 'Careers', 'Press'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontSize: '0.62rem', fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#F5EFE0', marginBottom: '1.2rem' }}>{col.title}</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {col.links.map(l => (
                  <li key={l} style={{ marginBottom: '0.7rem' }}>
                    <a href="#" style={{ fontSize: '0.8rem', fontWeight: 300, color: 'rgba(245,239,224,0.5)', textDecoration: 'none' }}>{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(245,239,224,0.08)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <span style={{ fontSize: '0.7rem' }}>© 2026 Dham Clothing. All rights reserved.</span>
          <span style={{ fontSize: '0.7rem' }}>Privacy · Terms · Cookies</span>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (max-width: 768px) {
          .flex-col-mobile { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
