import Link from 'next/link'
import { Card } from '@components/ui/Card/Card'
import { Text } from '@components/ui/Text/Text'
import { formatDate } from '@utils/format/format'
import { getPosts } from '@utils/posts/posts'

import styles from './Posts.module.css'

export const Posts = () => (
  <div className={styles.tiles}>
    {getPosts().map((post) => (
      <Link key={post.id} href={`/blog/${post.id}`} className={styles.postContainer}>
        <Card gapSize="m" height="100%" justifyContent="space-between">
          <Text text={post.title} fontSize="l" fontWeight="medium" />
          <span className={styles.date}>
            <Text text={formatDate(post.date)} fontSize="s" fontWeight="light" />
          </span>
        </Card>
      </Link>
    ))}
  </div>
)
