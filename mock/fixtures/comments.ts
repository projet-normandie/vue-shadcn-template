export interface MockComment {
  id: number
  articleId: number
  userId: number
  content: string
  createdAt: string
  updatedAt: string | null
}

const texts = [
  'Thanks, this is exactly what I was looking for.',
  'Clear and to the point.',
  'I would love a follow-up on this topic.',
  'Worked on the first try!',
  'Small suggestion: add a diagram.',
  'I had never thought of it that way.',
  'Sharing this with my team.'
]

// 13 comments on the first article to show pagination, 2 on each of the next five
const articleIds = [...Array(13).fill(1), ...[2, 3, 4, 5, 6].flatMap(id => [id, id])] as number[]

export const comments: MockComment[] = articleIds.map((articleId, index) => ({
  id: index + 1,
  articleId,
  userId: 1 + (index % 5),
  content: `<p>${texts[index % texts.length]}</p>`,
  createdAt: new Date(Date.UTC(2026, 11, 1, 8) + index * 3 * 3_600_000).toISOString(),
  updatedAt: null
}))
