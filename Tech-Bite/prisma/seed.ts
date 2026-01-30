import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Start seeding ...");

  // Seed Categories
  const categories = [
    {
      name: "Smartphones",
      slug: "phones",
      description:
        "Reviews and comparisons of the best smartphones under ₹30,000",
      icon: "smartphone",
      displayOrder: 1,
      metaTitle: "Best Budget Smartphones in India",
      metaDescription:
        "Expert reviews of budget smartphones from Samsung, OnePlus, Xiaomi, and more.",
      featured: true,
    },
    {
      name: "Laptops",
      slug: "laptops",
      description: "Affordable laptops for students and professionals",
      icon: "laptop",
      displayOrder: 2,
      metaTitle: "Best Budget Laptops",
      metaDescription: "Reviews of value-for-money laptops.",
      featured: true,
    },
    {
      name: "Earphones",
      slug: "earphones",
      description: "Best TWS and wired earphones on a budget",
      icon: "headphones",
      displayOrder: 3,
      metaTitle: "Best Budget Earphones",
      metaDescription: "Sound quality reviews for budget earphones.",
      featured: false,
    },
  ];

  for (const cat of categories) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    console.log(`Created category: ${category.name}`);
  }

  // Seed Product: Samsung Galaxy M54 5G
  // Using specific UUID/CUID if needed, or letting Prisma generate it.
  // We'll let Prisma generate IDs but use unique slugs to avoid duplicates.

  const samsungProduct = await prisma.product.upsert({
    where: { slug: "samsung-galaxy-m54-5g" },
    update: {},
    create: {
      name: "Samsung Galaxy M54 5G",
      slug: "samsung-galaxy-m54-5g",
      category: "Smartphones",
      categorySlug: "phones",
      brand: "Samsung",
      price: 23999,
      originalPrice: 27999,
      images: ["/images/samsung-galaxy-m54.jpg"],
      thumbnailImage: "/images/samsung-galaxy-m54.jpg",
      rating: 4.5,
      reviewCount: 127,
      specs: [
        "Snapdragon 7 Gen 2",
        "8GB RAM / 128GB Storage",
        "6000mAh Battery",
      ],
      excerpt:
        "The Samsung Galaxy M54 5G delivers exceptional value with its powerful processor, stunning display, and marathon battery life.",
      dealBadge: "best-value",
      amazonLink: "https://amazon.in", // Placeholder
      flipkartLink: "https://flipkart.com", // Placeholder
      inStock: true,
      featured: true,
      publishedAt: new Date(),
    },
  });
  console.log(`Created product: ${samsungProduct.name}`);

  // Seed Review for Samsung M54
  const samsungReview = await prisma.review.upsert({
    where: { slug: "samsung-galaxy-m54-5g-review" },
    update: {},
    create: {
      productId: samsungProduct.id,
      slug: "samsung-galaxy-m54-5g-review",
      title: "Samsung Galaxy M54 5G Review: The Battery King?",
      content: "The Samsung Galaxy M54 5G offers exceptional value...", // Truncated for seed
      verdict:
        "A top pick for budget-conscious users seeking battery life and display quality.",
      pros: ["120Hz Super AMOLED", "6000mAh Battery", "One UI"],
      cons: ["No charger in box", "Plastic build"],
      images: ["/images/samsung-galaxy-m54.jpg"],
      readTime: 8,
      metaTitle: "Samsung Galaxy M54 5G Review",
      metaDescription: "In-depth review of the Samsung Galaxy M54 5G.",
      viewCount: 1542,
      featured: true,
      sections: {
        create: [
          {
            heading: "Design & Build",
            content: "The phone features a familiar Samsung design...",
            order: 1,
          },
          {
            heading: "Display",
            content: "The 6.7-inch Super AMOLED display is stunning...",
            order: 2,
          },
          {
            heading: "Performance",
            content: "Powered by Snapdragon 7 Gen 1...",
            order: 3,
          },
          {
            heading: "Battery Life",
            content: "The 6000mAh battery is a standout...",
            order: 4,
          },
        ],
      },
    },
  });
  console.log(`Created review: ${samsungReview.title}`);

  // Seed other products without reviews for now to populate grid
  const otherProducts = [
    {
      name: "OnePlus Nord CE 4 Lite",
      slug: "oneplus-nord-ce-4-lite",
      category: "Smartphones",
      categorySlug: "phones",
      brand: "OnePlus",
      price: 19999,
      images: ["/images/nothing-phone-2a.jpg"], // Using placeholder from analysis
      thumbnailImage: "/images/nothing-phone-2a.jpg",
      rating: 4.2,
      specs: ["Snapdragon 695", "8GB RAM", "5500mAh"],
      excerpt: "A solid mid-range contender with smooth performance.",
      dealBadge: "budget-king",
    },
    {
      name: "Realme 12 Pro+ 5G",
      slug: "realme-12-pro-plus",
      category: "Smartphones",
      categorySlug: "phones",
      brand: "Realme",
      price: 29999,
      images: ["/images/realme-12-pro-plus.jpg"],
      thumbnailImage: "/images/realme-12-pro-plus.jpg",
      rating: 4.7,
      specs: ["Snapdragon 7s Gen 2", "Periscope Lens"],
      excerpt: "Flagship-level camera capabilities in mid-range.",
      dealBadge: "editor-choice",
    },
    {
      name: "Nothing Phone 2a",
      slug: "nothing-phone-2a",
      category: "Smartphones",
      categorySlug: "phones",
      brand: "Nothing",
      price: 21999,
      images: ["/images/nothing-phone-2a.jpg"],
      thumbnailImage: "/images/nothing-phone-2a.jpg",
      rating: 4.3,
      specs: ["Dimensity 7200", "Glyph Interface"],
      excerpt: "Unique design meets solid performance.",
      dealBadge: "top-pick",
    },
  ];

  for (const prod of otherProducts) {
    const p = await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {},
      create: {
        ...prod,
        originalPrice: prod.price + 2000,
        reviewCount: Math.floor(Math.random() * 100),
        specs: prod.specs,
        images: prod.images,
        thumbnailImage: prod.thumbnailImage,
        dealBadge: prod.dealBadge,
        featured: true,
      },
    });
    console.log(`Created product: ${p.name}`);
  }

  console.log("Seeding finished.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
