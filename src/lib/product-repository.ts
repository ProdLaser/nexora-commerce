import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import type { Product } from "@/lib/products";
import { getPrisma } from "@/lib/prisma";

export type ProductSort =
  | "recommended"
  | "price-low"
  | "price-high"
  | "rating"
  | "newest";

export type ProductQuery = {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort: ProductSort;
  page: number;
  limit: number;
};

export type ProductSearchResult = {
  data: Product[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};

const productSelect = {
  id: true,
  name: true,
  brand: true,
  price: true,
  originalPrice: true,
  rating: true,
  color: true,
  visual: true,
  label: true,
  stock: true,
  description: true,
  specs: true,
  category: {
    select: {
      name: true,
    },
  },
} satisfies Prisma.ProductSelect;

type DatabaseProduct = Prisma.ProductGetPayload<{
  select: typeof productSelect;
}>;

function parseSpecs(
  value: Prisma.JsonValue
): Record<string, string> {
  if (
    value === null ||
    typeof value !== "object" ||
    Array.isArray(value)
  ) {
    throw new Error("Invalid product specifications.");
  }

  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => {
      if (typeof item !== "string") {
        throw new Error("Invalid specification value.");
      }

      return [key, item] as const;
    })
  );
}

function toProduct(row: DatabaseProduct): Product {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    category: row.category.name,
    price: row.price,
    originalPrice: row.originalPrice ?? undefined,
    rating: row.rating,
    color: row.color,
    visual: row.visual,
    label: row.label ?? undefined,
    stock: row.stock,
    description: row.description,
    specs: parseSpecs(row.specs),
  };
}

function escapeSearch(value: string): string {
  return value.replace(/[\\%_]/g, "\\$&");
}

function buildWhere(
  query: ProductQuery
): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {
    isActive: true,
  };

  if (query.q) {
    const keyword = escapeSearch(query.q.trim());

    if (keyword) {
      where.OR = [
        {
          name: {
            contains: keyword,
            mode: "insensitive",
          },
        },
        {
          brand: {
            contains: keyword,
            mode: "insensitive",
          },
        },
        {
          description: {
            contains: keyword,
            mode: "insensitive",
          },
        },
        {
          category: {
            name: {
              contains: keyword,
              mode: "insensitive",
            },
          },
        },
      ];
    }
  }

  if (query.category) {
    where.category = {
      slug: query.category,
    };
  }

  if (
    query.minPrice !== undefined ||
    query.maxPrice !== undefined
  ) {
    where.price = {
      ...(query.minPrice !== undefined
        ? { gte: query.minPrice }
        : {}),
      ...(query.maxPrice !== undefined
        ? { lte: query.maxPrice }
        : {}),
    };
  }

  if (query.inStock === true) {
    where.stock = {
      gt: 0,
    };
  }

  if (query.inStock === false) {
    where.stock = {
      equals: 0,
    };
  }

  return where;
}

function buildOrderBy(
  sort: ProductSort
): Prisma.ProductOrderByWithRelationInput[] {
  switch (sort) {
    case "price-low":
      return [
        { price: "asc" },
        { id: "asc" },
      ];

    case "price-high":
      return [
        { price: "desc" },
        { id: "asc" },
      ];

    case "rating":
      return [
        { rating: "desc" },
        { id: "asc" },
      ];

    case "newest":
      return [
        { createdAt: "desc" },
        { id: "desc" },
      ];

    case "recommended":
    default:
      return [
        { id: "asc" },
      ];
  }
}

export async function getCatalogProducts(): Promise<
  Product[]
> {
  const prisma = getPrisma();

  const products = await prisma.product.findMany({
    where: {
      isActive: true,
    },
    select: productSelect,
    orderBy: {
      id: "asc",
    },
  });

  return products.map(toProduct);
}

export async function searchCatalogProducts(
  query: ProductQuery
): Promise<ProductSearchResult> {
  if (
    !Number.isSafeInteger(query.page) ||
    query.page < 1 ||
    query.page > 1000 ||
    !Number.isSafeInteger(query.limit) ||
    query.limit < 1 ||
    query.limit > 100
  ) {
    throw new Error("Invalid pagination parameters.");
  }

  const prisma = getPrisma();

  const where = buildWhere(query);
  const orderBy = buildOrderBy(query.sort);
  const skip = (query.page - 1) * query.limit;

  const [products, total] = await prisma.$transaction(
    [
      prisma.product.findMany({
        where,
        select: productSelect,
        orderBy,
        skip,
        take: query.limit,
      }),
      prisma.product.count({
        where,
      }),
    ],
    {
      isolationLevel: "RepeatableRead",
    }
  );

  const totalPages = Math.ceil(total / query.limit);

  return {
    data: products.map(toProduct),
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages,
      hasNextPage: query.page < totalPages,
      hasPreviousPage: query.page > 1,
    },
  };
}

export async function getCatalogProductById(
  id: number
): Promise<Product | null> {
  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    id > 2147483647
  ) {
    return null;
  }

  const prisma = getPrisma();

  const product = await prisma.product.findFirst({
    where: {
      id,
      isActive: true,
    },
    select: productSelect,
  });

  return product ? toProduct(product) : null;
}