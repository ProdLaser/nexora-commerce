import Link from "next/link";

import {
  Search,
  ArrowLeft,
  ShoppingBag,
} from "lucide-react";

export default function NotFound() {
  return (
    <div className="site">
      <div className="announcement">
        NEXORA GRAND OPENING — 次世代のショッピング体験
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
        </div>
      </header>

      <main
        className="main-container"
        style={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "48px",
          paddingBottom: "48px",
        }}
      >
        <section
          aria-labelledby="not-found-heading"
          style={{
            width: "100%",
            maxWidth: "640px",
            textAlign: "center",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              fontSize: "clamp(96px, 20vw, 180px)",
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-8px",
              opacity: 0.08,
            }}
          >
            404
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "-12px",
              marginBottom: "24px",
            }}
          >
            <Search
              size={48}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <div className="section-kicker">
            PAGE NOT FOUND
          </div>

          <h1
            id="not-found-heading"
            style={{
              fontSize: "clamp(22px, 4vw, 32px)",
              fontWeight: 700,
              margin: "18px 0",
            }}
          >
            お探しのページが見つかりません
          </h1>

          <p
            style={{
              fontSize: "14px",
              color: "#777777",
              lineHeight: 2,
            }}
          >
            お探しの商品またはページは、
            <br />
            削除されたか、URLが変更された可能性があります。
            <br />
            トップページから商品をお探しください。
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "18px",
              marginTop: "32px",
            }}
          >
            <Link
              href="/"
              className="primary-button"
            >
              <ShoppingBag size={18} />
              ショッピングを続ける
            </Link>

            <Link
              href="/"
              className="text-button"
            >
              <ArrowLeft size={17} />
              トップページに戻る
            </Link>
          </div>

          <div
            style={{
              marginTop: "48px",
              fontSize: "11px",
              color: "#999999",
              letterSpacing: "2px",
            }}
          >
            ERROR CODE: 404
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
          </div>
        </div>
      </footer>
    </div>
  );
}