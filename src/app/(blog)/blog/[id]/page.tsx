import type { Metadata } from 'next'
import { PageContainer } from '@components/ui/PageContainer/PageContainer'
import { formatDate } from '@utils/format/format'
import { getPost, getPosts, toHtml } from '@utils/posts/posts'

import styles from './page.module.css'

interface Props {
  params: Promise<{ id: string }>
}

export const dynamicParams = false

export const generateStaticParams = () => getPosts().map(({ id }) => ({ id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  return { alternates: { canonical: `/blog/${id}` }, title: getPost(id).title }
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).id)

  return (
    <PageContainer>
      <article className={styles.post}>
        <header className={styles.header}>
          <h1>{post.title}</h1>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </header>
        <div dangerouslySetInnerHTML={{ __html: toHtml(post) }} />
      </article>
    </PageContainer>
  )
}
