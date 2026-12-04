"use client";

import { useMemo, useState } from "react";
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
  Package,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import ProductVisual from "@/components/ProductVisual";
import CartDrawer from "@/components/CartDrawer";

import { formatPrice } from "@/lib/products";
import { useCatalog } from "@/lib/catalog-context";
import { useStore } from "@/lib/store";
import { useProductSearch } from "@/lib/use-product-search";

import type { ProductSort } from "@/lib/product-repository";

const categoryIcons = {
  audio: Headphones,
  gadgets: Smartphone,
  fashion: Shirt,
  interior: Armchair,
  accessories: Watch,
};

const MAX_PRICE = 2147483647;

export default function Home() {
  const {
    products: catalogProducts,
    categories: databaseCategories,
    getProduct,
  } = useCatalog();

  const {
    cart,
    cartCount,
    favorites,
    addToCart,
    toggleFavorite,
  } = useStore();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] =
    useState<ProductSort>("recommended");

  const [favoritesOnly, setFavoritesOnly] =
    useState(false);

  const [cartOpen, setCartOpen] = useState(false);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const [minPriceInput, setMinPriceInput] =
    useState("");

  const [maxPriceInput, setMaxPriceInput] =
    useState("");

  const [inStockOnly, setInStockOnly] =
    useState(false);

  const minPrice =
    minPriceInput === ""
      ? undefined
      : Number(minPriceInput);

  const maxPrice =
    maxPriceInput === ""
      ? undefined
      : Number(maxPriceInput);

  const invalidPrice = [minPrice, maxPrice].some(
    (value) =>
      value !== undefined &&
      (
        !Number.isSafeInteger(value) ||
        value < 0 ||
        value > MAX_PRICE
      )
  );

  const priceError = invalidPrice
    ? "価格は0円以上の有効な整数で入力してください。"
    : minPrice !== undefined &&
        maxPrice !== undefined &&
        minPrice > maxPrice
      ? "最低価格は最高価格以下にしてください。"
      : null;

  const categories = useMemo(
    () => [
      {
        name: "すべて",
        slug: "",
        icon: LayoutGrid,
      },
      ...databaseCategories.map((item) => ({
        name: item.name,
        slug: item.slug,
        icon:
          categoryIcons[
            item.slug as keyof typeof categoryIcons
          ] ?? Package,
      })),
    ],
    [databaseCategories]
  );

  const selectedCategory =
    categories.find(
      (item) => item.slug === category
    )?.name ?? "すべて";

  const featuredProduct =
    catalogProducts.find(
      (product) =>
        product.label === "BEST SELLER" &&
        product.stock > 0
    ) ??
    catalogProducts.find(
      (product) => product.stock > 0
    ) ??
    catalogProducts[0];

  const {
    products: apiProducts,
    meta,
    isLoading,
    error,
    retry,
  } = useProductSearch({
    q: search,
    category: category || undefined,
    minPrice,
    maxPrice,
    inStock: inStockOnly ? true : undefined,
    sort,
    page,
    limit: pageSize,
    enabled: !favoritesOnly && !priceError,
  });

  const favoriteProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return catalogProducts
      .filter((product) => {
        if (!favorites.includes(product.id)) {
          return false;
        }

        const matchesSearch = [
          product.name,
          product.brand,
          product.category,
          product.description,
        ].some((value) =>
          value.toLowerCase().includes(keyword)
        );

        const matchesCategory =
          category === "" ||
          product.category === selectedCategory;

        const matchesMinPrice =
          minPrice === undefined ||
          product.price >= minPrice;

        const matchesMaxPrice =
          maxPrice === undefined ||
          product.price <= maxPrice;

        const matchesStock =
          !inStockOnly || product.stock > 0;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesMinPrice &&
          matchesMaxPrice &&
          matchesStock
        );
      })
      .sort((a, b) => {
        switch (sort) {
          case "price-low":
            return a.price - b.price || a.id - b.id;

          case "price-high":
            return b.price - a.price || a.id - b.id;

          case "rating":
            return b.rating - a.rating || a.id - b.id;

          case "newest":
            return b.id - a.id;

          default:
            return a.id - b.id;
        }
      });
  }, [
    catalogProducts,
    favorites,
    search,
    category,
    selectedCategory,
    minPrice,
    maxPrice,
    inStockOnly,
    sort,
  ]);

  const favoriteTotalPages = Math.ceil(
    favoriteProducts.length / pageSize
  );

  const currentPage = favoritesOnly
    ? Math.min(
        page,
        Math.max(1, favoriteTotalPages)
      )
    : page;

  const displayedProducts = priceError
    ? []
    : favoritesOnly
      ? favoriteProducts.slice(
          (currentPage - 1) * pageSize,
          currentPage * pageSize
        )
      : apiProducts;

  const totalProducts = priceError
    ? 0
    : favoritesOnly
      ? favoriteProducts.length
      : meta?.total ?? 0;

  const totalPages = priceError
    ? 0
    : favoritesOnly
      ? favoriteTotalPages
      : meta?.totalPages ?? 0;

  const canGoPrevious =
    !isLoading &&
    !error &&
    !priceError &&
    currentPage > 1;

  const canGoNext =
    !isLoading &&
    !error &&
    !priceError &&
    currentPage < totalPages;

  const catalogChanged = displayedProducts.some(
    (product) => {
      const catalogProduct = getProduct(product.id);

      return (
        !catalogProduct ||
        catalogProduct.price !== product.price ||
        catalogProduct.stock !== product.stock
      );
    }
  );

  function scrollToProducts() {
    document
      .getElementById("products")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  function selectCategory(slug: string) {
    setCategory(slug);
    setFavoritesOnly(false);
    setPage(1);
    scrollToProducts();
  }

  function resetFilters() {
    setSearch("");
    setCategory("");
    setFavoritesOnly(false);
    setSort("recommended");
    setMinPriceInput("");
    setMaxPriceInput("");
    setInStockOnly(false);
    setPage(1);
  }

  function handleAddToCart(id: number) {
    const displayedProduct =
      displayedProducts.find(
        (product) => product.id === id
      );

    const catalogProduct = getProduct(id);

    if (
      !displayedProduct ||
      !catalogProduct ||
      displayedProduct.price !== catalogProduct.price ||
      displayedProduct.stock !== catalogProduct.stock
    ) {
      return;
    }

    if (addToCart(id)) {
      setCartOpen(true);
    }
  }

  function changePage(nextPage: number) {
    if (
      nextPage < 1 ||
      nextPage > totalPages ||
      nextPage > 1000
    ) {
      return;
    }

    setPage(nextPage);
    scrollToProducts();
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
              maxLength={100}
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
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
                setCategory("");
                setSearch("");
                setMinPriceInput("");
                setMaxPriceInput("");
                setInStockOnly(false);
                setFavoritesOnly(!favoritesOnly);
                setPage(1);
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
              onClick={() =>
                setCartOpen(!cartOpen)
              }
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
              key={item.slug}
              className={
                category === item.slug &&
                !favoritesOnly
                  ? "nav-link active"
                  : "nav-link"
              }
              aria-pressed={
                category === item.slug &&
                !favoritesOnly
              }
              onClick={() =>
                selectCategory(item.slug)
              }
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

          {featuredProduct ? (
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
          ) : (
            <div className="hero-art">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />

              <div className="hero-art-text">
                NX.
              </div>

              <div className="hero-product-label">
                <span>NEXORA COLLECTION</span>
                <strong>Coming Soon.</strong>
                <span>新商品を準備しています。</span>
              </div>
            </div>
          )}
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
                  key={item.slug}
                  className={`category-card ${
                    category === item.slug &&
                    !favoritesOnly
                      ? "category-active"
                      : ""
                  }`}
                  aria-pressed={
                    category === item.slug &&
                    !favoritesOnly
                  }
                  onClick={() =>
                    selectCategory(item.slug)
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
          aria-busy={isLoading}
        >
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                DISCOVER YOUR NEXT
              </div>

              <h2>
                {favoritesOnly
                  ? "お気に入りの商品"
                  : category === ""
                    ? "おすすめ商品"
                    : selectedCategory}
              </h2>

              <p aria-live="polite">
                {priceError
                  ? "価格条件を確認してください"
                  : isLoading
                    ? "商品を検索しています..."
                    : error
                      ? "商品情報の取得に失敗しました"
                      : `${totalProducts}件の商品`}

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

          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <input
              className="sort-select"
              type="number"
              min={0}
              max={MAX_PRICE}
              step={1}
              placeholder="最低価格（円）"
              aria-label="最低価格"
              value={minPriceInput}
              style={{
                width: "145px",
                maxWidth: "100%",
              }}
              onChange={(event) => {
                setMinPriceInput(
                  event.target.value
                );
                setPage(1);
              }}
            />

            <span>〜</span>

            <input
              className="sort-select"
              type="number"
              min={0}
              max={MAX_PRICE}
              step={1}
              placeholder="最高価格（円）"
              aria-label="最高価格"
              value={maxPriceInput}
              style={{
                width: "145px",
                maxWidth: "100%",
              }}
              onChange={(event) => {
                setMaxPriceInput(
                  event.target.value
                );
                setPage(1);
              }}
            />

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(event) => {
                  setInStockOnly(
                    event.target.checked
                  );
                  setPage(1);
                }}
              />

              在庫ありのみ
            </label>

            <button
              className="text-button"
              onClick={resetFilters}
            >
              <RotateCcw size={15} />
              条件をリセット
            </button>
          </div>

          <div className="product-toolbar">
            <span>
              {isLoading || error || priceError
                ? "— PRODUCTS"
                : `${totalProducts} PRODUCTS`}
            </span>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <select
                className="sort-select"
                aria-label="商品の並び替え"
                value={sort}
                onChange={(event) => {
                  setSort(
                    event.target.value as ProductSort
                  );
                  setPage(1);
                }}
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

              <select
                className="sort-select"
                aria-label="1ページの表示件数"
                value={pageSize}
                onChange={(event) => {
                  setPageSize(
                    Number(event.target.value)
                  );
                  setPage(1);
                }}
              >
                <option value={3}>3件表示</option>
                <option value={6}>6件表示</option>
                <option value={12}>12件表示</option>
                <option value={24}>24件表示</option>
              </select>
            </div>
          </div>

          {catalogChanged && !priceError && (
            <div
              role="status"
              style={{
                padding: "16px",
                marginBottom: "20px",
                border: "1px solid #d6a84f",
                borderRadius: "8px",
                background: "#fff8e7",
                color: "#795600",
              }}
            >
              <p>
                商品価格または在庫情報が更新されました。
                最新の商品情報を読み込んでください。
              </p>

              <button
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

          {priceError ? (
            <div
              className="empty-state"
              role="alert"
            >
              <AlertCircle size={35} />

              <h3>価格条件が正しくありません</h3>

              <p>{priceError}</p>

              <button
                className="primary-button"
                onClick={resetFilters}
              >
                検索条件をリセット
              </button>
            </div>
          ) : isLoading ? (
            <div
              className="empty-state"
              role="status"
              aria-live="polite"
            >
              <LoaderCircle
                size={35}
                className="animate-spin"
              />

              <h3>商品を読み込んでいます</h3>

              <p>
                最新の商品情報を取得しています。
              </p>
            </div>
          ) : error ? (
            <div
              className="empty-state"
              role="alert"
            >
              <AlertCircle size={35} />

              <h3>商品情報を取得できませんでした</h3>

              <p>{error}</p>

              <button
                className="primary-button"
                onClick={retry}
              >
                <RotateCcw size={17} />
                もう一度読み込む
              </button>
            </div>
          ) : displayedProducts.length === 0 ? (
            <div className="empty-state">
              {favoritesOnly ? (
                <Heart size={35} />
              ) : (
                <Search size={35} />
              )}

              <h3>
                {favoritesOnly
                  ? "該当するお気に入り商品がありません"
                  : "商品が見つかりませんでした"}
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
              {displayedProducts.map((product) => {
                const isFavorite =
                  favorites.includes(product.id);

                const catalogProduct =
                  getProduct(product.id);

                const productChanged =
                  !catalogProduct ||
                  catalogProduct.price !== product.price ||
                  catalogProduct.stock !== product.stock;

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
                        disabled={!catalogProduct}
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

                        <button
                          className="add-button"
                          aria-label={`${product.name}をカートに追加`}
                          disabled={
                            stockLimit || productChanged
                          }
                          onClick={() =>
                            handleAddToCart(product.id)
                          }
                        >
                          <Plus size={21} />
                        </button>
                      </div>

                      {productChanged ? (
                        <p className="stock-limit">
                          商品情報を再読み込みしてください
                        </p>
                      ) : (
                        stockLimit &&
                        product.stock > 0 && (
                          <p className="stock-limit">
                            在庫上限に達しました
                          </p>
                        )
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

          {!isLoading &&
            !error &&
            !priceError &&
            (totalPages > 1 || currentPage > 1) && (
              <nav
                aria-label="商品一覧のページ切り替え"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginTop: "35px",
                }}
              >
                <button
                  className="sort-select"
                  aria-label="前のページ"
                  disabled={!canGoPrevious}
                  onClick={() =>
                    changePage(
                      Math.min(
                        currentPage - 1,
                        Math.max(1, totalPages)
                      )
                    )
                  }
                >
                  <ChevronLeft size={18} />
                </button>

                <span
                  aria-live="polite"
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  {currentPage} / {Math.max(1, totalPages)}
                </span>

                <button
                  className="sort-select"
                  aria-label="次のページ"
                  disabled={
                    !canGoNext ||
                    currentPage >= 1000
                  }
                  onClick={() =>
                    changePage(currentPage + 1)
                  }
                >
                  <ChevronRight size={18} />
                </button>
              </nav>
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