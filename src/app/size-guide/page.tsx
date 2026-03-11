export default function SizeGuidePage() {
  const measurements = [
    { size: 'XS', bust: '32"', waist: '26"', hips: '36"', inseam: '38"' },
    { size: 'S',  bust: '34"', waist: '28"', hips: '38"', inseam: '38"' },
    { size: 'M',  bust: '36"', waist: '30"', hips: '40"', inseam: '39"' },
    { size: 'L',  bust: '38"', waist: '32"', hips: '42"', inseam: '39"' },
    { size: 'XL', bust: '40"', waist: '34"', hips: '44"', inseam: '40"' },
    { size: 'XXL',bust: '42"', waist: '36"', hips: '46"', inseam: '40"' },
  ]

  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)', padding: 'calc(var(--nav-h) + 3rem) 2.5rem 5rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <p className="label" style={{ marginBottom: '0.5rem' }}>Fit & Sizing</p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, marginBottom: '0.8rem' }}>
          Size <em style={{ color: 'var(--maroon)' }}>Guide</em>
        </h1>
        <p style={{ fontSize: '0.88rem', fontWeight: 300, color: 'var(--muted)', lineHeight: 1.8, marginBottom: '3rem', maxWidth: '500px' }}>
          All measurements are in inches. We recommend measuring over your undergarments. When between sizes, size up for a more comfortable fit.
        </p>

        {/* Table */}
        <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--ink)', color: 'var(--cream)' }}>
                {['Size', 'Bust', 'Waist', 'Hips', 'Inseam'].map(h => (
                  <th key={h} style={{ padding: '1rem 1.2rem', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', textAlign: 'left', fontWeight: 400 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {measurements.map((row, i) => (
                <tr key={row.size} style={{ background: i % 2 === 0 ? 'var(--cream)' : 'var(--cream-dark)', borderBottom: '1px solid var(--border)' }}>
                  {[row.size, row.bust, row.waist, row.hips, row.inseam].map((val, j) => (
                    <td key={j} style={{ padding: '0.9rem 1.2rem', fontSize: j === 0 ? '0.82rem' : '0.85rem', fontWeight: j === 0 ? 500 : 300, letterSpacing: j === 0 ? '0.1em' : 0 }}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tips */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.5rem' }}>
          {[
            { title: 'How to measure', body: 'Use a soft measuring tape. Keep it snug but not tight against your body. Measure in front of a mirror for accuracy.' },
            { title: 'Lehenga & Anarkali', body: 'We recommend ordering your actual size. Our garments are designed with 1–2 inch ease for comfort.' },
            { title: 'Custom sizing', body: 'All pieces can be made to custom measurements at no extra charge. Contact us on WhatsApp before ordering.' },
          ].map(tip => (
            <div key={tip.title} style={{ padding: '1.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 400, marginBottom: '0.6rem' }}>{tip.title}</h3>
              <p style={{ fontSize: '0.8rem', fontWeight: 300, color: 'var(--muted)', lineHeight: 1.75 }}>{tip.body}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
