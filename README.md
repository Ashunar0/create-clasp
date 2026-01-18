# create-clasp

GAS (Google Apps Script) プロジェクトのセットアップを自動化するCLIツール。

## インストール

```bash
npm install -g create-clasp
# or
pnpm add -g create-clasp
# or
yarn global add create-clasp
```

## 前提条件

- Node.js >= 18
- `@google/clasp` がグローバルインストールされていること
- `clasp login` 済み
- Google Apps Script API 有効化済み

## 使い方

### プロジェクト作成

```bash
# インタラクティブモード
npx create-clasp init

# プロジェクト名を指定
npx create-clasp init my-project
```

### ビルド

```bash
# プロジェクトディレクトリ内で
npx create-clasp build
```

### プッシュ

```bash
# ビルド + GASへプッシュ
npx create-clasp push
```

## 生成されるプロジェクト構造

```
my-project/
├── src/
│   └── index.ts          # 初期コード
├── dist/                 # ビルド出力先
├── appsscript.json       # GAS設定
├── .clasp.json           # clasp設定
├── .claspignore          # push除外設定
├── tsconfig.json         # TypeScript設定
├── package.json          # npm scripts
└── .gitignore            # Git除外設定
```

## GASプロジェクトタイプ

- **Standalone** - 独立したスクリプト
- **Google Sheets** - スプレッドシートにバインド
- **Google Docs** - ドキュメントにバインド
- **Google Forms** - フォームにバインド
- **Google Slides** - スライドにバインド
- **Web App** - Webアプリケーション

## ライセンス

MIT
