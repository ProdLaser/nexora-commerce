import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";

import { CatalogProvider } from "@/lib/catalog-context";
import { getCatalogProducts } from "@/lib/product-repository";
import { getCatalogCategories } from "@/lib/category-repository";

import "./globals.css";
import "./commerce.css";

export const metadata: Metadata = {
  title: "NEXORA | 欲しいものが、ここにある。",
  description:
    "ファッション、家電、オーディオ、生活雑貨などを取り扱う総合ECサイト。",
  applicationName: "NEXORA Commerce",
};

function CatalogLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
        backgroundColor: "#f7f7f7",
        color: "#111111",
      }}
    >
      <div
        style={{
          fontSize: "36px",
          fontWeight: 800,
          letterSpacing: "-2px",
        }}
      >
        NEXORA.
      </div>

      <div
        style={{
          fontSize: "12px",
          letterSpacing: "3px",
          color: "#777777",
        }}
      >
        LOADING CATALOG
      </div>

      <p style={{ fontSize: "13px" }}>
        商品情報を読み込んでいます...
      </p>
    </div>
  );
}

async function CatalogLayout({
  children,
}: {
  children: ReactNode;
}) {
  await connection();

  const [products, categories] = await Promise.all([
    getCatalogProducts(),
    getCatalogCategories(),
  ]);

  return (
    <CatalogProvider
      products={products}
      categories={categories}
    >
      {children}
    </CatalogProvider>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ja" data-scroll-behavior="smooth">
      <body>
        <Suspense fallback={<CatalogLoading />}>
          <CatalogLayout>
            {children}
          </CatalogLayout>
        </Suspense>
      </body>
    </html>
  );
}