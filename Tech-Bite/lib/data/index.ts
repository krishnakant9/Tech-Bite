// Centralized data exports
// Import from this file for all data needs

export * from "./types"
export * from "./products"
export * from "./deals"

// Re-export commonly used functions with simpler names
export { 
  products,
  getProductBySlug,
  getProductsByCategory,
  getRelatedProducts,
  getAllCategories,
  getFeaturedProducts,
  getProductsWithDeals,
} from "./products"

export {
  deals,
  getActiveDealByProductSlug,
  getFeaturedDeals,
  getAllActiveDeals,
  formatTimeRemaining,
} from "./deals"

// Utility functions
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price)
}

export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    smartphones: "Smartphones",
    laptops: "Laptops",
    earphones: "Earphones",
    smartwatches: "Smartwatches",
  }
  return labels[category] || category
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    smartphones: "Smartphone",
    laptops: "Laptop",
    earphones: "Headphones",
    smartwatches: "Watch",
  }
  return icons[category] || "Package"
}
