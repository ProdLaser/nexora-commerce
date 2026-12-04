import { NextResponse, connection } from "next/server";
import { getCatalogProductById } from "@/lib/product-repository";

const responseHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  await connection();

  try {
    const { id } = await params;
    const productId = Number(id);

    if (
      !/^[1-9]\d*$/.test(id) ||
      !Number.isSafeInteger(productId) ||
      productId > 2147483647
    ) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_PRODUCT_ID",
            message: "Invalid product ID.",
          },
        },
        {
          status: 400,
          headers: responseHeaders,
        }
      );
    }

    const product = await getCatalogProductById(productId);

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "PRODUCT_NOT_FOUND",
            message: "Product not found.",
          },
        },
        {
          status: 404,
          headers: responseHeaders,
        }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: product,
      },
      {
        status: 200,
        headers: responseHeaders,
      }
    );
  } catch {
    console.error("[API] GET /api/products/[id] failed");

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "PRODUCT_FETCH_FAILED",
          message: "Failed to retrieve product.",
        },
      },
      {
        status: 500,
        headers: responseHeaders,
      }
    );
  }
}
