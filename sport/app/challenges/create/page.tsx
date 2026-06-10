import ChallengeForm from '@/src/components/challenges/ChallengeForm'
import Link from 'next/link'

export default function CreateChallengePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-500">
        <Link href="/challenges" className="hover:text-zinc-300 transition-colors">Défis</Link>
        <span>/</span>
        <span className="text-zinc-300">Créer</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">Créer un défi</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Inspire la communauté avec ton propre challenge sportif
        </p>
      </div>

      <ChallengeForm />
    </div>
  )
}
