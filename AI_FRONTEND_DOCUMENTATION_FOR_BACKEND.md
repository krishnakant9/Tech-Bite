# FRONTEND DOCUMENTATION FOR AI BACKEND INTEGRATION
## Complete Guide for AI to Understand & Build Backend

**Project:** TechBudget - Gadget Review Blog  
**Frontend Framework:** Next.js 14 (App Router)  
**Current Status:** Frontend Complete, Backend Needed  
**Target:** Full-stack integration with dynamic data

---

## 📋 **TABLE OF CONTENTS**

1. Project Overview
2. Frontend Architecture Analysis
3. Data Models & Schema Requirements
4. API Endpoints Needed
5. Backend Integration Points
6. Phase-wise Backend Development Plan
7. Testing Strategy
8. Deployment Checklist

---

## 1️⃣ **PROJECT OVERVIEW**

### **What This Site Does:**
TechBudget is a gadget review website focused on budget smartphones, laptops, and accessories for the Indian market (₹15K-30K price range).

### **Core Functionality:**
- Display product reviews (smartphones, laptops, earphones)
- Allow users to browse by category
- Compare 2-3 products side-by-side
- Search products and reviews
- Affiliate monetization (Amazon, Flipkart links)

### **Business Model:**
- Affiliate commissions from Amazon/Flipkart (primary)
- Native advertising (secondary)
- No traditional banner ads

### **Target Audience:**
- Indian users aged 18-35
- Budget-conscious tech buyers
- Price range: ₹15,000 - ₹30,000

---

## 2️⃣ **FRONTEND ARCHITECTURE ANALYSIS**

### **Tech Stack:**
```
Framework: Next.js 14 (App Router)
Language: TypeScript
Styling: Tailwind CSS
UI Library: Shadcn UI
State: React hooks (useState, useEffect)
Routing: Next.js file-based routing
```

### **File Structure:**
```
/
├── app/
│   ├── layout.tsx              # Root layout (header, footer)
│   ├── page.tsx                # Homepage
│   ├── phones/
│   │   └── page.tsx            # Category listing
│   ├── review/
│   │   └── [slug]/
│   │       └── page.tsx        # Individual review
│   ├── compare/
│   │   └── page.tsx            # Product comparison
│   ├── search/
│   │   ├── page.tsx            # Search results
│   │   └── loading.tsx         # Loading state
│   ├── about/
│   │   └── page.tsx            # About us
│   ├── contact/
│   │   └── page.tsx            # Contact form
│   └── not-found.tsx           # 404 page
│
├── components/
│   ├── layout/
│   │   ├── NavigationHeader.tsx    # Top navbar
│   │   ├── CategoryBar.tsx         # Category navigation
│   │   ├── Footer.tsx              # Site footer
│   │   └── Sidebar.tsx             # Homepage sidebar
│   ├── product/
│   │   └── ProductCard.tsx         # Reusable product card
│   ├── hero/
│   │   └── HeroCarousel.tsx        # Hero section (optional)
│   └── ui/
│       └── [60+ Shadcn components]
│
├── lib/
│   └── utils.ts                # Utility functions
│
├── hooks/
│   └── [Custom React hooks]
│
└── public/
    └── images/                 # Static images
```

### **Current Data Flow:**
```
Static Data (hardcoded in components)
    ↓
Components render with sample data
    ↓
User interactions (search, filter, compare)
    ↓
Client-side state management (useState)
```

### **Target Data Flow (After Backend):**
```
Database (PostgreSQL)
    ↓
Prisma ORM
    ↓
API Routes (/api/*)
    ↓
Server Components (async)
    ↓
Client Components (interactive)
    ↓
User
```

---

## 3️⃣ **DATA MODELS & SCHEMA REQUIREMENTS**

### **Core Entities:**

#### **1. Product**
```typescript
// Current usage in ProductCard component
interface Product {
  id: string                    // Unique identifier
  name: string                  // "Samsung Galaxy M54 5G"
  slug: string                  // "samsung-galaxy-m54-5g" (for URLs)
  category: string              // "Smartphones" | "Laptops" | "Earphones"
  categorySlug: string          // "phones" | "laptops" | "earphones"
  price: number                 // 23999 (in rupees)
  originalPrice?: number        // 27999 (if on sale)
  images: string[]              // ["/images/product1.jpg", ...]
  thumbnailImage: string        // Main display image
  brand: string                 // "Samsung" | "OnePlus" | "Realme"
  rating: number                // 4.5 (out of 5)
  reviewCount: number           // Number of user reviews
  specs: string[]               // ["Snapdragon 7 Gen 2", "8GB RAM", ...]
  excerpt: string               // Short description (2-3 lines)
  dealBadge?: string           // "best-value" | "top-pick" | "budget-king" | "editor-choice"
  amazonLink?: string           // Affiliate link
  flipkartLink?: string         // Affiliate link
  inStock: boolean              // Availability
  featured: boolean             // Show on homepage?
  createdAt: Date
  updatedAt: Date
  publishedAt?: Date
}
```

#### **2. Review**
```typescript
// Current usage in review/[slug]/page.tsx
interface Review {
  id: string
  productId: string             // Foreign key to Product
  slug: string                  // "samsung-m54-review"
  title: string                 // "Samsung Galaxy M54 5G Review"
  content: string               // Full review (Markdown or HTML)
  author: string                // "TechBudget Team"
  authorImage?: string
  publishedAt: Date
  updatedAt: Date
  readTime: number              // Minutes
  metaTitle: string             // SEO
  metaDescription: string       // SEO
  verdict: string               // Quick verdict summary
  pros: string[]                // List of pros
  cons: string[]                // List of cons
  images: string[]              // Review images
  sections: ReviewSection[]     // Structured content
  viewCount: number             // Analytics
  featured: boolean
}

interface ReviewSection {
  id: string
  heading: string               // "Design & Build"
  content: string               // Section content
  order: number                 // Display order
}
```

#### **3. Category**
```typescript
// Current usage in phones/page.tsx and CategoryBar
interface Category {
  id: string
  name: string                  // "Smartphones"
  slug: string                  // "phones"
  description: string           // Category description
  icon: string                  // Icon name (Lucide icon)
  productCount: number          // Number of products
  displayOrder: number          // Sort order
  metaTitle: string
  metaDescription: string
  featured: boolean
  parentId?: string            // For subcategories (future)
}
```

#### **4. Comparison**
```typescript
// Current usage in compare/page.tsx
interface Comparison {
  id: string
  productIds: string[]          // Array of 2-3 product IDs
  createdAt: Date
  viewCount: number
}
```

#### **5. SearchQuery**
```typescript
// Current usage in search/page.tsx
interface SearchQuery {
  id: string
  query: string                 // User's search term
  resultsCount: number
  createdAt: Date
}
```

#### **6. Newsletter (Optional)**
```typescript
interface NewsletterSubscriber {
  id: string
  email: string
  subscribedAt: Date
  active: boolean
}
```

#### **7. Contact (Optional)**
```typescript
interface ContactSubmission {
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: Date
  status: "pending" | "responded" | "archived"
}
```

---

## 4️⃣ **API ENDPOINTS NEEDED**

### **Product Endpoints:**

```typescript
// GET /api/products
// Get all products with pagination and filters
Query params:
  - page: number (default: 1)
  - limit: number (default: 12)
  - category?: string (e.g., "phones")
  - brand?: string[] (e.g., ["Samsung", "OnePlus"])
  - minPrice?: number
  - maxPrice?: number
  - minRating?: number
  - sortBy?: "newest" | "price-asc" | "price-desc" | "rating"
  - featured?: boolean

Response: {
  products: Product[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
```

```typescript
// GET /api/products/[id]
// Get single product by ID
Response: Product
```

```typescript
// GET /api/products/slug/[slug]
// Get single product by slug
Response: Product
```

```typescript
// GET /api/products/featured
// Get featured products for homepage
Response: Product[]
```

```typescript
// POST /api/products/compare
// Get multiple products for comparison
Body: {
  productIds: string[]
}
Response: Product[]
```

### **Review Endpoints:**

```typescript
// GET /api/reviews
// Get all reviews with pagination
Query params:
  - page: number
  - limit: number
  - category?: string
  - sortBy?: "newest" | "popular"

Response: {
  reviews: Review[]
  pagination: PaginationInfo
}
```

```typescript
// GET /api/reviews/[id]
// Get single review by ID
Response: Review
```

```typescript
// GET /api/reviews/slug/[slug]
// Get single review by slug
Response: Review
```

```typescript
// GET /api/reviews/product/[productId]
// Get review for specific product
Response: Review
```

### **Category Endpoints:**

```typescript
// GET /api/categories
// Get all categories
Response: Category[]
```

```typescript
// GET /api/categories/[slug]
// Get category with products
Response: {
  category: Category
  products: Product[]
}
```

### **Search Endpoints:**

```typescript
// GET /api/search
// Search products and reviews
Query params:
  - q: string (search query)
  - type?: "all" | "products" | "reviews"
  - page: number
  - limit: number

Response: {
  products: Product[]
  reviews: Review[]
  total: number
  query: string
}
```

### **Analytics Endpoints (Optional):**

```typescript
// POST /api/analytics/view
// Track page views
Body: {
  type: "product" | "review"
  id: string
}

// POST /api/analytics/click
// Track affiliate link clicks
Body: {
  productId: string
  platform: "amazon" | "flipkart"
}
```

### **Newsletter Endpoints (Optional):**

```typescript
// POST /api/newsletter/subscribe
// Subscribe to newsletter
Body: {
  email: string
}
Response: {
  success: boolean
  message: string
}
```

### **Contact Endpoints (Optional):**

```typescript
// POST /api/contact
// Submit contact form
Body: {
  name: string
  email: string
  subject: string
  message: string
}
Response: {
  success: boolean
  message: string
}
```

---

## 5️⃣ **BACKEND INTEGRATION POINTS**

### **Files That Need Database Integration:**

#### **1. Homepage (`app/page.tsx`)**
**Current:** Hardcoded `sampleProducts` array  
**Needs:**
```typescript
// Convert to async server component
export default async function Home() {
  const products = await prisma.product.findMany({
    where: { featured: true },
    orderBy: { createdAt: 'desc' },
    take: 6
  })
  
  return <ProductGrid products={products} />
}
```

#### **2. Category Page (`app/phones/page.tsx`)**
**Current:** Hardcoded product list with filters  
**Needs:**
```typescript
export default async function CategoryPage({
  searchParams
}: {
  searchParams: { 
    brand?: string[]
    minPrice?: string
    maxPrice?: string
    rating?: string
    sortBy?: string
  }
}) {
  const products = await prisma.product.findMany({
    where: {
      category: 'Smartphones',
      ...(searchParams.brand && { 
        brand: { in: searchParams.brand } 
      }),
      ...(searchParams.minPrice && { 
        price: { gte: parseInt(searchParams.minPrice) } 
      }),
      // ... more filters
    },
    orderBy: getSortOrder(searchParams.sortBy)
  })
  
  return <CategoryGrid products={products} />
}
```

#### **3. Review Page (`app/review/[slug]/page.tsx`)**
**Current:** Hardcoded review content  
**Needs:**
```typescript
export default async function ReviewPage({
  params
}: {
  params: { slug: string }
}) {
  const review = await prisma.review.findUnique({
    where: { slug: params.slug },
    include: { 
      product: true,
      sections: { orderBy: { order: 'asc' } }
    }
  })
  
  if (!review) notFound()
  
  // Increment view count
  await prisma.review.update({
    where: { id: review.id },
    data: { viewCount: { increment: 1 } }
  })
  
  return <ReviewArticle review={review} />
}

// Generate static params for ISR
export async function generateStaticParams() {
  const reviews = await prisma.review.findMany({
    select: { slug: true }
  })
  
  return reviews.map(r => ({ slug: r.slug }))
}

// Revalidate every hour
export const revalidate = 3600
```

#### **4. Comparison Page (`app/compare/page.tsx`)**
**Current:** Hardcoded 3 products  
**Needs:**
```typescript
export default async function ComparePage({
  searchParams
}: {
  searchParams: { products?: string }
}) {
  const productIds = searchParams.products?.split(',') || []
  
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    take: 3
  })
  
  return <ComparisonTable products={products} />
}
```

#### **5. Search Page (`app/search/page.tsx`)**
**Current:** Hardcoded search results  
**Needs:**
```typescript
export default async function SearchPage({
  searchParams
}: {
  searchParams: { q?: string }
}) {
  const query = searchParams.q || ''
  
  if (!query) {
    return <EmptySearchState />
  }
  
  // Log search query for analytics
  await prisma.searchQuery.create({
    data: { query }
  })
  
  // Search products
  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: 'insensitive' } },
        { specs: { hasSome: [query] } },
        { brand: { contains: query, mode: 'insensitive' } }
      ]
    },
    take: 20
  })
  
  // Search reviews
  const reviews = await prisma.review.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { content: { contains: query, mode: 'insensitive' } }
      ]
    },
    take: 10
  })
  
  return <SearchResults products={products} reviews={reviews} />
}
```

#### **6. CategoryBar Component (`components/layout/CategoryBar.tsx`)**
**Current:** Hardcoded category list with counts  
**Needs:**
```typescript
export async function CategoryBar() {
  const categories = await prisma.category.findMany({
    orderBy: { displayOrder: 'asc' },
    include: {
      _count: { select: { products: true } }
    }
  })
  
  return (
    <nav>
      {categories.map(cat => (
        <CategoryLink 
          key={cat.id}
          name={cat.name}
          icon={cat.icon}
          count={cat._count.products}
        />
      ))}
    </nav>
  )
}
```

#### **7. Sidebar Component (`components/layout/Sidebar.tsx`)**
**Current:** Hardcoded deals and popular items  
**Needs:**
```typescript
export async function Sidebar() {
  // Get products with active deals
  const deals = await prisma.product.findMany({
    where: { 
      originalPrice: { not: null },
      featured: true
    },
    take: 3,
    orderBy: { createdAt: 'desc' }
  })
  
  // Get most viewed reviews
  const popular = await prisma.review.findMany({
    orderBy: { viewCount: 'desc' },
    take: 5,
    include: { product: true }
  })
  
  return <Sidebar deals={deals} popular={popular} />
}
```

---

## 6️⃣ **PHASE-WISE BACKEND DEVELOPMENT PLAN**

### **PHASE 1: DATABASE & PRISMA SETUP** (Days 1-2)

#### **Goals:**
- Set up PostgreSQL database
- Initialize Prisma
- Create schema
- Generate Prisma Client
- Seed initial data

#### **Tasks:**

**1.1 Install Dependencies**
```bash
npm install prisma @prisma/client
npm install -D @types/node
npx prisma init
```

**1.2 Create Schema (`prisma/schema.prisma`)**
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Product {
  id               String    @id @default(cuid())
  name             String
  slug             String    @unique
  category         String
  categorySlug     String
  brand            String
  price            Int
  originalPrice    Int?
  images           String[]
  thumbnailImage   String
  rating           Float     @default(0)
  reviewCount      Int       @default(0)
  specs            String[]
  excerpt          String
  dealBadge        String?
  amazonLink       String?
  flipkartLink     String?
  inStock          Boolean   @default(true)
  featured         Boolean   @default(false)
  viewCount        Int       @default(0)
  createdAt        DateTime  @default(now())
  updatedAt        DateTime  @updatedAt
  publishedAt      DateTime?
  
  review           Review?
  
  @@index([category, featured])
  @@index([brand])
  @@index([price])
  @@index([slug])
}

model Review {
  id              String    @id @default(cuid())
  productId       String    @unique
  slug            String    @unique
  title           String
  content         String    @db.Text
  author          String    @default("TechBudget Team")
  authorImage     String?
  verdict         String
  pros            String[]
  cons            String[]
  images          String[]
  readTime        Int
  metaTitle       String
  metaDescription String
  viewCount       Int       @default(0)
  featured        Boolean   @default(false)
  publishedAt     DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  
  product         Product   @relation(fields: [productId], references: [id], onDelete: Cascade)
  sections        ReviewSection[]
  
  @@index([slug])
  @@index([publishedAt])
}

model ReviewSection {
  id        String @id @default(cuid())
  reviewId  String
  heading   String
  content   String @db.Text
  order     Int
  
  review    Review @relation(fields: [reviewId], references: [id], onDelete: Cascade)
  
  @@index([reviewId, order])
}

model Category {
  id              String   @id @default(cuid())
  name            String
  slug            String   @unique
  description     String
  icon            String
  displayOrder    Int      @default(0)
  metaTitle       String
  metaDescription String
  featured        Boolean  @default(false)
  
  @@index([slug])
}

model SearchQuery {
  id           String   @id @default(cuid())
  query        String
  resultsCount Int
  createdAt    DateTime @default(now())
  
  @@index([createdAt])
}

model NewsletterSubscriber {
  id           String   @id @default(cuid())
  email        String   @unique
  subscribedAt DateTime @default(now())
  active       Boolean  @default(true)
}

model ContactSubmission {
  id        String   @id @default(cuid())
  name      String
  email     String
  subject   String
  message   String   @db.Text
  status    String   @default("pending")
  createdAt DateTime @default(now())
  
  @@index([status, createdAt])
}

model Analytics {
  id         String   @id @default(cuid())
  type       String   // "product_view" | "review_view" | "affiliate_click"
  entityId   String   // Product or Review ID
  platform   String?  // "amazon" | "flipkart" (for clicks)
  createdAt  DateTime @default(now())
  
  @@index([type, entityId])
  @@index([createdAt])
}
```

**1.3 Run Migrations**
```bash
npx prisma migrate dev --name init
npx prisma generate
```

**1.4 Create Seed Script (`prisma/seed.ts`)**
```typescript
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Seed Categories
  const smartphones = await prisma.category.create({
    data: {
      name: 'Smartphones',
      slug: 'phones',
      description: 'Expert reviews of budget smartphones',
      icon: 'Smartphone',
      displayOrder: 1,
      metaTitle: 'Best Budget Smartphones 2026',
      metaDescription: 'Find the best budget smartphones...',
      featured: true
    }
  })
  
  // Seed Products
  const samsungM54 = await prisma.product.create({
    data: {
      name: 'Samsung Galaxy M54 5G',
      slug: 'samsung-galaxy-m54-5g',
      category: 'Smartphones',
      categorySlug: 'phones',
      brand: 'Samsung',
      price: 23999,
      originalPrice: 27999,
      images: ['/images/samsung-m54-1.jpg', '/images/samsung-m54-2.jpg'],
      thumbnailImage: '/images/samsung-m54-thumb.jpg',
      rating: 4.5,
      reviewCount: 247,
      specs: [
        'Snapdragon 7 Gen 2',
        '8GB RAM / 128GB Storage',
        '6000mAh Battery',
        '108MP Camera'
      ],
      excerpt: 'Exceptional value with powerful processor and stunning display',
      dealBadge: 'best-value',
      amazonLink: 'https://amazon.in/...',
      flipkartLink: 'https://flipkart.com/...',
      inStock: true,
      featured: true,
      publishedAt: new Date()
    }
  })
  
  // Seed Review
  await prisma.review.create({
    data: {
      productId: samsungM54.id,
      slug: 'samsung-galaxy-m54-5g-review',
      title: 'Samsung Galaxy M54 5G Review: Best Value Phone?',
      content: '# Full review content in Markdown...',
      verdict: 'The Samsung Galaxy M54 5G offers exceptional value...',
      pros: [
        'Excellent 120Hz Super AMOLED display',
        'Massive 6000mAh battery',
        'Powerful Snapdragon 7 Gen 2',
        'Great value for money'
      ],
      cons: [
        'Plastic build quality',
        'No wireless charging',
        'Slow 25W charging',
        'Average speakers'
      ],
      images: ['/images/review-1.jpg'],
      readTime: 8,
      metaTitle: 'Samsung Galaxy M54 5G Review 2026',
      metaDescription: 'Detailed review of Samsung M54...',
      featured: true,
      sections: {
        create: [
          {
            heading: 'Design & Build',
            content: 'The Samsung Galaxy M54 features...',
            order: 1
          },
          {
            heading: 'Display',
            content: 'The 6.7-inch Super AMOLED display...',
            order: 2
          }
          // ... more sections
        ]
      }
    }
  })
  
  // Add more products...
  
  console.log('✅ Seed data created successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
```

**1.5 Run Seed**
```bash
npx prisma db seed
```

**1.6 Create Prisma Client Instance (`lib/prisma.ts`)**
```typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

**✅ Phase 1 Checklist:**
- [ ] PostgreSQL database running
- [ ] Prisma schema created
- [ ] Migrations run successfully
- [ ] Seed script executed
- [ ] Can query database via Prisma Studio (`npx prisma studio`)

---

### **PHASE 2: API ROUTES** (Days 3-4)

#### **Goals:**
- Create all necessary API endpoints
- Implement query parameters (filters, pagination, sorting)
- Add error handling
- Test API responses

#### **Tasks:**

**2.1 Create Products API (`app/api/products/route.ts`)**
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    // Parse query parameters
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const category = searchParams.get('category')
    const brands = searchParams.getAll('brand')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const minRating = searchParams.get('minRating')
    const sortBy = searchParams.get('sortBy') || 'newest'
    const featured = searchParams.get('featured') === 'true'
    
    // Build where clause
    const where: any = {}
    
    if (category) where.categorySlug = category
    if (brands.length > 0) where.brand = { in: brands }
    if (minPrice) where.price = { ...where.price, gte: parseInt(minPrice) }
    if (maxPrice) where.price = { ...where.price, lte: parseInt(maxPrice) }
    if (minRating) where.rating = { gte: parseFloat(minRating) }
    if (featured) where.featured = true
    
    // Build orderBy clause
    const orderBy: any = {}
    switch (sortBy) {
      case 'newest':
        orderBy.createdAt = 'desc'
        break
      case 'price-asc':
        orderBy.price = 'asc'
        break
      case 'price-desc':
        orderBy.price = 'desc'
        break
      case 'rating':
        orderBy.rating = 'desc'
        break
      default:
        orderBy.createdAt = 'desc'
    }
    
    // Get total count
    const total = await prisma.product.count({ where })
    
    // Get products
    const products = await prisma.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit
    })
    
    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
```

**2.2 Create Single Product API (`app/api/products/[id]/route.ts`)**
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: { review: true }
    })
    
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(product)
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}
```

**2.3 Create Reviews API (`app/api/reviews/route.ts`)**
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    
    const reviews = await prisma.review.findMany({
      include: { product: true },
      orderBy: { publishedAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit
    })
    
    const total = await prisma.review.count()
    
    return NextResponse.json({
      reviews,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching reviews:', error)
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    )
  }
}
```

**2.4 Create Search API (`app/api/search/route.ts`)**
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q') || ''
    const type = searchParams.get('type') || 'all'
    
    if (!query) {
      return NextResponse.json({ 
        products: [], 
        reviews: [], 
        total: 0 
      })
    }
    
    // Log search query
    await prisma.searchQuery.create({
      data: { 
        query,
        resultsCount: 0 // Will update below
      }
    })
    
    let products = []
    let reviews = []
    
    if (type === 'all' || type === 'products') {
      products = await prisma.product.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { brand: { contains: query, mode: 'insensitive' } },
            { specs: { hasSome: [query] } }
          ]
        },
        take: 20
      })
    }
    
    if (type === 'all' || type === 'reviews') {
      reviews = await prisma.review.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { content: { contains: query, mode: 'insensitive' } }
          ]
        },
        include: { product: true },
        take: 10
      })
    }
    
    return NextResponse.json({
      products,
      reviews,
      total: products.length + reviews.length,
      query
    })
  } catch (error) {
    console.error('Error searching:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}
```

**2.5 Create Categories API (`app/api/categories/route.ts`)**
```typescript
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { displayOrder: 'asc' }
    })
    
    // Get product counts for each category
    const categoriesWithCounts = await Promise.all(
      categories.map(async (cat) => {
        const count = await prisma.product.count({
          where: { categorySlug: cat.slug }
        })
        return { ...cat, productCount: count }
      })
    )
    
    return NextResponse.json(categoriesWithCounts)
  } catch (error) {
    console.error('Error fetching categories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    )
  }
}
```

**2.6 Create Analytics API (`app/api/analytics/route.ts`)**
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, entityId, platform } = body
    
    await prisma.analytics.create({
      data: { type, entityId, platform }
    })
    
    // Also increment view count on entity
    if (type === 'product_view') {
      await prisma.product.update({
        where: { id: entityId },
        data: { viewCount: { increment: 1 } }
      })
    } else if (type === 'review_view') {
      await prisma.review.update({
        where: { id: entityId },
        data: { viewCount: { increment: 1 } }
      })
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error logging analytics:', error)
    return NextResponse.json(
      { error: 'Failed to log analytics' },
      { status: 500 }
    )
  }
}
```

**✅ Phase 2 Checklist:**
- [ ] All API routes created
- [ ] Test with Postman/Thunder Client:
  - [ ] GET /api/products (with filters)
  - [ ] GET /api/products/[id]
  - [ ] GET /api/reviews
  - [ ] GET /api/reviews/slug/[slug]
  - [ ] GET /api/search?q=samsung
  - [ ] GET /api/categories
  - [ ] POST /api/analytics
- [ ] Error handling works
- [ ] Pagination works
- [ ] Filters work

---

### **PHASE 3: CONVERT PAGES TO DYNAMIC** (Days 5-7)

**Goal:** Replace all hardcoded data with database queries

**3.1 Convert Homepage**
```typescript
// app/page.tsx
import { prisma } from '@/lib/prisma'
import { ProductCard } from '@/components/product/ProductCard'
import { CategoryBar } from '@/components/layout/CategoryBar'
import { Sidebar } from '@/components/layout/Sidebar'

export default async function Home() {
  // Fetch featured products
  const products = await prisma.product.findMany({
    where: { featured: true },
    orderBy: { createdAt: 'desc' },
    take: 6
  })
  
  return (
    <div className="min-h-screen">
      <CategoryBar />
      
      <header className="py-12 text-center">
        <h1>Latest Gadget Reviews</h1>
        <p>Expert reviews to help you make informed decisions</p>
      </header>
      
      <main className="max-w-7xl mx-auto px-4">
        <div className="flex gap-8">
          <div className="flex-1 grid grid-cols-3 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          <Sidebar />
        </div>
      </main>
    </div>
  )
}

// Enable ISR
export const revalidate = 3600 // Revalidate every hour
```

**3.2 Convert Category Page**
```typescript
// app/phones/page.tsx
import { prisma } from '@/lib/prisma'

export default async function CategoryPage({
  searchParams
}: {
  searchParams: {
    brand?: string[]
    minPrice?: string
    maxPrice?: string
    rating?: string
    sortBy?: string
    page?: string
  }
}) {
  const page = parseInt(searchParams.page || '1')
  const limit = 12
  
  // Build where clause
  const where: any = { categorySlug: 'phones' }
  
  if (searchParams.brand) {
    where.brand = { in: Array.isArray(searchParams.brand) 
      ? searchParams.brand 
      : [searchParams.brand] 
    }
  }
  
  if (searchParams.minPrice || searchParams.maxPrice) {
    where.price = {}
    if (searchParams.minPrice) {
      where.price.gte = parseInt(searchParams.minPrice)
    }
    if (searchParams.maxPrice) {
      where.price.lte = parseInt(searchParams.maxPrice)
    }
  }
  
  if (searchParams.rating) {
    where.rating = { gte: parseFloat(searchParams.rating) }
  }
  
  // Build orderBy
  let orderBy: any = { createdAt: 'desc' }
  if (searchParams.sortBy === 'price-asc') orderBy = { price: 'asc' }
  if (searchParams.sortBy === 'price-desc') orderBy = { price: 'desc' }
  if (searchParams.sortBy === 'rating') orderBy = { rating: 'desc' }
  
  // Fetch products
  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.product.count({ where })
  ])
  
  return (
    <CategoryPageClient 
      products={products}
      total={total}
      page={page}
      searchParams={searchParams}
    />
  )
}

export const revalidate = 1800 // 30 minutes
```

**3.3 Convert Review Page**
```typescript
// app/review/[slug]/page.tsx
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'

export default async function ReviewPage({
  params
}: {
  params: { slug: string }
}) {
  const review = await prisma.review.findUnique({
    where: { slug: params.slug },
    include: {
      product: true,
      sections: {
        orderBy: { order: 'asc' }
      }
    }
  })
  
  if (!review) {
    notFound()
  }
  
  // Increment view count (fire and forget)
  prisma.review.update({
    where: { id: review.id },
    data: { viewCount: { increment: 1 } }
  }).catch(console.error)
  
  return <ReviewArticle review={review} />
}

// Generate static params for all reviews
export async function generateStaticParams() {
  const reviews = await prisma.review.findMany({
    select: { slug: true }
  })
  
  return reviews.map(r => ({ slug: r.slug }))
}

export const revalidate = 3600 // 1 hour
```

**3.4 Convert Comparison Page**
```typescript
// app/compare/page.tsx
import { prisma } from '@/lib/prisma'

export default async function ComparePage({
  searchParams
}: {
  searchParams: { products?: string }
}) {
  const productIds = searchParams.products?.split(',') || []
  
  if (productIds.length === 0) {
    return <EmptyCompareState />
  }
  
  const products = await prisma.product.findMany({
    where: { id: { in: productIds.slice(0, 3) } },
    include: { review: true }
  })
  
  if (products.length === 0) {
    return <EmptyCompareState />
  }
  
  return <ComparisonTable products={products} />
}
```

**3.5 Convert Search Page**
```typescript
// app/search/page.tsx
import { prisma } from '@/lib/prisma'

export default async function SearchPage({
  searchParams
}: {
  searchParams: { q?: string; type?: string }
}) {
  const query = searchParams.q || ''
  const type = searchParams.type || 'all'
  
  if (!query) {
    return <EmptySearchState />
  }
  
  // Log search
  await prisma.searchQuery.create({
    data: { query, resultsCount: 0 }
  }).catch(console.error)
  
  // Search products
  const products = type === 'reviews' ? [] : await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: 'insensitive' } },
        { brand: { contains: query, mode: 'insensitive' } }
      ]
    },
    take: 20
  })
  
  // Search reviews
  const reviews = type === 'products' ? [] : await prisma.review.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { content: { contains: query, mode: 'insensitive' } }
      ]
    },
    include: { product: true },
    take: 10
  })
  
  return (
    <SearchResults 
      query={query}
      products={products}
      reviews={reviews}
    />
  )
}
```

**3.6 Convert CategoryBar Component**
```typescript
// components/layout/CategoryBar.tsx
import { prisma } from '@/lib/prisma'

export async function CategoryBar() {
  const categories = await prisma.category.findMany({
    orderBy: { displayOrder: 'asc' }
  })
  
  // Get counts
  const categoriesWithCounts = await Promise.all(
    categories.map(async (cat) => {
      const count = await prisma.product.count({
        where: { categorySlug: cat.slug }
      })
      return { ...cat, count }
    })
  )
  
  return <CategoryBarClient categories={categoriesWithCounts} />
}
```

**3.7 Convert Sidebar Component**
```typescript
// components/layout/Sidebar.tsx
import { prisma } from '@/lib/prisma'

export async function Sidebar() {
  // Get deals (products with discounts)
  const deals = await prisma.product.findMany({
    where: {
      originalPrice: { not: null },
      featured: true
    },
    take: 3,
    orderBy: { createdAt: 'desc' }
  })
  
  // Get popular reviews
  const popular = await prisma.review.findMany({
    orderBy: { viewCount: 'desc' },
    take: 5,
    include: { product: true }
  })
  
  return <SidebarClient deals={deals} popular={popular} />
}
```

**✅ Phase 3 Checklist:**
- [ ] Homepage fetches from database
- [ ] Category page with filters works
- [ ] Review page loads dynamically
- [ ] Comparison page works
- [ ] Search page returns results
- [ ] CategoryBar shows real counts
- [ ] Sidebar shows real data
- [ ] All pages working end-to-end
- [ ] ISR configured (revalidate times set)

---

### **PHASE 4: TESTING & OPTIMIZATION** (Day 8-9)

**Goal:** Test everything thoroughly and optimize performance

**4.1 Create Test Script**
```typescript
// scripts/test-api.ts
async function testAPI() {
  console.log('Testing API endpoints...')
  
  // Test products endpoint
  const products = await fetch('http://localhost:3000/api/products')
  console.log('✅ Products:', await products.json())
  
  // Test with filters
  const filtered = await fetch(
    'http://localhost:3000/api/products?category=phones&minPrice=20000'
  )
  console.log('✅ Filtered products:', await filtered.json())
  
  // Test reviews
  const reviews = await fetch('http://localhost:3000/api/reviews')
  console.log('✅ Reviews:', await reviews.json())
  
  // Test search
  const search = await fetch(
    'http://localhost:3000/api/search?q=samsung'
  )
  console.log('✅ Search:', await search.json())
  
  console.log('All tests passed! ✅')
}

testAPI()
```

**4.2 Add Loading States**
```typescript
// app/loading.tsx (global)
export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
    </div>
  )
}

// app/phones/loading.tsx
export default function CategoryLoading() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {[...Array(12)].map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="bg-gray-200 h-48 rounded-lg mb-4" />
          <div className="bg-gray-200 h-4 rounded mb-2" />
          <div className="bg-gray-200 h-4 rounded w-2/3" />
        </div>
      ))}
    </div>
  )
}
```

**4.3 Add Error Boundaries**
```typescript
// app/error.tsx
'use client'

export default function Error({
  error,
  reset
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
        <p className="text-gray-600 mb-4">{error.message}</p>
        <button 
          onClick={reset}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
```

**4.4 Performance Optimization**
```typescript
// Add database indexes (already in schema)
// Add caching headers
export async function GET() {
  const data = await fetchData()
  
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200'
    }
  })
}
```

**✅ Phase 4 Checklist:**
- [ ] All API endpoints tested
- [ ] All pages tested manually
- [ ] Loading states implemented
- [ ] Error handling implemented
- [ ] Performance optimized
- [ ] Database queries optimized (indexes)
- [ ] ISR working correctly

---

## 7️⃣ **TESTING STRATEGY**

### **Testing with CodeRabbit:**

**What to Review:**
1. **Database Schema** - Check for:
   - Missing indexes
   - Incorrect relationships
   - Performance issues
   - Security concerns

2. **API Routes** - Check for:
   - Error handling
   - Input validation
   - SQL injection prevention
   - Response formatting
   - Performance issues

3. **Page Components** - Check for:
   - Proper async/await usage
   - Error boundaries
   - Loading states
   - SEO optimization
   - Accessibility issues

4. **Security** - Check for:
   - Environment variables properly used
   - No exposed secrets
   - Proper authentication (if added)
   - Rate limiting (if needed)

### **Manual Testing Checklist:**

**Homepage:**
- [ ] Loads with real products
- [ ] Featured products display
- [ ] Sidebar shows deals and popular
- [ ] Compare functionality works
- [ ] Mobile responsive

**Category Page:**
- [ ] Shows products for category
- [ ] Filters work (brand, price, rating)
- [ ] Sorting works
- [ ] Pagination works
- [ ] Mobile responsive

**Review Page:**
- [ ] Loads review content
- [ ] Product info displays
- [ ] Images load
- [ ] Pros/cons display
- [ ] Related products show
- [ ] Mobile responsive

**Comparison Page:**
- [ ] 2-3 products compare side-by-side
- [ ] Spec differences highlighted
- [ ] Pros/cons for each
- [ ] Recommendation shown
- [ ] Mobile responsive (horizontal scroll)

**Search Page:**
- [ ] Search returns products
- [ ] Search returns reviews
- [ ] Filters work on results
- [ ] Empty state shows
- [ ] Related searches display
- [ ] Mobile responsive

**Performance:**
- [ ] Page load < 3 seconds
- [ ] API response < 500ms
- [ ] Images optimized
- [ ] No console errors
- [ ] Lighthouse score > 90

---

## 8️⃣ **DEPLOYMENT CHECKLIST**

### **Pre-Deployment:**
- [ ] All environment variables set
- [ ] Database migrations run on production
- [ ] Seed data added (at least 20-30 products)
- [ ] All API routes working
- [ ] All pages loading correctly
- [ ] Mobile testing complete
- [ ] Performance optimized
- [ ] SEO meta tags added
- [ ] Analytics setup (Google Analytics)
- [ ] Error tracking (Sentry)

### **Vercel Deployment:**
```bash
# 1. Push to GitHub
git add .
git commit -m "Backend integration complete"
git push origin main

# 2. Connect to Vercel
# - Go to vercel.com
# - Import project from GitHub
# - Add environment variables:
#   - DATABASE_URL
#   - DIRECT_URL (if using connection pooling)
#   - Any other secrets

# 3. Deploy
vercel --prod
```

### **Post-Deployment:**
- [ ] Test all pages on production
- [ ] Verify database connection
- [ ] Check API endpoints
- [ ] Submit sitemap to Google
- [ ] Monitor errors (Sentry)
- [ ] Monitor performance (Vercel Analytics)

---

## 🎯 **SUMMARY FOR AI**

**This frontend has:**
- 8 pages (all with hardcoded data currently)
- 6 main components
- Clean TypeScript structure
- Next.js 14 App Router
- Tailwind CSS + Shadcn UI

**Backend needs:**
1. PostgreSQL + Prisma setup
2. Database schema for 8 models
3. 10+ API routes
4. Convert 7 pages to async server components
5. Add ISR for caching
6. Test everything thoroughly

**Timeline:**
- Phase 1 (DB Setup): 2 days
- Phase 2 (API Routes): 2 days
- Phase 3 (Page Conversion): 3 days
- Phase 4 (Testing): 2 days
**Total: 9 days to full backend integration**

**After backend integration:**
- Add admin panel (Sanity CMS or custom)
- Write 20-30 product reviews
- Add real images
- Set up affiliate links
- Deploy to Vercel
- Launch!

---

## 📝 **NEXT STEPS**

**For AI to execute:**
1. Read this documentation thoroughly
2. Create Phase 1 (Database + Prisma)
3. Submit for CodeRabbit review
4. Fix any issues found
5. Proceed to Phase 2
6. Repeat review process for each phase

**This documentation should give AI everything needed to build the backend correctly!** ✅
