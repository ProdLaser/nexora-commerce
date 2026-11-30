import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import ProductDetail from "@/components/ProductDetail";
import { products, getProduct } from "@/lib/products";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: String(product.id),
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;

  const product = getProduct(Number(id));

  if (!product || String(product.id) !== id) {
    return {
      title: "商品が見つかりません | NEXORA",
    };
  }

  return {
    title: `${product.name} | NEXORA`,
    description: product.description,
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
            style={{ backgroundColor: "#e5e6e9" }}
          />

          <div className="detail-info">
            <div className="section-kicker">
              NEXORA COLLECTION
            </div>

            <h1>商品情報を読み込み中...</h1>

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

            <p className="detail-description">
              商品データを取得しています。
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

async function ProductContent({ params }: Props) {
  const { id } = await params;

  const product = getProduct(Number(id));

  if (!product || String(product.id) !== id) {
    notFound();
  }

  return (
    <ProductDetail
      key={product.id}
      product={product}
    />
  );
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductLoading />}>
      <ProductContent params={params} />
    </Suspense>
  );
}