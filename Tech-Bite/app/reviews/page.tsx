import Image from "next/image"
import Link from "next/link"
import { Star, ChevronRight, Clock, User, Smartphone, Laptop, Headphones, Watch } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { products, getCategoryLabel } from "@/lib/data"

export const metadata = {
  title: "All Reviews - Expert Tech Reviews | TechBudget",
  description: "Browse all our expert tech reviews. In-depth analysis of smartphones, laptops, earphones, and smartwatches to help you make the best purchase decision.",
}

const categoryIcons = {
  smartphones: Smartphone,
  laptops: Laptop,
  earphones: Headphones,
  smartwatches: Watch,
}

const categories = [
  { id: "all", label: "All Reviews" },
  { id: "smartphones", label: "Smartphones" },
  { id: "laptops", label: "Laptops" },
  { id: "earphones", label: "Earphones" },
  { id: "smartwatches", label: "Smartwatches" },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 ${
            i < Math.floor(rating)
              ? "fill-[#f59e0b] text-[#f59e0b]"
              : i < rating
                ? "fill-[#f59e0b]/50 text-[#f59e0b]"
                : "fill-[#e5e7eb] text-[#e5e7eb]"
          }`}
        />
      ))}
      <span className="ml-1 text-sm font-medium text-[#374151]">{rating}/5</span>
    </div>
  )
}

function ReviewCard({ product }: { product: typeof products[0] }) {
  const Icon = categoryIcons[product.category]

  return (
    <Link
      href={`/review/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white transition-all hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        {product.dealBadge && (
          <Badge className="absolute left-3 top-3 bg-[#2563eb] text-white">
            {product.verdict}
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        {/* Category */}
        <div className="mb-2 flex items-center gap-2">
          <Icon className="size-4 text-[#6b7280]" />
          <span className="text-xs font-medium uppercase tracking-wide text-[#6b7280]">
            {getCategoryLabel(product.category)}
          </span>
        </div>

        {/* Title */}
        <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-[#1f2937] group-hover:text-[#2563eb]">
          {product.name} Review
        </h3>

        {/* Rating */}
        <div className="mb-3">
          <StarRating rating={product.rating} />
        </div>

        {/* Excerpt */}
        <p className="mb-4 line-clamp-2 flex-1 text-sm text-[#6b7280]">
          {product.summary}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between border-t border-[#f1f5f9] pt-3 text-xs text-[#6b7280]">
          <div className="flex items-center gap-1">
            <User className="size-3.5" />
            <span>{product.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="size-3.5" />
            <span>{product.readingTime}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default function ReviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  return (
    <ReviewsContent searchParamsPromise={searchParams} />
  )
}

async function ReviewsContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ category?: string }>
}) {
  const searchParams = await searchParamsPromise
  const activeCategory = searchParams.category || "all"

  const filteredProducts = activeCategory === "all"
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Breadcrumb */}
      <div className="border-b border-[#e5e7eb] bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-sm sm:px-6 lg:px-8">
          <Link href="/" className="text-[#6b7280] hover:text-[#2563eb]">
            Home
          </Link>
          <ChevronRight className="size-4 text-[#9ca3af]" />
          <span className="font-medium text-[#1f2937]">Reviews</span>
        </div>
      </div>

      {/* Header */}
      <div className="border-b border-[#e5e7eb] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-[#1f2937] sm:text-4xl">
            Expert Reviews
          </h1>
          <p className="mt-2 text-lg text-[#6b7280]">
            In-depth analysis and hands-on testing of the latest tech products
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="border-b border-[#e5e7eb] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.id === "all" ? "/reviews" : `/reviews?category=${cat.id}`}
                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === cat.id
                    ? "bg-[#2563eb] text-white"
                    : "text-[#6b7280] hover:bg-[#f1f5f9] hover:text-[#1f2937]"
                }`}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-4 text-sm text-[#6b7280]">
          {filteredProducts.length} reviews found
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ReviewCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-12 text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-[#f1f5f9]">
              <Star className="size-8 text-[#9ca3af]" />
            </div>
            <h3 className="text-lg font-medium text-[#1f2937]">No reviews found</h3>
            <p className="mt-1 text-sm text-[#6b7280]">
              We&apos;re working on adding more reviews. Check back soon!
            </p>
            <Button asChild variant="outline" className="mt-4 bg-transparent">
              <Link href="/reviews">View All Reviews</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
