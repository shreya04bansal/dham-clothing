import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import CartDrawer from '@/components/CartDrawer'

export const metadata: Metadata = {
  title: 'DHAM CLOTHING — Luxury Dresses',
  description: 'Luxury dresses crafted for the modern woman.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <CartDrawer />
        {children}
      </body>
    </html>
  )
}
