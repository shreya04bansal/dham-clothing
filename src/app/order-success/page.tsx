'use client'
import Link from 'next/link'

export default function OrderSuccess() {
  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px', padding: '3rem 2rem' }}>
        <div style={{ width: '72px', height: '72px', background: 'var(--cream-dark)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', fontSize: '1.8rem' }}>✦</div>
        <p className="label" style={{ marginBottom: '0.5rem', color: 'var(--gold)' }}>Order Confirmed</p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 300, marginBottom: '1rem', lineHeight: 1.2 }}>
          Thank you for your <em style={{ color: 'var(--maroon)' }}>order</em>
        </h1>
        <p style={{ fontSize: '0.88rem', fontWeight: 300, color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2.5rem' }}>
          Your Dham Clothing order has been placed successfully. You'll receive a confirmation email shortly with tracking details.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn btn-dark" style={{ fontSize: '0.65rem' }}>Continue Shopping</Link>
          <Link href="/collections/new" className="btn btn-outline" style={{ fontSize: '0.65rem' }}>New Arrivals</Link>
        </div>
      </div>
    </main>
  )
}
