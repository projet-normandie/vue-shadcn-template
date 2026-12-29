export interface MockArticle {
  '@id': string
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  picture: string
  publishedAt: string
  updatedAt: string
  views: number
  category: string
  featured: boolean
}

const topics: [title: string, category: string, excerpt: string][] = [
  ['Getting started with this template', 'guide', 'Clone, install, run: everything you see here comes from fixtures.'],
  ['Why Vue 3 and the Composition API', 'vue', 'Logic grouped by feature instead of scattered across options.'],
  ['Organising code by feature', 'architecture', 'Each feature owns its components, services, stores and translations.'],
  ['Typed API services with Axios', 'typescript', 'One client, a few interceptors and small service classes.'],
  ['How token refresh works', 'security', 'Keeping a session alive without bothering the user.'],
  ['Protecting routes by role', 'security', 'Navigation guards, a directive and a role-aware component.'],
  ['Translating an application', 'guide', 'Seven languages, one file per feature and the locale in the URL.'],
  ['Dark mode with CSS variables', 'design', 'A theme is only a different set of values.'],
  ['Building forms with Zod', 'typescript', 'Describe the data once, validate it everywhere.'],
  ['Rich text editing with Quill', 'vue', 'Toolbars, image uploads and reading the content back.'],
  ['Making an app installable', 'pwa', 'A manifest, some icons and a service worker.'],
  ['Working offline', 'pwa', 'Which requests to cache, and for how long.'],
  ['Choosing a caching strategy', 'pwa', 'Cache first or network first? It depends on the data.'],
  ['State management with Pinia', 'vue', 'Small stores that are easy to read and to test.'],
  ['Accessible components by default', 'design', 'Keyboard navigation and focus handling come for free.'],
  ['Tailwind without the mess', 'design', 'Keep class lists readable with variants.'],
  ['Pagination that survives a reload', 'architecture', 'Put the filters in the URL and let the page follow.'],
  ['Notifications that help', 'design', 'Say what happened, then get out of the way.'],
  ['Lazy loading pages', 'architecture', 'Ship less code on the first visit.'],
  ['Embedding videos responsibly', 'guide', 'Load the player only when someone asks for it.'],
  ['Debugging a stale service worker', 'pwa', 'What to check when an old version refuses to leave.'],
  ['Strict TypeScript in Vue files', 'typescript', 'The compiler finds the bugs templates used to hide.'],
  ['Upgrading dependencies calmly', 'guide', 'Small steps, a lockfile and a good set of checks.'],
  ['What to build next', 'guide', 'Ideas for turning this template into your own project.']
]

const picture = (id: number) => {
  const hue = (id * 47) % 360
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${hue},65%,55%)"/><stop offset="1" stop-color="hsl(${hue + 50},65%,35%)"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="${200 + id * 35}" cy="260" r="170" fill="#fff" opacity=".15"/><circle cx="${1050 - id * 25}" cy="520" r="240" fill="#fff" opacity=".1"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export const articles: MockArticle[] = topics.map(([title, category, excerpt], index) => {
  const id = index + 1
  // Article 1 is the most recent, then one every five days
  const publishedAt = new Date(Date.UTC(2026, 10, 30, 9) - index * 5 * 86_400_000).toISOString()
  return {
    '@id': `/api/articles/${id}`,
    id,
    title,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    excerpt,
    content: `<p><strong>${excerpt}</strong></p>
<h2>About this article</h2>
<p>This is sample content served by the mock API. It is long enough to show how headings, lists and quotes are rendered.</p>
<ul><li>Edit it in <code>mock/fixtures/articles.ts</code></li><li>Restart the dev server to reset every change</li></ul>
<blockquote>Good sample data makes a template easier to judge.</blockquote>
<p>Sign in to leave a comment below and try the editor.</p>`,
    picture: picture(id),
    publishedAt,
    updatedAt: publishedAt,
    views: 1500 - index * 53,
    category,
    featured: index % 6 === 0
  }
})
