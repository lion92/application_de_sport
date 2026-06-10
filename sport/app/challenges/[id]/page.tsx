import { notFound } from 'next/navigation'
import ChallengeDetailClient from './ChallengeDetailClient'
import challengesData from '@/src/data/challenges.json'
import usersData from '@/src/data/users.json'
import commentsData from '@/src/data/comments.json'
import type { Challenge, User, Comment } from '@/src/types'

export default async function ChallengePage(props: PageProps<'/challenges/[id]'>) {
  const { id } = await props.params
  const challenges = challengesData as Challenge[]
  const challenge = challenges.find((c) => c.id === Number(id))

  if (!challenge) notFound()

  const users = usersData as User[]
  const comments = (commentsData as Comment[]).filter((c) => c.challengeId === challenge.id)
  const author = users.find((u) => u.id === challenge.createdBy)

  return (
    <ChallengeDetailClient
      challenge={challenge}
      users={users}
      comments={comments}
      author={author}
    />
  )
}

export function generateStaticParams() {
  return (challengesData as Challenge[]).map((c) => ({ id: String(c.id) }))
}
