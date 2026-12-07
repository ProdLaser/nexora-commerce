import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { products } from "../src/lib/products";

const EXPECTED_DATABASE = "neondb";
const EXPECTED_HOST_SUFFIX = ".neon.tech";
const EXPECTED_SSL_MODE = "verify-full";

const categories = [
  { name: "オーディオ", slug: "audio" },
  { name: "ガジェット", slug: "gadgets" },
  { name: "ファッション", slug: "fashion" },
  { name: "インテリア", slug: "interior" },
  { name: "アクセサリー", slug: "accessories" },
] as const;

function sanitizeErrorMessage(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error);
  return raw.replace(
    /postgres(?:ql)?:\/\/[^\s'"]+/gi,
    "postgresql://[REDACTED]"
  );
}

function validateNeonConnectionUrl(rawUrl: string | undefined): {
  connectionString: string;
  host: string;
  database: string;
  sslMode: string;
} {
  if (!rawUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("DATABASE_URL is not a valid URL.");
  }

  if (parsed.protocol !== "postgresql:" && parsed.protocol !== "postgres:") {
    throw new Error("DATABASE_URL must use the postgresql:// protocol.");
  }

  const host = parsed.hostname.toLowerCase();
  if (!host.endsWith(EXPECTED_HOST_SUFFIX)) {
    throw new Error(
      `Seed aborted: host "${host}" is not a Neon endpoint (*${EXPECTED_HOST_SUFFIX}).`
    );
  }

  const database = parsed.pathname.replace(/^\//, "");
  if (database !== EXPECTED_DATABASE) {
    throw new Error(
      `Seed aborted: database "${database}" does not match expected "${EXPECTED_DATABASE}".`
    );
  }

  const sslMode = parsed.searchParams.get("sslmode") ?? "";
  if (sslMode !== EXPECTED_SSL_MODE) {
    throw new Error(
      `Seed aborted: sslmode must be "${EXPECTED_SSL_MODE}" (received "${sslMode || "none"}").`
    );
  }

  return {
    connectionString: rawUrl,
    host,
    database,
    sslMode,
  };
}

async function main(): Promise<void> {
  if (process.env.ALLOW_NEON_SEED !== "true") {
    throw new Error(
      'Seed aborted: set ALLOW_NEON_SEED="true" explicitly to run Neon seeding.'
    );
  }

  const target = validateNeonConnectionUrl(process.env.DATABASE_URL);
  const adapter = new PrismaPg({ connectionString: target.connectionString });
  const prisma = new PrismaClient({ adapter });

  try {
    console.log("NEXORA Commerce - Neon seed started");
    console.log(
      `Target host: ${target.host} / database: ${target.database} / sslmode: ${target.sslMode}`
    );

    const dbIdentity = await prisma.$queryRaw<
      Array<{ database: string; role: string }>
    >`SELECT current_database() AS database, current_user AS role`;

    const actualDatabase = dbIdentity[0]?.database;
    const actualRole = dbIdentity[0]?.role;

    if (actualDatabase !== EXPECTED_DATABASE) {
      throw new Error(
        `Seed aborted: connected database "${actualDatabase ?? "unknown"}" does not match "${EXPECTED_DATABASE}".`
      );
    }

    console.log(
      `Verified DB session: database=${actualDatabase}, role=${actualRole ?? "unknown"}`
    );

    const beforeCategoryCount = await prisma.category.count();
    const beforeProductCount = await prisma.product.count();

    console.log(
      `Before seed -> Categories: ${beforeCategoryCount}, Products: ${beforeProductCount}`
    );

    await prisma.$transaction(async (tx) => {
      const categoryMap = new Map<string, number>();

      for (const category of categories) {
        const saved = await tx.category.upsert({
          where: { slug: category.slug },
          update: {},
          create: {
            name: category.name,
            slug: category.slug,
          },
        });
        categoryMap.set(saved.name, saved.id);
      }

      for (const product of products) {
        const categoryId = categoryMap.get(product.category);

        if (categoryId === undefined) {
          throw new Error(`Category not found for product: ${product.category}`);
        }

        await tx.product.upsert({
          where: { id: product.id },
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
      }

      await tx.$queryRaw`
        SELECT setval(
          pg_get_serial_sequence('public."Category"', 'id'),
          GREATEST(
            COALESCE((SELECT MAX("id") FROM "Category"), 1),
            (SELECT last_value FROM "Category_id_seq")
          ),
          true
        )
      `;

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

    const afterCategoryCount = await prisma.category.count();
    const afterProductCount = await prisma.product.count();

    const registeredProducts = await prisma.product.findMany({
      orderBy: { id: "asc" },
      select: {
        id: true,
        name: true,
        price: true,
        stock: true,
        category: {
          select: { name: true },
        },
      },
    });

    console.log("------------------------------");
    console.log(
      `After seed  -> Categories: ${afterCategoryCount}, Products: ${afterProductCount}`
    );
    console.log("Registered products:");
    for (const item of registeredProducts) {
      console.log(
        `  #${item.id} | ${item.name} | ¥${item.price.toLocaleString("ja-JP")} | stock: ${item.stock} | ${item.category.name}`
      );
    }
    console.log("NEXORA Commerce - Neon seed completed");
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("Neon seed failed:", sanitizeErrorMessage(error));
  process.exitCode = 1;
});
