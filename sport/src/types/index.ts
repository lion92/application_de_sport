export interface User {
  id: number
  name: string
  username: string
  level: number
  xp: number
  avatar: string
  badges: number[]
  bio: string
  joinedAt: string
  location: string
  totalChallenges: number
  completedChallenges: number
  followers: number
  following: number
}

export interface Challenge {
  id: number
  title: string
  description: string
  shortDescription: string
  category: string
  difficulty: 'Débutant' | 'Intermédiaire' | 'Difficile' | 'Expert'
  duration: number
  participants: number
  reward: number
  xpReward: number
  badgeReward: number
  createdBy: number
  createdAt: string
  startDate: string
  endDate: string
  image: string
  tags: string[]
  rules: string[]
  isActive: boolean
  isFeatured: boolean
  completionRate: number
}

export interface Progress {
  id: number
  userId: number
  challengeId: number
  startedAt: string
  lastUpdated: string
  status: 'active' | 'completed' | 'abandoned'
  progressPercent: number
  daysCompleted: number
  currentStreak: number
  bestStreak: number
  notes: string
}

export interface Badge {
  id: number
  name: string
  description: string
  icon: string
  color: string
  rarity: 'Commun' | 'Rare' | 'Épique' | 'Légendaire'
  xpRequired: number
  category: string
}

export interface Reward {
  id: number
  name: string
  description: string
  type: 'voucher' | 'subscription' | 'digital' | 'service' | 'badge' | 'access'
  cost: number
  icon: string
  category: string
  isAvailable: boolean
  expiresAt: string | null
}

export interface Post {
  id: number
  userId: number
  challengeId: number | null
  content: string
  image: string | null
  likes: number
  commentsCount: number
  createdAt: string
  type: 'progress' | 'achievement' | 'completion' | 'tip'
  tags: string[]
}

export interface Comment {
  id: number
  postId: number | null
  challengeId: number | null
  userId: number
  content: string
  likes: number
  createdAt: string
}

export interface LeaderboardEntry {
  rank: number
  userId: number
  xpGained?: number
  xpTotal?: number
  challengesCompleted: number
  streak?: number
  longestStreak?: number
}

export interface GlobalStats {
  totalUsers: number
  totalChallenges: number
  totalXPDistributed: number
  challengesCompletedToday: number
  activeStreaks: number
}

export type DifficultyLevel = Challenge['difficulty']
export type CategoryType = string
export type LeaderboardPeriod = 'weekly' | 'monthly' | 'allTime'
