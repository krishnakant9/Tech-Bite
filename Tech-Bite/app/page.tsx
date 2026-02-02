"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ProductCard } from "@/components/product/ProductCard"
import { CategoryBar } from "@/components/layout/CategoryBar"
import { Sidebar } from "@/components/layout/Sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

type DealBadge = "best-value" | "top-pick" | "budget-king" | "editor-choice" | null

const sampleProducts = [
  {
    id: "samsung-m54",
    slug: "samsung-galaxy-m54-5g",
    image: "/images/samsung-galaxy-m54.jpg",
    name: "Samsung Galaxy M54 5G",
    category: "Smartphones",
    price: 23999,
    specs: ["Snapdragon 7 Gen 2", "8GB RAM / 128GB Storage", "6000mAh Battery"],
    rating: 4.5,
    excerpt:
      "The Samsung Galaxy M54 5G delivers exceptional value with its powerful processor, stunning display, and marathon battery life. Perfect for budget-conscious users.",
    dealBadge: "best-value" as DealBadge,
  },
  {
    id: "oneplus-nord",
    slug: "oneplus-nord-ce-4",
    image: "/images/nothing-phone-2a.jpg",
    name: "OnePlus Nord CE 4 Lite",
    category: "Smartphones",
    price: 19999,
    specs: ["Snapdragon 695", "8GB RAM / 128GB Storage", "5500mAh Battery"],
    rating: 4.2,
    excerpt:
      "A solid mid-range contender with smooth performance, clean OxygenOS experience, and reliable all-day battery. Great for everyday use.",
    dealBadge: "budget-king" as DealBadge,
  },
  {
    id: "realme-12pro",
    slug: "realme-12-pro-plus",
    image: "/images/realme-12-pro-plus.jpg",
    name: "Realme 12 Pro+ 5G",
    category: "Smartphones",
    price: 29999,
    specs: ["Snapdragon 7s Gen 2", "12GB RAM / 256GB Storage", "Periscope Lens"],
    rating: 4.7,
    excerpt:
      "The Realme 12 Pro+ brings flagship-level camera capabilities to the mid-range segment with its impressive periscope telephoto lens.",
    dealBadge: "editor-choice" as DealBadge,
  },
  {
    id: "nothing-phone-2a",
    slug: "nothing-phone-2a",
    image: "/images/nothing-phone-2a.jpg",
    name: "Nothing Phone 2a",
    category: "Smartphones",
    price: 21999,
    specs: ["MediaTek Dimensity 7200", "8GB RAM / 128GB Storage", "Glyph Interface"],
    rating: 4.3,
    excerpt:
      "A unique design meets solid performance. The Nothing Phone 2a stands out with its signature Glyph interface and clean software experience.",
    dealBadge: "top-pick" as DealBadge,
  },
  {
    id: "pixel-8a",
    slug: "google-pixel-8a",
    image: "/images/samsung-galaxy-m54.jpg",
    name: "Google Pixel 8a",
    category: "Smartphones",
    price: 52999,
    specs: ["Tensor G3", "8GB RAM / 128GB Storage", "7 Years Updates"],
    rating: 4.6,
    excerpt:
      "The Pixel 8a brings Google's exceptional camera and AI features to a more affordable price point with guaranteed long-term support.",
    dealBadge: null,
  },
  {
    id: "poco-x6-pro",
    slug: "poco-x6-pro",
    image: "/images/realme-12-pro-plus.jpg",
    name: "POCO X6 Pro 5G",
    category: "Smartphones",
    price: 24999,
    specs: ["MediaTek Dimensity 8300", "8GB RAM / 256GB Storage", "64MP OIS Camera"],
    rating: 4.4,
    excerpt:
      "POCO delivers flagship-level performance at an aggressive price point with the X6 Pro, featuring a powerful chipset and versatile camera.",
    dealBadge: null,
  },
]

export default function Home() {
  const router = useRouter()
  const [compareList, setCompareList] = useState<string[]>([])

  const handleCompareChange = (productId: string, checked: boolean) => {
    if (checked) {
      if (compareList.length < 2) {
        setCompareList((prev) => [...prev, productId])
      }
    } else {
      setCompareList((prev) => prev.filter((id) => id !== productId))
    }
  }

  const removeFromCompare = (productId: string) => {
    setCompareList((prev) => prev.filter((id) => id !== productId))
  }

  const getProductName = (productId: string) => {
    return sampleProducts.find((p) => p.id === productId)?.name || ""
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Category Quick Access Bar */}
      <CategoryBar />

      {/* Page Header */}
      <header className="py-12 text-center">
        <h1 className="text-[48px] font-bold leading-tight text-[#1f2937] dark:text-white">
          Latest Gadget Reviews
        </h1>
        <p className="mt-3 text-lg text-[#6b7280] dark:text-gray-400">
          Expert reviews to help you make informed purchase decisions
        </p>
      </header>

      {/* Main Content with Sidebar */}
      <main className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Product Grid - Left/Main */}
          <div className="flex-1">
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {sampleProducts.map((product) => (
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
                  onReadReview={() => router.push(`/review/${product.slug}`)}
                  onCheckPrice={() => window.open(`https://www.amazon.in/s?k=${encodeURIComponent(product.name)}`, '_blank')}
                />
              ))}
            </div>
          </div>

          {/* Sidebar - Right (Desktop only) */}
          <Sidebar className="hidden w-80 shrink-0 lg:block" />
        </div>
      </main>

      {/* Compare Bar - Fixed at bottom */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur-sm shadow-lg">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm font-medium text-foreground">
                  Compare ({compareList.length}/2):
                </span>
                {compareList.map((productId) => (
                  <Badge
                    key={productId}
                    variant="secondary"
                    className="flex items-center gap-1.5 py-1.5 pl-3 pr-1.5"
                  >
                    <span className="max-w-[120px] truncate text-xs">
                      {getProductName(productId)}
                    </span>
                    <button
                      onClick={() => removeFromCompare(productId)}
                      className="rounded-full p-0.5 hover:bg-muted-foreground/20 transition-colors"
                      aria-label={`Remove ${getProductName(productId)} from compare`}
                    >
                      <X className="size-3.5" />
                    </button>
                  </Badge>
                ))}
              </div>
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
                disabled={compareList.length < 2}
                onClick={() => {
                  const slugs = compareList.map(id => sampleProducts.find(p => p.id === id)?.slug).filter(Boolean)
                  if (slugs.length >= 2) {
                    router.push(`/compare?products=${slugs.join(',')}`)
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
