'use client'

import { useState } from 'react'
import { useAppStore } from '@/src/store'
import badgesData from '@/src/data/badges.json'
import rewardsData from '@/src/data/rewards.json'
import type { Badge, Reward } from '@/src/types'
import { getRarityColor, formatXP } from '@/src/lib/utils'

export default function RewardsPage() {
  const { users, currentUserId } = useAppStore()
  const currentUser = users.find((u) => u.id === currentUserId)
  const [tab, setTab] = useState<'badges' | 'boutique'>('badges')
  const [purchased, setPurchased] = useState<Set<number>>(new Set())
  const [points] = useState(1250)

  const badges = badgesData as Badge[]
  const rewards = rewardsData as Reward[]
  const ownedBadges = new Set(currentUser?.badges ?? [])

  const handlePurchase = (reward: Reward) => {
    if (purchased.has(reward.id) || !reward.isAvailable || points < reward.cost) return
    setPurchased((prev) => new Set(prev).add(reward.id))
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">Récompenses</h1>
        <p className="mt-1 text-sm text-zinc-500">Tes achievements et la boutique de récompenses</p>
      </div>

      {/* Points bar */}
      <div className="mb-6 flex items-center justify-between rounded-xl border border-yellow-500/20 bg-yellow-500/5 px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏆</span>
          <div>
            <p className="text-sm font-bold text-white">{points.toLocaleString('fr-FR')} points</p>
            <p className="text-xs text-zinc-500">Ton solde disponible</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xl">⚡</span>
          <div>
            <p className="text-sm font-bold text-yellow-400">{formatXP(currentUser?.xp ?? 0)} XP</p>
            <p className="text-xs text-zinc-600">Niveau {currentUser?.level}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex rounded-xl border border-white/5 bg-zinc-900/50 p-1">
        {(['badges', 'boutique'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all capitalize ${
              tab === t
                ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/20'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {t === 'badges' ? '🎖️ Badges' : '🛍️ Boutique'}
          </button>
        ))}
      </div>

      {/* Badges tab */}
      {tab === 'badges' && (
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="text-sm text-zinc-400">
              {ownedBadges.size} / {badges.length} obtenus
            </span>
            <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-rose-500 rounded-full"
                style={{ width: `${(ownedBadges.size / badges.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {badges.map((badge) => {
              const owned = ownedBadges.has(badge.id)
              return (
                <div
                  key={badge.id}
                  className={`rounded-xl border p-5 text-center transition-all ${
                    owned
                      ? 'border-white/10 bg-zinc-900/60 hover:border-white/20'
                      : 'border-white/5 bg-zinc-900/20 opacity-50 grayscale'
                  }`}
                >
                  <div className="mb-3 text-4xl">{badge.icon}</div>
                  <h3 className="mb-1 text-sm font-bold text-white">{badge.name}</h3>
                  <p className="mb-2 text-xs text-zinc-500 leading-snug">{badge.description}</p>
                  <div className="flex items-center justify-center gap-2">
                    <span className={`text-[11px] font-semibold ${getRarityColor(badge.rarity)}`}>
                      {badge.rarity}
                    </span>
                    {badge.xpRequired > 0 && (
                      <span className="text-[10px] text-zinc-600">· {formatXP(badge.xpRequired)} XP requis</span>
                    )}
                  </div>
                  {owned && (
                    <div className="mt-2 rounded-full bg-emerald-500/10 py-0.5 text-[10px] font-medium text-emerald-400">
                      ✓ Obtenu
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Boutique tab */}
      {tab === 'boutique' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rewards.map((reward) => {
            const canAfford = points >= reward.cost
            const isPurchased = purchased.has(reward.id)
            return (
              <div
                key={reward.id}
                className={`rounded-xl border p-5 transition-all ${
                  isPurchased
                    ? 'border-emerald-500/20 bg-emerald-500/5'
                    : reward.isAvailable
                    ? 'border-white/5 bg-zinc-900/50 hover:border-white/10'
                    : 'border-white/5 bg-zinc-900/20 opacity-50'
                }`}
              >
                <div className="mb-3 flex items-start justify-between">
                  <span className="text-3xl">{reward.icon}</span>
                  <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400">
                    {reward.category}
                  </span>
                </div>
                <h3 className="mb-1 text-sm font-bold text-white">{reward.name}</h3>
                <p className="mb-3 text-xs text-zinc-500 leading-relaxed">{reward.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-bold ${canAfford ? 'text-yellow-400' : 'text-zinc-600'}`}>
                    🏆 {reward.cost} pts
                  </span>
                  <button
                    onClick={() => handlePurchase(reward)}
                    disabled={!reward.isAvailable || !canAfford || isPurchased}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      isPurchased
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : !reward.isAvailable
                        ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                        : canAfford
                        ? 'bg-orange-500/20 text-orange-400 hover:bg-orange-500/30'
                        : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                    }`}
                  >
                    {isPurchased ? '✓ Obtenu' : !reward.isAvailable ? 'Indisponible' : canAfford ? 'Acheter' : 'Insuffisant'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
