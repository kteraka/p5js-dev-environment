# p5.js開発環境

Claude Code CLIでp5.js開発を行うためのホットリロード対応環境です。

## 環境概要

- **フレームワーク**: p5.js (ProcessingのJavaScript版)
- **開発環境**: Claude Code CLI
- **ホットリロード**: ファイル変更時の自動ブラウザ更新
- **実行環境**: Claude Code CLI devcontainer

## 初期セットアップ内容

### インストールされるもの
- **Node.js**: Claude Code CLI devcontainerに標準搭載 (v20.19.4)
- **live-server**: ホットリロード機能付き開発サーバー
- **p5.js**: CDN経由で読み込み（ローカルインストール不要）

### 実行されたセットアップコマンド
1. `package.json`作成（live-server依存関係を含む）
2. `npm install`でlive-serverをインストール
3. p5.js CDN付きHTMLテンプレート（`index.html`）作成
4. インタラクティブなサンプルスケッチ（`sketch.js`）作成

## 使い方

Claude Code CLI devcontainerを開いた後：

1. **依存関係のインストール**（未実行の場合）:
   ```bash
   npm install
   ```

2. **開発サーバー起動**:
   ```bash
   npm start
   ```

3. **ブラウザでアクセス**: http://localhost:3000 を開く

## 複数作品管理システム

### 作品の管理

各作品は `sketches/` ディレクトリ内で個別管理されます：

```bash
# 利用可能なスケッチ一覧表示
npm run list

# 新しいスケッチ作成
npm run new 作品名

# スケッチ切り替え
npm run switch 作品名
```

### 基本的な使い方

1. **新しい作品を作る**:
   ```bash
   npm run new my-artwork
   ```
   → `sketches/my-artwork/` フォルダとテンプレートが作成される

2. **作品を切り替える**:
   ```bash
   npm run switch sample
   ```
   → ブラウザで表示される作品が切り替わる

3. **作品一覧を見る**:
   ```bash
   npm run list
   ```

## 開発ワークフロー

1. `npm run new テーマ名` で新しい作品を作成
2. Claude Code CLIで `sketches/テーマ名/sketch.js` を編集
3. 保存すると自動でブラウザ更新
4. 別の作品に切り替えて並行開発も可能

## プロジェクト構成

```
/workspace/
├── sketch.js                    # スケッチ切り替え用メインファイル
├── index.html                   # p5.js CDN付きHTMLラッパー
├── switch-sketch.js             # スケッチ管理スクリプト
├── package.json                 # 依存関係とコマンド定義
├── node_modules/                # npmパッケージ
├── sketches/                    # 作品フォルダ
│   ├── sample/
│   │   └── sketch.js            # サンプル作品
│   ├── template/
│   │   └── sketch.js            # 新規作品テンプレート
│   └── [作品名]/
│       └── sketch.js            # 各作品のメインファイル
└── README.md                    # このファイル
```

## サーバー設定

- **ポート**: 3000
- **ホスト**: 0.0.0.0（コンテナ外からアクセス可能）
- **自動リロード**: 全ファイル変更を監視
- **ブラウザアクセス**: http://localhost:3000

## トラブルシューティング

- ポート3000がブロックされている場合、Claude Code CLIのポート転送設定を確認
- サーバーログでファイル変更とリロードイベントが確認可能
- 必要に応じてCtrl+Cでサーバーを終了・再起動