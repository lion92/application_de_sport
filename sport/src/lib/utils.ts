import type { DifficultyLevel } from '@/src/types'

export function getDifficultyColor(difficulty: DifficultyLevel): string {
  switch (difficulty) {
    case 'Débutant': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
    case 'Intermédiaire': return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
    case 'Difficile': return 'text-orange-400 bg-orange-400/10 border-orange-400/20'
    case 'Expert': return 'text-red-400 bg-red-400/10 border-red-400/20'
    default: return 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20'
  }
}

export function getRarityColor(rarity: string): string {
  switch (rarity) {
    case 'Commun': return 'text-zinc-300 border-zinc-500'
    case 'Rare': return 'text-blue-400 border-blue-500'
    case 'Épique': return 'text-purple-400 border-purple-500'
    case 'Légendaire': return 'text-yellow-400 border-yellow-500'
    default: return 'text-zinc-400 border-zinc-600'
  }
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    Course: '🏃',
    Cyclisme: '🚴',
    Natation: '🏊',
    Yoga: '🧘',
    HIIT: '🔥',
    Force: '💪',
    Triathlon: '⭐',
    Marche: '👣',
    Football: '⚽',
    Basketball: '🏀',
  }
  return icons[category] ?? '🏆'
}

export function formatXP(xp: number): string {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}k`
  return xp.toString()
}

export function getLevelTitle(level: number): string {
  if (level < 5) return 'Débutant'
  if (level < 10) return 'Amateur'
  if (level < 15) return 'Confirmé'
  if (level < 20) return 'Expert'
  return 'Élite'
}

export function getXPToNextLevel(xp: number): { current: number; next: number; percent: number } {
  const levelThresholds = [0, 500, 1000, 2000, 3500, 5000, 7000, 9500, 12500, 16000, 20000]
  const currentLevel = levelThresholds.findIndex((t, i) => {
    const next = levelThresholds[i + 1]
    return xp >= t && (!next || xp < next)
  })
  const current = levelThresholds[currentLevel] ?? 0
  const next = levelThresholds[currentLevel + 1] ?? current + 5000
  const percent = Math.round(((xp - current) / (next - current)) * 100)
  return { current: xp - current, next: next - current, percent }
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function timeAgo(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000)
  if (diff < 60) return 'à l\'instant'
  if (diff < 3600) return `il y a ${Math.floor(diff / 60)} min`
  if (diff < 86400) return `il y a ${Math.floor(diff / 3600)}h`
  if (diff < 604800) return `il y a ${Math.floor(diff / 86400)}j`
  return formatDate(dateStr)
}

export function getRankIcon(rank: number): string {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return `#${rank}`
}
