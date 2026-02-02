'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ChevronRight,
  Clock,
  User,
  Calendar,
  Twitter,
  Facebook,
  Linkedin,
  MessageCircle,
  ArrowUp,
  Award,
  BookOpen,
  Share2,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { getArticleWithReview } from '@/lib/data'

interface TableOfContentsItem {
  id: string
  title: string
  level: number
}

export default function ArticleReviewPage({
  params,
}: {
  params: { slug: string }
}) {
  const [activeSection, setActiveSection] = useState('')
  const [tocOpen, setTocOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>(
    []
  )
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({})

  const data = getArticleWithReview(params.slug)

  useEffect(() => {
    if (!data || !data.article || !data.review) {
      return
    }

    const { article } = data
    const toc: TableOfContentsItem[] = article.sections.map((section) => ({
      id: section.id,
      title: section.title,
      level: 0,
    }))
    setTableOfContents(toc)
    if (toc.length > 0) {
      setActiveSection(toc[0].id)
    }
  }, [data])

  useEffect(() => {
    if (!data || !data.article || !data.review) {
      return
    }

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)

      const { article } = data
      for (const section of article.sections) {
        const element = sectionRefs.current[section.id]
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100) {
            setActiveSection(section.id)
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [data])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId: string) => {
    const element = sectionRefs.current[sectionId]
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setTocOpen(false)
    }
  }

  const verdictBadgeColor = {
    recommended: 'bg-green-500',
    good: 'bg-blue-500',
    average: 'bg-amber-500',
  }

  if (!data || !data.article || !data.review) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1f2937] mb-2">
            Article Not Found
          </h1>
          <p className="text-[#6b7280] mb-4">
            The article you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    )
  }

  const { article, review } = data

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs text-[#6b7280] sm:mb-6 sm:gap-2 sm:text-sm">
          <Link href="/" className="text-[#2563eb] hover:underline">
            Home
          </Link>
          <ChevronRight className="size-3 sm:size-4" />
          <Link href="/search" className="text-[#2563eb] hover:underline">
            Articles
          </Link>
          <ChevronRight className="size-3 sm:size-4" />
          <span className="truncate text-[#374151]">{article.title}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-6 sm:mb-8">
          {/* Article Image */}
          <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl sm:h-80 lg:h-96">
            <Image
              src={article.image || '/placeholder.svg'}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Article Metadata */}
          <div className="mb-4 flex flex-wrap items-center gap-2 sm:mb-6 sm:gap-4 text-xs sm:text-sm text-[#6b7280]">
            <span className="flex items-center gap-1.5">
              <User className="size-4" />
              {article.author}
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="size-4" />
              {article.date}
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" />
              {article.readTime}
            </span>
          </div>

          {/* Article Title */}
          <h1 className="mb-4 text-2xl font-bold text-[#1f2937] leading-tight sm:mb-6 sm:text-[40px] lg:text-[48px]">
            {article.title}
          </h1>

          {/* Article Excerpt */}
          <p className="text-base leading-relaxed text-[#374151] sm:text-lg">
            {article.excerpt}
          </p>
        </header>

        {/* Share Buttons */}
        <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[#e5e7eb] pb-6 sm:mb-8 sm:gap-3 sm:pb-8">
          <span className="text-xs font-medium text-[#6b7280] sm:text-sm">
            Share:
          </span>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-[#1da1f2] px-3 py-2 text-xs text-white transition-colors hover:bg-[#1a91da] sm:px-4 sm:py-2 sm:text-sm"
            title="Share on Twitter"
          >
            <Twitter className="size-4" />
            <span className="hidden sm:inline">Twitter</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-[#1877f2] px-3 py-2 text-xs text-white transition-colors hover:bg-[#166fe5] sm:px-4 sm:py-2 sm:text-sm"
            title="Share on Facebook"
          >
            <Facebook className="size-4" />
            <span className="hidden sm:inline">Facebook</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-[#25d366] px-3 py-2 text-xs text-white transition-colors hover:bg-[#22c35e] sm:px-4 sm:py-2 sm:text-sm"
            title="Share on WhatsApp"
          >
            <MessageCircle className="size-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-[#0a66c2] px-3 py-2 text-xs text-white transition-colors hover:bg-[#095196] sm:px-4 sm:py-2 sm:text-sm"
            title="Share on LinkedIn"
          >
            <Linkedin className="size-4" />
            <span className="hidden sm:inline">LinkedIn</span>
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Article Content */}
          <article className="lg:col-span-2">
            {/* Article Sections */}
            <div className="prose prose-sm max-w-none sm:prose-base">
              {article.sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  ref={(el) => {
                    if (el) sectionRefs.current[section.id] = el
                  }}
                  className="mb-8 sm:mb-12"
                >
                  <h2 className="mb-4 text-xl font-bold text-[#1f2937] sm:mb-6 sm:text-2xl">
                    {section.title}
                  </h2>
                  <div className="space-y-4 text-sm text-[#374151] sm:text-base">
                    {section.content.split('\n\n').map((paragraph, i) => {
                      // Style "Who should buy" section
                      if (
                        paragraph.includes('**Who should buy') ||
                        paragraph.includes('**Choose')
                      ) {
                        const lines = paragraph
                          .replace(/\*\*.*?\*\*/g, (match) =>
                            match.replace(/\*\*/g, '')
                          )
                          .split('\n')
                        const title = lines[0]

                        return (
                          <div
                            key={i}
                            className="rounded-lg border-l-4 border-green-500 bg-[#f0fdf4] p-4 sm:p-6"
                          >
                            <h4 className="mb-3 flex items-center gap-2 font-semibold text-green-700">
                              <Award className="size-5" />
                              {title}
                            </h4>
                            <ul className="space-y-2 text-xs sm:text-sm">
                              {lines
                                .slice(1)
                                .filter((l) => l.trim())
                                .map((line, j) => (
                                  <li
                                    key={j}
                                    className="flex items-start gap-2"
                                  >
                                    <span className="mt-1 block size-1.5 rounded-full bg-green-500 sm:size-2" />
                                    <span className="text-[#374151]">
                                      {line.replace(/^[-•]\s*/, '')}
                                    </span>
                                  </li>
                                ))}
                            </ul>
                          </div>
                        )
                      }

                      // Regular paragraphs
                      return (
                        <p key={i} className="leading-relaxed">
                          {paragraph}
                        </p>
                      )
                    })}
                  </div>
                </section>
              ))}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Mobile TOC Toggle */}
            <button
              type="button"
              onClick={() => setTocOpen(!tocOpen)}
              className="flex w-full items-center justify-between rounded-lg border border-[#e5e7eb] bg-white p-4 lg:hidden"
            >
              <span className="flex items-center gap-2 font-semibold text-[#1f2937]">
                <BookOpen className="size-5" />
                Table of Contents
              </span>
              <ChevronRight
                className={cn(
                  'size-5 text-[#6b7280] transition-transform',
                  tocOpen && 'rotate-90'
                )}
              />
            </button>

            {/* Table of Contents */}
            {(tocOpen || window.innerWidth >= 1024) && (
              <div className="rounded-xl border border-[#e5e7eb] bg-white p-4 sm:p-6 lg:sticky lg:top-24">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#1f2937]">
                  <BookOpen className="size-5" />
                  Table of Contents
                </h3>
                <ul className="space-y-2">
                  {tableOfContents.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={cn(
                          'block w-full text-left text-sm transition-colors',
                          activeSection === item.id
                            ? 'font-semibold text-[#2563eb]'
                            : 'text-[#6b7280] hover:text-[#1f2937]'
                        )}
                      >
                        {item.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Article Review Card */}
            <div className="rounded-xl border-l-4 border-[#2563eb] bg-[#eff6ff] p-4 sm:p-6 lg:sticky lg:top-80">
              <div className="mb-3 flex items-center gap-2">
                <Award className="size-5 text-[#2563eb]" />
                <h3 className="font-semibold text-[#1f2937]">
                  Article Review
                </h3>
              </div>

              {/* Verdict Badge */}
              <Badge
                className={cn(
                  'mb-3 text-white',
                  verdictBadgeColor[review.verdict_badge]
                )}
              >
                {review.verdict_badge === 'recommended' && 'Highly Recommended'}
                {review.verdict_badge === 'good' && 'Good Read'}
                {review.verdict_badge === 'average' && 'Worth Reading'}
              </Badge>

              {/* Verdict */}
              <p className="mb-4 text-sm leading-relaxed text-[#374151]">
                {review.verdict}
              </p>

              {/* Key Takeaways */}
              <div className="mb-4">
                <h4 className="mb-2 text-xs font-semibold text-[#1f2937] uppercase tracking-wider">
                  Key Takeaways
                </h4>
                <ul className="space-y-2">
                  {review.keyTakeaways.map((takeaway, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-[#6b7280]"
                    >
                      <span className="mt-1.5 block size-1 rounded-full bg-[#2563eb] sm:size-1.5" />
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Rating */}
              <div className="border-t border-[#dbeafe] pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#1f2937]">
                    Quality
                  </span>
                  <span className="text-lg font-bold text-[#2563eb]">
                    {review.rating}/5
                  </span>
                </div>
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="space-y-4 rounded-xl border border-[#e5e7eb] bg-white p-4 sm:p-6">
              {/* Pros */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-semibold text-green-700">
                  <span className="size-4 rounded-full bg-green-500" />
                  What We Liked
                </h4>
                <ul className="space-y-2">
                  {review.pros.map((pro, i) => (
                    <li
                      key={i}
                      className="text-xs text-[#374151] sm:text-sm"
                    >
                      • {pro}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div className="border-t border-[#e5e7eb] pt-4">
                <h4 className="mb-3 flex items-center gap-2 font-semibold text-red-700">
                  <span className="size-4 rounded-full bg-red-500" />
                  Could Be Better
                </h4>
                <ul className="space-y-2">
                  {review.cons.map((con, i) => (
                    <li
                      key={i}
                      className="text-xs text-[#374151] sm:text-sm"
                    >
                      • {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-50 flex size-12 items-center justify-center rounded-full bg-[#2563eb] text-white shadow-lg transition-all hover:bg-[#1d4ed8] hover:shadow-xl"
          aria-label="Back to top"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
    </div>
  )
}
