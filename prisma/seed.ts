import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { products } from "../src/lib/products";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured.");
}

const url = new URL(connectionString);

if (
  url.hostname !== "127.0.0.1" ||
  url.pathname !== "/nexora_commerce"
) {
  throw new Error("Seed is allowed only on the local development database.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const categories = [
  { name: "オーディオ", slug: "audio" },
  { name: "ガジェット", slug: "gadgets" },
  { name: "ファッション", slug: "fashion" },
  { name: "インテリア", slug: "interior" },
  { name: "アクセサリー", slug: "accessories" },
];

async function main() {
  console.log("NEXORA Commerce - Seed started");

  await prisma.$transaction(async (tx) => {
    const categoryMap = new Map<string, number>();

    for (const category of categories) {
      const saved = await tx.category.upsert({
        where: {
          slug: category.slug,
        },
        update: {},
        create: category,
      });

      categoryMap.set(saved.name, saved.id);
    }

    for (const product of products) {
      const categoryId = categoryMap.get(product.category);

      if (categoryId === undefined) {
        throw new Error(
          `Category not found: ${product.category}`
        );
      }

      await tx.product.upsert({
        where: {
          id: product.id,
        },
        update: {},
        create: {
          id: product.id,
          name: product.name,
          brand: product.brand,
          categoryId,
          price: product.price,
          originalPrice: product.originalPrice ?? null,
          rating: product.rating,
          color: product.color,
          visual: product.visual,
          label: product.label ?? null,
          stock: product.stock,
          description: product.description,
          specs: product.specs,
          isActive: true,
        },
      });

      console.log(`Product ready: ${product.name}`);
    }

    await tx.$queryRaw`
      SELECT setval(
        pg_get_serial_sequence('public."Product"', 'id'),
        GREATEST(
          COALESCE((SELECT MAX("id") FROM "Product"), 1),
          (SELECT last_value FROM "Product_id_seq")
        ),
        true
      )
    `;
  });

  const categoryCount = await prisma.category.count();
  const productCount = await prisma.product.count();

  console.log("------------------------------");
  console.log(`Categories: ${categoryCount}`);
  console.log(`Products: ${productCount}`);
  console.log("NEXORA Commerce - Seed completed");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });