import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'SportChallenge — Dépasse tes limites',
  description: 'Rejoins la communauté SportChallenge. Crée des défis sportifs, partage tes performances et gagne des récompenses.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${geist.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-zinc-950 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
