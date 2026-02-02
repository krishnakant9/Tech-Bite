"use client"

import { useState } from "react"
import { Smartphone, Laptop, Headphones, Watch, Cable } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface Category {
  name: string
  icon: LucideIcon
  count: number
  href: string
  slug: string
}

const categories: Category[] = [
  { name: "Smartphones", icon: Smartphone, count: 47, href: "/phones", slug: "phones" },
  { name: "Laptops", icon: Laptop, count: 32, href: "/laptops", slug: "laptops" },
  { name: "Earphones", icon: Headphones, count: 28, href: "/earphones", slug: "earphones" },
  { name: "Smartwatches", icon: Watch, count: 19, href: "/smartwatches", slug: "smartwatches" },
  { name: "Accessories", icon: Cable, count: 24, href: "/accessories", slug: "accessories" },
]

interface CategoryBarProps {
  className?: string
}

export function CategoryBar({ className }: CategoryBarProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  return (
    <div className={cn(
      "w-full overflow-hidden border-b",
      "border-gray-200 dark:border-slate-700",
      "bg-white dark:bg-slate-900",
      className
    )}>
      <div className="mx-auto max-w-7xl">
        {/* Mobile scroll indicators */}
        <div className="relative">
          {/* Left fade - visible on mobile/tablet only */}
          <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-8 bg-gradient-to-r from-white to-transparent lg:hidden dark:from-slate-900" />
          
          {/* Categories - scrollable on mobile, centered on desktop */}
          <div 
            className="flex items-center gap-3 overflow-x-auto overscroll-x-contain px-4 py-5 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-4 md:px-6 lg:justify-center lg:gap-6 lg:overflow-x-visible lg:px-8"
          >
            {categories.map((category) => {
              const Icon = category.icon
              const isActive = activeCategory === category.slug

              return (
                <a
                  key={category.slug}
                  href={category.href}
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveCategory(category.slug)
                  }}
                  className={cn(
                    "group relative flex shrink-0",
                    "min-w-[110px] w-[110px]",
                    "flex-col items-center gap-1.5 rounded-xl px-2 py-3",
                    "transition-all duration-200",
                    "md:min-w-[130px] md:w-[130px] md:gap-2 md:px-3 md:py-4",
                    "lg:w-auto lg:min-w-0 lg:flex-1 lg:px-6",
                    isActive
                      ? "border-2 border-[#2563eb] bg-[#eff6ff] dark:border-blue-500 dark:bg-blue-900/30"
                      : "border-2 border-transparent hover:-translate-y-0.5 hover:bg-gray-50 hover:shadow-lg dark:hover:bg-slate-800"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-6 stroke-2 transition-colors duration-200 md:size-7 lg:size-8",
                      isActive
                        ? "text-[#2563eb] dark:text-blue-400"
                        : "text-[#6b7280] group-hover:text-[#2563eb] dark:text-gray-400 dark:group-hover:text-blue-400"
                    )}
                  />
                  <span
                    className={cn(
                      "text-center text-[11px] font-medium leading-tight transition-colors duration-200 md:text-xs lg:text-sm",
                      isActive
                        ? "text-[#2563eb] dark:text-blue-400"
                        : "text-[#374151] group-hover:text-[#1f2937] dark:text-gray-300 dark:group-hover:text-white"
                    )}
                  >
                    {category.name}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-medium md:text-xs",
                      "transition-colors duration-200",
                      isActive
                        ? "bg-[#2563eb] text-white"
                        : "bg-[#e5e7eb] text-[#6b7280] group-hover:bg-[#dbeafe] group-hover:text-[#2563eb] dark:bg-slate-700 dark:text-gray-400 dark:group-hover:bg-blue-900/50 dark:group-hover:text-blue-400"
                    )}
                  >
                    {category.count}
                  </span>
                </a>
              )
            })}
          </div>

          {/* Right fade - visible on mobile/tablet only */}
          <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-8 bg-gradient-to-l from-white to-transparent lg:hidden dark:from-slate-900" />
        </div>
      </div>
    </div>
  )
}
