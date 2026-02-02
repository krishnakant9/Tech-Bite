"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  X,
  Filter,
  SlidersHorizontal,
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

// Sample product data
const allProducts = [
  {
    id: "samsung-m54",
    image: "/images/samsung-galaxy-m54.jpg",
    name: "Samsung Galaxy M54 5G",
    category: "Smartphones",
    price: 23999,
    specs: ["Snapdragon 7 Gen 2", "8GB RAM / 128GB Storage", "6000mAh Battery"],
    rating: 4.5,
    excerpt: "Exceptional value with powerful processor and stunning display.",
    dealBadge: "best-value" as const,
    brand: "Samsung",
    features: ["5G", "AMOLED Display", "Fast Charging"],
  },
  {
    id: "oneplus-nord-ce4",
    image: "/images/nothing-phone-2a.jpg",
    name: "OnePlus Nord CE 4 Lite",
    category: "Smartphones",
    price: 19999,
    specs: ["Snapdragon 695", "8GB RAM / 128GB Storage", "5500mAh Battery"],
    rating: 4.2,
    excerpt: "Solid mid-range contender with clean OxygenOS experience.",
    dealBadge: "budget-king" as const,
    brand: "OnePlus",
    features: ["5G", "Fast Charging"],
  },
  {
    id: "realme-12pro",
    image: "/images/realme-12-pro-plus.jpg",
    name: "Realme 12 Pro+ 5G",
    category: "Smartphones",
    price: 29999,
    specs: ["Snapdragon 7s Gen 2", "12GB RAM / 256GB Storage", "Periscope Lens"],
    rating: 4.7,
    excerpt: "Flagship-level camera capabilities at mid-range price.",
    dealBadge: "editor-choice" as const,
    brand: "Realme",
    features: ["5G", "AMOLED Display", "Fast Charging", "High Refresh Rate"],
  },
  {
    id: "nothing-phone-2a",
    image: "/images/nothing-phone-2a.jpg",
    name: "Nothing Phone 2a",
    category: "Smartphones",
    price: 21999,
    specs: ["MediaTek Dimensity 7200", "8GB RAM / 128GB Storage", "Glyph Interface"],
    rating: 4.3,
    excerpt: "Unique design meets solid performance with signature Glyph.",
    dealBadge: "top-pick" as const,
    brand: "Nothing",
    features: ["5G", "AMOLED Display"],
  },
  {
    id: "motorola-edge-50",
    image: "/images/samsung-galaxy-m54.jpg",
    name: "Motorola Edge 50 Fusion",
    category: "Smartphones",
    price: 24999,
    specs: ["Snapdragon 7s Gen 2", "8GB RAM / 128GB Storage", "68W Charging"],
    rating: 4.4,
    excerpt: "Clean Android experience with excellent build quality.",
    dealBadge: null,
    brand: "Motorola",
    features: ["5G", "AMOLED Display", "Fast Charging"],
  },
  {
    id: "xiaomi-note-13",
    image: "/images/realme-12-pro-plus.jpg",
    name: "Xiaomi Redmi Note 13 Pro",
    category: "Smartphones",
    price: 22999,
    specs: ["MediaTek Dimensity 7200", "8GB RAM / 256GB Storage", "200MP Camera"],
    rating: 4.1,
    excerpt: "Incredible camera specs at an aggressive price point.",
    dealBadge: null,
    brand: "Xiaomi",
    features: ["5G", "AMOLED Display", "Fast Charging"],
  },
  {
    id: "samsung-a35",
    image: "/images/samsung-galaxy-m54.jpg",
    name: "Samsung Galaxy A35 5G",
    category: "Smartphones",
    price: 27999,
    specs: ["Exynos 1380", "8GB RAM / 128GB Storage", "5000mAh Battery"],
    rating: 4.6,
    excerpt: "Premium Samsung experience with excellent software support.",
    dealBadge: null,
    brand: "Samsung",
    features: ["5G", "AMOLED Display", "Fast Charging"],
  },
  {
    id: "oneplus-nord-3",
    image: "/images/nothing-phone-2a.jpg",
    name: "OnePlus Nord 3 5G",
    category: "Smartphones",
    price: 28999,
    specs: ["MediaTek Dimensity 9000", "8GB RAM / 128GB Storage", "80W SUPERVOOC"],
    rating: 4.5,
    excerpt: "Flagship-class performance at mid-range pricing.",
    dealBadge: null,
    brand: "OnePlus",
    features: ["5G", "AMOLED Display", "Fast Charging", "High Refresh Rate"],
  },
  {
    id: "realme-gt-6t",
    image: "/images/realme-12-pro-plus.jpg",
    name: "Realme GT 6T",
    category: "Smartphones",
    price: 26999,
    specs: ["Snapdragon 7+ Gen 3", "8GB RAM / 128GB Storage", "120W Charging"],
    rating: 4.3,
    excerpt: "Speed demon with ultra-fast charging capabilities.",
    dealBadge: null,
    brand: "Realme",
    features: ["5G", "AMOLED Display", "Fast Charging", "High Refresh Rate"],
  },
  {
    id: "nothing-phone-2",
    image: "/images/nothing-phone-2a.jpg",
    name: "Nothing Phone 2",
    category: "Smartphones",
    price: 32999,
    specs: ["Snapdragon 8+ Gen 1", "12GB RAM / 256GB Storage", "Glyph Interface 2.0"],
    rating: 4.8,
    excerpt: "The ultimate Nothing experience with flagship specs.",
    dealBadge: "editor-choice" as const,
    brand: "Nothing",
    features: ["5G", "AMOLED Display", "Fast Charging", "High Refresh Rate"],
  },
  {
    id: "motorola-g84",
    image: "/images/samsung-galaxy-m54.jpg",
    name: "Motorola Moto G84 5G",
    category: "Smartphones",
    price: 17999,
    specs: ["Snapdragon 695", "8GB RAM / 128GB Storage", "5000mAh Battery"],
    rating: 4.2,
    excerpt: "Budget-friendly with premium features and clean software.",
    dealBadge: "budget-king" as const,
    brand: "Motorola",
    features: ["5G", "Fast Charging"],
  },
  {
    id: "xiaomi-14-civi",
    image: "/images/realme-12-pro-plus.jpg",
    name: "Xiaomi 14 Civi",
    category: "Smartphones",
    price: 35999,
    specs: ["Snapdragon 8s Gen 3", "12GB RAM / 256GB Storage", "Leica Camera"],
    rating: 4.5,
    excerpt: "Premium design with Leica-tuned cameras for photography lovers.",
    dealBadge: null,
    brand: "Xiaomi",
    features: ["5G", "AMOLED Display", "Fast Charging", "High Refresh Rate"],
  },
]

const priceRanges = [
  { label: "Under ₹15,000", value: "0-15000", min: 0, max: 15000 },
  { label: "₹15,000 - ₹20,000", value: "15000-20000", min: 15000, max: 20000 },
  { label: "₹20,000 - ₹25,000", value: "20000-25000", min: 20000, max: 25000 },
  { label: "₹25,000 - ₹30,000", value: "25000-30000", min: 25000, max: 30000 },
  { label: "Above ₹30,000", value: "30000-999999", min: 30000, max: 999999 },
]

const brands = ["Samsung", "OnePlus", "Realme", "Nothing", "Motorola", "Xiaomi"]

const ratingOptions = [
  { label: "4+ stars", value: 4 },
  { label: "3.5+ stars", value: 3.5 },
  { label: "3+ stars", value: 3 },
]

const featureOptions = ["5G", "AMOLED Display", "Fast Charging", "High Refresh Rate"]

const sortOptions = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Price: High to Low", value: "price-high" },
  { label: "Rating: High to Low", value: "rating-high" },
  { label: "Most Popular", value: "popular" },
]

const ITEMS_PER_PAGE = 6

interface FilterState {
  priceRanges: string[]
  brands: string[]
  minRating: number | null
  features: string[]
}

export default function PhonesPage() {
  const [filters, setFilters] = useState<FilterState>({
    priceRanges: [],
    brands: [],
    minRating: null,
    features: [],
  })
  const [sortBy, setSortBy] = useState("newest")
  const [currentPage, setCurrentPage] = useState(1)
  const [compareList, setCompareList] = useState<string[]>([])
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const router = useRouter()

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...allProducts]

    // Price filter
    if (filters.priceRanges.length > 0) {
      result = result.filter((product) => {
        return filters.priceRanges.some((range) => {
          const priceRange = priceRanges.find((r) => r.value === range)
          if (!priceRange) return false
          return product.price >= priceRange.min && product.price <= priceRange.max
        })
      })
    }

    // Brand filter
    if (filters.brands.length > 0) {
      result = result.filter((product) => filters.brands.includes(product.brand))
    }

    // Rating filter
    if (filters.minRating !== null) {
      result = result.filter((product) => product.rating >= filters.minRating!)
    }

    // Features filter
    if (filters.features.length > 0) {
      result = result.filter((product) =>
        filters.features.every((feature) => product.features.includes(feature))
      )
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating-high":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "popular":
        result.sort((a, b) => b.rating - a.rating)
        break
      default:
        // newest - keep original order
        break
    }

    return result
  }, [filters, sortBy])

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  // Active filters count
  const activeFiltersCount =
    filters.priceRanges.length +
    filters.brands.length +
    (filters.minRating !== null ? 1 : 0) +
    filters.features.length

  const clearAllFilters = () => {
    setFilters({
      priceRanges: [],
      brands: [],
      minRating: null,
      features: [],
    })
    setCurrentPage(1)
  }

  const removeFilter = (type: keyof FilterState, value?: string | number) => {
    setFilters((prev) => {
      const newFilters = { ...prev }
      if (type === "minRating") {
        newFilters.minRating = null
      } else if (value !== undefined && Array.isArray(newFilters[type])) {
        ;(newFilters[type] as string[]) = (newFilters[type] as string[]).filter(
          (v) => v !== value
        )
      }
      return newFilters
    })
    setCurrentPage(1)
  }

  const handleCompareChange = (productId: string, checked: boolean) => {
    if (checked && compareList.length < 2) {
      setCompareList((prev) => [...prev, productId])
    } else if (!checked) {
      setCompareList((prev) => prev.filter((id) => id !== productId))
    }
  }

  // Pagination component
  const renderPagination = () => {
    if (totalPages <= 1) return null

    const pages: (number | string)[] = []
    const maxVisiblePages = 7

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages)
      }
    }

    return (
      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="h-10 px-3 bg-transparent"
        >
          <ChevronLeft className="size-4 mr-1" />
          Previous
        </Button>

        <div className="hidden sm:flex items-center gap-1">
          {pages.map((page, index) =>
            page === "..." ? (
              <span key={`ellipsis-${index}`} className="px-2 text-[#6b7280]">
                ...
              </span>
            ) : (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page as number)}
                className={cn(
                  "size-10",
                  currentPage === page
                    ? "bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
                    : "bg-white text-[#374151] hover:bg-[#eff6ff] hover:text-[#2563eb] bg-transparent"
                )}
              >
                {page}
              </Button>
            )
          )}
        </div>

        <span className="sm:hidden text-sm text-[#6b7280]">
          Page {currentPage} of {totalPages}
        </span>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="h-10 px-3 bg-transparent"
        >
          Next
          <ChevronRight className="size-4 ml-1" />
        </Button>
      </div>
    )
  }

  // Mobile filter content
  const FilterContent = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h4 className="mb-3 font-semibold text-[#1f2937]">Price Range</h4>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <label
              key={range.value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.priceRanges.includes(range.value)}
                onChange={(e) => {
                  setFilters((prev) => ({
                    ...prev,
                    priceRanges: e.target.checked
                      ? [...prev.priceRanges, range.value]
                      : prev.priceRanges.filter((r) => r !== range.value),
                  }))
                  setCurrentPage(1)
                }}
                className="size-4 rounded border-[#d1d5db] text-[#2563eb] focus:ring-[#2563eb]"
              />
              <span className="text-sm text-[#374151]">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h4 className="mb-3 font-semibold text-[#1f2937]">Brand</h4>
        <div className="space-y-2">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={(e) => {
                  setFilters((prev) => ({
                    ...prev,
                    brands: e.target.checked
                      ? [...prev.brands, brand]
                      : prev.brands.filter((b) => b !== brand),
                  }))
                  setCurrentPage(1)
                }}
                className="size-4 rounded border-[#d1d5db] text-[#2563eb] focus:ring-[#2563eb]"
              />
              <span className="text-sm text-[#374151]">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="mb-3 font-semibold text-[#1f2937]">Minimum Rating</h4>
        <div className="space-y-2">
          {ratingOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === option.value}
                onChange={() => {
                  setFilters((prev) => ({ ...prev, minRating: option.value }))
                  setCurrentPage(1)
                }}
                className="size-4 border-[#d1d5db] text-[#2563eb] focus:ring-[#2563eb]"
              />
              <span className="text-sm text-[#374151]">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Features */}
      <div>
        <h4 className="mb-3 font-semibold text-[#1f2937]">Features</h4>
        <div className="flex flex-wrap gap-2">
          {featureOptions.map((feature) => (
            <button
              key={feature}
              type="button"
              onClick={() => {
                setFilters((prev) => ({
                  ...prev,
                  features: prev.features.includes(feature)
                    ? prev.features.filter((f) => f !== feature)
                    : [...prev.features, feature],
                }))
                setCurrentPage(1)
              }}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                filters.features.includes(feature)
                  ? "bg-[#2563eb] text-white"
                  : "bg-[#f3f4f6] text-[#374151] hover:bg-[#e5e7eb]"
              )}
            >
              {feature}
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <nav className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-[#6b7280]">
          <Link href="/" className="text-[#2563eb] hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#374151]">Smartphones</span>
        </div>
      </nav>

      {/* Page Header */}
      <header className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-[#1f2937] md:text-5xl">Smartphones</h1>
        <p className="mt-2 text-lg text-[#6b7280]">
          Expert reviews of the best budget smartphones
        </p>
        <p className="mt-1 text-sm text-[#9ca3af]">
          Showing {filteredProducts.length} products
        </p>
      </header>

      {/* Filters & Sort Bar */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#e5e7eb] bg-white p-4">
          {/* Mobile Filter Button */}
          <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="lg:hidden bg-transparent"
              >
                <Filter className="size-4 mr-2" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge className="ml-2 bg-[#2563eb] text-white">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6 overflow-y-auto pr-2" style={{ maxHeight: "calc(100vh - 180px)" }}>
                <FilterContent />
              </div>
              <SheetFooter className="mt-6">
                <SheetClose asChild>
                  <Button variant="outline" onClick={clearAllFilters} className="bg-transparent">
                    Clear All
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]">
                    Apply Filters
                  </Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          {/* Desktop Filters */}
          <div className="hidden lg:flex items-center gap-3">
            <SlidersHorizontal className="size-4 text-[#6b7280]" />

            {/* Price Range Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-transparent">
                  Price Range
                  <ChevronDown className="ml-2 size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>Select Price Range</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {priceRanges.map((range) => (
                  <DropdownMenuCheckboxItem
                    key={range.value}
                    checked={filters.priceRanges.includes(range.value)}
                    onCheckedChange={(checked) => {
                      setFilters((prev) => ({
                        ...prev,
                        priceRanges: checked
                          ? [...prev.priceRanges, range.value]
                          : prev.priceRanges.filter((r) => r !== range.value),
                      }))
                      setCurrentPage(1)
                    }}
                  >
                    {range.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Brand Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-transparent">
                  Brand
                  <ChevronDown className="ml-2 size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuLabel>Select Brands</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {brands.map((brand) => (
                  <DropdownMenuCheckboxItem
                    key={brand}
                    checked={filters.brands.includes(brand)}
                    onCheckedChange={(checked) => {
                      setFilters((prev) => ({
                        ...prev,
                        brands: checked
                          ? [...prev.brands, brand]
                          : prev.brands.filter((b) => b !== brand),
                      }))
                      setCurrentPage(1)
                    }}
                  >
                    {brand}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Rating Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-transparent">
                  Rating
                  <ChevronDown className="ml-2 size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-40">
                <DropdownMenuLabel>Minimum Rating</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup
                  value={filters.minRating?.toString() || ""}
                  onValueChange={(value) => {
                    setFilters((prev) => ({
                      ...prev,
                      minRating: value ? parseFloat(value) : null,
                    }))
                    setCurrentPage(1)
                  }}
                >
                  {ratingOptions.map((option) => (
                    <DropdownMenuRadioItem
                      key={option.value}
                      value={option.value.toString()}
                    >
                      {option.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Feature Pills */}
            <div className="hidden xl:flex items-center gap-2 border-l border-[#e5e7eb] pl-3">
              {featureOptions.map((feature) => (
                <button
                  key={feature}
                  type="button"
                  onClick={() => {
                    setFilters((prev) => ({
                      ...prev,
                      features: prev.features.includes(feature)
                        ? prev.features.filter((f) => f !== feature)
                        : [...prev.features, feature],
                    }))
                    setCurrentPage(1)
                  }}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    filters.features.includes(feature)
                      ? "bg-[#2563eb] text-white"
                      : "bg-[#f3f4f6] text-[#374151] hover:bg-[#e5e7eb]"
                  )}
                >
                  {feature}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="ml-auto bg-transparent">
                Sort: {sortOptions.find((o) => o.value === sortBy)?.label}
                <ChevronDown className="ml-2 size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
                {sortOptions.map((option) => (
                  <DropdownMenuRadioItem key={option.value} value={option.value}>
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-[#6b7280]">Active filters:</span>
            {filters.priceRanges.map((range) => (
              <Badge
                key={range}
                variant="secondary"
                className="bg-[#eff6ff] text-[#2563eb] hover:bg-[#dbeafe] cursor-pointer"
                onClick={() => removeFilter("priceRanges", range)}
              >
                {priceRanges.find((r) => r.value === range)?.label}
                <X className="ml-1 size-3" />
              </Badge>
            ))}
            {filters.brands.map((brand) => (
              <Badge
                key={brand}
                variant="secondary"
                className="bg-[#eff6ff] text-[#2563eb] hover:bg-[#dbeafe] cursor-pointer"
                onClick={() => removeFilter("brands", brand)}
              >
                {brand}
                <X className="ml-1 size-3" />
              </Badge>
            ))}
            {filters.minRating !== null && (
              <Badge
                variant="secondary"
                className="bg-[#eff6ff] text-[#2563eb] hover:bg-[#dbeafe] cursor-pointer"
                onClick={() => removeFilter("minRating")}
              >
                {ratingOptions.find((o) => o.value === filters.minRating)?.label}
                <X className="ml-1 size-3" />
              </Badge>
            )}
            {filters.features.map((feature) => (
              <Badge
                key={feature}
                variant="secondary"
                className="bg-[#eff6ff] text-[#2563eb] hover:bg-[#dbeafe] cursor-pointer"
                onClick={() => removeFilter("features", feature)}
              >
                {feature}
                <X className="ml-1 size-3" />
              </Badge>
            ))}
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-sm text-[#2563eb] hover:underline"
            >
              Clear all
            </button>
          </div>
        )}
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {paginatedProducts.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
            {paginatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                category={product.category}
                price={product.price}
                specs={product.specs}
                rating={product.rating}
                excerpt={product.excerpt}
                dealBadge={product.dealBadge}
                isCompareSelected={compareList.includes(product.id)}
                onCompareChange={(checked) => handleCompareChange(product.id, checked)}
                onReadReview={() => console.log(`Read review: ${product.name}`)}
                onCheckPrice={() => console.log(`Check price: ${product.name}`)}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#e5e7eb] bg-[#f9fafb] py-16 text-center">
            <Filter className="mb-4 size-12 text-[#9ca3af]" />
            <h3 className="mb-2 text-lg font-semibold text-[#374151]">
              No Products Found
            </h3>
            <p className="mb-6 max-w-md text-[#6b7280]">
              Try adjusting your filters or clearing them to see more results.
            </p>
            <Button
              onClick={clearAllFilters}
              className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </section>

      {/* Pagination */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        {renderPagination()}
      </section>

      {/* Compare Bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 border-t border-[#e5e7eb] bg-white/95 backdrop-blur-sm shadow-lg">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm font-medium text-[#374151]">
                  Compare ({compareList.length}/2):
                </span>
                {compareList.map((productId) => {
                  const product = allProducts.find((p) => p.id === productId)
                  return (
                    <Badge
                      key={productId}
                      variant="secondary"
                      className="flex items-center gap-1.5 py-1.5 pl-3 pr-1.5"
                    >
                      <span className="max-w-[120px] truncate text-xs">
                        {product?.name}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCompareList((prev) =>
                            prev.filter((id) => id !== productId)
                          )
                        }
                        className="rounded-full p-0.5 hover:bg-[#e5e7eb] transition-colors"
                      >
                        <X className="size-3.5" />
                      </button>
                    </Badge>
                  )
                })}
              </div>
              <Button
                className="bg-[#2563eb] text-white hover:bg-[#1d4ed8] shrink-0"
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
        </div>
      )}
    </div>
  )
}
