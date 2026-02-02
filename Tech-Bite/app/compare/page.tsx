"use client"

import { Suspense, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import {
  Star,
  Check,
  X,
  ChevronRight,
  Trophy,
  ExternalLink,
  TrendingUp,
  Award,
  ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// Sample product review data
const productReviews = [
  {
    id: "samsung-m54",
    slug: "samsung-galaxy-m54-5g",
    name: "Samsung Galaxy M54 5G",
    image: "/images/samsung-galaxy-m54.jpg",
    price: 23999,
    rating: 4.5,
    verdict: "Best Overall",
    verdictColor: "green" as const,
    summary: "Exceptional battery life with stunning display and solid performance at competitive pricing.",
    pros: [
      "Excellent 6000mAh battery life",
      "Beautiful 120Hz Super AMOLED display",
      "Powerful Snapdragon 7 Gen 2 processor",
      "Great value for money",
      "IP67 water resistance",
    ],
    cons: [
      "Plastic build quality",
      "No wireless charging",
      "Slow 25W charging speed",
      "Average low-light camera",
    ],
    specs: {
      design: { build: "Plastic frame, glass front", weight: "199g", ipRating: "IP67" },
      display: { size: "6.7\"", type: "Super AMOLED", resolution: "FHD+ (1080x2400)", refreshRate: "120Hz" },
      performance: { processor: "Snapdragon 7 Gen 2", ram: "8GB", storage: "128GB / 256GB", antutu: "580,000" },
      camera: { rear: "108MP + 8MP + 2MP", front: "32MP", video: "4K@30fps" },
      battery: { capacity: "6000mAh", charging: "25W", type: "USB-C" },
      software: { os: "Android 14", ui: "One UI 6", updates: "4 years OS + 5 years security" },
    },
    scores: {
      design: 4,
      display: 5,
      performance: 4,
      camera: 4,
      battery: 5,
      software: 5,
    },
  },
  {
    id: "oneplus-nord",
    slug: "oneplus-nord-ce-4",
    name: "OnePlus Nord CE 4 Lite",
    image: "/images/nothing-phone-2a.jpg",
    price: 19999,
    rating: 4.2,
    verdict: "Best Budget",
    verdictColor: "blue" as const,
    summary: "Solid mid-range contender with smooth performance and reliable all-day battery.",
    pros: [
      "Clean OxygenOS experience",
      "Good everyday performance",
      "Reliable 5500mAh battery",
      "Affordable pricing",
      "Good build quality",
    ],
    cons: [
      "Average camera performance",
      "Plastic build",
      "Limited gaming performance",
      "No IP rating",
    ],
    specs: {
      design: { build: "Plastic frame and back", weight: "185g", ipRating: "None" },
      display: { size: "6.67\"", type: "AMOLED", resolution: "FHD+ (1080x2412)", refreshRate: "120Hz" },
      performance: { processor: "Snapdragon 695", ram: "8GB", storage: "128GB", antutu: "390,000" },
      camera: { rear: "50MP + 8MP + 2MP", front: "16MP", video: "1080p@30fps" },
      battery: { capacity: "5500mAh", charging: "33W", type: "USB-C" },
      software: { os: "Android 14", ui: "OxygenOS 14", updates: "2 years OS + 3 years security" },
    },
    scores: {
      design: 3,
      display: 4,
      performance: 3,
      camera: 3,
      battery: 4,
      software: 4,
    },
  },
  {
    id: "nothing-phone-2a",
    slug: "nothing-phone-2a",
    name: "Nothing Phone 2a",
    image: "/images/nothing-phone-2a.jpg",
    price: 21999,
    rating: 4.3,
    verdict: "Most Unique",
    verdictColor: "purple" as const,
    summary: "Unique design with signature Glyph interface and clean software experience.",
    pros: [
      "Unique transparent design",
      "Glyph interface lighting",
      "Clean Nothing OS",
      "Good performance",
      "Reasonable pricing",
    ],
    cons: [
      "Average camera quality",
      "No wireless charging",
      "Limited availability",
      "Plastic back panel",
    ],
    specs: {
      design: { build: "Aluminum frame, plastic back", weight: "190g", ipRating: "IP54" },
      display: { size: "6.7\"", type: "AMOLED", resolution: "FHD+ (1080x2400)", refreshRate: "120Hz" },
      performance: { processor: "MediaTek Dimensity 7200", ram: "8GB", storage: "128GB", antutu: "520,000" },
      camera: { rear: "50MP + 50MP", front: "32MP", video: "4K@30fps" },
      battery: { capacity: "5000mAh", charging: "45W", type: "USB-C" },
      software: { os: "Android 14", ui: "Nothing OS 2.5", updates: "3 years OS + 4 years security" },
    },
    scores: {
      design: 5,
      display: 4,
      performance: 4,
      camera: 3,
      battery: 4,
      software: 5,
    },
  },
  {
    id: "pixel-8a",
    slug: "google-pixel-8a",
    name: "Google Pixel 8a",
    image: "/images/samsung-galaxy-m54.jpg",
    price: 52999,
    rating: 4.6,
    verdict: "Best Software",
    verdictColor: "green" as const,
    summary: "Exceptional camera and AI features with guaranteed long-term support.",
    pros: [
      "Best-in-class camera with AI",
      "7 years of updates",
      "Clean Android experience",
      "Tensor G3 AI capabilities",
      "Excellent computational photography",
    ],
    cons: [
      "Higher price point",
      "Average battery life",
      "No expandable storage",
      "Slow charging speed",
    ],
    specs: {
      design: { build: "Aluminum frame, glass back", weight: "188g", ipRating: "IP67" },
      display: { size: "6.1\"", type: "OLED", resolution: "FHD+ (1080x2400)", refreshRate: "120Hz" },
      performance: { processor: "Tensor G3", ram: "8GB", storage: "128GB", antutu: "750,000" },
      camera: { rear: "64MP + 13MP", front: "13MP", video: "4K@60fps" },
      battery: { capacity: "4492mAh", charging: "18W", type: "USB-C" },
      software: { os: "Android 14", ui: "Pixel UI", updates: "7 years OS + security" },
    },
    scores: {
      design: 4,
      display: 4,
      performance: 5,
      camera: 5,
      battery: 3,
      software: 5,
    },
  },
  {
    id: "poco-x6-pro",
    slug: "poco-x6-pro",
    name: "POCO X6 Pro 5G",
    image: "/images/realme-12-pro-plus.jpg",
    price: 24999,
    rating: 4.4,
    verdict: "Best Gaming",
    verdictColor: "red" as const,
    summary: "Flagship-level performance at aggressive pricing with powerful chipset.",
    pros: [
      "Powerful Dimensity 8300 processor",
      "Great gaming performance",
      "Fast 67W charging",
      "Large storage options",
      "Good value for money",
    ],
    cons: [
      "Heavy MIUI ads",
      "Bulky design",
      "Average camera quality",
      "No IP rating",
    ],
    specs: {
      design: { build: "Plastic frame and back", weight: "206g", ipRating: "None" },
      display: { size: "6.67\"", type: "AMOLED", resolution: "FHD+ (1080x2400)", refreshRate: "120Hz" },
      performance: { processor: "MediaTek Dimensity 8300", ram: "8GB", storage: "256GB", antutu: "1,420,000" },
      camera: { rear: "64MP + 8MP + 2MP", front: "16MP", video: "4K@30fps" },
      battery: { capacity: "5000mAh", charging: "67W", type: "USB-C" },
      software: { os: "Android 14", ui: "MIUI 14", updates: "2 years OS + 3 years security" },
    },
    scores: {
      design: 3,
      display: 4,
      performance: 5,
      camera: 3,
      battery: 4,
      software: 3,
    },
  },
  {
    id: "realme-12pro",
    slug: "realme-12-pro-plus",
    name: "Realme 12 Pro+ 5G",
    image: "/images/realme-12-pro-plus.jpg",
    price: 29999,
    rating: 4.7,
    verdict: "Best Camera",
    verdictColor: "amber" as const,
    summary: "Flagship-level periscope camera with impressive zoom capabilities in mid-range segment.",
    pros: [
      "Excellent 64MP periscope telephoto lens",
      "Beautiful curved AMOLED display",
      "Premium vegan leather design",
      "Fast 67W charging",
      "Good daylight photography",
    ],
    cons: [
      "No wireless charging",
      "Average battery life (5000mAh)",
      "Bloatware in software",
      "Heavier at 196g",
    ],
    specs: {
      design: { build: "Vegan leather back, aluminum frame", weight: "196g", ipRating: "IP65" },
      display: { size: "6.7\"", type: "Curved AMOLED", resolution: "FHD+ (1080x2412)", refreshRate: "120Hz" },
      performance: { processor: "Snapdragon 7s Gen 2", ram: "8GB / 12GB", storage: "128GB / 256GB", antutu: "550,000" },
      camera: { rear: "50MP + 64MP Periscope + 8MP", front: "32MP", video: "4K@30fps" },
      battery: { capacity: "5000mAh", charging: "67W", type: "USB-C" },
      software: { os: "Android 14", ui: "Realme UI 5.0", updates: "3 years OS + 4 years security" },
    },
    scores: {
      design: 5,
      display: 5,
      performance: 4,
      camera: 5,
      battery: 4,
      software: 4,
    },
  },
  {
    id: "nothing-2a",
    slug: "nothing-phone-2a",
    name: "Nothing Phone 2a",
    image: "/images/nothing-phone-2a.jpg",
    price: 21999,
    rating: 4.3,
    verdict: "Best Design",
    verdictColor: "violet" as const,
    summary: "Unique transparent design with clean software and flagship-like experience at mid-range price.",
    pros: [
      "Unique Glyph interface design",
      "Clean Nothing OS 2.5",
      "Solid Dimensity 7200 Pro performance",
      "Good display quality",
      "45W fast charging",
    ],
    cons: [
      "Average camera performance",
      "No telephoto lens",
      "Smaller 5000mAh battery",
      "Limited availability",
    ],
    specs: {
      design: { build: "Glass front & back, aluminum frame", weight: "190g", ipRating: "IP54" },
      display: { size: "6.7\"", type: "AMOLED", resolution: "FHD+ (1080x2412)", refreshRate: "120Hz" },
      performance: { processor: "Dimensity 7200 Pro", ram: "8GB / 12GB", storage: "128GB / 256GB", antutu: "700,000" },
      camera: { rear: "50MP + 50MP", front: "32MP", video: "4K@30fps" },
      battery: { capacity: "5000mAh", charging: "45W", type: "USB-C" },
      software: { os: "Android 14", ui: "Nothing OS 2.5", updates: "3 years OS + 4 years security" },
    },
    scores: {
      design: 5,
      display: 4,
      performance: 4,
      camera: 3,
      battery: 4,
      software: 5,
    },
  },
]

// Comparison sections for the table
const comparisonCategories = [
  { key: "design", label: "Design & Build", rows: ["build", "weight", "ipRating"] },
  { key: "display", label: "Display", rows: ["size", "type", "resolution", "refreshRate"] },
  { key: "performance", label: "Performance", rows: ["processor", "ram", "storage", "antutu"] },
  { key: "camera", label: "Camera", rows: ["rear", "front", "video"] },
  { key: "battery", label: "Battery", rows: ["capacity", "charging", "type"] },
  { key: "software", label: "Software", rows: ["os", "ui", "updates"] },
]

const rowLabels: Record<string, string> = {
  build: "Build Material",
  weight: "Weight",
  ipRating: "Water Resistance",
  size: "Screen Size",
  type: "Display Type",
  resolution: "Resolution",
  refreshRate: "Refresh Rate",
  processor: "Processor",
  ram: "RAM",
  storage: "Storage",
  antutu: "AnTuTu Score",
  rear: "Rear Camera",
  front: "Front Camera",
  video: "Video Recording",
  capacity: "Battery Capacity",
  charging: "Charging Speed",
  type: "Charging Port",
  os: "Operating System",
  ui: "UI",
  updates: "Update Policy",
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-4",
            i < rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"
          )}
        />
      ))}
    </div>
  )
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price)
}

function ComparisonPageContent() {
  const searchParams = useSearchParams()
  const productSlugs = searchParams.get("products")?.split(",") || []

  const selectedProducts = useMemo(() => {
    return productReviews.filter((p) => productSlugs.includes(p.slug))
  }, [productSlugs])

  if (selectedProducts.length < 2) {
    return (
      <div className="min-h-screen overflow-x-hidden bg-white">
        <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-[#eff6ff]">
              <TrendingUp className="size-10 text-[#2563eb]" />
            </div>
            <h1 className="mb-4 text-2xl font-bold text-[#1f2937] sm:text-3xl">
              Select Products to Compare
            </h1>
            <p className="mb-8 text-[#6b7280]">
              Please select at least 2 products to see a detailed comparison
            </p>
            <Button asChild className="bg-[#2563eb] hover:bg-[#1d4ed8]">
              <Link href="/">Browse Products</Link>
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs text-[#6b7280] sm:mb-6 sm:gap-2 sm:text-sm">
          <Link href="/" className="text-[#2563eb] hover:underline">
            Home
          </Link>
          <ChevronRight className="size-3 sm:size-4" />
          <span className="text-[#374151]">Compare</span>
          <ChevronRight className="size-3 sm:size-4" />
          <span className="truncate text-[#374151]">
            {selectedProducts.map((p) => p.name.split(" ")[0]).join(" vs ")}
          </span>
        </nav>

        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="mb-4 -ml-2 text-[#6b7280] hover:text-[#374151]"
          >
            <Link href="/">
              <ArrowLeft className="mr-2 size-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-2xl font-bold text-[#1f2937] sm:text-3xl lg:text-4xl">
            Product Comparison
          </h1>
          <p className="mt-2 text-sm text-[#6b7280] sm:text-base">
            Detailed side-by-side comparison to help you make the right choice
          </p>
        </div>

        {/* Product Overview Cards */}
        <div
          className={cn(
            "mb-8 grid gap-4 sm:gap-6",
            selectedProducts.length === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {selectedProducts.map((product) => (
            <div
              key={product.id}
              className="relative overflow-hidden rounded-xl border border-[#e5e7eb] bg-white p-4 shadow-sm sm:p-6"
            >
              {/* Verdict Badge */}
              <Badge
                className={cn(
                  "absolute right-3 top-3 text-xs font-semibold sm:right-4 sm:top-4",
                  product.verdictColor === "green" && "bg-green-500 text-white",
                  product.verdictColor === "amber" && "bg-amber-500 text-white",
                  product.verdictColor === "violet" && "bg-violet-500 text-white"
                )}
              >
                {product.verdict}
              </Badge>

              {/* Product Image */}
              <div className="mb-3 flex justify-center sm:mb-4">
                <div className="relative size-32 overflow-hidden rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 sm:size-40">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-contain p-3 sm:p-4"
                  />
                </div>
              </div>

              {/* Product Info */}
              <h3 className="mb-2 text-center text-base font-semibold text-[#1f2937] sm:text-lg">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="mb-3 flex items-center justify-center gap-2">
                <StarRating rating={Math.floor(product.rating)} />
                <span className="text-sm font-medium text-[#374151]">{product.rating}/5</span>
              </div>

              {/* Price */}
              <p className="mb-4 text-center text-xl font-bold text-[#2563eb] sm:text-2xl">
                {formatPrice(product.price)}
              </p>

              {/* Quick Summary */}
              <p className="mb-4 text-center text-xs text-[#6b7280] line-clamp-2 sm:text-sm">
                {product.summary}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="w-full border-[#2563eb] text-[#2563eb] hover:bg-[#2563eb] hover:text-white bg-transparent"
                >
                  <Link href={`/review/${product.slug}`}>View Full Review</Link>
                </Button>
                <Button
                  size="sm"
                  className="w-full bg-[#f97316] text-white hover:bg-[#ea580c]"
                  asChild
                >
                  <a
                    href={`https://www.amazon.in/s?k=${encodeURIComponent(product.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 size-4" />
                    Buy on Amazon
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Category Score Comparison */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-bold text-[#1f2937] sm:text-2xl">
            Overall Scores
          </h2>
          <div className="overflow-hidden rounded-xl border border-[#e5e7eb]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead className="bg-[#f8fafc]">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#374151]">
                      Category
                    </th>
                    {selectedProducts.map((product) => (
                      <th
                        key={product.id}
                        className="px-4 py-3 text-center text-sm font-semibold text-[#374151]"
                      >
                        {product.name.split(" ")[0]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(selectedProducts[0].scores).map((category, idx) => (
                    <tr key={category} className={idx % 2 === 0 ? "bg-white" : "bg-[#fafbfc]"}>
                      <td className="px-4 py-3 text-sm font-medium capitalize text-[#374151]">
                        {category}
                      </td>
                      {selectedProducts.map((product) => {
                        const score = product.scores[category as keyof typeof product.scores]
                        const isHighest =
                          score ===
                          Math.max(
                            ...selectedProducts.map(
                              (p) => p.scores[category as keyof typeof p.scores]
                            )
                          )
                        return (
                          <td key={product.id} className="px-4 py-3 text-center">
                            <div
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold",
                                isHighest
                                  ? "bg-green-100 text-green-700"
                                  : "bg-gray-100 text-gray-600"
                              )}
                            >
                              {score}/5
                              {isHighest && <Check className="size-4" />}
                            </div>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Detailed Specifications */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-bold text-[#1f2937] sm:text-2xl">
            Detailed Specifications
          </h2>
          <div className="space-y-4">
            {comparisonCategories.map((category) => (
              <div key={category.key} className="overflow-hidden rounded-xl border border-[#e5e7eb]">
                {/* Category Header */}
                <div className="bg-[#f8fafc] px-4 py-3">
                  <h3 className="text-sm font-bold text-[#1f2937] sm:text-base">
                    {category.label}
                  </h3>
                </div>

                {/* Category Rows */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[500px]">
                    <tbody>
                      {category.rows.map((row, idx) => (
                        <tr key={row} className={idx % 2 === 0 ? "bg-white" : "bg-[#fafbfc]"}>
                          <td className="px-4 py-3 text-sm font-medium text-[#374151]">
                            {rowLabels[row]}
                          </td>
                          {selectedProducts.map((product) => {
                            const specs = product.specs[category.key as keyof typeof product.specs]
                            const value = specs?.[row as keyof typeof specs] || "-"
                            return (
                              <td
                                key={product.id}
                                className="px-4 py-3 text-center text-sm text-[#6b7280]"
                              >
                                {String(value)}
                              </td>
                            )
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pros & Cons */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-bold text-[#1f2937] sm:text-2xl">
            Pros & Cons
          </h2>
          <div
            className={cn(
              "grid gap-4 sm:gap-6",
              selectedProducts.length === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            )}
          >
            {selectedProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-xl border border-[#e5e7eb] bg-white p-4 sm:p-6"
              >
                <h3 className="mb-4 text-base font-semibold text-[#1f2937] sm:text-lg">
                  {product.name}
                </h3>

                {/* Pros */}
                <div className="mb-4">
                  <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-green-700 sm:text-sm">
                    <Check className="size-4" />
                    Pros
                  </h4>
                  <ul className="space-y-1.5">
                    {product.pros.map((pro, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-[#374151] sm:text-sm"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-green-500 sm:size-4" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons */}
                <div>
                  <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-red-700 sm:text-sm">
                    <X className="size-4" />
                    Cons
                  </h4>
                  <ul className="space-y-1.5">
                    {product.cons.map((con, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-[#374151] sm:text-sm"
                      >
                        <X className="mt-0.5 size-3.5 shrink-0 text-red-500 sm:size-4" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Verdict */}
        <div className="mb-8">
          <div className="rounded-xl border-l-4 border-[#2563eb] bg-[#eff6ff] p-4 sm:p-6 lg:p-8">
            <div className="mb-4 flex items-center gap-2 sm:gap-3">
              <Trophy className="size-6 text-[#2563eb] sm:size-8" />
              <h2 className="text-xl font-bold text-[#1f2937] sm:text-2xl">
                Our Verdict
              </h2>
            </div>

            <div className="space-y-4">
              {selectedProducts.map((product) => (
                <div
                  key={product.id}
                  className="rounded-lg border border-[#e5e7eb] bg-white p-3 sm:p-4"
                >
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge
                      className={cn(
                        "text-xs font-semibold",
                        product.verdictColor === "green" && "bg-green-500 text-white",
                        product.verdictColor === "amber" && "bg-amber-500 text-white",
                        product.verdictColor === "violet" && "bg-violet-500 text-white"
                      )}
                    >
                      {product.verdict}
                    </Badge>
                    <h3 className="text-sm font-semibold text-[#1f2937] sm:text-base">
                      {product.name}
                    </h3>
                    <span className="ml-auto text-sm font-bold text-[#2563eb]">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                  <p className="text-xs text-[#6b7280] sm:text-sm">{product.summary}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg bg-white p-4">
              <h3 className="mb-3 font-semibold text-[#1f2937]">Which one should you buy?</h3>
              <div className="space-y-2 text-sm text-[#374151]">
                {selectedProducts[0]?.verdict === "Best Overall" && (
                  <p>
                    <strong className="text-[#2563eb]">{selectedProducts[0].name}</strong> is perfect for users who prioritize battery life and display quality with excellent value for money.
                  </p>
                )}
                {selectedProducts.find((p) => p.verdict === "Best Camera") && (
                  <p>
                    <strong className="text-[#2563eb]">
                      {selectedProducts.find((p) => p.verdict === "Best Camera")?.name}
                    </strong>{" "}
                    excels in photography with its periscope telephoto lens, ideal for camera enthusiasts.
                  </p>
                )}
                {selectedProducts.find((p) => p.verdict === "Best Design") && (
                  <p>
                    <strong className="text-[#2563eb]">
                      {selectedProducts.find((p) => p.verdict === "Best Design")?.name}
                    </strong>{" "}
                    offers unique aesthetics with clean software, perfect for those who value design and user experience.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ComparisonPageContent />
    </Suspense>
  )
}
