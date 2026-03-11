'use client'
import { useStore } from '@/lib/store'
import { X, Plus, Minus, ShoppingBag } from 'lucide-react'

export default function CartDrawer() {
  const { cart, cartOpen, closeCart, removeFromCart, changeQty, cartTotal } = useStore()

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'rgba(28,28,28,0.5)',
          opacity: cartOpen ? 1 : 0,
          pointerEvents: cartOpen ? 'all' : 'none',
          transition: 'opacity 0.4s',
        }}
      />

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: 'min(420px, 100vw)',
        background: '#F5EFE0', zIndex: 201,
        transform: cartOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.45s cubic-bezier(.23,1,.32,1)',
        display: 'flex', flexDirection: 'column',
      }}>

        {/* Header */}
        <div style={{
          padding: '1.5rem 2rem',
          borderBottom: '1px solid rgba(201,147,58,0.25)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.4rem', fontWeight: 300, letterSpacing: '0.08em',
          }}>Your Selection</span>
          <button onClick={closeCart} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#8a7f79', padding: '4px',
          }}>
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 2rem' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <ShoppingBag size={48} style={{ margin: '0 auto 1rem', opacity: 0.2, display: 'block' }} />
              <p style={{ fontSize: '0.88rem', color: '#8a7f79' }}>Your cart is beautifully empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} style={{
                display: 'flex', gap: '1rem', padding: '1.2rem 0',
                borderBottom: '1px solid rgba(201,147,58,0.2)',
              }}>
                <div style={{
                  width: '80px', height: '100px', flexShrink: 0,
                  background: item.bg, borderRadius: '2px',
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1rem', fontWeight: 400, marginBottom: '0.2rem',
                  }}>{item.name}</div>
                  <div style={{
                    fontSize: '0.7rem', color: '#8a7f79',
                    letterSpacing: '0.05em', marginBottom: '0.3rem',
                  }}>Size {item.size}</div>
                  {item.fabric && (
                    <div style={{ fontSize: '0.68rem', color: '#C9933A', letterSpacing: '0.05em', marginBottom: '0.8rem' }}>
                      {item.fabric}
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button onClick={() => changeQty(item.id, -1)} style={{
                        width: '26px', height: '26px', border: '1px solid rgba(201,147,58,0.4)',
                        background: 'none', cursor: 'pointer', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                      }}><Minus size={12} /></button>
                      <span style={{ fontSize: '0.82rem', minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => changeQty(item.id, 1)} style={{
                        width: '26px', height: '26px', border: '1px solid rgba(201,147,58,0.4)',
                        background: 'none', cursor: 'pointer', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                      }}><Plus size={12} /></button>
                    </div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id)} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#8a7f79', alignSelf: 'flex-start', padding: '2px',
                }}>
                  <X size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid rgba(201,147,58,0.25)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#8a7f79' }}>Subtotal</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.4rem', fontWeight: 300 }}>₹{cartTotal().toLocaleString('en-IN')}</span>
            </div>
            <p style={{ fontSize: '0.7rem', color: '#8a7f79', marginBottom: '1.2rem' }}>
              Free shipping on orders above ₹2,000
            </p>
            <button style={{
              width: '100%', background: '#1C1C1C', color: '#F5EFE0',
              border: 'none', cursor: 'pointer', padding: '1rem',
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.72rem', fontWeight: 400,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              transition: 'background 0.3s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = '#C9933A')}
              onMouseLeave={e => (e.currentTarget.style.background = '#1C1C1C')}
            >
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  )
}
