"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ChevronRight,
  ChevronDown,
  X,
  Filter,
  SlidersHorizontal,
  Laptop,
  Headphones,
  Watch,
  Smartphone,
} from "lucide-react"
import { ProductCard } from "@/components/product/ProductCard"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Product, ProductCategory } from "@/lib/data/types"
import { formatPrice } from "@/lib/data"

interface CategoryPageProps {
  category: ProductCategory
  title: string
  description: string
  products: Product[]
  priceRanges: { label: string; min: number; max: number }[]
  brands: string[]
  features: string[]
}

const categoryIcons = {
  smartphones: Smartphone,
  laptops: Laptop,
  earphones: Headphones,
  smartwatches: Watch,
}

export function CategoryPage({
  category,
  title,
  description,
  products,
  priceRanges,
  brands,
  features,
}: CategoryPageProps) {
  const router = useRouter()
  const [compareList, setCompareList] = useState<string[]>([])
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null)
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<string>("featured")

  const Icon = categoryIcons[category]

  const handleCompareChange = (productId: string, checked: boolean) => {
    if (checked && compareList.length < 2) {
      setCompareList((prev) => [...prev, productId])
    } else if (!checked) {
      setCompareList((prev) => prev.filter((id) => id !== productId))
    }
  }

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Filter by price range
    if (selectedPriceRange) {
      const range = priceRanges.find((r) => r.label === selectedPriceRange)
      if (range) {
        result = result.filter((p) => p.price >= range.min && p.price <= range.max)
      }
    }

    // Filter by brands
    if (selectedBrands.length > 0) {
      result = result.filter((p) => {
        const brandName = p.name.split(" ")[0]
        return selectedBrands.some((brand) => 
          p.name.toLowerCase().includes(brand.toLowerCase())
        )
      })
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        // Keep original order (assuming newest first)
        break
      default:
        // Featured - prioritize products with deal badges
        result.sort((a, b) => (b.dealBadge ? 1 : 0) - (a.dealBadge ? 1 : 0))
    }

    return result
  }, [products, selectedPriceRange, selectedBrands, sortBy, priceRanges])

  const clearFilters = () => {
    setSelectedPriceRange(null)
    setSelectedBrands([])
    setSelectedFeatures([])
  }

  const hasActiveFilters = selectedPriceRange || selectedBrands.length > 0 || selectedFeatures.length > 0

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Breadcrumb */}
      <div className="border-b border-[#e5e7eb] bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-sm sm:px-6 lg:px-8">
          <Link href="/" className="text-[#6b7280] hover:text-[#2563eb]">
            Home
          </Link>
          <ChevronRight className="size-4 text-[#9ca3af]" />
          <span className="font-medium text-[#1f2937]">{title}</span>
        </div>
      </div>

      {/* Header */}
      <div className="border-b border-[#e5e7eb] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl bg-[#eff6ff]">
              <Icon className="size-6 text-[#2563eb]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#1f2937] sm:text-3xl">{title}</h1>
              <p className="mt-1 text-sm text-[#6b7280] sm:text-base">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Filters Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6b7280]">
              {filteredProducts.length} products
            </span>

            {/* Desktop Filters */}
            <div className="hidden items-center gap-2 md:flex">
              {/* Price Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                    Price
                    <ChevronDown className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuLabel>Price Range</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup
                    value={selectedPriceRange || ""}
                    onValueChange={(value) => setSelectedPriceRange(value || null)}
                  >
                    {priceRanges.map((range) => (
                      <DropdownMenuRadioItem key={range.label} value={range.label}>
                        {range.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Brand Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                    Brand
                    <ChevronDown className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuLabel>Brands</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {brands.map((brand) => (
                    <DropdownMenuCheckboxItem
                      key={brand}
                      checked={selectedBrands.includes(brand)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedBrands([...selectedBrands, brand])
                        } else {
                          setSelectedBrands(selectedBrands.filter((b) => b !== brand))
                        }
                      }}
                    >
                      {brand}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1 md:hidden bg-transparent">
                  <Filter className="size-4" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  {/* Price Range */}
                  <div>
                    <h4 className="mb-3 font-medium text-[#1f2937]">Price Range</h4>
                    <div className="space-y-2">
                      {priceRanges.map((range) => (
                        <label key={range.label} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="price"
                            checked={selectedPriceRange === range.label}
                            onChange={() => setSelectedPriceRange(range.label)}
                            className="text-[#2563eb]"
                          />
                          <span className="text-sm">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Brands */}
                  <div>
                    <h4 className="mb-3 font-medium text-[#1f2937]">Brands</h4>
                    <div className="space-y-2">
                      {brands.map((brand) => (
                        <label key={brand} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={selectedBrands.includes(brand)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedBrands([...selectedBrands, brand])
                              } else {
                                setSelectedBrands(selectedBrands.filter((b) => b !== brand))
                              }
                            }}
                            className="text-[#2563eb]"
                          />
                          <span className="text-sm">{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <SheetFooter className="mt-6">
                  <SheetClose asChild>
                    <Button variant="outline" onClick={clearFilters}>
                      Clear All
                    </Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button>Apply Filters</Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="hidden items-center gap-2 md:flex">
                {selectedPriceRange && (
                  <Badge
                    variant="secondary"
                    className="cursor-pointer gap-1"
                    onClick={() => setSelectedPriceRange(null)}
                  >
                    {selectedPriceRange}
                    <X className="size-3" />
                  </Badge>
                )}
                {selectedBrands.map((brand) => (
                  <Badge
                    key={brand}
                    variant="secondary"
                    className="cursor-pointer gap-1"
                    onClick={() => setSelectedBrands(selectedBrands.filter((b) => b !== brand))}
                  >
                    {brand}
                    <X className="size-3" />
                  </Badge>
                ))}
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs">
                  Clear all
                </Button>
              </div>
            )}
          </div>

          {/* Sort */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                <SlidersHorizontal className="size-4" />
                Sort
                <ChevronDown className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
                <DropdownMenuRadioItem value="featured">Featured</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="newest">Newest</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="price-low">Price: Low to High</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="price-high">Price: High to Low</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="rating">Highest Rated</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Product Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              name={product.name}
              category={title}
              price={product.price}
              specs={product.specHighlights}
              rating={product.rating}
              excerpt={product.excerpt}
              dealBadge={product.dealBadge}
              isCompareSelected={compareList.includes(product.slug)}
              onCompareChange={(checked) => handleCompareChange(product.slug, checked)}
              onReadReview={() => router.push(`/review/${product.slug}`)}
              onCheckPrice={() => window.open(`https://www.amazon.in/s?k=${encodeURIComponent(product.name)}`, '_blank')}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="py-12 text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-[#f1f5f9]">
              <Icon className="size-8 text-[#9ca3af]" />
            </div>
            <h3 className="text-lg font-medium text-[#1f2937]">No products found</h3>
            <p className="mt-1 text-sm text-[#6b7280]">
              Try adjusting your filters to find what you&apos;re looking for.
            </p>
            <Button variant="outline" className="mt-4 bg-transparent" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* Compare Bar */}
      {compareList.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e5e7eb] bg-white shadow-lg">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-[#374151]">
                Compare ({compareList.length}/2):
              </span>
              <div className="flex gap-2">
                {compareList.map((slug) => {
                  const product = products.find((p) => p.slug === slug)
                  return (
                    <Badge
                      key={slug}
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      {product?.name.substring(0, 20)}...
                      <button
                        type="button"
                        onClick={() => setCompareList(compareList.filter((s) => s !== slug))}
                      >
                        <X className="size-3" />
                      </button>
                    </Badge>
                  )
                })}
              </div>
            </div>
            <Button
              className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
              disabled={compareList.length < 2}
              onClick={() => {
                if (compareList.length >= 2) {
                  router.push(`/compare?products=${compareList.join(',')}`)
                }
              }}
            >
              Compare Now
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
