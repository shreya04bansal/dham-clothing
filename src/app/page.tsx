'use client'
import Link from "next/link"
import ProductGrid from '@/components/ProductGrid'

export default function Home() {
  return (
    <main>

      {/* HERO */}
      <section style={{
        minHeight: '100vh', paddingTop: '72px',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        background: '#faf7f2',
      }} className="flex-col-mobile">
        {/* Left */}
        <div style={{
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', padding: '4rem 3rem 4rem 4rem',
        }}>
          <p style={{
            fontSize: '0.68rem', letterSpacing: '0.3em',
            textTransform: 'uppercase', color: '#c9a96e', marginBottom: '1.5rem',
          }}>SS 2026 Collection</p>

          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(3rem,5.5vw,5rem)',
            fontWeight: 300, lineHeight: 1.08, color: '#1a1614',
          }}>
            Dressed in<br />
            <em style={{ fontStyle: 'italic', color: '#d4816b' }}>confidence,</em><br />
            crafted for you.
          </h1>

          <p style={{
            fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.8,
            color: '#8a7f79', maxWidth: '380px', margin: '2rem 0 3rem',
          }}>
            Luxury dresses for every woman. From twilight garden parties
            to morning boardrooms — wear your story.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#shop" style={{
              background: '#1a1614', color: '#faf7f2',
              padding: '1rem 2.5rem', textDecoration: 'none',
              fontSize: '0.72rem', letterSpacing: '0.18em',
              textTransform: 'uppercase', transition: 'background 0.3s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = '#c9a96e')}
              onMouseLeave={e => (e.currentTarget.style.background = '#1a1614')}
            >Explore Collection</Link>
            <a href="#about" style={{
              fontSize: '0.72rem', letterSpacing: '0.15em',
              textTransform: 'uppercase', color: '#2e2825',
              textDecoration: 'none',
            }}>Our Story →</Link>
          </div>
        </div>

        {/* Right — visual panels */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '4px', minHeight: '500px' }}>
          <div style={{ gridColumn: '1/3', background: 'linear-gradient(160deg,#d4a5a5,#9a6b8a)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', fontFamily: "'Cormorant Garamond',serif", fontSize: '1.3rem', fontWeight: 300, color: 'white', letterSpacing: '0.1em' }}>Evening</div>
          </div>
          <div style={{ background: 'linear-gradient(160deg,#e8d5c4,#b8956a)' }} />
          <div style={{ background: 'linear-gradient(160deg,#b5c4c1,#6b8a85)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#faf7f2', padding: '0.6rem 0.9rem', textAlign: 'center' }}>
              <span style={{ display: 'block', fontFamily: "'Cormorant Garamond',serif", fontSize: '1.6rem', fontWeight: 300, color: '#d4816b', lineHeight: 1 }}>SS26</span>
              <span style={{ fontSize: '0.55rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8a7f79' }}>Now Live</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{
        background: '#1a1614', padding: '1rem 0',
        overflow: 'hidden', whiteSpace: 'nowrap',
      }}>
        <div style={{ display: 'inline-flex', animation: 'marquee 22s linear infinite' }}>
          {[...Array(2)].map((_, outer) => (
            ['Luxury Dresses', 'Free Shipping Over $200', 'New SS26 Collection', 'Sustainable Fabrics', 'Made to Order', 'Returns Within 30 Days'].map((t, i) => (
              <span key={`${outer}-${i}`} style={{
                fontSize: '0.68rem', letterSpacing: '0.25em',
                textTransform: 'uppercase', color: '#faf7f2', padding: '0 3rem',
              }}>
                {t} <span style={{ color: '#c9a96e' }}>✦</span>
              </span>
            ))
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section id="collections" style={{ padding: '6rem 2rem', background: '#f3ede3' }}>
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#c9a96e', marginBottom: '0.5rem' }}>Shop by Occasion</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, marginBottom: '3rem' }}>
          Dressed for <em style={{ color: '#d4816b' }}>every</em> moment
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '12px', minHeight: '360px' }}>
          {[
            { name: 'Evening Wear', count: '48 pieces', bg: 'linear-gradient(160deg,#c4849a,#5a2540)' },
            { name: 'Formal', count: '32 pieces', bg: 'linear-gradient(160deg,#1a2535,#4a6080)' },
            { name: 'Casual', count: '65 pieces', bg: 'linear-gradient(160deg,#e8d5c4,#b89070)' },
          ].map(cat => (
            <div key={cat.name} style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', minHeight: '320px' }}
              onMouseEnter={e => { const bg = e.currentTarget.querySelector('.cat-bg') as HTMLElement; if(bg) bg.style.transform='scale(1.07)' }}
              onMouseLeave={e => { const bg = e.currentTarget.querySelector('.cat-bg') as HTMLElement; if(bg) bg.style.transform='scale(1)' }}
            >
              <div className="cat-bg" style={{ width:'100%', height:'100%', background: cat.bg, transition:'transform 0.7s cubic-bezier(.23,1,.32,1)', position:'absolute', inset:0 }} />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(26,22,20,0.65) 0%,transparent 55%)' }} />
              <div style={{ position:'absolute', bottom:'1.5rem', left:'1.5rem' }}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.6rem', fontWeight:300, color:'white' }}>{cat.name}</div>
                <div style={{ fontSize:'0.62rem', letterSpacing:'0.18em', textTransform:'uppercase', color:'rgba(255,255,255,0.65)', marginTop:'0.2rem' }}>{cat.count}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT GRID */}
      <ProductGrid />

      {/* ABOUT BANNER */}
      <section id="about" style={{
        padding: '6rem 2rem', background: '#1a1614',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '4rem', alignItems: 'center',
      }}>
        <div>
          <p style={{ fontSize:'0.65rem', letterSpacing:'0.35em', textTransform:'uppercase', color:'#c9a96e', marginBottom:'0.8rem' }}>The Dham Clothing Promise</p>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(2rem,4vw,3rem)', fontWeight:300, color:'#faf7f2', lineHeight:1.15 }}>
            Every stitch tells a <em style={{ color:'#e8c4b8' }}>story</em>
          </h2>
          <p style={{ fontSize:'0.88rem', fontWeight:300, lineHeight:1.8, color:'rgba(250,247,242,0.6)', margin:'1.5rem 0 2.5rem', maxWidth:'420px' }}>
            We work with artisan ateliers across Italy, France, and Portugal. Each piece is designed to outlive trends — made to be worn, kept, and passed on.
          </p>
          <a href="#" style={{
            background:'#c9a96e', color:'#1a1614',
            padding:'1rem 2.5rem', textDecoration:'none',
            fontSize:'0.72rem', letterSpacing:'0.18em', textTransform:'uppercase',
          }}>Discover Our Craft</Link>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px', height:'340px' }}>
          <div style={{ gridRow:'1/3', background:'linear-gradient(160deg,#8a6b9a,#4a2b5a)', borderRadius:'2px' }} />
          <div style={{ background:'linear-gradient(160deg,#c4849a,#8a4468)', borderRadius:'2px' }} />
          <div style={{ background:'linear-gradient(160deg,#d4a080,#946050)', borderRadius:'2px' }} />
        </div>
      </section>

      {/* FEATURES */}
      <div style={{
        display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',
        gap:'2rem', padding:'4rem 2rem', background:'#f3ede3',
        borderTop:'1px solid rgba(201,169,110,0.2)',
      }}>
        {[
          { icon:'🚚', title:'Free Shipping', desc:'Complimentary worldwide shipping on orders above $200.' },
          { icon:'↩', title:'Easy Returns', desc:'30-day hassle-free returns. We\'ll make it right.' },
          { icon:'♻', title:'Sustainable', desc:'Certified sustainable fabrics and ethical production.' },
          { icon:'✦', title:'Concierge', desc:'Personal styling and bespoke alterations available.' },
        ].map(f => (
          <div key={f.title} style={{ textAlign:'center' }}>
            <span style={{ fontSize:'1.8rem', display:'block', marginBottom:'0.8rem' }}>{f.icon}</span>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.1rem', fontWeight:400, marginBottom:'0.4rem' }}>{f.title}</div>
            <p style={{ fontSize:'0.78rem', fontWeight:300, color:'#8a7f79', lineHeight:1.7 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* NEWSLETTER */}
      <div style={{
        background:'linear-gradient(135deg,#1a1614,#2d1f1a)',
        padding:'6rem 2rem', textAlign:'center',
      }}>
        <p style={{ fontSize:'0.65rem', letterSpacing:'0.35em', textTransform:'uppercase', color:'#c9a96e', marginBottom:'0.8rem' }}>Stay in Touch</p>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(2rem,4vw,3rem)', fontWeight:300, color:'#faf7f2', marginBottom:'1rem' }}>
          Join the world of <em style={{ color:'#e8c4b8' }}>Dham Clothing</em>
        </h2>
        <p style={{ fontSize:'0.88rem', fontWeight:300, color:'rgba(250,247,242,0.5)', marginBottom:'2.5rem' }}>
          Early access, styling inspiration, and exclusive member offers.
        </p>
        <div style={{ display:'flex', maxWidth:'460px', margin:'0 auto', border:'1px solid #c9a96e' }}>
          <input type="email" placeholder="your@email.com" style={{
            flex:1, background:'transparent', border:'none', outline:'none',
            padding:'1rem 1.2rem', fontFamily:"'Jost',sans-serif",
            fontSize:'0.82rem', color:'#faf7f2', letterSpacing:'0.05em',
          }} />
          <button style={{
            background:'#c9a96e', color:'#1a1614', border:'none', cursor:'pointer',
            padding:'1rem 1.8rem', fontFamily:"'Jost',sans-serif",
            fontSize:'0.68rem', fontWeight:500, letterSpacing:'0.2em', textTransform:'uppercase',
          }}>Subscribe</button>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background:'#2e2825', padding:'4rem 2rem 2rem', color:'rgba(250,247,242,0.6)' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:'3rem', marginBottom:'3rem' }}>
          <div>
            <a href="/" style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.6rem', fontWeight:300, letterSpacing:'0.3em', color:'#faf7f2', textDecoration:'none', display:'block', marginBottom:'1rem' }}>
              VELO<span style={{ color:'#c9a96e' }}>U</span>R
            </Link>
            <p style={{ fontSize:'0.8rem', fontWeight:300, lineHeight:1.8, color:'rgba(250,247,242,0.45)', maxWidth:'220px' }}>
              Luxury dresses crafted for the modern woman.
            </p>
          </div>
          {[
            { title:'Shop', links:['New Arrivals','Evening Wear','Casual','Formal','Sale'] },
            { title:'Help', links:['Size Guide','Shipping','Returns','Contact','FAQ'] },
            { title:'Company', links:['Our Story','Sustainability','Careers','Press'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontSize:'0.62rem', fontWeight:500, letterSpacing:'0.25em', textTransform:'uppercase', color:'#faf7f2', marginBottom:'1.2rem' }}>{col.title}</h4>
              <ul style={{ listStyle:'none', padding:0 }}>
                {col.links.map(l => (
                  <li key={l} style={{ marginBottom:'0.7rem' }}>
                    <a href="#" style={{ fontSize:'0.8rem', fontWeight:300, color:'rgba(250,247,242,0.5)', textDecoration:'none' }}>{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop:'1px solid rgba(250,247,242,0.08)', paddingTop:'1.5rem', display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem' }}>
          <span style={{ fontSize:'0.7rem' }}>© 2026 Dham Clothing. All rights reserved.</span>
          <span style={{ fontSize:'0.7rem' }}>Privacy · Terms · Cookies</span>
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
