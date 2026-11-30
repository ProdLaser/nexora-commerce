"use client";

import { useState } from "react";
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
  Minus,
  X,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  color: string;
  visual: string;
  label?: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Studio Pro Wireless",
    brand: "NEXORA AUDIO",
    category: "オーディオ",
    price: 29800,
    originalPrice: 39800,
    rating: 4.9,
    color: "#e2e5e9",
    visual: "headphones",
    label: "BEST SELLER",
  },
  {
    id: 2,
    name: "Series X Smartwatch",
    brand: "NEXORA TECH",
    category: "ガジェット",
    price: 24800,
    rating: 4.8,
    color: "#e3e9e4",
    visual: "watch",
    label: "NEW",
  },
  {
    id: 3,
    name: "Urban Essential Hoodie",
    brand: "NEXORA STREET",
    category: "ファッション",
    price: 8900,
    originalPrice: 12000,
    rating: 4.7,
    color: "#e5ded6",
    visual: "hoodie",
    label: "SALE",
  },
  {
    id: 4,
    name: "Minimal Desk Lamp",
    brand: "NEXORA HOME",
    category: "インテリア",
    price: 12800,
    rating: 4.8,
    color: "#e8e4dd",
    visual: "lamp",
  },
  {
    id: 5,
    name: "Portable Sound One",
    brand: "NEXORA AUDIO",
    category: "オーディオ",
    price: 16800,
    originalPrice: 19800,
    rating: 4.9,
    color: "#dce4e9",
    visual: "speaker",
    label: "SALE",
  },
  {
    id: 6,
    name: "Classic Everyday Watch",
    brand: "NEXORA CLASSIC",
    category: "アクセサリー",
    price: 19800,
    rating: 4.6,
    color: "#e9e3dc",
    visual: "classic-watch",
    label: "NEW",
  },
];

const categories = [
  { name: "すべて", icon: LayoutGrid },
  { name: "ガジェット", icon: Smartphone },
  { name: "ファッション", icon: Shirt },
  { name: "オーディオ", icon: Headphones },
  { name: "インテリア", icon: Armchair },
  { name: "アクセサリー", icon: Watch },
];

const formatPrice = (price: number) =>
  "¥" + String(price).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

function ProductVisual({ visual }: { visual: string }) {
  return (
    <svg
      viewBox="0 0 300 240"
      className="product-visual"
      aria-hidden="true"
    >
      {visual === "headphones" && (
        <>
          <path
            d="M72 130 V100 A78 78 0 0 1 228 100 V130"
            fill="none"
            stroke="#202226"
            strokeWidth="23"
            strokeLinecap="round"
          />
          <path
            d="M78 95 A72 72 0 0 1 222 95"
            fill="none"
            stroke="#555962"
            strokeWidth="5"
          />
          <rect
            x="48" y="117" width="58" height="91"
            rx="25" fill="#282b30"
          />
          <rect
            x="194" y="117" width="58" height="91"
            rx="25" fill="#282b30"
          />
          <rect
            x="86" y="128" width="25" height="69"
            rx="12" fill="#111215"
          />
          <rect
            x="189" y="128" width="25" height="69"
            rx="12" fill="#111215"
          />
          <path
            d="M58 140 V185 M242 140 V185"
            stroke="#70747b"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}

      {visual === "watch" && (
        <>
          <rect
            x="121" y="8" width="58" height="224"
            rx="23" fill="#555d55"
          />
          <rect
            x="92" y="61" width="116" height="118"
            rx="29" fill="#888e8b"
          />
          <rect
            x="99" y="68" width="102" height="104"
            rx="23" fill="#111714"
          />
          <circle
            cx="150" cy="120" r="34"
            fill="none" stroke="#313a34"
            strokeWidth="5"
          />
          <path
            d="M150 86 A34 34 0 1 1 117 130"
            fill="none" stroke="#b9ed72"
            strokeWidth="5" strokeLinecap="round"
          />
          <text
            x="150" y="126" fill="white"
            textAnchor="middle" fontSize="20"
            fontWeight="700"
          >
            10:09
          </text>
          <rect
            x="208" y="94" width="8" height="25"
            rx="4" fill="#777d78"
          />
        </>
      )}

      {visual === "hoodie" && (
        <>
          <path
            d="M114 57 Q112 16 150 15 Q188 16 186 57
               L224 75 L263 155 L220 177
               L200 138 V221 H100 V138
               L80 177 L37 155 L76 75 Z"
            fill="#756b60"
            stroke="#62584f"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M127 57 Q122 31 150 30 Q178 31 173 57
               L150 82 Z"
            fill="#4d453e"
          />
          <path
            d="M142 80 V116 M158 80 V116"
            stroke="#c6bdb2"
            strokeWidth="3"
          />
          <path
            d="M123 165 H177 L186 193 H114 Z"
            fill="#6a6056"
            stroke="#62584f"
            strokeWidth="2"
          />
          <path
            d="M100 210 H200"
            stroke="#62584f"
            strokeWidth="3"
          />
        </>
      )}

      {visual === "lamp" && (
        <>
          <ellipse
            cx="150" cy="217" rx="77" ry="10"
            fill="#b5a898"
          />
          <rect
            x="81" y="201" width="138" height="13"
            rx="6" fill="#34302c"
          />
          <path
            d="M150 204 V91 Q150 49 190 49"
            fill="none"
            stroke="#34302c"
            strokeWidth="13"
          />
          <path
            d="M147 51 Q190 8 233 51 L249 100
               H131 Z"
            fill="#a7906e"
          />
          <ellipse
            cx="190" cy="100" rx="59" ry="8"
            fill="#f6dca7"
          />
        </>
      )}

      {visual === "speaker" && (
        <>
          <rect
            x="54" y="56" width="192" height="134"
            rx="30" fill="#242b31"
          />
          <rect
            x="65" y="68" width="170" height="110"
            rx="24" fill="#414b54"
          />
          {Array.from({ length: 11 }).map((_, row) =>
            Array.from({ length: 19 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={78 + col * 8}
                cy={83 + row * 8}
                r="1.9"
                fill="#21282e"
              />
            ))
          )}
          <rect
            x="123" y="49" width="54" height="8"
            rx="4" fill="#59636c"
          />
          <rect
            x="136" y="113" width="28" height="16"
            rx="3" fill="#a9c6d8"
          />
          <text
            x="150" y="124" fontSize="8"
            fill="#26333c" textAnchor="middle"
            fontWeight="700"
          >
            NX
          </text>
        </>
      )}

      {visual === "classic-watch" && (
        <>
          <rect
            x="122" y="4" width="56" height="232"
            rx="16" fill="#655548"
          />
          <circle
            cx="150" cy="120" r="63"
            fill="#b6a38a"
          />
          <circle
            cx="150" cy="120" r="56"
            fill="#f7f4ea"
          />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="150" y1="70"
              x2="150" y2="79"
              stroke="#7b7061"
              strokeWidth="3"
              transform={`rotate(${i * 30} 150 120)`}
            />
          ))}
          <path
            d="M150 120 L150 88 M150 120 L180 135"
            stroke="#302d28"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="150" cy="120" r="5" fill="#302d28" />
          <rect
            x="211" y="111" width="9" height="18"
            rx="3" fill="#a8957e"
          />
        </>
      )}
    </svg>
  );
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("すべて");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "すべて" || product.category === category;

    const matchesSearch =
      `${product.name} ${product.brand} ${product.category}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());

    const matchesFavorites =
      !favoritesOnly || favorites.includes(product.id);

    return matchesCategory && matchesSearch && matchesFavorites;
  });

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const cartTotal = products.reduce(
    (total, product) =>
      total + product.price * (cart[product.id] || 0),
    0
  );

  function addToCart(id: number) {
    setCart((previous) => ({
      ...previous,
      [id]: (previous[id] || 0) + 1,
    }));

    setCartOpen(true);
  }

  function removeFromCart(id: number) {
    setCart((previous) => {
      const updated = { ...previous };

      if ((updated[id] || 0) <= 1) {
        delete updated[id];
      } else {
        updated[id] -= 1;
      }

      return updated;
    });
  }

  function toggleFavorite(id: number) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function selectCategory(name: string) {
    setCategory(name);
    setFavoritesOnly(false);
  }

  function resetFilters() {
    setCategory("すべて");
    setSearch("");
    setFavoritesOnly(false);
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
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="header-actions">
            <button
              className={`icon-button ${favoritesOnly ? "selected" : ""}`}
              aria-label={`お気に入り ${favorites.length}件`}
              aria-pressed={favoritesOnly}
              onClick={() => {
                setCategory("すべて");
                setSearch("");
                setFavoritesOnly(!favoritesOnly);
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Heart size={23} />
              <span className="action-label">お気に入り</span>
            </button>

            <button
              className="icon-button cart-button"
              aria-label={`カート ${cartCount}点`}
              aria-expanded={cartOpen}
              aria-controls={cartOpen ? "cart-panel" : undefined}
              onClick={() => setCartOpen(!cartOpen)}
            >
              <ShoppingBag size={23} />
              <span className="action-label">カート</span>
              <span className="cart-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <nav className="navigation" aria-label="商品カテゴリー">
        <div className="navigation-inner">
          {categories.map((item) => (
            <button
              key={item.name}
              className={
                category === item.name && !favoritesOnly
                  ? "nav-link active"
                  : "nav-link"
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

          <div className="hero-art">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-art-text">NX.</div>

            <ProductVisual visual="headphones" />

            <div className="hero-product-label">
              <span>FEATURED PRODUCT</span>
              <strong>Studio Pro Wireless</strong>
              <span>{formatPrice(29800)}</span>
            </div>
          </div>
        </section>

        <section className="benefits" aria-label="サービス紹介">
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
              <div className="section-kicker">EXPLORE</div>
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
                    category === item.name && !favoritesOnly
                      ? "category-active"
                      : ""
                  }`}
                  onClick={() => selectCategory(item.name)}
                >
                  <Icon size={30} strokeWidth={1.5} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="section-heading">
            <div>
              <div className="section-kicker">DISCOVER YOUR NEXT</div>

              <h2>
                {favoritesOnly
                  ? "お気に入りの商品"
                  : category === "すべて"
                    ? "おすすめ商品"
                    : category}
              </h2>

              <p>
                {filteredProducts.length}件の商品
                {search && ` / 「${search}」の検索結果`}
              </p>
            </div>

            <button className="text-button" onClick={resetFilters}>
              すべての商品
              <ArrowUpRight size={17} />
            </button>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <Search size={35} />
              <h3>商品が見つかりませんでした</h3>
              <p>検索条件やカテゴリーを変更してください。</p>
              <button
                className="primary-button"
                onClick={resetFilters}
              >
                すべての商品を表示
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div
                    className="product-image"
                    style={{ backgroundColor: product.color }}
                  >
                    {product.label && (
                      <span className="product-badge">
                        {product.label}
                      </span>
                    )}

                    <button
                      className={`favorite-button ${
                        favorites.includes(product.id)
                          ? "is-favorite"
                          : ""
                      }`}
                      aria-label={`${product.name}のお気に入り`}
                      aria-pressed={favorites.includes(product.id)}
                      onClick={() => toggleFavorite(product.id)}
                    >
                      <Heart
                        size={20}
                        fill={
                          favorites.includes(product.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                    <ProductVisual visual={product.visual} />
                  </div>

                  <div className="product-info">
                    <span className="product-brand">
                      {product.brand}
                    </span>

                    <h3>{product.name}</h3>

                    <div className="rating">
                      <Star size={15} fill="currentColor" />
                      <span>{product.rating.toFixed(1)}</span>
                      <span className="rating-note">評価例</span>
                    </div>

                    <div className="product-bottom">
                      <div className="prices">
                        <strong>{formatPrice(product.price)}</strong>

                        {product.originalPrice && (
                          <del>
                            {formatPrice(product.originalPrice)}
                          </del>
                        )}
                      </div>

                      <button
                        className="add-button"
                        aria-label={`${product.name}をカートに追加`}
                        onClick={() => addToCart(product.id)}
                      >
                        <Plus size={21} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="promotion">
          <div>
            <span>NEXORA EXCLUSIVE</span>
            <h2>Upgrade your everyday.</h2>
            <p>日常を変える、あなただけのアイテムを。</p>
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
            <p>実際の商品販売・決済は行っておりません。</p>
          </div>
        </div>
      </footer>

      {cartOpen && (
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
              onClick={() => setCartOpen(false)}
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
                .filter((product) => cart[product.id] > 0)
                .map((product) => (
                  <div className="cart-item" key={product.id}>
                    <div
                      className="cart-item-image"
                      style={{ backgroundColor: product.color }}
                    >
                      <ProductVisual visual={product.visual} />
                    </div>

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
                          onClick={() => removeFromCart(product.id)}
                        >
                          <Minus size={15} />
                        </button>

                        <span>{cart[product.id]}</span>

                        <button
                          aria-label={`${product.name}の数量を増やす`}
                          onClick={() => addToCart(product.id)}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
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
              onClick={() => setCartOpen(false)}
            >
              ショッピングを続ける
              <ArrowRight size={18} />
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}