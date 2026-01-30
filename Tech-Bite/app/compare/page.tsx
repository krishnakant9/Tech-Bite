"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Star,
  Check,
  X,
  Plus,
  Search,
  ChevronRight,
  ChevronDown,
  Trophy,
  ExternalLink,
  Smartphone,
  Monitor,
  Cpu,
  Camera,
  Battery,
  Wifi,
  Fingerprint,
  Award,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

// Sample product data
const allProducts = [
  {
    id: "samsung-m54",
    name: "Samsung Galaxy M54 5G",
    slug: "samsung-galaxy-m54",
    image: "/images/samsung-galaxy-m54.jpg",
    category: "Smartphones",
    price: 23999,
    rating: 4.5,
    verdict: "Best Overall",
    verdictColor: "green",
    pros: [
      "Excellent 6000mAh battery life",
      "Beautiful Super AMOLED display",
      "Powerful Snapdragon 7 Gen 2",
      "Great value for money",
    ],
    cons: [
      "Plastic build quality",
      "No wireless charging",
      "Slow 25W charging",
    ],
    specs: {
      design: {
        dimensions: "164.9 x 77.3 x 8.2 mm",
        weight: "199g",
        build: "Plastic frame, glass front",
        colors: "Blue, Silver, Black",
        ipRating: "IP67",
      },
      display: {
        size: '6.7"',
        type: "Super AMOLED",
        resolution: "1080 x 2400 (FHD+)",
        refreshRate: "120Hz",
        brightness: "1000 nits",
        protection: "Gorilla Glass 5",
      },
      performance: {
        processor: "Snapdragon 7 Gen 2",
        cpu: "Octa-core 2.4GHz",
        gpu: "Adreno 710",
        ram: "8GB",
        storage: "128GB / 256GB",
        antutu: "580,000",
        gaming: 4,
      },
      camera: {
        rear: "108MP + 8MP + 2MP",
        main: "108MP f/1.8 OIS",
        ultrawide: "8MP f/2.2",
        macro: "2MP f/2.4",
        front: "32MP f/2.2",
        video: "4K@30fps",
        score: 4,
      },
      battery: {
        capacity: "6000mAh",
        charging: "25W",
        chargingType: "USB-C",
        wireless: "No",
        score: 5,
      },
      software: {
        os: "Android 14",
        ui: "One UI 6.0",
        updates: "4 years",
        bloatware: "Moderate",
        score: 4,
      },
      connectivity: {
        fiveG: "Yes",
        wifi: "Wi-Fi 6",
        bluetooth: "5.3",
        nfc: "Yes",
        jack: "No",
        usb: "USB-C 2.0",
      },
      features: {
        fingerprint: "In-display",
        faceUnlock: "Yes",
        stereo: "Yes",
        haptics: "Good",
        special: "Knox Security, DeX",
      },
    },
  },
  {
    id: "oneplus-nord",
    name: "OnePlus Nord CE 4 Lite",
    slug: "oneplus-nord-ce-4-lite",
    image: "/images/nothing-phone-2a.jpg",
    category: "Smartphones",
    price: 19999,
    rating: 4.2,
    verdict: "Best Value",
    verdictColor: "amber",
    pros: [
      "Incredible 67W fast charging",
      "Clean OxygenOS experience",
      "Excellent price-to-performance",
      "Smooth 120Hz display",
    ],
    cons: [
      "Average camera quality",
      "No IP rating",
      "Weaker processor",
    ],
    specs: {
      design: {
        dimensions: "162.9 x 75.6 x 8.1 mm",
        weight: "185g",
        build: "Plastic frame, glass front",
        colors: "Green, Gray",
        ipRating: "None",
      },
      display: {
        size: '6.67"',
        type: "AMOLED",
        resolution: "1080 x 2400 (FHD+)",
        refreshRate: "120Hz",
        brightness: "950 nits",
        protection: "Gorilla Glass 5",
      },
      performance: {
        processor: "Snapdragon 695",
        cpu: "Octa-core 2.2GHz",
        gpu: "Adreno 619",
        ram: "8GB",
        storage: "128GB / 256GB",
        antutu: "410,000",
        gaming: 3,
      },
      camera: {
        rear: "64MP + 2MP + 2MP",
        main: "64MP f/1.8",
        ultrawide: "None",
        macro: "2MP f/2.4",
        front: "16MP f/2.0",
        video: "4K@30fps",
        score: 3,
      },
      battery: {
        capacity: "5500mAh",
        charging: "67W",
        chargingType: "USB-C",
        wireless: "No",
        score: 4,
      },
      software: {
        os: "Android 14",
        ui: "OxygenOS 14",
        updates: "3 years",
        bloatware: "Minimal",
        score: 5,
      },
      connectivity: {
        fiveG: "Yes",
        wifi: "Wi-Fi 5",
        bluetooth: "5.1",
        nfc: "Yes",
        jack: "No",
        usb: "USB-C 2.0",
      },
      features: {
        fingerprint: "In-display",
        faceUnlock: "Yes",
        stereo: "Yes",
        haptics: "Good",
        special: "Alert Slider",
      },
    },
  },
  {
    id: "nothing-2a",
    name: "Nothing Phone 2a",
    slug: "nothing-phone-2a",
    image: "/images/nothing-phone-2a.jpg",
    category: "Smartphones",
    price: 21999,
    rating: 4.3,
    verdict: "Best Design",
    verdictColor: "violet",
    pros: [
      "Unique Glyph interface design",
      "Clean Nothing OS experience",
      "Great dual 50MP cameras",
      "Premium build quality",
    ],
    cons: [
      "Average battery life",
      "No telephoto lens",
      "Limited availability",
    ],
    specs: {
      design: {
        dimensions: "161.7 x 76.3 x 8.6 mm",
        weight: "190g",
        build: "Recycled aluminum, glass back",
        colors: "Black, White",
        ipRating: "IP54",
      },
      display: {
        size: '6.7"',
        type: "AMOLED",
        resolution: "1080 x 2412 (FHD+)",
        refreshRate: "120Hz",
        brightness: "1100 nits",
        protection: "Gorilla Glass 5",
      },
      performance: {
        processor: "MediaTek Dimensity 7200",
        cpu: "Octa-core 2.8GHz",
        gpu: "Mali-G610 MC4",
        ram: "8GB / 12GB",
        storage: "128GB / 256GB",
        antutu: "520,000",
        gaming: 4,
      },
      camera: {
        rear: "50MP + 50MP",
        main: "50MP f/1.9 OIS",
        ultrawide: "50MP f/2.2",
        macro: "None",
        front: "32MP f/2.2",
        video: "4K@30fps",
        score: 4,
      },
      battery: {
        capacity: "5000mAh",
        charging: "45W",
        chargingType: "USB-C",
        wireless: "No",
        score: 3,
      },
      software: {
        os: "Android 14",
        ui: "Nothing OS 2.5",
        updates: "3 years",
        bloatware: "None",
        score: 5,
      },
      connectivity: {
        fiveG: "Yes",
        wifi: "Wi-Fi 6",
        bluetooth: "5.3",
        nfc: "Yes",
        jack: "No",
        usb: "USB-C 2.0",
      },
      features: {
        fingerprint: "In-display",
        faceUnlock: "Yes",
        stereo: "Yes",
        haptics: "Excellent",
        special: "Glyph Interface, LED Notifications",
      },
    },
  },
]

// Comparison sections configuration
const comparisonSections = [
  {
    id: "design",
    title: "Design & Build",
    icon: Smartphone,
    rows: [
      { label: "Dimensions", key: "dimensions" },
      { label: "Weight", key: "weight", compare: "lower" },
      { label: "Build Material", key: "build" },
      { label: "Colors", key: "colors" },
      { label: "IP Rating", key: "ipRating", compare: "higher" },
    ],
  },
  {
    id: "display",
    title: "Display",
    icon: Monitor,
    rows: [
      { label: "Size", key: "size" },
      { label: "Type", key: "type" },
      { label: "Resolution", key: "resolution" },
      { label: "Refresh Rate", key: "refreshRate", compare: "higher" },
      { label: "Peak Brightness", key: "brightness", compare: "higher" },
      { label: "Protection", key: "protection" },
    ],
  },
  {
    id: "performance",
    title: "Performance",
    icon: Cpu,
    rows: [
      { label: "Processor", key: "processor" },
      { label: "CPU", key: "cpu" },
      { label: "GPU", key: "gpu" },
      { label: "RAM", key: "ram" },
      { label: "Storage", key: "storage" },
      { label: "AnTuTu Score", key: "antutu", compare: "higher" },
      { label: "Gaming", key: "gaming", type: "rating" },
    ],
  },
  {
    id: "camera",
    title: "Camera",
    icon: Camera,
    rows: [
      { label: "Rear Setup", key: "rear" },
      { label: "Main Sensor", key: "main" },
      { label: "Ultrawide", key: "ultrawide" },
      { label: "Macro/Depth", key: "macro" },
      { label: "Front Camera", key: "front" },
      { label: "Video", key: "video" },
      { label: "Camera Score", key: "score", type: "rating" },
    ],
  },
  {
    id: "battery",
    title: "Battery",
    icon: Battery,
    rows: [
      { label: "Capacity", key: "capacity", compare: "higher" },
      { label: "Charging Speed", key: "charging", compare: "higher" },
      { label: "Charging Type", key: "chargingType" },
      { label: "Wireless Charging", key: "wireless", type: "boolean" },
      { label: "Battery Score", key: "score", type: "rating" },
    ],
  },
  {
    id: "connectivity",
    title: "Connectivity",
    icon: Wifi,
    rows: [
      { label: "5G Support", key: "fiveG", type: "boolean" },
      { label: "WiFi", key: "wifi" },
      { label: "Bluetooth", key: "bluetooth" },
      { label: "NFC", key: "nfc", type: "boolean" },
      { label: "Headphone Jack", key: "jack", type: "boolean" },
      { label: "USB Type", key: "usb" },
    ],
  },
  {
    id: "features",
    title: "Other Features",
    icon: Fingerprint,
    rows: [
      { label: "Fingerprint", key: "fingerprint" },
      { label: "Face Unlock", key: "faceUnlock", type: "boolean" },
      { label: "Stereo Speakers", key: "stereo", type: "boolean" },
      { label: "Haptics", key: "haptics" },
      { label: "Special Features", key: "special" },
    ],
  },
]

// Star rating component
function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            `size-${size === 16 ? 4 : 5}`,
            i < rating ? "fill-[#f97316] text-[#f97316]" : "fill-gray-200 text-gray-200"
          )}
        />
      ))}
    </div>
  )
}

// Format price
function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price)
}

export default function ComparePage() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    "samsung-m54",
    "oneplus-nord",
    "nothing-2a",
  ])
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedSections, setExpandedSections] = useState<string[]>(
    comparisonSections.map((s) => s.id)
  )

  const products = useMemo(() => {
    return selectedProducts
      .map((id) => allProducts.find((p) => p.id === id))
      .filter(Boolean) as typeof allProducts
  }, [selectedProducts])

  const availableProducts = useMemo(() => {
    return allProducts.filter(
      (p) =>
        !selectedProducts.includes(p.id) &&
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [selectedProducts, searchQuery])

  const addProduct = (productId: string) => {
    if (selectedProducts.length < 3) {
      setSelectedProducts([...selectedProducts, productId])
    }
    setSearchQuery("")
  }

  const removeProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter((id) => id !== productId))
  }

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  // Determine winner for numeric comparisons
  const getWinner = (
    values: (string | number)[],
    compare?: "higher" | "lower"
  ): number | null => {
    if (!compare || values.length < 2) return null
    const numericValues = values.map((v) => {
      const num = parseFloat(String(v).replace(/[^0-9.]/g, ""))
      return isNaN(num) ? 0 : num
    })
    if (compare === "higher") {
      const max = Math.max(...numericValues)
      const index = numericValues.indexOf(max)
      return numericValues.filter((v) => v === max).length === 1 ? index : null
    } else {
      const min = Math.min(...numericValues)
      const index = numericValues.indexOf(min)
      return numericValues.filter((v) => v === min).length === 1 ? index : null
    }
  }

  // Render spec value
  const renderValue = (
    value: string | number | boolean,
    type?: string,
    isWinner?: boolean
  ) => {
    if (type === "rating" && typeof value === "number") {
      return <StarRating rating={value} />
    }
    if (type === "boolean") {
      const isYes = value === "Yes" || value === true
      return (
        <span
          className={cn(
            "flex items-center justify-center gap-1 text-xs font-medium sm:text-sm",
            isYes ? "text-green-600" : "text-red-500"
          )}
        >
          {isYes ? <Check className="size-3.5 sm:size-4" /> : <X className="size-3.5 sm:size-4" />}
          {isYes ? "Yes" : "No"}
        </span>
      )
    }
    return (
      <span
        className={cn(
          "text-xs sm:text-sm",
          isWinner ? "font-semibold text-green-700" : "text-[#374151]"
        )}
      >
        {String(value)}
        {isWinner && <Check className="ml-1 inline size-3.5 text-green-600 sm:size-4" />}
      </span>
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
          {products.length > 0 && (
            <>
              <ChevronRight className="size-3 sm:size-4" />
              <span className="truncate text-[#374151]">
                {products.map((p) => p.name.split(" ")[0]).join(" vs ")}
              </span>
            </>
          )}
        </nav>

        {/* Page Header */}
        <header className="mb-6 text-center sm:mb-8">
          <h1 className="text-2xl font-bold text-[#1f2937] sm:text-[32px] lg:text-[40px]">
            Compare Smartphones
          </h1>
          <p className="mt-2 text-sm text-[#6b7280] sm:text-base">
            Side-by-side comparison to help you choose
          </p>
        </header>

        {/* Product Cards */}
        {products.length > 0 ? (
          <section className="mb-6 sm:mb-8">
            <div className="flex flex-col gap-4 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="relative rounded-xl border border-[#e5e7eb] bg-white p-4 shadow-sm sm:p-6"
                >
                  {/* Verdict Badge */}
                  <Badge
                    className={cn(
                      "absolute top-3 left-3 text-xs font-semibold sm:top-4 sm:left-4",
                      product.verdictColor === "green" &&
                        "bg-green-500 text-white",
                      product.verdictColor === "amber" &&
                        "bg-amber-500 text-white",
                      product.verdictColor === "violet" &&
                        "bg-violet-500 text-white"
                    )}
                  >
                    {product.verdict}
                  </Badge>

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => removeProduct(product.id)}
                    className="absolute top-3 right-3 rounded-full p-1 text-[#6b7280] transition-colors hover:bg-red-50 hover:text-red-500 sm:top-4 sm:right-4"
                  >
                    <X className="size-5" />
                  </button>

                  {/* Product Image */}
                  <div className="mb-3 flex justify-center sm:mb-4">
                    <div className="relative size-32 overflow-hidden rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 sm:size-40 lg:size-48">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-contain p-3 sm:p-4"
                      />
                    </div>
                  </div>

                  {/* Category */}
                  <Badge
                    variant="secondary"
                    className="mb-2 bg-[#eff6ff] text-xs text-[#2563eb]"
                  >
                    {product.category}
                  </Badge>

                  {/* Name */}
                  <h3 className="mb-2 text-base font-semibold text-[#1f2937] line-clamp-2 sm:text-lg">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="mb-2 flex items-center gap-2 sm:mb-3">
                    <StarRating rating={Math.floor(product.rating)} size={16} />
                    <span className="text-sm font-medium text-[#374151]">
                      {product.rating}/5
                    </span>
                  </div>

                  {/* Price */}
                  <p className="mb-3 text-xl font-bold text-[#2563eb] sm:mb-4 sm:text-2xl">
                    {formatPrice(product.price)}
                  </p>

                  {/* Buttons */}
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="outline"
                      className="h-10 w-full border-[#2563eb] text-sm text-[#2563eb] hover:bg-[#2563eb] hover:text-white bg-transparent sm:h-11"
                      asChild
                    >
                      <Link href={`/review/${product.slug}`}>
                        Read Full Review
                      </Link>
                    </Button>
                    <Button className="h-10 w-full bg-[#f97316] text-sm text-white hover:bg-[#ea580c] sm:h-11">
                      <ExternalLink className="mr-2 size-4" />
                      Buy on Amazon
                    </Button>
                  </div>
                </div>
              ))}

              {/* Add Product Card */}
              {products.length < 3 && (
                <div className="hidden min-h-[300px] items-center justify-center rounded-xl border-2 border-dashed border-[#e5e7eb] bg-[#fafbfc] sm:flex sm:min-h-[400px]">
                  <div className="p-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          className="gap-2 border-[#2563eb] text-[#2563eb] bg-transparent"
                        >
                          <Plus className="size-4" />
                          Add Product
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-72" align="center">
                        <div className="p-2">
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca3af]" />
                            <input
                              type="text"
                              placeholder="Search products..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className="w-full rounded-lg border border-[#e5e7eb] py-2 pl-9 pr-3 text-sm focus:border-[#2563eb] focus:outline-none"
                            />
                          </div>
                        </div>
                        {availableProducts.map((product) => (
                          <DropdownMenuItem
                            key={product.id}
                            onClick={() => addProduct(product.id)}
                            className="flex items-center gap-3 p-2"
                          >
                            <div className="relative size-10 overflow-hidden rounded bg-gray-100">
                              <Image
                                src={product.image || "/placeholder.svg"}
                                alt={product.name}
                                fill
                                className="object-contain p-1"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">
                                {product.name}
                              </p>
                              <p className="text-xs text-[#6b7280]">
                                {formatPrice(product.price)}
                              </p>
                            </div>
                          </DropdownMenuItem>
                        ))}
                        {availableProducts.length === 0 && (
                          <p className="p-4 text-center text-sm text-[#6b7280]">
                            No products found
                          </p>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <p className="mt-2 text-sm text-[#6b7280]">
                      Compare up to 3 products
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Add Product Button */}
            {products.length < 3 && (
              <div className="mt-4 sm:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="h-12 w-full gap-2 border-[#2563eb] text-[#2563eb] bg-transparent"
                    >
                      <Plus className="size-4" />
                      Add Another Product to Compare
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-[calc(100vw-2rem)]" align="center">
                    <div className="p-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca3af]" />
                        <input
                          type="text"
                          placeholder="Search products..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full rounded-lg border border-[#e5e7eb] py-2 pl-9 pr-3 text-sm focus:border-[#2563eb] focus:outline-none"
                        />
                      </div>
                    </div>
                    {availableProducts.map((product) => (
                      <DropdownMenuItem
                        key={product.id}
                        onClick={() => addProduct(product.id)}
                        className="flex items-center gap-3 p-2"
                      >
                        <div className="relative size-10 overflow-hidden rounded bg-gray-100">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="text-xs text-[#6b7280]">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                      </DropdownMenuItem>
                    ))}
                    {availableProducts.length === 0 && (
                      <p className="p-4 text-center text-sm text-[#6b7280]">
                        No products found
                      </p>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </section>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center sm:py-16">
            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-[#f8fafc] sm:mb-6 sm:size-24">
              <Smartphone className="size-8 text-[#9ca3af] sm:size-12" />
            </div>
            <h2 className="mb-2 text-xl font-bold text-[#1f2937] sm:text-2xl">
              Start Comparing Products
            </h2>
            <p className="mb-4 text-sm text-[#6b7280] sm:mb-6 sm:text-base">
              Select 2-3 products to compare side-by-side
            </p>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="h-11 gap-2 bg-[#2563eb] px-6 text-white hover:bg-[#1d4ed8]">
                  <Search className="size-4" />
                  Search Products
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[min(calc(100vw-2rem),18rem)]" align="center">
                <div className="p-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca3af]" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-lg border border-[#e5e7eb] py-2 pl-9 pr-3 text-sm focus:border-[#2563eb] focus:outline-none"
                    />
                  </div>
                </div>
                {allProducts.map((product) => (
                  <DropdownMenuItem
                    key={product.id}
                    onClick={() => addProduct(product.id)}
                    className="flex items-center gap-3 p-2"
                  >
                    <div className="relative size-10 overflow-hidden rounded bg-gray-100">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{product.name}</p>
                      <p className="text-xs text-[#6b7280]">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Popular Comparisons */}
            <div className="mt-8 sm:mt-12">
              <h3 className="mb-3 text-base font-semibold text-[#374151] sm:mb-4 sm:text-lg">
                Popular Comparisons
              </h3>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {[
                  { a: "Samsung M54", b: "OnePlus Nord" },
                  { a: "Realme 12 Pro", b: "Nothing 2a" },
                  { a: "POCO X6", b: "Samsung M54" },
                ].map((comp, i) => (
                  <button
                    key={i}
                    type="button"
                    className="rounded-full border border-[#e5e7eb] px-3 py-1.5 text-xs text-[#374151] transition-colors hover:border-[#2563eb] hover:text-[#2563eb] sm:px-4 sm:py-2 sm:text-sm"
                  >
                    {comp.a} vs {comp.b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Comparison Table */}
        {products.length >= 2 && (
          <section className="mb-8 sm:mb-12">
            {/* Swipe hint for mobile */}
            <p className="mb-3 text-center text-xs text-[#6b7280] sm:hidden">
              Swipe left/right to compare all specs
            </p>
            
            <div className="relative">
              {/* Left fade indicator for mobile scroll */}
              <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-4 bg-gradient-to-r from-white to-transparent sm:hidden" />
              
              <div className="-mx-4 overflow-x-auto px-4 pb-2 scrollbar-hide sm:mx-0 sm:px-0">
                <div className="min-w-[500px] sm:min-w-0">
                  {comparisonSections.map((section) => {
                    const Icon = section.icon
                    const isExpanded = expandedSections.includes(section.id)
                    const sectionKey = section.id as keyof typeof products[0]["specs"]

                    return (
                      <div key={section.id} className="mb-2">
                        {/* Section Header */}
                        <button
                          type="button"
                          onClick={() => toggleSection(section.id)}
                          className="flex w-full items-center gap-2 rounded-t-lg bg-[#f8fafc] px-3 py-3 text-left sm:gap-3 sm:px-4 sm:py-4"
                        >
                          <Icon className="size-4 shrink-0 text-[#2563eb] sm:size-5" />
                          <span className="flex-1 text-sm font-bold text-[#1f2937] sm:text-lg">
                            {section.title}
                          </span>
                          <ChevronDown
                            className={cn(
                              "size-4 shrink-0 text-[#6b7280] transition-transform sm:size-5",
                              isExpanded && "rotate-180"
                            )}
                          />
                        </button>

                        {/* Section Rows */}
                        {isExpanded && (
                          <div className="overflow-hidden rounded-b-lg border-x border-b border-[#e5e7eb]">
                            {section.rows.map((row, rowIndex) => {
                              const values = products.map((p) => {
                                const specSection = p.specs[sectionKey]
                                if (specSection && typeof specSection === "object") {
                                  return (specSection as Record<string, string | number | boolean>)[row.key] ?? "-"
                                }
                                return "-"
                              })
                              const winnerIndex = getWinner(
                                values as (string | number)[],
                                row.compare as "higher" | "lower" | undefined
                              )

                              return (
                                <div
                                  key={row.key}
                                  className={cn(
                                    "grid items-center gap-1 px-2 py-2 sm:gap-4 sm:px-4 sm:py-3",
                                    products.length === 2
                                      ? "grid-cols-[90px_1fr_1fr] sm:grid-cols-[180px_1fr_1fr]"
                                      : "grid-cols-[90px_1fr_1fr_1fr] sm:grid-cols-[180px_1fr_1fr_1fr]",
                                    rowIndex % 2 === 0 ? "bg-white" : "bg-[#fafbfc]"
                                  )}
                                >
                                  <span className="text-[10px] font-medium leading-tight text-[#374151] sm:text-sm">
                                    {row.label}
                                  </span>
                                  {values.map((value, i) => (
                                    <div
                                      key={i}
                                      className={cn(
                                        "min-w-0 overflow-hidden rounded-md px-1 py-1 text-center sm:px-2",
                                        winnerIndex === i && "bg-[#f0fdf4]"
                                      )}
                                    >
                                      {renderValue(
                                        value,
                                        row.type,
                                        winnerIndex === i
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
              
              {/* Right fade indicator for mobile scroll */}
              <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-4 bg-gradient-to-l from-white to-transparent sm:hidden" />
            </div>
          </section>
        )}

        {/* Pros & Cons Section */}
        {products.length >= 2 && (
          <section className="mb-8 sm:mb-12">
            <h2 className="mb-4 text-xl font-bold text-[#1f2937] sm:mb-6 sm:text-2xl">
              Pros & Cons Comparison
            </h2>
            <div className="flex flex-col gap-4 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="rounded-xl border border-[#e5e7eb] bg-white p-4 sm:p-6"
                >
                  <h3 className="mb-3 text-base font-semibold text-[#1f2937] sm:mb-4 sm:text-lg">
                    {product.name}
                  </h3>

                  {/* Pros */}
                  <div className="mb-3 sm:mb-4">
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
          </section>
        )}

        {/* Our Recommendation */}
        {products.length >= 2 && (
          <section className="mb-8 sm:mb-12">
            <div className="rounded-xl border-l-4 border-[#2563eb] bg-[#eff6ff] p-4 sm:p-6 lg:p-8">
              <div className="mb-4 flex items-center gap-2 sm:mb-6 sm:gap-3">
                <Trophy className="size-6 text-[#2563eb] sm:size-8" />
                <h2 className="text-xl font-bold text-[#1f2937] sm:text-2xl">
                  Our Recommendation
                </h2>
              </div>

              <p className="mb-4 text-sm text-[#374151] sm:mb-6 sm:text-base">
                Based on our testing and analysis, here&apos;s what we recommend:
              </p>

              <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="rounded-lg border border-[#e5e7eb] bg-white p-3 sm:p-4"
                  >
                    <Badge
                      className={cn(
                        "mb-2 text-xs font-semibold",
                        product.verdictColor === "green" &&
                          "bg-green-500 text-white",
                        product.verdictColor === "amber" &&
                          "bg-amber-500 text-white",
                        product.verdictColor === "violet" &&
                          "bg-violet-500 text-white"
                      )}
                    >
                      {product.verdict}
                    </Badge>
                    <h3 className="mb-1 text-sm font-semibold text-[#1f2937] sm:text-base">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#6b7280] sm:text-sm">
                      {product.verdict === "Best Overall" &&
                        "Excellent balance of performance, camera, and battery at a competitive price."}
                      {product.verdict === "Best Value" &&
                        "Most features for the money, great for budget-conscious buyers."}
                      {product.verdict === "Best Design" &&
                        "Unique aesthetics with clean software and flagship-like experience."}
                    </p>
                    <Button
                      variant="link"
                      className="mt-2 h-auto p-0 text-xs text-[#2563eb] sm:text-sm"
                      asChild
                    >
                      <Link href={`/review/${product.slug}`}>
                        View Detailed Review
                        <ChevronRight className="ml-1 size-3 sm:size-4" />
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Comparisons */}
        {products.length >= 2 && (
          <section className="pb-20 sm:pb-0">
            <h2 className="mb-4 text-xl font-bold text-[#1f2937] sm:mb-6 sm:text-2xl">
              You Might Also Like to Compare
            </h2>
            <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {[
                { a: "Google Pixel 8a", b: "Samsung M54" },
                { a: "POCO X6 Pro", b: "OnePlus Nord CE 4" },
                { a: "Realme 12 Pro+", b: "Nothing Phone 2a" },
              ].map((comp, i) => (
                <button
                  key={i}
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#e5e7eb] bg-white p-4 text-center transition-all hover:border-[#2563eb] hover:shadow-md sm:p-6"
                >
                  <span className="text-sm font-medium text-[#374151] sm:text-base">{comp.a}</span>
                  <span className="rounded-full bg-[#f8fafc] px-2 py-0.5 text-xs text-[#6b7280]">
                    vs
                  </span>
                  <span className="text-sm font-medium text-[#374151] sm:text-base">{comp.b}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Mobile Remove Button - Fixed at bottom */}
        {products.length > 0 && (
          <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e5e7eb] bg-white p-4 shadow-lg sm:hidden">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6b7280]">
                Comparing {products.length} products
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedProducts([])}
                className="border-red-300 text-red-500 hover:bg-red-50 hover:text-red-600 bg-transparent"
              >
                <X className="mr-1 size-4" />
                Clear All
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
