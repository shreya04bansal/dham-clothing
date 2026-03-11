'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(''); setSuccess(''); setLoading(true)

    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password })
        if (error) throw error
        router.push('/account')
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: { data: { full_name: form.name } }
        })
        if (error) throw error
        setSuccess('Account created! Please check your email to verify.')
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(form.email, {
          redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/reset`,
        })
        if (error) throw error
        setSuccess('Password reset link sent to your email.')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback` }
    })
  }

  return (
    <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--cream)', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="auth-grid">

      {/* Left visual */}
      <div style={{ background: 'linear-gradient(160deg,#6B1D1D,#1C1C1C)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '3rem', position: 'relative', overflow: 'hidden' }} className="hide-mobile">
        <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'repeating-linear-gradient(45deg, #C9933A 0, #C9933A 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p className="label" style={{ color: 'rgba(245,239,224,0.6)', marginBottom: '1rem' }}>Welcome to</p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', fontWeight: 300, color: 'var(--cream)', lineHeight: 1.1, marginBottom: '1rem' }}>
            The world of<br /><em style={{ color: 'var(--gold)' }}>Dham Clothing</em>
          </h2>
          <p style={{ fontSize: '0.85rem', fontWeight: 300, color: 'rgba(245,239,224,0.55)', lineHeight: 1.8, maxWidth: '320px' }}>
            Sign in to track orders, save your wishlist and get early access to new collections.
          </p>
        </div>
      </div>

      {/* Right form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 2rem' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <Link href="/" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 400, letterSpacing: '0.2em', display: 'flex', flexDirection: 'column', lineHeight: 1, marginBottom: '2.5rem' }}>
            <span>DHAM</span>
            <span style={{ fontSize: '0.5rem', letterSpacing: '0.4em', color: 'var(--gold)' }}>CLOTHING</span>
          </Link>

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 300, marginBottom: '0.3rem' }}>
            {mode === 'login' ? 'Welcome back' : mode === 'signup' ? 'Create account' : 'Reset password'}
          </h1>
          <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '2rem' }}>
            {mode === 'login' ? "Don't have an account? " : mode === 'signup' ? 'Already have an account? ' : ''}
            {mode !== 'forgot' && (
              <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gold)', fontSize: '0.78rem', padding: 0 }}>
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            )}
          </p>

          {error && <div style={{ background: 'rgba(107,29,29,0.08)', border: '1px solid rgba(107,29,29,0.2)', color: 'var(--maroon)', padding: '0.8rem 1rem', fontSize: '0.78rem', marginBottom: '1.2rem', borderRadius: 'var(--radius)' }}>{error}</div>}
          {success && <div style={{ background: 'rgba(201,147,58,0.08)', border: '1px solid var(--border)', color: 'var(--gold-dark)', padding: '0.8rem 1rem', fontSize: '0.78rem', marginBottom: '1.2rem', borderRadius: 'var(--radius)' }}>{success}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mode === 'signup' && (
              <div>
                <label style={{ display: 'block', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.4rem' }}>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Priya Sharma" className="input" required />
              </div>
            )}
            <div>
              <label style={{ display: 'block', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.4rem' }}>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="priya@email.com" className="input" required />
            </div>
            {mode !== 'forgot' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <label style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>Password</label>
                  {mode === 'login' && <button type="button" onClick={() => setMode('forgot')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.65rem', color: 'var(--gold)' }}>Forgot?</button>}
                </div>
                <div style={{ position: 'relative' }}>
                  <input name="password" type={showPass ? 'text' : 'password'} value={form.password} onChange={handleChange} placeholder="••••••••" className="input" required style={{ paddingRight: '3rem' }} />
                  <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)' }}>
                    {showPass ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                  </button>
                </div>
              </div>
            )}

            <button type="submit" className="btn btn-dark" disabled={loading} style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Send Reset Link'}
              {!loading && <ArrowRight size={14} strokeWidth={1.5} />}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            <span style={{ fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.1em' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
          </div>

          <button onClick={handleGoogle} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', gap: '0.8rem' }}>
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .auth-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </main>
  )
}
