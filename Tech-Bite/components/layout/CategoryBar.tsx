"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import {
  Cable,
  Headphones,
  Laptop,
  Smartphone,
  Tag,
  Watch,
} from "lucide-react";
import { useState } from "react";

// Icon mapping from database string to component
const iconMap: Record<string, LucideIcon> = {
  smartphone: Smartphone,
  phones: Smartphone,
  laptop: Laptop,
  laptops: Laptop,
  headphones: Headphones,
  earphones: Headphones,
  smartwatch: Watch,
  accessories: Cable,
  default: Tag,
};

export interface CategoryData {
  id: string;
  name: string;
  slug: string;
  icon: string;
  // count is currently not in DB Product/Category relation but was in seed?
  // DB Category has 'article_count' denormalized in schema??
  // Let's check schema. prisma/schema.prisma doesn't have count.
  // Wait, I didn't add count to schema in Phase 1?
  // Checking schema... "ReviewCount" on Product.
  // Category model has "article_count"? No, I removed it in final schema block in Step 82.
  // So I can't pass count unless I aggregate it.
  // I'll ignore count for now or pass 0.
}

interface CategoryBarProps {
  className?: string;
  categories: CategoryData[]; // Pass from server
}

export function CategoryBar({ className, categories }: CategoryBarProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div
      className={cn(
        "w-full overflow-hidden border-b",
        "border-gray-200 dark:border-slate-700",
        "bg-white dark:bg-slate-900",
        className,
      )}
    >
      <div className='mx-auto max-w-7xl'>
        {/* Mobile scroll indicators */}
        <div className='relative'>
          {/* Left fade - visible on mobile/tablet only */}
          <div className='pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-8 bg-gradient-to-r from-white to-transparent lg:hidden dark:from-slate-900' />

          {/* Categories - scrollable on mobile, centered on desktop */}
          <div className='flex items-center gap-3 overflow-x-auto overscroll-x-contain px-4 py-5 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-4 md:px-6 lg:justify-center lg:gap-6 lg:overflow-x-visible lg:px-8'>
            {categories.map((category) => {
              const Icon =
                iconMap[category.icon.toLowerCase()] || iconMap.default;
              const isActive = activeCategory === category.slug;

              return (
                <a
                  key={category.slug}
                  href={`/${category.slug}`} // Assuming route is /slug
                  onClick={(e) => {
                    // e.preventDefault() // Let it navigate for real now?
                    // If we want client-side filter on homepage, we prevent default.
                    // But if we want simple navigation to category page, we allow it.
                    // For Phase 3, let's treat it as navigation to category pages usually.
                    // BUT homepage uses it for filtering?
                    // The original code was /phones, /laptops.
                    // Let's implement active state logic later or keep it simply as navigation.
                    setActiveCategory(category.slug);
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
                      : "border-2 border-transparent hover:-translate-y-0.5 hover:bg-gray-50 hover:shadow-lg dark:hover:bg-slate-800",
                  )}
                >
                  <Icon
                    className={cn(
                      "size-6 stroke-2 transition-colors duration-200 md:size-7 lg:size-8",
                      isActive
                        ? "text-[#2563eb] dark:text-blue-400"
                        : "text-[#6b7280] group-hover:text-[#2563eb] dark:text-gray-400 dark:group-hover:text-blue-400",
                    )}
                  />
                  <span
                    className={cn(
                      "text-center text-[11px] font-medium leading-tight transition-colors duration-200 md:text-xs lg:text-sm",
                      isActive
                        ? "text-[#2563eb] dark:text-blue-400"
                        : "text-[#374151] group-hover:text-[#1f2937] dark:text-gray-300 dark:group-hover:text-white",
                    )}
                  >
                    {category.name}
                  </span>
                  {/* Removed Count badge for now as it's not in schema easily */}
                </a>
              );
            })}
          </div>

          {/* Right fade - visible on mobile/tablet only */}
          <div className='pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-8 bg-gradient-to-l from-white to-transparent lg:hidden dark:from-slate-900' />
        </div>
      </div>
    </div>
  );
}
