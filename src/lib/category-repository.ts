import "server-only";

import { getPrisma } from "@/lib/prisma";

export type CatalogCategory = {
  id: number;
  name: string;
  slug: string;
  productCount: number;
};

export async function getCatalogCategories(): Promise<
  CatalogCategory[]
> {
  const prisma = getPrisma();

  const categories = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
      _count: {
        select: {
          products: {
            where: {
              isActive: true,
            },
          },
        },
      },
    },
    orderBy: {
      id: "asc",
    },
  });

  return categories.map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
    productCount: category._count.products,
  }));
}