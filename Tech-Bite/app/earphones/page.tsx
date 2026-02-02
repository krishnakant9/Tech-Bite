import { CategoryPage } from "@/components/category/CategoryPage"
import { getProductsByCategory } from "@/lib/data"

export const metadata = {
  title: "Best Earphones & Earbuds in India 2026 - Reviews & Buying Guide | TechBudget",
  description: "Find the best wireless earbuds and earphones with ANC, great sound, and long battery life. Expert reviews of AirPods, Sony, Samsung, and more.",
}

const priceRanges = [
  { label: "Under ₹2,000", min: 0, max: 2000 },
  { label: "₹2,000 - ₹5,000", min: 2000, max: 5000 },
  { label: "₹5,000 - ₹10,000", min: 5000, max: 10000 },
  { label: "₹10,000 - ₹20,000", min: 10000, max: 20000 },
  { label: "Above ₹20,000", min: 20000, max: 100000 },
]

const brands = ["Apple", "Sony", "Samsung", "OnePlus", "Bose", "JBL", "Sennheiser", "Jabra"]

const features = [
  "Active Noise Cancellation",
  "Transparency Mode",
  "Wireless Charging",
  "Water Resistant",
  "Hi-Res Audio",
  "Multipoint Connection",
  "Long Battery Life",
]

export default function EarphonesPage() {
  const products = getProductsByCategory("earphones")

  return (
    <CategoryPage
      category="earphones"
      title="Earphones & Earbuds"
      description="Expert reviews of wireless earbuds with ANC, audiophile-grade sound, and all-day comfort."
      products={products}
      priceRanges={priceRanges}
      brands={brands}
      features={features}
    />
  )
}
