'use client'

import { useAppStore } from '@/src/store'
import StatCard from '@/src/components/dashboard/StatCard'
import XPProgressBar from '@/src/components/dashboard/XPProgressBar'
import ActiveChallengeCard from '@/src/components/dashboard/ActiveChallengeCard'
import { getLevelTitle, getRarityColor } from '@/src/lib/utils'
import badgesData from '@/src/data/badges.json'
import type { Badge } from '@/src/types'
import Link from 'next/link'

export default function DashboardPage() {
  const { users, currentUserId, challenges, progress } = useAppStore()
  const currentUser = users.find((u) => u.id === currentUserId)
  const userProgress = progress.filter((p) => p.userId === currentUserId)
  const activeProgress = userProgress.filter((p) => p.status === 'active')
  const completedProgress = userProgress.filter((p) => p.status === 'completed')

  const activeChallenges = activeProgress
    .map((p) => ({
      challenge: challenges.find((c) => c.id === p.challengeId),
      progress: p,
    }))
    .filter((item) => !!item.challenge)

  const badges = (badgesData as Badge[]).filter((b) =>
    currentUser?.badges.includes(b.id)
  )
  const allBadges = badgesData as Badge[]

  if (!currentUser) return null

  const maxStreak = userProgress.reduce((max, p) => Math.max(max, p.bestStreak), 0)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Bienvenue, {currentUser.name} — {getLevelTitle(currentUser.level)}
        </p>
      </div>

      {/* XP Progress */}
      <div className="mb-6">
        <XPProgressBar user={currentUser} />
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid gap-4 grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Défis actifs"
          value={activeProgress.length}
          subtitle="En cours"
          icon="🎯"
          accent="orange"
        />
        <StatCard
          title="Terminés"
          value={completedProgress.length}
          subtitle={`sur ${userProgress.length} total`}
          icon="✅"
          accent="green"
        />
        <StatCard
          title="Badges"
          value={badges.length}
          subtitle={`sur ${allBadges.length} disponibles`}
          icon="🎖️"
          accent="purple"
        />
        <StatCard
          title="Meilleure série"
          value={`${maxStreak}j`}
          subtitle="Record personnel"
          icon="🔥"
          accent="yellow"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Active Challenges */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Défis en cours</h2>
            <Link href="/challenges" className="text-sm text-orange-400 hover:text-orange-300 transition-colors">
              Explorer →
            </Link>
          </div>

          {activeChallenges.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 py-12 text-center">
              <div className="mb-3 text-3xl">🏁</div>
              <h3 className="text-sm font-semibold text-white">Aucun défi actif</h3>
              <p className="mt-1 text-xs text-zinc-500">Rejoins un défi pour commencer</p>
              <Link
                href="/challenges"
                className="mt-4 rounded-lg bg-orange-500/20 px-4 py-2 text-xs font-medium text-orange-400 transition-colors hover:bg-orange-500/30"
              >
                Voir les défis
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {activeChallenges.map(({ challenge, progress: p }) => (
                <ActiveChallengeCard
                  key={p.id}
                  challenge={challenge!}
                  progress={p}
                />
              ))}
            </div>
          )}

          {/* Completed */}
          {completedProgress.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-4 text-base font-bold text-white">Défis terminés</h2>
              <div className="space-y-2">
                {completedProgress.map((p) => {
                  const ch = challenges.find((c) => c.id === p.challengeId)
                  if (!ch) return null
                  return (
                    <div
                      key={p.id}
                      className="flex items-center justify-between rounded-xl border border-emerald-500/10 bg-emerald-500/5 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">✅</span>
                        <div>
                          <p className="text-sm font-medium text-white">{ch.title}</p>
                          <p className="text-xs text-zinc-500">
                            Série max: {p.bestStreak} jours
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-400">+{ch.xpReward} XP</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Badges */}
        <aside>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Badges</h2>
            <Link href="/rewards" className="text-sm text-orange-400 hover:text-orange-300 transition-colors">
              Tous →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {allBadges.map((badge) => {
              const owned = currentUser.badges.includes(badge.id)
              return (
                <div
                  key={badge.id}
                  className={`rounded-xl border p-3 text-center transition-all ${
                    owned
                      ? 'border-white/10 bg-zinc-900/50'
                      : 'border-white/5 bg-zinc-900/20 opacity-40 grayscale'
                  }`}
                >
                  <div className="mb-1 text-2xl">{badge.icon}</div>
                  <p className="text-xs font-semibold text-white leading-tight">{badge.name}</p>
                  <p className={`mt-0.5 text-[10px] font-medium ${getRarityColor(badge.rarity)}`}>
                    {badge.rarity}
                  </p>
                </div>
              )
            })}
          </div>

          {/* User info */}
          <div className="mt-4 rounded-xl border border-white/5 bg-zinc-900/50 p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Profil</h3>
            <p className="text-sm font-bold text-white">{currentUser.name}</p>
            <p className="text-xs text-zinc-500">{currentUser.bio}</p>
            <p className="text-xs text-zinc-600">📍 {currentUser.location}</p>
            <div className="flex gap-4 pt-1">
              <div>
                <p className="text-sm font-bold text-white">{currentUser.followers}</p>
                <p className="text-xs text-zinc-600">Abonnés</p>
              </div>
              <div>
                <p className="text-sm font-bold text-white">{currentUser.following}</p>
                <p className="text-xs text-zinc-600">Abonnements</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
