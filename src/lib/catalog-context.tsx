"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

import type { Product } from "@/lib/products";
import type { CatalogCategory } from "@/lib/category-repository";

type CatalogContextValue = {
  products: Product[];
  categories: CatalogCategory[];
  getProduct: (id: number) => Product | undefined;
};

type CatalogProviderProps = {
  children: ReactNode;
  products: Product[];
  categories: CatalogCategory[];
};

const CatalogContext =
  createContext<CatalogContextValue | null>(null);

export function CatalogProvider({
  children,
  products,
  categories,
}: CatalogProviderProps) {
  const value = useMemo<CatalogContextValue>(() => {
    const productMap = new Map(
      products.map((product) => [
        product.id,
        product,
      ])
    );

    return {
      products,
      categories,
      getProduct: (id: number) =>
        productMap.get(id),
    };
  }, [products, categories]);

  return (
    <CatalogContext.Provider value={value}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  const context = useContext(CatalogContext);

  if (!context) {
    throw new Error(
      "useCatalog must be used within CatalogProvider."
    );
  }

  return context;
}