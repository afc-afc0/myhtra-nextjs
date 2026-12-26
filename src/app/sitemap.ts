import type { MetadataRoute } from 'next'
import { getPosts } from '@utils/posts/posts'
import { siteUrl } from '@utils/site/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { changeFrequency: 'monthly', priority: 1, url: `${siteUrl}/` },
    { changeFrequency: 'monthly', priority: 0.8, url: `${siteUrl}/resume/` },
    { changeFrequency: 'weekly', priority: 0.7, url: `${siteUrl}/blog/` },
    ...getPosts().map((p) => ({ lastModified: p.date, url: `${siteUrl}/blog/${p.id}/` }))
  ]
}
