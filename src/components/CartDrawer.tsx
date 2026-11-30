"use client";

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
import { products, formatPrice } from "@/lib/products";

import {
  useStore,
  addToCart,
  removeFromCart,
  deleteFromCart,
} from "@/lib/store";

type Props = {
  onClose: () => void;
};

export default function CartDrawer({ onClose }: Props) {
  const { cart, cartCount, cartTotal } = useStore();

  return (
    <aside
      className="cart-drawer"
      id="cart-panel"
      aria-label="ショッピングカート"
    >
      <div className="drawer-header">
        <div>
          <div className="section-kicker">YOUR BAG</div>
          <h2>カート ({cartCount})</h2>
        </div>

        <button
          className="close-button"
          aria-label="カートを閉じる"
          onClick={onClose}
        >
          <X size={24} />
        </button>
      </div>

      <div className="cart-items">
        {cartCount === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={45} strokeWidth={1.3} />
            <p>カートに商品がありません。</p>
          </div>
        ) : (
          products
            .filter(
              (product) => (cart[product.id] ?? 0) > 0
            )
            .map((product) => (
              <div className="cart-item" key={product.id}>
                <Link
                  href={`/products/${product.id}`}
                  className="cart-item-image"
                  style={{ backgroundColor: product.color }}
                  onClick={onClose}
                  aria-label={product.name}
                >
                  <ProductVisual visual={product.visual} />
                </Link>

                <div className="cart-item-info">
                  <h3>{product.name}</h3>

                  <strong>
                    {formatPrice(
                      product.price * cart[product.id]
                    )}
                  </strong>

                  <div className="quantity-control">
                    <button
                      aria-label={`${product.name}の数量を減らす`}
                      onClick={() =>
                        removeFromCart(product.id)
                      }
                    >
                      <Minus size={15} />
                    </button>

                    <span>{cart[product.id]}</span>

                    <button
                      aria-label={`${product.name}の数量を増やす`}
                      disabled={
                        cart[product.id] >= product.stock
                      }
                      onClick={() =>
                        addToCart(product.id)
                      }
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <button
                    className="delete-item-button"
                    aria-label={`${product.name}を削除`}
                    onClick={() =>
                      deleteFromCart(product.id)
                    }
                  >
                    <Trash2 size={16} />
                  </button>

                  {cart[product.id] >= product.stock && (
                    <p className="stock-limit">
                      在庫上限に達しました
                    </p>
                  )}
                </div>
              </div>
            ))
        )}
      </div>

      <div className="drawer-footer">
        <div className="cart-total">
          <span>商品合計</span>
          <strong>{formatPrice(cartTotal)}</strong>
        </div>

        <p>
          デモサイトです。決済機能は今後実装します。
        </p>

        <button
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