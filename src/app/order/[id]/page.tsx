'use client'
import { useEffect, useState, use } from 'react'
import { supabase } from '@/lib/supabase'
import { CheckCircle, Circle, Package, Truck, Home, Clock } from 'lucide-react'
import Link from 'next/link'

const statusSteps = [
  { key: 'confirmed', label: 'Order Confirmed', icon: CheckCircle, desc: 'Your order has been placed and confirmed' },
  { key: 'processing', label: 'Processing', icon: Package, desc: 'Your items are being prepared' },
  { key: 'shipped', label: 'Shipped', icon: Truck, desc: 'Your order is on its way' },
  { key: 'delivered', label: 'Delivered', icon: Home, desc: 'Order delivered successfully' },
]

export default function OrderTrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('orders').select('*').eq('id', id).single()
      .then(({ data }) => { setOrder(data); setLoading(false) })
  }, [id])

  const currentStep = order ? statusSteps.findIndex(s => s.key === order.status) : 0

  if (loading) return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '32px', height: '32px', border: '2px solid var(--border)', borderTopColor: 'var(--gold)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </main>
  )

  if (!order) return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 300 }}>Order not found</p>
      <Link href="/account" className="btn btn-dark" style={{ fontSize: '0.65rem' }}>Back to Account</Link>
    </main>
  )

  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '3rem 2rem' }}>
        <p className="label" style={{ marginBottom: '0.5rem' }}>Order Tracking</p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem,4vw,2.5rem)', fontWeight: 300, marginBottom: '0.4rem' }}>
          Order <em style={{ color: 'var(--maroon)' }}>#{id.slice(0, 8).toUpperCase()}</em>
        </h1>
        <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '3rem' }}>
          Placed on {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>

        {/* Tracking Steps */}
        <div style={{ marginBottom: '3rem' }}>
          {statusSteps.map((step, i) => {
            const done = i <= currentStep
            const active = i === currentStep
            const Icon = step.icon
            return (
              <div key={step.key} style={{ display: 'flex', gap: '1.2rem', paddingBottom: i < statusSteps.length - 1 ? '2rem' : 0, position: 'relative' }}>
                {i < statusSteps.length - 1 && (
                  <div style={{ position: 'absolute', left: '15px', top: '32px', bottom: 0, width: '2px', background: done ? 'var(--gold)' : 'var(--border)', transition: 'background 0.5s' }} />
                )}
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: done ? 'var(--gold)' : 'var(--cream-dark)', border: active ? '2px solid var(--gold)' : '2px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.3s', zIndex: 1 }}>
                  <Icon size={14} strokeWidth={1.5} color={done ? 'var(--ink)' : 'var(--muted)'} />
                </div>
                <div style={{ paddingTop: '4px' }}>
                  <p style={{ fontSize: '0.82rem', fontWeight: done ? 500 : 300, color: done ? 'var(--ink)' : 'var(--muted)', marginBottom: '0.2rem' }}>{step.label}</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{active ? step.desc : done ? '✓ Completed' : 'Pending'}</p>
                  {active && order.tracking_id && (
                    <p style={{ fontSize: '0.7rem', color: 'var(--gold)', marginTop: '0.3rem', letterSpacing: '0.05em' }}>Tracking ID: {order.tracking_id}</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Order Items */}
        <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 300, marginBottom: '1rem' }}>Items Ordered</h3>
          {order.items?.map((item: any, i: number) => (
            <div key={i} style={{ display: 'flex', gap: '1rem', padding: '0.8rem 0', borderBottom: i < order.items.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ width: '48px', height: '60px', background: item.bg, borderRadius: 'var(--radius)', flexShrink: 0 }} />
              <div>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem' }}>{item.name}</p>
                <p style={{ fontSize: '0.68rem', color: 'var(--muted)' }}>Size {item.size} · Qty {item.qty}</p>
                <p style={{ fontSize: '0.8rem', fontWeight: 500, marginTop: '0.2rem' }}>₹{(item.price * item.qty).toLocaleString('en-IN')}</p>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Total</span>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 300 }}>₹{order.total?.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <Link href="/account" style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          ← Back to Account
        </Link>
      </div>
    </main>
  )
}
