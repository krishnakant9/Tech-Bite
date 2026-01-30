"use client"

import { useState } from "react"
import { TrendingUp, Tag, Mail, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Deal {
  name: string
  originalPrice: number
  salePrice: number
  discount: string
}

interface PopularItem {
  name: string
  views: string
}

const bestDeals: Deal[] = [
  { name: "Samsung Galaxy M54", originalPrice: 27999, salePrice: 23999, discount: "14% OFF" },
  { name: "OnePlus Nord CE 4", originalPrice: 24999, salePrice: 19999, discount: "20% OFF" },
  { name: "Realme Buds Air 5", originalPrice: 4999, salePrice: 3499, discount: "30% OFF" },
]

const popularThisWeek: PopularItem[] = [
  { name: "Samsung Galaxy M54 5G Review", views: "12.4K" },
  { name: "Best Phones Under 20K", views: "8.7K" },
  { name: "Nothing Phone 2a vs OnePlus", views: "6.2K" },
  { name: "TWS Earbuds Comparison", views: "5.1K" },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const [email, setEmail] = useState("")
  const [priceAlertEmail, setPriceAlertEmail] = useState("")

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <aside className={cn("space-y-6", className)}>
      {/* Best Deals Today */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm dark:bg-slate-800">
        <div className="mb-4 flex items-center gap-2">
          <Tag className="size-5 text-[#f97316]" />
          <h3 className="text-lg font-semibold text-[#1f2937] dark:text-white">
            Best Deals Today
          </h3>
        </div>
        <div className="space-y-3">
          {bestDeals.map((deal) => (
            <a
              key={deal.name}
              href="#"
              className="block rounded-lg p-3 transition-colors hover:bg-[#f8fafc] dark:hover:bg-slate-700"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-medium text-[#1f2937] dark:text-gray-200 line-clamp-1">
                  {deal.name}
                </span>
                <span className="shrink-0 rounded bg-red-100 px-1.5 py-0.5 text-xs font-semibold text-red-600">
                  {deal.discount}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-sm font-bold text-[#2563eb]">
                  {formatPrice(deal.salePrice)}
                </span>
                <span className="text-xs text-[#9ca3af] line-through">
                  {formatPrice(deal.originalPrice)}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Popular This Week */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm dark:bg-slate-800">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp className="size-5 text-[#2563eb]" />
          <h3 className="text-lg font-semibold text-[#1f2937] dark:text-white">
            Popular This Week
          </h3>
        </div>
        <div className="space-y-2">
          {popularThisWeek.map((item, index) => (
            <a
              key={item.name}
              href="#"
              className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-[#f8fafc] dark:hover:bg-slate-700"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-xs font-semibold text-[#6b7280] dark:bg-slate-600 dark:text-gray-300">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-[#1f2937] dark:text-gray-200 line-clamp-1">
                  {item.name}
                </span>
                <span className="text-xs text-[#9ca3af]">{item.views} views</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="rounded-xl border border-border bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <Mail className="size-5 text-white" />
          <h3 className="text-lg font-semibold text-white">Newsletter</h3>
        </div>
        <p className="mb-4 text-sm text-blue-100">
          Get the latest reviews and deals straight to your inbox.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            console.log("Newsletter signup:", email)
            setEmail("")
          }}
          className="space-y-3"
        >
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10 border-white/20 bg-white/10 text-white placeholder:text-blue-200"
            required
          />
          <Button
            type="submit"
            className="h-10 w-full bg-white text-[#2563eb] hover:bg-blue-50 font-semibold"
          >
            Subscribe
          </Button>
        </form>
      </div>

      {/* Price Alerts */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm dark:bg-slate-800">
        <div className="mb-3 flex items-center gap-2">
          <Bell className="size-5 text-[#f97316]" />
          <h3 className="text-lg font-semibold text-[#1f2937] dark:text-white">
            Price Alerts
          </h3>
        </div>
        <p className="mb-4 text-sm text-[#6b7280] dark:text-gray-400">
          Get notified when prices drop on your favorite gadgets.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            console.log("Price alert signup:", priceAlertEmail)
            setPriceAlertEmail("")
          }}
          className="space-y-3"
        >
          <Input
            type="email"
            placeholder="your@email.com"
            value={priceAlertEmail}
            onChange={(e) => setPriceAlertEmail(e.target.value)}
            className="h-10"
            required
          />
          <Button
            type="submit"
            variant="outline"
            className="h-10 w-full border-[#f97316] text-[#f97316] hover:bg-[#f97316] hover:text-white bg-transparent font-semibold"
          >
            Set Up Alerts
          </Button>
        </form>
      </div>
    </aside>
  )
}
