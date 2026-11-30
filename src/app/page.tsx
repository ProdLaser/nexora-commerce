"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Search,
  ShoppingBag,
  Heart,
  Headphones,
  Smartphone,
  Shirt,
  Watch,
  Armchair,
  LayoutGrid,
  Truck,
  ShieldCheck,
  RotateCcw,
  Star,
  Plus,
} from "lucide-react";

import ProductVisual from "@/components/ProductVisual";
import CartDrawer from "@/components/CartDrawer";
import { products, formatPrice } from "@/lib/products";

import {
  useStore,
  addToCart,
  toggleFavorite,
} from "@/lib/store";

const categories = [
  { name: "すべて", icon: LayoutGrid },
  { name: "ガジェット", icon: Smartphone },
  { name: "ファッション", icon: Shirt },
  { name: "オーディオ", icon: Headphones },
  { name: "インテリア", icon: Armchair },
  { name: "アクセサリー", icon: Watch },
];

const featuredProduct = products[0];

export default function Home() {
  const { cart, cartCount, favorites } = useStore();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("すべて");
  const [sort, setSort] = useState("recommended");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        category === "すべて" ||
        product.category === category;

      const matchesSearch =
        `${product.name} ${product.brand} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(search.trim().toLowerCase());

      const matchesFavorites =
        !favoritesOnly || favorites.includes(product.id);

      return (
        matchesCategory &&
        matchesSearch &&
        matchesFavorites
      );
    })
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "newest") return b.id - a.id;

      return a.id - b.id;
    });

  function scrollToProducts() {
    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  function selectCategory(name: string) {
    setCategory(name);
    setFavoritesOnly(false);
    scrollToProducts();
  }

  function resetFilters() {
    setSearch("");
    setCategory("すべて");
    setFavoritesOnly(false);
    setSort("recommended");
  }

  function handleAddToCart(id: number) {
    if (addToCart(id)) {
      setCartOpen(true);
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
          <a
            className="logo"
            href="#top"
            onClick={resetFilters}
            aria-label="NEXORA ホーム"
          >
            NEXORA<span>.</span>
          </a>

          <div className="search-box">
            <Search size={20} />

            <input
              type="search"
              aria-label="商品を検索"
              placeholder="商品・ブランドを検索"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  scrollToProducts();
                }
              }}
            />
          </div>

          <div className="header-actions">
            <button
              className={`icon-button ${
                favoritesOnly ? "selected" : ""
              }`}
              aria-label={`お気に入り ${favorites.length}件`}
              aria-pressed={favoritesOnly}
              onClick={() => {
                setCategory("すべて");
                setSearch("");
                setFavoritesOnly(!favoritesOnly);
                scrollToProducts();
              }}
            >
              <Heart size={23} />

              <span className="action-label">
                お気に入り
              </span>
            </button>

            <button
              className="icon-button cart-button"
              aria-label={`カート ${cartCount}点`}
              aria-expanded={cartOpen}
              aria-controls={
                cartOpen ? "cart-panel" : undefined
              }
              onClick={() => setCartOpen(!cartOpen)}
            >
              <ShoppingBag size={23} />

              <span className="action-label">
                カート
              </span>

              <span className="cart-count">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <nav
        className="navigation"
        aria-label="商品カテゴリー"
      >
        <div className="navigation-inner">
          {categories.map((item) => (
            <button
              key={item.name}
              className={
                category === item.name && !favoritesOnly
                  ? "nav-link active"
                  : "nav-link"
              }
              aria-pressed={
                category === item.name && !favoritesOnly
              }
              onClick={() => selectCategory(item.name)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </nav>

      <main id="top" className="main-container">
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              THE NEXT GENERATION STORE
            </div>

            <h1>
              欲しいものが、
              <br />
              ここにある<span>。</span>
            </h1>

            <p>
              あなたの日常を、もう一段上へ。
              <br />
              厳選されたアイテムと新しいショッピング体験。
            </p>

            <a
              href="#products"
              className="primary-button"
              onClick={resetFilters}
            >
              商品をチェック
              <ArrowRight size={19} />
            </a>

            <div className="hero-edition">
              COLLECTION 01 / NEXORA 2026
            </div>
          </div>

          <Link
            href={`/products/${featuredProduct.id}`}
            className="hero-art"
            aria-label={`${featuredProduct.name}の商品詳細`}
          >
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />

            <div className="hero-art-text">
              NX.
            </div>

            <ProductVisual
              visual={featuredProduct.visual}
            />

            <div className="hero-product-label">
              <span>FEATURED PRODUCT</span>

              <strong>
                {featuredProduct.name}
              </strong>

              <span>
                {formatPrice(featuredProduct.price)}
              </span>
            </div>
          </Link>
        </section>

        <section
          className="benefits"
          aria-label="サービス紹介"
        >
          <div className="benefit">
            <Truck size={27} />

            <div>
              <strong>全国配送</strong>
              <span>スムーズなお届け</span>
            </div>
          </div>

          <div className="benefit">
            <ShieldCheck size={27} />

            <div>
              <strong>安心のショッピング</strong>
              <span>安全性を重視した設計</span>
            </div>
          </div>

          <div className="benefit">
            <RotateCcw size={27} />

            <div>
              <strong>カスタマーサポート</strong>
              <span>購入後もサポート</span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                EXPLORE
              </div>

              <h2>カテゴリーから探す</h2>
            </div>
          </div>

          <div className="category-grid">
            {categories.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`category-card ${
                    category === item.name &&
                    !favoritesOnly
                      ? "category-active"
                      : ""
                  }`}
                  aria-pressed={
                    category === item.name &&
                    !favoritesOnly
                  }
                  onClick={() =>
                    selectCategory(item.name)
                  }
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                  />

                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          className="section products-section"
          id="products"
        >
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                DISCOVER YOUR NEXT
              </div>

              <h2>
                {favoritesOnly
                  ? "お気に入りの商品"
                  : category === "すべて"
                    ? "おすすめ商品"
                    : category}
              </h2>

              <p aria-live="polite">
                {filteredProducts.length}件の商品

                {search &&
                  ` / 「${search}」の検索結果`}
              </p>
            </div>

            <button
              className="text-button"
              onClick={resetFilters}
            >
              すべての商品
              <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="product-toolbar">
            <span>
              {filteredProducts.length} PRODUCTS
            </span>

            <select
              className="sort-select"
              aria-label="商品の並び替え"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value)
              }
            >
              <option value="recommended">
                おすすめ順
              </option>

              <option value="price-low">
                価格が安い順
              </option>

              <option value="price-high">
                価格が高い順
              </option>

              <option value="rating">
                評価が高い順
              </option>

              <option value="newest">
                新着順
              </option>
            </select>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <Search size={35} />

              <h3>
                商品が見つかりませんでした
              </h3>

              <p>
                検索条件やカテゴリーを変更してください。
              </p>

              <button
                className="primary-button"
                onClick={resetFilters}
              >
                すべての商品を表示
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => {
                const isFavorite =
                  favorites.includes(product.id);

                const stockLimit =
                  (cart[product.id] ?? 0) >=
                  product.stock;

                return (
                  <article
                    className="product-card"
                    key={product.id}
                  >
                    <div
                      className="product-image"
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

                      <button
                        className={`favorite-button ${
                          isFavorite
                            ? "is-favorite"
                            : ""
                        }`}
                        aria-label={`${product.name}のお気に入り`}
                        aria-pressed={isFavorite}
                        onClick={() =>
                          toggleFavorite(product.id)
                        }
                      >
                        <Heart
                          size={20}
                          fill={
                            isFavorite
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>

                      <Link
                        href={`/products/${product.id}`}
                        className="product-image-link"
                        aria-label={product.name}
                      >
                        <ProductVisual
                          visual={product.visual}
                        />
                      </Link>
                    </div>

                    <div className="product-info">
                      <span className="product-brand">
                        {product.brand}
                      </span>

                      <Link
                        href={`/products/${product.id}`}
                      >
                        <h3>{product.name}</h3>
                      </Link>

                      <div className="rating">
                        <Star
                          size={15}
                          fill="currentColor"
                        />

                        <span>
                          {product.rating.toFixed(1)}
                        </span>

                        <span className="rating-note">
                          評価例
                        </span>
                      </div>

                      <div className="product-bottom">
                        <div className="prices">
                          <strong>
                            {formatPrice(product.price)}
                          </strong>

                          {product.originalPrice && (
                            <del>
                              {formatPrice(
                                product.originalPrice
                              )}
                            </del>
                          )}
                        </div>

                        <button
                          className="add-button"
                          aria-label={`${product.name}をカートに追加`}
                          disabled={stockLimit}
                          onClick={() =>
                            handleAddToCart(product.id)
                          }
                        >
                          <Plus size={21} />
                        </button>
                      </div>

                      {stockLimit &&
                        product.stock > 0 && (
                          <p className="stock-limit">
                            在庫上限に達しました
                          </p>
                        )}

                      <Link
                        className="product-detail-link"
                        href={`/products/${product.id}`}
                      >
                        商品詳細を見る
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="promotion">
          <div>
            <span>NEXORA EXCLUSIVE</span>

            <h2>
              Upgrade your everyday.
            </h2>

            <p>
              日常を変える、あなただけのアイテムを。
            </p>
          </div>

          <a
            href="#products"
            className="primary-button"
            onClick={resetFilters}
          >
            コレクションを見る
            <ArrowRight size={19} />
          </a>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <a
              className="logo footer-logo"
              href="#top"
              onClick={resetFilters}
            >
              NEXORA<span>.</span>
            </a>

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