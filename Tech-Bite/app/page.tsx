import { HomeClient } from "@/components/home/HomeClient";
import { prisma } from "@/lib/prisma";

// Revalidate every 60 seconds (ISR)
export const revalidate = 60;

export default async function Home() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      take: 12,
      orderBy: { createdAt: "desc" },
      where: { inStock: true },
      select: {
        id: true,
        name: true,
        slug: true,
        category: true,
        price: true,
        specs: true,
        rating: true,
        excerpt: true,
        dealBadge: true,
        thumbnailImage: true,
      },
    }),
    prisma.category.findMany({
      orderBy: { displayOrder: "asc" },
      where: { featured: true },
      select: {
        id: true,
        name: true,
        slug: true,
        icon: true,
      },
    }),
  ]);

  return <HomeClient products={products} categories={categories} />;
}
