'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/src/store'
import type { Challenge } from '@/src/types'

const CATEGORIES = ['Course', 'Cyclisme', 'Natation', 'Yoga', 'HIIT', 'Force', 'Triathlon', 'Marche', 'Autre']
const DIFFICULTIES: Challenge['difficulty'][] = ['Débutant', 'Intermédiaire', 'Difficile', 'Expert']

export default function ChallengeForm() {
  const router = useRouter()
  const { createChallenge } = useAppStore()
  const [rules, setRules] = useState([''])
  const [tags, setTags] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const [form, setForm] = useState({
    title: '',
    description: '',
    shortDescription: '',
    category: 'Course',
    difficulty: 'Intermédiaire' as Challenge['difficulty'],
    duration: 30,
    reward: 300,
    xpReward: 500,
    badgeReward: 1,
    startDate: '',
    endDate: '',
    image: '',
    isActive: true,
    isFeatured: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const filteredRules = rules.filter((r) => r.trim() !== '')
    const tagList = tags.split(',').map((t) => t.trim()).filter(Boolean)

    createChallenge({
      ...form,
      rules: filteredRules,
      tags: tagList,
    })

    setSubmitted(true)
    setTimeout(() => router.push('/challenges'), 1500)
  }

  if (submitted) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center">
        <div className="text-5xl">🎉</div>
        <h2 className="text-xl font-bold text-white">Défi créé avec succès !</h2>
        <p className="text-sm text-zinc-400">Redirection vers la liste des défis...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="rounded-xl border border-white/5 bg-zinc-900/50 p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Informations générales</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Titre du défi *</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Ex: 30 jours de course quotidienne"
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/10"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Description courte *</label>
            <input
              required
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              placeholder="Résumé en une phrase"
              maxLength={100}
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-orange-500/50"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Description complète *</label>
            <textarea
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
              placeholder="Décrivez votre défi en détail..."
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none resize-none focus:border-orange-500/50"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Catégorie</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500/50"
            >
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Difficulté</label>
            <select
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value as Challenge['difficulty'] })}
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500/50"
            >
              {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Duration & Rewards */}
      <div className="rounded-xl border border-white/5 bg-zinc-900/50 p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Durée & Récompenses</h2>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Durée (jours)</label>
            <input
              type="number"
              min={1}
              max={365}
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: Number(e.target.value) })}
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500/50"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Points de récompense</label>
            <input
              type="number"
              min={50}
              step={50}
              value={form.reward}
              onChange={(e) => setForm({ ...form, reward: Number(e.target.value) })}
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500/50"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">XP offerts</label>
            <input
              type="number"
              min={100}
              step={100}
              value={form.xpReward}
              onChange={(e) => setForm({ ...form, xpReward: Number(e.target.value) })}
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500/50"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Date de début</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500/50"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Date de fin</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500/50"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Tags (virgule séparés)</label>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="course, endurance, 30days"
              className="w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-orange-500/50"
            />
          </div>
        </div>
      </div>

      {/* Rules */}
      <div className="rounded-xl border border-white/5 bg-zinc-900/50 p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Règles du défi</h2>
        <div className="space-y-2">
          {rules.map((rule, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={rule}
                onChange={(e) => {
                  const updated = [...rules]
                  updated[i] = e.target.value
                  setRules(updated)
                }}
                placeholder={`Règle ${i + 1}`}
                className="flex-1 rounded-lg border border-white/5 bg-zinc-800 px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none focus:border-orange-500/50"
              />
              {rules.length > 1 && (
                <button
                  type="button"
                  onClick={() => setRules(rules.filter((_, idx) => idx !== i))}
                  className="rounded-lg border border-white/5 bg-zinc-800 px-2.5 text-xs text-zinc-500 hover:text-red-400 transition-colors"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => setRules([...rules, ''])}
            className="text-xs text-orange-400 hover:text-orange-300 transition-colors"
          >
            + Ajouter une règle
          </button>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition-all hover:shadow-orange-500/40 hover:scale-[1.01]"
      >
        Créer le défi 🚀
      </button>
    </form>
  )
}
