import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const limit = parseInt(searchParams.get("limit") || "10");

    if (!query || query.length < 2) {
      return NextResponse.json({ products: [], reviews: [] });
    }

    const [products, reviews] = await Promise.all([
      prisma.product.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { brand: { contains: query, mode: "insensitive" } },
            { category: { contains: query, mode: "insensitive" } },
            { specs: { hasSome: [query] } },
          ],
          inStock: true,
        },
        take: limit,
        select: {
          id: true,
          name: true,
          slug: true,
          category: true,
          price: true,
          thumbnailImage: true,
          rating: true,
          specs: true,
          excerpt: true,
        },
      }),
      prisma.review.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: "insensitive" } },
            { verdict: { contains: query, mode: "insensitive" } },
          ],
        },
        take: limit,
        select: {
          id: true,
          title: true,
          slug: true,
          publishedAt: true,
          verdict: true,
          readTime: true,
        },
      }),
    ]);

    // Log search query asynchronously (fire & forget)
    // We only log if we found results, or log everything? Log everything.
    prisma.searchQuery
      .create({
        data: {
          query,
          resultsCount: products.length + reviews.length,
        },
      })
      .catch(console.error);

    return NextResponse.json({ products, reviews });
  } catch (error) {
    console.error("Error searching:", error);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
