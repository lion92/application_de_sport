'use client'

import { create } from 'zustand'
import type { Challenge, Post, Progress, User, Comment } from '@/src/types'
import usersData from '@/src/data/users.json'
import challengesData from '@/src/data/challenges.json'
import progressData from '@/src/data/progress.json'
import postsData from '@/src/data/posts.json'
import commentsData from '@/src/data/comments.json'

interface AppState {
  currentUserId: number
  users: User[]
  challenges: Challenge[]
  progress: Progress[]
  posts: Post[]
  comments: Comment[]
  likedPosts: Set<number>

  // Actions
  joinChallenge: (challengeId: number) => void
  leaveChallenge: (challengeId: number) => void
  createChallenge: (challenge: Omit<Challenge, 'id' | 'participants' | 'completionRate' | 'createdAt'>) => void
  updateProgress: (challengeId: number, progressPercent: number) => void
  likePost: (postId: number) => void
  addPost: (content: string, challengeId?: number, type?: Post['type']) => void
  addComment: (content: string, postId?: number, challengeId?: number) => void
  gainXP: (amount: number) => void
}

export const useAppStore = create<AppState>((set, get) => ({
  currentUserId: 1,
  users: usersData as User[],
  challenges: challengesData as Challenge[],
  progress: progressData as Progress[],
  posts: postsData as Post[],
  comments: commentsData as Comment[],
  likedPosts: new Set<number>(),

  joinChallenge: (challengeId) => {
    const { currentUserId, progress, challenges } = get()
    const alreadyJoined = progress.some(
      (p) => p.userId === currentUserId && p.challengeId === challengeId
    )
    if (alreadyJoined) return

    const newProgress: Progress = {
      id: Date.now(),
      userId: currentUserId,
      challengeId,
      startedAt: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      status: 'active',
      progressPercent: 0,
      daysCompleted: 0,
      currentStreak: 0,
      bestStreak: 0,
      notes: '',
    }

    set({
      progress: [...progress, newProgress],
      challenges: challenges.map((c) =>
        c.id === challengeId ? { ...c, participants: c.participants + 1 } : c
      ),
    })
  },

  leaveChallenge: (challengeId) => {
    const { currentUserId, progress, challenges } = get()
    set({
      progress: progress.filter(
        (p) => !(p.userId === currentUserId && p.challengeId === challengeId)
      ),
      challenges: challenges.map((c) =>
        c.id === challengeId ? { ...c, participants: Math.max(0, c.participants - 1) } : c
      ),
    })
  },

  createChallenge: (challengeData) => {
    const { challenges, currentUserId } = get()
    const newChallenge: Challenge = {
      ...challengeData,
      id: Date.now(),
      participants: 0,
      completionRate: 0,
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: currentUserId,
    }
    set({ challenges: [newChallenge, ...challenges] })
  },

  updateProgress: (challengeId, progressPercent) => {
    const { currentUserId, progress } = get()
    set({
      progress: progress.map((p) => {
        if (p.userId === currentUserId && p.challengeId === challengeId) {
          const isCompleted = progressPercent >= 100
          return {
            ...p,
            progressPercent: Math.min(100, progressPercent),
            status: isCompleted ? 'completed' : 'active',
            lastUpdated: new Date().toISOString().split('T')[0],
            daysCompleted: isCompleted ? p.daysCompleted + 1 : p.daysCompleted,
          }
        }
        return p
      }),
    })
  },

  likePost: (postId) => {
    const { likedPosts, posts } = get()
    const newLiked = new Set(likedPosts)
    if (newLiked.has(postId)) {
      newLiked.delete(postId)
      set({
        likedPosts: newLiked,
        posts: posts.map((p) => (p.id === postId ? { ...p, likes: p.likes - 1 } : p)),
      })
    } else {
      newLiked.add(postId)
      set({
        likedPosts: newLiked,
        posts: posts.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p)),
      })
    }
  },

  addPost: (content, challengeId, type = 'progress') => {
    const { posts, currentUserId } = get()
    const newPost: Post = {
      id: Date.now(),
      userId: currentUserId,
      challengeId: challengeId ?? null,
      content,
      image: null,
      likes: 0,
      commentsCount: 0,
      createdAt: new Date().toISOString(),
      type,
      tags: [],
    }
    set({ posts: [newPost, ...posts] })
  },

  addComment: (content, postId, challengeId) => {
    const { comments, posts, currentUserId } = get()
    const newComment: Comment = {
      id: Date.now(),
      postId: postId ?? null,
      challengeId: challengeId ?? null,
      userId: currentUserId,
      content,
      likes: 0,
      createdAt: new Date().toISOString(),
    }
    set({
      comments: [...comments, newComment],
      posts: postId
        ? posts.map((p) =>
            p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p
          )
        : posts,
    })
  },

  gainXP: (amount) => {
    const { users, currentUserId } = get()
    set({
      users: users.map((u) => {
        if (u.id === currentUserId) {
          const newXP = u.xp + amount
          const newLevel = Math.floor(Math.sqrt(newXP / 100)) + 1
          return { ...u, xp: newXP, level: Math.max(u.level, newLevel) }
        }
        return u
      }),
    })
  },
}))

export const useCurrentUser = () => {
  const { users, currentUserId } = useAppStore()
  return users.find((u) => u.id === currentUserId)
}

export const useUserProgress = () => {
  const { progress, currentUserId } = useAppStore()
  return progress.filter((p) => p.userId === currentUserId)
}

export const useActiveChallenges = () => {
  const { challenges } = useAppStore()
  const userProgress = useUserProgress()
  const activeIds = new Set(
    userProgress.filter((p) => p.status === 'active').map((p) => p.challengeId)
  )
  return challenges.filter((c) => activeIds.has(c.id))
}
