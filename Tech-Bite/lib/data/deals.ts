import type { Deal } from "./types"

// Active deals data
export const deals: Deal[] = [
  {
    id: "deal-samsung-m54",
    productSlug: "samsung-galaxy-m54-5g",
    originalPrice: 28999,
    dealPrice: 23999,
    discount: 17,
    expiresAt: "2026-02-10T23:59:59",
    store: "Amazon",
    link: "https://www.amazon.in/dp/B0EXAMPLE1",
    featured: true,
  },
  {
    id: "deal-realme-12pro",
    productSlug: "realme-12-pro-plus",
    originalPrice: 32999,
    dealPrice: 29999,
    discount: 9,
    expiresAt: "2026-02-08T23:59:59",
    store: "Flipkart",
    link: "https://www.flipkart.com/example2",
    featured: true,
  },
  {
    id: "deal-nothing-2a",
    productSlug: "nothing-phone-2a",
    originalPrice: 24999,
    dealPrice: 21999,
    discount: 12,
    expiresAt: "2026-02-15T23:59:59",
    store: "Amazon",
    link: "https://www.amazon.in/dp/B0EXAMPLE3",
    featured: true,
  },
  {
    id: "deal-sony-earbuds",
    productSlug: "sony-wf-1000xm5",
    originalPrice: 29990,
    dealPrice: 26990,
    discount: 10,
    expiresAt: "2026-02-12T23:59:59",
    store: "Croma",
    link: "https://www.croma.com/example4",
    featured: true,
  },
  {
    id: "deal-samsung-watch",
    productSlug: "samsung-galaxy-watch-7",
    originalPrice: 34999,
    dealPrice: 29999,
    discount: 14,
    expiresAt: "2026-02-20T23:59:59",
    store: "Amazon",
    link: "https://www.amazon.in/dp/B0EXAMPLE5",
    featured: false,
  },
  {
    id: "deal-macbook-air",
    productSlug: "macbook-air-m3",
    originalPrice: 119900,
    dealPrice: 114900,
    discount: 4,
    expiresAt: "2026-02-05T23:59:59",
    store: "Amazon",
    link: "https://www.amazon.in/dp/B0EXAMPLE6",
    featured: true,
  },
]

// Helper functions
export function getActiveDealByProductSlug(productSlug: string): Deal | undefined {
  const now = new Date()
  return deals.find(d => 
    d.productSlug === productSlug && 
    new Date(d.expiresAt) > now
  )
}

export function getFeaturedDeals(): Deal[] {
  const now = new Date()
  return deals.filter(d => 
    d.featured && 
    new Date(d.expiresAt) > now
  )
}

export function getAllActiveDeals(): Deal[] {
  const now = new Date()
  return deals.filter(d => new Date(d.expiresAt) > now)
}

export function formatTimeRemaining(expiresAt: string): string {
  const now = new Date()
  const expiry = new Date(expiresAt)
  const diff = expiry.getTime() - now.getTime()
  
  if (diff <= 0) return "Expired"
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  
  if (days > 0) return `${days}d ${hours}h left`
  if (hours > 0) return `${hours}h left`
  
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  return `${minutes}m left`
}
