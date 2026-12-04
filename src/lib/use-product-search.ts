"use client";

import { useEffect, useState } from "react";

import type {
  ProductSort,
  ProductSearchResult,
} from "@/lib/product-repository";

type ProductSearchOptions = {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort: ProductSort;
  page: number;
  limit: number;
  enabled?: boolean;
};

type SearchState =
  | {
      key: string;
      status: "success";
      result: ProductSearchResult;
    }
  | {
      key: string;
      status: "error";
      message: string;
    };

function buildSearchParams(
  options: ProductSearchOptions
): string {
  const params = new URLSearchParams();

  const keyword = options.q?.trim();

  if (keyword) {
    params.set("q", keyword);
  }

  if (options.category) {
    params.set("category", options.category);
  }

  if (options.minPrice !== undefined) {
    params.set(
      "minPrice",
      String(options.minPrice)
    );
  }

  if (options.maxPrice !== undefined) {
    params.set(
      "maxPrice",
      String(options.maxPrice)
    );
  }

  if (options.inStock !== undefined) {
    params.set(
      "inStock",
      String(options.inStock)
    );
  }

  params.set("sort", options.sort);
  params.set("page", String(options.page));
  params.set("limit", String(options.limit));

  return params.toString();
}

export function useProductSearch(
  options: ProductSearchOptions
) {
  const [state, setState] =
    useState<SearchState | null>(null);

  const [retryCount, setRetryCount] =
    useState(0);

  const enabled = options.enabled ?? true;

  const query = buildSearchParams(options);

  const requestKey = `${query}:${retryCount}`;

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const response = await fetch(
          `/api/products?${query}`,
          {
            method: "GET",
            cache: "no-store",
            signal: controller.signal,
            headers: {
              Accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            "Failed to retrieve products."
          );
        }

        const payload = await response.json();

        if (
          payload.success !== true ||
          !Array.isArray(payload.data) ||
          !payload.meta ||
          typeof payload.meta.total !== "number" ||
          typeof payload.meta.page !== "number" ||
          typeof payload.meta.limit !== "number" ||
          typeof payload.meta.totalPages !== "number" ||
          typeof payload.meta.hasNextPage !== "boolean" ||
          typeof payload.meta.hasPreviousPage !== "boolean"
        ) {
          throw new Error(
            "Invalid API response."
          );
        }

        if (controller.signal.aborted) {
          return;
        }

        setState({
          key: requestKey,
          status: "success",
          result: {
            data: payload.data,
            meta: payload.meta,
          },
        });
      } catch {
        if (controller.signal.aborted) {
          return;
        }

        setState({
          key: requestKey,
          status: "error",
          message:
            "商品情報の取得に失敗しました。もう一度お試しください。",
        });
      }
    }

    const timer = window.setTimeout(() => {
      void fetchProducts();
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [enabled, query, requestKey]);

  const currentState =
    enabled && state?.key === requestKey
      ? state
      : null;

  const result =
    currentState?.status === "success"
      ? currentState.result
      : null;

  const error =
    currentState?.status === "error"
      ? currentState.message
      : null;

  const isLoading =
    enabled && currentState === null;

  function retry() {
    setRetryCount((current) => current + 1);
  }

  return {
    result,
    products: result?.data ?? [],
    meta: result?.meta ?? null,
    isLoading,
    error,
    retry,
  };
}