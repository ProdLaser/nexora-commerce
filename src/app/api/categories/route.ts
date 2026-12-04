import { NextResponse, connection } from "next/server";
import { getCatalogCategories } from "@/lib/category-repository";

const responseHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function GET() {
  await connection();

  try {
    const categories = await getCatalogCategories();

    return NextResponse.json(
      {
        success: true,
        data: categories,
        meta: {
          total: categories.length,
          totalProducts: categories.reduce(
            (total, category) => total + category.productCount,
            0
          ),
        },
      },
      {
        status: 200,
        headers: responseHeaders,
      }
    );
  } catch {
    console.error("[API] GET /api/categories failed");

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "CATEGORIES_FETCH_FAILED",
          message: "Failed to retrieve categories.",
        },
      },
      {
        status: 500,
        headers: responseHeaders,
      }
    );
  }
}