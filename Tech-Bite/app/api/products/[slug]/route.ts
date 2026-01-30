import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  props: { params: Promise<{ slug: string }> },
) {
  try {
    const params = await props.params;
    const slug = params.slug;

    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        review: {
          select: {
            slug: true,
            title: true,
            // rating is on Product, not Review
          },
        },
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      {
        error: `Failed to fetch product: ${error instanceof Error ? error.message : String(error)}`,
      },
      { status: 500 },
    );
  }
}
