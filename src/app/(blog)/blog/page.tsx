import type { Metadata } from 'next'
import { PageContainer } from '@components/ui/PageContainer/PageContainer'
import { Posts } from '@components/ui/Posts/Posts'

export const metadata: Metadata = {
  alternates: { canonical: '/blog' },
  title: 'Blog'
}

export default function Blog() {
  return (
    <PageContainer>
      <Posts />
    </PageContainer>
  )
}
