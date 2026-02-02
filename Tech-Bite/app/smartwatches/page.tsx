import { CategoryPage } from "@/components/category/CategoryPage"
import { getProductsByCategory } from "@/lib/data"

export const metadata = {
  title: "Best Smartwatches in India 2026 - Reviews & Buying Guide | TechBudget",
  description: "Find the best smartwatches for fitness tracking, health monitoring, and everyday use. Expert reviews of Apple Watch, Samsung Galaxy Watch, and more.",
}

const priceRanges = [
  { label: "Under ₹5,000", min: 0, max: 5000 },
  { label: "₹5,000 - ₹15,000", min: 5000, max: 15000 },
  { label: "₹15,000 - ₹30,000", min: 15000, max: 30000 },
  { label: "₹30,000 - ₹50,000", min: 30000, max: 50000 },
  { label: "Above ₹50,000", min: 50000, max: 200000 },
]

const brands = ["Apple", "Samsung", "Google", "Amazfit", "Garmin", "Fitbit", "OnePlus", "Noise"]

const features = [
  "ECG Monitor",
  "Blood Oxygen",
  "GPS",
  "Always-On Display",
  "Water Resistant",
  "Call Support",
  "Sleep Tracking",
  "Long Battery Life",
]

export default function SmartwatchesPage() {
  const products = getProductsByCategory("smartwatches")

  return (
    <CategoryPage
      category="smartwatches"
      title="Smartwatches"
      description="Expert reviews of smartwatches for fitness, health tracking, and staying connected."
      products={products}
      priceRanges={priceRanges}
      brands={brands}
      features={features}
    />
  )
}
