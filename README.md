# NEXORA Commerce

Modern Full-Stack E-Commerce Platform

![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![React](https://img.shields.io/badge/React-19.3.0-61DAFB)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-336791)
![Prisma](https://img.shields.io/badge/Prisma-7.10.1-2D3748)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4)
![Status](https://img.shields.io/badge/Status-In_Development-orange)

## Overview

NEXORA Commerceは、実務を想定して設計・開発している
フルスタックECサイトです。

フロントエンド、バックエンド、データベース、
認証、決済、管理者機能までを段階的に実装し、
保守性・拡張性・セキュリティを意識した
システム構築を目指しています。

## Development Goals

- 実務を想定したECシステムの構築
- フルスタック開発技術の習得
- レスポンシブUI・UXの設計
- データベース設計とデータ整合性の確保
- 安全な認証・決済システムの実装
- GitHubを利用した開発フローの実践
- テスト・CI/CDによる品質管理

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js / React |
| Language | TypeScript |
| Styling | Tailwind CSS / CSS |
| Backend | Next.js（API実装予定） |
| Database | PostgreSQL 17 |
| ORM | Prisma 7 |
| Database Driver | node-postgres |
| Icons | Lucide React |
| Runtime | Node.js 24 |
| Package Manager | npm |
| Code Quality | ESLint / TypeScript |
| Version Control | Git / GitHub |
| Authentication | Auth.js（予定） |
| Payment | Stripe Test Mode（予定） |
| Deployment | Vercel（予定） |

## Implemented Features

### Storefront

- レスポンシブデザイン
- 商品一覧表示
- 商品検索
- カテゴリーフィルタリング
- 商品の並び替え
- お気に入り機能
- 在庫切れ表示

### Product Details

- 動的ルーティング
- 商品詳細情報
- 商品仕様表示
- 数量選択
- 在庫数に基づく数量制限
- 関連商品表示
- 商品別SEOメタデータ
- Loading UI

### Shopping Cart

- 商品追加・削除
- 商品数量変更
- 合計金額計算
- 在庫数チェック
- localStorageによる状態の永続化

### Database

- PostgreSQL接続
- Prisma ORM導入
- Category / Productモデル
- リレーショナルデータベース設計
- マイグレーション管理
- 初期データ登録
- 重複登録防止
- トランザクション処理
- CHECK制約によるデータ検証

現在、データベースには5カテゴリー・6商品を
初期データとして登録しています。

Webサイトの商品表示は固定データを使用しており、
データベースとの連携は次の開発フェーズで実装します。

## Database Architecture

```mermaid
erDiagram
    Category ||--o{ Product : contains

    Category {
        int id PK
        string name UK
        string slug UK
        datetime createdAt
        datetime updatedAt
    }

    Product {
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

| Constraint | Validation |
| --- | --- |
| Price | 0以上 |
| Stock | 0以上 |
| Rating | 0〜5 |
| Original Price | 通常価格以上、またはNULL |
| Specifications | JSONオブジェクト |
| Category | 外部キーによる参照整合性 |

## Project Structure

```text
nexora-commerce/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── public/
├── src/
│   ├── app/
│   │   ├── products/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── commerce.css
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── CartDrawer.tsx
│   │   ├── ProductDetail.tsx
│   │   └── ProductVisual.tsx
│   ├── generated/
│   │   └── prisma/
│   └── lib/
│       ├── products.ts
│       └── store.ts
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── prisma7.config.ts
├── tsconfig.json
└── README.md
```

Prisma Clientは自動生成されるため、
Gitの管理対象には含めていません。

## Getting Started

### 1. Requirements

動作確認済みの開発環境：

- Node.js 24.22.3
- npm 11.19.1
- PostgreSQL 17.12
- Prisma 7.10.1
- Git

### 2. Clone Repository

```bash
git clone https://github.com/ProdLaser/nexora-commerce.git
cd nexora-commerce
git switch develop
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Create Local Database

PostgreSQLを起動し、管理者権限を持つユーザーで
以下のコマンドを実行します。

```bash
createuser -h 127.0.0.1 -p 5432 \
  --pwprompt --createdb \
  --no-superuser --no-createrole nexora_dev

createdb -h 127.0.0.1 -p 5432 \
  -O nexora_dev nexora_commerce
```

既にユーザーとデータベースが存在する場合は
この手順を省略してください。

開発用ユーザーのパスワード認証を有効にしてください。

### 5. Environment Variables

```bash
cp .env.example .env
```

.env内のYOUR_PASSWORDを
自身のPostgreSQLパスワードに変更してください。

```dotenv
DATABASE_URL="postgresql://nexora_dev:YOUR_PASSWORD@127.0.0.1:5432/nexora_commerce?schema=public"
```

パスワードにURL予約文字を含む場合は、
適切にパーセントエンコードしてください。

### 6. Setup Database

```bash
npm run db:generate
npm run db:deploy
npm run db:seed
```

シードプログラムはローカル開発環境専用です。

### 7. Start Development Server

```bash
npm run dev
```

Open:

http://localhost:3000

## Available Scripts

| Command | Description |
| --- | --- |
| npm run dev | 開発サーバー起動 |
| npm run build | Prisma生成・本番ビルド |
| npm run start | 本番サーバー起動 |
| npm run lint | ESLint検査 |
| npm run typecheck | TypeScript型検査 |
| npm run db:generate | Prisma Client生成 |
| npm run db:validate | Prismaスキーマ検証 |
| npm run db:migrate | 開発用マイグレーション |
| npm run db:deploy | 既存マイグレーション適用 |
| npm run db:status | DB同期状況確認 |
| npm run db:seed | 初期データ登録 |
| npm run db:studio | Prisma Studio起動 |

## Quality Assurance

2026-12-02時点のローカル検証結果：

| Test | Result |
| --- | --- |
| Production Build | PASS |
| TypeScript Type Check | PASS |
| ESLint | PASS |
| Prisma Schema Validation | PASS |
| Migration Status | PASS |
| Prisma Client Generation | PASS |
| Database Connection | PASS |
| Seed Execution | PASS |
| Duplicate Seed Prevention | PASS |
| Price Validation | PASS |
| Stock Validation | PASS |
| Rating Validation | PASS |
| Original Price Validation | PASS |
| JSON Object Validation | PASS |
| npm audit | 0 vulnerabilities detected |

データベース制約の動作テストは、
トランザクションとROLLBACKを利用して実施しました。

現段階ではローカルでの検証結果です。
自動テスト、CI/CD、E2Eテストは今後整備します。

## Security

- 環境変数による認証情報管理
- .envファイルのGit管理除外
- 開発用データベースユーザーの分離
- データベース制約による不正データの拒否
- 外部キーによる参照整合性
- npm auditによる依存関係の脆弱性検査
- シードプログラムのローカル環境チェック

本番環境のセキュリティ対策については、
認証・決済・デプロイの各フェーズで実装予定です。

## Git Workflow

```mermaid
gitGraph
    commit
    branch develop
    checkout develop
    branch feature/storefront
    checkout feature/storefront
    commit
    checkout develop
    merge feature/storefront
    branch feature/product-detail
    checkout feature/product-detail
    commit
    checkout develop
    merge feature/product-detail
    branch feature/database
    checkout feature/database
    commit
```

| Branch | Purpose |
| --- | --- |
| main | 安定版管理 |
| develop | 開発統合 |
| feature/* | 機能単位の開発 |

## Development Roadmap

- [x] Phase 01 - Storefront
- [x] Phase 02 - Product Details & Shopping Cart
- [x] Phase 03 - Database Infrastructure
- [ ] Phase 04 - Product API & Database Integration
- [ ] Phase 05 - Authentication & User Management
- [ ] Phase 06 - Order Management & Stripe Payment
- [ ] Phase 07 - Admin Dashboard
- [ ] Phase 08 - Automated Testing & CI/CD
- [ ] Phase 09 - Production Deployment

## Developer

GitHub: [ProdLaser](https://github.com/ProdLaser)

## Project Status

Currently under active development.

本プロジェクトは、ソフトウェアエンジニアとしての
技術力向上および就職活動用ポートフォリオを目的とした
個人開発プロジェクトです。

実際の商品販売・決済を目的とした
商用サービスではありません。