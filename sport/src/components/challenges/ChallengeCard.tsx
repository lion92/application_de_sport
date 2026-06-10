import Link from 'next/link'
import type { Challenge } from '@/src/types'
import { getDifficultyColor, getCategoryIcon } from '@/src/lib/utils'

interface Props {
  challenge: Challenge
  joined?: boolean
}

export default function ChallengeCard({ challenge, joined = false }: Props) {
  return (
    <Link href={`/challenges/${challenge.id}`} className="group block">
      <div className="relative overflow-hidden rounded-xl border border-white/5 bg-zinc-900/50 p-5 transition-all duration-300 hover:border-white/10 hover:bg-zinc-900 hover:shadow-xl hover:shadow-black/40 hover:-translate-y-0.5">
        {challenge.isFeatured && (
          <div className="absolute top-3 right-3 rounded-full bg-orange-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-orange-400 border border-orange-500/20">
            Populaire
          </div>
        )}

        {/* Header */}
        <div className="mb-3 flex items-start gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-xl">
            {getCategoryIcon(challenge.category)}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-white group-hover:text-orange-300 transition-colors">
              {challenge.title}
            </h3>
            <p className="mt-0.5 text-xs text-zinc-500">{challenge.shortDescription}</p>
          </div>
        </div>

        {/* Difficulty + Duration */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${getDifficultyColor(challenge.difficulty)}`}>
            {challenge.difficulty}
          </span>
          <span className="text-xs text-zinc-600">·</span>
          <span className="text-xs text-zinc-500">{challenge.duration} jours</span>
          <span className="text-xs text-zinc-600">·</span>
          <span className="text-xs text-zinc-500">{challenge.participants} participants</span>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-zinc-600">Taux de complétion</span>
            <span className="text-[10px] font-medium text-zinc-400">{challenge.completionRate}%</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-500 to-rose-500 transition-all duration-500"
              style={{ width: `${challenge.completionRate}%` }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-sm">🏆</span>
            <span className="text-xs font-semibold text-orange-400">{challenge.reward} pts</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs">⚡</span>
            <span className="text-xs text-yellow-400">+{challenge.xpReward} XP</span>
          </div>
          {joined && (
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20">
              Inscrit
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
