export type Product = {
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
  stock: number;
  description: string;
  specs: Record<string, string>;
};

export const products: Product[] = [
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
    stock: 24,
    description:
      "洗練されたデザインと高音質を兼ね備えたワイヤレスヘッドホン。音楽制作から日常のリスニングまで、快適なサウンド体験を提供します。",
    specs: {
      接続方式: "Bluetooth 5.3",
      バッテリー: "最大40時間",
      充電方式: "USB Type-C",
      機能: "アクティブノイズキャンセリング",
      カラー: "ブラック",
    },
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
    stock: 15,
    description:
      "日々の活動や健康管理をサポートするスマートウォッチ。スタイリッシュなデザインと直感的な操作性を実現。",
    specs: {
      ディスプレイ: "AMOLED",
      接続方式: "Bluetooth",
      バッテリー: "最大7日間",
      防水性能: "5ATM",
      カラー: "オリーブ",
    },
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
    stock: 8,
    description:
      "ストリートスタイルと快適な着心地を両立したプレミアムフーディー。",
    specs: {
      素材: "コットン100%",
      サイズ: "L",
      シルエット: "オーバーサイズ",
      カラー: "モカ",
    },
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
    stock: 12,
    description:
      "ミニマルな空間を演出するデスクライト。仕事や学習、リラックスタイムに適した柔らかな光を提供します。",
    specs: {
      光源: "LED",
      電源: "AC100V",
      調光: "3段階",
      素材: "アルミニウム",
    },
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
    stock: 18,
    description:
      "コンパクトながら迫力のあるサウンドを実現したポータブルスピーカー。",
    specs: {
      接続方式: "Bluetooth 5.3",
      バッテリー: "最大20時間",
      充電方式: "USB Type-C",
      防水性能: "IPX7",
    },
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
    stock: 0,
    description:
      "時代に左右されないクラシックなデザイン。カジュアルにもフォーマルにも合わせやすい腕時計。",
    specs: {
      ムーブメント: "クォーツ",
      ベルト: "レザー",
      ケース径: "40mm",
      カラー: "ブラウン",
    },
  },
];

export function getProduct(id: number) {
  return products.find((product) => product.id === id);
}

export function formatPrice(price: number): string {
  return "¥" + String(price).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}