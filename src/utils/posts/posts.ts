import fs from 'node:fs'
import path from 'node:path'
import { marked } from 'marked'

// One Markdown file per post; the file name is the URL (/blog/<file name>/).
const directory = path.join(process.cwd(), 'src/content/posts')

export interface Post {
  id: string
  title: string
  date: string
  body: string
}

export const getPost = (id: string): Post => {
  const file = fs.readFileSync(path.join(directory, `${id}.md`), 'utf8')
  const match = file.match(/^---\ntitle: (.+)\ndate: (\d{4}-\d{2}-\d{2})\n---\n([\s\S]*)$/)
  if (!match) throw new Error(`${id}.md must start with a title and a date (YYYY-MM-DD)`)
  return { body: match[3], date: match[2], id, title: match[1] }
}

export const getPosts = (): Post[] =>
  fs
    .readdirSync(directory)
    .filter((f) => f.endsWith('.md'))
    .map((f) => getPost(f.slice(0, -3)))
    .sort((a, b) => b.date.localeCompare(a.date))

// The posts are our own files, so their HTML is trusted.
export const toHtml = (post: Post) => marked.parse(post.body, { async: false })
