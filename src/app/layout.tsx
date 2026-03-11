import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import CartDrawer from '@/components/CartDrawer'
import Toast from '@/components/Toast'
import AuthProvider from '@/components/AuthProvider'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'DHAM CLOTHING — Premium Indian Fashion',
  description: 'Rooted in Delhi, draped in heritage. Premium Indian fashion — Anarkalis, Lehengas, Indo-Western silhouettes crafted with finest fabrics.',
  keywords: 'Indian fashion, Anarkali, Lehenga, Indo-Western, Festive wear, Delhi fashion',
  openGraph: {
    title: 'DHAM CLOTHING',
    description: 'Premium Indian fashion rooted in Delhi heritage.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <CartDrawer />
          <Toast />
          <WhatsAppButton />
          <div className="page-enter">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}
