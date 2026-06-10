'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useAppStore } from '@/src/store'
import { getLevelTitle } from '@/src/lib/utils'

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/challenges', label: 'Défis' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/leaderboard', label: 'Classement' },
  { href: '/rewards', label: 'Récompenses' },
  { href: '/social', label: 'Social' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { users, currentUserId } = useAppStore()
  const currentUser = users.find((u) => u.id === currentUserId)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-rose-600 text-sm font-bold shadow-lg shadow-orange-500/25 transition-transform group-hover:scale-105">
              SC
            </div>
            <span className="text-lg font-bold text-white">
              Sport<span className="text-orange-400">Challenge</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-orange-500/10 text-orange-400'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* User Info */}
          <div className="flex items-center gap-3">
            {currentUser && (
              <div className="hidden items-center gap-2 sm:flex">
                <div className="text-right">
                  <p className="text-xs font-semibold text-white">{currentUser.name}</p>
                  <p className="text-xs text-zinc-500">
                    Niv. {currentUser.level} · {getLevelTitle(currentUser.level)}
                  </p>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-rose-500 text-sm font-bold text-white ring-2 ring-orange-500/20">
                  {currentUser.name.charAt(0)}
                </div>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 hover:text-white transition-colors md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? '✕' : '☰'}
            </button>

            <Link
              href="/challenges/create"
              className="hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 px-3 py-1.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition-all hover:shadow-orange-500/40 hover:scale-[1.02] sm:flex"
            >
              + Créer
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-white/5 bg-zinc-950 px-4 py-3 md:hidden">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive ? 'text-orange-400' : 'text-zinc-400'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <Link
            href="/challenges/create"
            onClick={() => setMenuOpen(false)}
            className="mt-2 block rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 px-3 py-2.5 text-center text-sm font-semibold text-white"
          >
            + Créer un défi
          </Link>
        </div>
      )}
    </header>
  )
}
