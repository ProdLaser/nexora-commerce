"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ShoppingBag,
  Heart,
  Star,
  Plus,
  Minus,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Package,
} from "lucide-react";

import ProductVisual from "@/components/ProductVisual";
import CartDrawer from "@/components/CartDrawer";

import {
  type Product,
  products,
  formatPrice,
} from "@/lib/products";

import {
  useStore,
  addToCart,
  toggleFavorite,
} from "@/lib/store";

export default function ProductDetail({
  product,
}: {
  product: Product;
}) {
  const { cart, cartCount, favorites } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [message, setMessage] = useState("");

  const isFavorite = favorites.includes(product.id);

  const remaining = Math.max(
    0,
    product.stock - (cart[product.id] ?? 0)
  );

  const selectedQuantity = Math.min(quantity, remaining);

  const relatedProducts = products.filter(
    (item) =>
      item.id !== product.id &&
      item.category === product.category
  );

  const recommendations =
    relatedProducts.length > 0
      ? relatedProducts
      : products
          .filter((item) => item.id !== product.id)
          .slice(0, 3);

  function handleAddToCart() {
    if (addToCart(product.id, selectedQuantity)) {
      setMessage("");
      setCartOpen(true);
    } else {
      setMessage("購入可能な在庫数を超えています。");
    }
  }

  return (
    <div className="site">
      <div className="announcement">
        NEXORA GRAND OPENING
        <span> — </span>
        次世代のショッピング体験
      </div>

      <header className="header">
        <div className="header-inner">
          <Link href="/" className="logo">
            NEXORA<span>.</span>
          </Link>

          <div className="header-actions">
            <Link href="/" className="icon-button">
              <ArrowLeft size={20} />

              <span className="action-label">
                ショッピングを続ける
              </span>
            </Link>

            <button
              className="icon-button"
              aria-label={`カート ${cartCount}点`}
              aria-expanded={cartOpen}
              onClick={() => setCartOpen(!cartOpen)}
            >
              <ShoppingBag size={23} />

              <span className="cart-count">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="main-container detail-container">
        <nav
          className="breadcrumb"
          aria-label="パンくずリスト"
        >
          <Link href="/">ホーム</Link>

          <ChevronRight size={14} />

          <span>{product.category}</span>

          <ChevronRight size={14} />

          <strong>{product.name}</strong>
        </nav>

        <section className="detail-grid">
          <div
            className="detail-visual"
            style={{ backgroundColor: product.color }}
          >
            {product.stock === 0 ? (
              <span className="product-badge sold-out">
                SOLD OUT
              </span>
            ) : product.label ? (
              <span className="product-badge">
                {product.label}
              </span>
            ) : null}

            <ProductVisual visual={product.visual} />

            <span className="detail-image-caption">
              NEXORA COLLECTION / 0{product.id}
            </span>
          </div>

          <div className="detail-info">
            <div className="section-kicker">
              {product.brand}
            </div>

            <h1>{product.name}</h1>

            <div className="rating">
              <Star size={17} fill="currentColor" />

              <strong>
                {product.rating.toFixed(1)}
              </strong>

              <span className="rating-note">
                評価例
              </span>
            </div>

            <div className="detail-price">
              <strong>
                {formatPrice(product.price)}
              </strong>

              {product.originalPrice && (
                <del>
                  {formatPrice(product.originalPrice)}
                </del>
              )}
            </div>

            <p className="detail-description">
              {product.description}
            </p>

            <div
              className={`stock-status ${
                product.stock === 0
                  ? "stock-out"
                  : "stock-available"
              }`}
            >
              {product.stock > 0 ? (
                <CheckCircle2 size={18} />
              ) : (
                <Package size={18} />
              )}

              {product.stock > 0
                ? `在庫あり — 残り${product.stock}点`
                : "現在売り切れです"}
            </div>

            <div className="detail-quantity">
              <strong>購入数量</strong>

              <div className="quantity-control">
                <button
                  aria-label="購入数量を減らす"
                  disabled={selectedQuantity <= 1}
                  onClick={() =>
                    setQuantity(
                      Math.max(1, selectedQuantity - 1)
                    )
                  }
                >
                  <Minus size={16} />
                </button>

                <span>{selectedQuantity}</span>

                <button
                  aria-label="購入数量を増やす"
                  disabled={
                    selectedQuantity >= remaining
                  }
                  onClick={() =>
                    setQuantity(selectedQuantity + 1)
                  }
                >
                  <Plus size={16} />
                </button>
              </div>

              <span className="rating-note">
                追加可能：{remaining}点
              </span>
            </div>

            <div className="detail-subtotal">
              <span>商品合計</span>

              <strong>
                {formatPrice(
                  product.price * selectedQuantity
                )}
              </strong>
            </div>

            <div className="detail-actions">
              <button
                className="primary-button"
                disabled={remaining === 0}
                onClick={handleAddToCart}
              >
                <ShoppingBag size={20} />

                {product.stock === 0
                  ? "売り切れ"
                  : remaining === 0
                    ? "在庫上限"
                    : "カートに追加"}
              </button>

              <button
                className={`detail-favorite ${
                  isFavorite ? "is-favorite" : ""
                }`}
                aria-label="お気に入り"
                aria-pressed={isFavorite}
                onClick={() =>
                  toggleFavorite(product.id)
                }
              >
                <Heart
                  size={24}
                  fill={
                    isFavorite
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>
            </div>

            <p
              className="stock-limit"
              role="status"
            >
              {message}
            </p>

            <div className="detail-services">
              <span>
                <Truck size={20} />
                全国配送
              </span>

              <span>
                <ShieldCheck size={20} />
                デモストア
              </span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                SPECIFICATIONS
              </div>

              <h2>商品スペック</h2>
            </div>
          </div>

          <dl className="spec-table">
            {Object.entries(product.specs).map(
              ([name, value]) => (
                <div
                  className="spec-row"
                  key={name}
                >
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              )
            )}
          </dl>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                YOU MAY ALSO LIKE
              </div>

              <h2>おすすめ商品</h2>
            </div>

            <Link
              href="/"
              className="text-button"
            >
              商品一覧
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="product-grid">
            {recommendations.map((item) => (
              <Link
                href={`/products/${item.id}`}
                className="product-card"
                key={item.id}
              >
                <div
                  className="product-image"
                  style={{
                    backgroundColor: item.color,
                  }}
                >
                  <ProductVisual
                    visual={item.visual}
                  />
                </div>

                <div className="product-info">
                  <span className="product-brand">
                    {item.brand}
                  </span>

                  <h3>{item.name}</h3>

                  <div className="prices">
                    <strong>
                      {formatPrice(item.price)}
                    </strong>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <Link
              href="/"
              className="logo footer-logo"
            >
              NEXORA<span>.</span>
            </Link>

            <p>Discover more. Live better.</p>
          </div>

          <div className="footer-note">
            <p>© 2026 NEXORA Commerce.</p>

            <p>Portfolio Project / Demo Store</p>

            <p>
              実際の商品販売は行っておりません。
            </p>
          </div>
        </div>
      </footer>

      {cartOpen && (
        <CartDrawer
          onClose={() => setCartOpen(false)}
        />
      )}
    </div>
  );
}