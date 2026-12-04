import type { Metadata } from "next";

import { cache, Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import ProductDetail from "@/components/ProductDetail";

import {
  getCatalogProductById,
} from "@/lib/product-repository";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const MAX_PRODUCT_ID = 2147483647;

function parseProductId(
  value: string
): number | null {
  if (!/^[1-9]\d*$/.test(value)) {
    return null;
  }

  const id = Number(value);

  if (
    !Number.isSafeInteger(id) ||
    id < 1 ||
    id > MAX_PRODUCT_ID
  ) {
    return null;
  }

  return id;
}

const loadProduct = cache(
  async (id: number) => {
    await connection();

    return getCatalogProductById(id);
  }
);

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;

  const productId = parseProductId(id);

  if (productId === null) {
    return {
      title: "商品が見つかりません | NEXORA",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const product = await loadProduct(productId);

  if (!product) {
    return {
      title: "商品が見つかりません | NEXORA",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${product.name} | NEXORA`,
    description: product.description,

    openGraph: {
      title: `${product.name} | NEXORA`,
      description: product.description,
      siteName: "NEXORA Commerce",
      type: "website",
      locale: "ja_JP",
    },

    twitter: {
      card: "summary",
      title: `${product.name} | NEXORA`,
      description: product.description,
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

function ProductLoading() {
  return (
    <div className="site">
      <div className="announcement">
        NEXORA GRAND OPENING — 次世代のショッピング体験
      </div>

      <header className="header">
        <div className="header-inner">
          <span className="logo">
            NEXORA<span>.</span>
          </span>
        </div>
      </header>

      <main
        className="main-container detail-container"
        aria-busy="true"
        aria-label="商品情報を読み込み中"
      >
        <div className="breadcrumb">
          ホーム / 商品詳細
        </div>

        <section className="detail-grid">
          <div
            className="detail-visual animate-pulse"
            style={{
              backgroundColor: "#e5e6e9",
            }}
          />

          <div className="detail-info">
            <div className="section-kicker">
              NEXORA COLLECTION
            </div>

            <h1>
              商品情報を読み込み中...
            </h1>

            <div
              className="animate-pulse"
              style={{
                height: "32px",
                width: "50%",
                background: "#e5e6e9",
                borderRadius: "8px",
                marginTop: "24px",
              }}
            />

            <p
              className="detail-description"
              role="status"
            >
              最新の商品データを取得しています。
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

async function ProductContent({
  params,
}: Props) {
  const { id } = await params;

  const productId = parseProductId(id);

  if (productId === null) {
    notFound();
  }

  const product = await loadProduct(productId);

  if (!product) {
    notFound();
  }

  return (
    <ProductDetail
      key={product.id}
      product={product}
    />
  );
}

export default function ProductPage({
  params,
}: Props) {
  return (
    <Suspense fallback={<ProductLoading />}>
      <ProductContent params={params} />
    </Suspense>
  );
}