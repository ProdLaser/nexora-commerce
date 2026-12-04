import { NextResponse, connection } from "next/server";

import { searchCatalogProducts } from "@/lib/product-repository";

import {
  parseProductQuery,
  ProductQueryError,
} from "@/lib/product-query";

const responseHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function GET(request: Request) {
  await connection();

  try {
    const url = new URL(request.url);

    const query = parseProductQuery(
      url.searchParams
    );

    const result = await searchCatalogProducts(query);

    return NextResponse.json(
      {
        success: true,
        data: result.data,
        meta: result.meta,
      },
      {
        status: 200,
        headers: responseHeaders,
      }
    );
  } catch (error) {
    if (error instanceof ProductQueryError) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_QUERY_PARAMETERS",
            message: error.message,
          },
        },
        {
          status: 400,
          headers: responseHeaders,
        }
      );
    }

    console.error("[API] GET /api/products failed");

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "PRODUCTS_FETCH_FAILED",
          message: "Failed to retrieve products.",
        },
      },
      {
        status: 500,
        headers: responseHeaders,
      }
    );
  }
}