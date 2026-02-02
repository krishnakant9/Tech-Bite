"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Star,
  Check,
  X,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Cpu,
  Smartphone,
  Camera,
  Battery,
  HardDrive,
  MonitorSmartphone,
  Tag,
  User,
  Calendar,
  Clock,
  Twitter,
  Facebook,
  Linkedin,
  MessageCircle,
  ArrowUp,
  Award,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Sample review data
const reviewData = {
  slug: "samsung-galaxy-m54-5g",
  name: "Samsung Galaxy M54 5G",
  category: "Smartphones",
  rating: 4.5,
  price: 23999,
  image: "/images/samsung-galaxy-m54.jpg",
  verdict:
    "The Samsung Galaxy M54 5G offers exceptional value with its powerful Snapdragon 7 Gen 1 processor, stunning 120Hz Super AMOLED display, and marathon 6000mAh battery. A top pick for budget-conscious users.",
  pros: [
    "Excellent 120Hz Super AMOLED display",
    "Massive 6000mAh battery",
    "Clean One UI experience",
    "Good camera performance",
    "5G connectivity",
  ],
  cons: [
    "No charger in box",
    "Plastic build quality",
    "No wireless charging",
    "Average video stabilization",
  ],
  specs: {
    processor: "Snapdragon 7 Gen 1",
    display: '6.7" Super AMOLED, 120Hz',
    ram: "8GB",
    storage: "128GB / 256GB",
    camera: "108MP + 8MP + 2MP",
    battery: "6000mAh, 25W charging",
  },
  sections: [
    {
      id: "design",
      title: "Design & Build",
      content: `The Samsung Galaxy M54 5G features a familiar Samsung design language with a plastic unibody construction. While it doesn't feel as premium as glass-backed phones, the matte finish is practical - it resists fingerprints and provides good grip.

The phone measures 164.9 x 77.3 x 8.9mm and weighs 199g. It's not the slimmest phone, but the weight distribution is good. The camera module protrudes slightly, causing some wobble on flat surfaces.

Build quality is solid for the price. The buttons are clicky and well-positioned. Samsung includes IP67 water resistance, which is rare at this price point.`,
    },
    {
      id: "display",
      title: "Display",
      content: `The 6.7-inch Super AMOLED display is the highlight of this phone. With FHD+ resolution (1080 x 2400) and 120Hz refresh rate, everything looks stunning and feels incredibly smooth.

Peak brightness reaches 1000 nits, making it easily visible in direct sunlight. Color accuracy is excellent with support for HDR10+. The display also features an in-display fingerprint sensor that's fast and reliable.

Samsung's Eye Comfort Shield reduces blue light emission, and there's an Always-On Display feature that shows time, notifications, and music controls without waking the screen.`,
    },
    {
      id: "performance",
      title: "Performance",
      content: `Powered by the Snapdragon 7 Gen 1 chipset with 8GB RAM, the M54 handles everyday tasks with ease. Apps open quickly, multitasking is smooth, and there's no noticeable lag in the UI.

Gaming performance is respectable. Titles like BGMI and Genshin Impact run at medium-high settings with stable frame rates. The phone does warm up during extended gaming sessions but never throttles significantly.

Benchmark scores place it competitively against phones in the Rs 25,000-30,000 segment. The 128GB/256GB storage options provide ample space, and there's a microSD slot for expansion.`,
    },
    {
      id: "camera",
      title: "Camera",
      content: `The triple camera setup is led by a 108MP main sensor that captures detailed, vibrant photos in good lighting. Samsung's image processing tends toward saturated colors, which looks great on social media.

Low-light photography is decent but not exceptional. Night mode helps, but there's noticeable noise in shadows. The 8MP ultrawide and 2MP depth sensors are serviceable but nothing special.

The 32MP front camera takes excellent selfies with good dynamic range. Portrait mode works well on both cameras. Video recording tops out at 4K 30fps with decent stabilization, though 1080p 60fps is smoother.`,
    },
    {
      id: "battery",
      title: "Battery Life",
      content: `The 6000mAh battery is a standout feature. With moderate usage, expect 2 days of battery life easily. Heavy users will still get through a full day with 30-40% remaining.

Screen-on time typically ranges from 8-10 hours depending on usage patterns. The 120Hz display and 5G connectivity don't drain the battery as aggressively as expected.

Charging is limited to 25W, which takes about 1 hour 45 minutes for a full charge. No charger is included in the box - a disappointing omission. There's no wireless charging either.`,
    },
    {
      id: "software",
      title: "Software",
      content: `The M54 runs One UI 5.1 based on Android 13. Samsung's software is feature-rich with excellent customization options. The interface is clean and intuitive, with minimal bloatware.

Samsung promises 4 years of OS updates and 5 years of security patches, which is excellent for a mid-range phone. Features like Samsung Pay, Knox security, and DeX support add value.

One UI includes useful features like split-screen multitasking, floating windows, and extensive Always-On Display customization. The software experience is on par with Samsung's flagship phones.`,
    },
    {
      id: "verdict",
      title: "Final Verdict",
      content: `The Samsung Galaxy M54 5G is an excellent mid-range smartphone that delivers flagship-like features at a competitive price. The stunning display, marathon battery life, and reliable performance make it easy to recommend.

While the plastic build and slow charging are drawbacks, Samsung compensates with IP67 rating and excellent software support. For Rs 23,999, you're getting tremendous value.

**Who should buy this?**
- Users who prioritize battery life
- Those who want a great display for media consumption
- Samsung ecosystem users who want One UI
- Anyone looking for long-term software support

**Skip this if:**
- You need wireless charging
- Premium build quality is a priority
- You want the fastest charging speeds`,
    },
  ],
  relatedProducts: [
    { name: "OnePlus Nord CE 4 Lite", price: 19999, slug: "oneplus-nord-ce-4-lite", image: "/images/nothing-phone-2a.jpg" },
    { name: "Realme 12 Pro+ 5G", price: 29999, slug: "realme-12-pro-plus", image: "/images/realme-12-pro-plus.jpg" },
    { name: "Nothing Phone 2a", price: 21999, slug: "nothing-phone-2a", image: "/images/nothing-phone-2a.jpg" },
  ],
  author: "TechBudget Team",
  publishDate: "January 28, 2026",
  readingTime: "8 min read",
}

const tableOfContents = [
  { id: "design", title: "Design & Build" },
  { id: "display", title: "Display" },
  { id: "performance", title: "Performance" },
  { id: "camera", title: "Camera" },
  { id: "battery", title: "Battery Life" },
  { id: "software", title: "Software" },
  { id: "verdict", title: "Final Verdict" },
]

export default function ReviewPage() {
  const [activeSection, setActiveSection] = useState("design")
  const [tocOpen, setTocOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({})

  // Track scroll position for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-100px 0px -60% 0px" }
    )

    tableOfContents.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) {
        sectionRefs.current[id] = element
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 100
      const top = element.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: "smooth" })
    }
    setTocOpen(false)
  }

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5

    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={cn(
              "size-5",
              index < fullStars
                ? "fill-[#f97316] text-[#f97316]"
                : index === fullStars && hasHalfStar
                  ? "fill-[#f97316]/50 text-[#f97316]"
                  : "fill-gray-200 text-gray-200"
            )}
          />
        ))}
        <span className="ml-2 text-lg font-semibold text-[#1f2937]">
          {rating.toFixed(1)}/5
        </span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-2 text-sm text-[#6b7280]">
          <Link href="/" className="text-[#2563eb] hover:underline">
            Home
          </Link>
          <ChevronRight className="size-4" />
          <Link href="/phones" className="text-[#2563eb] hover:underline">
            Smartphones
          </Link>
          <ChevronRight className="size-4" />
          <span className="text-[#374151]">{reviewData.name} Review</span>
        </nav>

        {/* Author & Date Metadata */}
        <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-[#6b7280]">
          <span className="flex items-center gap-1.5">
            <User className="size-4" />
            {reviewData.author}
          </span>
          <span className="hidden sm:inline">|</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="size-4" />
            {reviewData.publishDate}
          </span>
          <span className="hidden sm:inline">|</span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" />
            {reviewData.readingTime}
          </span>
        </div>

        {/* Hero Section */}
        <section className="mb-12 grid gap-8 lg:grid-cols-5">
          {/* Product Image - 60% */}
          <div className="lg:col-span-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg">
              <Image
                src={reviewData.image || "/placeholder.svg"}
                alt={reviewData.name}
                fill
                className="object-contain p-8"
                priority
              />
            </div>
          </div>

          {/* Product Info - 40% */}
          <div className="lg:col-span-2">
            <Badge className="mb-4 bg-[#2563eb] text-white hover:bg-[#2563eb]/90">
              {reviewData.category}
            </Badge>

            <h1 className="mb-4 text-3xl font-bold text-[#1f2937] lg:text-4xl">
              {reviewData.name} Review
            </h1>

            <div className="mb-6">{renderStars(reviewData.rating)}</div>

            {/* Quick Verdict */}
            <div className="mb-6 rounded-lg border-l-4 border-[#2563eb] bg-[#eff6ff] p-5 shadow-sm">
              <h3 className="mb-2 flex items-center gap-2 font-semibold text-[#1f2937]">
                <Award className="size-5 text-[#2563eb]" />
                Our Verdict
              </h3>
              <p className="text-sm leading-relaxed text-[#374151]">
                {reviewData.verdict}
              </p>
            </div>

            {/* Price */}
            <p className="mb-6 text-3xl font-bold text-[#2563eb]">
              Starting at{" "}
              {new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(reviewData.price)}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="h-12 flex-1 gap-2 bg-[#f97316] text-white hover:bg-[#ea580c]"
              >
                Buy on Amazon
                <ExternalLink className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 flex-1 gap-2 border-2 border-[#2563eb] bg-transparent text-[#2563eb] hover:bg-[#2563eb] hover:text-white"
              >
                Check on Flipkart
                <ExternalLink className="size-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Article Content - 70% */}
          <div className="lg:col-span-3">
            {/* Mobile TOC - Collapsible */}
            <div className="mb-8 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] lg:hidden">
              <button
                type="button"
                onClick={() => setTocOpen(!tocOpen)}
                className="flex w-full items-center justify-between p-4"
              >
                <span className="font-semibold text-[#1f2937]">
                  Table of Contents
                </span>
                <ChevronDown
                  className={cn(
                    "size-5 transition-transform",
                    tocOpen && "rotate-180"
                  )}
                />
              </button>
              {tocOpen && (
                <ul className="border-t border-[#e5e7eb] p-4 pt-0">
                  {tableOfContents.map(({ id, title }) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(id)}
                        className={cn(
                          "block w-full py-2 text-left text-sm transition-colors",
                          activeSection === id
                            ? "font-medium text-[#2563eb]"
                            : "text-[#6b7280] hover:text-[#2563eb]"
                        )}
                      >
                        {title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Pros & Cons */}
            <div className="mb-10 grid gap-6 rounded-xl border border-[#e5e7eb] p-6 sm:grid-cols-2">
              <div>
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-green-600">
                  <Check className="size-5" />
                  Pros
                </h3>
                <ul className="space-y-2">
                  {reviewData.pros.map((pro, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-[#374151]"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-green-500" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-red-600">
                  <X className="size-5" />
                  Cons
                </h3>
                <ul className="space-y-2">
                  {reviewData.cons.map((con, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-[#374151]"
                    >
                      <X className="mt-0.5 size-4 shrink-0 text-red-500" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Article Sections */}
            <article className="prose prose-lg max-w-none">
              {reviewData.sections.map((section) => (
                <section key={section.id} id={section.id} className="mb-12">
                  <h2 className="mb-4 text-2xl font-bold text-[#1f2937]">
                    {section.title}
                  </h2>
                  <div className="space-y-4 text-[#374151]">
                    {section.content.split("\n\n").map((paragraph, index) => {
                      // Style "Who should buy" section
                      if (paragraph.includes("**Who should buy")) {
                        const lines = paragraph.replace("**Who should buy this?**", "").trim().split("\n")
                        return (
                          <div key={index} className="rounded-lg border-l-4 border-green-500 bg-[#f0fdf4] p-4">
                            <h4 className="mb-2 flex items-center gap-2 font-semibold text-green-700">
                              <Check className="size-5" />
                              Who should buy this?
                            </h4>
                            <ul className="space-y-1 text-sm text-[#374151]">
                              {lines.filter(l => l.trim().startsWith("-")).map((line, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <Check className="mt-0.5 size-4 shrink-0 text-green-500" />
                                  {line.replace("-", "").trim()}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )
                      }
                      // Style "Skip this if" section
                      if (paragraph.includes("**Skip this if")) {
                        const lines = paragraph.replace("**Skip this if:**", "").trim().split("\n")
                        return (
                          <div key={index} className="rounded-lg border-l-4 border-red-500 bg-[#fef2f2] p-4">
                            <h4 className="mb-2 flex items-center gap-2 font-semibold text-red-700">
                              <X className="size-5" />
                              Skip this if
                            </h4>
                            <ul className="space-y-1 text-sm text-[#374151]">
                              {lines.filter(l => l.trim().startsWith("-")).map((line, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <X className="mt-0.5 size-4 shrink-0 text-red-500" />
                                  {line.replace("-", "").trim()}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )
                      }
                      return (
                        <p key={index} className="leading-relaxed">
                          {paragraph}
                        </p>
                      )
                    })}
                  </div>
                </section>
              ))}
            </article>
          </div>

          {/* Sidebar - 30% */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Desktop TOC */}
              <div className="hidden rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-5 lg:block">
                <h3 className="mb-4 font-semibold text-[#1f2937]">
                  Table of Contents
                </h3>
                <ul className="space-y-2">
                  {tableOfContents.map(({ id, title }) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(id)}
                        className={cn(
                          "block w-full text-left text-sm transition-colors",
                          activeSection === id
                            ? "font-medium text-[#2563eb]"
                            : "text-[#6b7280] hover:text-[#2563eb]"
                        )}
                      >
                        {title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Specs */}
              <div className="rounded-xl border border-[#e5e7eb] bg-white p-5">
                {/* Product Thumbnail */}
                <div className="mb-4 flex justify-center">
                  <div className="relative size-24 overflow-hidden rounded-lg bg-gradient-to-br from-gray-50 to-gray-100">
                    <Image
                      src={reviewData.image || "/placeholder.svg"}
                      alt={reviewData.name}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                </div>
                <h3 className="mb-4 text-center font-semibold text-[#1f2937]">
                  Quick Specs
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm">
                    <Cpu className="size-4 text-[#2563eb]" />
                    <span className="text-[#6b7280]">Processor:</span>
                    <span className="font-medium text-[#374151]">
                      {reviewData.specs.processor}
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <MonitorSmartphone className="size-4 text-[#2563eb]" />
                    <span className="text-[#6b7280]">Display:</span>
                    <span className="font-medium text-[#374151]">
                      {reviewData.specs.display}
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Smartphone className="size-4 text-[#2563eb]" />
                    <span className="text-[#6b7280]">RAM:</span>
                    <span className="font-medium text-[#374151]">
                      {reviewData.specs.ram}
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <HardDrive className="size-4 text-[#2563eb]" />
                    <span className="text-[#6b7280]">Storage:</span>
                    <span className="font-medium text-[#374151]">
                      {reviewData.specs.storage}
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Camera className="size-4 text-[#2563eb]" />
                    <span className="text-[#6b7280]">Camera:</span>
                    <span className="font-medium text-[#374151]">
                      {reviewData.specs.camera}
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Battery className="size-4 text-[#2563eb]" />
                    <span className="text-[#6b7280]">Battery:</span>
                    <span className="font-medium text-[#374151]">
                      {reviewData.specs.battery}
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Tag className="size-4 text-[#2563eb]" />
                    <span className="text-[#6b7280]">Price:</span>
                    <span className="font-medium text-[#2563eb]">
                      {new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0,
                      }).format(reviewData.price)}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Where to Buy */}
              <div className="rounded-xl border border-[#e5e7eb] bg-white p-5">
                <h3 className="mb-4 font-semibold text-[#1f2937]">
                  Where to Buy
                </h3>
                <div className="space-y-3">
                  <Button
                    className="h-11 w-full gap-2 bg-[#f97316] text-white hover:bg-[#ea580c]"
                  >
                    Amazon
                    <ExternalLink className="size-4" />
                  </Button>
                  <Button
                    variant="outline"
                    className="h-11 w-full gap-2 border-[#2563eb] bg-transparent text-[#2563eb] hover:bg-[#2563eb] hover:text-white"
                  >
                    Flipkart
                    <ExternalLink className="size-4" />
                  </Button>
                </div>
              </div>

              {/* Related Products */}
              <div className="rounded-xl border border-[#e5e7eb] bg-white p-5">
                <h3 className="mb-4 font-semibold text-[#1f2937]">
                  Related Products
                </h3>
                <ul className="space-y-3">
                  {reviewData.relatedProducts.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/review/${product.slug}`}
                        className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-[#f8fafc]"
                      >
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-gray-50 to-gray-100">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#374151]">
                            {product.name}
                          </p>
                          <p className="text-sm font-semibold text-[#2563eb]">
                            {new Intl.NumberFormat("en-IN", {
                              style: "currency",
                              currency: "INR",
                              maximumFractionDigits: 0,
                            }).format(product.price)}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        {/* Social Share Buttons */}
        <div className="mt-12 border-t border-[#e5e7eb] pt-8">
          <h3 className="mb-4 text-center text-lg font-semibold text-[#1f2937]">
            Share this review
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg bg-[#1da1f2] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1a91da]"
            >
              <Twitter className="size-4" />
              Twitter
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg bg-[#1877f2] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#166fe5]"
            >
              <Facebook className="size-4" />
              Facebook
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg bg-[#25d366] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#22c35e]"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg bg-[#0a66c2] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#095196]"
            >
              <Linkedin className="size-4" />
              LinkedIn
            </button>
          </div>
        </div>
      </main>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-50 flex size-12 items-center justify-center rounded-full bg-[#2563eb] text-white shadow-lg transition-all hover:bg-[#1d4ed8] hover:shadow-xl"
          aria-label="Back to top"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
    </div>
  )
}
