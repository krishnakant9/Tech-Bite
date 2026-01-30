import { prisma } from "./lib/prisma";

async function verify() {
  const catCount = await prisma.category.count();
  const prodCount = await prisma.product.count();
  const reviewCount = await prisma.review.count();

  console.log(`VERIFICATION RESULT:`);
  console.log(`Categories: ${catCount}`);
  console.log(`Products: ${prodCount}`);
  console.log(`Reviews: ${reviewCount}`);
}

verify()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
