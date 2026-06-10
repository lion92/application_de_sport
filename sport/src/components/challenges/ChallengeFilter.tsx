'use client'

import { useState } from 'react'

const CATEGORIES = ['Tous', 'Course', 'Cyclisme', 'Natation', 'Yoga', 'HIIT', 'Force', 'Triathlon', 'Marche']
const DIFFICULTIES = ['Tous', 'Débutant', 'Intermédiaire', 'Difficile', 'Expert']
const SORT_OPTIONS = [
  { value: 'popular', label: 'Populaire' },
  { value: 'newest', label: 'Plus récent' },
  { value: 'reward', label: 'Récompense' },
  { value: 'duration', label: 'Durée' },
]

interface Props {
  onFilter: (category: string, difficulty: string, search: string, sort: string) => void
}

export default function ChallengeFilter({ onFilter }: Props) {
  const [category, setCategory] = useState('Tous')
  const [difficulty, setDifficulty] = useState('Tous')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('popular')

  const handleChange = (
    newCategory = category,
    newDifficulty = difficulty,
    newSearch = search,
    newSort = sort
  ) => {
    onFilter(newCategory, newDifficulty, newSearch, newSort)
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">🔍</span>
        <input
          type="text"
          placeholder="Rechercher un défi..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            handleChange(category, difficulty, e.target.value, sort)
          }}
          className="w-full rounded-xl border border-white/5 bg-zinc-900 py-2.5 pl-9 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/10"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat)
              handleChange(cat, difficulty, search, sort)
            }}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
              category === cat
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                : 'border border-white/5 bg-zinc-900 text-zinc-400 hover:border-white/10 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Difficulty + Sort */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Niveau:</span>
          <select
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value)
              handleChange(category, e.target.value, search, sort)
            }}
            className="rounded-lg border border-white/5 bg-zinc-900 px-2.5 py-1.5 text-xs text-white outline-none focus:border-orange-500/50"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Trier par:</span>
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value)
              handleChange(category, difficulty, search, e.target.value)
            }}
            className="rounded-lg border border-white/5 bg-zinc-900 px-2.5 py-1.5 text-xs text-white outline-none focus:border-orange-500/50"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
