"use client"

import { Badge } from "@/components/ui/badge"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { Star, ChevronLeft, ChevronRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

type BadgeType = "editor-choice" | "best-value" | "budget-king"

interface FeaturedProduct {
  id: string
  image: string
  name: string
  badge: BadgeType
  price: number
  rating: number
  highlights: string[]
}

interface HeroCarouselProps {
  products: FeaturedProduct[]
  autoPlayInterval?: number
}

const badgeConfig: Record<BadgeType, { label: string; className: string }> = {
  "editor-choice": { label: "EDITOR'S CHOICE", className: "bg-emerald-500 text-white" },
  "best-value": { label: "BEST VALUE", className: "bg-amber-500 text-white" },
  "budget-king": { label: "BUDGET KING", className: "bg-violet-500 text-white" },
}

export function HeroCarousel({
  products,
  autoPlayInterval = 5000,
}: HeroCarouselProps) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const scrollPrev = useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = useCallback(() => {
    api?.scrollNext()
  }, [api])

  const scrollTo = useCallback(
    (index: number) => {
      api?.scrollTo(index)
    },
    [api]
  )

  // Track current slide
  useEffect(() => {
    if (!api) return

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap())
    }

    api.on("select", onSelect)
    onSelect()

    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  // Auto-play functionality
  useEffect(() => {
    if (!api || isPaused) return

    const interval = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext()
      } else {
        api.scrollTo(0)
      }
    }, autoPlayInterval)

    return () => clearInterval(interval)
  }, [api, isPaused, autoPlayInterval])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        scrollPrev()
      } else if (e.key === "ArrowRight") {
        scrollNext()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [scrollPrev, scrollNext])

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5

    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={cn(
              "size-[18px]",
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
    <section
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured product reviews"
    >
      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
          align: "start",
        }}
        className="w-full"
      >
        <CarouselContent className="ml-0">
          {products.map((product, index) => (
            <CarouselItem key={product.id} className="pl-0">
              <div className="relative h-[500px] w-full md:h-[600px]">
                {/* Background Image with blur */}
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover blur-[3px] scale-105"
                  priority={index === 0}
                  sizes="100vw"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-white/60 dark:via-slate-900/30 dark:to-slate-900/60" />
                
                {/* Content Overlay Card - Centered */}
                <div className="absolute inset-0 flex items-center justify-center px-4 md:justify-end md:px-16 lg:px-24">
                  <div className="w-full max-w-[90%] rounded-2xl bg-white/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] backdrop-blur-xl md:max-w-[600px] md:p-12 dark:bg-slate-900/95">
                    
                    {/* Badge */}
                    <span className={cn(
                      "inline-block rounded-full px-4 py-1.5 text-xs font-bold tracking-wide mb-4",
                      badgeConfig[product.badge].className
                    )}>
                      {badgeConfig[product.badge].label}
                    </span>
                    
                    {/* Product Name */}
                    <h2 className="mb-3 text-[32px] font-bold leading-tight text-[#1f2937] md:text-[42px] dark:text-white">
                      {product.name}
                    </h2>
                    
                    {/* Star Rating */}
                    <div className="mb-5">
                      {renderStars(product.rating)}
                    </div>
                    
                    {/* Why We Love It Section */}
                    <div className="mb-6">
                      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
                        Why We Love It
                      </h3>
                      <ul className="space-y-2">
                        {product.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                            <span className="text-base leading-relaxed text-[#1f2937] dark:text-gray-200">
                              {highlight}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Price */}
                    <p className="mb-6 text-[36px] font-bold text-[#2563eb] md:text-[48px]">
                      {new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0,
                      }).format(product.price)}
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col gap-4 sm:flex-row">
                      <Button
                        size="lg"
                        className="h-12 flex-1 rounded-lg bg-[#2563eb] px-8 text-base font-semibold text-white hover:bg-[#1d4ed8]"
                      >
                        Read Full Review
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-12 flex-1 rounded-lg border-2 border-[#f97316] px-8 text-base font-semibold text-[#f97316] hover:bg-[#f97316] hover:text-white bg-transparent"
                      >
                        Check Price on Amazon
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Arrows - Desktop only */}
        <button
          onClick={scrollPrev}
          className="absolute left-4 top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/50 shadow-lg transition-all hover:bg-white hover:text-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb] md:flex dark:bg-slate-800/50 dark:hover:bg-slate-800"
          aria-label="Previous slide"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          onClick={scrollNext}
          className="absolute right-4 top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/50 shadow-lg transition-all hover:bg-white hover:text-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb] md:flex dark:bg-slate-800/50 dark:hover:bg-slate-800"
          aria-label="Next slide"
        >
          <ChevronRight className="size-6" />
        </button>

        {/* Navigation Dots - Bottom center */}
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                current === index
                  ? "w-6 bg-[#2563eb]"
                  : "w-2 bg-[#d1d5db] hover:bg-[#9ca3af]"
              )}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={current === index ? "true" : "false"}
            />
          ))}
        </div>
      </Carousel>
    </section>
  )
}
