import HeroSection from '@/src/components/home/HeroSection'
import FeaturedChallenges from '@/src/components/home/FeaturedChallenges'
import RecentActivity from '@/src/components/home/RecentActivity'
import LeaderboardTable from '@/src/components/leaderboard/LeaderboardTable'
import Link from 'next/link'

import challengesData from '@/src/data/challenges.json'
import postsData from '@/src/data/posts.json'
import usersData from '@/src/data/users.json'
import leaderboardData from '@/src/data/leaderboard.json'
import type { Challenge, Post, User, LeaderboardEntry } from '@/src/types'

export default function HomePage() {
  const challenges = challengesData as Challenge[]
  const posts = postsData as Post[]
  const users = usersData as User[]

  const featured = challenges.filter((c) => c.isFeatured).slice(0, 3)
  const recentPosts = posts.slice(0, 4)
  const topWeekly = leaderboardData.weekly.slice(0, 5) as LeaderboardEntry[]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <HeroSection stats={leaderboardData.globalStats} />

      <div className="grid gap-12 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          <FeaturedChallenges challenges={featured} />
          <RecentActivity posts={recentPosts} users={users} />
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* Mini Leaderboard */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Top semaine</h2>
              <Link href="/leaderboard" className="text-sm text-orange-400 hover:text-orange-300 transition-colors">
                Voir tout →
              </Link>
            </div>
            <LeaderboardTable
              entries={topWeekly}
              users={users}
              currentUserId={1}
              showStreak={false}
            />
          </div>

          {/* CTA */}
          <div className="rounded-xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-rose-500/5 p-5">
            <div className="mb-2 text-2xl">🚀</div>
            <h3 className="mb-1 text-sm font-bold text-white">Lance ton propre défi</h3>
            <p className="mb-4 text-xs text-zinc-400">Inspire la communauté en créant un défi unique.</p>
            <Link
              href="/challenges/create"
              className="block rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 py-2 text-center text-xs font-semibold text-white shadow-lg shadow-orange-500/20 transition-all hover:shadow-orange-500/40"
            >
              Créer un défi
            </Link>
          </div>

          {/* Categories */}
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">Catégories</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: '🏃', name: 'Course', count: 12 },
                { icon: '🚴', name: 'Cyclisme', count: 8 },
                { icon: '🏊', name: 'Natation', count: 6 },
                { icon: '💪', name: 'Force', count: 10 },
                { icon: '🧘', name: 'Yoga', count: 7 },
                { icon: '🔥', name: 'HIIT', count: 9 },
              ].map((cat) => (
                <Link
                  key={cat.name}
                  href={`/challenges?category=${cat.name}`}
                  className="flex items-center gap-2 rounded-lg border border-white/5 bg-zinc-900/50 px-3 py-2.5 transition-all hover:border-white/10 hover:bg-zinc-900"
                >
                  <span className="text-base">{cat.icon}</span>
                  <div>
                    <p className="text-xs font-medium text-white">{cat.name}</p>
                    <p className="text-[10px] text-zinc-600">{cat.count} défis</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
