'use client'

import { useAppStore } from '@/src/store'
import { getDifficultyColor, getCategoryIcon, formatDate } from '@/src/lib/utils'
import type { Challenge, User, Comment } from '@/src/types'
import Link from 'next/link'
import { useState } from 'react'

interface Props {
  challenge: Challenge
  users: User[]
  comments: Comment[]
  author?: User
}

export default function ChallengeDetailClient({ challenge, users, comments: initialComments, author }: Props) {
  const { progress, currentUserId, joinChallenge, leaveChallenge, addComment, gainXP } = useAppStore()
  const [newComment, setNewComment] = useState('')
  const [storeComments] = useState(initialComments)

  const userProgress = progress.find(
    (p) => p.userId === currentUserId && p.challengeId === challenge.id
  )
  const isJoined = !!userProgress
  const isCompleted = userProgress?.status === 'completed'

  const handleJoin = () => {
    if (isJoined) {
      leaveChallenge(challenge.id)
    } else {
      joinChallenge(challenge.id)
      gainXP(50)
    }
  }

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return
    addComment(newComment, undefined, challenge.id)
    setNewComment('')
  }

  const allComments = [
    ...storeComments,
    ...useAppStore.getState().comments.filter(
      (c) => c.challengeId === challenge.id && !storeComments.find((ic) => ic.id === c.id)
    ),
  ]

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-500">
        <Link href="/challenges" className="hover:text-zinc-300 transition-colors">Défis</Link>
        <span>/</span>
        <span className="text-zinc-300">{challenge.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="text-2xl">{getCategoryIcon(challenge.category)}</span>
              <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                {challenge.difficulty}
              </span>
              {challenge.isFeatured && (
                <span className="rounded-full bg-orange-500/10 border border-orange-500/20 px-2.5 py-1 text-xs font-medium text-orange-400">
                  🔥 Populaire
                </span>
              )}
              {isCompleted && (
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-xs font-medium text-emerald-400">
                  ✅ Terminé
                </span>
              )}
            </div>
            <h1 className="text-2xl font-black text-white sm:text-3xl">{challenge.title}</h1>
            <p className="mt-2 text-zinc-400">{challenge.description}</p>
          </div>

          {/* Progress bar (if joined) */}
          {isJoined && userProgress && (
            <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold text-orange-300">Votre progression</span>
                <span className="text-sm font-black text-white">{userProgress.progressPercent}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-500 to-rose-500 transition-all duration-700"
                  style={{ width: `${userProgress.progressPercent}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-zinc-500">
                <span>🔥 Série de {userProgress.currentStreak} jours</span>
                <span>{userProgress.daysCompleted} jours complétés</span>
              </div>
            </div>
          )}

          {/* Rules */}
          {challenge.rules.length > 0 && (
            <div className="rounded-xl border border-white/5 bg-zinc-900/50 p-5">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-400">Règles</h2>
              <ul className="space-y-2">
                {challenge.rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-[10px] font-bold text-orange-400">
                      {i + 1}
                    </span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          {challenge.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {challenge.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-zinc-800 px-3 py-1 text-xs text-zinc-400">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Comments */}
          <div>
            <h2 className="mb-4 text-base font-bold text-white">
              Commentaires ({allComments.length})
            </h2>
            <div className="space-y-3 mb-4">
              {allComments.map((comment) => {
                const commentAuthor = users.find((u) => u.id === comment.userId)
                return (
                  <div key={comment.id} className="flex items-start gap-3 rounded-xl border border-white/5 bg-zinc-900/30 p-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-zinc-700 text-xs font-bold text-white">
                      {commentAuthor?.name.charAt(0) ?? '?'}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-zinc-300">{commentAuthor?.name}</p>
                      <p className="mt-0.5 text-sm text-zinc-400">{comment.content}</p>
                    </div>
                  </div>
                )
              })}
              {allComments.length === 0 && (
                <p className="text-sm text-zinc-600 text-center py-4">Soyez le premier à commenter!</p>
              )}
            </div>
            <form onSubmit={handleComment} className="flex gap-2">
              <input
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Ajouter un commentaire..."
                className="flex-1 rounded-xl border border-white/5 bg-zinc-900 px-4 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/10"
              />
              <button
                type="submit"
                className="rounded-xl bg-orange-500/20 px-4 py-2.5 text-sm font-medium text-orange-400 transition-colors hover:bg-orange-500/30"
              >
                Envoyer
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          {/* Join button */}
          <button
            onClick={handleJoin}
            className={`w-full rounded-xl py-3 text-sm font-bold transition-all ${
              isJoined
                ? 'border border-zinc-700 bg-zinc-800 text-zinc-300 hover:border-red-500/50 hover:text-red-400'
                : 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-[1.02]'
            }`}
          >
            {isJoined ? '✓ Inscrit — Quitter' : '+ Rejoindre le défi'}
          </button>

          {/* Stats */}
          <div className="rounded-xl border border-white/5 bg-zinc-900/50 p-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Détails</h3>
            {[
              { label: 'Participants', value: `${challenge.participants}` },
              { label: 'Durée', value: `${challenge.duration} jours` },
              { label: 'Taux de complétion', value: `${challenge.completionRate}%` },
              { label: 'Début', value: formatDate(challenge.startDate) },
              { label: 'Fin', value: formatDate(challenge.endDate) },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">{label}</span>
                <span className="text-xs font-medium text-white">{value}</span>
              </div>
            ))}
          </div>

          {/* Rewards */}
          <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Récompenses</h3>
            <div className="flex items-center gap-2">
              <span>🏆</span>
              <span className="text-sm font-bold text-yellow-400">{challenge.reward} points</span>
            </div>
            <div className="flex items-center gap-2">
              <span>⚡</span>
              <span className="text-sm font-bold text-yellow-400">+{challenge.xpReward} XP</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🎖️</span>
              <span className="text-sm font-bold text-yellow-400">{challenge.badgeReward} badge(s)</span>
            </div>
          </div>

          {/* Author */}
          {author && (
            <div className="rounded-xl border border-white/5 bg-zinc-900/50 p-4">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">Créé par</h3>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-rose-500 text-sm font-bold text-white">
                  {author.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{author.name}</p>
                  <p className="text-xs text-zinc-500">Niveau {author.level}</p>
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
