"use client";

import { useState } from "react";

import {
  ArrowRight,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
} from "lucide-react";

import Link from "next/link";

import ProductVisual from "@/components/ProductVisual";

import { formatPrice } from "@/lib/products";
import { useCatalog } from "@/lib/catalog-context";
import { useStore } from "@/lib/store";

type Props = {
  onClose: () => void;
};

export default function CartDrawer({ onClose }: Props) {
  const { products } = useCatalog();

  const {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    deleteFromCart,
  } = useStore();

  const [message, setMessage] = useState("");

  const cartProducts = products.filter(
    (product) => (cart[product.id] ?? 0) > 0
  );

  function handleIncrease(id: number) {
    if (addToCart(id)) {
      setMessage("");
    } else {
      setMessage(
        "購入可能な在庫数を超えています。"
      );
    }
  }

  function handleDecrease(id: number) {
    removeFromCart(id);
    setMessage("");
  }

  function handleDelete(id: number) {
    deleteFromCart(id);
    setMessage("");
  }

  return (
    <aside
      className="cart-drawer"
      id="cart-panel"
      aria-label="ショッピングカート"
    >
      <div className="drawer-header">
        <div>
          <div className="section-kicker">
            YOUR BAG
          </div>

          <h2>カート ({cartCount})</h2>
        </div>

        <button
          type="button"
          className="close-button"
          aria-label="カートを閉じる"
          onClick={onClose}
        >
          <X size={24} />
        </button>
      </div>

      <div className="cart-items">
        {cartProducts.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag
              size={45}
              strokeWidth={1.3}
            />

            <p>
              カートに商品がありません。
            </p>
          </div>
        ) : (
          cartProducts.map((product) => {
            const quantity =
              cart[product.id] ?? 0;

            const stockLimit =
              quantity >= product.stock;

            const subtotal =
              product.price * quantity;

            return (
              <div
                className="cart-item"
                key={product.id}
              >
                <Link
                  href={`/products/${product.id}`}
                  className="cart-item-image"
                  style={{
                    backgroundColor: product.color,
                  }}
                  onClick={onClose}
                  aria-label={product.name}
                >
                  <ProductVisual
                    visual={product.visual}
                  />
                </Link>

                <div className="cart-item-info">
                  <Link
                    href={`/products/${product.id}`}
                    onClick={onClose}
                  >
                    <h3>{product.name}</h3>
                  </Link>

                  <span className="rating-note">
                    {product.brand}
                  </span>

                  <p
                    className="rating-note"
                    style={{
                      marginTop: "5px",
                    }}
                  >
                    単価：{formatPrice(product.price)}
                  </p>

                  <strong>
                    {formatPrice(subtotal)}
                  </strong>

                  <div className="quantity-control">
                    <button
                      type="button"
                      aria-label={`${product.name}の数量を減らす`}
                      onClick={() =>
                        handleDecrease(product.id)
                      }
                    >
                      <Minus size={15} />
                    </button>

                    <span aria-live="polite">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      aria-label={`${product.name}の数量を増やす`}
                      disabled={stockLimit}
                      onClick={() =>
                        handleIncrease(product.id)
                      }
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="delete-item-button"
                    aria-label={`${product.name}を削除`}
                    onClick={() =>
                      handleDelete(product.id)
                    }
                  >
                    <Trash2 size={16} />
                  </button>

                  {stockLimit && (
                    <p className="stock-limit">
                      在庫上限に達しました
                    </p>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {message && (
        <p
          className="stock-limit"
          role="status"
          style={{
            padding: "12px 20px",
          }}
        >
          {message}
        </p>
      )}

      <div className="drawer-footer">
        <div className="cart-total">
          <span>商品合計</span>

          <strong aria-live="polite">
            {formatPrice(cartTotal)}
          </strong>
        </div>

        <p>
          デモサイトです。決済機能は今後実装します。
        </p>

        <button
          type="button"
          className="primary-button"
          onClick={onClose}
        >
          ショッピングを続ける
          <ArrowRight size={18} />
        </button>
      </div>
    </aside>
  );
}