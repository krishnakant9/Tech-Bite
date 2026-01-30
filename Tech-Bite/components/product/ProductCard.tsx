"use client"

import Image from "next/image"
import { Star, Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

type DealBadge = "best-value" | "top-pick" | "budget-king" | "editor-choice" | null

interface ProductCardProps {
  image: string
  name: string
  category: string
  price: number
  specs: string[]
  rating: number
  excerpt: string
  dealBadge?: DealBadge
  isCompareSelected?: boolean
  onCompareChange?: (checked: boolean) => void
  onReadReview?: () => void
  onCheckPrice?: () => void
  className?: string
}

const dealBadgeConfig: Record<NonNullable<DealBadge>, { label: string; className: string }> = {
  "best-value": { label: "Best Value", className: "bg-green-500 text-white" },
  "top-pick": { label: "Top Pick", className: "bg-accent text-white" },
  "budget-king": { label: "Budget King", className: "bg-emerald-600 text-white" },
  "editor-choice": { label: "Editor's Choice", className: "bg-primary text-white" },
}

export function ProductCard({
  image,
  name,
  category,
  price,
  specs,
  rating,
  excerpt,
  dealBadge,
  isCompareSelected = false,
  onCompareChange,
  onReadReview,
  onCheckPrice,
  className,
}: ProductCardProps) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-border bg-[#f8fafc] shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 dark:bg-card",
        className
      )}
    >
      {/* Image Container with 16:9 aspect ratio */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={image || "/placeholder.svg"}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Category Badge - Top Left */}
        <Badge
          className="absolute top-3 left-3 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {category}
        </Badge>

        {/* Deal Badge - Top Right */}
        {dealBadge && (
          <Badge
            className={cn(
              "absolute top-3 right-3 font-semibold shadow-md",
              dealBadgeConfig[dealBadge].className
            )}
          >
            {dealBadgeConfig[dealBadge].label}
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* Product Name */}
        <h3 className="text-lg font-semibold leading-tight text-card-foreground line-clamp-2">
          {name}
        </h3>

        {/* Price - Prominent */}
        <div className="flex flex-col">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Starting at
          </span>
          <p className="text-2xl font-bold text-primary">
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }).format(price)}
          </p>
        </div>

        {/* Quick Specs - 3 bullet points */}
        <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
          {specs.slice(0, 3).map((spec, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent shrink-0" />
              <span className="truncate">{spec}</span>
            </li>
          ))}
        </ul>

        {/* Star Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={cn(
                  "size-4",
                  index < fullStars
                    ? "fill-accent text-accent"
                    : index === fullStars && hasHalfStar
                      ? "fill-accent/50 text-accent"
                      : "fill-muted text-muted"
                )}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-card-foreground">
            {rating.toFixed(1)}/5
          </span>
        </div>

        {/* Excerpt - 2 lines */}
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {excerpt}
        </p>

        {/* Compare Checkbox */}
        <label
          className={cn(
            "flex items-center gap-2 cursor-pointer rounded-md px-2 py-1.5 -mx-2 transition-colors",
            isCompareSelected
              ? "bg-primary/10 text-primary"
              : "hover:bg-muted text-muted-foreground"
          )}
        >
          <Checkbox
            checked={isCompareSelected}
            onCheckedChange={(checked) => onCompareChange?.(checked as boolean)}
            className={cn(
              "border-2",
              isCompareSelected && "border-primary bg-primary text-primary-foreground"
            )}
          />
          <span className="text-sm font-medium">
            {isCompareSelected ? "Added to Compare" : "Add to Compare"}
          </span>
          {isCompareSelected && <Check className="size-4 ml-auto" />}
        </label>

        {/* Buttons */}
        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button
            onClick={onReadReview}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
          >
            Read Review
          </Button>
          <Button
            onClick={onCheckPrice}
            variant="ghost"
            className="flex-1 text-accent hover:bg-accent/10 hover:text-accent text-sm font-medium bg-transparent"
          >
            Check Price
          </Button>
        </div>
      </div>
    </article>
  )
}
