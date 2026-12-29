export interface MockUser {
  id: number
  username: string
  email: string
  password: string
  roles: string[]
  slug: string
  language: string
  createdAt: string
}

const user = (id: number, username: string, roles: string[] = []): MockUser => ({
  id,
  username,
  email: `${username}@example.com`,
  password: username,
  roles: ['ROLE_USER', ...roles],
  slug: username,
  language: 'en',
  createdAt: '2026-01-01T09:00:00.000Z'
})

export const users: MockUser[] = [
  user(1, 'demo'),
  user(2, 'admin', ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN']),
  user(3, 'alice'),
  user(4, 'bruno'),
  user(5, 'chloe')
]
