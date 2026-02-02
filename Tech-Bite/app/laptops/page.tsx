import { CategoryPage } from "@/components/category/CategoryPage"
import { getProductsByCategory } from "@/lib/data"

export const metadata = {
  title: "Best Laptops in India 2026 - Reviews & Buying Guide | TechBudget",
  description: "Find the best laptops for work, gaming, and students. Expert reviews, comparisons, and deals on MacBooks, Windows laptops, and Chromebooks.",
}

const priceRanges = [
  { label: "Under ₹40,000", min: 0, max: 40000 },
  { label: "₹40,000 - ₹60,000", min: 40000, max: 60000 },
  { label: "₹60,000 - ₹80,000", min: 60000, max: 80000 },
  { label: "₹80,000 - ₹1,00,000", min: 80000, max: 100000 },
  { label: "Above ₹1,00,000", min: 100000, max: 500000 },
]

const brands = ["Apple", "Dell", "HP", "Lenovo", "Asus", "Acer", "Microsoft"]

const features = [
  "Touchscreen",
  "2-in-1 Convertible",
  "Gaming",
  "Ultrabook",
  "M-series Chip",
  "Intel Core Ultra",
  "AMD Ryzen",
  "4K Display",
]

export default function LaptopsPage() {
  const products = getProductsByCategory("laptops")

  return (
    <CategoryPage
      category="laptops"
      title="Laptops"
      description="Expert reviews and comparisons of the best laptops for every budget and use case."
      products={products}
      priceRanges={priceRanges}
      brands={brands}
      features={features}
    />
  )
}
