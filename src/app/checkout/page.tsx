'use client'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'

const steps = ['Delivery', 'Payment', 'Review']

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart, showToast } = useStore()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', state: '', pin: '', upi: '' })
  const router = useRouter()
  const total = cartTotal()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handlePlaceOrder = () => {
    clearCart()
    showToast('Order placed successfully! 🎉')
    router.push('/order-success')
  }

  if (cart.length === 0) return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 300 }}>Your cart is empty</p>
      <Link href="/#shop" className="btn btn-dark" style={{ fontSize: '0.65rem' }}>Continue Shopping</Link>
    </main>
  )

  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 2rem', display: 'grid', gridTemplateColumns: '1fr 380px', gap: '3rem', alignItems: 'start' }} className="checkout-grid">

        {/* Left */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
            <Link href="/" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 400, letterSpacing: '0.2em' }}>DHAM</span>
              <span style={{ fontSize: '0.5rem', letterSpacing: '0.4em', color: 'var(--gold)' }}>CLOTHING</span>
            </Link>
          </div>

          {/* Steps */}
          <div style={{ display: 'flex', gap: '0', marginBottom: '2.5rem', borderBottom: '1px solid var(--border)' }}>
            {steps.map((s, i) => (
              <button key={s} onClick={() => i < step && setStep(i)} style={{
                background: 'none', border: 'none', cursor: i < step ? 'pointer' : 'default',
                padding: '0.8rem 1.5rem',
                fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase',
                color: i === step ? 'var(--ink)' : i < step ? 'var(--gold)' : 'var(--muted)',
                borderBottom: i === step ? '2px solid var(--gold)' : '2px solid transparent',
                marginBottom: '-1px',
              }}>{i + 1}. {s}</button>
            ))}
          </div>

          {/* Step 0: Delivery */}
          {step === 0 && (
            <div style={{ animation: 'fadeUp 0.3s ease both' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 300, marginBottom: '1.5rem' }}>Delivery Details</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {[
                  { name: 'name', label: 'Full Name', placeholder: 'Priya Sharma', col: 'span 2' },
                  { name: 'email', label: 'Email', placeholder: 'priya@email.com', col: 'span 2' },
                  { name: 'phone', label: 'Phone', placeholder: '+91 98765 43210' },
                  { name: 'pin', label: 'PIN Code', placeholder: '110001' },
                  { name: 'address', label: 'Address', placeholder: 'House no, Street, Area', col: 'span 2' },
                  { name: 'city', label: 'City', placeholder: 'New Delhi' },
                  { name: 'state', label: 'State', placeholder: 'Delhi' },
                ].map(f => (
                  <div key={f.name} style={{ gridColumn: f.col }}>
                    <label style={{ display: 'block', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.4rem' }}>{f.label}</label>
                    <input name={f.name} value={form[f.name as keyof typeof form]} onChange={handleChange} placeholder={f.placeholder} className="input" />
                  </div>
                ))}
              </div>
              <button onClick={() => setStep(1)} className="btn btn-dark" style={{ marginTop: '2rem', minWidth: '200px' }}>Continue to Payment</button>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div style={{ animation: 'fadeUp 0.3s ease both' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 300, marginBottom: '1.5rem' }}>Payment</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.5rem' }}>
                {[
                  { id: 'upi', label: 'UPI / GPay / PhonePe' },
                  { id: 'card', label: 'Credit / Debit Card' },
                  { id: 'cod', label: 'Cash on Delivery' },
                  { id: 'netbanking', label: 'Net Banking' },
                ].map(o => (
                  <label key={o.id} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem 1.2rem', border: '1px solid var(--border)', cursor: 'pointer', borderRadius: 'var(--radius)' }}>
                    <input type="radio" name="payment" value={o.id} style={{ accentColor: 'var(--gold)' }} />
                    <span style={{ fontSize: '0.85rem' }}>{o.label}</span>
                  </label>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => setStep(0)} className="btn btn-outline" style={{ fontSize: '0.65rem' }}><ArrowLeft size={14} /> Back</button>
                <button onClick={() => setStep(2)} className="btn btn-dark" style={{ fontSize: '0.65rem' }}>Review Order</button>
              </div>
            </div>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div style={{ animation: 'fadeUp 0.3s ease both' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 300, marginBottom: '1.5rem' }}>Review Order</h2>
              <div style={{ padding: '1.2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>Delivering to</p>
                <p style={{ fontSize: '0.88rem', fontWeight: 300 }}>{form.name} · {form.phone}</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{form.address}, {form.city}, {form.state} — {form.pin}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.5rem', color: 'var(--muted)' }}>
                <Shield size={14} strokeWidth={1.5} style={{ color: 'var(--gold)' }} />
                <span style={{ fontSize: '0.72rem' }}>Your payment information is encrypted and secure</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => setStep(1)} className="btn btn-outline" style={{ fontSize: '0.65rem' }}><ArrowLeft size={14} /> Back</button>
                <button onClick={handlePlaceOrder} className="btn btn-gold" style={{ fontSize: '0.65rem' }}>Place Order · ₹{total.toLocaleString('en-IN')}</button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div style={{ background: 'var(--cream-dark)', padding: '2rem', borderRadius: 'var(--radius)', position: 'sticky', top: 'calc(var(--nav-h) + 2rem)' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 300, marginBottom: '1.2rem' }}>Order Summary</h3>
          {cart.map(item => (
            <div key={`${item.id}-${item.size}`} style={{ display: 'flex', gap: '0.8rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: '56px', height: '70px', background: item.bg, borderRadius: 'var(--radius)', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.92rem' }}>{item.name}</p>
                <p style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>Size {item.size} · Qty {item.qty}</p>
                <p style={{ fontSize: '0.82rem', fontWeight: 500, marginTop: '0.2rem' }}>₹{(item.price * item.qty).toLocaleString('en-IN')}</p>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {[
              { label: 'Subtotal', val: `₹${total.toLocaleString('en-IN')}` },
              { label: 'Shipping', val: total >= 2000 ? 'FREE' : '₹150' },
              { label: 'Total', val: `₹${(total >= 2000 ? total : total + 150).toLocaleString('en-IN')}`, bold: true },
            ].map(r => (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', color: r.bold ? 'var(--ink)' : 'var(--muted)', fontWeight: r.bold ? 500 : 300 }}>{r.label}</span>
                <span style={{ fontSize: r.bold ? '1rem' : '0.8rem', fontWeight: r.bold ? 500 : 300, color: r.val === 'FREE' ? 'var(--gold-dark)' : 'var(--ink)' }}>{r.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .checkout-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
