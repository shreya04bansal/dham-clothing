import Link from 'next/link'

export default function AboutPage() {
  return (
    <main style={{ paddingTop: 'var(--nav-h)', background: 'var(--cream)', minHeight: '100vh' }}>

      {/* Hero */}
      <section style={{ minHeight: '70vh', background: 'linear-gradient(160deg,#1C1C1C,#3a1a0a)', display: 'flex', alignItems: 'flex-end', padding: '4rem 2.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'repeating-linear-gradient(45deg,#C9933A 0,#C9933A 1px,transparent 0,transparent 50%)', backgroundSize: '24px 24px' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px' }}>
          <p className="label" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>Our Story</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem,6vw,5rem)', fontWeight: 300, color: 'var(--cream)', lineHeight: 1.08, marginBottom: '1.5rem' }}>
            Born in the lanes of <em style={{ color: 'var(--gold)' }}>Old Delhi</em>
          </h1>
          <p style={{ fontSize: '1rem', fontWeight: 300, lineHeight: 1.9, color: 'rgba(245,239,224,0.6)', maxWidth: '540px' }}>
            From the bustling bazaars of Chandni Chowk to the modern woman's wardrobe — Dham Clothing carries the soul of Indian craft into every silhouette.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: '6rem 2.5rem', background: 'var(--cream-dark)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <p className="label" style={{ marginBottom: '0.5rem' }}>What we stand for</p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, marginBottom: '4rem' }}>
            Craft, <em style={{ color: 'var(--maroon)' }}>heritage</em> & the modern woman
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '3rem' }}>
            {[
              { num: '01', title: 'Rooted in Craft', body: 'Every piece is sourced directly from artisan clusters in Varanasi, Jaipur, Lucknow and Chanderi. We work with over 200 weavers and embroiderers across India.' },
              { num: '02', title: 'Honest Pricing', body: 'No middlemen, no markups. We work factory-direct so you get the finest Indian textiles at fair prices — without compromising on quality.' },
              { num: '03', title: 'Sustainable Fashion', body: 'Natural dyes, hand-woven fabrics, and zero-waste packaging. We believe luxury and sustainability go hand in hand.' },
              { num: '04', title: 'Made to Last', body: 'Fast fashion has no place in our story. Every Dham piece is designed to be worn again and again, passed down like a heirloom.' },
            ].map(v => (
              <div key={v.num}>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', fontWeight: 300, color: 'var(--border-strong)', display: 'block', marginBottom: '1rem', lineHeight: 1 }}>{v.num}</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: 400, marginBottom: '0.8rem' }}>{v.title}</h3>
                <p style={{ fontSize: '0.85rem', fontWeight: 300, lineHeight: 1.85, color: 'var(--muted)' }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section style={{ padding: '5rem 2.5rem', background: 'var(--ink)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '2rem', textAlign: 'center' }}>
          {[
            { num: '200+', label: 'Artisan Partners' },
            { num: '12,000+', label: 'Happy Customers' },
            { num: '8', label: 'States of Craft' },
            { num: '2019', label: 'Founded in Delhi' },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, color: 'var(--gold)', marginBottom: '0.4rem' }}>{s.num}</div>
              <div style={{ fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(245,239,224,0.45)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '6rem 2.5rem', background: 'var(--cream)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <p className="label" style={{ marginBottom: '0.5rem' }}>The People</p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, marginBottom: '3rem' }}>
            Faces behind <em style={{ color: 'var(--maroon)' }}>Dham</em>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '2.5rem' }}>
            {[
              { name: 'Meera Sharma', role: 'Founder & Creative Director', bg: 'linear-gradient(160deg,#6B1D1D,#3a0e0e)' },
              { name: 'Rahul Kapoor', role: 'Head of Sourcing', bg: 'linear-gradient(160deg,#C9933A,#8B5E1A)' },
              { name: 'Anjali Verma', role: 'Lead Designer', bg: 'linear-gradient(160deg,#1a3a5c,#0d2035)' },
            ].map(p => (
              <div key={p.name}>
                <div style={{ aspectRatio: '1', background: p.bg, borderRadius: 'var(--radius)', marginBottom: '1rem' }} />
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 400 }}>{p.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--muted)', letterSpacing: '0.05em', marginTop: '0.2rem' }}>{p.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 2.5rem', background: 'linear-gradient(135deg,var(--maroon),#1C1C1C)', textAlign: 'center' }}>
        <p className="label" style={{ color: 'rgba(245,239,224,0.5)', marginBottom: '0.8rem' }}>Join our world</p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, color: 'var(--cream)', marginBottom: '2rem' }}>
          Wear the <em style={{ color: 'var(--gold)' }}>story</em>
        </h2>
        <Link href="/#shop" className="btn btn-gold" style={{ fontSize: '0.68rem' }}>Explore Collection</Link>
      </section>
    </main>
  )
}
