'use client'
import { useStore } from '@/lib/store'
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function CartDrawer() {
  const { cart, cartOpen, closeCart, removeFromCart, changeQty, cartTotal } = useStore()
  const total = cartTotal()
  const freeShippingLeft = Math.max(0, 2000 - total)

  return (
    <>
      <div onClick={closeCart} style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(28,28,28,0.5)',
        opacity: cartOpen ? 1 : 0,
        pointerEvents: cartOpen ? 'all' : 'none',
        transition: 'opacity 0.4s',
        backdropFilter: cartOpen ? 'blur(2px)' : 'none',
      }} />

      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: 'min(440px, 100vw)',
        background: 'var(--cream)', zIndex: 201,
        transform: cartOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.45s cubic-bezier(.23,1,.32,1)',
        display: 'flex', flexDirection: 'column',
        boxShadow: '-8px 0 40px rgba(28,28,28,0.12)',
      }}>

        {/* Header */}
        <div style={{
          padding: '1.5rem 2rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 300 }}>Your Selection</span>
            {cart.length > 0 && <span style={{ fontSize: '0.65rem', color: 'var(--muted)', marginLeft: '0.6rem' }}>({cart.length} {cart.length === 1 ? 'item' : 'items'})</span>}
          </div>
          <button onClick={closeCart} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', padding: '4px' }}>
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Free shipping progress */}
        {total > 0 && (
          <div style={{ padding: '0.75rem 2rem', background: freeShippingLeft === 0 ? 'rgba(201,147,58,0.1)' : 'rgba(28,28,28,0.04)', borderBottom: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.05em', color: freeShippingLeft === 0 ? 'var(--gold-dark)' : 'var(--muted)', marginBottom: '0.4rem' }}>
              {freeShippingLeft === 0 ? '✦ You\'ve unlocked free shipping!' : `Add ₹${freeShippingLeft.toLocaleString('en-IN')} more for free shipping`}
            </p>
            <div style={{ height: '2px', background: 'var(--border)', borderRadius: '1px' }}>
              <div style={{ height: '100%', background: 'var(--gold)', borderRadius: '1px', width: `${Math.min(100, (total / 2000) * 100)}%`, transition: 'width 0.5s var(--transition)' }} />
            </div>
          </div>
        )}

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem 2rem' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 0' }}>
              <ShoppingBag size={52} style={{ margin: '0 auto 1.2rem', opacity: 0.15, display: 'block' }} strokeWidth={1} />
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 300, color: 'var(--muted)', marginBottom: '0.5rem' }}>Your cart is beautifully empty</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '2rem' }}>Discover something special</p>
              <button onClick={closeCart} className="btn btn-dark" style={{ fontSize: '0.65rem' }}>Continue Shopping</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={`${item.id}-${item.size}`} style={{
                display: 'flex', gap: '1rem', padding: '1.3rem 0',
                borderBottom: '1px solid var(--border)',
                animation: 'fadeUp 0.3s var(--transition) both',
              }}>
                <Link href={`/product/${item.id}`} onClick={closeCart}>
                  <div style={{
                    width: '80px', height: '100px', flexShrink: 0,
                    background: item.bg, borderRadius: 'var(--radius)',
                  }} />
                </Link>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link href={`/product/${item.id}`} onClick={closeCart}>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 400, marginBottom: '0.2rem', color: 'var(--ink)' }}>{item.name}</div>
                  </Link>
                  <div style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                    Size {item.size}{item.fabric ? ` · ${item.fabric}` : ''}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.8rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button onClick={() => changeQty(item.id, item.size, -1)} style={{
                        width: '26px', height: '26px', border: '1px solid var(--border)',
                        background: 'none', cursor: 'pointer', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius)',
                      }}><Minus size={11} strokeWidth={1.5} /></button>
                      <span style={{ fontSize: '0.82rem', minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => changeQty(item.id, item.size, 1)} style={{
                        width: '26px', height: '26px', border: '1px solid var(--border)',
                        background: 'none', cursor: 'pointer', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius)',
                      }}><Plus size={11} strokeWidth={1.5} /></button>
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id, item.size)} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--muted)', alignSelf: 'flex-start', padding: '2px',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--maroon)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
                >
                  <X size={14} strokeWidth={1.5} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.2rem' }}>
              <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>Subtotal</span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 300 }}>₹{total.toLocaleString('en-IN')}</span>
            </div>
            <Link href="/checkout" onClick={closeCart}>
              <button className="btn btn-dark" style={{ width: '100%', justifyContent: 'center', gap: '0.6rem' }}>
                Proceed to Checkout <ArrowRight size={14} strokeWidth={1.5} />
              </button>
            </Link>
            <button onClick={closeCart} style={{
              width: '100%', background: 'none', border: 'none', cursor: 'pointer',
              marginTop: '0.8rem', fontSize: '0.68rem', letterSpacing: '0.15em',
              textTransform: 'uppercase', color: 'var(--muted)', padding: '0.5rem',
            }}>Continue Shopping</button>
          </div>
        )}
      </div>
    </>
  )
}
