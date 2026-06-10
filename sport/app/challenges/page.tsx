'use client'

import { useState, useMemo } from 'react'
import { useAppStore } from '@/src/store'
import ChallengeCard from '@/src/components/challenges/ChallengeCard'
import ChallengeFilter from '@/src/components/challenges/ChallengeFilter'
import Link from 'next/link'

export default function ChallengesPage() {
  const { challenges, progress, currentUserId } = useAppStore()
  const [filters, setFilters] = useState({
    category: 'Tous',
    difficulty: 'Tous',
    search: '',
    sort: 'popular',
  })

  const joinedIds = new Set(
    progress.filter((p) => p.userId === currentUserId).map((p) => p.challengeId)
  )

  const filtered = useMemo(() => {
    let result = [...challenges]

    if (filters.category !== 'Tous') {
      result = result.filter((c) => c.category === filters.category)
    }
    if (filters.difficulty !== 'Tous') {
      result = result.filter((c) => c.difficulty === filters.difficulty)
    }
    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
      )
    }

    switch (filters.sort) {
      case 'popular':
        result.sort((a, b) => b.participants - a.participants)
        break
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'reward':
        result.sort((a, b) => b.reward - a.reward)
        break
      case 'duration':
        result.sort((a, b) => a.duration - b.duration)
        break
    }

    return result
  }, [challenges, filters])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Défis Sportifs</h1>
          <p className="mt-1 text-sm text-zinc-500">
            {challenges.length} défis disponibles · {filtered.length} résultats
          </p>
        </div>
        <Link
          href="/challenges/create"
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition-all hover:scale-[1.02]"
        >
          + Créer un défi
        </Link>
      </div>

      {/* Filter */}
      <div className="mb-8 rounded-xl border border-white/5 bg-zinc-900/50 p-5">
        <ChallengeFilter
          onFilter={(category, difficulty, search, sort) =>
            setFilters({ category, difficulty, search, sort })
          }
        />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-3 text-4xl">🔍</div>
          <h3 className="text-base font-semibold text-white">Aucun défi trouvé</h3>
          <p className="mt-1 text-sm text-zinc-500">Essayez d&apos;autres filtres ou créez votre propre défi</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              joined={joinedIds.has(challenge.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
