import { sanityFetch } from '@/sanity/lib/live'
import { BLOG_POST_BY_SLUG_QUERY, RELATED_BLOG_POSTS_QUERY } from '@/lib/queries'
import { notFound } from 'next/navigation'
import { getLocale } from 'next-intl/server'
import BlogPostClient from './BlogPostClient'
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/routing'

export const revalidate = 60

interface PortableTextBlock {
  _key?: string
  _type: string
  [key: string]: unknown
}

interface SanityImage {
  url?: string
  blurUrl?: string
  alt?: string
}

interface SanityPost {
  _id:          string
  title:        { es: string; en: string }
  slug:         string
  publishedAt?: string
  readTime?:    number
  category?:    string
  excerpt?:     { es: string; en: string }
  content?:     { es: PortableTextBlock[]; en: PortableTextBlock[] }
  coverImage?:  SanityImage
}

interface RelatedPost {
  _id:         string
  title:       { es: string; en: string }
  slug:        string
  category?:   string
  coverImage?: SanityImage
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const locale = (await getLocale()) as Locale
  const post = await sanityFetch<SanityPost>({
    query: BLOG_POST_BY_SLUG_QUERY,
    params: { slug },
    tags: ['blogPost'],
  })
  if (!post) return {}
  return {
    title:       post.title?.[locale],
    description: post.excerpt?.[locale],
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params

  const post = await sanityFetch<SanityPost>({
    query: BLOG_POST_BY_SLUG_QUERY,
    params: { slug },
    tags: ['blogPost'],
  })

  if (!post) notFound()

  const related = await sanityFetch<RelatedPost[]>({
    query: RELATED_BLOG_POSTS_QUERY,
    params: { category: post.category ?? '', slug },
    tags: ['blogPost'],
  })

  return <BlogPostClient post={post} related={related ?? []} />
}