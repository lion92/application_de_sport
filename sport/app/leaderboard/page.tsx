'use client'

import { useState } from 'react'
import { useAppStore } from '@/src/store'
import LeaderboardTable from '@/src/components/leaderboard/LeaderboardTable'
import leaderboardData from '@/src/data/leaderboard.json'
import type { LeaderboardEntry, LeaderboardPeriod } from '@/src/types'

const PERIODS: { value: LeaderboardPeriod; label: string; icon: string }[] = [
  { value: 'weekly', label: 'Cette semaine', icon: '📅' },
  { value: 'monthly', label: 'Ce mois', icon: '🗓️' },
  { value: 'allTime', label: 'Tous les temps', icon: '🏆' },
]

export default function LeaderboardPage() {
  const { users, currentUserId } = useAppStore()
  const [period, setPeriod] = useState<LeaderboardPeriod>('weekly')

  const entries = (leaderboardData[period] as LeaderboardEntry[])
  const currentUserEntry = entries.find((e) => e.userId === currentUserId)
  const currentUser = users.find((u) => u.id === currentUserId)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="mb-3 text-4xl">🏆</div>
        <h1 className="text-2xl font-black text-white sm:text-3xl">Classement</h1>
        <p className="mt-2 text-sm text-zinc-500">
          {leaderboardData.globalStats.totalUsers.toLocaleString('fr-FR')} athlètes en compétition
        </p>
      </div>

      {/* Period tabs */}
      <div className="mb-6 flex rounded-xl border border-white/5 bg-zinc-900/50 p-1">
        {PERIODS.map((p) => (
          <button
            key={p.value}
            onClick={() => setPeriod(p.value)}
            className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
              period === p.value
                ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/20'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span>{p.icon}</span>
            <span className="hidden sm:inline">{p.label}</span>
            <span className="sm:hidden">{p.label.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      {/* My position */}
      {currentUserEntry && currentUser && (
        <div className="mb-4 rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-orange-400">#{currentUserEntry.rank}</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-rose-500 text-xs font-bold text-white">
                {currentUser.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{currentUser.name} <span className="text-orange-500 text-xs">(vous)</span></p>
                <p className="text-xs text-zinc-500">Niveau {currentUser.level}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black text-yellow-400">
                {(currentUserEntry.xpGained ?? currentUserEntry.xpTotal ?? 0).toLocaleString('fr-FR')} XP
              </p>
              <p className="text-xs text-zinc-600">
                {currentUserEntry.challengesCompleted} défis
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Podium */}
      <div className="mb-6 grid grid-cols-3 gap-3">
        {entries.slice(0, 3).map((entry) => {
          const user = users.find((u) => u.id === entry.userId)
          const medals = ['🥇', '🥈', '🥉']
          const colors = [
            'border-yellow-500/30 bg-yellow-500/5',
            'border-zinc-400/30 bg-zinc-400/5',
            'border-orange-700/30 bg-orange-700/5',
          ]
          return (
            <div
              key={entry.rank}
              className={`rounded-xl border p-4 text-center ${colors[entry.rank - 1]}`}
            >
              <div className="mb-2 text-2xl">{medals[entry.rank - 1]}</div>
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-700 text-sm font-bold text-white">
                {user?.name.charAt(0) ?? '?'}
              </div>
              <p className="text-xs font-semibold text-white leading-tight">{user?.name ?? 'Inconnu'}</p>
              <p className="mt-1 text-xs font-bold text-yellow-400">
                {((entry.xpGained ?? entry.xpTotal ?? 0) / 1000).toFixed(1)}k XP
              </p>
            </div>
          )
        })}
      </div>

      {/* Full table */}
      <LeaderboardTable
        entries={entries}
        users={users}
        currentUserId={currentUserId}
        showStreak={true}
      />

      {/* Global stats */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Athlètes totaux', value: leaderboardData.globalStats.totalUsers.toLocaleString('fr-FR'), icon: '👥' },
          { label: 'Défis créés', value: leaderboardData.globalStats.totalChallenges, icon: '🎯' },
          { label: 'Terminés aujourd\'hui', value: leaderboardData.globalStats.challengesCompletedToday, icon: '✅' },
          { label: 'Séries actives', value: leaderboardData.globalStats.activeStreaks, icon: '🔥' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-white/5 bg-zinc-900/30 px-4 py-3 text-center">
            <div className="text-lg">{stat.icon}</div>
            <div className="text-lg font-black text-white">{stat.value}</div>
            <div className="text-[10px] text-zinc-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
