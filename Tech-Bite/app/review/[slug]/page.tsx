import { ReviewContent, ReviewData } from "@/components/review/ReviewContent";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const reviews = await prisma.review.findMany({ select: { slug: true } });
  return reviews.map((review) => ({
    slug: review.slug,
  }));
}

export default async function ReviewPage(props: PageProps) {
  const params = await props.params;
  const { slug } = params;

  const review = await prisma.review.findUnique({
    where: { slug },
    include: {
      product: true,
      sections: { orderBy: { order: "asc" } },
    },
  });

  if (!review) notFound();

  // Fetch related products (same category)
  const related = await prisma.product.findMany({
    where: {
      categorySlug: review.product.categorySlug,
      NOT: { id: review.productId },
    },
    take: 3,
    select: {
      name: true,
      price: true,
      slug: true,
      thumbnailImage: true,
    },
  });

  // Transform data to ReviewData
  const data: ReviewData = {
    slug: review.slug,
    name: review.product.name,
    category: review.product.category,
    rating: review.product.rating,
    price: review.product.price,
    image: review.product.thumbnailImage,
    verdict: review.verdict,
    pros: review.pros,
    cons: review.cons,
    specs: review.product.specs,
    sections: review.sections.map((s) => ({
      id: s.id,
      title: s.heading,
      content: s.content,
    })),
    author: review.author,
    publishDate: review.publishedAt.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    readingTime: `${review.readTime} min read`,
    relatedProducts: related.map((r) => ({
      name: r.name,
      price: r.price,
      slug: r.slug,
      image: r.thumbnailImage,
    })),
    amazonLink: review.product.amazonLink,
    flipkartLink: review.product.flipkartLink,
  };

  return <ReviewContent data={data} />;
}
