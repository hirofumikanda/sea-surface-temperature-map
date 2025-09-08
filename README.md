# 海面水温マップ (Sea Surface Temperature Map)

海面水温データを視覚化するインタラクティブなウェブマップアプリケーション。NOAA Global RTOFSの温度データを使用し、アニメーション付きの海流パーティクルレイヤーと緯度参考線を表示します。

## ✨ 特徴

- 🌊 **海面水温の可視化**: NOAA Global RTOFSデータを使用した高精度な温度マップ（UTC：2025/9/6 00:00時点）
- 🎭 **アニメーションパーティクル**: WeatherLayers-GLによる美しい海流の動きの可視化
- 📏 **緯度参考線**: 赤道（赤線）と北緯8度線（橙線：正午に太陽が真上にくるおおよその緯度）の表示
- 📱 **レスポンシブ対応**: 画面サイズに応じたパーティクル数の最適化
- 🎨 **インタラクティブ**: ズーム、パン、回転操作に対応
- 🗺️ **高性能**: PMTilesによる効率的なタイル配信

## 🚀 デモ

👉 **[デモを見る](https://hirofumikanda.github.io/sea-surface-temperature-map)**

## 🛠️ 技術スタック

### コア技術
- **React 19** - 最新のReactフレームワーク
- **TypeScript** - 型安全な開発
- **Vite** - 高速なビルドツール
- **MapLibre GL** - オープンソースのマップレンダリングエンジン

### 地図・可視化
- **PMTiles** - サーバーレスタイル配信
- **Deck.GL** - WebGLベースのデータ可視化
- **WeatherLayers-GL** - 天気データのパーティクルアニメーション

## 📦 インストール

### 必要環境
- Node.js 18以上
- npm または yarn

### セットアップ

```bash
# リポジトリをクローン
git clone https://github.com/hirofumikanda/sea-surface-temperature-map.git
cd sea-surface-temperature-map

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

アプリケーションは `http://localhost:5173` で起動します。

## 🎮 使用方法

### 基本操作
- **ズーム**: マウスホイールまたはピンチジェスチャー
- **パン**: マウスドラッグまたはスワイプ
- **回転**: Shift + ドラッグ

### UI要素
- **温度凡例**: 左下に色分けされた温度スケールを表示
- **ナビゲーションコントロール**: 右上のズーム・回転ボタン
- **パーティクルアニメーション**: 海流の動きをリアルタイムで表示

### パフォーマンス最適化
アプリケーションは自動的に画面サイズを検出し、パーティクル数を調整します：

| 画面サイズ | 解像度例 | パーティクル数 |
|-----------|---------|-------------|
| 大画面 | 1920×1080以上 | 10,000 |
| 中画面 | 1280×720〜1920×1080 | 5,000 |
| 小画面 | 1280×720未満 | 2,000 |


### プロジェクト構造

```
src/
├── components/          # Reactコンポーネント
│   ├── MapView.tsx     # メインの地図コンポーネント
│   └── TemperatureLegend.tsx # 温度凡例
├── hooks/              # カスタムフック
│   ├── useMap.ts       # 地図初期化・管理
│   └── useParticleCount.ts # パーティクル数管理
├── utils/              # ユーティリティ
│   └── constants.ts    # 定数・ヘルパー関数
└── styles/             # スタイルシート
    └── map.css         # 地図関連のCSS

public/
├── data/               # データファイル
│   └── sea-surface-temperature.pmtiles
├── img/                # 画像アセット
│   └── current.png     # 海流データテクスチャ
├── styles/             # 地図スタイル
│   └── style.json      # MapLibreスタイル定義
└── font/               # カスタムフォント
    └── [fontstack]/    # Noto Sansフォントファミリー
```


## 📊 データソース

- **海面水温データ**: [NOAA Global RTOFS (Real-Time Ocean Forecast System)](https://polar.ncep.noaa.gov/global/)
- **海流パーティクル**: [NOAA Global RTOFS (Real-Time Ocean Forecast System)](https://polar.ncep.noaa.gov/global/)

## 📝 ライセンス

このプロジェクトはMITライセンスの下で公開されています。
