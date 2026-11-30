"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getProduct, products } from "./products";

type StoreState = {
  cart: Record<number, number>;
  favorites: number[];
};

const STORAGE_KEY = "nexora-commerce-v1";
const EVENT_NAME = "nexora-store-change";
const EMPTY = '{"cart":{},"favorites":[]}';

let memory = EMPTY;
let storageFailed = false;

function getSnapshot(): string {
  if (storageFailed) return memory;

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
    const saved = JSON.parse(raw);

    if (!saved || typeof saved !== "object") {
      return result;
    }

    for (const product of products) {
      const quantity = saved.cart?.[product.id];

      if (Number.isInteger(quantity) && quantity > 0) {
        const safeQuantity = Math.min(
          quantity,
          product.stock
        );

        if (safeQuantity > 0) {
          result.cart[product.id] = safeQuantity;
        }
      }
    }

    if (Array.isArray(saved.favorites)) {
      result.favorites = products
        .filter((product) =>
          saved.favorites.includes(product.id)
        )
        .map((product) => product.id);
    }
  } catch {
    return result;
  }

  return result;
}

function updateState(
  updater: (state: StoreState) => StoreState
) {
  const current = parseState(getSnapshot());
  const next = updater(current);

  memory = JSON.stringify(next);

  try {
    window.localStorage.setItem(STORAGE_KEY, memory);
    storageFailed = false;
  } catch {
    storageFailed = true;
  }

  window.dispatchEvent(new Event(EVENT_NAME));
}

export function useStore() {
  const raw = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const state = useMemo(() => parseState(raw), [raw]);

  const cartCount = Object.values(state.cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const cartTotal = products.reduce(
    (total, product) =>
      total + product.price * (state.cart[product.id] ?? 0),
    0
  );

  return {
    ...state,
    cartCount,
    cartTotal,
  };
}

export function addToCart(
  id: number,
  quantity = 1
): boolean {
  const product = getProduct(id);

  if (
    !product ||
    !Number.isInteger(quantity) ||
    quantity < 1
  ) {
    return false;
  }

  let success = false;

  updateState((state) => {
    const current = state.cart[id] ?? 0;

    if (current + quantity > product.stock) {
      return state;
    }

    success = true;

    return {
      ...state,
      cart: {
        ...state.cart,
        [id]: current + quantity,
      },
    };
  });

  return success;
}

export function removeFromCart(id: number) {
  updateState((state) => {
    const cart = { ...state.cart };
    const quantity = cart[id] ?? 0;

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
  updateState((state) => {
    const cart = { ...state.cart };
    delete cart[id];

    return {
      ...state,
      cart,
    };
  });
}

export function toggleFavorite(id: number) {
  if (!getProduct(id)) return;

  updateState((state) => ({
    ...state,
    favorites: state.favorites.includes(id)
      ? state.favorites.filter((item) => item !== id)
      : [...state.favorites, id],
  }));
}