// Centralized TypeScript interfaces for all data types

export type ProductCategory = "smartphones" | "laptops" | "earphones" | "smartwatches"

export type DealBadge = "best-value" | "budget-king" | "editor-choice" | "top-pick" | null

export interface ProductSpecs {
  design: {
    build: string
    weight: string
    ipRating: string
  }
  display: {
    size: string
    type: string
    resolution: string
    refreshRate: string
  }
  performance: {
    processor: string
    ram: string
    storage: string
    antutu: string
  }
  camera: {
    rear: string
    front: string
    video: string
  }
  battery: {
    capacity: string
    charging: string
    type: string
  }
  software: {
    os: string
    ui: string
    updates: string
  }
}

export interface ProductScores {
  design: number
  display: number
  performance: number
  camera: number
  battery: number
  software: number
}

export interface Product {
  id: string
  slug: string
  name: string
  category: ProductCategory
  image: string
  price: number
  originalPrice?: number
  rating: number
  dealBadge: DealBadge
  excerpt: string
  specHighlights: string[]
  verdict: string
  verdictColor: "green" | "blue" | "amber" | "red" | "purple" | "violet"
  summary: string
  pros: string[]
  cons: string[]
  specs: ProductSpecs
  scores: ProductScores
  reviewSections: ReviewSection[]
  relatedProductSlugs: string[]
  author: string
  publishDate: string
  readingTime: string
}

export interface ReviewSection {
  id: string
  title: string
  content: string
}

export interface Article {
  id: number
  slug: string
  title: string
  image: string
  excerpt: string
  author: string
  date: string
  readTime: string
  content: string
  sections: {
    id: string
    title: string
    content: string
  }[]
  review: ArticleReview
}

export interface ArticleReview {
  verdict: string
  keyTakeaways: string[]
  pros: string[]
  cons: string[]
  rating: number
  verdictBadge: "recommended" | "good" | "average"
}

export interface Deal {
  id: string
  productSlug: string
  originalPrice: number
  dealPrice: number
  discount: number
  expiresAt: string
  store: "Amazon" | "Flipkart" | "Croma" | "Reliance Digital"
  link: string
  featured: boolean
}
