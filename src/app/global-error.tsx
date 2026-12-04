"use client";

import { useRouter } from "next/navigation";

export default function GlobalError() {
  const router = useRouter();

  return (
    <html lang="ja">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f5f5f5",
          color: "#111111",
        }}
      >
        <title>システムエラー | NEXORA</title>

        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            boxSizing: "border-box",
          }}
        >
          <section
            aria-labelledby="error-title"
            style={{
              width: "100%",
              maxWidth: "520px",
              padding: "48px 24px",
              backgroundColor: "#ffffff",
              border: "1px solid #e5e5e5",
              borderRadius: "16px",
              textAlign: "center",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontSize: "36px",
                fontWeight: 900,
                letterSpacing: "-2px",
              }}
            >
              NEXORA.
            </div>

            <p
              style={{
                marginTop: "40px",
                fontSize: "12px",
                letterSpacing: "3px",
                color: "#777777",
              }}
            >
              SYSTEM ERROR
            </p>

            <h1
              id="error-title"
              style={{
                fontSize: "24px",
                margin: "20px 0",
              }}
            >
              システムエラーが発生しました
            </h1>

            <p
              role="alert"
              style={{
                color: "#666666",
                fontSize: "14px",
                lineHeight: 1.9,
              }}
            >
              現在、正常にサービスを表示できません。
              <br />
              時間をおいて再度お試しください。
              <br />
              ご不便をおかけして申し訳ございません。
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginTop: "32px",
              }}
            >
              <button
                type="button"
                onClick={() =>
                  window.location.reload()
                }
                style={{
                  backgroundColor: "#111111",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "16px",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                もう一度読み込む
              </button>

              <button
                type="button"
                onClick={() =>
                  router.push("/")
                }
                style={{
                  backgroundColor: "#ffffff",
                  color: "#111111",
                  border: "1px solid #dddddd",
                  borderRadius: "8px",
                  padding: "16px",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                トップページに戻る
              </button>
            </div>

            <p
              style={{
                marginTop: "40px",
                color: "#999999",
                fontSize: "11px",
                letterSpacing: "1px",
              }}
            >
              © 2026 NEXORA Commerce
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}