"use client";

import {
  useMemo,
  useSyncExternalStore,
} from "react";

import { useCatalog } from "@/lib/catalog-context";
import { getProduct as getLegacyProduct } from "@/lib/products";
import type { Product } from "@/lib/products";

type StoreState = {
  cart: Record<number, number>;
  favorites: number[];
};

const STORAGE_KEY = "nexora-commerce-v1";
const EVENT_NAME = "nexora-store-change";
const EMPTY = '{"cart":{},"favorites":[]}';

const MAX_PRODUCT_ID = 2147483647;

let memory = EMPTY;
let storageFailed = false;

function isValidId(id: number): boolean {
  return (
    Number.isSafeInteger(id) &&
    id > 0 &&
    id <= MAX_PRODUCT_ID
  );
}

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value)
  );
}

function getSnapshot(): string {
  if (storageFailed) {
    return memory;
  }

  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY;
  } catch {
    return memory;
  }
}

function getServerSnapshot(): string {
  return EMPTY;
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}

function parseState(raw: string): StoreState {
  const result: StoreState = {
    cart: {},
    favorites: [],
  };

  try {
    const saved: unknown = JSON.parse(raw);

    if (!isRecord(saved)) {
      return result;
    }

    if (isRecord(saved.cart)) {
      for (const [key, quantity] of Object.entries(saved.cart)) {
        const id = Number(key);

        if (
          isValidId(id) &&
          String(id) === key &&
          typeof quantity === "number" &&
          Number.isSafeInteger(quantity) &&
          quantity > 0 &&
          quantity <= MAX_PRODUCT_ID
        ) {
          result.cart[id] = quantity;
        }
      }
    }

    if (Array.isArray(saved.favorites)) {
      result.favorites = Array.from(
        new Set(
          saved.favorites.filter(
            (id): id is number =>
              typeof id === "number" &&
              isValidId(id)
          )
        )
      );
    }
  } catch {
    return result;
  }

  return result;
}

function reconcileState(
  state: StoreState,
  products: Product[]
): StoreState {
  const cart: Record<number, number> = {};
  const favorites: number[] = [];

  for (const product of products) {
    const quantity = state.cart[product.id] ?? 0;

    const safeQuantity = Math.min(
      quantity,
      product.stock
    );

    if (safeQuantity > 0) {
      cart[product.id] = safeQuantity;
    }

    if (state.favorites.includes(product.id)) {
      favorites.push(product.id);
    }
  }

  return {
    cart,
    favorites,
  };
}

function updateState(
  updater: (state: StoreState) => StoreState
) {
  const current = parseState(getSnapshot());
  const next = updater(current);

  memory = JSON.stringify(next);

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      memory
    );

    storageFailed = false;
  } catch {
    storageFailed = true;
  }

  window.dispatchEvent(new Event(EVENT_NAME));
}

function addProductToCart(
  product: Product | undefined,
  quantity = 1
): boolean {
  if (
    !product ||
    !Number.isSafeInteger(quantity) ||
    quantity < 1 ||
    quantity > product.stock
  ) {
    return false;
  }

  let success = false;

  updateState((state) => {
    const current = state.cart[product.id] ?? 0;

    if (current + quantity > product.stock) {
      return state;
    }

    success = true;

    return {
      ...state,
      cart: {
        ...state.cart,
        [product.id]: current + quantity,
      },
    };
  });

  return success;
}

function removeProductFromCart(
  id: number,
  product: Product | undefined
) {
  if (!isValidId(id)) {
    return;
  }

  updateState((state) => {
    const cart = { ...state.cart };

    const quantity = Math.min(
      cart[id] ?? 0,
      product?.stock ?? 0
    );

    if (quantity <= 1) {
      delete cart[id];
    } else {
      cart[id] = quantity - 1;
    }

    return {
      ...state,
      cart,
    };
  });
}

export function deleteFromCart(id: number) {
  if (!isValidId(id)) {
    return;
  }

  updateState((state) => {
    const cart = { ...state.cart };

    delete cart[id];

    return {
      ...state,
      cart,
    };
  });
}

function toggleProductFavorite(
  product: Product | undefined
) {
  if (!product) {
    return;
  }

  const id = product.id;

  updateState((state) => ({
    ...state,
    favorites: state.favorites.includes(id)
      ? state.favorites.filter(
          (item) => item !== id
        )
      : [...state.favorites, id],
  }));
}

export function useStore() {
  const { products, getProduct } = useCatalog();

  const raw = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const state = useMemo(
    () => reconcileState(
      parseState(raw),
      products
    ),
    [raw, products]
  );

  const cartCount = Object.values(
    state.cart
  ).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const cartTotal = products.reduce(
    (total, product) =>
      total +
      product.price *
        (state.cart[product.id] ?? 0),
    0
  );

  const actions = useMemo(
    () => ({
      addToCart: (
        id: number,
        quantity = 1
      ) =>
        addProductToCart(
          getProduct(id),
          quantity
        ),

      removeFromCart: (id: number) =>
        removeProductFromCart(
          id,
          getProduct(id)
        ),

      deleteFromCart,

      toggleFavorite: (id: number) =>
        toggleProductFavorite(
          getProduct(id)
        ),
    }),
    [getProduct]
  );

  return {
    ...state,
    ...actions,
    cartCount,
    cartTotal,
  };
}

// Temporary compatibility functions.
// Remove after migrating existing components.

export function addToCart(
  id: number,
  quantity = 1
): boolean {
  return addProductToCart(
    getLegacyProduct(id),
    quantity
  );
}

export function removeFromCart(id: number) {
  removeProductFromCart(
    id,
    getLegacyProduct(id)
  );
}

export function toggleFavorite(id: number) {
  toggleProductFavorite(
    getLegacyProduct(id)
  );
}