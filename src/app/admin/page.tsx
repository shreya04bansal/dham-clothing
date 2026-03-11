'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { products } from '@/lib/store'
import { Package, Users, ShoppingBag, TrendingUp, Eye } from 'lucide-react'
import Link from 'next/link'

export default function AdminPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products'>('overview')

  useEffect(() => {
    supabase.from('orders').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { setOrders(data || []); setLoading(false) })
  }, [])

  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0)
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'confirmed').length

  const stats = [
    { icon: <ShoppingBag size={20} strokeWidth={1.5} />, label: 'Total Orders', value: orders.length, color: 'var(--maroon)' },
    { icon: <TrendingUp size={20} strokeWidth={1.5} />, label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, color: 'var(--gold-dark)' },
    { icon: <Package size={20} strokeWidth={1.5} />, label: 'Pending Orders', value: pendingOrders, color: '#1a3a5c' },
    { icon: <Users size={20} strokeWidth={1.5} />, label: 'Products', value: products.length, color: '#4a1a5c' },
  ]

  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: '#f8f5f0' }}>
      {/* Header */}
      <div style={{ background: 'var(--ink)', padding: '2rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p className="label" style={{ color: 'var(--gold)', marginBottom: '0.3rem' }}>Admin Panel</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 300, color: 'var(--cream)' }}>Dham Dashboard</h1>
        </div>
        <Link href="/" className="btn btn-outline" style={{ fontSize: '0.62rem', color: 'var(--cream)', borderColor: 'rgba(245,239,224,0.2)' }}>View Store</Link>
      </div>

      <div style={{ padding: '2.5rem' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1.2rem', marginBottom: '2.5rem' }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '44px', height: '44px', background: `${s.color}15`, borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, flexShrink: 0 }}>{s.icon}</div>
              <div>
                <p style={{ fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.2rem' }}>{s.label}</p>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 300 }}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: '2rem' }}>
          {(['overview', 'orders', 'products'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '0.8rem 1.5rem',
              fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase',
              color: activeTab === tab ? 'var(--ink)' : 'var(--muted)',
              borderBottom: activeTab === tab ? '2px solid var(--gold)' : '2px solid transparent',
              marginBottom: '-1px',
            }}>{tab}</button>
          ))}
        </div>

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
            {loading ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--muted)', fontSize: '0.85rem' }}>Loading orders...</div>
            ) : orders.length === 0 ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--muted)', fontSize: '0.85rem' }}>No orders yet</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--cream-dark)' }}>
                    {['Order ID', 'Customer', 'Amount', 'Status', 'Date', 'Action'].map(h => (
                      <th key={h} style={{ padding: '0.9rem 1.2rem', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', textAlign: 'left', fontWeight: 500, color: 'var(--muted)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, i) => (
                    <tr key={order.id} style={{ borderBottom: '1px solid var(--border)', background: i % 2 === 0 ? 'white' : 'var(--cream)' }}>
                      <td style={{ padding: '1rem 1.2rem', fontSize: '0.72rem', fontFamily: 'monospace', color: 'var(--muted)' }}>#{order.id.slice(0,8).toUpperCase()}</td>
                      <td style={{ padding: '1rem 1.2rem', fontSize: '0.82rem' }}>{order.address?.name || '—'}</td>
                      <td style={{ padding: '1rem 1.2rem', fontSize: '0.85rem', fontWeight: 500 }}>₹{order.total?.toLocaleString('en-IN')}</td>
                      <td style={{ padding: '1rem 1.2rem' }}>
                        <select defaultValue={order.status} onChange={async (e) => {
                          await supabase.from('orders').update({ status: e.target.value }).eq('id', order.id)
                        }} style={{ background: 'none', border: '1px solid var(--border)', padding: '0.3rem 0.6rem', fontSize: '0.68rem', cursor: 'pointer', borderRadius: 'var(--radius)', outline: 'none' }}>
                          {['pending','confirmed','processing','shipped','delivered','cancelled'].map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td style={{ padding: '1rem 1.2rem', fontSize: '0.72rem', color: 'var(--muted)' }}>{new Date(order.created_at).toLocaleDateString('en-IN')}</td>
                      <td style={{ padding: '1rem 1.2rem' }}>
                        <Link href={`/order/${order.id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.65rem', color: 'var(--gold)' }}>
                          <Eye size={13} strokeWidth={1.5} /> View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '1.2rem' }}>
            {products.map(p => (
              <div key={p.id} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
                <div style={{ height: '120px', background: p.bg }} />
                <div style={{ padding: '1rem' }}>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', marginBottom: '0.2rem' }}>{p.name}</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>{p.fabric} · {p.category}</p>
                  <p style={{ fontSize: '0.85rem', fontWeight: 500 }}>₹{p.price.toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="admin-overview">
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 300, marginBottom: '1.2rem' }}>Recent Orders</h3>
              {orders.slice(0, 5).map(order => (
                <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--muted)', fontFamily: 'monospace' }}>#{order.id.slice(0,8).toUpperCase()}</span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 500 }}>₹{order.total?.toLocaleString('en-IN')}</span>
                  <span style={{ fontSize: '0.6rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{order.status}</span>
                </div>
              ))}
              {orders.length === 0 && <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>No orders yet</p>}
            </div>
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 300, marginBottom: '1.2rem' }}>Top Products</h3>
              {products.slice(0, 5).map(p => (
                <div key={p.id} style={{ display: 'flex', gap: '0.8rem', padding: '0.6rem 0', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
                  <div style={{ width: '36px', height: '44px', background: p.bg, borderRadius: 'var(--radius)', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.8rem', fontFamily: 'var(--font-serif)' }}>{p.name}</p>
                    <p style={{ fontSize: '0.68rem', color: 'var(--muted)' }}>₹{p.price.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>
            <style>{`@media(max-width:768px){.admin-overview{grid-template-columns:1fr!important}}`}</style>
          </div>
        )}
      </div>
    </main>
  )
}
