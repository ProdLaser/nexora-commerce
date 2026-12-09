ここここ# NEXORA Commerce

> Discover more. Live better.

就職活動用のポートフォリオとして個人開発している、
フルスタックECプラットフォームです。

実務を意識したシステム設計、データベース管理、
API開発、ユーザーインターフェース、品質管理、
セキュリティ対策に取り組んでいます。

---

## Project Overview

NEXORA Commerceは、商品の検索・閲覧・比較から
カート管理までを提供するECサイトです。

単なるWebサイト制作ではなく、
保守性・拡張性・データ整合性を重視した
アプリケーション開発を目的としています。

現在は商品カタログ機能の開発を完了し、
認証・注文・決済・管理機能への拡張を予定しています。

## Repository

https://github.com/ProdLaser/nexora-commerce

公開デモサイト:
https://nexora-commerce-two.vercel.app

## Technology Stack

| Category | Technology |
| --- | --- |
| Frontend | React 19 |
| Framework | Next.js 16 / App Router |
| Language | TypeScript |
| Styling | Tailwind CSS / CSS |
| Backend | Next.js Route Handlers |
| API | REST API |
| Database | PostgreSQL 17 |
| ORM | Prisma 7 |
| Runtime | Node.js |
| Icons | Lucide React |
| Testing | Node.js / Assert / Fetch |
| Code Quality | ESLint / TypeScript |
| Version Control | Git / GitHub |
| Development Environment | VS Code / macOS |
| Deployment | Vercel / Neon（予定） |

## Implemented Features

### Storefront

- レスポンシブデザイン
- 商品一覧表示
- 商品詳細ページ
- 商品検索
- カテゴリー絞り込み
- 価格帯絞り込み
- 在庫状況絞り込み
- 商品並び替え
- ページネーション
- 関連商品の表示
- ローディング表示
- 売り切れ商品の購入制限

### Shopping Cart

- 商品追加・削除
- 購入数量の増減
- 商品単価・小計・合計金額の計算
- 在庫数に基づく数量制限
- お気に入り登録・解除
- LocalStorageによる状態保持
- 保存データの形式検証
- 非公開商品の表示対象からの除外

### Backend

- PostgreSQLによる商品データ管理
- Prisma ORMによるDBアクセス
- Repositoryパターン
- REST APIによる商品情報提供
- リクエストパラメーター検証
- ページネーション
- データベース制約
- HTTPステータスコードに基づく例外処理

### Error Handling

- グローバルエラー画面
- ページ単位のエラー画面
- 独自の404ページ
- APIエラーレスポンス
- 通信エラー時の再試行
- データベース接続障害への対応
- 内部エラー情報の非公開化

### SEO

- 商品別メタデータ
- 動的ページタイトル
- 商品別Description
- Open Graph
- Twitter Card
- Not Foundページのnoindex設定

## System Architecture

```mermaid
flowchart TD
    A[Browser] --> B[Next.js App Router]
    B --> C[Server Components]
    B --> D[Client Components]
    D --> E[REST API]
    C --> F[Repository Layer]
    E --> F
    F --> G[Prisma ORM]
    G --> H[(PostgreSQL)]
    C --> I[Catalog Context]
    I --> D
    D --> J[Shopping Cart Store]
    J --> K[LocalStorage]
```

責務を分離することで、
UI・API・データアクセス処理を独立して管理しています。

## Database Design

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCT : contains

    CATEGORY {
        int id PK
        string name UK
        string slug UK
        datetime createdAt
        datetime updatedAt
    }

    PRODUCT {
        int id PK
        string name
        string brand
        int categoryId FK
        int price
        int originalPrice
        float rating
        string color
        string visual
        string label
        int stock
        string description
        json specs
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }
```

### Database Constraints

- 商品価格は0以上
- 在庫数量は0以上
- 評価値は0〜5
- 通常価格は販売価格以上
- 商品スペックはJSONオブジェクト
- カテゴリーとの参照整合性
- カテゴリー名・slugの一意性
- 検索用インデックス

## API Reference

### Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/products` | 商品一覧取得 |
| GET | `/api/products/[id]` | 商品詳細取得 |
| GET | `/api/categories` | カテゴリー一覧取得 |

### Product Query Parameters

| Parameter | Description |
| --- | --- |
| q | キーワード検索 |
| category | カテゴリーslug |
| minPrice | 最低価格 |
| maxPrice | 最高価格 |
| inStock | 在庫状況 |
| sort | 並び替え |
| page | ページ番号 |
| limit | 1ページの商品数 |

### Sort Options

- `recommended`
- `price-low`
- `price-high`
- `rating`
- `newest`

### Request Example

```http
GET /api/products?category=audio&sort=price-low&page=1&limit=6
```

### Response Example

以下はレスポンス形式の説明用サンプルです。
実際のAPIでは商品情報の各フィールドも返します。

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Studio Pro Wireless",
      "price": 29800,
      "stock": 24
    }
  ],
  "meta": {
    "total": 1,
    "page": 1,
    "limit": 6,
    "totalPages": 1,
    "hasNextPage": false,
    "hasPreviousPage": false
  }
}
```

### HTTP Status Codes

| Status | Description |
| --- | --- |
| 200 | 正常終了 |
| 400 | 不正なリクエスト |
| 404 | 商品が存在しない |
| 500 | サーバー内部エラー |

上記はAPIのステータスコードです。
HTMLページのNot Found処理では、
ストリーミングの状態によってHTTP 200になる場合があります。

## Project Structure

```text
nexora-commerce/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── scripts/
│   └── test-catalog.mjs
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── categories/
│   │   │   └── products/
│   │   ├── products/
│   │   │   └── [id]/
│   │   ├── error.tsx
│   │   ├── global-error.tsx
│   │   ├── not-found.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── CartDrawer.tsx
│   │   ├── ProductDetail.tsx
│   │   └── ProductVisual.tsx
│   ├── generated/
│   │   └── prisma/
│   └── lib/
│       ├── catalog-context.tsx
│       ├── category-repository.ts
│       ├── prisma.ts
│       ├── product-query.ts
│       ├── product-repository.ts
│       ├── products.ts
│       ├── store.ts
│       └── use-product-search.ts
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

`src/generated/prisma/` は自動生成されるディレクトリです。

## Getting Started

### Requirements

- Node.js
- npm
- PostgreSQL
- Git

開発環境ではNode.js 24およびPostgreSQL 17を使用しています。

### Installation

```bash
git clone https://github.com/ProdLaser/nexora-commerce.git
cd nexora-commerce
git switch develop
npm ci
```

### Environment Variables

```bash
cp .env.example .env
```

PostgreSQLで開発用ユーザーと
`nexora_commerce` データベースを作成してください。

`.env` に接続情報を設定します。

```env
DATABASE_URL="postgresql://YOUR_USER:YOUR_PASSWORD@127.0.0.1:5432/nexora_commerce?schema=public"
```

実際の認証情報はGitHubに公開しないでください。

### Database Setup

```bash
npm run db:generate
npm run db:deploy
npm run db:seed
npm run db:status
```

現在のseedスクリプトは、安全性を考慮して
指定されたローカルデータベースへの接続に制限しています。

### Development Server

```bash
npm run dev
```

http://localhost:3000

### Production Build

```bash
npm run build
npm run start -- --port 3002
```

http://localhost:3002

## Testing and Quality Assurance

### Test Results

| Test Category | Passed | Total |
| --- | ---: | ---: |
| API動作検証 | 74 | 74 |
| 本番モード手動検証 | 14 | 14 |
| DB更新反映検証 | 7 | 7 |
| DB接続障害検証 | 5 | 5 |
| サービス復旧検証 | 6 | 6 |
| Total | 106 | 106 |

上記の主要項目から21項目を
再実行可能な統合テストとして実装しています。

これらは開発環境で実施した検証結果であり、
すべての機能や例外を網羅するものではありません。

### Automated Integration Tests

正常なDBに接続した本番モードのサーバーを
3002番ポートで起動してから実行してください。

```bash
npm run test:catalog
```

```text
TOTAL:  21
PASSED: 21
FAILED: 0

ALL CATALOG TESTS PASSED
```

別のサーバーを使用する場合：

```bash
TEST_BASE_URL=http://127.0.0.1:3000 npm run test:catalog
```

テストは初期登録された商品データを前提としています。

### Quality Checks

```bash
npm run typecheck
npm run lint -- --max-warnings=0
npm run db:validate
npm run db:status
npm audit
npm run build
```

2026年12月4日の開発環境での検証結果：

- TypeScriptエラー：0件
- ESLintエラー：0件
- ESLint警告：0件
- npm audit検出脆弱性：0件
- 本番用ビルド：成功

## Security

現在実装している基本的なセキュリティ対策：

- 環境変数によるDB接続情報管理
- 機密情報を含む.envのGit管理除外
- サーバー専用DB接続モジュール
- Prisma ORMによるデータアクセス
- API入力値検証
- 商品IDの範囲検証
- 検索パラメーターの制限
- 内部エラー情報の非公開化
- APIキャッシュ制御
- データベース制約
- 依存パッケージの脆弱性検査

認証・認可・決済処理・レート制限などは
今後の実装および検証対象です。

## Git Workflow

```mermaid
flowchart LR
    A[main] --> B[develop]
    B --> C[feature/storefront]
    B --> D[feature/product-detail]
    B --> E[feature/database]
    B --> F[feature/catalog-api]
    C --> B
    D --> B
    E --> B
    F --> B
```

機能ごとにブランチを作成し、
Pull Requestを通して変更内容を管理しています。

- main：リリース用
- develop：開発統合用
- feature/*：機能開発用

## Development Roadmap

| Phase | Description | Status |
| --- | --- | --- |
| 01 | ストアフロント開発 | Completed |
| 02 | 商品詳細・カート開発 | Completed |
| 03 | PostgreSQL・Prisma導入 | Completed |
| 04 | REST API・DB連携 | Final Review |
| 05 | クラウドDB・デモサイト公開 | Planned |
| 06 | ユーザー認証・認可 | Planned |
| 07 | 注文・決済システム | Planned |
| 08 | 管理者ダッシュボード | Planned |
| 09 | CI/CD・テスト拡充 | Planned |
| 10 | 本番運用・セキュリティ強化 | Planned |

## Engineering Focus

本プロジェクトでは以下を重視しています。

- 責務分離による保守性の向上
- 型安全なアプリケーション設計
- データベースの整合性
- ユーザー体験の向上
- 例外発生時の適切な処理
- テストによる品質の担保
- Gitを活用した開発履歴管理
- 将来的な機能拡張への対応

## Current Limitations

- 現在はデモ用ECサイトです。
- 実際の商品購入・決済はできません。
- ユーザー認証は未実装です。
- カート情報はブラウザに保存しています。
- 在庫は取得済みの商品データに基づいて検証しています。
- 決済時の在庫確保や注文トランザクションは未実装です。
- カタログ全体の取得は小規模な商品構成を前提としています。
- 新規環境でのセットアップ再現性は今後も検証します。
- 公開環境での動作検証は今後実施します。

## Author

田渕 雄椰

京都デザイン＆テクノロジー専門学校
デジタルクリエイター科 ITプログラマー専攻

Software Engineer / Student Developer

GitHub:
https://github.com/ProdLaser

---

NEXORA Commerce

Personal Software Engineering Portfolio Project

Copyright © 2026 NEXORA Commerce.
