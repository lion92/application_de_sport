import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-zinc-950 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-rose-600 text-xs font-bold">
              SC
            </div>
            <span className="text-sm font-semibold text-white">
              Sport<span className="text-orange-400">Challenge</span>
            </span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4">
            {[
              { href: '/', label: 'Accueil' },
              { href: '/challenges', label: 'Défis' },
              { href: '/leaderboard', label: 'Classement' },
              { href: '/rewards', label: 'Récompenses' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-zinc-500 transition-colors hover:text-zinc-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-zinc-600">© 2026 SportChallenge</p>
        </div>
      </div>
    </footer>
  )
}
