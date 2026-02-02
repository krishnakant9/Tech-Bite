"use client"

import { useState, useEffect, useMemo, Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import {
  Search,
  X,
  ChevronRight,
  ChevronDown,
  Star,
  Clock,
  User,
  TrendingUp,
  Filter,
  SlidersHorizontal,
  Check,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { articles, articleReviews, allProducts, allArticles } from "@/lib/data"

// Related searches
const relatedSearches = [
  "best gaming phone under 25000",
  "5G phones under 25000",
  "phones with AMOLED display",
  "fast charging phones",
  "good battery life phones",
  "phones with OIS camera",
]

// Popular searches for suggestions
const popularSearches = [
  "best camera phone under 25000",
  "samsung galaxy m54 review",
  "oneplus nord comparison",
  "best phone for gaming",
  "phones with 5000mah battery",
]

// Price filter options
const priceRanges = [
  { label: "Under ₹15,000", min: 0, max: 15000 },
  { label: "₹15,000 - ₹20,000", min: 15000, max: 20000 },
  { label: "₹20,000 - ₹25,000", min: 20000, max: 25000 },
  { label: "₹25,000 - ₹30,000", min: 25000, max: 30000 },
  { label: "Above ₹30,000", min: 30000, max: 100000 },
]

// Brand filter options
const brands = ["Samsung", "Realme", "Nothing", "OnePlus", "POCO", "Motorola", "iQOO", "Redmi"]

// Sort options
const sortOptions = [
  { label: "Most Relevant", value: "relevance" },
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating: High to Low", value: "rating" },
]

// Star rating component
function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  const fullStars = Math.floor(rating)
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          style={{ width: size, height: size }}
          className={cn(
            i < fullStars ? "fill-[#f59e0b] text-[#f59e0b]" : "fill-gray-200 text-gray-200"
          )}
        />
      ))}
    </div>
  )
}

// Format price helper
function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price)
}

// Product Card component (inline for search results)
function ProductResultCard({
  product,
  isCompareSelected,
  onCompareChange,
}: {
  product: typeof allProducts[0]
  isCompareSelected: boolean
  onCompareChange: (checked: boolean) => void
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#f8fafc] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-gray-100">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 bg-[#2563eb] text-white">
          {product.category}
        </Badge>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-base font-semibold text-[#1f2937] line-clamp-2 sm:text-lg">
          {product.name}
        </h3>

        <p className="text-xl font-bold text-[#2563eb] sm:text-2xl">
          {formatPrice(product.price)}
        </p>

        <ul className="flex flex-col gap-1 text-xs text-[#6b7280] sm:text-sm">
          {product.specs.slice(0, 3).map((spec, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="size-1.5 shrink-0 rounded-full bg-[#2563eb]" />
              <span className="truncate">{spec}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} size={14} />
          <span className="text-sm font-medium text-[#374151]">
            {product.rating}/5
          </span>
        </div>

        <p className="text-xs text-[#6b7280] line-clamp-2 sm:text-sm">
          {product.excerpt}
        </p>

        <label className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5">
          <Checkbox
            checked={isCompareSelected}
            onCheckedChange={(checked) => onCompareChange(checked as boolean)}
            className="border-[#e5e7eb]"
          />
          <span className="text-xs text-[#6b7280] sm:text-sm">
            {isCompareSelected ? "Added to Compare" : "Add to Compare"}
          </span>
        </label>

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button
            className="h-9 flex-1 bg-[#2563eb] text-sm text-white hover:bg-[#1d4ed8]"
            asChild
          >
            <Link href={`/review/${product.slug}`}>Read Review</Link>
          </Button>
          <Button
            variant="ghost"
            className="h-9 flex-1 text-sm text-[#f97316] hover:bg-[#f97316]/10 bg-transparent"
          >
            Check Price
          </Button>
        </div>
      </div>
    </article>
  )
}

// Article Card component
function ArticleResultCard({ article }: { article: (typeof articles)[0] }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#f8fafc] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-gray-100">
        <Image
          src={article.image || "/placeholder.svg"}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 bg-[#6b7280] text-white">
          Article
        </Badge>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-base font-semibold text-[#1f2937] line-clamp-2 sm:text-lg">
          {article.title}
        </h3>

        <p className="text-xs text-[#6b7280] line-clamp-3 sm:text-sm">
          {article.excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6b7280] sm:gap-3 sm:text-sm">
          <span className="flex items-center gap-1">
            <User className="size-3.5" />
            {article.author}
          </span>
          <span className="hidden sm:inline">|</span>
          <span>{article.date}</span>
        </div>

        <div className="flex items-center gap-1 text-xs text-[#6b7280]">
          <Clock className="size-3.5" />
          {article.readTime}
        </div>

        <div className="mt-auto pt-2">
          <Button
            variant="outline"
            className="h-9 w-full border-[#2563eb] text-sm text-[#2563eb] hover:bg-[#2563eb] hover:text-white bg-transparent"
            asChild
          >
            <Link href={`/article/${article.slug}`}>Read More</Link>
          </Button>
        </div>
      </div>
    </article>
  )
}

// Loading skeleton
function LoadingSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-4">
          <Skeleton className="mb-4 aspect-video w-full rounded-lg" />
          <Skeleton className="mb-2 h-5 w-3/4" />
          <Skeleton className="mb-2 h-6 w-1/3" />
          <Skeleton className="mb-1 h-4 w-full" />
          <Skeleton className="mb-1 h-4 w-5/6" />
          <Skeleton className="mb-4 h-4 w-4/6" />
          <div className="flex gap-2">
            <Skeleton className="h-9 flex-1" />
            <Skeleton className="h-9 flex-1" />
          </div>
        </div>
      ))}
    </div>
  )
}

// No results state
function NoResultsState({
  query,
  onClearSearch,
}: {
  query: string
  onClearSearch: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-12 text-center sm:py-16">
      <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-[#f8fafc] sm:mb-6 sm:size-24">
        <Search className="size-8 text-[#9ca3af] sm:size-12" />
      </div>
      <h2 className="mb-2 text-xl font-bold text-[#1f2937] sm:text-2xl">
        No Results Found
      </h2>
      <p className="mb-4 max-w-md text-sm text-[#6b7280] sm:mb-6 sm:text-base">
        We couldn&apos;t find anything matching &quot;{query}&quot;
      </p>

      <div className="mb-6 text-left">
        <p className="mb-2 text-sm font-medium text-[#374151]">Suggestions:</p>
        <ul className="space-y-1 text-sm text-[#6b7280]">
          <li>Check your spelling</li>
          <li>Try different keywords</li>
          <li>Use more general terms</li>
        </ul>
      </div>

      <div className="mb-6">
        <p className="mb-3 text-sm font-medium text-[#374151]">Try searching for:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {["best camera phones", "budget smartphones", "phones under 25000"].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                // Would update search query
              }}
              className="rounded-full border border-[#e5e7eb] px-3 py-1.5 text-sm text-[#374151] transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      <Button
        onClick={onClearSearch}
        className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
        asChild
      >
        <Link href="/phones">Browse All Products</Link>
      </Button>
    </div>
  )
}

// Main search content component
function SearchContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const initialQuery = searchParams.get("q") || ""
  const initialType = searchParams.get("type") || "all"

  const [query, setQuery] = useState(initialQuery)
  const [inputValue, setInputValue] = useState(initialQuery)
  const [activeTab, setActiveTab] = useState(initialType)
  const [loading, setLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedPriceRange, setSelectedPriceRange] = useState<typeof priceRanges[0] | null>(null)
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState("relevance")
  const [compareProducts, setCompareProducts] = useState<number[]>([])
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  // Filter and sort results
  const filteredResults = useMemo(() => {
    let products = [...allProducts]
    let articles = [...articles]

    // Filter by query
    if (query) {
      const q = query.toLowerCase()
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.specs.some((s) => s.toLowerCase().includes(q))
      )
      articles = articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q)
      )
    }

    // Filter by price
    if (selectedPriceRange) {
      products = products.filter(
        (p) => p.price >= selectedPriceRange.min && p.price <= selectedPriceRange.max
      )
    }

    // Filter by brands
    if (selectedBrands.length > 0) {
      products = products.filter((p) =>
        selectedBrands.some((brand) => p.name.toLowerCase().includes(brand.toLowerCase()))
      )
    }

    // Filter by rating
    if (selectedRating) {
      products = products.filter((p) => p.rating >= selectedRating)
    }

    // Sort products
    switch (sortBy) {
      case "price-asc":
        products.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        products.sort((a, b) => b.price - a.price)
        break
      case "rating":
        products.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        products.reverse()
        break
    }

    return { products, articles }
  }, [query, selectedPriceRange, selectedBrands, selectedRating, sortBy])

  // Get results based on active tab
  const displayResults = useMemo(() => {
    switch (activeTab) {
      case "products":
        return { products: filteredResults.products, articles: [] }
      case "articles":
        return { products: [], articles: filteredResults.articles }
      default:
        return filteredResults
    }
  }, [activeTab, filteredResults])

  // Count for tabs
  const counts = {
    all: filteredResults.products.length + filteredResults.articles.length,
    products: filteredResults.products.length,
    articles: filteredResults.articles.length,
  }

  // Active filters
  const activeFilters = [
    ...(selectedPriceRange ? [{ label: selectedPriceRange.label, clear: () => setSelectedPriceRange(null) }] : []),
    ...selectedBrands.map((brand) => ({
      label: brand,
      clear: () => setSelectedBrands((prev) => prev.filter((b) => b !== brand)),
    })),
    ...(selectedRating ? [{ label: `${selectedRating}+ Stars`, clear: () => setSelectedRating(null) }] : []),
  ]

  const clearAllFilters = () => {
    setSelectedPriceRange(null)
    setSelectedBrands([])
    setSelectedRating(null)
  }

  const toggleCompare = (productId: number, checked: boolean) => {
    if (checked && compareProducts.length < 3) {
      setCompareProducts((prev) => [...prev, productId])
    } else if (!checked) {
      setCompareProducts((prev) => prev.filter((id) => id !== productId))
    }
  }

  // Simulate search
  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return

    setLoading(true)
    setQuery(searchQuery)
    setShowSuggestions(false)

    // Update URL
    router.push(`/search?q=${encodeURIComponent(searchQuery)}`)

    // Simulate API delay
    setTimeout(() => {
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-1 text-xs text-[#6b7280] sm:mb-6 sm:gap-2 sm:text-sm">
          <Link href="/" className="text-[#2563eb] hover:underline">
            Home
          </Link>
          <ChevronRight className="size-3 sm:size-4" />
          <span className="text-[#374151]">Search</span>
          {query && (
            <>
              <ChevronRight className="size-3 sm:size-4" />
              <span className="truncate text-[#374151]">&quot;{query}&quot;</span>
            </>
          )}
        </nav>

        {/* Search Bar */}
        <div className="mx-auto mb-6 max-w-3xl sm:mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#9ca3af] sm:size-6" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value)
                setShowSuggestions(true)
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch(inputValue)
                }
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="Search for products, reviews, brands..."
              className="h-12 w-full rounded-xl border border-[#e5e7eb] bg-white py-3 pl-11 pr-10 text-base transition-all focus:border-[#2563eb] focus:shadow-[0_4px_12px_rgba(37,99,235,0.1)] focus:outline-none sm:h-14 sm:pl-14 sm:pr-12 sm:text-lg"
            />
            {inputValue && (
              <button
                type="button"
                onClick={() => {
                  setInputValue("")
                  setQuery("")
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#9ca3af] hover:bg-gray-100 hover:text-[#374151]"
              >
                <X className="size-4 sm:size-5" />
              </button>
            )}

            {/* Search Suggestions Dropdown */}
            {showSuggestions && !query && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-xl border border-[#e5e7eb] bg-white shadow-lg">
                <div className="p-3">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#6b7280]">
                    <TrendingUp className="size-3.5" />
                    Popular Searches
                  </p>
                  <ul className="space-y-1">
                    {popularSearches.map((term) => (
                      <li key={term}>
                        <button
                          type="button"
                          onClick={() => {
                            setInputValue(term)
                            handleSearch(term)
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-[#374151] transition-colors hover:bg-[#f8fafc]"
                        >
                          <Search className="size-4 text-[#9ca3af]" />
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Search Summary */}
        {query && (
          <div className="mb-4 sm:mb-6">
            <p className="text-sm text-[#6b7280] sm:text-base">
              Showing <span className="font-semibold text-[#374151]">{counts.all}</span> results for{" "}
              <span className="font-semibold text-[#374151]">&quot;{query}&quot;</span>
            </p>

            {/* Active Filters */}
            {activeFilters.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-sm text-[#6b7280]">Filtered by:</span>
                {activeFilters.map((filter, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={filter.clear}
                    className={cn(
                      "flex items-center gap-1 rounded-full bg-[#eff6ff] px-3 py-1 text-sm text-[#2563eb] transition-colors hover:bg-[#dbeafe]"
                    )}
                  >
                    {filter.label}
                    <X className="size-3.5" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-sm text-[#6b7280] underline hover:text-[#374151]"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tabs */}
        {query && (
          <div className="mb-4 overflow-x-auto scrollbar-hide sm:mb-6">
            <div className="flex gap-4 border-b border-[#e5e7eb] sm:gap-8">
              {[
                { id: "all", label: "All", count: counts.all },
                { id: "products", label: "Products", count: counts.products },
                { id: "articles", label: "Articles", count: counts.articles },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative whitespace-nowrap pb-3 text-sm font-medium transition-colors sm:text-base",
                    activeTab === tab.id
                      ? "text-[#2563eb]"
                      : "text-[#6b7280] hover:text-[#374151]"
                  )}
                >
                  {tab.label} ({tab.count})
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563eb]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Filter & Sort Bar */}
        {query && counts.all > 0 && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            {/* Desktop Filters */}
            <div className="hidden items-center gap-3 lg:flex">
              {/* Price Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="gap-2 border-[#e5e7eb] text-[#374151] bg-transparent"
                  >
                    Price
                    <ChevronDown className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {priceRanges.map((range) => (
                    <DropdownMenuItem
                      key={range.label}
                      onClick={() => setSelectedPriceRange(range)}
                      className={cn(
                        selectedPriceRange?.label === range.label && "bg-[#eff6ff] text-[#2563eb]"
                      )}
                    >
                      {range.label}
                      {selectedPriceRange?.label === range.label && (
                        <Check className="ml-auto size-4" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Brand Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="gap-2 border-[#e5e7eb] text-[#374151] bg-transparent"
                  >
                    Brand
                    <ChevronDown className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {brands.map((brand) => (
                    <DropdownMenuItem
                      key={brand}
                      onClick={() => {
                        setSelectedBrands((prev) =>
                          prev.includes(brand)
                            ? prev.filter((b) => b !== brand)
                            : [...prev, brand]
                        )
                      }}
                      className={cn(
                        selectedBrands.includes(brand) && "bg-[#eff6ff] text-[#2563eb]"
                      )}
                    >
                      {brand}
                      {selectedBrands.includes(brand) && (
                        <Check className="ml-auto size-4" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Rating Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="gap-2 border-[#e5e7eb] text-[#374151] bg-transparent"
                  >
                    Rating
                    <ChevronDown className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {[4, 3, 2].map((rating) => (
                    <DropdownMenuItem
                      key={rating}
                      onClick={() => setSelectedRating(rating)}
                      className={cn(
                        selectedRating === rating && "bg-[#eff6ff] text-[#2563eb]"
                      )}
                    >
                      {rating}+ Stars
                      {selectedRating === rating && (
                        <Check className="ml-auto size-4" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Filter Button */}
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  className="gap-2 border-[#e5e7eb] text-[#374151] lg:hidden bg-transparent"
                >
                  <Filter className="size-4" />
                  Filters
                  {activeFilters.length > 0 && (
                    <Badge className="ml-1 size-5 rounded-full bg-[#2563eb] p-0 text-xs text-white">
                      {activeFilters.length}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  {/* Price */}
                  <div>
                    <h4 className="mb-3 font-semibold text-[#1f2937]">Price Range</h4>
                    <div className="space-y-2">
                      {priceRanges.map((range) => (
                        <label
                          key={range.label}
                          className="flex cursor-pointer items-center gap-2"
                        >
                          <Checkbox
                            checked={selectedPriceRange?.label === range.label}
                            onCheckedChange={(checked) =>
                              setSelectedPriceRange(checked ? range : null)
                            }
                          />
                          <span className="text-sm text-[#374151]">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Brand */}
                  <div>
                    <h4 className="mb-3 font-semibold text-[#1f2937]">Brand</h4>
                    <div className="space-y-2">
                      {brands.map((brand) => (
                        <label
                          key={brand}
                          className="flex cursor-pointer items-center gap-2"
                        >
                          <Checkbox
                            checked={selectedBrands.includes(brand)}
                            onCheckedChange={(checked) => {
                              setSelectedBrands((prev) =>
                                checked
                                  ? [...prev, brand]
                                  : prev.filter((b) => b !== brand)
                              )
                            }}
                          />
                          <span className="text-sm text-[#374151]">{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <h4 className="mb-3 font-semibold text-[#1f2937]">Rating</h4>
                    <div className="space-y-2">
                      {[4, 3, 2].map((rating) => (
                        <label
                          key={rating}
                          className="flex cursor-pointer items-center gap-2"
                        >
                          <Checkbox
                            checked={selectedRating === rating}
                            onCheckedChange={(checked) =>
                              setSelectedRating(checked ? rating : null)
                            }
                          />
                          <span className="text-sm text-[#374151]">{rating}+ Stars</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={clearAllFilters}
                  >
                    Clear All
                  </Button>
                  <Button
                    className="flex-1 bg-[#2563eb] text-white"
                    onClick={() => setMobileFiltersOpen(false)}
                  >
                    Apply
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            {/* Sort Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="gap-2 border-[#e5e7eb] text-[#374151] bg-transparent"
                >
                  <SlidersHorizontal className="size-4" />
                  <span className="hidden sm:inline">Sort:</span>{" "}
                  {sortOptions.find((o) => o.value === sortBy)?.label}
                  <ChevronDown className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {sortOptions.map((option) => (
                  <DropdownMenuItem
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={cn(sortBy === option.value && "bg-[#eff6ff] text-[#2563eb]")}
                  >
                    {option.label}
                    {sortBy === option.value && <Check className="ml-auto size-4" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}

        {/* Results Grid */}
        {loading ? (
          <LoadingSkeleton />
        ) : !query ? (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center sm:py-16">
            <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-[#f8fafc] sm:mb-6 sm:size-24">
              <Search className="size-8 text-[#9ca3af] sm:size-12" />
            </div>
            <h2 className="mb-2 text-xl font-bold text-[#1f2937] sm:text-2xl">
              Search Products & Reviews
            </h2>
            <p className="mb-6 max-w-md text-sm text-[#6b7280] sm:text-base">
              Find the perfect phone by searching for products, brands, features, or price ranges.
            </p>

            <div>
              <p className="mb-3 flex items-center justify-center gap-2 text-sm font-medium text-[#374151]">
                <TrendingUp className="size-4" />
                Popular Searches
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {popularSearches.slice(0, 4).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setInputValue(term)
                      handleSearch(term)
                    }}
                    className="rounded-full border border-[#e5e7eb] px-3 py-1.5 text-sm text-[#374151] transition-colors hover:border-[#2563eb] hover:bg-[#eff6ff] hover:text-[#2563eb]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : counts.all === 0 ? (
          <NoResultsState query={query} onClearSearch={() => setQuery("")} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {/* Mix products and articles based on relevance */}
            {displayResults.products.map((product) => (
              <ProductResultCard
                key={`product-${product.id}`}
                product={product}
                isCompareSelected={compareProducts.includes(product.id)}
                onCompareChange={(checked) => toggleCompare(product.id, checked)}
              />
            ))}
            {displayResults.articles.map((article) => (
              <ArticleResultCard key={`article-${article.id}`} article={article} />
            ))}
          </div>
        )}

        {/* Related Searches */}
        {query && counts.all > 0 && (
          <section className="mt-8 sm:mt-12">
            <h3 className="mb-4 text-lg font-semibold text-[#1f2937]">
              Related Searches
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {relatedSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setInputValue(term)
                    handleSearch(term)
                  }}
                  className="rounded-full bg-[#f8fafc] px-3 py-1.5 text-sm text-[#374151] transition-colors hover:bg-[#eff6ff] hover:text-[#2563eb] sm:px-4 sm:py-2"
                >
                  {term}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Pagination */}
        {query && counts.all > 12 && (
          <nav className="mt-8 flex items-center justify-center gap-2 sm:mt-12">
            <Button
              variant="outline"
              size="sm"
              disabled
              className="gap-1 bg-transparent"
            >
              Previous
            </Button>
            <Button
              size="sm"
              className="size-9 bg-[#2563eb] p-0 text-white hover:bg-[#1d4ed8]"
            >
              1
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="size-9 p-0 bg-transparent"
            >
              2
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1 bg-transparent"
            >
              Next
            </Button>
          </nav>
        )}

        {/* Compare Bar */}
        {compareProducts.length > 0 && (
          <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e5e7eb] bg-white p-4 shadow-lg">
            <div className="mx-auto flex max-w-7xl items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-[#374151]">
                  {compareProducts.length} product{compareProducts.length > 1 ? "s" : ""} selected
                </span>
                <button
                  type="button"
                  onClick={() => setCompareProducts([])}
                  className="text-sm text-[#6b7280] underline hover:text-[#374151]"
                >
                  Clear
                </button>
              </div>
              <Button
                disabled={compareProducts.length < 2}
                className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
                asChild
              >
                <Link
                  href={`/compare?products=${allProducts
                    .filter((p) => compareProducts.includes(p.id))
                    .map((p) => p.slug)
                    .join(",")}`}
                >
                  Compare Now
                </Link>
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

// Main page with Suspense
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="size-8 animate-spin text-[#2563eb]" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  )
}
