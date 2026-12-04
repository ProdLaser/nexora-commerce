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
  RotateCcw,
  AlertCircle,
} from "lucide-react";

import ProductVisual from "@/components/ProductVisual";
import CartDrawer from "@/components/CartDrawer";

import {
  type Product,
  formatPrice,
} from "@/lib/products";

import { useCatalog } from "@/lib/catalog-context";
import { useStore } from "@/lib/store";

export default function ProductDetail({
  product,
}: {
  product: Product;
}) {
  const { products, getProduct } = useCatalog();

  const {
    cart,
    cartCount,
    favorites,
    addToCart,
    toggleFavorite,
  } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [message, setMessage] = useState("");

  const catalogProduct = getProduct(product.id);

  const productChanged =
    !catalogProduct ||
    catalogProduct.price !== product.price ||
    catalogProduct.stock !== product.stock;

  const isFavorite =
    favorites.includes(product.id);

  const remaining = productChanged
    ? 0
    : Math.max(
        0,
        product.stock - (cart[product.id] ?? 0)
      );

  const selectedQuantity = Math.min(
    quantity,
    remaining
  );

  const otherProducts = products.filter(
    (item) => item.id !== product.id
  );

  const relatedProducts = otherProducts.filter(
    (item) => item.category === product.category
  );

  const additionalProducts = otherProducts.filter(
    (item) => item.category !== product.category
  );

  const recommendations = [
    ...relatedProducts,
    ...additionalProducts,
  ].slice(0, 3);

  function handleAddToCart() {
    if (productChanged) {
      setMessage(
        "商品情報が更新されています。ページを再読み込みしてください。"
      );
      return;
    }

    if (selectedQuantity < 1) {
      setMessage(
        "追加可能な在庫がありません。"
      );
      return;
    }

    if (
      addToCart(
        product.id,
        selectedQuantity
      )
    ) {
      setMessage("");
      setQuantity(1);
      setCartOpen(true);
    } else {
      setMessage(
        "購入可能な在庫数を超えています。"
      );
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
          <Link
            href="/"
            className="logo"
            aria-label="NEXORA ホーム"
          >
            NEXORA<span>.</span>
          </Link>

          <div className="header-actions">
            <Link
              href="/"
              className="icon-button"
            >
              <ArrowLeft size={20} />

              <span className="action-label">
                ショッピングを続ける
              </span>
            </Link>

            <button
              type="button"
              className="icon-button"
              aria-label={`カート ${cartCount}点`}
              aria-expanded={cartOpen}
              aria-controls={
                cartOpen ? "cart-panel" : undefined
              }
              onClick={() =>
                setCartOpen(!cartOpen)
              }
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

        {productChanged && (
          <div
            role="alert"
            style={{
              padding: "18px",
              marginBottom: "24px",
              border: "1px solid #d6a84f",
              borderRadius: "8px",
              backgroundColor: "#fff8e7",
              color: "#795600",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <AlertCircle size={20} />

              <strong>
                商品情報の更新が必要です
              </strong>
            </div>

            <p
              style={{
                margin: "10px 0",
                fontSize: "14px",
              }}
            >
              商品の価格・在庫・公開状況が一致していません。
              最新情報を読み込んでください。
            </p>

            <button
              type="button"
              className="text-button"
              onClick={() =>
                window.location.reload()
              }
            >
              <RotateCcw size={16} />
              最新情報を読み込む
            </button>
          </div>
        )}

        <section className="detail-grid">
          <div
            className="detail-visual"
            style={{
              backgroundColor: product.color,
            }}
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

            <ProductVisual
              visual={product.visual}
            />

            <span className="detail-image-caption">
              NEXORA COLLECTION /{" "}
              {String(product.id).padStart(2, "0")}
            </span>
          </div>

          <div className="detail-info">
            <div className="section-kicker">
              {product.brand}
            </div>

            <h1>{product.name}</h1>

            <div className="rating">
              <Star
                size={17}
                fill="currentColor"
              />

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

              {product.originalPrice !== undefined &&
                product.originalPrice >
                  product.price && (
                  <del>
                    {formatPrice(
                      product.originalPrice
                    )}
                  </del>
                )}
            </div>

            <p className="detail-description">
              {product.description}
            </p>

            <div
              className={`stock-status ${
                product.stock === 0 ||
                productChanged
                  ? "stock-out"
                  : "stock-available"
              }`}
            >
              {productChanged ? (
                <AlertCircle size={18} />
              ) : product.stock > 0 ? (
                <CheckCircle2 size={18} />
              ) : (
                <Package size={18} />
              )}

              {productChanged
                ? "在庫情報の更新が必要です"
                : product.stock > 0
                  ? `在庫あり — 残り${product.stock}点`
                  : "現在売り切れです"}
            </div>

            <div className="detail-quantity">
              <strong>購入数量</strong>

              <div className="quantity-control">
                <button
                  type="button"
                  aria-label="購入数量を減らす"
                  disabled={
                    selectedQuantity <= 1 ||
                    productChanged
                  }
                  onClick={() =>
                    setQuantity(
                      Math.max(
                        1,
                        selectedQuantity - 1
                      )
                    )
                  }
                >
                  <Minus size={16} />
                </button>

                <span aria-live="polite">
                  {selectedQuantity}
                </span>

                <button
                  type="button"
                  aria-label="購入数量を増やす"
                  disabled={
                    selectedQuantity >= remaining ||
                    productChanged
                  }
                  onClick={() =>
                    setQuantity(
                      selectedQuantity + 1
                    )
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

              <strong aria-live="polite">
                {formatPrice(
                  product.price * selectedQuantity
                )}
              </strong>
            </div>

            <div className="detail-actions">
              <button
                type="button"
                className="primary-button"
                disabled={
                  remaining === 0 ||
                  productChanged
                }
                onClick={handleAddToCart}
              >
                <ShoppingBag size={20} />

                {productChanged
                  ? "商品情報を更新してください"
                  : product.stock === 0
                    ? "売り切れ"
                    : remaining === 0
                      ? "在庫上限"
                      : "カートに追加"}
              </button>

              <button
                type="button"
                className={`detail-favorite ${
                  isFavorite
                    ? "is-favorite"
                    : ""
                }`}
                aria-label={
                  isFavorite
                    ? "お気に入りから削除"
                    : "お気に入りに追加"
                }
                aria-pressed={isFavorite}
                disabled={!catalogProduct}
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

          {Object.keys(product.specs).length > 0 ? (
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
          ) : (
            <p className="detail-description">
              商品スペックは準備中です。
            </p>
          )}
        </section>

        {recommendations.length > 0 && (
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
                    {item.stock === 0 ? (
                      <span className="product-badge sold-out">
                        SOLD OUT
                      </span>
                    ) : item.label ? (
                      <span className="product-badge">
                        {item.label}
                      </span>
                    ) : null}

                    <ProductVisual
                      visual={item.visual}
                    />
                  </div>

                  <div className="product-info">
                    <span className="product-brand">
                      {item.brand}
                    </span>

                    <h3>{item.name}</h3>

                    <div className="rating">
                      <Star
                        size={15}
                        fill="currentColor"
                      />

                      <span>
                        {item.rating.toFixed(1)}
                      </span>
                    </div>

                    <div className="prices">
                      <strong>
                        {formatPrice(item.price)}
                      </strong>

                      {item.originalPrice !== undefined &&
                        item.originalPrice >
                          item.price && (
                          <del>
                            {formatPrice(
                              item.originalPrice
                            )}
                          </del>
                        )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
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
              実際の商品販売・決済は行っておりません。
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