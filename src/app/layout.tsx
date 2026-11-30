import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXORA | 欲しいものが、ここにある。",
  description:
    "ファッション、家電、オーディオ、生活雑貨などを取り扱う総合ECサイト。",
  applicationName: "NEXORA Commerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}