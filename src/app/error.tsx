"use client";

import Link from "next/link";

import {
  AlertCircle,
  ArrowLeft,
  RotateCcw,
} from "lucide-react";

type Props = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function ErrorPage({
  error,
  reset,
}: Props) {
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
        </div>
      </header>

      <main
        className="main-container"
        style={{
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "40px",
          paddingBottom: "40px",
        }}
      >
        <section
          className="empty-state"
          aria-labelledby="error-heading"
          style={{
            width: "100%",
            maxWidth: "600px",
          }}
        >
          <AlertCircle
            size={48}
            strokeWidth={1.5}
          />

          <div
            className="section-kicker"
            style={{
              marginTop: "20px",
            }}
          >
            SOMETHING WENT WRONG
          </div>

          <h1
            id="error-heading"
            style={{
              fontSize: "25px",
              margin: "16px 0",
            }}
          >
            ページを表示できませんでした
          </h1>

          <p
            role="alert"
            style={{
              lineHeight: 1.9,
            }}
          >
            一時的なエラーが発生しました。
            <br />
            もう一度読み込むか、
            トップページにお戻りください。
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px",
              marginTop: "28px",
            }}
          >
            <button
              type="button"
              className="primary-button"
              onClick={reset}
            >
              <RotateCcw size={18} />
              もう一度試す
            </button>

            <button
              type="button"
              className="text-button"
              onClick={() =>
                window.location.reload()
              }
            >
              ページを再読み込み
            </button>

            <Link
              href="/"
              className="text-button"
            >
              <ArrowLeft size={17} />
              トップページに戻る
            </Link>
          </div>

          {error.digest && (
            <p
              className="rating-note"
              style={{
                marginTop: "30px",
                overflowWrap: "anywhere",
              }}
            >
              エラー参照番号：{error.digest}
            </p>
          )}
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