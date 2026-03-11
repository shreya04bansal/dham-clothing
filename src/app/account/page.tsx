'use client'
import { useAuthStore } from '@/lib/authStore'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { Package, Heart, User, LogOut, ChevronRight, MapPin } from 'lucide-react'

export default function AccountPage() {
  const { user, signOut, loading } = useAuthStore()
  const router = useRouter()
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    if (!loading && !user) router.push('/auth')
  }, [user, loading])

  useEffect(() => {
    if (user) {
      supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
        .then(({ data }) => setOrders(data || []))
    }
  }, [user])

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  if (loading || !user) return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '32px', height: '32px', border: '2px solid var(--border)', borderTopColor: 'var(--gold)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </main>
  )

  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,var(--ink),#2d1a0e)', padding: '3rem 2.5rem' }}>
        <p className="label" style={{ color: 'rgba(245,239,224,0.5)', marginBottom: '0.5rem' }}>My Account</p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem,4vw,2.5rem)', fontWeight: 300, color: 'var(--cream)' }}>
          Welcome, <em style={{ color: 'var(--gold)' }}>{user.full_name?.split(' ')[0] || 'Dear'}</em>
        </h1>
        <p style={{ fontSize: '0.78rem', color: 'rgba(245,239,224,0.5)', marginTop: '0.4rem' }}>{user.email}</p>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '3rem 2.5rem', display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2.5rem', alignItems: 'start' }} className="account-grid">

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {[
            { icon: <Package size={16} strokeWidth={1.5} />, label: 'My Orders', href: '#orders' },
            { icon: <Heart size={16} strokeWidth={1.5} />, label: 'Wishlist', href: '/wishlist' },
            { icon: <MapPin size={16} strokeWidth={1.5} />, label: 'Addresses', href: '#addresses' },
            { icon: <User size={16} strokeWidth={1.5} />, label: 'Profile Settings', href: '#profile' },
          ].map(item => (
            <Link key={item.label} href={item.href} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0.9rem 1.2rem', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', color: 'var(--ink)',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--cream-dark)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--gold)' }}>{item.icon}</span>
                {item.label}
              </div>
              <ChevronRight size={14} strokeWidth={1.5} style={{ color: 'var(--muted)' }} />
            </Link>
          ))}
          <button onClick={handleSignOut} style={{
            display: 'flex', alignItems: 'center', gap: '0.8rem',
            padding: '0.9rem 1.2rem', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', background: 'none', cursor: 'pointer',
            fontSize: '0.8rem', color: 'var(--maroon)', marginTop: '0.5rem',
            transition: 'all 0.2s',
          }}>
            <LogOut size={16} strokeWidth={1.5} />
            Sign Out
          </button>
        </div>

        {/* Main content */}
        <div>
          {/* Orders */}
          <div id="orders" style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 300, marginBottom: '1.2rem' }}>My Orders</h2>
            {orders.length === 0 ? (
              <div style={{ padding: '3rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', textAlign: 'center' }}>
                <Package size={40} style={{ margin: '0 auto 1rem', opacity: 0.15, display: 'block' }} strokeWidth={1} />
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 300, color: 'var(--muted)', marginBottom: '1rem' }}>No orders yet</p>
                <Link href="/#shop" className="btn btn-dark" style={{ fontSize: '0.65rem' }}>Start Shopping</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {orders.map(order => (
                  <div key={order.id} style={{ padding: '1.2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.72rem', letterSpacing: '0.1em', color: 'var(--muted)' }}>Order #{order.id.slice(0, 8).toUpperCase()}</span>
                      <span style={{
                        fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                        padding: '0.2rem 0.6rem', borderRadius: '999px',
                        background: order.status === 'delivered' ? 'rgba(201,147,58,0.1)' : 'rgba(28,28,28,0.06)',
                        color: order.status === 'delivered' ? 'var(--gold-dark)' : 'var(--ink)',
                      }}>{order.status}</span>
                    </div>
                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 300 }}>₹{order.total?.toLocaleString('en-IN')}</p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: '0.2rem' }}>{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    {order.tracking_id && (
                      <Link href={`/order/${order.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.8rem', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                        Track Order <ChevronRight size={12} />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .account-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </main>
  )
}
