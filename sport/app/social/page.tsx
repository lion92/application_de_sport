'use client'

import { useState } from 'react'
import { useAppStore } from '@/src/store'
import PostCard from '@/src/components/social/PostCard'

const POST_TYPES = [
  { value: 'all', label: 'Tout' },
  { value: 'achievement', label: '🏆 Exploits' },
  { value: 'completion', label: '✅ Terminés' },
  { value: 'progress', label: '📈 Progression' },
  { value: 'tip', label: '💡 Conseils' },
]

export default function SocialPage() {
  const { posts, users, currentUserId, addPost } = useAppStore()
  const [filter, setFilter] = useState('all')
  const [newPost, setNewPost] = useState('')
  const [showForm, setShowForm] = useState(false)

  const filtered = filter === 'all' ? posts : posts.filter((p) => p.type === filter)
  const currentUser = users.find((u) => u.id === currentUserId)

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPost.trim()) return
    addPost(newPost, undefined, 'progress')
    setNewPost('')
    setShowForm(false)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Fil Social</h1>
          <p className="mt-0.5 text-sm text-zinc-500">Ce que la communauté partage</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition-all hover:scale-[1.02]"
        >
          + Publier
        </button>
      </div>

      {/* New post form */}
      {showForm && (
        <div className="mb-6 rounded-xl border border-white/5 bg-zinc-900/80 p-4">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-rose-500 text-sm font-bold text-white flex-shrink-0">
              {currentUser?.name.charAt(0) ?? 'U'}
            </div>
            <span className="text-sm font-medium text-white">{currentUser?.name}</span>
          </div>
          <form onSubmit={handlePost}>
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Partage ta performance, un exploit ou un conseil..."
              rows={3}
              className="mb-3 w-full rounded-lg border border-white/5 bg-zinc-800 px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none resize-none focus:border-orange-500/50"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-2 text-xs font-semibold text-white transition-all hover:scale-[1.02]"
              >
                Publier
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {POST_TYPES.map((type) => (
          <button
            key={type.value}
            onClick={() => setFilter(type.value)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
              filter === type.value
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                : 'border border-white/5 bg-zinc-900 text-zinc-400 hover:border-white/10 hover:text-white'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="mb-3 text-4xl">📭</div>
            <p className="text-sm text-zinc-500">Aucune publication pour ce filtre</p>
          </div>
        ) : (
          filtered.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  )
}
