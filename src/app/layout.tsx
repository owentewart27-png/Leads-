import type { Metadata } from 'next'
import './globals.css'
import AppShell from '@/components/AppShell'

export const metadata: Metadata = {
  title: 'SiteDrop — Find Leads, Build Websites, Close Deals',
  description: 'Discover local businesses without websites, generate professional AI sites in seconds, and turn cold leads into paying clients.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
