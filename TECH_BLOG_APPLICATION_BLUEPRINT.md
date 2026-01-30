# TECH BLOG APPLICATION

## Complete Development Blueprint & Technical Specification

### Industry-Grade SEO-Optimized Platform

**Version:** 1.0  
**Date:** January 27, 2026  
**Document Type:** Master Blueprint for AI-Assisted Development

---

## TABLE OF CONTENTS

1. [Executive Summary](#1-executive-summary)
2. [System Architecture](#2-system-architecture)
3. [Database Design](#3-database-design)
4. [SEO Optimization Strategy](#4-seo-optimization-strategy)
5. [Core Features & Functionality](#5-core-features--functionality)
6. [UI/UX Design Specifications](#6-uiux-design-specifications)
7. [Frontend Development](#7-frontend-development)
8. [Backend Development](#8-backend-development)
9. [Content Management System](#9-content-management-system)
10. [Google Ads Integration](#10-google-ads-integration)
11. [Security & Compliance](#11-security--compliance)
12. [Performance Optimization](#12-performance-optimization)
13. [Testing Strategy](#13-testing-strategy)
14. [Deployment & CI/CD](#14-deployment--cicd)
15. [Monitoring & Analytics](#15-monitoring--analytics)
16. [AI Development Rules & Guidelines](#16-ai-development-rules--guidelines)

---

## 1. EXECUTIVE SUMMARY

### 1.1 Project Objectives

This document serves as the comprehensive technical blueprint for developing an industry-grade tech blog application optimized for maximum SEO performance and Google Ads monetization. The platform will focus on high-traffic technology topics including mobile device comparisons, processor benchmarks, and purchase recommendations.

**Primary Goals:**

- Build a production-ready tech blog with industry-standard code quality
- Achieve top search engine rankings for high-value tech keywords
- Maximize Google Ads revenue through optimal ad placement and user engagement
- Create scalable architecture supporting 100,000+ monthly visitors
- Implement comprehensive content management system for efficient updates

### 1.2 Target Audience

**Primary Users:**

- Technology consumers actively researching budget smartphone purchases (₹15,000 - ₹25,000 segment)
- Users comparing processor performance (Snapdragon vs MediaTek vs Exynos)
- Buyers seeking technology buying guides and product reviews
- Tech enthusiasts following latest news and product launches

**Demographics:**

- Age: 18-45 years
- Geographic Focus: India (primary), global (secondary)
- Device Usage: 75% mobile, 20% desktop, 5% tablet
- Technical Proficiency: Beginner to intermediate

### 1.3 Success Metrics

**SEO Targets:**

- Achieve first page ranking (positions 1-10) for 50+ primary keywords within 6 months
- Maintain 90+ PageSpeed Insights score (mobile and desktop)
- Core Web Vitals: All "Good" ratings
- Organic traffic: 100,000+ monthly visitors by month 12

**Revenue Targets:**

- Google Ads CTR: 2%+ average
- RPM (Revenue Per Mille): ₹500+
- Monthly ad revenue: ₹50,000+ by month 6

**Engagement Metrics:**

- Average session duration: 3+ minutes
- Bounce rate: < 60%
- Pages per session: 2.5+
- Return visitor rate: 25%+

---

## 2. SYSTEM ARCHITECTURE

### 2.1 Technology Stack

#### 2.1.1 Frontend Stack

| Component            | Technology                      | Justification                                                                                                 |
| -------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Framework**        | Next.js 14+ (App Router)        | Server-side rendering for SEO, automatic code splitting, built-in image optimization, React Server Components |
| **Language**         | TypeScript 5+                   | Type safety, better IDE support, reduced runtime errors, improved code maintainability                        |
| **UI Library**       | React 18+                       | Component-based architecture, virtual DOM, extensive ecosystem, hooks API                                     |
| **Styling**          | Tailwind CSS 3.4+               | Utility-first approach, optimized bundle size, responsive design utilities, dark mode support                 |
| **State Management** | Zustand 4+                      | Lightweight (1KB), minimal boilerplate, better performance than Redux, TypeScript support                     |
| **Data Fetching**    | TanStack Query (React Query) 5+ | Intelligent caching, background refetching, optimistic updates, DevTools                                      |
| **Form Handling**    | React Hook Form + Zod           | Performance-focused validation, type-safe schemas, minimal re-renders                                         |
| **UI Components**    | Radix UI + shadcn/ui            | Accessible primitives, unstyled components, keyboard navigation, ARIA support                                 |

#### 2.1.2 Backend Stack

| Component          | Technology              | Justification                                                                                          |
| ------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------ |
| **Runtime**        | Node.js 20+ LTS         | Non-blocking I/O, extensive package ecosystem, JavaScript consistency across stack                     |
| **API Framework**  | Next.js API Routes      | Serverless functions, automatic API routing, edge runtime support, co-located with frontend            |
| **Database**       | PostgreSQL 15+          | ACID compliance, advanced indexing, full-text search, JSON support, proven reliability                 |
| **ORM**            | Prisma 5+               | Type-safe database client, automatic migrations, intuitive data modeling, excellent TypeScript support |
| **Caching**        | Redis 7+                | In-memory data store, sub-millisecond latency, session management, pub/sub messaging                   |
| **Authentication** | NextAuth.js 4+          | OAuth integration, JWT tokens, session management, role-based access control                           |
| **File Storage**   | AWS S3 / Cloudflare R2  | Scalable object storage, CDN integration, cost-effective, 99.99% durability                            |
| **Search Engine**  | Meilisearch / Typesense | Fast full-text search, typo tolerance, faceted search, instant results                                 |

#### 2.1.3 Infrastructure & DevOps

| Component            | Technology                          | Justification                                                                                     |
| -------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Hosting**          | Vercel                              | Optimized for Next.js, automatic deployments, edge network, serverless functions, DDoS protection |
| **CDN**              | Cloudflare                          | Global content delivery, DDoS protection, image optimization, Web Application Firewall            |
| **Database Hosting** | Supabase / Neon / Railway           | Managed PostgreSQL, automatic backups, connection pooling, built-in auth                          |
| **CI/CD**            | GitHub Actions                      | Automated testing, linting, deployment pipeline, preview environments, matrix builds              |
| **Monitoring**       | Sentry + Vercel Analytics           | Error tracking, performance monitoring, real user monitoring, source maps                         |
| **Analytics**        | Google Analytics 4 + Search Console | Traffic analysis, SEO insights, conversion tracking, user behavior analysis                       |
| **Email Service**    | Resend / SendGrid                   | Transactional emails, newsletter delivery, high deliverability, analytics                         |

### 2.2 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLOUDFLARE CDN                            │
│              (DDoS Protection, WAF, Image Optimization)          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                     VERCEL EDGE NETWORK                          │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │              NEXT.JS APPLICATION                          │  │
│  │                                                            │  │
│  │  ┌─────────────────────┐    ┌────────────────────────┐   │  │
│  │  │  Frontend (React)   │    │   API Routes (Node.js) │   │  │
│  │  │  - SSR/SSG          │◄───┤   - Business Logic     │   │  │
│  │  │  - Client Components│    │   - Authentication     │   │  │
│  │  │  - SEO Optimization │    │   - Data Validation    │   │  │
│  │  └─────────────────────┘    └───────────┬────────────┘   │  │
│  │                                          │                 │  │
│  └──────────────────────────────────────────┼────────────────┘  │
│                                              │                   │
└──────────────────────────────────────────────┼───────────────────┘
                                               │
                    ┌──────────────────────────┼─────────────────┐
                    │                          │                 │
                    ▼                          ▼                 ▼
         ┌─────────────────┐        ┌──────────────┐    ┌─────────────┐
         │   PostgreSQL    │        │    Redis     │    │   S3/R2     │
         │   (Supabase)    │        │   (Upstash)  │    │(Cloudflare) │
         │                 │        │              │    │             │
         │ - Articles      │        │ - Sessions   │    │ - Images    │
         │ - Categories    │        │ - Cache      │    │ - Assets    │
         │ - Authors       │        │ - Rate Limit │    │ - Videos    │
         │ - Analytics     │        │              │    │             │
         └─────────────────┘        └──────────────┘    └─────────────┘
                    │
                    ▼
         ┌─────────────────────┐
         │   Search Engine     │
         │  (Meilisearch)      │
         │                     │
         │ - Full-text Search  │
         │ - Autocomplete      │
         │ - Faceted Search    │
         └─────────────────────┘
```

### 2.3 Data Flow Architecture

**Article Creation Flow:**

```
Admin creates article → Rich text editor → Auto-save to draft
                                           ↓
                              Process content (sanitize HTML)
                                           ↓
                              Extract keywords & metadata
                                           ↓
                              Generate SEO recommendations
                                           ↓
                              Upload images to S3
                                           ↓
                              Save to PostgreSQL
                                           ↓
                              Index in search engine
                                           ↓
                              Clear cache (if published)
                                           ↓
                              Generate static page
                                           ↓
                              Submit to search engines
```

**Article Viewing Flow:**

```
User requests article → Check CDN cache → Return cached version
                              ↓ (if miss)
                        Check Redis cache → Return cached data
                              ↓ (if miss)
                        Query PostgreSQL → Cache in Redis
                              ↓
                        Render page with SSR
                              ↓
                        Cache in CDN (5 minutes)
                              ↓
                        Track view (async)
                              ↓
                        Update analytics (batched)
```

---

## 3. DATABASE DESIGN

### 3.1 Complete Database Schema

#### 3.1.1 Articles Table

```sql
CREATE TABLE articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,

    -- SEO Fields
    meta_title VARCHAR(60) NOT NULL,
    meta_description VARCHAR(160) NOT NULL,
    meta_keywords TEXT[], -- Array of keywords
    canonical_url VARCHAR(500),
    og_image VARCHAR(500),

    -- Media
    featured_image VARCHAR(500) NOT NULL,
    featured_image_alt VARCHAR(125),

    -- Relationships
    category_id UUID NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    author_id UUID NOT NULL REFERENCES authors(id) ON DELETE RESTRICT,

    -- Status & Publishing
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'scheduled', 'archived')),
    published_at TIMESTAMP WITH TIME ZONE,
    scheduled_for TIMESTAMP WITH TIME ZONE,

    -- Metrics
    view_count INTEGER DEFAULT 0,
    unique_view_count INTEGER DEFAULT 0,
    reading_time INTEGER GENERATED ALWAYS AS (
        ROUND(array_length(regexp_split_to_array(content, '\s+'), 1) / 200.0)
    ) STORED, -- Average reading speed: 200 words/minute

    -- SEO Score (calculated by background job)
    seo_score INTEGER DEFAULT 0 CHECK (seo_score >= 0 AND seo_score <= 100),

    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Full-text search
    search_vector tsvector GENERATED ALWAYS AS (
        setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
        setweight(to_tsvector('english', coalesce(excerpt, '')), 'B') ||
        setweight(to_tsvector('english', coalesce(content, '')), 'C')
    ) STORED
);

-- Indexes for performance
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_category_published ON articles(category_id, published_at DESC, status) WHERE status = 'published';
CREATE INDEX idx_articles_author ON articles(author_id);
CREATE INDEX idx_articles_status ON articles(status);
CREATE INDEX idx_articles_published_at ON articles(published_at DESC) WHERE status = 'published';
CREATE INDEX idx_articles_view_count ON articles(view_count DESC) WHERE status = 'published';
CREATE INDEX idx_articles_search_vector ON articles USING GIN(search_vector);
CREATE INDEX idx_articles_keywords ON articles USING GIN(meta_keywords);

-- Trigger to update updated_at
CREATE TRIGGER set_timestamp
BEFORE UPDATE ON articles
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();
```

#### 3.1.2 Categories Table

```sql
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES categories(id) ON DELETE SET NULL,

    -- SEO
    meta_title VARCHAR(60),
    meta_description VARCHAR(160),

    -- Display
    icon VARCHAR(50), -- Icon identifier
    color VARCHAR(7), -- Hex color code
    display_order INTEGER DEFAULT 0,

    -- Status
    is_active BOOLEAN DEFAULT true,

    -- Counts (denormalized for performance)
    article_count INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_parent ON categories(parent_id);
CREATE INDEX idx_categories_active_order ON categories(is_active, display_order) WHERE is_active = true;
```

#### 3.1.3 Authors Table

```sql
CREATE TABLE authors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    bio TEXT,
    avatar_url VARCHAR(500),

    -- Social Links
    twitter_handle VARCHAR(50),
    linkedin_url VARCHAR(255),
    github_url VARCHAR(255),
    website_url VARCHAR(255),

    -- Role & Status
    role VARCHAR(20) DEFAULT 'author' CHECK (role IN ('admin', 'editor', 'author', 'contributor')),
    is_active BOOLEAN DEFAULT true,

    -- Stats (denormalized)
    article_count INTEGER DEFAULT 0,
    total_views INTEGER DEFAULT 0,

    -- Authentication (if using database sessions)
    password_hash VARCHAR(255),
    last_login_at TIMESTAMP WITH TIME ZONE,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_authors_email ON authors(email);
CREATE INDEX idx_authors_slug ON authors(slug);
CREATE INDEX idx_authors_role_active ON authors(role, is_active) WHERE is_active = true;
```

#### 3.1.4 Tags Table

```sql
CREATE TABLE tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,

    -- Usage count (denormalized)
    usage_count INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_tags_slug ON tags(slug);
CREATE INDEX idx_tags_usage_count ON tags(usage_count DESC);
```

#### 3.1.5 ArticleTags Junction Table

```sql
CREATE TABLE article_tags (
    article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
    tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (article_id, tag_id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_article_tags_tag ON article_tags(tag_id);
CREATE INDEX idx_article_tags_article ON article_tags(article_id);
```

#### 3.1.6 Comments Table

```sql
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES comments(id) ON DELETE CASCADE, -- For threaded comments

    -- Author (can be guest or registered user)
    author_name VARCHAR(100) NOT NULL,
    author_email VARCHAR(255) NOT NULL,
    author_user_id UUID REFERENCES authors(id) ON DELETE SET NULL,
    author_ip VARCHAR(45), -- For spam prevention

    -- Content
    content TEXT NOT NULL,

    -- Moderation
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'spam', 'deleted')),
    moderated_by UUID REFERENCES authors(id) ON DELETE SET NULL,
    moderated_at TIMESTAMP WITH TIME ZONE,

    -- Engagement
    upvote_count INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_comments_article_status ON comments(article_id, status, created_at DESC);
CREATE INDEX idx_comments_parent ON comments(parent_id);
CREATE INDEX idx_comments_email ON comments(author_email);
CREATE INDEX idx_comments_status ON comments(status);
```

#### 3.1.7 Analytics Table (Daily Aggregates)

```sql
CREATE TABLE analytics_daily (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
    date DATE NOT NULL,

    -- Traffic Metrics
    page_views INTEGER DEFAULT 0,
    unique_visitors INTEGER DEFAULT 0,

    -- Engagement Metrics
    avg_time_on_page INTEGER, -- seconds
    bounce_rate DECIMAL(5, 2), -- percentage
    scroll_depth_avg INTEGER, -- percentage

    -- Traffic Sources
    organic_search INTEGER DEFAULT 0,
    social_media INTEGER DEFAULT 0,
    direct INTEGER DEFAULT 0,
    referral INTEGER DEFAULT 0,

    -- Device Breakdown
    mobile_views INTEGER DEFAULT 0,
    desktop_views INTEGER DEFAULT 0,
    tablet_views INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(article_id, date)
);

CREATE INDEX idx_analytics_article_date ON analytics_daily(article_id, date DESC);
CREATE INDEX idx_analytics_date ON analytics_daily(date DESC);
```

#### 3.1.8 Ad Performance Table

```sql
CREATE TABLE ad_performance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
    date DATE NOT NULL,

    -- Ad Metrics
    impressions INTEGER DEFAULT 0,
    clicks INTEGER DEFAULT 0,
    ctr DECIMAL(5, 2), -- Click-through rate
    revenue DECIMAL(10, 2) DEFAULT 0.00, -- In INR
    rpm DECIMAL(10, 2), -- Revenue per thousand impressions

    -- Ad Positions
    header_ad_impressions INTEGER DEFAULT 0,
    content_ad_impressions INTEGER DEFAULT 0,
    sidebar_ad_impressions INTEGER DEFAULT 0,
    footer_ad_impressions INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(article_id, date)
);

CREATE INDEX idx_ad_performance_article_date ON ad_performance(article_id, date DESC);
CREATE INDEX idx_ad_performance_revenue ON ad_performance(revenue DESC);
```

#### 3.1.9 Newsletter Subscribers Table

```sql
CREATE TABLE newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100),

    -- Status
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'unsubscribed', 'bounced')),

    -- Preferences
    frequency VARCHAR(20) DEFAULT 'weekly' CHECK (frequency IN ('daily', 'weekly', 'monthly')),
    categories UUID[], -- Array of category IDs they're interested in

    -- Verification
    verification_token VARCHAR(255),
    verified_at TIMESTAMP WITH TIME ZONE,

    -- Tracking
    source VARCHAR(100), -- Where they subscribed from
    ip_address VARCHAR(45),
    user_agent TEXT,

    -- Engagement
    open_rate DECIMAL(5, 2) DEFAULT 0.00,
    click_rate DECIMAL(5, 2) DEFAULT 0.00,
    last_email_sent_at TIMESTAMP WITH TIME ZONE,
    last_email_opened_at TIMESTAMP WITH TIME ZONE,

    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    unsubscribed_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_newsletter_email ON newsletter_subscribers(email);
CREATE INDEX idx_newsletter_status ON newsletter_subscribers(status);
```

#### 3.1.10 SEO Tracking Table

```sql
CREATE TABLE seo_rankings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
    keyword VARCHAR(255) NOT NULL,
    search_engine VARCHAR(20) DEFAULT 'google',

    -- Ranking Data
    position INTEGER,
    url VARCHAR(500),

    -- Metadata
    search_volume INTEGER, -- Monthly search volume
    competition VARCHAR(20), -- low, medium, high

    -- Tracking
    checked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Change tracking
    previous_position INTEGER,
    position_change INTEGER GENERATED ALWAYS AS (
        CASE
            WHEN previous_position IS NULL THEN 0
            ELSE previous_position - position
        END
    ) STORED
);

CREATE INDEX idx_seo_rankings_article_keyword ON seo_rankings(article_id, keyword);
CREATE INDEX idx_seo_rankings_checked_at ON seo_rankings(checked_at DESC);
```

### 3.2 Database Relationships Diagram

```
authors (1) ──────< (many) articles
                            │
                            │ (many)
                            ▼
                     article_tags (junction)
                            │
                            │ (many)
                            ▼
                     tags   │
                            │
categories (1) ────< (many) articles ──────> (many) comments
    │                       │
    │ (parent-child)        │ (1-to-many)
    └──────┐                └──────> (many) analytics_daily
           │                         │
    categories (self-ref)            └──────> (many) ad_performance
                                     │
                                     └──────> (many) seo_rankings
```

### 3.3 Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Article {
  id        String   @id @default(uuid()) @db.Uuid
  slug      String   @unique
  title     String   @db.VarChar(255)
  excerpt   String   @db.Text
  content   String   @db.Text

  // SEO
  metaTitle       String   @map("meta_title") @db.VarChar(60)
  metaDescription String   @map("meta_description") @db.VarChar(160)
  metaKeywords    String[] @map("meta_keywords")
  canonicalUrl    String?  @map("canonical_url") @db.VarChar(500)
  ogImage         String?  @map("og_image") @db.VarChar(500)

  // Media
  featuredImage    String  @map("featured_image") @db.VarChar(500)
  featuredImageAlt String? @map("featured_image_alt") @db.VarChar(125)

  // Relationships
  category   Category @relation(fields: [categoryId], references: [id])
  categoryId String   @map("category_id") @db.Uuid
  author     Author   @relation(fields: [authorId], references: [id])
  authorId   String   @map("author_id") @db.Uuid

  tags     ArticleTag[]
  comments Comment[]
  analytics AnalyticsDaily[]
  adPerformance AdPerformance[]
  seoRankings SeoRanking[]

  // Status
  status       ArticleStatus @default(DRAFT)
  publishedAt  DateTime?     @map("published_at") @db.Timestamptz
  scheduledFor DateTime?     @map("scheduled_for") @db.Timestamptz

  // Metrics
  viewCount       Int @default(0) @map("view_count")
  uniqueViewCount Int @default(0) @map("unique_view_count")
  readingTime     Int @map("reading_time") // Computed field
  seoScore        Int @default(0) @map("seo_score")

  // Timestamps
  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz
  updatedAt DateTime @updatedAt @map("updated_at") @db.Timestamptz

  @@index([slug])
  @@index([categoryId, publishedAt(sort: Desc), status])
  @@index([authorId])
  @@index([status])
  @@index([publishedAt(sort: Desc)])
  @@index([viewCount(sort: Desc)])
  @@map("articles")
}

enum ArticleStatus {
  DRAFT
  PUBLISHED
  SCHEDULED
  ARCHIVED

  @@map("article_status")
}

model Category {
  id          String  @id @default(uuid()) @db.Uuid
  name        String  @db.VarChar(100)
  slug        String  @unique @db.VarChar(100)
  description String? @db.Text

  // Hierarchy
  parent   Category?  @relation("CategoryHierarchy", fields: [parentId], references: [id])
  parentId String?    @map("parent_id") @db.Uuid
  children Category[] @relation("CategoryHierarchy")

  // SEO
  metaTitle       String? @map("meta_title") @db.VarChar(60)
  metaDescription String? @map("meta_description") @db.VarChar(160)

  // Display
  icon         String? @db.VarChar(50)
  color        String? @db.VarChar(7)
  displayOrder Int     @default(0) @map("display_order")

  // Status
  isActive     Boolean @default(true) @map("is_active")
  articleCount Int     @default(0) @map("article_count")

  articles  Article[]

  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz
  updatedAt DateTime @updatedAt @map("updated_at") @db.Timestamptz

  @@index([slug])
  @@index([parentId])
  @@index([isActive, displayOrder])
  @@map("categories")
}

model Author {
  id    String  @id @default(uuid()) @db.Uuid
  email String  @unique @db.VarChar(255)
  name  String  @db.VarChar(100)
  slug  String  @unique @db.VarChar(100)
  bio   String? @db.Text

  avatarUrl String? @map("avatar_url") @db.VarChar(500)

  // Social
  twitterHandle String? @map("twitter_handle") @db.VarChar(50)
  linkedinUrl   String? @map("linkedin_url") @db.VarChar(255)
  githubUrl     String? @map("github_url") @db.VarChar(255)
  websiteUrl    String? @map("website_url") @db.VarChar(255)

  // Role
  role     AuthorRole @default(AUTHOR)
  isActive Boolean    @default(true) @map("is_active")

  // Stats
  articleCount Int @default(0) @map("article_count")
  totalViews   Int @default(0) @map("total_views")

  // Auth
  passwordHash String?   @map("password_hash") @db.VarChar(255)
  lastLoginAt  DateTime? @map("last_login_at") @db.Timestamptz

  articles          Article[]
  comments          Comment[] @relation("CommentAuthor")
  moderatedComments Comment[] @relation("CommentModerator")

  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz
  updatedAt DateTime @updatedAt @map("updated_at") @db.Timestamptz

  @@index([email])
  @@index([slug])
  @@index([role, isActive])
  @@map("authors")
}

enum AuthorRole {
  ADMIN
  EDITOR
  AUTHOR
  CONTRIBUTOR

  @@map("author_role")
}

model Tag {
  id          String @id @default(uuid()) @db.Uuid
  name        String @db.VarChar(50)
  slug        String @unique @db.VarChar(50)
  description String? @db.Text
  usageCount  Int    @default(0) @map("usage_count")

  articles ArticleTag[]

  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz

  @@index([slug])
  @@index([usageCount(sort: Desc)])
  @@map("tags")
}

model ArticleTag {
  article   Article  @relation(fields: [articleId], references: [id], onDelete: Cascade)
  articleId String   @map("article_id") @db.Uuid
  tag       Tag      @relation(fields: [tagId], references: [id], onDelete: Cascade)
  tagId     String   @map("tag_id") @db.Uuid

  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz

  @@id([articleId, tagId])
  @@index([tagId])
  @@index([articleId])
  @@map("article_tags")
}

model Comment {
  id        String  @id @default(uuid()) @db.Uuid
  article   Article @relation(fields: [articleId], references: [id], onDelete: Cascade)
  articleId String  @map("article_id") @db.Uuid

  // Thread support
  parent   Comment?  @relation("CommentThread", fields: [parentId], references: [id], onDelete: Cascade)
  parentId String?   @map("parent_id") @db.Uuid
  replies  Comment[] @relation("CommentThread")

  // Author
  authorName   String  @map("author_name") @db.VarChar(100)
  authorEmail  String  @map("author_email") @db.VarChar(255)
  authorUser   Author? @relation("CommentAuthor", fields: [authorUserId], references: [id])
  authorUserId String? @map("author_user_id") @db.Uuid
  authorIp     String? @map("author_ip") @db.VarChar(45)

  // Content
  content String @db.Text

  // Moderation
  status       CommentStatus @default(PENDING)
  moderator    Author?       @relation("CommentModerator", fields: [moderatedBy], references: [id])
  moderatedBy  String?       @map("moderated_by") @db.Uuid
  moderatedAt  DateTime?     @map("moderated_at") @db.Timestamptz

  // Engagement
  upvoteCount Int @default(0) @map("upvote_count")

  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz
  updatedAt DateTime @updatedAt @map("updated_at") @db.Timestamptz

  @@index([articleId, status, createdAt(sort: Desc)])
  @@index([parentId])
  @@index([authorEmail])
  @@index([status])
  @@map("comments")
}

enum CommentStatus {
  PENDING
  APPROVED
  SPAM
  DELETED

  @@map("comment_status")
}

// Additional models truncated for brevity - include AnalyticsDaily, AdPerformance, NewsletterSubscriber, SeoRanking
```

### 3.4 Database Optimization Strategy

#### 3.4.1 Indexing Strategy

**Primary Indexes:**

- All ID columns have primary key indexes
- Foreign key columns are indexed for join performance

**Composite Indexes:**

- `(category_id, published_at DESC, status)` for category page queries
- `(article_id, status, created_at DESC)` for comment listings
- `(article_id, date DESC)` for analytics queries

**Full-Text Search:**

- GIN index on `search_vector` for fast full-text search
- GIN index on `meta_keywords` array for keyword-based filtering

#### 3.4.2 Query Optimization

**Use of Materialized Views:**

```sql
-- Top articles by category (refreshed hourly)
CREATE MATERIALIZED VIEW top_articles_by_category AS
SELECT
    c.id as category_id,
    c.name as category_name,
    a.id as article_id,
    a.slug,
    a.title,
    a.view_count,
    a.published_at
FROM articles a
JOIN categories c ON a.category_id = c.id
WHERE a.status = 'published'
  AND a.published_at > NOW() - INTERVAL '30 days'
ORDER BY c.id, a.view_count DESC;

CREATE UNIQUE INDEX ON top_articles_by_category(category_id, article_id);
```

**Denormalization for Performance:**

- `article_count` in categories table
- `usage_count` in tags table
- `total_views` in authors table

#### 3.4.3 Partitioning Strategy

```sql
-- Partition analytics_daily by month for better query performance
CREATE TABLE analytics_daily (
    -- columns
) PARTITION BY RANGE (date);

CREATE TABLE analytics_daily_2026_01 PARTITION OF analytics_daily
    FOR VALUES FROM ('2026-01-01') TO ('2026-02-01');

CREATE TABLE analytics_daily_2026_02 PARTITION OF analytics_daily
    FOR VALUES FROM ('2026-02-01') TO ('2026-03-01');

-- Create partitions for each month
```

---

## 4. SEO OPTIMIZATION STRATEGY

### 4.1 Technical SEO Implementation

#### 4.1.1 Core Web Vitals Optimization

| Metric                             | Target  | Implementation Strategy                                                                                                                                                                                                                 |
| ---------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LCP (Largest Contentful Paint)** | < 2.5s  | - Use Next.js Image component with priority prop for featured images<br>- Implement CDN caching with stale-while-revalidate<br>- Preload critical CSS and fonts<br>- Use WebP/AVIF formats<br>- Lazy load below-the-fold content        |
| **FID (First Input Delay)**        | < 100ms | - Code splitting with dynamic imports<br>- Defer non-critical JavaScript<br>- Minimize main thread work<br>- Use service workers for caching<br>- Implement progressive enhancement                                                     |
| **CLS (Cumulative Layout Shift)**  | < 0.1   | - Set explicit width/height for all images<br>- Reserve space for ads before loading<br>- Use CSS aspect-ratio for responsive media<br>- Avoid inserting content above existing content<br>- Use font-display: swap with fallback fonts |

#### 4.1.2 On-Page SEO Requirements

**Meta Tags Template (Next.js):**

```typescript
// app/articles/[slug]/page.tsx
import { Metadata } from "next";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle(params.slug);

  return {
    title: article.metaTitle, // 50-60 characters
    description: article.metaDescription, // 150-160 characters
    keywords: article.metaKeywords.join(", "),

    // Canonical URL
    alternates: {
      canonical: `https://yourdomain.com/articles/${article.slug}`,
    },

    // Open Graph
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url: `https://yourdomain.com/articles/${article.slug}`,
      siteName: "Your Tech Blog",
      images: [
        {
          url: article.ogImage || article.featuredImage,
          width: 1200,
          height: 630,
          alt: article.featuredImageAlt,
        },
      ],
      locale: "en_IN",
      type: "article",
      publishedTime: article.publishedAt.toISOString(),
      authors: [article.author.name],
      tags: article.tags.map((t) => t.name),
    },

    // Twitter Card
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle,
      description: article.metaDescription,
      images: [article.ogImage || article.featuredImage],
      creator: article.author.twitterHandle,
    },

    // Additional meta tags
    other: {
      "article:published_time": article.publishedAt.toISOString(),
      "article:modified_time": article.updatedAt.toISOString(),
      "article:author": article.author.name,
      "article:section": article.category.name,
    },
  };
}
```

**Structured Data (Schema.org):**

```typescript
// components/ArticleStructuredData.tsx
export function ArticleStructuredData({ article }: Props) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.featuredImage,
    datePublished: article.publishedAt.toISOString(),
    dateModified: article.updatedAt.toISOString(),
    author: {
      '@type': 'Person',
      name: article.author.name,
      url: `https://yourdomain.com/authors/${article.author.slug}`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Your Tech Blog',
      logo: {
        '@type': 'ImageObject',
        url: 'https://yourdomain.com/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://yourdomain.com/articles/${article.slug}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
```

**Breadcrumb Structured Data:**

```typescript
export function BreadcrumbStructuredData({ category, article }: Props) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://yourdomain.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: category.name,
        item: `https://yourdomain.com/category/${category.slug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `https://yourdomain.com/articles/${article.slug}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
```

#### 4.1.3 URL Structure Best Practices

**URL Pattern:** `/category-slug/article-slug`

**Examples:**

- `/mobiles/best-phones-under-25000-january-2026`
- `/processors/snapdragon-8-gen-3-vs-dimensity-9300-comparison`
- `/reviews/samsung-galaxy-s24-ultra-detailed-review`

**URL Generation Rules:**

```typescript
// utils/slug.ts
export function generateSlug(title: string): string {
  return (
    title
      .toLowerCase()
      .trim()
      // Remove special characters
      .replace(/[^\w\s-]/g, "")
      // Replace spaces with hyphens
      .replace(/\s+/g, "-")
      // Remove consecutive hyphens
      .replace(/-+/g, "-")
      // Remove leading/trailing hyphens
      .replace(/^-+|-+$/g, "")
      // Limit to 60 characters
      .substring(0, 60)
      // Remove trailing hyphen if cut off mid-word
      .replace(/-+$/, "")
  );
}

// Example usage
const title = "Best Phones Under ₹25,000 in January 2026";
const slug = generateSlug(title);
// Result: "best-phones-under-25000-in-january-2026"
```

### 4.2 Content SEO Guidelines

#### 4.2.1 Keyword Research and Targeting

**Keyword Placement Strategy:**

1. **Title (H1):** Include primary keyword near the beginning
   - ✅ "Best Phones Under 25000: Top 10 Budget Smartphones in 2026"
   - ❌ "Top 10 Smartphones That Are Budget-Friendly and Cost Less Than 25000"

2. **Meta Description:** Include primary keyword and call-to-action
   - ✅ "Discover the best phones under 25000 in India. Compare specs, features, and prices of top budget smartphones from Samsung, Xiaomi, Realme, and more."
   - ❌ "Looking for affordable smartphones? Check out this list!"

3. **First Paragraph:** Use primary keyword within first 100 words

   ```markdown
   Finding the **best phones under 25000** can be challenging with so many options available.
   In this comprehensive guide, we've tested and compared the top budget smartphones to help
   you make an informed decision.
   ```

4. **Subheadings (H2, H3):** Incorporate secondary and long-tail keywords
   - H2: "Top 10 Best Phones Under 25000 in January 2026"
   - H3: "1. Xiaomi Redmi Note 13 Pro - Best Camera Phone Under 25000"
   - H3: "2. Samsung Galaxy M34 - Best Battery Life Under 25000"

5. **Throughout Content:** Natural keyword distribution (1-2% density)
   - Use LSI keywords: "budget smartphones", "affordable phones", "value for money"
   - Include related terms: "processor", "camera quality", "battery life"

**Target Keyword Categories:**

| Category          | Primary Keywords                          | Secondary Keywords                     | Long-Tail Keywords                                                        |
| ----------------- | ----------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------- |
| **Price-based**   | phones under 25000, phones under 20000    | budget smartphones, affordable phones  | best camera phone under 25000, best gaming phone under 20000              |
| **Comparisons**   | snapdragon vs mediatek, iphone vs samsung | processor comparison, phone comparison | snapdragon 8 gen 3 vs dimensity 9300, oneplus 12 vs samsung s24           |
| **Reviews**       | phone name review, laptop review          | detailed review, hands-on review       | samsung galaxy s24 ultra camera review, macbook pro m3 performance review |
| **Buying Guides** | best phones 2026, best laptops            | phone buying guide, how to choose      | what to look for when buying a smartphone, best phone for photography     |

#### 4.2.2 Content Quality Standards

**Article Structure Template:**

```markdown
# [Primary Keyword]: [Value Proposition]

## Quick Summary (TL;DR)

- 3-5 bullet points summarizing key findings
- Include key specifications or conclusions
- Provide actionable recommendation

## Introduction (150-200 words)

- Hook: Address user pain point or question
- Context: Why this topic matters now
- Promise: What reader will learn
- Include primary keyword in first paragraph

## Main Content Sections

### [H2: Secondary Keyword or Main Point]

- Break into logical subsections with H3 headings
- Use bullet points and numbered lists for scannability
- Include relevant images, charts, or comparison tables
- Add internal links to related articles

### Key Specifications Comparison Table

| Model | Processor | RAM/Storage | Camera | Battery | Price |
| ----- | --------- | ----------- | ------ | ------- | ----- |

### Detailed Analysis

- In-depth discussion of each product/topic
- Include pros and cons
- Add personal testing experience or expert opinions
- Use data and statistics to support claims

## FAQ Section

### Frequently Asked Questions

**Q1: [Long-tail keyword question]**
A: [Concise answer with primary keyword]

**Q2: [Related question]**
A: [Answer with supporting details]

(Include 5-10 FAQs)

## Conclusion

- Summarize key points
- Provide clear recommendation
- Include call-to-action
- Link to related articles

## Related Articles

- [Internal link 1]
- [Internal link 2]
- [Internal link 3]
```

**Content Quality Checklist:**

- [ ] Word count: 1,500+ words (standard), 2,500+ words (pillar content)
- [ ] Reading level: Flesch reading ease score 60+ (8th-9th grade)
- [ ] Paragraph length: 2-3 sentences maximum
- [ ] Sentence length: Average 15-20 words
- [ ] Images: Minimum 3-5 relevant images
  - [ ] All images optimized (WebP format, < 200KB)
  - [ ] All images have descriptive alt text
  - [ ] Featured image dimensions: 1200x630px (OG image ratio)
- [ ] Internal links: 3-5 links to related articles
- [ ] External links: 2-3 authoritative sources (when relevant)
- [ ] Multimedia: Consider adding comparison charts, infographics, or videos
- [ ] Updated date: Content refreshed within last 3 months for time-sensitive topics
- [ ] Schema markup: Article, BreadcrumbList, FAQPage
- [ ] Mobile optimization: Content readable on 320px width screens

#### 4.2.3 Content Freshness Strategy

**Update Schedule:**

| Content Type        | Update Frequency | Reason                       |
| ------------------- | ---------------- | ---------------------------- |
| Price-based lists   | Every 2 weeks    | Prices change frequently     |
| Product comparisons | Monthly          | New products launch          |
| Buying guides       | Quarterly        | Market trends evolve         |
| Reviews             | As needed        | Product updates/new versions |
| News articles       | One-time         | Historical record            |
| Evergreen content   | Every 6 months   | Maintain relevance           |

**Content Update Process:**

```typescript
// Background job to identify stale content
async function identifyStaleContent() {
  const staleArticles = await prisma.article.findMany({
    where: {
      status: "PUBLISHED",
      category: {
        slug: {
          in: ["mobiles", "processors", "laptops"], // Time-sensitive categories
        },
      },
      updatedAt: {
        lt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // 90 days old
      },
    },
    include: {
      category: true,
      analytics: {
        where: {
          date: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
        },
      },
    },
  });

  // Prioritize by traffic
  return staleArticles.sort((a, b) => {
    const aViews = a.analytics.reduce((sum, day) => sum + day.pageViews, 0);
    const bViews = b.analytics.reduce((sum, day) => sum + day.pageViews, 0);
    return bViews - aViews;
  });
}
```

### 4.3 Advanced SEO Features

#### 4.3.1 XML Sitemap Generation

```typescript
// app/sitemap.ts
import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://yourdomain.com";

  // Get all published articles
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    select: {
      slug: true,
      updatedAt: true,
      category: {
        select: { slug: true },
      },
    },
    orderBy: { publishedAt: "desc" },
  });

  // Get all categories
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    select: {
      slug: true,
      updatedAt: true,
    },
  });

  // Get all authors
  const authors = await prisma.author.findMany({
    where: { isActive: true },
    select: {
      slug: true,
      updatedAt: true,
    },
  });

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    // Articles
    ...articles.map((article) => ({
      url: `${baseUrl}/${article.category.slug}/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    // Categories
    ...categories.map((category) => ({
      url: `${baseUrl}/category/${category.slug}`,
      lastModified: category.updatedAt,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
    // Authors
    ...authors.map((author) => ({
      url: `${baseUrl}/authors/${author.slug}`,
      lastModified: author.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  ];
}
```

#### 4.3.2 Robots.txt

```typescript
// app/robots.ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/draft/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: "https://yourdomain.com/sitemap.xml",
  };
}
```

#### 4.3.3 Automatic Search Engine Submission

```typescript
// lib/seo/search-engines.ts

export async function submitToSearchEngines(url: string) {
  const tasks = [];

  // Google Search Console API
  if (process.env.GOOGLE_SEARCH_CONSOLE_KEY) {
    tasks.push(submitToGoogle(url));
  }

  // Bing Webmaster Tools API
  if (process.env.BING_WEBMASTER_KEY) {
    tasks.push(submitToBing(url));
  }

  // IndexNow (Bing, Yandex, etc.)
  if (process.env.INDEXNOW_KEY) {
    tasks.push(submitToIndexNow(url));
  }

  await Promise.allSettled(tasks);
}

async function submitToIndexNow(url: string) {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      host: "yourdomain.com",
      key: process.env.INDEXNOW_KEY,
      keyLocation: `https://yourdomain.com/${process.env.INDEXNOW_KEY}.txt`,
      urlList: [url],
    }),
  });

  if (!response.ok) {
    console.error("IndexNow submission failed:", await response.text());
  }
}

// Trigger on article publish
export async function onArticlePublish(
  articleSlug: string,
  categorySlug: string,
) {
  const url = `https://yourdomain.com/${categorySlug}/${articleSlug}`;
  await submitToSearchEngines(url);
}
```

# TECH BLOG BLUEPRINT - PART 2

## 5. CORE FEATURES & FUNCTIONALITY (DETAILED)

### 5.1 Public-Facing Features

#### 5.1.1 Homepage

**Layout Structure:**

```
┌─────────────────────────────────────────────────────────────┐
│                      Header Navigation                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│                    Hero Section                              │
│              (Featured Article Slider)                       │
│                                                              │
├──────────────────────┬──────────────────────────────────────┤
│                      │                                       │
│   Main Content       │    Sidebar                           │
│   - Latest Articles  │    - Trending Topics                 │
│   - Category Tabs    │    - Newsletter Signup               │
│   - Infinite Scroll  │    - Ad Unit                         │
│                      │    - Popular Posts                   │
│                      │    - Category Links                  │
├──────────────────────┴──────────────────────────────────────┤
│                     Footer                                   │
└─────────────────────────────────────────────────────────────┘
```

**Detailed Feature Specifications:**

**A. Hero Section (Featured Articles Carousel)**

- **Purpose:** Showcase 3-5 most important/featured articles
- **Auto-rotation:** Every 5 seconds with pause on hover
- **Manual navigation:** Left/Right arrows + dot indicators
- **Mobile:** Single card, swipe gesture support
- **Image specs:** 1600x900px minimum, lazy loaded except first slide
- **Content overlay:**
  - Category badge (top-left)
  - Article title (H2, max 2 lines with ellipsis)
  - Excerpt (optional, 1 line)
  - Author + publish date
  - "Read More" CTA button

```typescript
// components/homepage/HeroCarousel.tsx
interface HeroCarouselProps {
  articles: FeaturedArticle[];
  autoPlayInterval?: number; // default: 5000ms
}

interface FeaturedArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  featuredImage: string;
  category: {
    name: string;
    slug: string;
    color: string;
  };
  author: {
    name: string;
    avatarUrl: string;
  };
  publishedAt: Date;
}

export function HeroCarousel({
  articles,
  autoPlayInterval = 5000,
}: HeroCarouselProps) {
  // Implementation with Swiper.js or custom React carousel
  // Features:
  // - Keyboard navigation (arrow keys)
  // - Touch/swipe support
  // - Accessibility (ARIA labels, focus management)
  // - Responsive breakpoints
  // - Preload next/previous images
}
```

**B. Category Tabs / Filter Bar**

- **Display:** Horizontal scrollable tabs on mobile, full width on desktop
- **Active state:** Underline + color change
- **Options:**
  - "All" (default, shows everything)
  - "Mobiles"
  - "Processors"
  - "Laptops"
  - "Reviews"
  - "Comparisons"
  - "Buying Guides"
- **Functionality:**
  - Client-side filtering (instant results)
  - URL parameter update (e.g., `/?category=mobiles`)
  - Preserves scroll position on filter change
  - Shows article count per category

```typescript
// components/homepage/CategoryTabs.tsx
interface CategoryTabsProps {
  categories: Category[];
  activeCategory?: string;
  onCategoryChange: (categorySlug: string | null) => void;
}

interface Category {
  slug: string;
  name: string;
  icon?: string;
  articleCount: number;
}
```

**C. Article Grid**

- **Desktop:** 3 columns
- **Tablet:** 2 columns
- **Mobile:** 1 column
- **Card Layout:**
  - Featured image (16:9 aspect ratio)
  - Category badge
  - Title (H3, 2-line clamp)
  - Excerpt (3-line clamp, optional on mobile)
  - Author avatar + name
  - Publish date
  - Reading time estimate
  - View count (optional)

**D. Infinite Scroll / Load More**

- **Initial load:** 12 articles
- **Load more:** 12 articles per batch
- **Trigger:** When user scrolls to 80% of page height
- **Loading state:** Skeleton cards
- **End state:** "You've reached the end" message
- **SEO consideration:** Use `<noscript>` pagination links for crawlers

```typescript
// hooks/useInfiniteArticles.ts
export function useInfiniteArticles(categorySlug?: string) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["articles", categorySlug],
      queryFn: ({ pageParam = 1 }) =>
        fetchArticles({
          page: pageParam,
          category: categorySlug,
          limit: 12,
        }),
      getNextPageParam: (lastPage) => lastPage.nextPage,
    });

  // Intersection Observer for auto-loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.8 },
    );

    // Observe bottom sentinel element
  }, [hasNextPage, isFetchingNextPage]);

  return {
    articles: data?.pages.flatMap((p) => p.articles),
    isFetchingNextPage,
  };
}
```

**E. Sidebar Widgets**

**Trending Topics Widget:**

- Shows top 5 most-viewed articles from past 7 days
- Compact layout: small thumbnail + title
- Real-time updates (via WebSocket or polling every 5 min)
- Refreshes daily at midnight

**Newsletter Signup Widget:**

- Email input with inline validation
- "Subscribe" button with loading state
- Success message: "Check your email to confirm"
- Error handling: "This email is already subscribed"
- Privacy note: "We respect your privacy"
- Integration with email service (Resend/SendGrid)

**Category Quick Links:**

- Icon + category name
- Article count in parentheses
- Hover state with color change
- Alphabetically sorted

**Social Follow Widget:**

- Twitter, Facebook, Instagram, LinkedIn, YouTube
- Icon buttons with follower count
- "Follow us" heading
- Opens in new tab

#### 5.1.2 Article Page (Detailed)

**Page Structure:**

```
┌─────────────────────────────────────────────────────────────┐
│                  Breadcrumb Navigation                       │
├─────────────────────────────────────────────────────────────┤
│                     Article Header                           │
│  - Category Badge                                            │
│  - Title (H1)                                               │
│  - Author Info + Date + Reading Time                        │
│  - Social Share Buttons                                     │
│  - Featured Image                                           │
├──────────────────────┬──────────────────────────────────────┤
│                      │                                       │
│   Article Content    │    Sticky Sidebar (Desktop)          │
│   - Table of Contents│    - Table of Contents (Jump Links) │
│   - Rich Text        │    - Ad Unit                         │
│   - In-Article Ads   │    - Author Bio Card                 │
│   - Related Images   │    - Related Articles                │
│   - Code Blocks      │    - Ad Unit                         │
│   - Comparison Tables│    - Newsletter Signup               │
│   - Quote Blocks     │                                       │
│                      │                                       │
├──────────────────────┴──────────────────────────────────────┤
│                  Tags + Share Buttons                        │
├─────────────────────────────────────────────────────────────┤
│                  Author Bio (Full)                           │
├─────────────────────────────────────────────────────────────┤
│                  Related Articles (4 cards)                  │
├─────────────────────────────────────────────────────────────┤
│                  Comments Section                            │
└─────────────────────────────────────────────────────────────┘
```

**A. Breadcrumb Navigation**

```html
Home > Category Name > Article Title
```

- Schema.org BreadcrumbList markup
- Each level clickable except current page
- Truncate long titles with ellipsis
- Hidden on mobile (optional)

**B. Article Header**

**Category Badge:**

- Color-coded by category
- Links to category page
- Positioned above title

**Title (H1):**

- Font: 32px (mobile) to 48px (desktop)
- Max-width: 800px for readability
- Line height: 1.2
- Color: #1a1a1a (high contrast)

**Meta Information Bar:**

```
[Author Avatar] Author Name  •  Published Date  •  Updated Date (if different)  •  X min read  •  Y views
```

- Author name links to author page
- Dates in human-readable format ("2 days ago")
- Reading time calculated from word count
- View count updated in real-time

**Social Share Buttons:**

- **Platforms:** WhatsApp, Facebook, Twitter, LinkedIn, Copy Link
- **Design:** Icon-only buttons with tooltips
- **Position:** Sticky on left side (desktop), bottom bar (mobile)
- **Share count:** Display total shares
- **Implementation:**

```typescript
// components/article/ShareButtons.tsx
interface ShareButtonsProps {
  url: string;
  title: string;
  excerpt: string;
}

const shareLinks = {
  whatsapp: (url: string, title: string) =>
    `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`,
  facebook: (url: string) =>
    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  twitter: (url: string, title: string) =>
    `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  linkedin: (url: string) =>
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
};

export function ShareButtons({ url, title, excerpt }: ShareButtonsProps) {
  const handleShare = async (platform: string) => {
    // Track share event
    await trackEvent("share", { platform, articleUrl: url });

    if (platform === "copy") {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
      return;
    }

    window.open(
      shareLinks[platform](url, title),
      "_blank",
      "width=600,height=400",
    );
  };

  // Sticky positioning on desktop, fixed bottom bar on mobile
}
```

**Featured Image:**

- Responsive: Full width on mobile, max 1200px on desktop
- Aspect ratio: 16:9 or 21:9
- Alt text: Descriptive, includes primary keyword
- Caption (optional): Credits, description
- Lazy loading: No (above the fold)
- Format: WebP with JPEG fallback

**C. Table of Contents (TOC)**

**Desktop (Sidebar):**

- Sticky position, follows scroll
- Auto-generated from H2 and H3 headings
- Smooth scroll to section on click
- Active section highlighted
- Collapse/expand sub-items

**Mobile:**

- Collapsible accordion at top of article
- "Table of Contents" button shows/hides
- Full list with indentation for hierarchy

**Implementation:**

```typescript
// components/article/TableOfContents.tsx
interface TOCProps {
  headings: Heading[];
}

interface Heading {
  id: string;
  text: string;
  level: 2 | 3; // Only H2 and H3
}

export function TableOfContents({ headings }: TOCProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    // Intersection Observer to track which section is in view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' } // Trigger when near top of viewport
    );

    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="toc" aria-label="Table of Contents">
      <h3>On this page</h3>
      <ul>
        {headings.map(({ id, text, level }) => (
          <li
            key={id}
            className={`level-${level} ${activeId === id ? 'active' : ''}`}
          >
            <a onClick={() => scrollToHeading(id)}>{text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

**D. Article Content (Rich Text Rendering)**

**Typography:**

- Font: System font stack (SF Pro, Segoe UI, Roboto)
- Base size: 18px (desktop), 16px (mobile)
- Line height: 1.7
- Max width: 680px for optimal readability
- Paragraph spacing: 1.5em

**Supported Elements:**

1. **Headings (H2-H6):**
   - Auto-generate IDs for anchor links
   - Add link icon on hover
   - Proper hierarchy (no skipping levels)

2. **Paragraphs:**
   - First paragraph: Slightly larger (20px)
   - Drop cap for first letter (optional)

3. **Lists:**
   - Bullet points with custom markers
   - Numbered lists with proper indentation
   - Nested lists supported (up to 3 levels)

4. **Blockquotes:**
   - Left border accent
   - Italic text
   - Background color: Light gray
   - Attribution support

5. **Code Blocks:**
   - Syntax highlighting (Prism.js)
   - Language badge
   - Copy button
   - Line numbers (optional)
   - Max height: 500px with scroll

```typescript
// Example code block rendering
<pre className="language-typescript">
  <div className="code-header">
    <span className="language-badge">TypeScript</span>
    <button onClick={handleCopy} className="copy-button">
      {copied ? 'Copied!' : 'Copy'}
    </button>
  </div>
  <code>{codeContent}</code>
</pre>
```

6. **Images:**
   - Responsive (100% width, auto height)
   - Lazy loading (below the fold)
   - Click to zoom lightbox
   - Caption support
   - Alt text mandatory

7. **Tables:**
   - Responsive (horizontal scroll on mobile)
   - Striped rows
   - Header row with background color
   - Sortable columns (optional)
   - Export to CSV button (optional)

**Example comparison table:**

```html
<table className="comparison-table">
  <thead>
    <tr>
      <th>Model</th>
      <th>Processor</th>
      <th>RAM</th>
      <th>Price</th>
      <th>Rating</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Xiaomi Redmi Note 13 Pro</td>
      <td>Snapdragon 7s Gen 2</td>
      <td>8GB</td>
      <td>₹23,999</td>
      <td>⭐⭐⭐⭐½</td>
    </tr>
    <!-- More rows -->
  </tbody>
</table>
```

8. **Embedded Content:**
   - YouTube videos (responsive iframe)
   - Twitter embeds
   - Instagram embeds
   - CodePen embeds

9. **Call-to-Action Boxes:**
   - Highlight important information
   - Action buttons
   - Different styles: Info, Warning, Success, Error

```html
<div className="cta-box cta-info">
  <h4>💡 Pro Tip</h4>
  <p>
    Consider battery life as a priority factor when choosing a budget phone.
  </p>
</div>
```

**E. In-Article Ad Placement**

**Strategy:**

- First ad: After 2nd paragraph (minimum 200 words before ad)
- Subsequent ads: Every 4-5 paragraphs
- Maximum: 4 in-article ads per article
- Minimum spacing: 250px between ads
- Mobile: Reduce to 3 ads maximum

**Ad Container Styling:**

```css
.in-article-ad {
  margin: 32px 0;
  padding: 16px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  text-align: center;
}

.in-article-ad::before {
  content: "Advertisement";
  display: block;
  font-size: 12px;
  color: #6c757d;
  margin-bottom: 8px;
  text-transform: uppercase;
}
```

**F. Reading Progress Bar**

- Fixed position at top of viewport
- Width: 0-100% based on scroll position
- Color: Brand primary color
- Height: 3px
- Z-index: 1000 (above content)

```typescript
// components/article/ReadingProgress.tsx
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / scrollHeight) * 100;
      setProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', updateProgress);
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div
      className="reading-progress"
      style={{
        width: `${progress}%`,
        position: 'fixed',
        top: 0,
        left: 0,
        height: '3px',
        background: 'var(--color-primary)',
        zIndex: 1000,
        transition: 'width 0.1s ease',
      }}
    />
  );
}
```

**G. Related Articles Section**

**Display:**

- Heading: "Related Articles" or "You May Also Like"
- Layout: 4 cards on desktop, 2 on tablet, 1 on mobile
- Algorithm: Same category + overlapping tags
- Fallback: Latest articles from same category

**Card Content:**

- Thumbnail image
- Title (2-line clamp)
- Excerpt (optional, 1-line clamp)
- Publish date
- Reading time

**Implementation:**

```typescript
// lib/recommendations.ts
export async function getRelatedArticles(
  currentArticleId: string,
  categoryId: string,
  tags: string[],
  limit: number = 4,
) {
  // Score-based algorithm:
  // +3 points: Same category
  // +2 points per matching tag
  // +1 point: Recent publication (within 30 days)

  const relatedArticles = await prisma.article.findMany({
    where: {
      id: { not: currentArticleId },
      status: "PUBLISHED",
      OR: [{ categoryId }, { tags: { some: { tagId: { in: tags } } } }],
    },
    include: {
      author: { select: { name: true, slug: true } },
      category: { select: { name: true, slug: true } },
      tags: { include: { tag: true }, take: 3 },
    },
    take: limit * 2, // Get more, then sort by relevance
  });

  // Score and sort
  const scored = relatedArticles.map((article) => {
    let score = 0;
    if (article.categoryId === categoryId) score += 3;

    const matchingTags = article.tags.filter((t) =>
      tags.includes(t.tagId),
    ).length;
    score += matchingTags * 2;

    const daysSincePublish = differenceInDays(new Date(), article.publishedAt);
    if (daysSincePublish <= 30) score += 1;

    return { article, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ article }) => article);
}
```

**H. Comments Section**

**Features:**

- Threaded comments (up to 2 levels deep)
- Moderation queue (admin approval required)
- Spam detection (Akismet or similar)
- Rich text support (bold, italic, links)
- Image uploads (optional)
- Upvote/downvote
- Report abuse button
- Edit/delete own comments
- Sort by: Newest, Oldest, Most Upvoted

**Comment Form:**

```typescript
// components/article/CommentForm.tsx
interface CommentFormProps {
  articleId: string;
  parentId?: string; // For replies
  onSuccess: () => void;
}

export function CommentForm({ articleId, parentId, onSuccess }: CommentFormProps) {
  const form = useForm<CommentFormData>({
    resolver: zodResolver(commentSchema),
  });

  const submitComment = async (data: CommentFormData) => {
    const response = await fetch('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        articleId,
        parentId,
        ...data,
      }),
    });

    if (response.ok) {
      toast.success('Comment submitted for moderation');
      form.reset();
      onSuccess();
    }
  };

  return (
    <form onSubmit={form.handleSubmit(submitComment)}>
      <input
        {...form.register('authorName')}
        placeholder="Your Name *"
      />
      <input
        type="email"
        {...form.register('authorEmail')}
        placeholder="Your Email * (won't be published)"
      />
      <textarea
        {...form.register('content')}
        placeholder="Write your comment..."
        rows={4}
      />
      <p className="text-sm text-gray-600">
        Your comment will be reviewed before publication.
      </p>
      <button type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Submitting...' : 'Post Comment'}
      </button>
    </form>
  );
}
```

**Comment Display:**

```typescript
// components/article/Comment.tsx
interface CommentProps {
  comment: Comment;
  depth: number; // 0 or 1 (max 2 levels)
  onReply: (commentId: string) => void;
  onUpvote: (commentId: string) => void;
}

export function Comment({ comment, depth, onReply, onUpvote }: CommentProps) {
  return (
    <div className={`comment depth-${depth}`}>
      <div className="comment-header">
        <strong>{comment.authorName}</strong>
        <time>{formatDate(comment.createdAt)}</time>
      </div>
      <div className="comment-content">
        {comment.content}
      </div>
      <div className="comment-actions">
        <button onClick={() => onUpvote(comment.id)}>
          👍 {comment.upvoteCount}
        </button>
        {depth === 0 && (
          <button onClick={() => onReply(comment.id)}>
            Reply
          </button>
        )}
        <button>Report</button>
      </div>
      {comment.replies && (
        <div className="comment-replies">
          {comment.replies.map(reply => (
            <Comment
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              onReply={onReply}
              onUpvote={onUpvote}
            />
          ))}
        </div>
      )}
    </div>
  );
}
```

#### 5.1.3 Category Page

**Purpose:** List all articles in a specific category with filtering and sorting

**URL Structure:** `/category/mobiles`, `/category/processors`

**Page Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│                  Breadcrumb: Home > Mobiles                  │
├─────────────────────────────────────────────────────────────┤
│                   Category Header                            │
│  - Icon + Category Name (H1)                                │
│  - Description                                              │
│  - Article count                                            │
├─────────────────────────────────────────────────────────────┤
│  [Sort: Latest] [Filter: All Types] [Search in category]   │
├──────────────────────┬──────────────────────────────────────┤
│                      │                                       │
│   Article Grid       │    Sidebar                           │
│   (Infinite Scroll)  │    - Subcategories                   │
│                      │    - Popular Tags                    │
│                      │    - Ad Unit                         │
│                      │    - Newsletter                      │
└──────────────────────┴──────────────────────────────────────┘
```

**Features:**

**Sorting Options:**

- Latest (default)
- Most Popular (by views)
- Trending (views in last 7 days)
- Oldest

**Filtering:**

- By subcategory (if hierarchical)
- By tag
- By date range (This Week, This Month, This Year)

**SEO Optimization:**

- Dynamic meta title: "{Category Name} - Latest Articles & Reviews"
- Meta description: Auto-generated from category description
- Canonical URL
- Pagination meta tags (rel="next", rel="prev")

#### 5.1.4 Search Functionality

**Search Page:** `/search?q=best+phones+under+25000`

**Features:**

**Instant Search (Autocomplete):**

- Triggered after 2 characters
- Debounced (300ms)
- Shows top 5 results
- Categories: Articles, Categories, Tags
- Keyboard navigation (arrow keys, Enter)

```typescript
// components/search/InstantSearch.tsx
export function InstantSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResults | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const debouncedSearch = useMemo(
    () => debounce(async (searchQuery: string) => {
      if (searchQuery.length < 2) {
        setResults(null);
        return;
      }

      setIsLoading(true);
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}&limit=5`);
      const data = await response.json();
      setResults(data);
      setIsLoading(false);
    }, 300),
    []
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  return (
    <div className="search-box">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search articles..."
      />
      {isLoading && <Spinner />}
      {results && (
        <SearchDropdown results={results} onSelect={() => setQuery('')} />
      )}
    </div>
  );
}
```

**Search Results Page:**

- Display: Article cards with highlighted keywords
- Pagination: 20 results per page
- Filters: Category, Date range, Sort by relevance/date
- No results: Show suggestions, popular articles
- Search analytics: Track queries for content ideas

**Search Algorithm:**

- Full-text search on title (weight: 3x)
- Full-text search on excerpt (weight: 2x)
- Full-text search on content (weight: 1x)
- Tag matching (boost results)
- Fuzzy matching for typos

```sql
-- PostgreSQL full-text search query
SELECT
  a.*,
  ts_rank(search_vector, query) AS rank
FROM articles a,
     to_tsquery('english', 'phones & under & 25000') query
WHERE search_vector @@ query
  AND status = 'PUBLISHED'
ORDER BY rank DESC
LIMIT 20;
```

#### 5.1.5 Author Page

**URL:** `/authors/john-doe`

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│                     Author Header                            │
│  - Avatar (large, 150x150px)                                │
│  - Name (H1)                                                │
│  - Bio                                                      │
│  - Social links (Twitter, LinkedIn, etc.)                   │
│  - Stats: X articles, Y total views                         │
├─────────────────────────────────────────────────────────────┤
│                  Author's Articles                           │
│  (Grid layout, latest first)                                │
└─────────────────────────────────────────────────────────────┘
```

**SEO:**

- Schema.org Person markup
- Meta title: "{Author Name} - Articles & Reviews"
- Meta description: Author bio (first 160 chars)

### 5.2 Admin Panel Features

#### 5.2.1 Dashboard

**URL:** `/admin/dashboard`

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│                  Top Navigation Bar                          │
│  [Dashboard] [Articles] [Categories] [Comments] [Settings]  │
├─────────────────────────────────────────────────────────────┤
│                    Key Metrics Row                           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │ 12,543   │ │ 487      │ │ 24       │ │ ₹12,450  │       │
│  │ Views    │ │ Articles │ │ Pending  │ │ Revenue  │       │
│  │ Today    │ │ Total    │ │ Comments │ │ This Mo  │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────┐ ┌──────────────────────────────┐  │
│  │  Traffic Chart       │ │  Top Articles This Week      │  │
│  │  (Last 30 days)      │ │  1. Article Title (1.2K)     │  │
│  │  [Line Graph]        │ │  2. Article Title (980)      │  │
│  │                      │ │  3. Article Title (856)      │  │
│  └──────────────────────┘ └──────────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────┐ ┌──────────────────────────────┐  │
│  │  Recent Activity     │ │  Quick Actions               │  │
│  │  - User A published  │ │  [+ New Article]             │  │
│  │  - User B commented  │ │  [View Comments]             │  │
│  │  - Category updated  │ │  [Analytics Report]          │  │
│  └──────────────────────┘ └──────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

**Widgets:**

1. **Statistics Cards:**
   - Today's views (with % change vs yesterday)
   - Total published articles
   - Pending comments
   - Ad revenue this month

2. **Traffic Chart:**
   - Line graph showing daily views for last 30 days
   - Comparison with previous 30 days
   - Hover tooltip with exact numbers

3. **Top Performing Articles:**
   - List of top 10 articles by views (this week)
   - Thumbnail + Title + View count
   - Click to edit or view

4. **Recent Activity Feed:**
   - Last 10 actions (publish, edit, comment, etc.)
   - User who performed action
   - Timestamp
   - Link to relevant item

5. **Quick Actions:**
   - New Article button
   - View pending comments
   - Generate analytics report
   - Manage categories

6. **SEO Health:**
   - Average SEO score across all articles
   - Articles needing optimization (score < 70)
   - Recently indexed articles

7. **System Status:**
   - Database status
   - Cache hit rate
   - CDN status
   - Backup status

#### 5.2.2 Article Management

**URL:** `/admin/articles`

**List View:**

- Sortable table with columns:
  - Thumbnail
  - Title
  - Author
  - Category
  - Status
  - Views
  - SEO Score
  - Published Date
  - Actions (Edit, Delete, Preview)

**Filters:**

- By status (All, Draft, Published, Scheduled, Archived)
- By category
- By author
- By date range

**Bulk Actions:**

- Change status (Publish, Archive)
- Change category
- Delete selected
- Export to CSV

**Search:**

- Real-time search by title
- Supports filters

**Create/Edit Article Page:**

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│  [Save Draft] [Preview] [Publish] [Schedule]                │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────┐ ┌──────────────────────┐│
│  │                                │ │  Sidebar             ││
│  │  Title Input                   │ │  - Status            ││
│  │                                │ │  - Category          ││
│  ├────────────────────────────────┤ │  - Tags              ││
│  │  Rich Text Editor              │ │  - Featured Image    ││
│  │  (TipTap / Lexical)            │ │  - SEO Score         ││
│  │                                │ │  - Schedule Date     ││
│  │                                │ │                      ││
│  │                                │ │  SEO Panel           ││
│  │                                │ │  - Meta Title        ││
│  │                                │ │  - Meta Description  ││
│  │                                │ │  - Keywords          ││
│  │                                │ │  - Slug              ││
│  │                                │ │  - Preview          ││
│  └────────────────────────────────┘ └──────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

**Features:**

**Title Input:**

- Live character count (recommended: 50-70)
- Auto-generate slug
- Duplicate title warning

**Rich Text Editor:**

- Toolbar: Headings, Bold, Italic, Underline, Link, Image, Code, Quote
- Markdown shortcuts support
- Image upload: Drag & drop or click
- Auto-save every 30 seconds
- Version history
- Word count

**Sidebar - Publishing:**

- Status dropdown: Draft, Published, Scheduled, Archived
- Publish button (validates before publishing)
- Schedule for later (date/time picker)
- Visibility: Public, Private, Password Protected

**Sidebar - Taxonomies:**

- Category dropdown (searchable)
- Tags: Multi-select with autocomplete, create new tags
- Add new category link

**Sidebar - Featured Image:**

- Upload button
- Image preview
- Alt text input (required)
- Remove image button
- Image dimensions display
- Recommended: 1200x630px

**Sidebar - SEO Panel:**

- **Meta Title:**
  - Input with character counter (max 60)
  - Auto-fill from article title
  - Preview how it appears in search
- **Meta Description:**
  - Textarea with character counter (max 160)
  - Auto-fill from excerpt
  - Preview snippet
- **Focus Keyword:**
  - Input for primary keyword
  - Keyword density indicator
  - Keyword placement checker (title, H1, first para, slug)
- **Slug:**
  - Auto-generated from title
  - Editable
  - URL preview
  - Validation (lowercase, hyphens only)
- **SEO Score:**
  - Live calculation as you type
  - Score: 0-100
  - Color-coded: Red (<70), Yellow (70-89), Green (90+)
  - List of issues and recommendations

**SEO Analyzer Live Feedback:**

```typescript
// Real-time SEO analysis as user types
interface SEOFeedback {
  title: {
    score: number;
    issues: string[];
    recommendations: string[];
  };
  metaDescription: {
    score: number;
    issues: string[];
  };
  content: {
    wordCount: number;
    readingTime: number;
    headingsCount: { h2: number; h3: number };
    imagesCount: number;
    internalLinksCount: number;
    externalLinksCount: number;
    keywordDensity: number;
    issues: string[];
  };
  overall: {
    score: number;
    passed: number;
    warnings: number;
    errors: number;
  };
}

// Display in sidebar
<div className="seo-score-widget">
  <div className={`score-circle ${getScoreColor(seoFeedback.overall.score)}`}>
    <span className="score">{seoFeedback.overall.score}</span>
    <span className="label">SEO Score</span>
  </div>

  <div className="seo-checklist">
    <h4>SEO Checklist</h4>
    {seoFeedback.overall.errors > 0 && (
      <div className="errors">
        <strong>❌ {seoFeedback.overall.errors} Errors</strong>
        <ul>
          {getAllErrors(seoFeedback).map(error => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      </div>
    )}
    {seoFeedback.overall.warnings > 0 && (
      <div className="warnings">
        <strong>⚠️ {seoFeedback.overall.warnings} Warnings</strong>
        <ul>
          {getAllWarnings(seoFeedback).map(warning => (
            <li key={warning}>{warning}</li>
          ))}
        </ul>
      </div>
    )}
    {seoFeedback.overall.passed > 0 && (
      <div className="passed">
        <strong>✅ {seoFeedback.overall.passed} Passed</strong>
      </div>
    )}
  </div>
</div>
```

**Auto-Save:**

- Saves to draft every 30 seconds
- Visual indicator: "Saving..." → "Saved at HH:MM"
- Uses debounced API call to prevent excessive requests

**Version History:**

- Track all changes with timestamp
- Ability to restore previous version
- Compare versions side-by-side
- Store up to 50 versions per article

**Preview Mode:**

- Opens article in new tab with `?preview=true`
- Shows unpublished content
- Preview link expires after 24 hours

#### 5.2.3 Media Library

**URL:** `/admin/media`

**Features:**

- Grid view of all uploaded images
- Upload multiple files (drag & drop)
- Folders/collections organization
- Search by filename or alt text
- Filters: By upload date, by file type, by size
- Bulk operations: Delete, move to folder
- Image editing: Crop, resize, compress
- Copy URL button
- Insert into article button (when opened from editor)

**Upload Process:**

1. User selects/drops files
2. Client-side validation (max 5MB, allowed formats)
3. Image optimization (resize if > 2000px width, convert to WebP)
4. Upload to S3/R2 with unique filename
5. Save metadata to database
6. Generate thumbnails (150px, 300px, 600px)

**Image Metadata:**

- Filename
- Alt text
- Title
- Caption
- Upload date
- File size
- Dimensions
- Used in articles (list)

#### 5.2.4 Category Management

**URL:** `/admin/categories`

**Features:**

- Hierarchical tree view
- Drag & drop to reorder
- Inline editing
- Add subcategory
- Color picker for category badge
- Icon selector
- SEO fields (meta title, description)

**Category Form:**

```typescript
interface CategoryFormData {
  name: string;
  slug: string;
  description: string;
  parentId?: string;
  metaTitle?: string;
  metaDescription?: string;
  icon?: string;
  color: string;
  displayOrder: number;
  isActive: boolean;
}
```

#### 5.2.5 Comment Moderation

**URL:** `/admin/comments`

**Queue System:**

- Pending tab (requires approval)
- Approved tab
- Spam tab
- Trash tab

**Actions:**

- Approve
- Reject (move to spam)
- Delete permanently
- Reply as admin
- Edit comment
- View article context

**Bulk Actions:**

- Approve selected
- Mark as spam
- Delete selected

**Auto-Moderation Rules:**

- Block comments with blacklisted words
- Hold comments with >2 links for review
- Auto-approve comments from verified users
- Spam detection integration (Akismet)

**Notifications:**

- Email/Slack when new comment submitted
- Daily digest of pending comments

#### 5.2.6 Analytics Dashboard

**URL:** `/admin/analytics`

**Sections:**

1. **Overview (Time Range Selector: Today, 7 days, 30 days, Custom)**
   - Total views
   - Unique visitors
   - Bounce rate
   - Avg. time on page
   - Pages per session

2. **Traffic Sources:**
   - Pie chart: Organic, Direct, Social, Referral
   - Top referrers list

3. **Top Content:**
   - Table: Article Title, Views, Avg. Time, Bounce Rate
   - Sortable columns
   - Export to CSV

4. **Geographic Distribution:**
   - Map showing visitors by country
   - Table: Country, Visitors, Percentage

5. **Device Breakdown:**
   - Pie chart: Mobile, Desktop, Tablet
   - Browser distribution
   - Screen resolutions

6. **Search Keywords:**
   - Top 20 keywords driving traffic
   - Position in search results
   - Click-through rate

7. **Ad Performance:**
   - Total impressions
   - Total clicks
   - CTR
   - Revenue
   - RPM by article

8. **User Behavior:**
   - Entry pages
   - Exit pages
   - Internal search queries
   - Popular tags

**Export Options:**

- PDF report
- CSV data
- Schedule email reports (daily, weekly, monthly)

#### 5.2.7 Settings

**URL:** `/admin/settings`

**Tabs:**

1. **General:**
   - Site name
   - Tagline
   - Logo upload
   - Favicon upload
   - Timezone
   - Language

2. **SEO:**
   - Default meta title template
   - Default meta description template
   - Google Analytics ID
   - Google Search Console verification code
   - Google Ads client ID
   - Schema.org Organization details

3. **Social Media:**
   - Facebook URL
   - Twitter handle
   - Instagram URL
   - LinkedIn URL
   - Social sharing image (default OG image)

4. **Email:**
   - SMTP settings
   - Newsletter provider API key
   - Email templates (welcome, comment notification, etc.)

5. **Comments:**
   - Enable/disable comments globally
   - Require moderation
   - Enable threaded comments
   - Max nesting level
   - Enable upvotes
   - Spam protection settings

6. **Performance:**
   - Enable caching
   - Cache duration settings
   - CDN URL
   - Image optimization settings

7. **Security:**
   - Enable rate limiting
   - Max login attempts
   - Session timeout
   - Two-factor authentication
   - IP whitelist/blacklist

8. **Backup:**
   - Auto-backup schedule
   - Backup storage location
   - Restore from backup

---

## 6. UI/UX DESIGN SPECIFICATIONS

### 6.1 Design System Overview

**Design Philosophy:**

- **Content-First:** Typography and readability are paramount
- **Minimalism:** Clean, uncluttered interfaces
- **Speed:** Optimized for performance, fast perceived loading
- **Accessibility:** WCAG 2.1 AA compliance minimum
- **Mobile-First:** Design for smallest screens first

### 6.2 Color Palette

#### Primary Colors

```css
:root {
  /* Primary Blue - For CTAs, links, interactive elements */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-200: #bfdbfe;
  --color-primary-300: #93c5fd;
  --color-primary-400: #60a5fa;
  --color-primary-500: #3b82f6; /* Main primary color */
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-primary-800: #1e40af;
  --color-primary-900: #1e3a8a;

  /* Accent Orange - For highlights, badges, special elements */
  --color-accent-50: #fff7ed;
  --color-accent-100: #ffedd5;
  --color-accent-200: #fed7aa;
  --color-accent-300: #fdba74;
  --color-accent-400: #fb923c;
  --color-accent-500: #f97316; /* Main accent color */
  --color-accent-600: #ea580c;
  --color-accent-700: #c2410c;
  --color-accent-800: #9a3412;
  --color-accent-900: #7c2d12;
}
```

#### Neutral Colors

```css
:root {
  /* Grays - For text, borders, backgrounds */
  --color-gray-50: #f9fafb;
  --color-gray-100: #f3f4f6;
  --color-gray-200: #e5e7eb;
  --color-gray-300: #d1d5db;
  --color-gray-400: #9ca3af;
  --color-gray-500: #6b7280;
  --color-gray-600: #4b5563;
  --color-gray-700: #374151;
  --color-gray-800: #1f2937;
  --color-gray-900: #111827;

  /* Text colors */
  --color-text-primary: #0f172a;
  --color-text-secondary: #475569;
  --color-text-tertiary: #64748b;
  --color-text-disabled: #94a3b8;

  /* Background colors */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f8fafc;
  --color-bg-tertiary: #f1f5f9;
}
```

#### Semantic Colors

```css
:root {
  /* Success - For success messages, positive actions */
  --color-success-50: #f0fdf4;
  --color-success-500: #22c55e;
  --color-success-700: #15803d;

  /* Warning - For warnings, caution messages */
  --color-warning-50: #fffbeb;
  --color-warning-500: #f59e0b;
  --color-warning-700: #b45309;

  /* Error - For errors, destructive actions */
  --color-error-50: #fef2f2;
  --color-error-500: #ef4444;
  --color-error-700: #b91c1c;

  /* Info - For informational messages */
  --color-info-50: #eff6ff;
  --color-info-500: #3b82f6;
  --color-info-700: #1d4ed8;
}
```

#### Category Colors

```css
:root {
  /* Assign distinct colors to main categories */
  --color-category-mobiles: #8b5cf6; /* Purple */
  --color-category-processors: #ec4899; /* Pink */
  --color-category-laptops: #06b6d4; /* Cyan */
  --color-category-reviews: #10b981; /* Green */
  --color-category-comparisons: #f59e0b; /* Amber */
  --color-category-guides: #6366f1; /* Indigo */
}
```

**Color Usage Guidelines:**

| Element            | Color                                              | Example                  |
| ------------------ | -------------------------------------------------- | ------------------------ |
| Primary CTA Button | `--color-primary-600`                              | "Read More", "Subscribe" |
| Secondary Button   | `--color-gray-200` border, `--color-gray-700` text | "Cancel", "Load More"    |
| Links              | `--color-primary-600`                              | All hyperlinks           |
| Headings           | `--color-gray-900`                                 | H1-H6                    |
| Body Text          | `--color-text-primary`                             | Paragraphs               |
| Secondary Text     | `--color-text-secondary`                           | Metadata, captions       |
| Category Badges    | Category-specific color                            | "Mobiles", "Laptops"     |
| Success Message    | `--color-success-500`                              | "Article published!"     |
| Error Message      | `--color-error-500`                                | "Failed to save"         |
| Borders            | `--color-gray-200`                                 | Dividers, cards          |
| Backgrounds        | `--color-bg-secondary`                             | Sections, sidebars       |

### 6.3 Typography

#### Font Families

```css
:root {
  /* Primary font for body text and UI */
  --font-sans:
    "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
    "Helvetica Neue", Arial, sans-serif;

  /* Font for headings (optional: use same as body for consistency) */
  --font-headings:
    "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
    "Helvetica Neue", Arial, sans-serif;

  /* Monospace font for code */
  --font-mono: "Fira Code", "Monaco", "Courier New", monospace;
}
```

**Font Loading Strategy:**

- Use `next/font` for automatic optimization
- Self-host fonts (don't rely on Google Fonts CDN for performance)
- Subset fonts to only include required characters
- Use `font-display: swap` to prevent invisible text

```typescript
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

#### Type Scale

```css
:root {
  /* Font sizes (responsive) */
  --text-xs: 0.75rem; /* 12px */
  --text-sm: 0.875rem; /* 14px */
  --text-base: 1rem; /* 16px */
  --text-lg: 1.125rem; /* 18px */
  --text-xl: 1.25rem; /* 20px */
  --text-2xl: 1.5rem; /* 24px */
  --text-3xl: 1.875rem; /* 30px */
  --text-4xl: 2.25rem; /* 36px */
  --text-5xl: 3rem; /* 48px */
  --text-6xl: 3.75rem; /* 60px */

  /* Line heights */
  --leading-none: 1;
  --leading-tight: 1.25;
  --leading-snug: 1.375;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
  --leading-loose: 2;

  /* Font weights */
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
  --font-extrabold: 800;
}
```

#### Typography Styles

**Headings:**

```css
h1 {
  font-size: clamp(2rem, 5vw, 3rem); /* Responsive 32px-48px */
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  color: var(--color-gray-900);
  letter-spacing: -0.025em;
  margin-bottom: 1rem;
}

h2 {
  font-size: clamp(1.5rem, 4vw, 2.25rem); /* 24px-36px */
  font-weight: var(--font-semibold);
  line-height: var(--leading-tight);
  color: var(--color-gray-900);
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

h3 {
  font-size: clamp(1.25rem, 3vw, 1.875rem); /* 20px-30px */
  font-weight: var(--font-semibold);
  line-height: var(--leading-snug);
  color: var(--color-gray-800);
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}

h4 {
  font-size: var(--text-xl); /* 20px */
  font-weight: var(--font-medium);
  line-height: var(--leading-snug);
  color: var(--color-gray-800);
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

h5,
h6 {
  font-size: var(--text-lg); /* 18px */
  font-weight: var(--font-medium);
  line-height: var(--leading-normal);
  color: var(--color-gray-700);
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}
```

**Body Text:**

```css
body {
  font-family: var(--font-sans);
  font-size: var(--text-base); /* 16px */
  line-height: var(--leading-relaxed); /* 1.625 */
  color: var(--color-text-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

p {
  margin-bottom: 1.25rem;
}

/* First paragraph in article - slightly larger */
article > p:first-of-type {
  font-size: var(--text-lg);
  line-height: var(--leading-relaxed);
}

/* Small text for metadata */
.text-small {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-secondary);
}

/* Caption text */
.text-caption {
  font-size: var(--text-xs);
  line-height: var(--leading-normal);
  color: var(--color-text-tertiary);
}
```

**Links:**

```css
a {
  color: var(--color-primary-600);
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: color 0.2s ease;
}

a:hover {
  color: var(--color-primary-700);
}

a:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
  border-radius: 2px;
}

/* Link in body content */
article a {
  font-weight: var(--font-medium);
}

/* Navigation links (no underline) */
nav a {
  text-decoration: none;
}
```

**Lists:**

```css
ul,
ol {
  margin-bottom: 1.25rem;
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}

/* Custom bullet for unordered lists */
ul li::marker {
  color: var(--color-primary-500);
}

/* Nested lists */
ul ul,
ol ol,
ul ol,
ol ul {
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
}
```

### 6.4 Spacing System

**Consistent spacing creates visual rhythm and hierarchy.**

```css
:root {
  /* Spacing scale (based on 4px base unit) */
  --space-0: 0;
  --space-px: 1px;
  --space-0-5: 0.125rem; /* 2px */
  --space-1: 0.25rem; /* 4px */
  --space-1-5: 0.375rem; /* 6px */
  --space-2: 0.5rem; /* 8px */
  --space-2-5: 0.625rem; /* 10px */
  --space-3: 0.75rem; /* 12px */
  --space-3-5: 0.875rem; /* 14px */
  --space-4: 1rem; /* 16px */
  --space-5: 1.25rem; /* 20px */
  --space-6: 1.5rem; /* 24px */
  --space-7: 1.75rem; /* 28px */
  --space-8: 2rem; /* 32px */
  --space-9: 2.25rem; /* 36px */
  --space-10: 2.5rem; /* 40px */
  --space-12: 3rem; /* 48px */
  --space-14: 3.5rem; /* 56px */
  --space-16: 4rem; /* 64px */
  --space-20: 5rem; /* 80px */
  --space-24: 6rem; /* 96px */
  --space-32: 8rem; /* 128px */

  /* Container widths */
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
  --container-2xl: 1536px;

  /* Content max-width for optimal readability */
  --content-width: 680px;
}
```

**Spacing Usage:**

| Element            | Spacing                      | Usage                |
| ------------------ | ---------------------------- | -------------------- |
| Between sections   | `--space-16` to `--space-24` | Major page divisions |
| Between components | `--space-8` to `--space-12`  | Cards, widgets       |
| Between elements   | `--space-4` to `--space-6`   | Related items        |
| Component padding  | `--space-4` to `--space-6`   | Card padding         |
| Button padding     | `--space-3` `--space-6`      | Vertical, Horizontal |
| Input padding      | `--space-2-5` `--space-3-5`  | Form fields          |

### 6.5 Component Styles

#### 6.5.1 Buttons

```css
/* Base button styles */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);

  font-family: var(--font-sans);
  font-weight: var(--font-medium);
  font-size: var(--text-base);
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;

  border-radius: 0.5rem;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;

  /* Prevent layout shift */
  min-width: fit-content;

  /* Remove default button styles */
  background: none;
  appearance: none;
}

.btn:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Primary button */
.btn-primary {
  padding: var(--space-3) var(--space-6);
  background: var(--color-primary-600);
  color: white;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

.btn-primary:hover:not(:disabled) {
  background: var(--color-primary-700);
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  transform: translateY(-1px);
}

.btn-primary:active:not(:disabled) {
  background: var(--color-primary-800);
  transform: translateY(0);
}

/* Secondary button */
.btn-secondary {
  padding: var(--space-3) var(--space-6);
  background: white;
  color: var(--color-gray-700);
  border-color: var(--color-gray-300);
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--color-gray-50);
  border-color: var(--color-gray-400);
}

/* Ghost button */
.btn-ghost {
  padding: var(--space-3) var(--space-6);
  color: var(--color-gray-700);
}

.btn-ghost:hover:not(:disabled) {
  background: var(--color-gray-100);
}

/* Button sizes */
.btn-sm {
  padding: var(--space-2) var(--space-4);
  font-size: var(--text-sm);
}

.btn-lg {
  padding: var(--space-4) var(--space-8);
  font-size: var(--text-lg);
}

/* Icon button */
.btn-icon {
  padding: var(--space-2);
  aspect-ratio: 1;
}
```

#### 6.5.2 Cards

```css
.card {
  background: white;
  border: 1px solid var(--color-gray-200);
  border-radius: 0.75rem;
  overflow: hidden;
  transition: all 0.2s ease;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
}

.card:hover {
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  transform: translateY(-2px);
}

.card-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  background: var(--color-gray-100);
}

.card-body {
  padding: var(--space-4);
}

.card-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--color-gray-900);
  margin-bottom: var(--space-2);

  /* Clamp to 2 lines */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-excerpt {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-3);

  /* Clamp to 3 lines */
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}
```

#### 6.5.3 Form Inputs

```css
/* Base input styles */
.input {
  width: 100%;
  padding: var(--space-2-5) var(--space-3-5);

  font-family: var(--font-sans);
  font-size: var(--text-base);
  line-height: 1.5;
  color: var(--color-gray-900);

  background: white;
  border: 1px solid var(--color-gray-300);
  border-radius: 0.5rem;

  transition: all 0.2s ease;
}

.input:hover {
  border-color: var(--color-gray-400);
}

.input:focus {
  outline: none;
  border-color: var(--color-primary-500);
  ring: 2px;
  ring-color: var(--color-primary-100);
}

.input:disabled {
  background: var(--color-gray-50);
  color: var(--color-gray-500);
  cursor: not-allowed;
}

.input::placeholder {
  color: var(--color-gray-400);
}

/* Input with error */
.input-error {
  border-color: var(--color-error-500);
}

.input-error:focus {
  ring-color: var(--color-error-100);
}

/* Textarea */
textarea.input {
  min-height: 100px;
  resize: vertical;
}

/* Select dropdown */
select.input {
  appearance: none;
  background-image: url("data:image/svg+xml,..."); /* Dropdown arrow */
  background-position: right 0.75rem center;
  background-repeat: no-repeat;
  background-size: 1.25rem;
  padding-right: 2.5rem;
}

/* Label */
.label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-gray-700);
  margin-bottom: var(--space-1-5);
}

.label-required::after {
  content: " *";
  color: var(--color-error-500);
}

/* Helper text */
.input-helper {
  display: block;
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  margin-top: var(--space-1);
}

/* Error message */
.input-error-message {
  display: flex;
  align-items: center;
  gap: var(--space-1-5);

  font-size: var(--text-xs);
  color: var(--color-error-700);
  margin-top: var(--space-1);
}
```

#### 6.5.4 Badges

```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);

  padding: var(--space-1) var(--space-2);

  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  line-height: 1;

  border-radius: 9999px; /* Fully rounded */
  white-space: nowrap;
}

.badge-primary {
  background: var(--color-primary-100);
  color: var(--color-primary-700);
}

.badge-success {
  background: var(--color-success-100);
  color: var(--color-success-700);
}

.badge-warning {
  background: var(--color-warning-100);
  color: var(--color-warning-700);
}

.badge-error {
  background: var(--color-error-100);
  color: var(--color-error-700);
}

/* Category badge (uses category-specific colors) */
.badge-category {
  background: rgba(var(--category-color-rgb), 0.1);
  color: var(--category-color);
}
```

### 6.6 Responsive Breakpoints

```css
/* Mobile first approach */
:root {
  --breakpoint-sm: 640px; /* Small devices */
  --breakpoint-md: 768px; /* Tablets */
  --breakpoint-lg: 1024px; /* Laptops */
  --breakpoint-xl: 1280px; /* Desktops */
  --breakpoint-2xl: 1536px; /* Large desktops */
}
```

**Media Query Usage:**

```css
/* Default styles for mobile (min 320px) */
.article-grid {
  grid-template-columns: 1fr; /* Single column */
}

/* Tablet and up */
@media (min-width: 768px) {
  .article-grid {
    grid-template-columns: repeat(2, 1fr); /* 2 columns */
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .article-grid {
    grid-template-columns: repeat(3, 1fr); /* 3 columns */
  }
}
```

### 6.7 Animation & Transitions

**Principles:**

- Use animations sparingly and purposefully
- Keep durations short (100-300ms)
- Use easing functions for natural motion
- Respect `prefers-reduced-motion`

```css
:root {
  /* Transition durations */
  --duration-fast: 100ms;
  --duration-base: 200ms;
  --duration-slow: 300ms;

  /* Easing functions */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Standard transition for interactive elements */
.transition {
  transition-property:
    color, background-color, border-color, text-decoration-color, fill, stroke,
    opacity, box-shadow, transform;
  transition-duration: var(--duration-base);
  transition-timing-function: var(--ease-in-out);
}

/* Respect user preferences */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Common animations */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* Loading skeleton */
.skeleton {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  background: var(--color-gray-200);
  border-radius: 0.25rem;
}
```

### 6.8 Accessibility Requirements

**WCAG 2.1 AA Compliance Checklist:**

1. **Color Contrast:**
   - Text: Minimum 4.5:1 ratio
   - Large text (18pt+): Minimum 3:1 ratio
   - UI components: Minimum 3:1 ratio

2. **Keyboard Navigation:**
   - All interactive elements focusable
   - Visible focus indicators
   - Logical tab order
   - Skip to main content link

3. **Screen Reader Support:**
   - Semantic HTML elements
   - ARIA labels where necessary
   - Alt text for all images
   - Accessible forms with labels

4. **Responsive Text:**
   - Text resizable up to 200%
   - No horizontal scrolling at 320px width
   - Line height minimum 1.5

5. **Touch Targets:**
   - Minimum 44x44px for mobile
   - Adequate spacing between targets

```css
/* Focus indicator (must be visible) */
*:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

/* Skip to main content link */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  z-index: 100;

  padding: var(--space-3) var(--space-6);
  background: var(--color-primary-600);
  color: white;
  text-decoration: none;
}

.skip-link:focus {
  top: 0;
}

/* Screen reader only text */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

### 6.9 Dark Mode (Optional Future Enhancement)

```css
/* Dark mode colors */
@media (prefers-color-scheme: dark) {
  :root {
    --color-text-primary: #f1f5f9;
    --color-text-secondary: #cbd5e1;
    --color-text-tertiary: #94a3b8;

    --color-bg-primary: #0f172a;
    --color-bg-secondary: #1e293b;
    --color-bg-tertiary: #334155;

    --color-gray-50: #1e293b;
    --color-gray-100: #334155;
    /* ... reverse the gray scale */
  }
}
```

## 7. FRONTEND DEVELOPMENT

### 7.1 Project Structure

```
tech-blog/
├── app/                          # Next.js 14 App Router
│   ├── (public)/                 # Public-facing pages
│   │   ├── layout.tsx
│   │   ├── page.tsx             # Homepage
│   │   ├── [categorySlug]/
│   │   │   ├── [articleSlug]/
│   │   │   │   ├── page.tsx     # Article page
│   │   │   │   └── not-found.tsx
│   │   │   └── page.tsx         # Category listing
│   │   ├── authors/
│   │   │   └── [slug]/page.tsx
│   │   ├── search/page.tsx
│   │   └── about/page.tsx
│   ├── admin/                    # Admin panel
│   │   ├── layout.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── articles/
│   │   │   ├── page.tsx         # List articles
│   │   │   ├── new/page.tsx     # Create article
│   │   │   └── [id]/edit/page.tsx
│   │   ├── categories/page.tsx
│   │   ├── tags/page.tsx
│   │   ├── comments/page.tsx
│   │   └── analytics/page.tsx
│   ├── api/                      # API routes
│   │   ├── articles/
│   │   ├── auth/
│   │   ├── upload/
│   │   └── webhooks/
│   ├── sitemap.ts
│   ├── robots.ts
│   └── manifest.ts
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── article/
│   │   ├── ArticleCard.tsx
│   │   ├── ArticleContent.tsx
│   │   ├── ArticleHeader.tsx
│   │   ├── RelatedArticles.tsx
│   │   └── TableOfContents.tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   └── Navigation.tsx
│   ├── ads/
│   │   ├── AdUnit.tsx
│   │   ├── InArticleAd.tsx
│   │   └── StickyAd.tsx
│   ├── seo/
│   │   ├── StructuredData.tsx
│   │   └── MetaTags.tsx
│   └── forms/
│       ├── CommentForm.tsx
│       └── NewsletterForm.tsx
├── lib/
│   ├── prisma.ts                 # Prisma client
│   ├── redis.ts                  # Redis client
│   ├── s3.ts                     # S3/R2 client
│   ├── auth.ts                   # NextAuth config
│   ├── seo/
│   │   ├── metadata.ts
│   │   ├── structured-data.ts
│   │   └── sitemap.ts
│   └── utils/
│       ├── slug.ts
│       ├── date.ts
│       └── reading-time.ts
├── hooks/
│   ├── useArticle.ts
│   ├── useComments.ts
│   └── useAnalytics.ts
├── store/
│   ├── auth.ts                   # Zustand store for auth
│   ├── ui.ts                     # UI state
│   └── editor.ts                 # Rich text editor state
├── types/
│   ├── article.ts
│   ├── category.ts
│   └── api.ts
├── public/
│   ├── images/
│   ├── fonts/
│   └── favicon.ico
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### 7.2 Component Design Patterns

#### 7.2.1 Article Card Component

```typescript
// components/article/ArticleCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '@/lib/utils/date';
import { Article } from '@/types/article';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'featured' | 'compact';
  showExcerpt?: boolean;
  showAuthor?: boolean;
  showCategory?: boolean;
  priority?: boolean; // For image loading priority
}

export function ArticleCard({
  article,
  variant = 'default',
  showExcerpt = true,
  showAuthor = true,
  showCategory = true,
  priority = false,
}: ArticleCardProps) {
  const articleUrl = `/${article.category.slug}/${article.slug}`;

  return (
    <article
      className="group relative overflow-hidden rounded-lg border bg-white shadow-sm transition-shadow hover:shadow-md"
      itemScope
      itemType="https://schema.org/Article"
    >
      {/* Featured Image */}
      <Link href={articleUrl} className="block overflow-hidden">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={article.featuredImage}
            alt={article.featuredImageAlt || article.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            priority={priority}
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Category Badge */}
        {showCategory && (
          <Link
            href={`/category/${article.category.slug}`}
            className="mb-2 inline-block rounded bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 hover:bg-blue-200"
          >
            {article.category.name}
          </Link>
        )}

        {/* Title */}
        <Link href={articleUrl}>
          <h3
            className="mb-2 line-clamp-2 text-lg font-semibold text-gray-900 hover:text-blue-600"
            itemProp="headline"
          >
            {article.title}
          </h3>
        </Link>

        {/* Excerpt */}
        {showExcerpt && (
          <p
            className="mb-3 line-clamp-2 text-sm text-gray-600"
            itemProp="description"
          >
            {article.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          {showAuthor && (
            <Link
              href={`/authors/${article.author.slug}`}
              className="flex items-center gap-1 hover:text-gray-700"
              itemProp="author"
              itemScope
              itemType="https://schema.org/Person"
            >
              {article.author.avatarUrl && (
                <Image
                  src={article.author.avatarUrl}
                  alt={article.author.name}
                  width={20}
                  height={20}
                  className="rounded-full"
                />
              )}
              <span itemProp="name">{article.author.name}</span>
            </Link>
          )}

          <time
            dateTime={article.publishedAt.toISOString()}
            itemProp="datePublished"
          >
            {formatDate(article.publishedAt)}
          </time>

          <span>{article.readingTime} min read</span>
        </div>
      </div>
    </article>
  );
}
```

#### 7.2.2 Article Content Component

```typescript
// components/article/ArticleContent.tsx
'use client';

import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Image from 'next/image';

interface ArticleContentProps {
  content: string;
  onViewTracked?: () => void;
}

export function ArticleContent({ content, onViewTracked }: ArticleContentProps) {
  const [viewTracked, setViewTracked] = useState(false);

  useEffect(() => {
    // Track view after 10 seconds of engagement
    const timer = setTimeout(() => {
      if (!viewTracked && onViewTracked) {
        onViewTracked();
        setViewTracked(true);
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [viewTracked, onViewTracked]);

  return (
    <div className="prose prose-lg prose-blue max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        components={{
          // Custom heading renderer for anchor links
          h2: ({ node, ...props }) => (
            <h2 id={slugify(String(props.children))} {...props} />
          ),
          h3: ({ node, ...props }) => (
            <h3 id={slugify(String(props.children))} {...props} />
          ),

          // Custom code block renderer
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
              <SyntaxHighlighter
                style={vscDarkPlus}
                language={match[1]}
                PreTag="div"
                {...props}
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },

          // Custom image renderer with Next.js Image
          img: ({ node, src, alt, ...props }) => (
            <div className="relative my-8">
              <Image
                src={src || ''}
                alt={alt || ''}
                width={800}
                height={600}
                className="rounded-lg"
                {...props}
              />
              {alt && (
                <p className="mt-2 text-center text-sm text-gray-600">{alt}</p>
              )}
            </div>
          ),

          // Custom link renderer (open external links in new tab)
          a: ({ node, href, children, ...props }) => {
            const isExternal = href?.startsWith('http');
            return (
              <a
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                {...props}
              >
                {children}
              </a>
            );
          },

          // Custom table renderer
          table: ({ node, ...props }) => (
            <div className="overflow-x-auto">
              <table {...props} />
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
}
```

### 7.3 Performance Optimization

#### 7.3.1 Image Optimization

```typescript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    domains: ["your-cdn-domain.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.cloudflare.com",
      },
    ],
    minimumCacheTTL: 31536000, // 1 year
  },
};

module.exports = nextConfig;
```

#### 7.3.2 Code Splitting & Lazy Loading

```typescript
// app/[categorySlug]/[articleSlug]/page.tsx
import dynamic from 'next/dynamic';

// Lazy load heavy components
const CommentSection = dynamic(() => import('@/components/article/CommentSection'), {
  loading: () => <CommentsSkeleton />,
  ssr: false, // Only load on client
});

const RelatedArticles = dynamic(() => import('@/components/article/RelatedArticles'));

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params.articleSlug);

  return (
    <>
      <ArticleHeader article={article} />
      <ArticleContent content={article.content} />

      {/* Load related articles after main content */}
      <RelatedArticles categoryId={article.categoryId} currentArticleId={article.id} />

      {/* Comments load only on client, after everything else */}
      <CommentSection articleId={article.id} />
    </>
  );
}
```

#### 7.3.3 Caching Strategy

```typescript
// lib/cache/redis.ts
import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL!,
  token: process.env.UPSTASH_REDIS_TOKEN!,
});

// Cache durations
export const CACHE_DURATION = {
  ARTICLE: 60 * 5, // 5 minutes
  CATEGORY: 60 * 15, // 15 minutes
  HOMEPAGE: 60 * 2, // 2 minutes
  SEARCH: 60 * 10, // 10 minutes
  ANALYTICS: 60 * 60, // 1 hour
} as const;

// Generic cache wrapper
export async function withCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  duration: number,
): Promise<T> {
  // Try to get from cache
  const cached = await redis.get<T>(key);
  if (cached) return cached;

  // If not in cache, fetch and store
  const data = await fetcher();
  await redis.set(key, data, { ex: duration });

  return data;
}

// Usage example
export async function getArticle(slug: string) {
  return withCache(
    `article:${slug}`,
    async () => {
      const article = await prisma.article.findUnique({
        where: { slug },
        include: {
          author: true,
          category: true,
          tags: { include: { tag: true } },
        },
      });
      if (!article) throw new Error("Article not found");
      return article;
    },
    CACHE_DURATION.ARTICLE,
  );
}

// Cache invalidation
export async function invalidateArticleCache(slug: string) {
  await redis.del(`article:${slug}`);
  await redis.del("homepage"); // Also invalidate homepage
}
```

---

## 8. BACKEND DEVELOPMENT

### 8.1 API Routes Design

#### 8.1.1 Article API Endpoints

```typescript
// app/api/articles/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/articles - List articles with pagination and filtering
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const categoryId = searchParams.get("categoryId");
  const status = searchParams.get("status");
  const search = searchParams.get("search");

  const where: any = {};

  if (categoryId) where.categoryId = categoryId;
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { excerpt: { contains: search, mode: "insensitive" } },
    ];
  }

  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where,
      include: {
        author: {
          select: { id: true, name: true, slug: true, avatarUrl: true },
        },
        category: { select: { id: true, name: true, slug: true } },
        tags: { include: { tag: true } },
      },
      orderBy: { publishedAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.article.count({ where }),
  ]);

  return NextResponse.json({
    data: articles,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}

// POST /api/articles - Create new article
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session || !["admin", "editor", "author"].includes(session.user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  // Validate required fields
  const { title, excerpt, content, categoryId, featuredImage } = body;
  if (!title || !excerpt || !content || !categoryId || !featuredImage) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  // Generate slug from title
  const slug = await generateUniqueSlug(title);

  // Calculate SEO score
  const seoScore = calculateSEOScore({
    title,
    metaTitle: body.metaTitle,
    metaDescription: body.metaDescription,
    content,
    metaKeywords: body.metaKeywords || [],
  });

  const article = await prisma.article.create({
    data: {
      slug,
      title,
      excerpt,
      content,
      featuredImage,
      featuredImageAlt: body.featuredImageAlt,
      metaTitle: body.metaTitle || title.substring(0, 60),
      metaDescription: body.metaDescription || excerpt.substring(0, 160),
      metaKeywords: body.metaKeywords || [],
      categoryId,
      authorId: session.user.id,
      status: body.status || "DRAFT",
      seoScore,
    },
    include: {
      author: true,
      category: true,
    },
  });

  // Index in search engine (async)
  indexArticleInSearch(article.id).catch(console.error);

  return NextResponse.json(article, { status: 201 });
}
```

#### 8.1.2 Analytics API

```typescript
// app/api/analytics/track/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { redis } from "@/lib/redis";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { articleId, event, metadata } = body;

  if (!articleId || !event) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const ip =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const userAgent = request.headers.get("user-agent") || "unknown";

  // Use Redis for real-time tracking
  const today = new Date().toISOString().split("T")[0];
  const key = `analytics:${articleId}:${today}`;

  switch (event) {
    case "view":
      // Track page view
      await redis.hincrby(key, "pageViews", 1);

      // Track unique visitors using HyperLogLog
      await redis.pfadd(`analytics:${articleId}:${today}:visitors`, ip);

      // Increment article view count (batched update via background job)
      await redis.lpush(
        "analytics:views:queue",
        JSON.stringify({
          articleId,
          timestamp: Date.now(),
        }),
      );
      break;

    case "scroll":
      const scrollDepth = metadata?.scrollDepth || 0;
      await redis.lpush(`analytics:${articleId}:${today}:scrolls`, scrollDepth);
      break;

    case "time_on_page":
      const timeSpent = metadata?.timeSpent || 0;
      await redis.lpush(`analytics:${articleId}:${today}:times`, timeSpent);
      break;
  }

  // Set expiry for analytics data (30 days)
  await redis.expire(key, 60 * 60 * 24 * 30);

  return NextResponse.json({ success: true });
}

// Background job to aggregate analytics (run via cron)
export async function aggregateAnalytics() {
  const today = new Date();
  today.setDate(today.getDate() - 1); // Yesterday's data
  const dateStr = today.toISOString().split("T")[0];

  // Get all articles that had activity yesterday
  const keys = await redis.keys(`analytics:*:${dateStr}`);

  for (const key of keys) {
    const articleId = key.split(":")[1];

    const data = await redis.hgetall(key);
    const uniqueVisitors = await redis.pfcount(
      `analytics:${articleId}:${dateStr}:visitors`,
    );

    // Calculate averages
    const scrollDepths = await redis.lrange(
      `analytics:${articleId}:${dateStr}:scrolls`,
      0,
      -1,
    );
    const avgScrollDepth =
      scrollDepths.length > 0
        ? Math.round(
            scrollDepths.reduce((a, b) => a + parseInt(b), 0) /
              scrollDepths.length,
          )
        : 0;

    const times = await redis.lrange(
      `analytics:${articleId}:${dateStr}:times`,
      0,
      -1,
    );
    const avgTimeOnPage =
      times.length > 0
        ? Math.round(times.reduce((a, b) => a + parseInt(b), 0) / times.length)
        : 0;

    // Store in database
    await prisma.analyticsDaily.upsert({
      where: {
        articleId_date: {
          articleId,
          date: today,
        },
      },
      update: {
        pageViews: parseInt(data.pageViews || "0"),
        uniqueVisitors,
        avgTimeOnPage,
        scrollDepthAvg: avgScrollDepth,
      },
      create: {
        articleId,
        date: today,
        pageViews: parseInt(data.pageViews || "0"),
        uniqueVisitors,
        avgTimeOnPage,
        scrollDepthAvg: avgScrollDepth,
      },
    });

    // Clean up Redis data
    await redis.del(key);
    await redis.del(`analytics:${articleId}:${dateStr}:visitors`);
    await redis.del(`analytics:${articleId}:${dateStr}:scrolls`);
    await redis.del(`analytics:${articleId}:${dateStr}:times`);
  }
}
```

### 8.2 Background Jobs

```typescript
// lib/jobs/scheduler.ts
import cron from "node-cron";
import { aggregateAnalytics } from "@/app/api/analytics/track/route";
import { updateSEORankings } from "@/lib/seo/rankings";
import { sendNewsletters } from "@/lib/email/newsletter";
import { cleanupOldData } from "@/lib/maintenance";

export function initializeScheduler() {
  // Aggregate analytics daily at 1 AM
  cron.schedule("0 1 * * *", async () => {
    console.log("Running analytics aggregation...");
    await aggregateAnalytics();
  });

  // Update SEO rankings weekly on Mondays at 2 AM
  cron.schedule("0 2 * * 1", async () => {
    console.log("Updating SEO rankings...");
    await updateSEORankings();
  });

  // Send weekly newsletter on Fridays at 10 AM
  cron.schedule("0 10 * * 5", async () => {
    console.log("Sending weekly newsletters...");
    await sendNewsletters("weekly");
  });

  // Cleanup old data monthly on 1st at 3 AM
  cron.schedule("0 3 1 * *", async () => {
    console.log("Cleaning up old data...");
    await cleanupOldData();
  });
}
```

---

## 9. CONTENT MANAGEMENT SYSTEM

### 9.1 Rich Text Editor Implementation

```typescript
// components/editor/RichTextEditor.tsx
'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import { lowlight } from 'lowlight';

// Toolbar component
import { EditorToolbar } from './EditorToolbar';

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  onImageUpload?: (file: File) => Promise<string>;
}

export function RichTextEditor({ content, onChange, onImageUpload }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false, // We'll use CodeBlockLowlight instead
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'rounded-lg max-w-full h-auto',
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 hover:underline',
        },
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableCell,
      TableHeader,
      CodeBlockLowlight.configure({
        lowlight,
        defaultLanguage: 'javascript',
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[400px] p-4',
      },
    },
  });

  const handleImageUpload = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file || !onImageUpload) return;

      const url = await onImageUpload(file);
      editor?.chain().focus().setImage({ src: url }).run();
    };
    input.click();
  };

  if (!editor) return null;

  return (
    <div className="border rounded-lg">
      <EditorToolbar editor={editor} onImageUpload={handleImageUpload} />
      <EditorContent editor={editor} />
    </div>
  );
}
```

### 9.2 SEO Recommendations Engine

```typescript
// lib/seo/analyzer.ts

export interface SEOAnalysis {
  score: number; // 0-100
  issues: SEOIssue[];
  recommendations: string[];
}

export interface SEOIssue {
  type: "error" | "warning" | "info";
  message: string;
  field: string;
}

export function analyzeSEO(article: {
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  content: string;
  slug?: string;
}): SEOAnalysis {
  const issues: SEOIssue[] = [];
  const recommendations: string[] = [];
  let score = 100;

  // Title analysis
  if (!article.title || article.title.length < 10) {
    issues.push({
      type: "error",
      message: "Title is too short (minimum 10 characters)",
      field: "title",
    });
    score -= 15;
  } else if (article.title.length > 70) {
    issues.push({
      type: "warning",
      message: "Title is too long (maximum 70 characters)",
      field: "title",
    });
    score -= 5;
  }

  // Meta title
  const metaTitle = article.metaTitle || article.title;
  if (metaTitle.length > 60) {
    issues.push({
      type: "warning",
      message: "Meta title exceeds 60 characters",
      field: "metaTitle",
    });
    score -= 5;
  }

  // Meta description
  if (!article.metaDescription) {
    issues.push({
      type: "error",
      message: "Meta description is missing",
      field: "metaDescription",
    });
    score -= 10;
  } else if (article.metaDescription.length < 120) {
    issues.push({
      type: "warning",
      message: "Meta description is too short (recommended 150-160 characters)",
      field: "metaDescription",
    });
    score -= 5;
  } else if (article.metaDescription.length > 160) {
    issues.push({
      type: "warning",
      message: "Meta description is too long (maximum 160 characters)",
      field: "metaDescription",
    });
    score -= 5;
  }

  // Keywords
  if (!article.metaKeywords || article.metaKeywords.length === 0) {
    issues.push({
      type: "warning",
      message: "No keywords defined",
      field: "metaKeywords",
    });
    score -= 5;
    recommendations.push("Add 3-5 relevant keywords");
  } else if (article.metaKeywords.length > 10) {
    issues.push({
      type: "warning",
      message: "Too many keywords (recommended maximum: 10)",
      field: "metaKeywords",
    });
    score -= 3;
  }

  // Content analysis
  const wordCount = article.content.split(/\s+/).length;
  if (wordCount < 300) {
    issues.push({
      type: "error",
      message: "Content is too short (minimum 300 words recommended)",
      field: "content",
    });
    score -= 15;
  } else if (wordCount < 1000) {
    issues.push({
      type: "info",
      message: "Content could be more comprehensive (1500+ words recommended)",
      field: "content",
    });
    score -= 5;
  }

  // Heading structure
  const h1Count = (article.content.match(/<h1/g) || []).length;
  if (h1Count === 0) {
    issues.push({
      type: "warning",
      message: "No H1 heading found in content",
      field: "content",
    });
    score -= 5;
  } else if (h1Count > 1) {
    issues.push({
      type: "warning",
      message: "Multiple H1 headings found (should only have one)",
      field: "content",
    });
    score -= 5;
  }

  const h2Count = (article.content.match(/<h2/g) || []).length;
  if (h2Count === 0 && wordCount > 500) {
    issues.push({
      type: "info",
      message: "No H2 headings found - consider breaking content into sections",
      field: "content",
    });
    score -= 3;
  }

  // Image analysis
  const imgCount = (article.content.match(/<img/g) || []).length;
  if (imgCount === 0 && wordCount > 500) {
    issues.push({
      type: "warning",
      message: "No images found - visual content improves engagement",
      field: "content",
    });
    score -= 5;
  }

  const imgsWithoutAlt = (article.content.match(/<img(?![^>]*alt=)/g) || [])
    .length;
  if (imgsWithoutAlt > 0) {
    issues.push({
      type: "error",
      message: `${imgsWithoutAlt} image(s) missing alt text`,
      field: "content",
    });
    score -= imgsWithoutAlt * 2;
  }

  // Slug analysis
  if (article.slug) {
    if (article.slug.length > 60) {
      issues.push({
        type: "warning",
        message: "URL slug is too long (recommended maximum: 60 characters)",
        field: "slug",
      });
      score -= 3;
    }

    // Check if primary keyword is in slug
    const primaryKeyword = article.metaKeywords?.[0]?.toLowerCase();
    if (
      primaryKeyword &&
      !article.slug.toLowerCase().includes(primaryKeyword.toLowerCase())
    ) {
      recommendations.push(
        `Consider including primary keyword "${primaryKeyword}" in URL slug`,
      );
    }
  }

  // Internal links
  const internalLinksCount = (article.content.match(/href="\//g) || []).length;
  if (internalLinksCount === 0 && wordCount > 800) {
    issues.push({
      type: "info",
      message: "No internal links found - add links to related articles",
      field: "content",
    });
    recommendations.push("Add 3-5 internal links to related content");
  }

  // External links
  const externalLinksCount = (article.content.match(/href="http/g) || [])
    .length;
  if (externalLinksCount === 0 && wordCount > 800) {
    issues.push({
      type: "info",
      message:
        "No external links found - consider citing authoritative sources",
      field: "content",
    });
  }

  // Additional recommendations based on score
  if (score >= 90) {
    recommendations.push("Excellent SEO optimization!");
  } else if (score >= 70) {
    recommendations.push("Good SEO optimization with room for improvement");
  } else {
    recommendations.push(
      "Needs significant SEO improvements before publishing",
    );
  }

  return {
    score: Math.max(0, score),
    issues,
    recommendations,
  };
}

export function calculateSEOScore(article: {
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  content: string;
}): number {
  const analysis = analyzeSEO(article);
  return analysis.score;
}
```

---

## 10. GOOGLE ADS INTEGRATION

### 10.1 Ad Unit Placement Strategy

```typescript
// components/ads/AdUnit.tsx
'use client';

import { useEffect, useRef } from 'react';

interface AdUnitProps {
  slot: string;
  format?: 'auto' | 'rectangle' | 'vertical' | 'horizontal';
  responsive?: boolean;
  className?: string;
}

export function AdUnit({
  slot,
  format = 'auto',
  responsive = true,
  className = '',
}: AdUnitProps) {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      // Push ad to adsbygoogle queue
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch (error) {
      console.error('AdSense error:', error);
    }
  }, []);

  return (
    <div className={`ad-container ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive.toString()}
      />
    </div>
  );
}
```

### 10.2 Ad Placement Locations

**Recommended Ad Placements (for optimal CTR and user experience):**

1. **Header Ad** (Top of page, above article)
   - Format: Horizontal banner (728x90 or responsive)
   - Placement: Below navigation, above article title
   - Expected CTR: 1-2%

2. **In-Article Ads** (Within content)
   - Format: Rectangle (300x250) or responsive
   - Placement: After 2nd paragraph, then every 4-5 paragraphs
   - Expected CTR: 2-3%

3. **Sidebar Ads** (Desktop only)
   - Format: Rectangle (300x250) or skyscraper (160x600)
   - Placement: Sticky sidebar, multiple units
   - Expected CTR: 1.5-2.5%

4. **Footer Ad** (Bottom of article)
   - Format: Horizontal banner or responsive
   - Placement: Before related articles
   - Expected CTR: 1-1.5%

```typescript
// app/[categorySlug]/[articleSlug]/page.tsx
export default function ArticlePage({ article }: Props) {
  return (
    <article>
      {/* Header Ad */}
      <AdUnit slot="1234567890" format="horizontal" className="mb-8" />

      <ArticleHeader article={article} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ArticleContentWithAds content={article.content} />
        </div>

        {/* Sidebar with Ads (Desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-4 space-y-6">
            <AdUnit slot="0987654321" format="rectangle" />
            <TableOfContents />
            <AdUnit slot="1122334455" format="vertical" />
          </div>
        </aside>
      </div>

      {/* Footer Ad */}
      <AdUnit slot="5544332211" format="horizontal" className="my-8" />

      <RelatedArticles />
    </article>
  );
}
```

### 10.3 Ad Performance Tracking

```typescript
// lib/analytics/ad-tracking.ts

export async function trackAdImpression(articleId: string, adSlot: string) {
  await fetch("/api/analytics/ads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      articleId,
      adSlot,
      event: "impression",
    }),
  });
}

export async function trackAdClick(articleId: string, adSlot: string) {
  await fetch("/api/analytics/ads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      articleId,
      adSlot,
      event: "click",
    }),
  });
}

// Calculate RPM (Revenue Per Thousand Impressions)
export async function calculateRPM(
  articleId: string,
  dateRange: { start: Date; end: Date },
) {
  const adPerformance = await prisma.adPerformance.aggregate({
    where: {
      articleId,
      date: {
        gte: dateRange.start,
        lte: dateRange.end,
      },
    },
    _sum: {
      impressions: true,
      revenue: true,
    },
  });

  const totalImpressions = adPerformance._sum.impressions || 0;
  const totalRevenue = adPerformance._sum.revenue || 0;

  if (totalImpressions === 0) return 0;

  return (totalRevenue / totalImpressions) * 1000;
}
```

---

## 11. SECURITY & COMPLIANCE

### 11.1 Security Best Practices

#### 11.1.1 Input Validation & Sanitization

```typescript
// lib/validation/article.ts
import { z } from "zod";
import DOMPurify from "isomorphic-dompurify";

export const articleSchema = z.object({
  title: z.string().min(10).max(255),
  excerpt: z.string().min(100).max(500),
  content: z.string().min(300),
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  metaKeywords: z.array(z.string()).max(10).optional(),
  categoryId: z.string().uuid(),
  featuredImage: z.string().url(),
  featuredImageAlt: z.string().max(125).optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"]),
  tags: z.array(z.string().uuid()).max(10).optional(),
});

export function sanitizeHTML(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      "p",
      "br",
      "strong",
      "em",
      "u",
      "s",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "ul",
      "ol",
      "li",
      "blockquote",
      "code",
      "pre",
      "a",
      "img",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
    ],
    ALLOWED_ATTR: ["href", "src", "alt", "title", "class", "id"],
    ALLOW_DATA_ATTR: false,
  });
}
```

#### 11.1.2 Rate Limiting

```typescript
// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL!,
  token: process.env.UPSTASH_REDIS_TOKEN!,
});

// Rate limiters for different endpoints
const ratelimits = {
  api: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(100, "1 m"), // 100 requests per minute
  }),
  comments: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "1 m"), // 5 comments per minute
  }),
  newsletter: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(3, "1 h"), // 3 subscriptions per hour
  }),
};

export async function middleware(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") || "unknown";

  // Apply rate limiting to API routes
  if (request.nextUrl.pathname.startsWith("/api")) {
    const { success, limit, reset, remaining } = await ratelimits.api.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: "Too many requests" },
        {
          status: 429,
          headers: {
            "X-RateLimit-Limit": limit.toString(),
            "X-RateLimit-Remaining": remaining.toString(),
            "X-RateLimit-Reset": reset.toString(),
          },
        },
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};
```

### 11.2 GDPR & Privacy Compliance

```typescript
// components/CookieConsent.tsx
'use client';

import { useState, useEffect } from 'react';

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowBanner(true);
    } else {
      // Load analytics scripts if consented
      if (consent === 'accepted') {
        loadAnalytics();
      }
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShowBanner(false);
    loadAnalytics();
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 z-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">
          We use cookies to improve your experience and for analytics purposes.
          By continuing to use our site, you agree to our{' '}
          <a href="/privacy-policy" className="underline">Privacy Policy</a>.
        </p>
        <div className="flex gap-4">
          <button
            onClick={handleDecline}
            className="px-4 py-2 text-sm border border-white rounded hover:bg-white hover:text-gray-900"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="px-4 py-2 text-sm bg-blue-600 rounded hover:bg-blue-700"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

function loadAnalytics() {
  // Load Google Analytics
  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`;
  script.async = true;
  document.head.appendChild(script);

  (window as any).dataLayer = (window as any).dataLayer || [];
  function gtag(...args: any[]) {
    (window as any).dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', process.env.NEXT_PUBLIC_GA_ID);
}
```

---

## 16. AI DEVELOPMENT RULES & GUIDELINES

### 16.1 Critical Rules for AI Developers

**THESE RULES MUST BE FOLLOWED AT ALL TIMES. VIOLATIONS WILL RESULT IN PRODUCTION FAILURES.**

#### Rule 1: Type Safety is NON-NEGOTIABLE

```typescript
// ❌ NEVER DO THIS
const article = await fetch("/api/articles/123").then((r) => r.json());
console.log(article.title); // No type checking!

// ✅ ALWAYS DO THIS
interface Article {
  id: string;
  title: string;
  excerpt: string;
  // ... all other fields
}

const article: Article = await fetch("/api/articles/123").then((r) => r.json());
console.log(article.title); // Type-safe!
```

#### Rule 2: Never Trust User Input

```typescript
// ❌ NEVER DO THIS
const article = await prisma.article.create({
  data: req.body, // Direct use of user input!
});

// ✅ ALWAYS DO THIS
const validatedData = articleSchema.parse(req.body); // Validate with Zod
const sanitizedContent = sanitizeHTML(validatedData.content); // Sanitize HTML

const article = await prisma.article.create({
  data: {
    ...validatedData,
    content: sanitizedContent,
  },
});
```

#### Rule 3: Always Handle Errors

```typescript
// ❌ NEVER DO THIS
const article = await prisma.article.findUnique({ where: { id } });
return article.title; // Will crash if article is null!

// ✅ ALWAYS DO THIS
const article = await prisma.article.findUnique({ where: { id } });
if (!article) {
  throw new Error("Article not found");
}
return article.title;

// Or better yet:
try {
  const article = await prisma.article.findUniqueOrThrow({ where: { id } });
  return article.title;
} catch (error) {
  if (error.code === "P2025") {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }
  throw error;
}
```

#### Rule 4: Optimize Database Queries

```typescript
// ❌ NEVER DO THIS (N+1 Query Problem)
const articles = await prisma.article.findMany();
for (const article of articles) {
  article.author = await prisma.author.findUnique({
    where: { id: article.authorId },
  });
}

// ✅ ALWAYS DO THIS
const articles = await prisma.article.findMany({
  include: {
    author: true, // Single query with join
    category: true,
    tags: { include: { tag: true } },
  },
});
```

#### Rule 5: Use Caching Aggressively

```typescript
// ❌ NEVER DO THIS
export async function getArticle(slug: string) {
  return await prisma.article.findUnique({ where: { slug } });
}

// ✅ ALWAYS DO THIS
export async function getArticle(slug: string) {
  return withCache(
    `article:${slug}`,
    async () => {
      return await prisma.article.findUnique({
        where: { slug },
        include: { author: true, category: true },
      });
    },
    CACHE_DURATION.ARTICLE,
  );
}
```

#### Rule 6: Security Headers Must Be Set

```typescript
// next.config.js
const nextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "origin-when-cross-origin" },
        ],
      },
    ];
  },
};
```

#### Rule 7: Environment Variables Must Be Validated

```typescript
// lib/env.ts
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url(),
  UPSTASH_REDIS_URL: z.string().url(),
  UPSTASH_REDIS_TOKEN: z.string(),
  S3_BUCKET_NAME: z.string(),
  S3_ACCESS_KEY: z.string(),
  S3_SECRET_KEY: z.string(),
  NEXT_PUBLIC_GA_ID: z.string().startsWith("G-"),
  NEXT_PUBLIC_ADSENSE_CLIENT_ID: z.string().startsWith("ca-pub-"),
});

export const env = envSchema.parse(process.env);
```

#### Rule 8: Images Must Be Optimized

```typescript
// ❌ NEVER DO THIS
<img src={article.featuredImage} alt={article.title} />

// ✅ ALWAYS DO THIS
import Image from 'next/image';

<Image
  src={article.featuredImage}
  alt={article.featuredImageAlt || article.title}
  width={1200}
  height={630}
  priority={isFeatured} // Priority for above-the-fold images
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="rounded-lg"
/>
```

#### Rule 9: SEO Metadata is MANDATORY

```typescript
// ❌ NEVER DO THIS
export default function ArticlePage({ article }: Props) {
  return <article>{article.content}</article>;
}

// ✅ ALWAYS DO THIS
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle(params.slug);

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    // ... all other SEO metadata
  };
}

export default function ArticlePage({ article }: Props) {
  return (
    <>
      <ArticleStructuredData article={article} />
      <BreadcrumbStructuredData article={article} />
      <article>{article.content}</article>
    </>
  );
}
```

#### Rule 10: Test Before Committing

```bash
# Run these commands before EVERY commit:
npm run lint          # Check for linting errors
npm run type-check    # Check for TypeScript errors
npm run test          # Run unit tests
npm run build         # Ensure production build succeeds
```

### 16.2 Code Quality Standards

**Every file must:**

1. Have proper TypeScript types (no `any` types except when absolutely necessary)
2. Include error handling for all async operations
3. Use meaningful variable and function names
4. Have comments for complex logic
5. Follow consistent formatting (use Prettier)

**Every component must:**

1. Be properly typed with interfaces
2. Handle loading and error states
3. Be accessible (ARIA labels, keyboard navigation)
4. Be responsive (mobile-first)
5. Have semantic HTML

**Every API route must:**

1. Validate input with Zod schemas
2. Handle authentication/authorization
3. Return proper HTTP status codes
4. Include error messages for debugging
5. Be rate-limited

### 16.3 Git Commit Standards

```bash
# Commit message format:
<type>(<scope>): <subject>

# Types:
feat:     New feature
fix:      Bug fix
docs:     Documentation changes
style:    Code formatting
refactor: Code restructuring
perf:     Performance improvements
test:     Adding tests
chore:    Build process or dependencies

# Examples:
feat(articles): add SEO score calculator
fix(api): handle null values in analytics
docs(readme): update installation instructions
perf(db): add indexes for category queries
```

### 16.4 Deployment Checklist

Before deploying to production:

- [ ] All environment variables are set correctly
- [ ] Database migrations are tested
- [ ] SEO metadata is complete for all pages
- [ ] Google Analytics is configured
- [ ] Google Ads scripts are implemented
- [ ] Rate limiting is enabled
- [ ] Error tracking (Sentry) is configured
- [ ] Sitemap.xml is generating correctly
- [ ] Robots.txt is configured
- [ ] SSL certificate is valid
- [ ] CDN caching is working
- [ ] Images are optimized
- [ ] Core Web Vitals pass (> 90 score)
- [ ] Lighthouse audit passes (> 90 score)
- [ ] Accessibility audit passes (WCAG AA)
- [ ] Load testing completed (100+ concurrent users)
- [ ] Backup strategy is in place
- [ ] Monitoring dashboards are set up

---

## CONCLUSION

This blueprint provides a comprehensive foundation for building a production-grade tech blog application. All AI developers working on this project must strictly adhere to the guidelines and rules outlined in this document.

**Key Success Factors:**

1. Never compromise on SEO optimization
2. Always prioritize performance
3. Follow security best practices
4. Write clean, type-safe code
5. Test thoroughly before deployment

**Remember:** This is a living document. As the project evolves, update this blueprint to reflect new learnings and best practices.

---

**Document Version:** 1.0  
**Last Updated:** January 27, 2026  
**Next Review Date:** February 27, 2026
